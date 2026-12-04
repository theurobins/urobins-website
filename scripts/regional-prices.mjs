// Prints the regional price table (content/regional-pricing.mjs), from
// the site's own price files, so the review document and any later change show the same numbers.
//   node scripts/regional-prices.mjs
import { PRODUCTS, baseRange } from '../content/estimate.mjs';
import { PACKAGES } from '../content/pricing.mjs';
import { REGIONS, STATUS, withUplift } from '../content/regional-pricing.mjs';
import { range, money } from '../src/lib/money.mjs';

const regions = Object.keys(REGIONS);
const head = ['Item', ...regions.map((r) => `${REGIONS[r].label} (${REGIONS[r].uplift ? `+${REGIONS[r].uplift * 100}%` : 'base'})`)];
const rows = [];
for (const p of PRODUCTS.filter((x) => x.tiers)) {
  rows.push([p.name, ...regions.map((r) => {
    const v = withUplift(baseRange(p.id), r, true);
    return r === 'base' ? `${range(v)} + GST` : `${range(v, 'usd')} (≈ ${range(v)})`;
  })]);
}
for (const [slug, label] of [['seo-services', 'SEO & AI search (a month)'], ['digital-marketing', 'Performance marketing (a month, per platform)'], ['social-media-management', 'Social core (a month)'], ['cloud-devops', 'Cloud care (a month)']]) {
  const base = PACKAGES[slug][0].price;
  rows.push([label, ...regions.map((r) => {
    const v = withUplift(base, r, true);
    return r === 'base' ? `${money(v)} + GST` : `${money(v, 'usd')} (≈ ${money(v)})`;
  })]);
}
console.log(`Status: ${STATUS}${STATUS === 'approved' ? ' (live on the site)' : " (nothing on the site changes until 'approved')"}\n`);
console.log(`| ${head.join(' | ')} |\n|${head.map(() => '---').join('|')}|`);
for (const r of rows) console.log(`| ${r.join(' | ')} |`);
