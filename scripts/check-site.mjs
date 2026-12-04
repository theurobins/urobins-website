// After `npm run build`: every internal link and asset in dist/**/*.html must resolve to a file in
// dist/, and every URL in the sitemap must exist. The languages are checked too: each page's
// <html lang dir> matches its folder (src/i18n/locales.mjs: /hinglish/ hi-Latn, /ur/ ur rtl …, else en), every hreflang
// alternate exists and names the page back (with x-default), no noindex page is in the sitemap or an
// hreflang cluster, and firebase.json noindexes every location page's Markdown twin. Run in CI
// (.github/workflows/build.yml) and locally with `npm run check`. Exits 1 on any failure.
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
const { LOCALES } = await import('../src/i18n/locales.mjs');
const pagesInfo = new Map(); // '/hinglish/agra/' -> { lang, alts: Map(hreflang -> path), noindex }
const problems = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const f = path.join(d, e.name);
  if (e.isDirectory()) return walk(f);
  if (!e.name.endsWith('.html')) return;
  const raw = fs.readFileSync(f, 'utf8');
  if (e.name === 'index.html') {
    const url = `/${path.relative(dist, path.dirname(f)).split(path.sep).join('/')}/`.replace(/^\/\/$/, '/');
    const [, lang, dir] = /<html lang="([^"]+)" dir="([^"]+)"/.exec(raw) || [];
    const loc = Object.values(LOCALES).find((x) => x.prefix && x.prefix === url.split('/')[1]) || LOCALES.en;
    if (lang !== loc.htmlLang || dir !== loc.dir) problems.push(`${url}: <html lang="${lang}" dir="${dir}">, expected ${loc.htmlLang} ${loc.dir}`);
    const alts = new Map([...raw.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="https:\/\/urobins\.com([^"]*)"/g)].map((m) => [m[1], m[2]]));
    pagesInfo.set(url, { lang, alts, noindex: /<meta name="robots" content="noindex/.test(raw) });
  }
  // JSON-LD holds absolute URLs; only the page's own markup is checked
  const html = raw.replace(/<script type="application\/ld\+json"[\s\S]*?<\/script>/g, '');
  for (const [, u] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    refs++;
    if (!exists(u)) (broken.get(u) || broken.set(u, new Set()).get(u)).add(path.relative(dist, f));
  }
});
walk(dist);

// hreflang: reciprocal, self-referencing, with x-default, and never pointing at a noindex page
let clusters = 0;
for (const [url, info] of pagesInfo) {
  if (!info.alts.size) continue;
  clusters++;
  if (info.noindex) problems.push(`${url}: noindex page carries hreflang`);
  if (!info.alts.has('x-default')) problems.push(`${url}: hreflang without x-default`);
  if (![...info.alts.values()].includes(url)) problems.push(`${url}: hreflang does not include the page itself`);
  for (const [lang, href] of info.alts) {
    const target = pagesInfo.get(href);
    if (!target) { problems.push(`${url}: hreflang ${lang} -> ${href} is not built`); continue; }
    if (target.noindex) problems.push(`${url}: hreflang ${lang} -> ${href} is noindex`);
    if (lang !== 'x-default' && ![...target.alts.values()].includes(url)) problems.push(`${url}: ${href} does not link back (hreflang ${lang})`);
  }
}

// firebase.json (one folder up) must noindex every location page's Markdown twin
const { TEMPLATE_LOCATIONS } = await import('../content/locations.mjs');
// (it lives outside this repository, so CI skips this part)
const fbFile = path.join(dist, '..', '..', 'firebase.json');
if (fs.existsSync(fbFile)) {
  const fb = JSON.parse(fs.readFileSync(fbFile, 'utf8'));
  const mdRule = fb.hosting.headers.find((h) => h.regex && h.regex.includes('locations)/index'));
  for (const l of TEMPLATE_LOCATIONS) {
    if (!mdRule || !new RegExp(mdRule.regex).test(`/${l.slug}/index.md`)) problems.push(`firebase.json: /${l.slug}/index.md is not in the location Markdown noindex rule`);
  }
}

const sitemap = fs.readFileSync(path.join(dist, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>https:\/\/urobins\.com([^<]*)<\/loc>/g)].map((m) => m[1]);
const missing = locs.filter((u) => !exists(u));
for (const u of locs) if (pagesInfo.get(u)?.noindex) problems.push(`sitemap lists noindex page ${u}`);

console.log(`checked ${refs} internal references, ${sitemap.match(/<loc>/g).length} sitemap URLs, <html lang> on ${pagesInfo.size} pages and ${clusters} hreflang clusters`);
for (const [u, pages] of broken) console.log(`broken link ${u} (on ${[...pages].slice(0, 3).join(', ')})`);
for (const u of missing) console.log(`sitemap URL missing from the build: ${u}`);
for (const p of problems) console.log(p);
process.exit(broken.size || missing.length || problems.length ? 1 : 0);
