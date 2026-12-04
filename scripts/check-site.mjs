// After `npm run build`: every internal link and asset in dist/**/*.html must resolve to a file in
// dist/, and every URL in the sitemap must exist. Run in CI (.github/workflows/build.yml) and locally
// with `npm run check`. Exits 1 on any failure.
import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve(process.argv[2] || 'dist');
const broken = new Map();
let refs = 0;
const exists = (u) => {
  u = u.split('#')[0].split('?')[0];
  if (!u) return true;
  let f = path.join(dist, decodeURIComponent(u));
  if (u.endsWith('/')) f = path.join(f, 'index.html');
  return fs.existsSync(f);
};
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const f = path.join(d, e.name);
  if (e.isDirectory()) return walk(f);
  if (!e.name.endsWith('.html')) return;
  // JSON-LD holds absolute URLs; only the page's own markup is checked
  const html = fs.readFileSync(f, 'utf8').replace(/<script type="application\/ld\+json"[\s\S]*?<\/script>/g, '');
  for (const [, u] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    refs++;
    if (!exists(u)) (broken.get(u) || broken.set(u, new Set()).get(u)).add(path.relative(dist, f));
  }
});
walk(dist);

const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const missing = [...sitemap.matchAll(/<loc>https:\/\/urobins\.com([^<]*)<\/loc>/g)].map((m) => m[1]).filter((u) => !exists(u));

console.log(`checked ${refs} internal references and ${sitemap.match(/<loc>/g).length} sitemap URLs`);
for (const [u, pages] of broken) console.log(`broken link ${u} (on ${[...pages].slice(0, 3).join(', ')})`);
for (const u of missing) console.log(`sitemap URL missing from the build: ${u}`);
process.exit(broken.size || missing.length ? 1 : 0);
