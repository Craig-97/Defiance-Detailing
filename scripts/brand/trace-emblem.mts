/*
 * Traces the emblem's vector shapes (the swoosh and the D) from the upscaled concept, so the
 * vector matches the full-resolution emblem exactly.
 *
 *   npx tsx scripts/brand/trace-emblem.mts docs/brand/emblem-upscaled-x4.png [overlay.png]
 *
 * Each part is masked from the image by colour (the D's greyish metal, the swoosh's purple), its
 * outline followed pixel by pixel, split at sharp corners, smoothed, and fitted with cubic
 * Béziers (Schneider's method). Prints the paths, in emblem units, for emblemPaths.ts. With a
 * second argument, also draws them over the image to check.
 */
import sharp from 'sharp';
import {
  CONCEPT_D,
  CONCEPT_GLINT,
  CONCEPT_SWOOSH,
  CONCEPT_TOP_LEFT,
  renderMask,
  toPx,
  toUnit
} from './concept.mts';

type Point = [number, number];
type Bezier = [Point, Point, Point, Point];

interface Size {
  width: number;
  height: number;
}

/* How far a fitted curve may stray from the traced outline, in pixels (half that in units) */
const TOLERANCE = 1.2;
/* Corners: the outline turns more than this (degrees) over CORNER_SPAN pixels either side */
const CORNER_ANGLE = 50;
const CORNER_SPAN = 10;
/* The glint sits on the swoosh's edge: its outline is bridged across this radius (pixels) */
const GLINT_GAP = 230;
/* The swoosh curves around about here (pixels): its edges are followed as radius by angle from it */
const SWOOSH_CENTRE: Point = [1180, 860];
/* The edges either side of the glint used to bridge it: this far beyond the gap, in radians */
const BRIDGE_SPAN = 0.3;
/* Then eased into the measured edges over this many radians */
const BRIDGE_BLEND = 0.1;

const [input, overlayOut] = process.argv.slice(2);
if (!input) {
  console.error('Usage: npx tsx scripts/brand/trace-emblem.mts <upscaled.png> [overlay.png]');
  process.exit(1);
}

const { data, info } = await sharp(input).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;
const size = { width: W, height: H };

const TOP_LEFT = `<mask id="m"><rect x="-100" y="-100" width="1200" height="1000" fill="#fff"/><path d="${CONCEPT_TOP_LEFT}" fill="#000"/></mask>`;
const near = (path: string, reach: number) =>
  renderMask({
    ...size,
    body: `${TOP_LEFT}<g mask="url(#m)" fill="#fff" stroke="#fff" stroke-width="${reach}" stroke-linejoin="round"><path d="${path}"/></g>`,
    blur: 1
  });
const [nearSwoosh, nearD] = await Promise.all([near(CONCEPT_SWOOSH, 200), near(CONCEPT_D, 60)]);

const pixel = (i: number) => {
  const r = data[i * 3];
  const g = data[i * 3 + 1];
  const b = data[i * 3 + 2];
  const max = Math.max(r, g, b);
  return { peak: max / 255, saturation: max > 0 ? (max - Math.min(r, g, b)) / max : 0 };
};

/* Keeps the largest connected region and fills its holes */
const solidify = (mask: Uint8Array, { width, height }: Size) => {
  const label = new Int32Array(width * height);
  let best = 0;
  let bestSize = 0;
  let next = 1;
  for (let start = 0; start < mask.length; start++) {
    if (!mask[start] || label[start]) continue;
    const stack = [start];
    label[start] = next;
    let count = 0;
    while (stack.length) {
      const i = stack.pop()!;
      count++;
      for (const j of [i - 1, i + 1, i - width, i + width]) {
        if (j >= 0 && j < mask.length && mask[j] && !label[j]) {
          label[j] = next;
          stack.push(j);
        }
      }
    }
    if (count > bestSize) [best, bestSize] = [next, count];
    next++;
  }
  // Holes: whatever the outside can't reach
  const outside = new Uint8Array(width * height);
  const stack: number[] = [];
  for (let x = 0; x < width; x++) stack.push(x, (height - 1) * width + x);
  for (let y = 0; y < height; y++) stack.push(y * width, y * width + width - 1);
  while (stack.length) {
    const i = stack.pop()!;
    if (outside[i] || label[i] === best) continue;
    outside[i] = 1;
    const x = i % width;
    if (x > 0) stack.push(i - 1);
    if (x < width - 1) stack.push(i + 1);
    if (i >= width) stack.push(i - width);
    if (i < (height - 1) * width) stack.push(i + width);
  }
  return Uint8Array.from(outside, v => (v ? 0 : 1));
};

/* Follows a region's outer edge (Moore neighbour tracing), clockwise, as pixel centres */
const outline = (mask: Uint8Array, { width }: Size) => {
  const dirs: Point[] = [
    [1, 0],
    [1, 1],
    [0, 1],
    [-1, 1],
    [-1, 0],
    [-1, -1],
    [0, -1],
    [1, -1]
  ];
  const start = mask.indexOf(1);
  let x = start % width;
  let y = Math.floor(start / width);
  let dir = 0;
  const points: Point[] = [];
  let firstDir = -1;
  for (let guard = 0; guard < 1e7; guard++) {
    points.push([x + 0.5, y + 0.5]);
    let moved = false;
    for (let k = 0; k < 8; k++) {
      const d = (dir + 6 + k) % 8;
      const nx = x + dirs[d][0];
      const ny = y + dirs[d][1];
      if (nx >= 0 && ny >= 0 && nx < width && mask[ny * width + nx]) {
        // Back at the start, about to retrace the first step: the loop is closed
        if (y * width + x === start && d === firstDir) return points.slice(0, -1);
        x = nx;
        y = ny;
        dir = d;
        moved = true;
        break;
      }
    }
    if (!moved) break;
    if (firstDir < 0) firstDir = dir;
  }
  return points;
};

const sub = (a: Point, b: Point): Point => [a[0] - b[0], a[1] - b[1]];
const add = (a: Point, b: Point): Point => [a[0] + b[0], a[1] + b[1]];
const scale = (a: Point, k: number): Point => [a[0] * k, a[1] * k];
const dot = (a: Point, b: Point) => a[0] * b[0] + a[1] * b[1];
const length = (a: Point) => Math.hypot(a[0], a[1]);
const unit = (a: Point): Point => scale(a, 1 / (length(a) || 1));

/* Indices where the outline turns sharply: the local maxima of turning above CORNER_ANGLE */
const corners = (points: Point[]) => {
  const n = points.length;
  const at = (i: number) => points[((i % n) + n) % n];
  const turn = points.map((p, i) => {
    const a = unit(sub(p, at(i - CORNER_SPAN)));
    const b = unit(sub(at(i + CORNER_SPAN), p));
    return (Math.acos(Math.max(-1, Math.min(1, dot(a, b)))) * 180) / Math.PI;
  });
  const found: number[] = [];
  for (let i = 0; i < n; i++) {
    if (turn[i] < CORNER_ANGLE) continue;
    let peak = true;
    for (let k = -CORNER_SPAN; k <= CORNER_SPAN && peak; k++) {
      const j = (((i + k) % n) + n) % n;
      if (turn[j] > turn[i] || (turn[j] === turn[i] && j < i)) peak = false;
    }
    if (peak) found.push(i);
  }
  return found;
};

/* A light moving average, never reaching past the run's ends (its corners stay sharp) */
const smooth = (run: Point[]) =>
  run.map((p, i) => {
    const reach = Math.min(3, i, run.length - 1 - i);
    let sum: Point = [0, 0];
    for (let k = -reach; k <= reach; k++) sum = add(sum, run[i + k]);
    return scale(sum, 1 / (2 * reach + 1));
  });

const bezierAt = ([p0, p1, p2, p3]: Bezier, t: number): Point => {
  const u = 1 - t;
  return add(
    add(scale(p0, u * u * u), scale(p1, 3 * u * u * t)),
    add(scale(p2, 3 * u * t * t), scale(p3, t * t * t))
  );
};
const bezierDerivative = ([p0, p1, p2, p3]: Bezier, t: number): Point => {
  const u = 1 - t;
  return add(
    add(scale(sub(p1, p0), 3 * u * u), scale(sub(p2, p1), 6 * u * t)),
    scale(sub(p3, p2), 3 * t * t)
  );
};
const bezierSecond = ([p0, p1, p2, p3]: Bezier, t: number): Point =>
  add(
    scale(add(sub(p2, scale(p1, 2)), p0), 6 * (1 - t)),
    scale(add(sub(p3, scale(p2, 2)), p1), 6 * t)
  );

/* Least-squares cubic through the points, with fixed end tangents (Schneider) */
const fitOne = (
  points: Point[],
  { params, left, right }: { params: number[]; left: Point; right: Point }
): Bezier => {
  const first = points[0];
  const last = points[points.length - 1];
  let c00 = 0;
  let c01 = 0;
  let c11 = 0;
  let x0 = 0;
  let x1 = 0;
  points.forEach((p, i) => {
    const t = params[i];
    const u = 1 - t;
    const a1 = scale(left, 3 * u * u * t);
    const a2 = scale(right, 3 * u * t * t);
    c00 += dot(a1, a1);
    c01 += dot(a1, a2);
    c11 += dot(a2, a2);
    const base = bezierAt([first, first, last, last], t);
    const off = sub(p, base);
    x0 += dot(a1, off);
    x1 += dot(a2, off);
  });
  const det = c00 * c11 - c01 * c01;
  const chord = length(sub(last, first));
  let alphaL = det ? (x0 * c11 - x1 * c01) / det : 0;
  let alphaR = det ? (c00 * x1 - c01 * x0) / det : 0;
  if (alphaL < chord * 1e-3 || alphaR < chord * 1e-3) alphaL = alphaR = chord / 3;
  return [first, add(first, scale(left, alphaL)), add(last, scale(right, alphaR)), last];
};

const worst = (points: Point[], { bezier, params }: { bezier: Bezier; params: number[] }) => {
  let error = 0;
  let index = Math.floor(points.length / 2);
  points.forEach((p, i) => {
    const d = length(sub(bezierAt(bezier, params[i]), p));
    if (d > error && i > 0 && i < points.length - 1) [error, index] = [d, i];
  });
  return { error, index };
};

const chordParams = (points: Point[]) => {
  const params = [0];
  for (let i = 1; i < points.length; i++) {
    params.push(params[i - 1] + length(sub(points[i], points[i - 1])));
  }
  const total = params[params.length - 1] || 1;
  return params.map(v => v / total);
};

/* Newton steps moving each parameter to its point's nearest spot on the curve */
const reparameterise = (
  points: Point[],
  { bezier, params }: { bezier: Bezier; params: number[] }
) =>
  params.map((t, i) => {
    const off = sub(bezierAt(bezier, t), points[i]);
    const d1 = bezierDerivative(bezier, t);
    const d2 = bezierSecond(bezier, t);
    const denominator = dot(d1, d1) + dot(off, d2);
    return denominator ? Math.min(1, Math.max(0, t - dot(off, d1) / denominator)) : t;
  });

const tangentFrom = (points: Point[], { at, towards }: { at: number; towards: number }) => {
  const step = Math.sign(towards - at);
  const reach = Math.min(8, Math.abs(towards - at));
  return unit(sub(points[at + step * reach], points[at]));
};

/* Fits a run of points with as few cubics as stay within TOLERANCE */
const fit = (points: Point[], { left, right }: { left: Point; right: Point }): Bezier[] => {
  if (points.length < 3) {
    const [a, b] = [points[0], points[points.length - 1]];
    const third = length(sub(b, a)) / 3;
    return [[a, add(a, scale(left, third)), add(b, scale(right, third)), b]];
  }
  let params = chordParams(points);
  let bezier = fitOne(points, { params, left, right });
  let { error, index } = worst(points, { bezier, params });
  for (let pass = 0; pass < 6 && error > TOLERANCE && error < TOLERANCE * 6; pass++) {
    params = reparameterise(points, { bezier, params });
    bezier = fitOne(points, { params, left, right });
    ({ error, index } = worst(points, { bezier, params }));
  }
  if (error <= TOLERANCE) return [bezier];
  // Split at the worst point, with a shared tangent there
  const centre = unit(
    sub(points[Math.max(0, index - 3)], points[Math.min(points.length - 1, index + 3)])
  );
  return [
    ...fit(points.slice(0, index + 1), { left, right: centre }),
    ...fit(points.slice(index), { left: scale(centre, -1), right })
  ];
};

/* Traces one part: mask → outline → corners → smoothed runs → Béziers, in units */
const trace = (mask: Uint8Array) => {
  const points = outline(solidify(mask, size), size);
  const found = corners(points);
  const cuts = found.length ? found : [0, Math.floor(points.length / 2)];
  const curves: Bezier[] = [];
  cuts.forEach((from, k) => {
    const to = cuts[(k + 1) % cuts.length];
    const run: Point[] = [];
    for (let i = from; ; i = (i + 1) % points.length) {
      run.push(points[i]);
      if (i === to && run.length > 1) break;
    }
    const kept = smooth(run);
    curves.push(
      ...fit(kept, {
        left: tangentFrom(kept, { at: 0, towards: kept.length - 1 }),
        right: tangentFrom(kept, { at: kept.length - 1, towards: 0 })
      })
    );
  });
  const round = (v: number) => Math.round(toUnit(v) * 10) / 10;
  const pt = ([x, y]: Point) => `${round(x)} ${round(y)}`;
  return (
    `M${pt(curves[0][0])} ` +
    curves.map(([, c1, c2, end]) => `C${pt(c1)} ${pt(c2)} ${pt(end)}`).join(' ') +
    ' Z'
  );
};

// The D: greyish metal near the concept's D (the purple shadow beside it isn't metal)
const dMask = new Uint8Array(W * H);
// The swoosh: its purple paint near the concept's swoosh, never the D
const swooshMask = new Uint8Array(W * H);
for (let i = 0; i < W * H; i++) {
  const { peak, saturation } = pixel(i);
  dMask[i] = nearD[i] > 127 && peak > 0.2 && saturation < 0.5 ? 1 : 0;
  swooshMask[i] = nearSwoosh[i] > 127 && !dMask[i] && peak > 0.45 && saturation > 0.55 ? 1 : 0;
}
const glint: Point = [toPx(CONCEPT_GLINT.x), toPx(CONCEPT_GLINT.y)];

/* Least-squares quadratic through (x, y) pairs, as a function */
const quadratic = (pairs: Point[]) => {
  // Normal equations for a + b·x + c·x²
  const m = [0, 1, 2, 3, 4].map(k => pairs.reduce((sum, [x]) => sum + x ** k, 0));
  const v = [0, 1, 2].map(k => pairs.reduce((sum, [x, y]) => sum + y * x ** k, 0));
  const a = [
    [m[0], m[1], m[2], v[0]],
    [m[1], m[2], m[3], v[1]],
    [m[2], m[3], m[4], v[2]]
  ];
  for (let col = 0; col < 3; col++) {
    for (let row = col + 1; row < 3; row++) {
      const f = a[row][col] / a[col][col];
      for (let k = col; k < 4; k++) a[row][k] -= f * a[col][k];
    }
  }
  const c = [0, 0, 0];
  for (let row = 2; row >= 0; row--) {
    let rest = a[row][3];
    for (let k = row + 1; k < 3; k++) rest -= a[row][k] * c[k];
    c[row] = rest / a[row][row];
  }
  return (x: number) => c[0] + c[1] * x + c[2] * x * x;
};

/*
 * The glint's flare washes out the swoosh's paint, so no colour test finds its edges there. Seen
 * from the swoosh's centre, each edge is a smooth radius-by-angle curve: both are fitted from just
 * either side of the glint, carried across it, and eased back into the measured edge.
 */
const bridgeGlint = (mask: Uint8Array) => {
  const polar = ([x, y]: Point) => {
    const off = sub([x, y], SWOOSH_CENTRE);
    return { angle: Math.atan2(off[1], off[0]), radius: length(off) };
  };
  const at = polar(glint);
  const halfGap = Math.asin(GLINT_GAP / at.radius);
  const reach = halfGap + BRIDGE_SPAN;
  const steps = 1200;
  const nearest = (off: number) => Math.round(((off + reach) / (2 * reach)) * steps);
  // Per angle step, the band's inner and outer radius along the ray, as the mask has them
  const measured = Array.from({ length: steps + 1 }, (_, k) => {
    const angle = at.angle - reach + (2 * reach * k) / steps;
    // The longest unbroken run along the ray is the band (stray glow pixels sit apart from it)
    let best = { inner: 0, outer: 0, count: 0 };
    let run = { inner: 0, outer: 0, count: 0 };
    for (let r = at.radius - 400; r < at.radius + 300; r += 0.5) {
      const x = Math.round(SWOOSH_CENTRE[0] + r * Math.cos(angle));
      const y = Math.round(SWOOSH_CENTRE[1] + r * Math.sin(angle));
      if (x < 0 || y < 0 || x >= W || y >= H || !mask[y * W + x]) {
        run = { inner: 0, outer: 0, count: 0 };
        continue;
      }
      run = { inner: run.count ? run.inner : r, outer: r, count: run.count + 1 };
      if (run.count > best.count) best = run;
    }
    return best.count < 40 ? null : { off: angle - at.angle, inner: best.inner, outer: best.outer };
  });
  const beside = measured.filter(m => m && Math.abs(m.off) >= halfGap) as {
    off: number;
    inner: number;
    outer: number;
  }[];
  const innerAt = quadratic(beside.map(m => [m.off, m.inner]));
  const outerAt = quadratic(beside.map(m => [m.off, m.outer]));
  const out = Uint8Array.from(mask);
  for (let i = 0; i < W * H; i++) {
    const { angle, radius } = polar([i % W, Math.floor(i / W)]);
    const off = angle - at.angle;
    if (Math.abs(off) > halfGap + BRIDGE_BLEND) continue;
    if (radius < at.radius - 400 || radius > at.radius + 300) continue;
    // Across the gap the fitted edges; beyond it, easing over to the measured ones
    const ease = Math.min(1, Math.max(0, (Math.abs(off) - halfGap) / BRIDGE_BLEND));
    const real = measured[nearest(off)];
    const inner = real ? innerAt(off) * (1 - ease) + real.inner * ease : innerAt(off);
    const outer = real ? outerAt(off) * (1 - ease) + real.outer * ease : outerAt(off);
    out[i] = radius >= inner && radius <= outer ? 1 : 0;
  }
  return out;
};
const swoosh = trace(bridgeGlint(swooshMask));
const d = trace(dMask);

console.log(`export const SWOOSH_PATH =\n  '${swoosh}';\n`);
console.log(`export const D_PATH =\n  '${d}';`);

if (overlayOut) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><g transform="translate(60 60) scale(2)" fill="none" stroke-width="1"><path d="${swoosh}" stroke="#00ff88"/><path d="${d}" stroke="#ff3355"/></g></svg>`;
  const drawn = await sharp(input)
    .composite([{ input: Buffer.from(svg) }])
    .png()
    .toBuffer();
  await sharp(drawn).toFile(overlayOut);
}
