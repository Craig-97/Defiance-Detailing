/*
 * The brand concept's emblem, as the brand scripts see it: the 4× upscale in
 * docs/brand/emblem-upscaled-x4.png, and rough outlines of its parts.
 *
 * The outlines are only generous masks (where to look), in emblem units: px = 2 × unit + 60. The
 * exact shapes are traced from the image (trace-emblem.mts) into emblemPaths.ts. The cut-out
 * keeps using these, so the emblem image never shifts when the traced vector is refined.
 */
import sharp from 'sharp';

export const CONCEPT_SWOOSH =
  'M286 102 C420 38 700 20 830 138 C935 240 925 425 818 535 C700 662 420 742 40 764 C380 722 615 642 748 518 C858 418 868 268 790 180 C700 88 470 70 286 102 Z';

export const CONCEPT_D =
  'M152 186 L655 196 C738 200 772 266 750 336 C732 396 702 424 650 436 L505 472 L578 302 C590 270 578 246 545 246 L302 240 L158 632 C106 588 64 515 64 432 C64 372 116 262 152 186 Z';

/* The concept's lone water drop, hanging in the D's counter: not part of the emblem */
export const CONCEPT_DROP =
  'M400 425 C412 472 440 502 440 550 A60 60 0 0 1 320 550 C320 505 384 472 400 425 Z';

/* The concept's background slashes live in the top-left corner: always cut away */
export const CONCEPT_TOP_LEFT = 'M-100 -100 L430 -100 L-100 300 Z';

/* The glint's hot core, in units */
export const CONCEPT_GLINT = { x: 845, y: 158 };

export const toPx = (unit: number) => unit * 2 + 60;
export const toUnit = (px: number) => (px - 60) / 2;

/* Renders SVG shapes (in units) over the upscale's frame as a greyscale mask */
export const renderMask = ({
  width,
  height,
  body,
  blur
}: {
  width: number;
  height: number;
  body: string;
  blur: number;
}) =>
  sharp(
    Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#000"/><g transform="translate(60 60) scale(2)">${body}</g></svg>`
    )
  )
    .blur(blur)
    .greyscale()
    .raw()
    .toBuffer();
