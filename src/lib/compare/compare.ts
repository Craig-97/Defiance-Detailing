/* Pure maths for the before/after compare slider. Positions are percentages from the left. */

export const clampPercent = (value: number) => Math.min(100, Math.max(0, value));

interface Box {
  left: number;
  width: number;
}

/* Where a pointer at `clientX` sits across the slider, as a clamped percentage */
export const percentFromPointer = (clientX: number, box: Box) =>
  box.width > 0 ? clampPercent(((clientX - box.left) / box.width) * 100) : 50;

const STEP = 5;
const BIG_STEP = 20;

/*
 * The new position for a key press on the slider, or undefined for keys it doesn't handle.
 * Arrows move 5% (20% with Shift, or Page Up/Down), Home and End jump to the ends.
 */
export const positionForKey = (
  key: string,
  { value, shift }: { value: number; shift?: boolean }
) => {
  const step = shift ? BIG_STEP : STEP;
  switch (key) {
    case 'ArrowLeft':
    case 'ArrowDown':
      return clampPercent(value - step);
    case 'ArrowRight':
    case 'ArrowUp':
      return clampPercent(value + step);
    case 'PageDown':
      return clampPercent(value - BIG_STEP);
    case 'PageUp':
      return clampPercent(value + BIG_STEP);
    case 'Home':
      return 0;
    case 'End':
      return 100;
    default:
      return undefined;
  }
};

/* The CSS clip-path that shows the "before" image left of the handle */
export const beforeClipPath = (percent: number) => `inset(0 ${100 - percent}% 0 0)`;

/* How the slider is announced: "60% before, 40% after" */
export const compareValueText = (percent: number) => {
  const before = Math.round(percent);
  return `${before}% before, ${100 - before}% after`;
};
