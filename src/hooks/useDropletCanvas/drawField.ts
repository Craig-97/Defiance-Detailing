import { Drop, Field } from '~/lib/droplets';
import { SPRITE_RADIUS } from './dropSprite';

export interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

/* Beads this small aren't drawn */
const MIN_RADIUS = 0.3;
/* When more of the beads than this are changing (they all form at the start), redraw everything */
const FULL_REDRAW_SHARE = 0.25;

/* Where a bead's sprite lands. Runners stretch a little in the direction they slide. */
export const spriteBox = (drop: Drop, sprite: { width: number }): Box | undefined => {
  if (drop.r <= MIN_RADIUS) return undefined;
  const size = (sprite.width * drop.r) / SPRITE_RADIUS;
  const height = size * (drop.speed > 0 ? 1.18 : 1);
  return { x: drop.x - size / 2, y: drop.y - height / 2, width: size, height };
};

const same = (a?: Box, b?: Box) =>
  a === b ||
  (!!a && !!b && a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height);

const overlaps = (a: Box, b: Box) =>
  a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

/* Grown to whole device pixels, so a clipped edge never leaves a seam */
const snap = ({ x, y, width, height }: Box, { dpr }: { dpr: number }): Box => {
  const left = Math.floor(x * dpr - 1) / dpr;
  const top = Math.floor(y * dpr - 1) / dpr;
  return {
    x: left,
    y: top,
    width: Math.ceil((x + width) * dpr + 1) / dpr - left,
    height: Math.ceil((y + height) * dpr + 1) / dpr - top
  };
};

/*
 * Draws a field over and over, touching only what changed: most beads sit still, so a frame
 * usually repaints the few patches a runner or a forming bead covers, and nothing at all when
 * nothing moved. Make a new one after the canvas is resized, which wipes it.
 */
export const createFieldPainter = ({
  ctx,
  sprite,
  dpr
}: {
  ctx: CanvasRenderingContext2D;
  sprite: HTMLCanvasElement;
  dpr: number;
}) => {
  let drawn: (Box | undefined)[] = [];

  return (field: Field) => {
    const boxes = field.drops.map(drop => spriteBox(drop, sprite));
    const changed = boxes.flatMap((box, index) => (same(box, drawn[index]) ? [] : [index]));
    if (changed.length === 0) return;

    const everything = changed.length > boxes.length * FULL_REDRAW_SHARE;
    const patches = everything
      ? [{ x: 0, y: 0, width: field.width, height: field.height }]
      : changed
          .flatMap(index => [drawn[index], boxes[index]])
          .filter(box => box !== undefined)
          .map(box => snap(box, { dpr }));

    ctx.save();
    ctx.beginPath();
    for (const patch of patches) ctx.rect(patch.x, patch.y, patch.width, patch.height);
    ctx.clip();
    ctx.clearRect(0, 0, field.width, field.height);
    for (const box of boxes) {
      if (box && patches.some(patch => overlaps(box, patch))) {
        ctx.drawImage(sprite, box.x, box.y, box.width, box.height);
      }
    }
    ctx.restore();
    drawn = boxes;
  };
};
