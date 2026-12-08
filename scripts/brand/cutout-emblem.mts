/*
 * Cuts the upscaled concept emblem out of its black background.
 *
 *   npx tsx scripts/brand/cutout-emblem.mts docs/brand/emblem-upscaled-x4.png
 *
 * The input is the emblem cropped from docs/brand/concept-logo-drip.png at (95, 215), 505×410,
 * then upscaled 4× with Real-ESRGAN (realesrgan-x4plus). concept.mts outlines its parts.
 *
 * The D's metal and the swoosh's purple paint are kept solid. Around them the
 * black matte is removed: alpha is brightness and colour is un-premultiplied, limited to the
 * shapes plus the glint's glow so nothing from the background comes along. The concept's lone
 * water drop is left out, and the D's AI-drawn beads are replaced with rendered water
 * (beads.mts, water.mts). Writes src/assets/brand/emblem.png.
 */
import path from 'node:path';
import sharp from 'sharp';
import { rebead } from './beads.mts';
import {
  CONCEPT_D,
  CONCEPT_DROP,
  CONCEPT_GLINT,
  CONCEPT_SWOOSH,
  CONCEPT_TOP_LEFT,
  renderMask
} from './concept.mts';

const input = process.argv[2];
if (!input) {
  console.error('Usage: npx tsx scripts/brand/cutout-emblem.mts <upscaled.png>');
  process.exit(1);
}

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const OUT = path.resolve('src/assets/brand/emblem.png');
const { data: source, info } = await sharp(input)
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const { width: W, height: H } = info;

const shapes = (body: string, blur: number) => renderMask({ width: W, height: H, body, blur });

const SWOOSH = `<path d="${CONCEPT_SWOOSH}"/>`;
const D = `<path d="${CONCEPT_D}"/>`;
const TOP_LEFT = `<mask id="m"><rect x="-100" y="-100" width="1200" height="1000" fill="#fff"/><path d="${CONCEPT_TOP_LEFT}" fill="#000"/></mask>`;
const grown = (body: string, width: number) =>
  `${TOP_LEFT}<g mask="url(#m)" fill="#fff" stroke="#fff" stroke-width="${width}" stroke-linejoin="round">${body}</g>`;
const [swooshArea, dArea, glintArea, dropArea] = await Promise.all([
  shapes(grown(SWOOSH, 200), 6),
  shapes(grown(D, 60), 6),
  shapes(
    `<ellipse cx="${CONCEPT_GLINT.x}" cy="${CONCEPT_GLINT.y}" rx="250" ry="200" fill="#fff"/>`,
    6
  ),
  shapes(`<path d="${CONCEPT_DROP}" fill="#fff" stroke="#fff" stroke-width="24"/>`, 2)
]);

const NOISE_FLOOR = 6 / 255;
const EDGE_FADE = 90;
// The D's darkest metal is brighter than this; the black around it is darker
const D_METAL_FROM = 0.16;
const saturationOf = (rgb: Buffer, i: number) => {
  const max = Math.max(rgb[i * 3], rgb[i * 3 + 1], rgb[i * 3 + 2]);
  return max > 0 ? (max - Math.min(rgb[i * 3], rgb[i * 3 + 1], rgb[i * 3 + 2])) / max : 0;
};

// The D's metal, judged from the image rather than the trace (which is only approximate, and a
// solid core stopping short of the real edge leaves a seam): bright and greyish (the purple
// shadow beside it isn't metal)
const metal = new Float32Array(W * H);
for (let i = 0; i < W * H; i++) {
  const peak = Math.max(source[i * 3], source[i * 3 + 1], source[i * 3 + 2]) / 255;
  const greyish = clamp01((0.6 - saturationOf(source, i)) / 0.2);
  metal[i] = (dArea[i] / 255) * clamp01((peak - D_METAL_FROM) / 0.12) * greyish;
}
// The concept's AI-drawn beads on the D, replaced with rendered water
const data = rebead(source, {
  width: W,
  height: H,
  metal: Uint8Array.from(metal, value => (value > 0.5 ? 1 : 0))
});

const out = Buffer.alloc(W * H * 4);
for (let i = 0; i < W * H; i++) {
  const r = data[i * 3];
  const g = data[i * 3 + 1];
  const b = data[i * 3 + 2];
  const peak = Math.max(r, g, b) / 255;
  // The concept crop cuts the glint's flares off at the right and top edges: fade them out instead
  const x = i % W;
  const y = (i - x) / W;
  const edgeFade = clamp01((W - 1 - x) / EDGE_FADE) * clamp01(y / EDGE_FADE);
  const keep = (1 - dropArea[i] / 255) * edgeFade;
  const saturation = saturationOf(data, i);
  // Around the swoosh, only coloured light belongs to it: the concept's faint grey rim outside
  // its outer edge doesn't
  const coloured = clamp01((saturation - 0.2) / 0.25);
  // Where the emblem may be: the swoosh's trace grown, the D's trace grown, the glint's glow
  const region =
    Math.max((swooshArea[i] / 255) * coloured, dArea[i] / 255, glintArea[i] / 255) * keep;
  // Kept solid: the D's metal, and the swoosh's paint, judged from the image (the traces are
  // only approximate): strongly purple and lit (the dark shadow band along its outer edge and
  // the glint's paler glow aren't)
  const paint =
    (swooshArea[i] / 255) * clamp01((saturation - 0.7) / 0.15) * clamp01((peak - 0.5) / 0.2);
  const solid = Math.max(metal[i], paint) * keep;
  // Black matte removal: alpha is brightness, colour un-premultiplied, so glow and antialiased
  // edges only ever add light, over any background. Below a small floor it's upscaler noise.
  const glow = peak < NOISE_FLOOR ? 0 : peak * region;
  const alpha = Math.max(solid, glow);
  if (alpha === 0) continue;
  const k = solid + (1 - solid) * (peak > 0 ? 1 / peak : 1);
  out[i * 4] = Math.min(255, Math.round(r * k));
  out[i * 4 + 1] = Math.min(255, Math.round(g * k));
  out[i * 4 + 2] = Math.min(255, Math.round(b * k));
  out[i * 4 + 3] = Math.round(alpha * 255);
}

await sharp(out, { raw: { width: W, height: H, channels: 4 } })
  .trim({ threshold: 0 })
  .png({ compressionLevel: 9 })
  .toFile(OUT);
const meta = await sharp(OUT).metadata();
console.log(`Wrote ${OUT} (${meta.width}×${meta.height})`);
