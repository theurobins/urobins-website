// The /estimate/ calculator's numbers: one place to change them. They are PLANNING RANGES, not quotes;
// the exact fixed price follows a short call. Prices were set by the founder on 2026-11-30 to sit well
// below typical agency quotes (an in-house team reusing proven modules), and every build ships within
// 45 days. `agency` is the typical range other Indian agencies quote for the same build, shown beside
// ours as a comparison.
//
// A result is: the solution's base (days, INR range) scaled by the chosen scope, plus each add-on's days
// and INR range (an add-on the solution already includes adds nothing), with the days capped at MAX_DAYS.

export const USD_RATE = 88;
export const MAX_DAYS = 45;
// what other agencies typically take for the same build
export const AGENCY_TIME = '3–6 months';

// the industry filters over the problem cards
export const INDUSTRIES = [
  { id: 'all', name: 'All' },
  { id: 'hospitality', name: 'Hotels & food' },
  { id: 'retail', name: 'Retail & D2C' },
  { id: 'health', name: 'Clinics & fitness' },
  { id: 'education', name: 'Education' },
  { id: 'services', name: 'Services & sales' },
  { id: 'startup', name: 'Startups' },
];

// the problem a business owner recognises (`problem`, in their words), and what we build for it.
// days: calendar days for the essentials; inr / agency: [low, high] in rupees; contact: the matching
// project type on the /contact/ form; service: the service page it belongs to
export const PROBLEMS = [
  {
    id: 'hotel', industry: 'hospitality', contact: 'Custom CRM & automation', service: 'crm-development',
    problem: 'Bookings live in WhatsApp chats and a paper register, and rooms get double-booked.',
    name: 'Hotel & homestay booking CRM',
    text: 'Room calendar, direct bookings with UPI advance, guest records and WhatsApp confirmations.',
    days: 21, inr: [39999, 69999], agency: [250000, 500000],
    stack: ['Room & rate calendar', 'Direct booking page', 'Razorpay UPI', 'WhatsApp confirmations'],
    includes: ['booking', 'dashboard'],
  },
  {
    id: 'restaurant', industry: 'hospitality', contact: 'E-commerce store', service: 'web-development',
    problem: 'Swiggy and Zomato take 25–30% of every order, and I never own my customers.',
    name: 'Own online ordering & QR menu',
    text: 'Commission-free ordering site, table QR menus, a kitchen screen and repeat-order offers.',
    days: 14, inr: [24999, 44999], agency: [150000, 300000],
    stack: ['Ordering website', 'QR table menu', 'Kitchen display', 'Razorpay UPI'],
    includes: ['payments'],
  },
  {
    id: 'store', industry: 'retail', contact: 'E-commerce store', service: 'web-development',
    problem: 'I sell through Instagram DMs and marketplaces, but have no store of my own.',
    name: 'E-commerce store with UPI & COD',
    text: 'Your own branded store: catalogue, cart, UPI and COD, shipping labels and GST invoices.',
    days: 10, inr: [14999, 34999], agency: [100000, 250000],
    stack: ['Shopify or Next.js', 'Razorpay UPI & COD', 'Shiprocket shipping', 'GA4 & Meta pixel'],
    includes: ['payments'],
  },
  {
    id: 'inventory', industry: 'retail', contact: 'Custom CRM & automation', service: 'crm-development',
    problem: 'Stock, billing and GST live in Excel, and I never know what is actually in the godown.',
    name: 'Inventory, billing & GST app',
    text: 'Live stock across shops and godowns, GST bills in seconds, low-stock alerts and daily reports.',
    days: 21, inr: [34999, 64999], agency: [200000, 450000],
    stack: ['React', 'Node.js', 'PostgreSQL', 'Barcode & GST invoices'],
    includes: ['dashboard', 'gst'],
  },
  {
    id: 'clinic', industry: 'health', contact: 'Web app or SaaS', service: 'web-development',
    problem: 'Appointments clash, patients no-show and their records are scattered across files.',
    name: 'Clinic appointments & patient records',
    text: 'Online slots, WhatsApp reminders that cut no-shows, digital prescriptions and patient history.',
    days: 21, inr: [34999, 59999], agency: [200000, 450000],
    stack: ['Booking calendar', 'Patient records', 'WhatsApp reminders', 'Encrypted cloud backups'],
    includes: ['booking'],
  },
  {
    id: 'gym', industry: 'health', contact: 'Web app or SaaS', service: 'web-development',
    problem: 'Memberships expire unnoticed and renewals are chased one phone call at a time.',
    name: 'Gym, salon & studio membership app',
    text: 'Plans, auto renewal reminders, UPI payments, attendance check-in and trainer schedules.',
    days: 14, inr: [24999, 44999], agency: [150000, 300000],
    stack: ['Member app', 'Razorpay subscriptions', 'QR check-in', 'WhatsApp renewals'],
    includes: ['payments'],
  },
  {
    id: 'coaching', industry: 'education', contact: 'Web app or SaaS', service: 'web-development',
    problem: 'Fees, attendance and parent updates run on registers and WhatsApp groups.',
    name: 'School & coaching ERP',
    text: 'Admissions, fee reminders and receipts, attendance, test results and a parent app.',
    days: 21, inr: [34999, 64999], agency: [250000, 500000],
    stack: ['Admin panel', 'Parent & student app', 'Fee collection', 'WhatsApp alerts'],
    includes: ['dashboard'],
  },
  {
    id: 'leads', industry: 'services', contact: 'Custom CRM & automation', service: 'crm-development',
    problem: 'Leads from Instagram, JustDial, ads and calls get lost before anyone follows up.',
    name: 'Sales CRM with WhatsApp follow-ups',
    text: 'Every lead in one pipeline, auto-assigned, with follow-up reminders and WhatsApp templates.',
    days: 18, inr: [29999, 54999], agency: [200000, 400000],
    stack: ['Lead pipeline', 'Meta & Google lead sync', 'WhatsApp Business API', 'Sales reports'],
    includes: ['dashboard', 'whatsapp'],
  },
  {
    id: 'realestate', industry: 'services', contact: 'Custom CRM & automation', service: 'crm-development',
    problem: 'Site-visit leads and property inventory are tracked on paper and in my head.',
    name: 'Real-estate CRM & listings website',
    text: 'Listings site that captures enquiries, a site-visit calendar, broker tracking and inventory.',
    days: 21, inr: [34999, 64999], agency: [250000, 500000],
    stack: ['Listings website', 'Lead & site-visit CRM', 'Inventory', 'WhatsApp follow-ups'],
    includes: ['dashboard'],
  },
  {
    id: 'field', industry: 'services', contact: 'Mobile app (iOS / Android)', service: 'mobile-app-development',
    problem: 'I cannot see where my delivery or field staff are, or which jobs are actually done.',
    name: 'Field-staff & delivery tracking app',
    text: 'Live staff location, job assignment, photo proof of delivery and customer updates.',
    days: 25, inr: [44999, 79999], agency: [300000, 600000],
    stack: ['Flutter staff app', 'Live map tracking', 'Admin dashboard', 'Customer SMS/WhatsApp'],
    includes: ['dashboard', 'app'],
  },
  {
    id: 'website', industry: 'services', contact: 'Website', service: 'web-development',
    problem: 'My website looks outdated, loads slowly and brings in no enquiries.',
    name: 'Business website that brings leads',
    text: 'A fast, mobile-first site with WhatsApp and call buttons, enquiry forms and Google basics.',
    days: 7, inr: [9999, 19999], agency: [60000, 150000],
    stack: ['Next.js or WordPress', 'Lead forms & WhatsApp', 'Google Business Profile', 'Technical SEO'],
    includes: [],
  },
  {
    id: 'mvp', industry: 'startup', contact: 'MVP for a new product', service: 'mvp-development',
    problem: 'I have a startup idea and need a working MVP to show users and investors.',
    name: 'Startup MVP (web or app)',
    text: 'The one core journey built properly, with sign-in, payments and analytics, ready to demo.',
    days: 30, inr: [49999, 99999], agency: [400000, 800000],
    stack: ['Next.js & React', 'Node.js & TypeScript', 'PostgreSQL', 'AWS or Google Cloud'],
    includes: [],
  },
  {
    id: 'app', industry: 'startup', contact: 'Mobile app (iOS / Android)', service: 'mobile-app-development',
    problem: 'Customers keep asking "do you have an app?" and I do not.',
    name: 'iOS & Android app',
    text: 'One Flutter codebase in both stores, with its backend, push notifications and payments.',
    days: 30, inr: [49999, 89999], agency: [350000, 700000],
    stack: ['Flutter (iOS & Android)', 'Node.js API', 'Firebase push', 'Play Store & App Store'],
    includes: ['app'],
  },
  {
    id: 'custom', industry: 'all', contact: 'Something else', service: 'web-development', custom: true,
    problem: 'Something else: describe the problem in your own words.',
    name: 'Custom software for your business',
    text: 'Tell us what slows your business down. We scope a first version that fixes it.',
    days: 21, inr: [29999, 69999], agency: [200000, 500000],
    stack: ['Scoped on a free call', 'Web, app or both', 'Your workflow, automated'],
    includes: [],
  },
];

// how big the first version is: a multiplier on the solution's price and days
export const SCOPES = [
  { id: 'starter', name: 'Launch essentials', text: 'The must-haves to go live fast. Add more once customers use it.', price: 1, time: 1 },
  { id: 'growth', name: 'Growing business', text: 'More roles, reports and automations for a team that is scaling.', price: 1.4, time: 1.3 },
  { id: 'full', name: 'Fully custom', text: 'Every workflow, integration and dashboard tailored to how you work.', price: 1.9, time: 1.6 },
];

export const ADDONS = [
  { id: 'payments', name: 'UPI, cards & COD payments', text: 'Razorpay or Stripe, with refunds and receipts.', days: 2, inr: [4999, 9999] },
  { id: 'whatsapp', name: 'WhatsApp alerts & follow-ups', text: 'Confirmations, reminders and offers on WhatsApp.', days: 3, inr: [5999, 12999] },
  { id: 'dashboard', name: 'Admin dashboard & reports', text: 'Sales, orders and staff in one owner view.', days: 3, inr: [7999, 14999] },
  { id: 'app', name: 'Android & iOS app version', text: 'Your customers get it in the Play Store and App Store.', days: 10, inr: [24999, 44999] },
  { id: 'booking', name: 'Online booking & calendar', text: 'Slots, appointments or tables, without phone tag.', days: 3, inr: [5999, 11999] },
  { id: 'gst', name: 'GST invoices & billing', text: 'Compliant invoices, credit notes and tax reports.', days: 2, inr: [4999, 9999] },
  { id: 'ai', name: 'AI chatbot for customer questions', text: 'Answers FAQs and captures leads 24x7.', days: 3, inr: [7999, 14999] },
  { id: 'language', name: 'Hindi & regional languages', text: 'Serve customers in the language they prefer.', days: 2, inr: [3999, 7999] },
  { id: 'seo', name: 'Google ranking & Business Profile', text: 'Technical SEO and a Maps listing that gets calls.', days: 2, inr: [4999, 9999] },
  { id: 'ads', name: 'Launch ads on Meta & Google', text: 'Campaign setup and tracking for your launch.', days: 2, inr: [5999, 11999] },
  { id: 'cloud', name: 'Hosting, SSL & backups (1 year)', text: 'Fast hosting, daily backups and uptime monitoring.', days: 1, inr: [2999, 5999] },
];
// what other agencies charge for an add-on, as a multiple of ours
export const ADDON_AGENCY = 4;

// the estimate for a pick: { days, inr: [lo, hi], agency: [lo, hi], saving (0-1) }
const charm = (n) => (n < 1000 ? Math.round(n) : Math.max(999, Math.round(n / 1000) * 1000 - 1));
export function estimateFor(solution, scope, addons = []) {
  const extra = addons.filter((a) => !solution.includes.includes(a.id));
  const sum = (k) => extra.reduce((n, a) => n + a.inr[k], 0);
  const raw = Math.round(solution.days * scope.time + extra.reduce((n, a) => n + a.days, 0));
  const days = Math.min(MAX_DAYS, Math.max(5, raw));
  const inr = [charm(solution.inr[0] * scope.price + sum(0)), charm(solution.inr[1] * scope.price + sum(1))];
  const agency = [
    Math.round((solution.agency[0] * scope.price + sum(0) * ADDON_AGENCY) / 10000) * 10000,
    Math.round((solution.agency[1] * scope.price + sum(1) * ADDON_AGENCY) / 10000) * 10000,
  ];
  const saving = Math.max(0, 1 - (inr[0] + inr[1]) / (agency[0] + agency[1]));
  return { days, inr, agency, saving };
}
