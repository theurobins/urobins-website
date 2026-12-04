// Every package price on the site outside the estimator: the service pages' "Prices" sections, the
// /pricing/ page (plan 2.4), the Markdown twins and llms-full.txt read it from here.
//
// STATUS: owner's figures of 3 Dec 2026 (second round); the code audit and AI-app rescue are quoted per project. Premium positioning (D1): fixed prices for defined scopes, always
// shown "+ 18% GST", nothing under ₹25,000, no "from as low as" wording (2022 Misleading Advertisements
// Guidelines). Anchored on Indian market references in research_notes/ (UGC: ₹4,000–₹15,000 a video;
// automation care: ₹12,000/₹25,000/₹50,000 a month for 4/8/20 hours; upGrowth: 10% of ad spend or
// ₹50,000 a platform; telecalling seats ₹23,000–₹75,000 a month). The owner must confirm every figure,
// the capacity behind it and a named owner per service before deploy (see OVERHAUL-PROGRESS.md).
//
// A price is a number (fixed), [low, high] (a range for a defined scope) or 0 (free). `per` adds the
// period ("a month"). `unit` says what one unit of capacity buys (plan 2.3).

export const PACKAGES = {
  'idea-session': [
    { name: 'Free idea session', price: 0, time: '30–45 minute call, plan within 48 hours', unit: 'One session per idea', points: ['The idea sharpened with a strategist and an engineer', 'A written one-page plan: who it is for, the smallest version worth building, the risks', 'A rough estimate of cost and time', 'An honest go, no-go or “not yet”'] },
    { name: 'Validation & strategy sprint', price: 45000, time: '1 week', unit: 'One product idea', points: ['Interviews with people you want as customers', 'A feature list for the first version, must-haves first', 'A clickable prototype and a market test plan', 'A written scope and a fixed quote for the build', 'Credited in full against the build if you start with us within 60 days'] },
  ],
  'pitch-deck': [
    { name: 'Fundraising kit', price: 120000, time: '2 weeks', unit: 'One round', points: ['The story worked out with you, then a 12 to 15 slide deck in your brand', 'Market size with sources you can defend', 'A financial model on your own assumptions', 'A one-page teaser and a data room set up', 'A mock investor Q&A session'] },
  ],
  'ui-ux-branding': [
    { name: 'Brand identity', price: 60000, time: '1 week', unit: 'One brand', points: ['Name ideas if you need them', 'Logo, colours, type and a theme, in a short brand guide', 'Domain and social handles checked and claimed', 'Social and presentation templates, yours outright'] },
    { name: 'Product UX & UI design', price: [90000, 300000], time: '1 to 2 weeks', unit: 'Up to 25 screens, or up to 60', points: ['User flows and wireframes', 'UI and a design system in Figma', 'A clickable prototype tested with real users', 'Developer-ready specs, or we build it'] },
  ],
  'social-media-management': [
    { name: 'Social core', price: 35000, per: 'a month', time: 'Minimum 3 months', unit: '2 platforms, 12 posts and 4 reels a month', points: ['A monthly content calendar you approve', 'Design, copy and posting', 'Replies to comments and DMs in business hours', 'A monthly report on reach, followers and enquiries'] },
    { name: 'Social growth', price: 65000, per: 'a month', time: 'Minimum 3 months', unit: '3 platforms, 24 posts, 10 stories and 8 reels a month', points: ['Everything in Social core', 'Paid social campaigns managed (ad spend paid to Meta directly)', 'Creator collaborations, labelled as ads', 'Leads tracked into your CRM'] },
  ],
  'content-studio': [
    { name: 'UGC video pack', price: 50000, time: '10 working days', unit: '5 videos (₹10,000 each)', points: ['Creators who have used the product', 'Labelled as ads from the first second (ASCI)', '12 months of paid use on Meta, Google and YouTube', 'Two rounds of changes'] },
    { name: 'Ad creative pack', price: 35000, time: '7 working days', unit: '10 static and 4 motion creatives', points: ['Sized for Meta, Google and YouTube', 'Built from what your ads data says works', 'Source files included'] },
    // hidden for now (owner, 3 Dec 2026): { name: 'Studio shoot day', price: 75000, ... }
  ],
  'business-automation': [
    { name: 'Automation build', price: [25000, 150000], time: '2 to 4 weeks', unit: 'One workflow set, scoped on a call', points: ['WhatsApp Business Platform set up in your name', 'Lead capture from ads, site and WhatsApp into one pipeline', 'Instant replies, routing and follow-up reminders', 'Dashboards by campaign and salesperson'] },
  ],
  'digital-marketing': [
    { name: 'Performance & digital marketing and lead generation', price: 45000, per: 'a month per ad platform', time: 'Minimum 3 months', unit: 'Or 15% of that platform’s monthly ad spend, whichever is higher', points: ['Google, Meta, YouTube and LinkedIn: all the platforms your buyers use', 'Tracking and landing pages checked before spend', 'Campaigns, audiences and creative tests, optimised weekly', 'Ad spend paid by you to the platforms directly'] },
  ],
  'seo-services': [
    { name: 'SEO audit, fixes and AI search', price: 50000, per: 'a month', time: 'Minimum 3 months', unit: '4 pages, blogs or articles a month, keyword research and updates, technical fixes included', points: ['A full technical audit in the first month, fixed in your codebase or CMS', 'Keyword research, kept up to date', 'Business Profile and citations for local search', 'Monthly report: rankings, AI citations, leads'] },
  ],
  'cloud-devops': [
    { name: 'Cloud care', price: 25000, per: 'a month', time: 'Monthly', unit: 'One production app, 8 hours of changes a month', points: ['Uptime monitoring and alerts', 'Nightly backups with restore tests', 'Security patching', 'Cloud bills paid to the provider at cost, in your name'] },
  ],
};

// Pages added from the keyword research (3 Dec 2026) sell work already priced above, so they show the
// same package objects rather than new prices: performance marketing is the monthly marketing fee, and
// lead generation is that fee plus the automation build that follows up every lead. /pricing/ lists
// each package once (content/price-list.mjs)
PACKAGES['performance-marketing'] = PACKAGES['digital-marketing'];
PACKAGES['lead-generation'] = [...PACKAGES['digital-marketing'], ...PACKAGES['business-automation']];

// the module view on /pricing/ (plan 2.4): how each kind of work is priced
export const MODULES = [
  ['Build sprint', 'A fixed scope, named deliverables and a launch date, paid in milestones', '/estimate/'],
  ['Growth core', 'A monthly fee for ads, SEO or social, with ad spend paid to the platforms directly', '/digital-marketing/'],
  ['Content pod', 'Sold in units: videos or creatives, with turnaround, changes and usage rights stated', '/content-studio/'],
  ['Automation build', 'A one-off build for a defined set of workflows, with platform fees at cost', '/business-automation/'],
];

// an example of how the modules add up for one founder (plan 2.4: show an example bundle total)
export const EXAMPLE_BUNDLE = {
  title: 'Example: a D2C founder launching an online store',
  lines: [
    ['Online store, launch essentials (one-off)', [60000, 120000]],
    ['UGC video pack (one-off)', [50000, 50000]],
    ['Performance marketing on Meta (monthly)', [45000, 45000]],
    ['Social core (monthly)', [35000, 35000]],
  ],
  note: 'Ad spend, WhatsApp message fees, cloud and app store fees are extra and paid to the providers at cost. All prices plus 18% GST.',
};

// "₹75,000 + GST", "₹1.5L–₹3L + GST a month", "Free"
export function priceLabel(p) {
  const fmt = (n) => (n >= 1e5 ? `₹${String(Math.round((n / 1e5) * 10) / 10).replace(/\.0$/, '')}L` : `₹${n.toLocaleString('en-IN')}`);
  if (p.quoted) return 'Free quote';
  if (p.price === 0) return 'Free';
  const body = Array.isArray(p.price) ? (p.price[0] === p.price[1] ? fmt(p.price[0]) : `${fmt(p.price[0])}–${fmt(p.price[1])}`) : fmt(p.price);
  return `${body} + GST${p.per ? ` ${p.per}` : ''}`;
}
