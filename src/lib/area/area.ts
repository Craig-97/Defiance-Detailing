/* Positions on the service area map, in miles from its centre */

interface LatLng {
  latitude: number;
  longitude: number;
}

const MILES_PER_DEGREE_LAT = 69.05;
const MILES_PER_DEGREE_LNG_AT_EQUATOR = 69.17;

/*
 * How far `point` is from `centre` in miles: east and north (an equirectangular projection,
 * accurate to a few metres over a county).
 */
export const milesFrom = (centre: LatLng, point: LatLng) => {
  const east =
    (point.longitude - centre.longitude) *
    MILES_PER_DEGREE_LNG_AT_EQUATOR *
    Math.cos((centre.latitude * Math.PI) / 180);
  const north = (point.latitude - centre.latitude) * MILES_PER_DEGREE_LAT;
  return { east, north, distance: Math.hypot(east, north) };
};

export interface TownPoint {
  name: string;
  east: number;
  north: number;
  distance: number;
}

/* The towns around a centre as map points, nearest first, leaving out the centre's own town */
export const getTownPoints = ({
  centre,
  towns
}: {
  centre: LatLng & { name: string };
  towns: Record<string, LatLng>;
}): TownPoint[] =>
  Object.entries(towns)
    .filter(([name]) => name !== centre.name)
    .map(([name, position]) => ({ name, ...milesFrom(centre, position) }))
    .sort((a, b) => a.distance - b.distance);
