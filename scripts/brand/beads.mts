/*
 * Replaces the concept's AI-drawn water beads on the emblem's D with rendered ones.
 *
 * The D's face is cleaned (its marks smoothed away, leaving the metal's gradient and bevelled
 * edge), then water.mts draws beads and a few short runs over it. Where the concept's beading was
 * busiest (up the stem and along the top bar) the new beads are packed tighter and fuller.
 */

import { renderWater } from './water.mts';

interface Size {
  width: number;
  height: number;
}

interface Options extends Size {
  /* 1 where the D's metal is, 0 elsewhere */
  metal: Uint8Array;
}

/* How far in from the metal's edge the bevel runs: left untouched */
const BEVEL = 18;
/* The concept's beading is copied in density only up to here (pixel x): its top right was poor */
const TOP_RIGHT_FROM_X = 1180;
/* How different from the smooth metal a pixel must be to count as bead */
const BEAD_CONTRAST = 10;
/* The stem's top-left corner (pixels above and left of this), where squiggles reach the bevel */
const MARKS_CORNER = { x: 660, y: 700 };

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

/* Separable box blur, three times over: close to a gaussian */
const blur = (src: Float32Array, { width: W, height: H, radius }: Size & { radius: number }) => {
  // Ping-pongs between two scratch buffers, so the source is never written to
  let a = Float32Array.from(src);
  let b = new Float32Array(W * H);
  const pass = (
    from: Float32Array,
    { to, horizontal }: { to: Float32Array; horizontal: boolean }
  ) => {
    const lines = horizontal ? H : W;
    const length = horizontal ? W : H;
    const step = horizontal ? 1 : W;
    for (let line = 0; line < lines; line++) {
      const start = horizontal ? line * W : line;
      let sum = 0;
      for (let k = -radius; k <= radius; k++) {
        sum += from[start + Math.min(length - 1, Math.max(0, k)) * step];
      }
      for (let p = 0; p < length; p++) {
        to[start + p * step] = sum / (2 * radius + 1);
        const out = Math.max(0, p - radius);
        const into = Math.min(length - 1, p + radius + 1);
        sum += from[start + into * step] - from[start + out * step];
      }
    }
  };
  for (let n = 0; n < 3; n++) {
    pass(a, { to: b, horizontal: true });
    [a, b] = [b, a];
    pass(a, { to: b, horizontal: false });
    [a, b] = [b, a];
  }
  return a;
};

/* The metal mask with small holes filled (the old beads' dark outlines fall out of it) */
const closeHoles = ({ width: W, height: H, metal }: Options) => {
  const grown = blur(Float32Array.from(metal), { width: W, height: H, radius: 3 });
  const dilated = Float32Array.from(grown, v => (v > 0.01 ? 1 : 0));
  const shrunk = blur(dilated, { width: W, height: H, radius: 3 });
  const closed = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) closed[i] = metal[i] || shrunk[i] > 0.99 ? 1 : 0;
  return closed;
};

/* Distance in pixels from each metal pixel to the nearest non-metal one (3-4 chamfer) */
const distanceInside = ({ width: W, height: H, metal }: Options) => {
  const dist = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) dist[i] = metal[i] ? 1e6 : 0;
  // Neighbours already visited by each sweep, as [offset, cost]
  const before = [
    [1, 3],
    [W, 3],
    [W + 1, 4],
    [W - 1, 4]
  ];
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const i = y * W + x;
      if (!dist[i]) continue;
      for (const [offset, cost] of before) dist[i] = Math.min(dist[i], dist[i - offset] + cost);
    }
  }
  for (let y = H - 2; y > 0; y--) {
    for (let x = W - 2; x > 0; x--) {
      const i = y * W + x;
      if (!dist[i]) continue;
      for (const [offset, cost] of before) dist[i] = Math.min(dist[i], dist[i + offset] + cost);
    }
  }
  for (let i = 0; i < W * H; i++) dist[i] /= 3;
  return dist;
};

/* The metal's face with every bead smoothed away, as float RGB planes */
const smoothFace = (
  planes: Float32Array[],
  { width: W, height: H, dist }: Size & { dist: Float32Array }
) => {
  const size = { width: W, height: H };
  // Weighted (normalised) blur over the face only, so the black outside doesn't bleed in; the
  // second pass leaves out whatever the first showed to be bead rather than metal
  const smoothWith = (weight: Float32Array) => {
    const den = blur(weight, { ...size, radius: 22 });
    return planes.map(plane => {
      const num = blur(
        plane.map((v, i) => v * weight[i]),
        { ...size, radius: 22 }
      );
      return num.map((v, i) => (den[i] > 1e-4 ? v / den[i] : 0));
    });
  };
  const weight = Float32Array.from(dist, d => (d > BEVEL ? 1 : 0));
  const first = smoothWith(weight);
  const bead = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) {
    if (!weight[i]) continue;
    const off = Math.max(...planes.map((plane, c) => Math.abs(plane[i] - first[c][i])));
    bead[i] = off < 9 ? 0 : 1;
  }
  // Grow the left-out spots a little, so bead edges go too
  const grownBead = blur(bead, { ...size, radius: 3 });
  const metalOnly = Float32Array.from(weight, (w, i) => (w && grownBead[i] <= 0.04 ? 1 : 0));
  return smoothWith(metalOnly);
};

/* Greyscale dilation: each pixel becomes the brightest within `radius` (a square) */
const brightest = (
  src: Float32Array,
  { width: W, height: H, radius }: Size & { radius: number }
) => {
  const across = new Float32Array(W * H);
  const out = new Float32Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let best = 0;
      for (let k = Math.max(0, x - radius); k <= Math.min(W - 1, x + radius); k++) {
        best = Math.max(best, src[y * W + k]);
      }
      across[y * W + x] = best;
    }
  }
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let best = 0;
      for (let k = Math.max(0, y - radius); k <= Math.min(H - 1, y + radius); k++) {
        best = Math.max(best, across[k * W + x]);
      }
      out[y * W + x] = best;
    }
  }
  return out;
};

/*
 * The bevel band is left untouched by the cleaning, but at the stem's top-left corner some of the
 * concept's dark AI squiggles reach into it. Clears there only marks far darker than both the
 * metal right beside them and the smooth face, filling them from the metal around them. Kept to
 * that corner: elsewhere the bevel's own darker lines (inner edges, the bowl) would pass the test.
 */
const clearBevelMarks = (
  planes: Float32Array[],
  { width: W, height: H, dist, face }: Size & { dist: Float32Array; face: Float32Array[] }
) => {
  const size = { width: W, height: H };
  const band = (i: number) =>
    dist[i] > 1 && dist[i] <= BEVEL + 8 && i % W < MARKS_CORNER.x && i / W < MARKS_CORNER.y;
  const light = Float32Array.from({ length: W * H }, (_, i) =>
    Math.max(planes[0][i], planes[1][i], planes[2][i])
  );
  const nearby = brightest(light, { ...size, radius: 4 });
  const mark = Float32Array.from(light, (l, i) => {
    if (!band(i)) return 0;
    const smooth = Math.max(face[0][i], face[1][i], face[2][i]);
    return nearby[i] - l > 45 && smooth - l > 35 ? 1 : 0;
  });
  // Grow each mark a touch so its soft edge goes too, then fill from the unmarked metal around it
  const grown = blur(mark, { ...size, radius: 1 });
  const keep = Float32Array.from(grown, (v, i) => (v < 0.05 && dist[i] > 1 ? 1 : 0));
  const den = blur(keep, { ...size, radius: 4 });
  for (const plane of planes) {
    const num = blur(
      plane.map((v, i) => v * keep[i]),
      { ...size, radius: 4 }
    );
    for (let i = 0; i < W * H; i++) {
      if (grown[i] >= 0.05 && band(i) && den[i] > 1e-3) plane[i] = num[i] / den[i];
    }
  }
};

/* Returns a copy of the RGB image with the D's face cleaned and rendered water drawn over it */
export const rebead = (rgb: Buffer, options: Options) => {
  const { width: W, height: H } = options;
  const size = { width: W, height: H };
  const dist = distanceInside({ ...options, metal: closeHoles(options) });
  const planes = [0, 1, 2].map(c => Float32Array.from({ length: W * H }, (_, i) => rgb[i * 3 + c]));
  const face = smoothFace(planes, { ...size, dist });
  // Cleared on a copy: the bead layout below reads the untouched planes
  const cleared = planes.map(plane => Float32Array.from(plane));
  clearBevelMarks(cleared, { ...size, dist, face });
  const cleanAmount = Float32Array.from(dist, d => clamp01((d - BEVEL) / 8));
  const target = cleared.map((plane, c) =>
    plane.map((v, i) => v * (1 - cleanAmount[i]) + face[c][i] * cleanAmount[i])
  );
  // Where the concept's beads were busiest, on the stem and top bar (its top right was poor)
  const busy = Float32Array.from(dist, (d, i) => {
    if (d <= BEVEL) return 0;
    const off = Math.max(...planes.map((plane, c) => Math.abs(plane[i] - face[c][i])));
    return off > BEAD_CONTRAST ? 1 : 0;
  });
  const spread = blur(busy, { ...size, radius: 30 });
  const inside = [...spread].filter((_, i) => dist[i] > BEVEL).sort((a, b) => a - b);
  const busiest = inside[Math.floor(inside.length * 0.97)] || 1;
  const crowd = Float32Array.from(spread, (v, i) => {
    const x = i % W;
    return clamp01(v / busiest) * clamp01((TOP_RIGHT_FROM_X - x) / 200);
  });
  renderWater({ size, dist, face, target, crowd });
  const out = Buffer.alloc(W * H * 3);
  for (let i = 0; i < W * H * 3; i++) {
    out[i] = Math.min(255, Math.max(0, Math.round(target[i % 3][(i - (i % 3)) / 3])));
  }
  return out;
};
