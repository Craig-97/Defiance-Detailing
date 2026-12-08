/*
 * The map's frame in miles. Every town we list is within about 7 miles, so the map shows 9
 * (the full 15-mile radius would squash them into the middle); the copy states the radius.
 * The frame adds a margin for the outer ring's label.
 */
export const MAP_RADIUS = 9;
const FRAME = 9.9;
export const MAP_VIEWBOX = `${-FRAME} ${-FRAME} ${FRAME * 2} ${FRAME * 2}`;
/* Where the radar disc sits inside that frame, as an inset percentage */
export const DISC_INSET = `${((FRAME - MAP_RADIUS) / (FRAME * 2)) * 100}%`;

export const RINGS = [3, 6, 9];

/* Sizes in miles, so marks and labels keep their size on screen whatever the frame */
export const MARK = { dot: 0.24, centre: 0.4, label: 0.66, ringLabel: 0.5, halo: 0.2, line: 0.045 };

/* Seconds per mile for the towns popping in, so they ripple outwards from the centre */
export const RIPPLE_DELAY_PER_MILE = 0.1;

/* How long each town stays highlighted while the map cycles through them on its own */
export const CYCLE_INTERVAL = 2200;

export const DOT_SPRING = { type: 'spring', bounce: 0.5, visualDuration: 0.4 } as const;
