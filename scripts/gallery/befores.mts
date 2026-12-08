/*
 * Makes placeholder before/after pairs for the gallery from one stock photo each: the "after" is
 * the photo cropped to 3:2, the "before" the same crop dulled and hazed with mottled grime. PLACEHOLDERS only: replace with real job photos before launch.
 *
 *   npx tsx scripts/gallery/befores.mts <source.jpg> <name> <top 0-1> [interior]
 *
 * Interiors get slightly less haze and keep a little more colour. Writes src/assets/images/gallery/<name>-after.jpg and <name>-before.jpg. `top` places the 3:2
 * crop down a portrait photo (0 = top, 1 = bottom).
 */
import sharp from 'sharp';

const WIDTH = 1600;
const HEIGHT = Math.round((WIDTH * 2) / 3);
const OUT = 'src/assets/images/gallery';

/* Mulberry32: a small seeded random, so the same photo always gets the same grime */
const seeded = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/* Smooth fractal noise, 0-255, built from random grids scaled up and summed */
const fractalNoise = async (random: () => number) => {
  const total = new Float32Array(WIDTH * HEIGHT);
  let weightSum = 0;
  for (const [cells, weight] of [
    [6, 1],
    [14, 0.6],
    [36, 0.35],
    [90, 0.2]
  ] as const) {
    const rows = Math.round((cells * 2) / 3);
    const grid = Buffer.from(
      Array.from({ length: cells * rows }, () => Math.round(random() * 255))
    );
    const layer = await sharp(grid, { raw: { width: cells, height: rows, channels: 1 } })
      .resize(WIDTH, HEIGHT, { kernel: 'cubic' })
      .raw()
      .toBuffer();
    for (let i = 0; i < total.length; i++) total[i] += layer[i] * weight;
    weightSum += weight;
  }
  return total.map(value => value / weightSum);
};

const main = async () => {
  const [source, name, topArgument, kind] = process.argv.slice(2);
  if (!source || !name) throw new Error('Usage: befores.mts <source.jpg> <name> <top> [interior]');
  const interior = kind === 'interior';
  const random = seeded([...name].reduce((sum, char) => sum * 31 + char.charCodeAt(0), 7));

  const meta = await sharp(source).metadata();
  const scale = WIDTH / meta.width;
  const scaledHeight = Math.round(meta.height * scale);
  const top = Math.round((scaledHeight - HEIGHT) * Number(topArgument ?? 0.5));
  // A photo wider than 3:2 is cropped at the sides instead, keeping its centre
  const after =
    scaledHeight < HEIGHT
      ? await sharp(source).resize(WIDTH, HEIGHT, { fit: 'cover' }).toBuffer()
      : await sharp(source)
          .resize(WIDTH)
          .extract({ left: 0, top, width: WIDTH, height: HEIGHT })
          .toBuffer();
  await sharp(after).jpeg({ quality: 82, mozjpeg: true }).toFile(`${OUT}/${name}-after.jpg`);

  // Dull: less colour, less contrast, blacks lifted
  const dull = await sharp(after)
    .modulate({ saturation: interior ? 0.55 : 0.5, brightness: 0.94 })
    .linear(0.78, 26)
    .removeAlpha()
    .raw()
    .toBuffer();

  // Grime: a brown-grey haze, thicker where the noise is high
  const noise = await fractalNoise(random);
  const grime = [118, 108, 96];
  const pixels = Buffer.alloc(WIDTH * HEIGHT * 3);
  for (let i = 0; i < noise.length; i++) {
    const amount = Math.min(0.55, Math.max(0, (noise[i] - 95) / 160)) * (interior ? 0.85 : 1);
    for (let channel = 0; channel < 3; channel++) {
      const index = i * 3 + channel;
      pixels[index] = dull[index] * (1 - amount) + grime[channel] * amount;
    }
  }

  await sharp(pixels, { raw: { width: WIDTH, height: HEIGHT, channels: 3 } })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(`${OUT}/${name}-before.jpg`);
  console.log(`Wrote ${name}-after.jpg and ${name}-before.jpg`);
};

void main();
