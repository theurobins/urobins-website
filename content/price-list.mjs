// The whole price list by stage, as /pricing/, its Markdown twin and llms-full.txt show it: for each
// stage's services, its packages (content/pricing.mjs) or, for builds priced by scope, the estimator's
// launch-essentials range (content/estimate.mjs). Built here so the page and the text files agree.
import { STAGES, SERVICES } from './site.mjs';
import { PACKAGES } from './pricing.mjs';
import { PRODUCTS, baseRange, dayRange } from './estimate.mjs';

// builds priced by the estimator: the problem cards that stand for each service
const FROM_ESTIMATOR = {
  'web-development': ['website', 'store'],
  'mobile-app-development': ['app'],
  'mvp-development': ['mvp'],
  'crm-development': ['crm', 'software'],
};
// services quoted per project after a free look (no price shown)
const QUOTED = { 'ai-app-rescue': 'Quoted per codebase after a free first look' };

const slugOf = (href) => href.replace(/^\/|\/$/g, '');

// [{ stage, rows: [{ service, href, name, price, unit, time }] }]
export function priceList() {
  const seen = new Set();
  // a package sold on more than one page (content/pricing.mjs) is listed once, under the page that
  // owns it: the first one PACKAGES names it under
  const owner = (p) => Object.keys(PACKAGES).find((k) => PACKAGES[k].includes(p));
  return STAGES.map((st) => ({
    stage: st,
    rows: st.items.flatMap(([label, href]) => {
      const slug = slugOf(href);
      if (seen.has(slug)) return [];
      seen.add(slug);
      const svc = SERVICES.find((s) => s.slug === slug);
      if (!svc) return [];
      if (PACKAGES[slug]) return PACKAGES[slug].filter((p) => owner(p) === slug).map((p) => ({ service: label, href, name: p.name, pkg: p, unit: p.unit, time: p.time }));
      if (QUOTED[slug]) return [{ service: label, href, name: svc.name, pkg: { quoted: true }, unit: QUOTED[slug], time: 'Agreed after the review' }];
      return (FROM_ESTIMATOR[slug] || []).map((id) => {
        const pr = PRODUCTS.find((x) => x.id === id);
        const [d0, d1] = dayRange(id);
        return { service: label, href, name: pr.id === 'mvp' ? 'Production-ready, launch-ready MVP' : pr.name, pkg: { price: baseRange(id) }, unit: pr.note || 'By scope: see the estimator', time: `First build in ${d0} to ${d1} days` };
      });
    }),
  })).filter((g) => g.rows.length);
}
