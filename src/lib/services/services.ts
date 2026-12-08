import { COMPARISON, ComparisonRow, Service, SERVICES } from '~/content';

/*
 * The only way the app reads services, so a service's `status` applies everywhere at once.
 * Pages, nav, sitemap and structured data all go through these.
 */

/* Everything a visitor can see: active services first, then coming soon. Hidden ones never. */
export const getVisibleServices = (services: Service[] = SERVICES) =>
  services
    .filter(service => service.status !== 'hidden')
    .sort((a, b) => Number(a.status === 'coming-soon') - Number(b.status === 'coming-soon'));

/* Services that can be booked and priced today */
export const getActiveServices = (services: Service[] = SERVICES) =>
  services.filter(service => service.status === 'active');

/* Bookable single visits, without plans: the hero's quick links */
export const getActiveVisits = (services: Service[] = SERVICES) =>
  getActiveServices(services).filter(service => !service.plan);

/*
 * The comparison table: bookable single visits as columns, and for each row whether each one
 * includes it. Rows no column includes are left out, so hiding a service never leaves an empty row.
 */
export const getComparison = (
  services: Service[] = SERVICES,
  rows: ComparisonRow[] = COMPARISON
) => {
  const columns = getActiveVisits(services);
  return {
    columns,
    rows: rows
      .map(row => ({
        feature: row.feature,
        included: columns.map(service => row.slugs.includes(service.slug))
      }))
      .filter(row => row.included.some(Boolean))
  };
};

/* A visible service by slug; hidden and unknown slugs give undefined (and a 404) */
export const getVisibleService = (slug: string, services: Service[] = SERVICES) =>
  getVisibleServices(services).find(service => service.slug === slug);

export const isBookable = (service: Service) => service.status === 'active';

/*
 * The visible services split into plans (featured on their own) and single visits (the cards).
 * A hidden plan drops out like any service, leaving the cards to fill the grid.
 */
export const getServiceGroups = (services: Service[] = SERVICES) => {
  const visible = getVisibleServices(services);
  return {
    plans: visible.filter(service => service.plan),
    visits: visible.filter(service => !service.plan)
  };
};

/* The lowest starting price across bookable services, for "from £x" copy */
export const getLowestPrice = (services: Service[] = SERVICES) => {
  const prices = getActiveServices(services)
    .map(service => service.priceFrom)
    .filter((price): price is number => price !== undefined);
  return prices.length > 0 ? Math.min(...prices) : undefined;
};

export const formatPrice = (pounds: number) => `£${pounds.toLocaleString('en-GB')}`;
