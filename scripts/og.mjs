// Share images (1200x630 JPEG) for pages that need their own og:image, drawn in the style of the existing
// ones in public/assets/og/: ink on the left, the ribbed blue-violet glass with the blurred mark on the
// right, the logo, an eyebrow, the two-line serif headline and up to three chips.
//   npm run og            writes any image that is missing
//   npm run og -- --force rewrites them all (after a headline changes)
// Text is set as vector outlines read from the site's own woff2 fonts (fontkitten), so the SVG renders
// identically anywhere, without installing fonts. sharp ships with Astro.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { create } from 'fontkitten';
import { SERVICES, SERVICES_PAGE, SOLUTIONS_PAGE, ESTIMATE_PAGE } from '../content/site.mjs';
import { SOLUTIONS } from '../content/solutions.mjs';

const root = join(import.meta.dirname, '..');
const font = (f) => create(readFileSync(join(root, 'src/assets/fonts', f)));
const SERIF = font('instrument-serif-latin.woff2');
const ITALIC = font('instrument-serif-italic-latin.woff2');
const SANS = font('inter-tight-latin.woff2');
const symbols = readFileSync(join(root, 'src/components/Symbols.astro'), 'utf8');
const symbolPath = (id) => new RegExp(`<symbol id="${id}"[\\s\\S]*?\\sd="([^"]+)"`).exec(symbols)[1];
const MARK = symbolPath('logo-mark');
const WORD = symbolPath('logo-word');

const strip = (html) => html.replace(/<[^>]+>/g, '');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// a line of text as one SVG path: { d, width } in px at `size`, baseline at (x, y)
function shape(f, str, size, x, y, tracking = 0) {
  const s = size / f.unitsPerEm;
  let pen = 0;
  const parts = [];
  for (const g of f.glyphsForString(str)) {
    const d = g.path.scale(s, -s).translate(x + pen, y).toSVG();
    if (d) parts.push(d);
    pen += g.advanceWidth * s + tracking;
  }
  return { d: parts.join(''), width: pen - tracking };
}
const width = (f, str, size, tracking = 0) => shape(f, str, size, 0, 0, tracking).width;

function card({ eyebrow, h1, chips }) {
  const [l1, l2] = h1.map(strip);
  // the headline shrinks to fit 760px
  let size = 78;
  while (size > 48 && Math.max(width(SERIF, l1, size), width(ITALIC, l2, size)) > 760) size -= 2;
  const lead = size * 1.02;
  const chipY = 520;
  const h2y = chipY - 52;
  const h1y = h2y - lead;
  const eyeY = h1y - size - 4;
  const eye = shape(SANS, eyebrow.toUpperCase(), 18, 72, eyeY, 1.6);
  const t1 = shape(SERIF, l1, size, 70, h1y);
  const t2 = shape(ITALIC, l2, size, 70, h2y);
  const site = shape(SANS, 'urobins.com', 18, 0, 0);
  const siteD = shape(SANS, 'urobins.com', 18, 1128 - site.width, 88).d;
  let cx = 72;
  const chipEls = chips.slice(0, 3).map((c) => {
    const w = width(SANS, c, 17) + 34;
    if (cx + w > 760) return '';
    const el = `<rect x="${cx}" y="${chipY}" width="${w.toFixed(1)}" height="38" rx="19" fill="#ffffff" fill-opacity="0.07" stroke="#ffffff" stroke-opacity="0.16"/><path d="${shape(SANS, c, 17, cx + 17, chipY + 25).d}" fill="#ffffff" fill-opacity="0.92"/>`;
    cx += w + 10;
    return el;
  }).join('');
  const stripes = Array.from({ length: 70 }, (_, i) => `<rect x="${560 + i * 9}" y="0" width="3" height="630" fill="#ffffff" fill-opacity="${(0.025 + 0.03 * (i % 2)).toFixed(3)}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="band" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#09090b" stop-opacity="0"/>
      <stop offset="0.45" stop-color="#1b17ff" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#5b2cff" stop-opacity="0.95"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.78" cy="0.12" r="0.55">
      <stop offset="0" stop-color="#a98bff" stop-opacity="0.55"/>
      <stop offset="1" stop-color="#a98bff" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="markFill" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#6a67ff"/>
      <stop offset="1" stop-color="#4b48ff"/>
    </linearGradient>
    <filter id="blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter>
  </defs>
  <rect width="1200" height="630" fill="#09090b"/>
  <rect x="420" width="780" height="630" fill="url(#band)"/>
  <rect width="1200" height="630" fill="url(#glow)"/>
  <g filter="url(#blur)" opacity="0.62"><path transform="translate(712 118) scale(1.25)" d="${MARK}" fill="#d9d6ff"/></g>
  ${stripes}
  <path transform="translate(72 64) scale(0.1235)" d="${MARK}" fill="url(#markFill)"/>
  <path transform="translate(132 72) scale(0.1065)" d="${WORD}" fill="#ffffff" fill-rule="evenodd"/>
  <path d="${siteD}" fill="#ffffff" fill-opacity="0.85"/>
  <path d="${eye.d}" fill="#ffffff" fill-opacity="0.6"/>
  <path d="${t1.d}" fill="#ffffff"/>
  <path d="${t2.d}" fill="#ffffff"/>
  ${chipEls}
</svg>`;
}

const jobs = [
  ...SERVICES.map((s) => [s.slug, { eyebrow: s.eyebrow, h1: s.h1Html, chips: s.chips }]),
  ['services', { eyebrow: SERVICES_PAGE.eyebrow, h1: SERVICES_PAGE.h1Html, chips: ['One in-house team', '45-day production MVPs', 'Code & cloud you own'] }],
  ['solutions', { eyebrow: SOLUTIONS_PAGE.eyebrow, h1: SOLUTIONS_PAGE.h1Html, chips: ['Fintech', 'Healthcare', 'SaaS & e-commerce'] }],
  ['estimate', { eyebrow: ESTIMATE_PAGE.eyebrow, h1: ESTIMATE_PAGE.h1Html, chips: ['Timeline', 'Illustrative budget', 'Recommended stack'] }],
  ...SOLUTIONS.map((x) => [`solution-${x.slug}`, { eyebrow: x.eyebrow, h1: x.h1Html, chips: ['MVP in about 45 days', ...x.stack.slice(0, 2)] }]),
];

const force = process.argv.includes('--force');
let made = 0;
for (const [name, data] of jobs) {
  const out = join(root, 'public/assets/og', `${name}.jpg`);
  if (existsSync(out) && !force) continue;
  await sharp(Buffer.from(card(data))).jpeg({ quality: 84, mozjpeg: true }).toFile(out);
  made++;
  console.log(`wrote public/assets/og/${name}.jpg  (${esc(strip(data.h1.join(' ')))})`);
}
console.log(made ? `${made} share image(s) written` : 'every share image already exists (use --force to redraw)');
