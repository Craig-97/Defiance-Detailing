/*
 * What each single-visit service includes, side by side, for the comparison on the services
 * page. Rows name services by slug; a service that isn't bookable drops out of the table, and a
 * row nothing bookable includes drops out with it.
 */

export interface ComparisonRow {
  feature: string;
  slugs: string[];
}

export const COMPARISON: ComparisonRow[] = [
  {
    feature: 'Snow foam and two-bucket hand wash',
    slugs: ['premium-wash', 'mini-valet', 'full-valet']
  },
  {
    feature: 'Wheels and tyres cleaned and dressed',
    slugs: ['premium-wash', 'mini-valet', 'full-valet']
  },
  { feature: 'Spray sealant topper', slugs: ['premium-wash', 'full-valet'] },
  {
    feature: 'Vacuum of seats, carpets and boot',
    slugs: ['mini-valet', 'interior-detailing', 'full-valet']
  },
  {
    feature: 'Dash, console and door cards cleaned',
    slugs: ['mini-valet', 'interior-detailing', 'full-valet']
  },
  {
    feature: 'Interior glass streak-free',
    slugs: ['mini-valet', 'interior-detailing', 'full-valet']
  },
  { feature: 'Upholstery and carpets shampooed', slugs: ['interior-detailing', 'full-valet'] },
  { feature: 'Leather cleaned and conditioned', slugs: ['interior-detailing', 'full-valet'] },
  { feature: 'Iron fallout and tar removed', slugs: ['full-valet'] },
  { feature: 'Paint sealant, up to 3 months', slugs: ['full-valet'] }
];
