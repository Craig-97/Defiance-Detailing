import { Icon, IconName } from '~/components/ui';
import { SITE, TRAVEL } from '~/content';
import { AreaPageWithDistance } from '~/lib/area';

interface Fact {
  icon: IconName;
  label: string;
  value: string;
}

const factsFor = (area: AreaPageWithDistance): Fact[] => [
  { icon: 'pin', label: 'Postcode', value: area.postcode },
  {
    icon: 'car',
    label: 'From our base',
    value: area.direction
      ? `About ${area.miles} miles ${area.direction} of ${SITE.area.locality}`
      : `${SITE.area.locality} is our base`
  },
  { icon: 'check', label: 'Travel', value: TRAVEL.freeLabel },
  { icon: 'clock', label: 'Drop-off', value: `By appointment in ${SITE.area.locality}` }
];

/* The town at a glance, beside the local notes */
export const AreaFacts = ({ area }: { area: AreaPageWithDistance }) => (
  <dl className="grid gap-5 panel p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-1">
    {factsFor(area).map(fact => (
      <div key={fact.label} className="flex gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line-strong text-brand-soft">
          <Icon name={fact.icon} className="size-5" />
        </span>
        <div className="min-w-0">
          <dt className="text-xs tracking-wider text-subtle uppercase">{fact.label}</dt>
          <dd className="mt-1 text-pretty">{fact.value}</dd>
        </div>
      </div>
    ))}
  </dl>
);
