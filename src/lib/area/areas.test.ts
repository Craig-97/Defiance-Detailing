import { AREA_PAGES, SITE } from '~/content';
import {
  compassDirection,
  getAreaPage,
  getAreaPages,
  getNearbyAreas,
  getTownsWithoutPages
} from './areas';

describe('compassDirection', () => {
  it('names the eight points', () => {
    expect(compassDirection(0, 1)).toBe('north');
    expect(compassDirection(1, 1)).toBe('north-east');
    expect(compassDirection(-1, 0)).toBe('west');
    expect(compassDirection(-1, -1)).toBe('south-west');
    expect(compassDirection(0.2, -1)).toBe('south');
  });
});

describe('area pages', () => {
  it('have unique slugs, real towns and their own copy', () => {
    const slugs = AREA_PAGES.map(page => page.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const page of AREA_PAGES) {
      expect(SITE.towns).toContain(page.town);
      expect(page.postcode).toMatch(/^EH\d{2}/);
      expect(page.notes.length, page.town).toBeGreaterThanOrEqual(2);
    }
    const intros = AREA_PAGES.map(page => page.intro);
    expect(new Set(intros).size).toBe(intros.length);
  });

  it('puts our base first with no distance, then the rest nearest first', () => {
    const pages = getAreaPages();
    expect(pages[0].town).toBe(SITE.area.locality);
    expect(pages[0].miles).toBe(0);
    expect(pages[0].direction).toBeUndefined();
    const miles = pages.map(page => page.miles);
    expect(miles).toEqual([...miles].sort((a, b) => a - b));
  });

  it('places Linlithgow north-west and Whitburn west of Livingston', () => {
    expect(getAreaPage('linlithgow')?.direction).toBe('north-west');
    expect(getAreaPage('whitburn')?.direction).toBe('west');
    expect(getAreaPage('nowhere')).toBeUndefined();
  });

  it('links each town to its nearest other pages, never itself', () => {
    const bathgate = getAreaPage('bathgate')!;
    const nearby = getNearbyAreas(bathgate, { count: 2 });
    expect(nearby).toHaveLength(2);
    expect(nearby.map(page => page.slug)).not.toContain('bathgate');
    expect(nearby[0].slug).toBe('whitburn');
  });

  it('lists the covered towns without a page', () => {
    const others = getTownsWithoutPages();
    expect(others).toContain('Uphall');
    expect(others).not.toContain('Bathgate');
    expect(others.length + AREA_PAGES.length).toBe(SITE.towns.length);
  });
});
