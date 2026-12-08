import emblemImage from '~/assets/brand/emblem.png';

/*
 * The full-resolution emblem (1904×1573, transparent): the concept art upscaled 4× and cut out
 * by scripts/brand/cutout-emblem.mts. For dark backgrounds: its glow is stored as light.
 */
export const EMBLEM_IMAGE = emblemImage;

/* Where the glint's hot core sits in that image, as percentages, for overlaying a live sparkle */
export const EMBLEM_IMAGE_GLINT = { x: 85.86, y: 23.67 };
