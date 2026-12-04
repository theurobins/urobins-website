// The blog: one Markdown file per post in content/blog/. The file name is the URL (/blog/<file-name>/).
// Front matter:
//   title        the <title>, ends in "| Urobins", about 60 characters at most
//   heading      the H1
//   description  meta description, under about 160 characters
//   published    YYYY-MM-DD
//   category     one of CATEGORIES (the blog's filters and the cover colour)
//   takeaways    3-5 one-sentence answers shown first ("Key takeaways"): what AI answers quote
//   faqs         questions people ask, each { q, a } with a self-contained answer (FAQ section + FAQPage)
//   related      service slugs
//   featured     true on the one post shown large at the top of /blog/ (otherwise the newest)
// The "last updated" date is not written by hand: the build sets it when the post's text changes.
// Write for people first: one search intent per post, a direct answer under each question heading,
// facts you can stand behind, and no invented prices, statistics or results. Quote our own prices only
// as tokens ({price:website}, {package:seo-services}: see src/lib/fill.mjs), never typed in.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { fillPrices, fillEntry, priceStamp } from './lib/fill.mjs';

// text that may quote a price: {price:…} and {package:…} tokens are filled from the price list
const priced = () => z.string().transform(fillPrices);

export const CATEGORIES = ['Web development', 'Mobile apps', 'CRM & automation', 'SEO', 'Digital marketing', 'Cloud'];

// the glob loader, with {price:…} tokens filled as each post is stored. The loader caches posts by their
// file's text, so when the price list changes every post is dropped and rendered again
function pricedGlob(options) {
  const inner = glob(options);
  return {
    ...inner,
    name: 'urobins-priced-glob',
    async load(ctx) {
      const stamp = priceStamp();
      if (ctx.meta.get('prices') !== stamp) {
        ctx.store.clear();
        ctx.meta.set('prices', stamp);
      }
      const store = new Proxy(ctx.store, {
        get(target, key) {
          if (key === 'set') return (entry) => target.set(fillEntry(entry));
          const v = target[key];
          return typeof v === 'function' ? v.bind(target) : v;
        },
      });
      return inner.load({ ...ctx, store });
    },
  };
}

const blog = defineCollection({
  loader: pricedGlob({ pattern: '*.md', base: './content/blog' }),
  schema: z.object({
    title: z.string(),
    heading: z.string(),
    description: priced(),
    published: z.coerce.date(),
    category: z.enum(CATEGORIES),
    takeaways: z.array(priced()).default([]),
    faqs: z.array(z.object({ q: priced(), a: priced() })).default([]),
    related: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
  }),
});

export const collections = { blog };
