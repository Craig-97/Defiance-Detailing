/*
 * Renders water beads and running drops onto the emblem's clean metal, following how beading
 * looks on a real waxed panel:
 *
 * - Lots of tiny beads, fewer middling, a handful of large; irregular, some merged.
 * - Each bead lenses the metal behind it (flipped, shrunk). The edge facing the light is the
 *   shadowed one; the inside of the far edge glows where the bead focuses the light; one small,
 *   sharp highlight sits towards the light. No hard outline.
 * - A few drops have run: a fuller bead at the bottom, a thin tapering trail above it, and the
 *   trail's path swept clear of small beads.
 */

interface Size {
  width: number;
  height: number;
}

interface Scene {
  size: Size;
  /* Distance of each pixel from the metal's edge */
  dist: Float32Array;
  /* The clean metal, seen through the water */
  face: Float32Array[];
  /* Where the water is drawn */
  target: Float32Array[];
  /* 0 to 1: how crowded with beads each spot should be, measured from the concept's beading */
  crowd: Float32Array;
}

interface Part {
  x: number;
  y: number;
  rx: number;
  ry: number;
  angle: number;
  wobble: [number, number, number, number];
}

interface Run {
  /* The bead at the bottom */
  head: Part;
  length: number;
  sway: number;
  phase: number;
}

/* Where a point sits in a piece of water: 0 at its centre, 1 at its edge */
interface Hit {
  d: number;
  /* Outward direction at that point */
  nx: number;
  ny: number;
  /* Size of the piece in pixels, and the point the lens shows */
  size: number;
  refX: number;
  refY: number;
}

/* Kept clear of the bevel round the metal's edge */
const MARGIN = 21;
/* Towards the light, which sits up and to the right like the emblem's glint */
const LIGHT = { x: 0.55, y: -0.835 };
const SEED = 11;
const BEAD_TARGET = 5200;
const RUNS = 4;
/* Runs that would land above and left of this (pixels) are drawn as still beads */
const STILL_BEFORE = { x: 900, y: 750 };

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smoothstep = (value: number, [from, to]: [number, number]) => {
  const t = clamp01((value - from) / (to - from));
  return t * t * (3 - 2 * t);
};

const mulberry32 = (seed: number) => () => {
  let t = (seed += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const sample = (
  plane: Float32Array,
  { width: W, height: H, x, y }: Size & { x: number; y: number }
) => {
  const cx = Math.min(W - 2, Math.max(0, x));
  const cy = Math.min(H - 2, Math.max(0, y));
  const x0 = Math.floor(cx);
  const y0 = Math.floor(cy);
  const fx = cx - x0;
  const fy = cy - y0;
  const i = y0 * W + x0;
  return (
    plane[i] * (1 - fx) * (1 - fy) +
    plane[i + 1] * fx * (1 - fy) +
    plane[i + W] * (1 - fx) * fy +
    plane[i + W + 1] * fx * fy
  );
};

const hitPart = (part: Part, { px, py }: { px: number; py: number }): Hit => {
  const dx = px - part.x;
  const dy = py - part.y;
  const cos = Math.cos(part.angle);
  const sin = Math.sin(part.angle);
  const lx = (dx * cos + dy * sin) / part.rx;
  const ly = (-dx * sin + dy * cos) / part.ry;
  const [a1, p1, a2, p2] = part.wobble;
  const theta = Math.atan2(ly, lx);
  const reach = 1 + a1 * Math.cos(theta - p1) + a2 * Math.cos(2 * theta - p2);
  // Outward direction: the ellipse's gradient, back in image space
  const gx = lx / part.rx;
  const gy = ly / part.ry;
  const nx = gx * cos - gy * sin;
  const ny = gx * sin + gy * cos;
  const n = Math.hypot(nx, ny) || 1;
  return {
    d: Math.hypot(lx, ly) / reach,
    nx: nx / n,
    ny: ny / n,
    size: Math.sqrt(part.rx * part.ry) * reach,
    refX: part.x - dx * 0.6,
    refY: part.y - dy * 0.6
  };
};

/* The trail a run leaves above its head bead */
const trailAt = (run: Run, t: number) => ({
  x: run.head.x + run.sway * Math.sin(t / 37 + run.phase) * (t / run.length),
  halfWidth: run.head.rx * 0.68 * (1 - t / run.length) ** 0.55 + 1.2
});

const hitRun = (run: Run, point: { px: number; py: number }): Hit => {
  const head = hitPart(run.head, point);
  const t = run.head.y - point.py;
  if (t <= 0 || t >= run.length) return head;
  const { x, halfWidth } = trailAt(run, t);
  const off = point.px - x;
  const d = Math.abs(off) / halfWidth;
  if (d >= head.d) return head;
  return {
    d,
    nx: Math.sign(off) || 1,
    ny: 0,
    size: halfWidth,
    refX: x - off * 0.6,
    refY: point.py
  };
};

/* Shades one pixel of water */
const shade = (scene: Scene, { i, hit }: { i: number; hit: Hit }) => {
  const { d, nx, ny, size } = hit;
  const edgePx = (1 - d) * size;
  const coverage = clamp01(edgePx + 0.5);
  if (coverage <= 0) return;
  const facing = nx * LIGHT.x + ny * LIGHT.y;
  const ref = scene.face.map(plane => sample(plane, { ...scene.size, x: hit.refX, y: hit.refY }));
  // A soft shadowed band inside the edge facing the light; at least a pixel or so wide
  const band = Math.max(0.24, 1.4 / size);
  const rim = smoothstep(d, [1 - band, 1]);
  const k = 0.97 * (1 - rim * (0.12 + 0.34 * Math.max(0, facing)));
  // Light pooled inside the far edge, where the bead focuses it
  const glow = 60 * Math.max(0, -facing) ** 1.3 * Math.exp(-(((d - 0.66) / 0.22) ** 2));
  // One small, sharp highlight towards the light; never smaller than about a pixel
  const ox = (nx * d - LIGHT.x * 0.5) * size;
  const oy = (ny * d - LIGHT.y * 0.5) * size;
  const spot = Math.max(1.1, size * 0.12);
  const highlight = clamp01(Math.exp(-(ox ** 2 + oy ** 2) / spot ** 2) * 1.05);
  scene.target.forEach((plane, c) => {
    let value = ref[c] * k + glow;
    value += (255 - value) * highlight;
    plane[i] = plane[i] * (1 - coverage) + value * coverage;
  });
};

const draw = (
  scene: Scene,
  {
    box,
    hitAt
  }: { box: [number, number, number, number]; hitAt: (point: { px: number; py: number }) => Hit }
) => {
  const { width: W, height: H } = scene.size;
  const [x0, y0, x1, y1] = box;
  for (let py = Math.max(0, Math.floor(y0)); py <= Math.min(H - 1, y1); py++) {
    for (let px = Math.max(0, Math.floor(x0)); px <= Math.min(W - 1, x1); px++) {
      const i = py * W + px;
      if (scene.dist[i] <= 0) continue;
      const hit = hitAt({ px: px + 0.5, py: py + 0.5 });
      if (hit.d < 1.2) shade(scene, { i, hit });
    }
  }
};

/* Marks a disc as taken; returns false (marking nothing) if any of it already was or isn't metal */
const claim = (
  taken: Uint8Array,
  { scene, x, y, r }: { scene: Scene; x: number; y: number; r: number }
) => {
  const { width: W } = scene.size;
  const reach = Math.ceil(r);
  const cells: number[] = [];
  for (let oy = -reach; oy <= reach; oy++) {
    for (let ox = -reach; ox <= reach; ox++) {
      if (ox * ox + oy * oy > r * r) continue;
      const i = (Math.round(y) + oy) * W + Math.round(x) + ox;
      if (taken[i] || scene.dist[i] < MARGIN) return false;
      cells.push(i);
    }
  }
  for (const i of cells) taken[i] = 1;
  return true;
};

const makePart = (random: () => number, { x, y, r }: { x: number; y: number; r: number }): Part => {
  const aspect = 1 + 0.35 * random() ** 2;
  return {
    x,
    y,
    rx: r * aspect,
    ry: r / Math.sqrt(aspect),
    angle: random() * Math.PI,
    wobble: [random() * 0.1, random() * Math.PI * 2, random() * 0.07, random() * Math.PI * 2]
  };
};

/* Draws the water over the scene's target */
export const renderWater = (scene: Scene) => {
  const { width: W, height: H } = scene.size;
  const random = mulberry32(SEED);
  const taken = new Uint8Array(W * H);

  // The runs first, so their trails sweep their paths clear
  for (let attempt = 0, made = 0; attempt < 4000 && made < RUNS; attempt++) {
    const r = 9 + random() * 6;
    const head = makePart(random, { x: random() * W, y: random() * H, r });
    head.rx = r;
    // A running drop is fuller at the bottom
    head.ry = r * 1.25;
    head.y += r * 0.1;
    head.angle = 0;
    const run: Run = {
      head,
      length: 22 + random() * 45,
      sway: 4 + random() * 8,
      phase: random() * 6
    };
    const path: { x: number; y: number; r: number }[] = [{ x: head.x, y: head.y, r: r * 1.3 + 3 }];
    for (let t = 4; t < run.length; t += 4) {
      const { x, halfWidth } = trailAt(run, t);
      path.push({ x, y: head.y - t, r: halfWidth + 5 });
    }
    const fits = path.every(({ x, y, r: reach }) => {
      const i = Math.round(y) * W + Math.round(x);
      return scene.dist[i] > MARGIN + reach && !taken[i];
    });
    if (!fits) continue;
    for (const disc of path) claim(taken, { scene, ...disc, r: disc.r });
    made++;
    // Up in the top left, where the stem's beading is busiest, they stay as big round beads
    if (head.x < STILL_BEFORE.x && head.y < STILL_BEFORE.y) {
      const bead = { ...head, ry: r * 1.05, y: head.y - r * 0.1 };
      draw(scene, {
        box: [head.x - r * 2, head.y - r * 2, head.x + r * 2, head.y + r * 2],
        hitAt: point => hitPart(bead, point)
      });
      continue;
    }
    draw(scene, {
      box: [head.x - r * 2 - 14, head.y - run.length - 2, head.x + r * 2 + 14, head.y + r * 2],
      hitAt: point => hitRun(run, point)
    });
  }

  // Then the beads: mostly tiny, a handful large, gently clustered, and packed tight (and
  // fuller) where the concept's beading was busiest
  for (let attempt = 0, made = 0; attempt < 600000 && made < BEAD_TARGET; attempt++) {
    const x = random() * W;
    const y = random() * H;
    const crowd = scene.crowd[Math.round(y) * W + Math.round(x)] ?? 0;
    // Busier spots get fuller beads, packed close, rather than a dusting of tiny ones
    const r = 1.6 + 1.6 * crowd + (20 - 2 * crowd) * random() ** (3.4 - 1.1 * crowd);
    const cluster = 0.5 + 0.5 * Math.sin(x / 160 + 1.3) * Math.sin(y / 120 + 0.4);
    if (random() > 0.15 + 0.85 * Math.max(cluster * 0.55, crowd)) continue;
    // Some larger beads have merged with a neighbour
    const merged = r > 5 && random() < 0.15;
    if (!claim(taken, { scene, x, y, r: r * (merged ? 2 : 1.4 - 0.3 * crowd) + 1.5 - 0.8 * crowd }))
      continue;
    const parts = [makePart(random, { x, y, r })];
    if (merged) {
      const angle = random() * Math.PI * 2;
      const gap = r * (0.6 + random() * 0.35);
      parts.push(
        makePart(random, {
          x: x + Math.cos(angle) * gap,
          y: y + Math.sin(angle) * gap,
          r: r * (0.5 + random() * 0.3)
        })
      );
    }
    const reach = r * 2.6 + 2;
    draw(scene, {
      box: [x - reach, y - reach, x + reach, y + reach],
      hitAt: point =>
        parts.map(part => hitPart(part, point)).reduce((best, hit) => (hit.d < best.d ? hit : best))
    });
    made++;
  }
};
