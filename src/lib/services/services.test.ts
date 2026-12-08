import { COMPARISON, ComparisonRow, Service, SERVICES } from '~/content';
import { getActiveVisits, getComparison, getServiceGroups } from './services';

const base = SERVICES[0];
const make = (slug: string, overrides: Partial<Service> = {}): Service => ({
  ...base,
  slug,
  name: slug,
  ...overrides
});

const services = [
  make('wash'),
  make('valet'),
  make('plan', { plan: true }),
  make('coating', { status: 'coming-soon' }),
  make('gone', { status: 'hidden' })
];

describe('getServiceGroups', () => {
  it('splits visible services into plans and single visits', () => {
    const { plans, visits } = getServiceGroups(services);
    expect(plans.map(s => s.slug)).toEqual(['plan']);
    expect(visits.map(s => s.slug)).toEqual(['wash', 'valet', 'coating']);
  });

  it('drops a hidden plan', () => {
    const { plans } = getServiceGroups([make('plan', { plan: true, status: 'hidden' })]);
    expect(plans).toEqual([]);
  });
});

describe('getActiveVisits', () => {
  it('keeps bookable single visits only', () => {
    expect(getActiveVisits(services).map(s => s.slug)).toEqual(['wash', 'valet']);
  });
});

describe('getComparison', () => {
  const rows: ComparisonRow[] = [
    { feature: 'Hand wash', slugs: ['wash', 'valet'] },
    { feature: 'Coating', slugs: ['coating'] },
    { feature: 'Vacuum', slugs: ['valet', 'plan'] }
  ];

  it('marks what each bookable single visit includes', () => {
    const { columns, rows: table } = getComparison(services, rows);
    expect(columns.map(s => s.slug)).toEqual(['wash', 'valet']);
    expect(table).toEqual([
      { feature: 'Hand wash', included: [true, true] },
      { feature: 'Vacuum', included: [false, true] }
    ]);
  });

  it('leaves out rows only unbookable services include', () => {
    const { rows: table } = getComparison(services, rows);
    expect(table.map(row => row.feature)).not.toContain('Coating');
  });

  it('names only real services in the site content', () => {
    const slugs = SERVICES.map(s => s.slug);
    for (const row of COMPARISON) for (const slug of row.slugs) expect(slugs).toContain(slug);
  });
});
