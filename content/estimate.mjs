// The /estimate/ calculator's numbers, and the one source of every build price on the site (the FAQs, the
// pricing page, the Markdown twins and llms-full.txt read them from here, so no two pages disagree).
//
// Owner's prices (3 Dec 2026, second round): website ₹40,000–₹2.5L, production-ready MVP ₹1.2L–₹5.5L,
// online store ₹60k–₹2.4L, mobile app ₹80k–₹1.5L, sales CRM ₹1.2L–₹3.2L, business software ₹1.4L–₹3.6L,
// all before 18% GST; the first build goes live in 21 to 45 days depending on complexity. No price is shown
// for an AI-built app rescue or "something else": those are quoted for free after a look. Nothing under
// ₹25,000 (D1); no competitor comparisons (2022 Misleading Advertisements Guidelines).
//
// The estimator is deliberately short (owner: "too complex"): what you need, how big, the estimate.

export const USD_RATE = 88;
export const MIN_DAYS = 21;
export const MAX_DAYS = 45;
export const GST_RATE = 0.18;
// the smallest piece of work Urobins takes on (D1)
export const MIN_ENGAGEMENT = 25000;

// how big the first version is (the three tiers of every product below)
export const SCOPES = [
  { id: 'essentials', name: 'Launch essentials', text: 'The must-haves to go live, built properly.' },
  { id: 'growth', name: 'Growing business', text: 'More pages, roles, reports and automations.' },
  { id: 'full', name: 'Fully custom', text: 'Every workflow and integration, made to fit.' },
];

// what a visitor can pick. tiers: per scope [low ₹, high ₹, first-release days]; null when it is quoted after
// a free look. contact: the matching project type on /contact/; service: the service page it belongs to
export const PRODUCTS = [
  {
    id: 'website', name: 'Business website', service: 'web-development', contact: 'Website',
    text: 'A fast, custom-designed website that brings enquiries, with SEO and analytics built in.',
    tiers: [[40000, 120000, 21], [120000, 180000, 28], [180000, 250000, 35]],
    note: 'A single-page or 2–3 page website costs much less than this. Ask us for a free exact quote.',
    stack: ['Custom design', 'Enquiry forms & WhatsApp', 'Technical SEO', 'GA4 & Search Console'],
  },
  {
    id: 'store', name: 'Online store', service: 'web-development', contact: 'E-commerce store',
    text: 'Your own store with UPI and COD, shipping, GST invoices and a dashboard.',
    tiers: [[60000, 120000, 28], [120000, 180000, 35], [180000, 240000, 45]],
    stack: ['Catalogue & cart', 'Razorpay UPI & COD', 'Shipping & GST invoices', 'Sales dashboard'],
  },
  {
    id: 'mvp', name: 'Production-ready MVP', service: 'mvp-development', contact: 'MVP for a new product',
    text: 'A launch-ready first version of your startup: web or app, with sign-in, payments, tests and monitoring.',
    tiers: [[120000, 250000, 30], [250000, 400000, 40], [400000, 550000, 45]],
    stack: ['Web or mobile app', 'Sign-in & payments', 'Tests & monitoring', 'Cloud in your name'],
  },
  {
    id: 'app', name: 'Mobile app', service: 'mobile-app-development', contact: 'Mobile app (iOS / Android)',
    text: 'One Flutter app for iOS and Android, with its backend and push notifications.',
    tiers: [[80000, 100000, 35], [100000, 125000, 40], [125000, 150000, 45]],
    stack: ['iOS & Android (Flutter)', 'Backend & admin', 'Push notifications', 'Store submission'],
  },
  {
    id: 'crm', name: 'Sales CRM', service: 'crm-development', contact: 'Custom CRM & automation',
    text: 'Every lead in one pipeline, auto-assigned, with WhatsApp follow-ups and sales reports.',
    tiers: [[120000, 180000, 25], [180000, 250000, 35], [250000, 320000, 45]],
    stack: ['Lead pipeline', 'Meta & Google lead sync', 'WhatsApp follow-ups', 'Sales reports'],
  },
  {
    id: 'software', name: 'Business software', service: 'crm-development', contact: 'Custom CRM & automation',
    text: 'Inventory, billing, bookings or operations moved off spreadsheets into one app.',
    tiers: [[140000, 200000, 30], [200000, 280000, 38], [280000, 360000, 45]],
    stack: ['Web app & admin', 'Roles & approvals', 'GST billing or bookings', 'Reports'],
  },
  {
    id: 'rescue', name: 'Fix an AI-built app', service: 'ai-app-rescue', contact: 'Fix or finish an AI-built app',
    text: 'Built with Lovable, Bolt or Cursor and full of bugs? We take it to production.',
    tiers: null,
    note: 'Quoted after a free first look at the code.',
    stack: ['Code & security review', 'Fixes and tests', 'Monitoring & backups'],
  },
  {
    id: 'custom', name: 'Something else', service: 'web-development', contact: 'Something else', custom: true,
    text: 'Describe what you need and we send a free exact quote.',
    tiers: null,
    note: 'Tell us what you need and we send a free exact quote.',
    stack: ['Scoped on a free call'],
  },
];

// what the price covers and what it does not, shown beside every estimate (no drip pricing)
export const EXCLUSIONS = [
  'GST at 18% is added to every price shown.',
  'Cloud, domain, app store and third-party software fees are paid to the provider at cost, in your name.',
  'Ad spend and WhatsApp message fees are paid to Meta and Google directly.',
];

// said under every estimate: smaller and larger projects are quoted for free
export const QUOTE_NOTE = 'Smaller than this, or much larger? Contact us for a free exact quotation.';

// the reasons behind the price (said plainly, once, wherever a price appears)
export const PRICE_REASONS = [
  ['Senior in-house team', 'Design and engineering by our own people. No subcontractors, so no middleman margin and no hand-off losses.'],
  ['Production-ready from release one', 'Security, QA on real devices, monitoring and backups are part of the first release, not an upsell.'],
  ['Fixed scope, milestone payments', 'You pay against releases you can click through, and you own the code and accounts from day one.'],
];

// the estimate for a pick: { days, inr: [lo, hi] } before GST, or null when it is quoted after a look
export function estimateFor(product, scopeIndex = 0) {
  if (!product.tiers) return null;
  const [lo, hi, days] = product.tiers[Math.max(0, Math.min(2, scopeIndex))];
  return { days: Math.min(MAX_DAYS, Math.max(MIN_DAYS, days)), inr: [lo, hi] };
}

// a product's whole range across its tiers (the FAQs and the pricing page quote these)
export const baseRange = (id) => {
  const t = PRODUCTS.find((p) => p.id === id).tiers;
  return [t[0][0], t[2][1]];
};
// a product's first-release days across its tiers, e.g. [21, 35]
export const dayRange = (id) => {
  const t = PRODUCTS.find((p) => p.id === id).tiers;
  return [t[0][2], t[2][2]];
};
