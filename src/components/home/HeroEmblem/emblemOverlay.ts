import { EMBLEM_DRAW_EASE } from '~/constants/motion';

/* The emblem image's own pixel frame (1904×1573), for overlays drawn to line up with it */
export const EMBLEM_IMAGE_VIEWBOX = '0 0 1904 1573';

/*
 * Maps the vector emblem's units onto the image's pixels. The trace works on the 4× upscale at
 * px = unit × 2 + 60 (scripts/brand/concept.mts); the cut-out then trims 117px from the left
 * and 18px from the top.
 */
export const UNITS_TO_IMAGE = 'translate(-57 42) scale(2)';

/*
 * The glint's flare, in vector units around its centre. Its longest spike is 240 units, so the
 * box is 540 units: 1080 image pixels, 56.7% of the image's width.
 */
export const GLINT_FLARE = { viewBox: '-270 -270 540 540', widthPercent: 56.7, bloom: 90 };

/* The emblem leaning towards the pointer */
export const TILT_SPRING = { bounce: 0.15, visualDuration: 0.6 };

/* The sheen crossing the D: once on arrival, then every 7s */
export const SHEEN_LOOP = {
  duration: 1.5,
  ease: EMBLEM_DRAW_EASE,
  delay: 1.1,
  repeat: Infinity,
  repeatDelay: 5.5
} as const;

/* The glint's twinkle, after it has flared */
export const TWINKLE_LOOP = {
  duration: 1.6,
  ease: 'easeInOut',
  delay: 3,
  repeat: Infinity,
  repeatDelay: 3.4
} as const;
