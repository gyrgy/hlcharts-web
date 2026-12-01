/**
 * Draws the icon files browsers and phones ask for from app/icon.svg, the one
 * source: app/favicon.ico (16, 32 and 48 pixels) and app/apple-icon.png (180).
 * Next adds the link tags for all three. Also public/logo.png (400), the link
 * that directories of Hyperliquid tools ask for (Alchemy: 400 × 400, 2026-12-01). Run after changing the SVG and commit
 * the results; the site's build does not run it.
 *
 *   node scripts/make-icons.mjs
 *
 * sharp comes with Next (its optional dependency), not from package.json.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import sharp from 'sharp';

const APP = join(resolve(import.meta.dirname, '..'), 'app');
const ICO_SIZES = [16, 32, 48];
const APPLE_SIZE = 180;
const LOGO_SIZE = 400;
/** The SVG's own size, in pixels at 72 dots per inch: the density that draws it larger. */
const SVG_SIZE = 32;

const svg = readFileSync(join(APP, 'icon.svg'));
/** iOS rounds the corners itself, and draws black behind see-through ones. */
const square = Buffer.from(svg.toString().replace(' rx="7"', ''));

const png = (source, size) =>
  sharp(source, { density: (72 * size) / SVG_SIZE })
    .resize(size, size)
    .png()
    .toBuffer();

/** An .ico file holding PNG images: a 6-byte header, a 16-byte entry per image, then the images. */
function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const at = 6 + 16 * i;
    header.writeUInt8(size, at);
    header.writeUInt8(size, at + 1);
    header.writeUInt16LE(1, at + 4);
    header.writeUInt16LE(32, at + 6);
    header.writeUInt32LE(data.length, at + 8);
    header.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map((image) => image.data)]);
}

const images = await Promise.all(
  ICO_SIZES.map(async (size) => ({ size, data: await png(svg, size) }))
);
writeFileSync(join(APP, 'favicon.ico'), ico(images));
writeFileSync(join(APP, 'apple-icon.png'), await png(square, APPLE_SIZE));
writeFileSync(join(APP, '../public/logo.png'), await png(square, LOGO_SIZE));
console.log(
  `favicon.ico (${ICO_SIZES.join(', ')}), apple-icon.png (${APPLE_SIZE}) and logo.png (${LOGO_SIZE}) written`
);
