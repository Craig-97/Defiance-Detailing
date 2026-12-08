/*
 * Renders the site's icons from the vector emblem, so they stay crisp at every size:
 *
 *   npx tsx scripts/brand/icons.tsx
 *
 * - src/app/favicon.ico (16 and 32px) and src/app/icon.png: transparent, for browser tabs
 * - src/app/apple-icon.png: on the brand black, for iOS home screens
 * - public/icon-192.png, public/icon-512.png: on black with room to crop, for the web manifest
 * - public/logo.png: on black, the logo search engines read from the structured data
 * - src/assets/brand/emblem-share.png: the full emblem image at 640px, for the share images
 */
import fs from 'node:fs/promises';
import { renderToStaticMarkup } from 'react-dom/server';
import sharp from 'sharp';
import { Emblem } from '../../src/components/ui/Emblem/Emblem';

const BLACK = '#060607';

const emblemSvg = (size: number) =>
  renderToStaticMarkup(<Emblem glint={false} />).replace(
    '<svg ',
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" preserveAspectRatio="xMidYMid meet" `
  );

/* The emblem centred on a square, taking up `fill` of its width */
const render = async ({
  size,
  fill,
  background
}: {
  size: number;
  fill: number;
  background?: string;
}) => {
  const inner = Math.round(size * fill);
  const emblem = await sharp(Buffer.from(emblemSvg(inner)), { density: 300 })
    .resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: background ?? { r: 0, g: 0, b: 0, alpha: 0 }
    }
  })
    .composite([{ input: emblem, gravity: 'centre' }])
    .png()
    .toBuffer();
};

/* An .ico holding PNGs, which every current browser reads */
const ico = (images: { size: number; png: Buffer }[]) => {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + images.length * 16;
  const entries = images.map(({ size, png }) => {
    const entry = Buffer.alloc(16);
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(png.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += png.length;
    return entry;
  });
  return Buffer.concat([header, ...entries, ...images.map(image => image.png)]);
};

const main = async () => {
  const small = await Promise.all(
    [16, 32].map(async size => ({ size, png: await render({ size, fill: 1 }) }))
  );
  await fs.writeFile('src/app/favicon.ico', ico(small));
  await fs.writeFile('src/app/icon.png', await render({ size: 512, fill: 0.94 }));
  await fs.writeFile(
    'src/app/apple-icon.png',
    await render({ size: 180, fill: 0.74, background: BLACK })
  );
  // Maskable icons may be cropped to a circle: keep the emblem inside the middle 80%
  for (const size of [192, 512]) {
    await fs.writeFile(
      `public/icon-${size}.png`,
      await render({ size, fill: 0.68, background: BLACK })
    );
  }
  await fs.writeFile('public/logo.png', await render({ size: 512, fill: 0.8, background: BLACK }));
  await sharp('src/assets/brand/emblem.png')
    .resize(640)
    .png({ compressionLevel: 9 })
    .toFile('src/assets/brand/emblem-share.png');
  console.log('Icons written');
};

main();
