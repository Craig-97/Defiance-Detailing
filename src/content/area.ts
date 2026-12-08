import { SITE } from './site';

/*
 * Approximate town centres for the service area map, so each town sits at its real bearing and
 * distance from Livingston. Add one here whenever a town is added to SITE.towns.
 */
export const TOWN_POSITIONS: Record<
  (typeof SITE.towns)[number],
  { latitude: number; longitude: number }
> = {
  Livingston: { latitude: 55.8864, longitude: -3.5231 },
  Bathgate: { latitude: 55.9024, longitude: -3.6436 },
  Linlithgow: { latitude: 55.976, longitude: -3.6 },
  Broxburn: { latitude: 55.934, longitude: -3.471 },
  Uphall: { latitude: 55.931, longitude: -3.503 },
  'East Calder': { latitude: 55.896, longitude: -3.463 },
  'Mid Calder': { latitude: 55.892, longitude: -3.484 },
  'West Calder': { latitude: 55.853, longitude: -3.569 },
  Whitburn: { latitude: 55.866, longitude: -3.688 },
  Armadale: { latitude: 55.897, longitude: -3.702 },
  Blackburn: { latitude: 55.873, longitude: -3.628 },
  Winchburgh: { latitude: 55.958, longitude: -3.465 },
  Pumpherston: { latitude: 55.907, longitude: -3.489 },
  Kirknewton: { latitude: 55.888, longitude: -3.418 }
};
