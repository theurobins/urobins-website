// The /estimate/ calculator's numbers: one place to change them. They are ILLUSTRATIVE PLANNING
// RANGES, not quotes, and the page says so next to every figure. Review them whenever pricing changes.
// The founder must confirm these before they go live (drafted 2026-11-30 from typical Indian agency
// rates for an in-house, engineering-led team).
//
// A result is: the type's base for the chosen scope (days and an INR range), plus each add-on's days
// and INR range (an add-on the type already includes adds nothing). USD is INR / USD_RATE, rounded.

export const USD_RATE = 88;

// scope tiers, in the order the visitor sees them
export const SCOPES = [
  { id: 'mvp', name: 'Focused MVP', text: 'One core user journey, one or two user roles, the essentials done well.' },
  { id: 'multi', name: 'Multi-role platform', text: 'Several user roles, dashboards, more screens and a few integrations.' },
  { id: 'full', name: 'Full custom + integrations', text: 'A complete product with complex workflows and many integrations.' },
];

// days: calendar days from kickoff to launch; inr: [low, high] in rupees; contact: the matching project
// type on the /contact/ form (the estimator hands its scope over to it)
export const TYPES = [
  {
    id: 'website', contact: 'Website', name: 'Marketing website', text: 'A fast company or product website on a CMS your team can edit.',
    service: 'web-development',
    stack: ['Next.js or WordPress', 'Headless CMS', 'Cloudflare', 'Schema.org & technical SEO'],
    scope: { mvp: { days: 21, inr: [60000, 150000] }, multi: { days: 35, inr: [150000, 350000] }, full: { days: 50, inr: [350000, 700000] } },
    includes: [],
  },
  {
    id: 'webapp', contact: 'Web app or SaaS', name: 'Web app / SaaS', text: 'A browser-based product with sign-in, roles and data.',
    service: 'web-development',
    stack: ['Next.js & React', 'Node.js & TypeScript', 'PostgreSQL', 'AWS or Google Cloud'],
    scope: { mvp: { days: 45, inr: [400000, 800000] }, multi: { days: 75, inr: [800000, 1600000] }, full: { days: 120, inr: [1600000, 3500000] } },
    includes: [],
  },
  {
    id: 'mobile', contact: 'Mobile app (iOS / Android)', name: 'Mobile app (iOS & Android)', text: 'An app in both stores from one Flutter codebase, with its backend.',
    service: 'mobile-app-development',
    stack: ['Flutter (iOS & Android)', 'Node.js API', 'PostgreSQL or Firebase', 'Google Cloud or AWS'],
    scope: { mvp: { days: 45, inr: [450000, 900000] }, multi: { days: 80, inr: [900000, 1800000] }, full: { days: 130, inr: [1800000, 4000000] } },
    includes: [],
  },
  {
    id: 'crm', contact: 'Custom CRM & automation', name: 'Custom CRM & automation', text: 'Your pipeline, roles and follow-ups in one system, with WhatsApp and email.',
    service: 'crm-development',
    stack: ['React', 'Node.js & TypeScript', 'PostgreSQL', 'WhatsApp Business Platform'],
    scope: { mvp: { days: 45, inr: [300000, 600000] }, multi: { days: 70, inr: [600000, 1200000] }, full: { days: 110, inr: [1200000, 2500000] } },
    includes: ['dashboard'],
  },
  {
    id: 'store', contact: 'E-commerce store', name: 'E-commerce store', text: 'A Shopify or custom store with Indian payments, shipping and GST invoices.',
    service: 'web-development',
    stack: ['Shopify (or Next.js for custom)', 'Razorpay', 'Courier integration', 'GA4 & Meta tracking'],
    scope: { mvp: { days: 25, inr: [80000, 200000] }, multi: { days: 40, inr: [200000, 500000] }, full: { days: 75, inr: [500000, 1200000] } },
    includes: ['payments'],
  },
  {
    id: 'audit', contact: 'SEO & digital marketing', name: 'Cloud / SEO audit', text: 'A technical audit of your cloud setup or search visibility, with the fixes ranked.',
    service: 'seo-services',
    stack: ['Google Search Console & GA4', 'PageSpeed Insights', 'AWS / Google Cloud review', 'A prioritised fix list'],
    scope: { mvp: { days: 10, inr: [40000, 100000] }, multi: { days: 21, inr: [100000, 250000] }, full: { days: 45, inr: [250000, 500000] } },
    includes: [],
  },
];

export const ADDONS = [
  { id: 'payments', name: 'Payments: UPI, cards & Stripe', text: 'Razorpay for India, Stripe for international, with refunds and invoices.', days: 4, inr: [40000, 80000] },
  { id: 'whatsapp', name: 'WhatsApp automation', text: 'Notifications and follow-ups on the official WhatsApp Business Platform.', days: 5, inr: [50000, 100000] },
  { id: 'dashboard', name: 'Admin dashboard', text: 'An internal panel to manage users, content, orders and reports.', days: 7, inr: [60000, 150000] },
  { id: 'seo', name: 'Technical SEO & launch marketing', text: 'Search groundwork, analytics and a launch campaign plan.', days: 5, inr: [40000, 100000] },
  { id: 'cloud', name: 'Cloud & CI/CD setup', text: 'Infrastructure as code, automated deploys, monitoring and backups.', days: 3, inr: [30000, 80000] },
];
