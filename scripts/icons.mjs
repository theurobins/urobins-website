// The favicons and app icons, from the logo mark: the mark in white on the brand blue (#1B17FF). Blue
// stands out on light and dark browser tabs alike, and the white mark is the contrast (8.6:1). The
// 16 px icon draws the mark larger in its tile, so the six bars stay apart at that size.
// Run: node scripts/icons.mjs (writes public/favicon.ico and public/assets/logo/*)
import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

const MARK = 'M70 0h57l48 84h-58zM150 136l58-105h58l-58 105zM0 191l58-105h58l-58 105zM224 217l58-105h58l-58 105zM75 272l58-105h58l-58 105zM165 219h58l47 84h-57z';
const BLUE = '#1b17ff';

// size: the canvas; share: the mark's width as a share of it; rx: corner radius as a share (0 = square,
// for icons the platform masks itself)
const svg = (size, share, rx) => {
  const w = size * share, k = w / 340, h = 303 * k;
  const x = (size - w) / 2, y = (size - h) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${size * rx}" fill="${BLUE}"/><path transform="translate(${+x.toFixed(3)} ${+y.toFixed(3)}) scale(${+k.toFixed(5)})" fill="#fff" d="${MARK}"/></svg>`;
};
const png = (s) => sharp(Buffer.from(s)).png({ compressionLevel: 9 }).toBuffer();

// an ICO of PNG images
const ico = (images) => {
  const head = Buffer.alloc(6 + 16 * images.length);
  head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(images.length, 4);
  let offset = head.length;
  images.forEach(({ size, buf }, i) => {
    const o = 6 + 16 * i;
    head.writeUInt8(size >= 256 ? 0 : size, o); head.writeUInt8(size >= 256 ? 0 : size, o + 1);
    head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6);
    head.writeUInt32LE(buf.length, o + 8); head.writeUInt32LE(offset, o + 12);
    offset += buf.length;
  });
  return Buffer.concat([head, ...images.map((i) => i.buf)]);
};

const dir = 'public/assets/logo';
await writeFile(`${dir}/favicon.svg`, svg(64, 0.74, 0.22) + '\n');
await writeFile('public/favicon.ico', ico([
  { size: 16, buf: await png(svg(16, 0.84, 0.2)) },
  { size: 32, buf: await png(svg(32, 0.76, 0.22)) },
  { size: 48, buf: await png(svg(48, 0.74, 0.22)) },
]));
// full-bleed squares: iOS and Android round and mask them (the mark sits inside the maskable safe zone)
await writeFile(`${dir}/apple-touch-icon.png`, await png(svg(180, 0.6, 0)));
await writeFile(`${dir}/icon-192.png`, await png(svg(192, 0.56, 0)));
await writeFile(`${dir}/icon-512.png`, await png(svg(512, 0.56, 0)));
console.log('icons written');
