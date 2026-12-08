import { SITE, TOWN_POSITIONS } from '~/content';
import { getTownPoints, milesFrom } from './area';

describe('milesFrom', () => {
  const centre = { latitude: 55.8864, longitude: -3.5231 };

  it('puts the centre at the origin', () => {
    expect(milesFrom(centre, centre)).toEqual({ east: 0, north: 0, distance: 0 });
  });

  it('measures north and east in miles', () => {
    const north = milesFrom(centre, {
      latitude: centre.latitude + 0.1,
      longitude: centre.longitude
    });
    expect(north.north).toBeCloseTo(6.9, 1);
    expect(north.east).toBe(0);

    const east = milesFrom(centre, {
      latitude: centre.latitude,
      longitude: centre.longitude + 0.1
    });
    // A degree of longitude is shorter this far north
    expect(east.east).toBeCloseTo(3.88, 1);
    expect(east.north).toBe(0);
  });

  it('places Linlithgow about 7 miles north-west of Livingston', () => {
    const { east, north, distance } = milesFrom(centre, TOWN_POSITIONS.Linlithgow);
    expect(east).toBeLessThan(0);
    expect(north).toBeGreaterThan(0);
    expect(distance).toBeGreaterThan(6);
    expect(distance).toBeLessThan(8);
  });
});

describe('TOWN_POSITIONS', () => {
  it('has a position for every town we cover, all inside the service radius', () => {
    for (const town of SITE.towns) {
      const position = TOWN_POSITIONS[town];
      expect(position, town).toBeDefined();
      expect(milesFrom(SITE.area.geo, position).distance, town).toBeLessThan(SITE.area.radiusMiles);
    }
  });
});

describe('getTownPoints', () => {
  it('leaves out the centre and sorts the rest nearest first', () => {
    const points = getTownPoints({
      centre: { name: 'Livingston', ...TOWN_POSITIONS.Livingston },
      towns: TOWN_POSITIONS
    });
    expect(points.map(point => point.name)).not.toContain('Livingston');
    expect(points).toHaveLength(SITE.towns.length - 1);
    const distances = points.map(point => point.distance);
    expect(distances).toEqual([...distances].sort((a, b) => a - b));
  });
});
