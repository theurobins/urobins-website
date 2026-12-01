// Every indexable page with the content it is built from, for sitemap.xml and the pages' dateModified.
// A page's date (lastmod.mjs) changes only when these inputs change. Kept apart from text.mjs because
// it reads the blog collection (astro:content), which astro.config.mjs cannot import.
import { getCollection } from 'astro:content';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SITE, HOME, SERVICES, ABOUT, CONTACT, PORTFOLIO, BLOG, TEAM, GLANCE, ENGAGEMENT, SERVICES_PAGE, SOLUTIONS_PAGE, ESTIMATE_PAGE, LEGAL } from '../../content/site.mjs';
import { WORK } from '../../content/work.mjs';
import { SOLUTIONS } from '../../content/solutions.mjs';
import { PROBLEMS, SCOPES, ADDONS, USD_RATE, AGENCY_TIME, MAX_DAYS } from '../../content/estimate.mjs';
import { lastmod } from './lastmod.mjs';

// newest first
export async function getPosts() {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => b.data.published - a.data.published || a.id.localeCompare(b.id));
}

// the three high-intent guides the home page features ("Notes from the build"), then the newest posts
// fill any gap if one is renamed or removed
export const HOME_GUIDES = ['custom-crm-vs-zoho-vs-hubspot', 'website-cost-india', 'how-long-does-it-take-to-build-an-app'];
export const homeGuides = (posts) => [...HOME_GUIDES.map((id) => posts.find((p) => p.id === id)).filter(Boolean), ...posts.filter((p) => !HOME_GUIDES.includes(p.id))].slice(0, 3);

// the home page's copy lives in its own markup as well as in content/site.mjs
const homeSource = () => readFileSync(join(process.cwd(), 'src', 'pages', 'index.astro'), 'utf8');

export async function pages() {
  const posts = await getPosts();
  // what a page lists from elsewhere (a service page's case studies and guides) is part of its inputs,
  // so adding a related post moves that page's date too
  const cards = (list) => list.map((x) => (x.data ? [x.id, x.data.heading] : [x.slug, x.name]));
  const related = (slugs) => [...WORK.filter((w) => w.related.some((r) => slugs.includes(r))), ...posts.filter((p) => p.data.related.some((r) => slugs.includes(r)))];
  const list = [
    ['/', [SITE, HOME, TEAM, GLANCE, homeSource(), cards(WORK), cards(homeGuides(posts)), SOLUTIONS.map((s) => [s.slug, s.short])]],
    ['/services/', [SERVICES_PAGE, ENGAGEMENT, SERVICES.map((s) => [s.slug, s.name, s.blurb]), SOLUTIONS.map((s) => [s.slug, s.name])]],
    ...SERVICES.map((s) => [`/${s.slug}/`, [s, SITE.booking, cards(related([s.slug]))]]),
    ['/solutions/', [SOLUTIONS_PAGE, SOLUTIONS.map((s) => [s.slug, s.name, s.description])]],
    ...SOLUTIONS.map((s) => [`/solutions/${s.slug}/`, [s, cards(related(s.services))]]),
    ['/estimate/', [ESTIMATE_PAGE, PROBLEMS, SCOPES, ADDONS, USD_RATE, AGENCY_TIME, MAX_DAYS, SITE.booking]],
    ['/about/', [ABOUT, TEAM, GLANCE, SITE.offices, SITE.commitments, HOME.process, SITE.social]],
    ['/portfolio/', [PORTFOLIO, WORK.map((w) => [w.slug, w.name, w.kind, w.industry, w.summary])]],
    ...WORK.map((w) => [`/portfolio/${w.slug}/`, [w]]),
    ['/blog/', [BLOG, posts.map((p) => [p.id, p.data.heading, p.data.description, p.data.published])]],
    ...posts.map((p) => [`/blog/${p.id}/`, [p.data, p.body]]),
    ['/contact/', [CONTACT, ENGAGEMENT, SITE.email, SITE.support, SITE.phone, SITE.offices, SITE.social, SITE.booking]],
    ['/privacy-policy/', [LEGAL.privacy]],
    ['/terms/', [LEGAL.terms]],
  ];
  return list.map(([path, inputs]) => ({ path, lastmod: lastmod(path, inputs) }));
}

export async function lastmodOf(path) {
  return (await pages()).find((p) => p.path === path).lastmod;
}

// the newest date across the site (llms-full.txt's "Last updated")
export async function siteUpdated() {
  return (await pages()).map((p) => p.lastmod).sort().at(-1);
}
