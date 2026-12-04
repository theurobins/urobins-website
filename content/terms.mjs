// The terms a client can hold Urobins to (plan 1.5 and 3.4): the home page's summary, the /trust/ page,
// its Markdown twin and llms-full.txt all read this file, so the figures never contradict each other.
//
// STATUS: PROPOSED on 2026-12-03 from the plan (decision D7: late-delivery credits, service-level
// credits, a 30-day fee refund, a "work until the agreed minimum" remedy, and never guaranteeing
// revenue, ROAS or rankings). Every number here is a commercial commitment: the owner and counsel must
// confirm it before deploy (see OVERHAUL-PROGRESS.md). Change a number here and every page follows.
import { SITE } from './site.mjs';

export const TERMS_VERSION = '2026-12-03';

// shown on the home page (six cards)
export const TERMS_SUMMARY = [
  ['Yours from day one', 'Code, domains, hosting, app store, ad and analytics accounts are created in your name, not ours.'],
  ['Fixed price, GST shown', 'Every price is for a written scope, plus 18% GST, with what is not included listed up front.'],
  ['Pay against releases', 'Builds are paid in milestones tied to releases you can click through, never in one lump up front.'],
  ['A 30-day exit', 'End any engagement in its first 30 days and get back the unused part of what you paid in advance.'],
  ['A person in 45 minutes', `In business hours a person replies ${SITE.reply.inline.replace(' in business hours', '')}, and every enquiry is logged in our CRM.`],
  ['Late MVP, you get a credit', 'If we miss the agreed launch date of a fixed-scope MVP for reasons on our side, 5% of the build fee is credited per week, up to 20%.'],
];

// the full list on /trust/: [heading, what it means, what it does not cover]
export const TERMS = [
  ['Everything is in your name from day one', 'Repositories, domains, hosting and cloud accounts, App Store and Google Play accounts, ad accounts, Google Analytics, Search Console, Tag Manager and your CRM are created in your name. We work inside them with access you can remove at any time, and you get the passwords and documentation at handover.', 'Paid third-party tools we already license for our own team stay ours; we never put your data in them without telling you.'],
  ['A fixed price for a written scope', 'Every proposal names the scope, the deliverables, the timeline and the price, plus 18% GST. Anything outside the scope is priced and agreed in writing before work on it starts.', 'Cloud, domain, app store and third-party fees, ad spend and WhatsApp message fees are paid to the provider at cost, in your name.'],
  ['Milestone payments', 'Builds are paid in three milestones: 30% to start, 40% when the second release is on a staging link you can click through, and 30% at launch. Monthly work is billed at the start of each month.', 'A paid validation sprint, an audit or a pitch deck is paid in full up front, because it is short and fixed.'],
  ['A 30-day exit', 'End any engagement in its first 30 days, for any reason. For a build, we refund what you paid in advance for work not yet delivered and hand over everything made so far. For monthly work, we refund that first month’s management fee.', 'Ad spend, third-party fees and work already delivered and accepted are not refunded.'],
  ['A late MVP earns you a credit', 'If we miss the agreed launch date of a fixed-scope MVP for reasons on our side, 5% of the build fee is credited for each week it is late, up to 20%.', 'Delays from scope changes, late content or feedback from your side, or app store review times move the date by the same amount.'],
  ['Uptime on what we run', 'For apps we host and run on a care plan, we target 99.9% monthly uptime. If a month falls short, 10% of that month’s care fee is credited.', 'Planned maintenance we announce 48 hours ahead and outages at the cloud provider itself do not count.'],
  ['Leads: we keep working until the agreed minimum', 'When we run ads and lead follow-up together, we agree a minimum number of qualified leads in writing, with a written definition of “qualified”. If we miss it over the agreed period, we keep working without our management fee until we reach it.', 'Ad spend continues to be paid by you; the minimum assumes the agreed budget and offer.'],
  ['What we never promise', 'We never guarantee revenue, return on ad spend, search rankings, app store features or funding. They depend on your offer, your market and your budget as much as on our work, and anyone who guarantees them is guessing.', 'We do guarantee what we control: the work, its timelines, its quality and how fast we reply.'],
  ['A mutual NDA before you share anything', 'We sign a mutual NDA before you share confidential plans, data or code, and we treat anything sent through the site as confidential.', ''],
];

// the published service levels (plan 1.5): what happens, and how fast
export const SERVICE_LEVELS = [
  ['Reply to a new enquiry', `A person, ${SITE.reply.inline} (${SITE.reply.hours}); by 10:30am the next working day otherwise`],
  ['An estimate you ask us to email', 'Sent at once, by our own system'],
  ['Written proposal after a scoping call', 'Within 2 working days'],
  ['Free idea session plan', 'Within 48 hours of the session'],
  ['Releases on a build', 'A release you can click through every 2 weeks'],
  ['Critical incident on an app we run', 'A person working on it within 1 hour, any day'],
  ['Monthly report on marketing work', 'By the 5th working day of the month, with a live dashboard in between'],
];

// how payments to Urobins work, and how to spot someone pretending to be us (impersonation notice)
export const PAYMENT_SAFETY = [
  'We only ask for payment by bank transfer or UPI to an account in the name of Urobins, the same name on our GST invoice.',
  'We never ask for payment to a personal account, by gift card or in cryptocurrency, and we never offer jobs or work-from-home tasks for a fee.',
  `If anyone asks you to pay Urobins in any other way, or offers a job in our name, do not pay: write to ${SITE.support} and we will confirm within business hours.`,
];
