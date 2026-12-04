// Copy for the pages added in the Dec 2026 overhaul: /pricing/ (plan 2.4), /trust/ (1.5, 3.4),
// /editorial-standards/ (D2: the site stays anonymous, so it says how it writes and checks),
// /mathura-vrindavan/ (2.8, the studio's location page, matching its Google Business Profile) and
// /lead-calculator/ (2.5). Figures come from content/pricing.mjs, content/estimate.mjs and
// content/terms.mjs, never typed here.
import { PACKAGES, priceLabel } from './pricing.mjs';
import { baseRange } from './estimate.mjs';
import { range } from '../src/lib/money.mjs';
import { WEST_PCT, GULF_PCT } from './regional-pricing.mjs';

const PK = (slug, i = 0) => priceLabel(PACKAGES[slug][i]);
const P = (id) => range(baseRange(id));

export const PRICING_PAGE = {
  title: 'Website, App & Digital Marketing Cost in India: Our Prices | Urobins',
  description: 'Website, app, MVP, CRM, SEO, social media and digital marketing prices in India: fixed prices plus 18% GST, monthly packages and an example bundle.',
  eyebrow: 'Pricing',
  h1Html: ['Website, app and marketing prices,', '<em>fixed and explained</em>'],
  lede: 'Every price is for a defined scope, plus 18% GST. Build work is paid in milestones; ad spend goes to the platforms directly.',
  notSure: ['Not sure', '<em>where to start?</em>'],
  notSureText: 'Start with the free idea session: 30 to 45 minutes and a written one-page plan with a rough budget, whether or not you build with us.',
  faqs: [
    ['Why do you publish prices?', 'Because founders compare agencies long before they get in touch, and an honest number up front saves both sides a call. A written proposal still confirms the exact price before you pay anything.'],
    ['How much does a website or app cost in India?', `With us, a production-ready business website is ${P('website')}, an online store ${P('store')}, a Flutter app for iOS and Android ${P('app')}, a custom sales CRM ${P('crm')} and a launch-ready MVP ${P('mvp')}, all plus 18% GST. Single-page websites cost much less; ask for a free exact quote.`],
    ['How much does digital marketing cost in India?', `Performance and digital marketing is ${PK('digital-marketing')} (or 15% of that platform’s ad spend, whichever is higher). SEO is ${PK('seo-services')} and social media management starts with Social core at ${PK('social-media-management')}. Each has a three-month minimum, and ad spend is paid to the platforms directly.`],
    ['Are prices plus GST?', 'Yes. Every price on this site is before 18% GST, which is added to the invoice. Clients outside India are billed without Indian GST where the law allows.'],
    ['Are prices different for clients outside India?', `Yes, for clients billed abroad; every client in India pays the published prices. Clients billed in the USA, Canada, the UK, the EU, Australia, New Zealand or Singapore pay ${WEST_PCT}% more, and clients in the Gulf ${GULF_PCT}% more. That covers what serving clients abroad adds: international payment and currency fees, local privacy and accessibility rules, and calls outside our hours. Ad spend, cloud and other pass-through costs stay at cost, and each location page shows its prices with the adjustment included.`],
    ['What is not included?', 'Cloud, domain, app store and third-party software fees, which are paid to the provider at cost and in your name, and ad spend and WhatsApp message fees, which you pay to Meta and Google directly.'],
    ['How do payments work?', 'Builds are paid in three milestones: 30% to start, 40% when the second release is on a staging link you can click through, and 30% at launch. Monthly work is billed at the start of each month. Short fixed pieces (an audit, a sprint, a deck) are paid up front.'],
    ['What is the smallest project you take on?', `We take on work from ₹25,000 plus GST. We do not sell template websites; every build is production-grade, with security, QA, monitoring and backups from the first release.`],
    ['Can I leave if it is not working?', 'Yes. End any engagement in its first 30 days for any reason: we refund what you paid in advance for work not yet delivered and hand over everything made so far. See our terms for the details.'],
  ],
};

export const TRUST_PAGE = {
  title: 'Our Terms, Guarantees & Service Levels | Urobins',
  description: 'What Urobins commits to in writing: everything in your name, fixed prices plus GST, milestone payments, a 30-day exit, late-delivery credits and a 45-minute reply.',
  eyebrow: 'Terms and guarantees',
  h1Html: ['Terms you can', '<em>hold us to</em>'],
  lede: 'Every commitment here goes into your written proposal, before you pay anything.',
  aiTitle: 'How we use AI',
};

export const EDITORIAL_PAGE = {
  title: 'Editorial Standards: How We Write and Check | Urobins',
  description: 'How Urobins writes its guides and pages: first-hand experience, sources for every figure, no invented results or reviews, AI with human review, and corrections.',
  eyebrow: 'Editorial standards',
  h1Html: ['How we write,', '<em>and how we check</em>'],
  lede: 'Our guides are written by the people who do the work. Here is how we write, where our numbers come from and how to report a mistake.',
  rules: [
    ['Written from the work', 'Guides come from projects we have built and run: what it cost, how long it took and what went wrong. Where something is our opinion, we say so.'],
    ['A source for every figure', 'Market figures, prices and research are linked to their source with the date we checked it. Our own figures are labelled as ours.'],
    ['No invented proof', 'We never invent clients, results, reviews, testimonials or statistics. A client is named or quoted only with their written permission, and a result only with their confirmation.'],
    ['Commitments, not claims', 'Where we cannot yet show a result, we publish the standard we commit to instead (for example, about 45 days to a production MVP), and say that it is a commitment.'],
    ['AI with a person accountable', 'We use AI tools to research, draft and check faster. A person on our team edits every page, checks every fact and figure against its source, and answers for what we publish.'],
    ['Prices and dates kept current', 'Every price on the site comes from one price list, plus GST, so pages never disagree. Each page shows when it last changed.'],
    ['Corrections', 'If something we wrote is wrong or out of date, write to us. We fix factual errors quickly and note significant corrections on the page.'],
  ],
};

export const LOCAL_PAGE = {
  // the local searches Google India suggests (keyword research, 3 Dec 2026): "website designing company in
  // mathura", "digital marketing agency in vrindavan", "it company in vrindavan", "seo company in mathura"
  title: 'Website Designing & Digital Marketing in Mathura & Vrindavan | Urobins',
  description: 'Website designing, digital marketing, SEO and app development company in Vrindavan, Mathura, for local businesses, with published prices plus GST.',
  eyebrow: 'IT company in Vrindavan, Mathura',
  h1Html: ['Website, app and digital marketing', '<em>company in Vrindavan, Mathura</em>'],
  lede: 'The Urobins team works from a studio in Rukmani Vihar, Vrindavan. We design websites and build apps and booking systems for businesses across Mathura and Vrindavan, run their digital marketing and SEO, and help them get found on Google Maps, with the same published prices and terms as everyone else.',
  // the problems local businesses bring most often (problem ids in content/estimate.mjs)
  problems: ['website', 'store', 'crm', 'software', 'app'],
  faqs: [
    ['Is there an IT company in Vrindavan?', 'Yes. Urobins is a software and digital marketing company with its studio in Rukmani Vihar, Vrindavan. The team designs and builds websites, apps and CRMs, and runs SEO and ads, for businesses in Vrindavan, Mathura and across India.'],
    ['Do you offer website designing in Mathura and Vrindavan?', `Yes. A production-ready business website is ${P('website')} plus GST, and a single-page or 2–3 page site costs much less: ask for a free exact quote. Every site comes with enquiry forms, WhatsApp, Google Maps and the SEO basics.`],
    ['Are you a digital marketing agency and SEO company in Mathura?', 'Yes. For Mathura and Vrindavan businesses we run Google and Meta ads, social media and local SEO, including your Google Business Profile, so you show up when people nearby search for what you sell.'],
    ['Website banane wala chahiye: who can I call in Mathura or Vrindavan?', 'Call or WhatsApp us. A person from our Vrindavan studio replies within 45 minutes in business hours, and you can meet the team at the studio by appointment.'],
    ['Can we meet at your studio?', 'Yes, by appointment. Book a call or message us on WhatsApp and we will set a time at the studio in Rukmani Vihar, Vrindavan.'],
    ['Do you work with hotels, guest houses and dharamshalas?', 'Yes. We build direct-booking websites with UPI advance payments, room calendars and WhatsApp confirmations, so fewer bookings go through commission-charging apps.'],
    ['Can you help my business show up on Google Maps?', 'Yes. We set up and improve your Google Business Profile, build a local page on your website and set up a steady way to ask every customer for a review.'],
    ['Are your prices different for local businesses?', 'No. Every client gets the same published prices, plus GST, and the same written terms.'],
    ['Do you only work in Mathura and Vrindavan?', 'No. Our founder’s office is in Bengaluru and we work with businesses across India. The studio is simply where the team works.'],
  ],
};

export const CALC_PAGE = {
  title: 'Lead to Revenue Calculator: Ad Spend to Customers | Urobins',
  description: 'Free calculator: see how ad spend, cost per lead, contact rate and close rate turn into customers and revenue, and what faster follow-up is worth. No sign-up.',
  eyebrow: 'Lead-to-revenue calculator',
  h1Html: ['From ad spend', '<em>to paying customers</em>'],
  lede: 'Put in your numbers and see the leads, customers and revenue a month of ads should bring, and what faster follow-up is worth.',
  note: 'The starting figures are only an example. Replace them with your own numbers: your ads dashboard has spend and cost per lead, and your CRM or sales register has contact and close rates.',
};
