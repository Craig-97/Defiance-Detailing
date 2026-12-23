import { ROUTES } from '~/constants/routes';
import { AREA_PAGES, AreaPage, SITE, TOWN_POSITIONS } from '~/content';
import { getTownPoints, milesFrom } from './area';

const DIRECTIONS = [
  'east',
  'north-east',
  'north',
  'north-west',
  'west',
  'south-west',
  'south',
  'south-east'
] as const;

/* The eight-point compass direction of an offset in miles, such as "north-west" */
export const compassDirection = (east: number, north: number) => {
  const turns = Math.atan2(north, east) / (Math.PI * 2);
  return DIRECTIONS[(Math.round(turns * 8) + 8) % 8];
};

export interface AreaPageWithDistance extends AreaPage {
  /* Straight-line miles from our base, rounded; 0 for the base itself */
  miles: number;
  direction?: (typeof DIRECTIONS)[number];
}

const withDistance = (page: AreaPage): AreaPageWithDistance => {
  const { east, north, distance } = milesFrom(SITE.area.geo, TOWN_POSITIONS[page.town]);
  const miles = Math.round(distance);
  return { ...page, miles, ...(miles > 0 ? { direction: compassDirection(east, north) } : {}) };
};

/* Every town page, our base first and the rest nearest first */
export const getAreaPages = () =>
  AREA_PAGES.map(withDistance).sort((a, b) => a.miles - b.miles || a.town.localeCompare(b.town));

export const getAreaPage = (slug: string) => getAreaPages().find(page => page.slug === slug);

/* The other town pages nearest to this one, for links between them */
export const getNearbyAreas = (page: AreaPage, { count = 3 }: { count?: number } = {}) => {
  const here = TOWN_POSITIONS[page.town];
  return getAreaPages()
    .filter(other => other.slug !== page.slug)
    .map(other => ({ other, distance: milesFrom(here, TOWN_POSITIONS[other.town]).distance }))
    .sort((a, b) => a.distance - b.distance)
    .slice(0, count)
    .map(({ other }) => other);
};

/* The covered towns that don't have a page of their own */
export const getTownsWithoutPages = () => {
  const withPages = new Set<string>(AREA_PAGES.map(page => page.town));
  return SITE.towns.filter(town => !withPages.has(town));
};

/* What the service area map shows: our base, the towns around it, and links to the towns' pages */
export const getServiceAreaMap = () => ({
  centreName: SITE.area.locality,
  towns: getTownPoints({
    centre: { name: SITE.area.locality, ...SITE.area.geo },
    towns: TOWN_POSITIONS
  }),
  links: Object.fromEntries(getAreaPages().map(area => [area.town, ROUTES.area(area.slug)]))
});
