// Prices in blog posts come from the one price list, like everywhere else on the site: a post writes a
// token and the build fills it in, so a guide can never quote an old price.
//   {price:website}            a build's whole range from content/estimate.mjs   → ₹40,000–₹2.5L
//   {package:seo-services}     a package from content/pricing.mjs (the first)    → ₹50,000 + GST a month
//   {package:content-studio:1} the package at that index                         → ₹35,000 + GST
// Filled as each post is stored (the blog loader in src/content.config.mjs: the body, the rendered HTML
// and the headings) and in the front matter's description, takeaways and FAQs (its schema). An unknown
// token fails the build.
import { PRODUCTS, baseRange } from '../../content/estimate.mjs';
import { PACKAGES, priceLabel } from '../../content/pricing.mjs';
import { range } from './money.mjs';
import { createHash } from 'node:crypto';

const TOKEN = /\{(price|package):([a-z0-9-]+)(?::(\d+))?\}/g;

export function fillPrices(str) {
  if (typeof str !== 'string' || !str.includes('{')) return str;
  return str.replace(TOKEN, (all, kind, id, i) => {
    if (kind === 'price') {
      if (!PRODUCTS.some((p) => p.id === id && p.tiers)) throw new Error(`Unknown price token ${all}`);
      return range(baseRange(id));
    }
    const p = (PACKAGES[id] || [])[Number(i || 0)];
    if (!p) throw new Error(`Unknown package token ${all}`);
    return priceLabel(p);
  });
}

// a stamp of every price, so cached posts are re-rendered whenever the price list changes
export const priceStamp = () => createHash('sha1').update(JSON.stringify([PRODUCTS.map((p) => p.tiers), PACKAGES])).digest('hex');

// a stored post with its tokens filled: the Markdown body and the rendered HTML (prices hold no HTML
// special characters, so the HTML needs no escaping) and its headings
export function fillEntry(e) {
  const out = { ...e, body: fillPrices(e.body) };
  if (e.rendered) {
    out.rendered = {
      ...e.rendered,
      html: fillPrices(e.rendered.html),
      metadata: e.rendered.metadata && { ...e.rendered.metadata, headings: (e.rendered.metadata.headings || []).map((h) => ({ ...h, text: fillPrices(h.text) })) },
    };
  }
  return out;
}
