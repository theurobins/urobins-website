// Copy and facts for every page, the structured data, sitemap.xml, the Markdown twins, llms.txt,
// llms-full.txt and the agent skill. Edit here; `npm run dev` shows the change and `npm run build`
// writes the site. The home page's own markup (src/pages/index.astro) reads its FAQ, About text and
// contact details from here.
// Fields that end in Html may hold <em> for the serif italic; everything else is plain text.
// Keep the copy as commitments and capabilities, never invented results or client names.
import { baseRange, MIN_ENGAGEMENT } from './estimate.mjs';
import { MORE_SERVICES } from './services-more.mjs';
import { range } from '../src/lib/money.mjs';
import { PACKAGES, priceLabel } from './pricing.mjs';

// every price quoted in prose comes from content/estimate.mjs, so the FAQs always match the estimator
const P = (id) => range(baseRange(id));
// and every package price from content/pricing.mjs: "₹50,000 + GST a month"
const PK = (slug, i = 0) => priceLabel(PACKAGES[slug][i]);

export const SITE = {
  origin: 'https://urobins.com',
  name: 'Urobins',
  // other names the brand is known or said by, for the structured data's alternateName. Misspellings
  // people search for (Yurobins, Eurobins) are answered in the visible FAQ instead, not claimed here
  alternateNames: ['U Robins', 'URobins', 'You Robins', 'The Urobins', 'theurobins'],
  // no site-wide "updated" date: each page's <lastmod> and dateModified come from content/lastmod.json,
  // which the build keeps (src/lib/lastmod.mjs), so a date only moves when that page's content changes
  // The two offices (owner's decision D3, 2026-12-03): Bengaluru is the founder's office, which is also
  // the registered office, so it is the Organization's address. The studio in Vrindavan (Mathura
  // district) is where the team works and is the verified Google Business Profile, so its address is
  // written exactly as on that profile. `line` is the address shown on the pages, word for word as the
  // founder gave it; the other fields are the same address split up for the structured data. `city` is
  // the market named in titles and copy; `locality`, when given, is the town in the postal address.
  offices: [
    { kind: 'head', label: "Founder's office (registered office)", short: "Founder's office", line: '475, 80 Feet Rd, 6th Block, Koramangala, Bengaluru, Karnataka 560095, India', street: '475, 80 Feet Rd, 6th Block, Koramangala', city: 'Bengaluru', region: 'Karnataka', postalCode: '560095', country: 'IN' },
    { kind: 'regional', label: 'Studio', short: 'Studio', line: 'E-20, 2nd Floor, Shri Radha Florence, Rukmani Vihar, Vrindavan, Mathura, Uttar Pradesh, 281121', street: 'E-20, 2nd Floor, Shri Radha Florence, Rukmani Vihar', city: 'Mathura', locality: 'Vrindavan', region: 'Uttar Pradesh', postalCode: '281121', country: 'IN' },
  ],
  basedIn: 'Bengaluru and Vrindavan',
  // a sentence fragment: "Urobins is <where>"
  where: "based in India, with its founder's office in Bengaluru, Karnataka and its studio in Vrindavan, Mathura, Uttar Pradesh",
  // the one-line location, the same in the footer, /about/, the trust page and llms.txt (D3)
  locationLine: "Founder's office: Koramangala, Bengaluru · Studio: Vrindavan, Mathura",
  // company identifiers (plan 0.5). GSTIN given by the owner on 2026-12-03. `cin` stays empty until the
  // owner confirms which registration number applies (a firm or LLP has none, or an LLPIN)
  legal: {
    legalName: 'Urobins',
    gstin: '09AAJFU6704G1ZY',
    cin: '',
    foundingDate: '2026-10-20',
  },
  // the Vrindavan studio's Google Business Profile link (its "Share" link), for hasMap and sameAs. Empty
  // until the owner pastes it in; nothing renders without it
  maps: '',
  // how fast a person replies (owner's decision, 2026-12-03: "keep 45 minutes"), said the same way
  // everywhere. The hours are the ones the reply promise covers
  reply: {
    minutes: 45,
    hours: 'Monday to Saturday, 10am to 7pm IST',
    short: '45-minute reply',
    inline: 'within 45 minutes in business hours',
    sentence: 'A person replies within 45 minutes in business hours (Monday to Saturday, 10am to 7pm IST). Anything sent later gets a reply by 10:30am the next working day.',
  },
  // the WebSite's alternateName (Google site names): only names that really refer to the site
  siteAlternateNames: ['U Robins', 'URobins', 'urobins.com'],
  slogan: 'From idea to paying customers, one accountable team.',
  // the Organization's knowsAbout in the structured data
  knowsAbout: [
    'Web development', 'Website design', 'Web application development', 'E-commerce development',
    'Mobile app development', 'iOS app development', 'Android app development', 'Flutter',
    'UI/UX design', 'Custom CRM development', 'CRM integration', 'Sales automation',
    'Business process automation', 'Cloud computing', 'DevOps', 'AWS', 'Google Cloud', 'Kubernetes',
    'Search engine optimization', 'Technical SEO', 'Local SEO', 'Digital marketing',
    'Performance marketing', 'Google Ads', 'Meta Ads', 'Social media marketing', 'Content marketing',
    'Lead generation', 'WhatsApp automation', 'AI automation', 'Startup consulting', 'Pitch deck design',
    'Branding', 'UGC video production', 'Generative engine optimization',
  ],
  tagline: 'Web and app development, CRM, cloud, SEO and digital marketing agency',
  summary: "Urobins is a web and app development and digital marketing agency in India, with its founder's office in Bengaluru and its studio in Vrindavan. One accountable team takes founders from idea to launched product to paying customers: idea validation, design, web and app builds, MVPs, CRMs and cloud, then SEO, ads, content and lead conversion.",
  // one domain address for new work, the same on the site, the Business Profile and every directory
  email: 'hello@urobins.com',
  support: 'support@urobins.com',
  phone: '+91 8755060559',
  phoneHref: '+918755060559',
  whatsapp: 'https://wa.me/918755060559',
  social: [
    ['Instagram', 'https://www.instagram.com/theurobins/', 'i-instagram'],
    ['LinkedIn', 'https://www.linkedin.com/company/theurobins/', 'i-linkedin'],
    ['X', 'https://x.com/theurobins', 'i-x'],
    ['Facebook', 'https://www.facebook.com/theurobins/', 'i-facebook'],
    ['GitHub', 'https://github.com/theurobins', 'i-github'],
    ['YouTube', 'https://www.youtube.com/@TheUrobins', 'i-youtube'],
  ],
  // the team's Cal.com booking pages (both free, 15 minutes, confirmed on 2026-11-30). `discuss` is
  // the default discovery call for a build; `scaling` suits SEO, marketing and growth conversations
  booking: {
    discuss: { label: 'Project discussion', url: 'https://cal.com/theurobins/discuss', minutes: 15 },
    scaling: { label: 'Brand scaling call', url: 'https://cal.com/theurobins/call', minutes: 15 },
    // the free idea session (plan 2.2). Until a 45-minute event exists on Cal.com (OVERHAUL-PROGRESS.md
    // Y12), it books the project discussion call; change `url` and `minutes` once it does
    idea: { label: 'Free idea session', url: 'https://cal.com/theurobins/discuss', minutes: 15 },
  },
  // the home page's commitments (Impact section): targets and cadences, not past results
  commitments: [
    ['45 days', 'from kickoff to a production-ready MVP for a typical product'],
    ['2 weeks', 'between releases you can click through yourself'],
    ['99.9%', 'uptime target for every environment we run'],
    ['45 min', 'for a person to reply to an inquiry in business hours'],
    ['100%', 'of design and engineering done by our own team'],
  ],
};

// The five stages the offer is organised in (plan 2.1): the home page's stage cards, the nav's
// services menu, the services hub, the Markdown twins and llms.txt all read this list, so the stages
// read the same everywhere. `cap` names the card's animated scene (src/scripts/capabilities.js).
// Every link must be a live page: the lead-response desk stays off this list until its compliance
// work is done (plan 2.9, on hold)
export const STAGES = [
  {
    id: 'validate', n: '01', name: 'Validate', cap: 'plan',
    title: 'Know what to build before you spend',
    text: 'A free session to sharpen the idea, then designs tested with real customers and a market test for product–market fit, before any code.',
    items: [['Free idea session', '/idea-session/'], ['Pitch deck & fundraising support', '/pitch-deck/']],
  },
  {
    id: 'build', n: '02', name: 'Build', cap: 'apps',
    title: 'Production-grade software, not a demo',
    text: 'UI/UX and branding, websites, web and mobile apps, MVPs in about 45 days and custom CRMs, with QA, monitoring and backups from the first release.',
    items: [['UI/UX & branding', '/ui-ux-branding/'], ['Web development', '/web-development/'], ['Mobile app development', '/mobile-app-development/'], ['MVP development', '/mvp-development/'], ['CRM development', '/crm-development/'], ['AI-built app rescue', '/ai-app-rescue/']],
  },
  {
    id: 'launch', n: '03', name: 'Launch', cap: 'dev',
    title: 'Live on launch day, and it stays up',
    text: 'Cloud on AWS or Google Cloud in your own accounts, zero-downtime releases, monitoring and nightly backups, with launch campaigns ready to switch on.',
    items: [['Cloud & DevOps', '/cloud-devops/']],
  },
  {
    id: 'grow', n: '04', name: 'Grow', cap: 'seo',
    title: 'Found on Google, in AI answers and on social',
    text: 'Technical SEO and AI-search visibility, Google and Meta ads, social media management, and a content studio for ad creatives, reels and labelled UGC.',
    items: [['SEO & AI search', '/seo-services/'], ['Digital marketing', '/digital-marketing/'], ['Performance marketing', '/performance-marketing/'], ['Social media management', '/social-media-management/'], ['UGC & content studio', '/content-studio/']],
  },
  {
    id: 'convert', n: '05', name: 'Convert', cap: 'crm',
    title: 'Every lead answered, followed up and tracked',
    text: 'WhatsApp and CRM automation that replies in seconds, routes each lead to the right person and reports revenue by campaign, so ad spend turns into customers.',
    items: [['Lead generation', '/lead-generation/'], ['WhatsApp & AI automation', '/business-automation/'], ['CRM & lead follow-up', '/crm-development/']],
  },
];

// The home page, as llms-full.txt describes it (index.astro holds the real markup)
export const HOME = {
  // keyword research of 3 Dec 2026: "for startups" and "for small business" are the two biggest buyer
  // modifiers, and "end to end" / "full service" are how buyers search for the idea-to-revenue promise
  title: 'Web, App & Digital Marketing Agency for Startups in India | Urobins',
  description: 'End-to-end web, app and digital marketing agency for startups and small businesses in India: idea validation, MVPs, apps, CRM, ads, SEO and lead generation.',
  hero: {
    eyebrow: 'Product development & marketing for startups',
    h1Html: ['From idea to paying customers.', '<em>One team builds, launches and sells it.</em>'],
    sub: 'We validate your idea, design and build the product, launch it, then bring in customers with ads, SEO and content. You keep your time for the business.',
    facts: [['45 days', 'to a launch-ready MVP'], ['45 min', 'for a person to reply'], ['100%', 'code and accounts in your name']],
  },
  stagesLede: 'Most agencies start at the code. We start at the idea, and stay until it has paying customers.',
  // the AI-built app rescue band (owner's line, 2026-12-03; decision D12)
  rescue: {
    eyebrow: 'AI-built app rescue',
    titleHtml: ['Built it with AI?', '<em>Full of bugs? We’ll take it from here.</em>'],
    text: 'Apps made with Lovable, Bolt or Cursor work in a demo and break with real users. We make them safe, stable and ready to launch.',
    points: ['Exposed keys, open databases and missing access rules closed first', 'Tests, CI, monitoring and backups added, so fixes stay fixed', 'Finished and scaled by us, or handed back to your team with documentation'],
  },
  about: [
    'Urobins is an engineering-led web, app and digital marketing agency. One in-house team designs, builds and launches your product, then markets it and follows up every lead, so the people who planned it on day one are the ones answering for the result a year later.',
    'Our founder’s office is in Koramangala, Bengaluru, and the team works from our studio in Vrindavan. Nothing is subcontracted.',
  ],
  // the AI-use statement (plan 1.1; 89% of clients expect accountability for AI used on their behalf)
  aiUse: 'AI helps us work faster. An engineer reviews every change before it ships, and your data never trains anyone’s model.',
  faqs: [
    ['What services does Urobins offer?', 'End-to-end, from idea to paying customers: idea validation and pitch decks, UI/UX and branding, web, mobile app, MVP and custom CRM development, cloud and DevOps, then SEO, performance marketing, social media, UGC content, lead generation and WhatsApp and AI automation, all from one in-house team.', 'End-to-end, from idea to paying customers: <a href="/idea-session/">idea validation</a> and <a href="/pitch-deck/">pitch decks</a>, <a href="/ui-ux-branding/">UI/UX and branding</a>, <a href="/web-development/">web</a>, <a href="/mobile-app-development/">mobile app</a>, <a href="/mvp-development/">MVP</a> and <a href="/crm-development/">custom CRM development</a>, <a href="/cloud-devops/">cloud and DevOps</a>, then <a href="/seo-services/">SEO</a>, <a href="/performance-marketing/">performance marketing</a>, <a href="/social-media-management/">social media</a>, <a href="/content-studio/">UGC content</a>, <a href="/lead-generation/">lead generation</a> and <a href="/business-automation/">WhatsApp and AI automation</a>, all from one in-house team. <a href="/services/">See every service</a>.'],
    ['Are you a full-service agency for startups and small businesses?', 'Yes: founders and growing small businesses are who we work for. One team validates the idea, builds the product, launches it and markets it, so you are not managing a separate developer, designer and marketing agency.', 'Yes: founders and growing small businesses are who we work for. One team validates the idea, builds the product, launches it and markets it, so you are not managing a separate developer, designer and marketing agency. <a href="/startups/">How we work with startups</a>.'],
    ['Where is Urobins based?', "Our founder's office is in Koramangala, Bengaluru, and the team works from our studio in Vrindavan, Mathura. We work with founders and businesses across India and abroad, over video calls, WhatsApp and a shared project channel."],
    ['How do you pronounce Urobins?', 'Say it “you-robins”. Urobins is one word, though people also search for it as U Robins, You Robins, Yurobins or Eurobins. Our only website is urobins.com.'],
    ['How long does a typical project take?', 'Most MVPs launch in about 45 days. Larger platforms ship in phased releases, with a working build to review every two weeks.'],
    ['How much does a website or app cost?', `Every price is for a defined scope, plus 18% GST. A production-ready business website is ${P('website')} (a single-page or 2–3 page site costs much less), an online store ${P('store')}, a custom sales CRM ${P('crm')}, and a production-ready, launch-ready MVP ${P('mvp')}. The first build goes live in 21 to 45 days, depending on complexity. Our project estimator gives a range for your scope in about two minutes, without asking for your details; for an exact quotation, small or large, contact us and it is free.`, `Every price is for a defined scope, plus 18% GST. A production-ready business website is ${P('website')} (a single-page or 2–3 page site costs much less), an online store ${P('store')}, a custom sales CRM ${P('crm')}, and a production-ready, launch-ready MVP ${P('mvp')}. The first build goes live in 21 to 45 days, depending on complexity. Our <a href="/estimate/">project estimator</a> gives a range for your scope in about two minutes, without asking for your details; for an exact quotation, small or large, <a href="/contact/">contact us</a> and it is free. <a href="/pricing/">How our pricing works</a>.`],
    ['I built my app with an AI tool and it keeps breaking. Can you take over?', 'Yes. Apps built with Lovable, Bolt, Cursor or similar tools often work in a demo and break with real users: exposed keys, missing access rules, no tests, no backups. We audit the code, fix what is unsafe, add tests and monitoring, and either finish the product or hand it back production-ready.', 'Yes. Apps built with Lovable, Bolt, Cursor or similar tools often work in a demo and break with real users: exposed keys, missing access rules, no tests, no backups. We audit the code, fix what is unsafe, add tests and monitoring, and either finish the product or hand it back production-ready. <a href="/ai-app-rescue/">See AI-built app rescue</a>.'],
    ['Who will work on my project?', 'Urobins’ own in-house team, never freelancers or a resold agency. A strategy and delivery pod scopes the work and is your single point of contact; the engineering, design and cloud & growth pods build, launch and grow the product, with a working build to review every two weeks.'],
    ['Will you sign an NDA, and who owns the code?', 'Yes. We sign a mutual NDA before you share anything confidential, and you own 100% of the source code, designs, data and cloud accounts we create for your project.'],
    ['Do you work with existing codebases?', 'Yes. We start with a technical audit, then improve, migrate, or extend what you already have instead of rebuilding by default.'],
    ['What does cloud support include after launch?', 'Monitoring, security patching, backups, and scaling, with a 99.9% uptime target and agreed response times.'],
    ['How do you report on SEO and marketing?', 'You get a shared dashboard with rankings, traffic, conversions, and spend, plus a monthly review against your revenue goals.'],
  ],
};

// /about/: who the company is. The site names no individual people (owner's instruction, 2026-12-01):
// the company is presented as one in-house team and its pods, with its facts in GLANCE
export const ABOUT = {
  title: 'About Urobins | Digital Agency in Bengaluru & Mathura',
  description: "Urobins is an engineering-led web, app and digital marketing agency in India, with a founder's office in Bengaluru and a studio in Vrindavan. One team from idea to customers.",
  eyebrow: 'About Urobins',
  h1Html: ['One team that builds,', '<em>then grows it</em>'],
  lede: "Urobins is an engineering-led web, app and digital marketing agency, with its founder's office in Bengaluru and its studio in Vrindavan. One accountable team takes founders from a first idea to a launched product and paying customers.",
  story: {
    titleHtml: ['Why we', '<em>work this way</em>'],
    paras: [
      'Most businesses end up with one agency for the website, another for the app, a freelancer for the server and a marketing firm that cannot change a line of code. Every hand-off loses something: context, speed, accountability.',
      'Urobins puts design, engineering, cloud and marketing in one in-house team. The people who plan your product are the people who build it, launch it and grow it, so the decisions made on day one still make sense a year later.',
      'We work in short, visible cycles: a fixed-scope first sprint, then a working build to review every two weeks. You see progress you can click, not slides, and you own the code, the data and the cloud accounts from the start.',
    ],
  },
  name: {
    titleHtml: ['The name,', '<em>said out loud</em>'],
    text: 'Urobins is one word, said “you-robins”. People also search for us as U Robins, You Robins, Yurobins or Eurobins. Whichever way you spell it, our only website is urobins.com and our social handle is @theurobins.',
  },
  principles: {
    titleHtml: ['What we', '<em>hold ourselves to</em>'],
    items: [
      ['One accountable team', 'Design, front end, back end, mobile, cloud and marketing are done in-house. Nothing is outsourced, so nothing gets lost between agencies.'],
      ['You own everything', 'Code in your repository, data in your database, infrastructure in your cloud accounts, all documented so your team or another vendor can take over.'],
      ['Progress you can click', 'A fixed-scope first sprint and a working build every two weeks, instead of long silences and a big reveal.'],
      ['No tricks, no inflated numbers', 'White-hat SEO only, honest reporting tied to leads and revenue, and commitments we write down before we start instead of case numbers we cannot prove.'],
    ],
  },
  cta: ['Want to work', '<em>with us?</em>'],
  whatsappText: "Hi Urobins, I'd like to know more about working with you.",
};

// The team, as the four in-house pods it works in. No individual is named or pictured anywhere on the
// site (owner's instruction, 2026-12-01). Home page (Team) and /about/ read this.
export const TEAM = {
  titleHtml: ['One team,', '<em>four pods</em>'],
  lede: 'Urobins is one in-house team in Bengaluru and Vrindavan, India. Strategy, engineering, design, cloud and growth work in four pods that plan, build and grow your product together, with one point of contact and no hand-offs between agencies.',
  pods: [
    { name: 'Strategy & Delivery pod', role: 'Scoping, roadmaps & delivery', focus: 'Technical audits, architecture and a roadmap you can hold us to, with one point of contact for every release', icon: 'strategy' },
    { name: 'Engineering pod', role: 'Web, mobile & backend', focus: 'Next.js, React, Node.js and Flutter, shipped in two-week releases with QA on real devices', icon: 'code' },
    { name: 'Design pod', role: 'UX, UI, ad creatives & social content', focus: 'User flows, Figma prototypes tested before any code, accessible WCAG 2.2 AA interfaces, ad creatives and social media content', icon: 'design' },
    { name: 'Cloud & Growth pod', role: 'Cloud, DevOps, SEO & marketing', focus: 'AWS and Google Cloud, CI/CD, technical SEO and performance marketing reported against revenue', icon: 'growth' },
  ],
};

// "Urobins at a glance": the company's key facts as short, quotable pairs, the same on the home page,
// /about/, the Markdown twins and llms.txt, so search engines and AI answers read one consistent
// description of the entity. Facts only, all of them also stated elsewhere in this file.
export const GLANCE = {
  question: 'What is Urobins?',
  answer: "Urobins (said “you-robins”) is a web and app development and digital marketing agency in India, with its founder's office in Bengaluru and its studio in Vrindavan, Mathura. One accountable team takes founders from idea to launched product to paying customers: idea validation, design, web and app builds, CRMs and cloud, then SEO, ads, content and lead conversion.",
  facts: [
    ['Type', 'Web and app development and digital marketing agency'],
    ["Founder's office", 'Koramangala, Bengaluru, Karnataka'],
    ['Studio', 'Vrindavan, Mathura, Uttar Pradesh'],
    ['Serves', 'Founders, startups and growing businesses in India'],
    ['Delivery', 'Production MVP in about 45 days, releases every 2 weeks'],
    ['Team', '100% in-house across four pods, nothing outsourced'],
    ['Ownership', 'Clients own all code, data and accounts from day one'],
    ['Response', 'A person replies within 45 minutes in business hours'],
  ],
};

// How clients engage, and the guarantees every engagement comes with. Shown on /contact/, /services/,
// /estimate/ and /mvp-development/, and in the Markdown twins and llms-full.txt
export const ENGAGEMENT = {
  titleHtml: ['Ways to', '<em>work with us</em>'],
  lede: 'Start small and prove the fit, or bring us in for the whole build. Every model comes with the same written guarantees.',
  models: [
    { name: 'Fixed-scope first sprint', time: '2 weeks', text: 'A scoped first sprint that ends in working software you can click through, not a deck. The lowest-risk way to see how we work.', points: ['Technical audit and architecture', 'A first working feature on a staging link', 'A written roadmap and estimate for what comes next'] },
    { name: '45-day production MVP', time: '~45 days', text: 'From kickoff to a production-ready product for a typical MVP, in three two-week releases you review as they land.', points: ['Design, front end, back end and QA', 'Cloud, monitoring and backups before launch', 'App Store and Google Play submission where needed'] },
    { name: 'Dedicated engineering & growth pod', time: 'Monthly', text: 'A standing pod of engineers, design and growth specialists that keeps shipping and marketing your product after launch.', points: ['A planned two-week release cadence', 'SEO, performance marketing and CRM automation', 'A monthly review against your revenue goals'] },
  ],
  trust: [
    ['Mutual NDA', 'Signed before you share anything confidential. Your idea, data and plans stay yours.'],
    ['100% code & cloud ownership', 'Code in your repository, data in your database and infrastructure in your own cloud accounts, from day one.'],
    ['45-minute reply', 'A person replies within 45 minutes in business hours, Monday to Saturday, 10am to 7pm IST.'],
    ['In-house only', 'Design and engineering by our own team. Nothing is outsourced or resold.'],
  ],
};

// /contact/: every way to reach the team. The form posts to Web3Forms (an email relay, see
// PUBLIC_WEB3FORMS_KEY in .env) with hCaptcha, and always offers WhatsApp and email instead
export const CONTACT = {
  title: 'Contact Urobins | Get a Quote for Your Project',
  description: 'Contact Urobins for MVPs, web and app development, CRM, cloud, SEO and marketing. Book a free call, send a brief, or WhatsApp us; a person replies within 45 minutes.',
  eyebrow: 'Contact',
  h1Html: ['Tell us what', '<em>you are building</em>'],
  lede: 'Book a free 15-minute discovery call, send a short brief, or message us on WhatsApp. A person replies within 45 minutes in business hours (Monday to Saturday, 10am to 7pm IST); a written proposal follows the call.',
  brief: ['What you want built or improved', 'Platforms: web, iOS, Android', 'Must-have features and any existing systems', 'Your timeline, and a budget range if you have one'],
  projectTypes: ['MVP for a new product', 'Website', 'Web app or SaaS', 'Mobile app (iOS / Android)', 'Custom CRM & automation', 'E-commerce store', 'Cloud & DevOps', 'SEO & digital marketing', 'Something else'],
  timelines: ['As soon as possible', 'Within a month', '1 to 3 months', '3 months or more', 'Just exploring'],
  // planning bands in rupees (D1: nothing under ₹25,000; the first band starts there)
  budgets: ['Under ₹1L', '₹1L–₹3L', '₹3L–₹6L', '₹6L–₹15L', '₹15L+', 'Not sure yet'],
  faqs: [
    ['How quickly will you reply?', 'A person replies within 45 minutes in business hours (Monday to Saturday, 10am to 7pm IST); anything sent later gets a reply by 10:30am the next working day. If your project is a good fit we suggest a short call, or you can book one straight away.'],
    ['What should I include in my message?', 'What you want built or improved, the platforms (web, iOS, Android), must-have features, any existing systems or codebase, your timeline and, if you have one, a budget range. A few lines is enough to start.'],
    ['Do you publish prices?', `Yes, for defined scopes, always plus 18% GST: a business website ${P('website')} (single-page and 2–3 page sites cost much less), an online store ${P('store')}, a sales CRM ${P('crm')} and a production-ready MVP ${P('mvp')}. The estimator gives your range in about two minutes; for an exact quotation, small or large, contact us and it is free.`],
    ['Will you sign an NDA?', 'Yes. We sign a mutual NDA before you share anything confidential, and you own 100% of the code, data and cloud accounts we create for you.'],
    ['What happens to the details I send?', 'They reach our inbox and are used only to reply to you about your project. No newsletters, no lists, no selling. See our privacy policy for the details.'],
    ['I am an existing client. Where do I get support?', `Write to ${SITE.support} with what happened and where, and we pick it up from there.`],
  ],
  whatsappText: "Hi Urobins, I'd like to discuss a project.",
};

// /services/: the hub that lists every service, the product types we build and the engagement models
export const SERVICES_PAGE = {
  title: 'Services: Validate, Build, Launch, Grow & Convert | Urobins',
  description: 'Every Urobins service in five stages: free idea session, design, web, app, MVP and CRM builds, cloud, SEO, ads, social, content and WhatsApp automation.',
  eyebrow: 'Services',
  h1Html: ['Every service,', '<em>stage by stage</em>'],
  lede: 'From a free idea session to paying customers, in five stages and one accountable team. Start where you are; the same people can take on the rest, so nothing is lost between agencies.',
};

// /solutions/: the product types we build, each with its own page (content/solutions.mjs)
export const SOLUTIONS_PAGE = {
  title: 'Solutions: Fintech, Healthcare, SaaS & More | Urobins',
  description: 'Products Urobins builds, from fintech dashboards and healthcare apps to logistics CRMs and restaurant ordering, each with core modules, a 45-day plan and a stack.',
  eyebrow: 'Solutions',
  h1Html: ['Products we', '<em>know how to build</em>'],
  lede: 'Ten kinds of product we plan and build for businesses in India and abroad. Each page covers the problem, what matters in the Indian market, the core modules, a realistic 45-day MVP plan and the stack we would use.',
};

// /estimate/: the scope and rough-estimate calculator (content/estimate.mjs holds its numbers)
export const ESTIMATE_PAGE = {
  title: 'Website & App Cost Calculator India | Free Estimate | Urobins',
  description: 'See what your website, store, app, CRM or production-ready MVP will cost in India, with a timeline, in two minutes. Prices plus GST, no form before the price.',
  eyebrow: 'Website & app cost calculator',
  h1Html: ['What will your build cost?', '<em>See it in two minutes</em>'],
  lede: 'Pick what you need and how big the first version is. You see a price range and a timeline straight away, with no form in front of it. Every price is for a production-ready build, plus 18% GST; smaller sites and very large projects get a free exact quote.',
};

// The notice shown above "Email me this estimate". Its version is filed with every request (with the
// time the visitor agreed), so we can show which wording each person saw. Change the version whenever
// the text changes. The retention period is PROPOSED (90 days) and needs the owner's confirmation
export const ESTIMATE_NOTICE = {
  version: '2026-12-03',
  retentionDays: 90,
  text: 'We use your email to send this estimate and to reply about it, and your phone number only for the boxes you tick. If you do not become a client, we delete your request after 90 days. We never sell or share it.',
};

// /privacy-policy/ and /terms/: plain-English legal pages. `updated` is the date the text last changed
export const LEGAL = {
  privacy: {
    title: 'Privacy Policy | Urobins',
    description: 'What Urobins collects on urobins.com, why, who processes it, how long we keep it and how to reach us about your data. Plain English, no spam.',
    h1Html: ['Privacy', '<em>policy</em>'],
    updated: '2026-12-04',
    lede: 'This policy explains what we collect when you use urobins.com or contact us, why we collect it and what you can ask us to do with it. The short version: we collect only what we need to reply to you and to understand how the site is used, and we never sell it or add you to a mailing list.',
    sections: [
      ['Who we are', [`${SITE.name} is a digital agency ${SITE.where}. We are responsible for the personal data described here. You can reach us at ${SITE.email} or at either office listed at the end of this page.`]],
      ['What we collect', [
        'Details you send us: when you use the contact form, email, WhatsApp, a phone call or a booking link, we receive what you choose to share, such as your name, phone number, work email, company, project type, timeline, budget range and project brief.',
        'The project estimator shows its price without asking who you are. Only if you ask us to email you the estimate do we receive your email address, plus your name, phone number and business name if you add them (see "Estimates you ask us to email" below).',
        'Usage data: on urobins.com we use Google Analytics 4 to count visits and see which pages and buttons are used (for example, how many people open the estimator or book a call). It uses cookies and collects pseudonymous data such as pages viewed, approximate location, device and browser. We do not use it to identify you.',
        'Spam protection: the contact form uses hCaptcha, which processes information about your device and browser to tell people from bots.',
        'Your browser also remembers whether you chose the light or dark theme, and which language you picked or whether you closed our language suggestion (in local storage), so the site opens the way you left it. It never leaves your device.',
        'Language suggestion: English is always the default and we never redirect you. To offer a page in Hinglish, Bengali or Punjabi, the site reads your browser’s language setting and time zone. Only if your device is on India’s time zone and your browser names no Indian language, it asks GeoJS (get.geojs.io) once per visit for your approximate state, which GeoJS works out from your IP address. No cookie is set, the answer stays in your browser for that visit only, and we do not store or log it. If you reject analytics cookies, this lookup is skipped too.',
        'Technical logs: our hosting providers keep standard server logs (such as IP address, time and requested page) for security and reliability.',
      ]],
      ['Cookies and your choice', [
        'The only cookies on urobins.com are Google Analytics cookies, used to count visits. We set no advertising cookies and run no advertising tags.',
        'If your device is set to a European time zone, we ask first: analytics stays off until you choose "Accept analytics", and "Reject" keeps it off. Visitors from the EU, EEA, UK and Switzerland start with analytics off whatever their time zone. You can change your choice at any time with "Cookie settings" at the bottom of every page.',
      ], 'cookies'],
      ['Why we use it', [
        'To reply to your inquiry, prepare a proposal and deliver the work you ask us for.',
        'To understand which pages help visitors and to improve the site.',
        'To keep the site secure and the contact form free of spam.',
        'We do not sell, rent or trade your data, we do not send newsletters you did not ask for, and we do not use your details for advertising lists.',
      ]],
      ['Who processes it for us', [
        'Web3Forms delivers contact form submissions to our inbox. hCaptcha protects the form from spam. Google (Google Analytics and Firebase Hosting) measures visits and serves the site, and Cloudflare protects and speeds up delivery. GeoJS answers the one-off state lookup described above, Cal.com handles bookings when you choose a call slot, and WhatsApp (Meta) carries messages you send us there. Each acts under its own privacy policy, and some may store data outside India.',
      ]],
      ['Estimates you ask us to email', [
        'When you ask the estimator to email you an estimate, we use your email address to send it and to reply about it. We use your phone number only for what you tick: a copy on WhatsApp, or one call to talk it through. Each is a separate choice, unticked until you tick it, and you can withdraw it at any time by writing to us.',
        `We keep the request, with the options you picked, the version of the notice you saw and the time you agreed to it, in our own customer database (Urobins Desk). If you do not become a client, we delete it after ${ESTIMATE_NOTICE.retentionDays} days.`,
      ], 'estimates'],
      ['How long we keep it', [
        'Inquiries and project correspondence are kept for as long as we need them to work with you and to meet our legal and accounting obligations, and deleted when they are no longer needed. Analytics data is deleted automatically under our Google Analytics data-retention setting. You can ask us to delete your inquiry at any time.',
      ]],
      ['Your choices and rights', [
        "Under India's Digital Personal Data Protection Act, 2023 and similar laws where you live, you can ask us what personal data we hold about you, ask us to correct or delete it, and withdraw consent you gave us. Email us and we will respond within a reasonable time.",
        'You can block or delete analytics cookies in your browser settings, or use the Google Analytics opt-out browser add-on, without affecting how the site works.',
      ]],
      ['Grievances', [`For any concern about how your data is handled, write to our Grievance Officer at ${SITE.support}. We aim to acknowledge every message within one business day.`]],
      ['Children', ['This site is meant for businesses and is not directed at children. We do not knowingly collect data from anyone under 18.']],
      ['Changes to this policy', ['If we change how we handle data, we update this page and the date at the top.']],
    ],
  },
  terms: {
    title: 'Terms of Use | Urobins',
    description: 'The terms for using urobins.com: estimates are illustrative, binding terms live in a signed proposal, and you own what we build for you.',
    h1Html: ['Terms', '<em>of use</em>'],
    updated: '2026-11-30',
    lede: 'These terms cover your use of urobins.com. Work we do for you is governed by a separate written proposal or agreement that we both sign; where the two differ, that agreement wins.',
    sections: [
      ['Using this website', [`By using urobins.com you agree to these terms. The site is run by ${SITE.name}, ${SITE.where}. Please use it lawfully and do not try to disrupt it, probe it for vulnerabilities without permission, or copy it wholesale.`]],
      ['Information on the site', [
        'The site describes our services, our commitments and work we have shipped. We keep it accurate and up to date, but it is general information, not professional advice and not an offer to contract.',
        'Our commitments (such as about 45 days to a production-ready MVP, a release every two weeks, a 99.9% uptime target and a reply from a person within 45 minutes in business hours) are the standards we work to. The exact scope, timelines and service levels for your project are the ones written in your signed proposal.',
      ]],
      ['Estimates and prices', ['Ranges shown by the project estimator or anywhere else on the site are illustrative planning figures, not quotes. A binding price follows a discovery call, in a written proposal with a fixed scope for the first phase.']],
      ['Ownership', [
        'The content, design and code of urobins.com belong to Urobins, except third-party marks and the client work shown with permission, which belong to their owners.',
        'For client projects, ownership is set out in the signed agreement. Our standard agreement gives you full ownership of the source code, designs, data and cloud accounts created for your project once the related invoices are paid.',
      ]],
      ['Confidentiality', ['We sign a mutual NDA on request before you share confidential information, and we treat anything you send through the site as confidential.']],
      ['Links to other sites', ['The site links to client websites, booking pages and social profiles we do not control. We are not responsible for their content or their privacy practices.']],
      ['Liability', ['The site is provided as it is. To the extent the law allows, Urobins is not liable for losses arising from use of the site or reliance on its general information. Nothing here limits liability that cannot be limited by law, or the terms of a signed project agreement.']],
      ['Governing law', ['These terms are governed by the laws of India. Courts in Bengaluru, Karnataka, where our registered office is, have jurisdiction over any dispute about them.']],
      ['Changes', ['We may update these terms; the date at the top shows when they last changed.']],
    ],
  },
};

// /portfolio/ and /blog/: the index pages' own copy. The projects are in content/work.mjs, the posts in
// content/blog/
export const PORTFOLIO = {
  title: 'Portfolio & Case Studies | Websites, Apps & Stores | Urobins',
  description: 'Websites, platforms and online stores built by Urobins: case studies for Couponbaazi, 95Acre, Swarica, Ajar Organics and urobins.com.',
  eyebrow: 'Portfolio',
  h1Html: ['Work we have', '<em>shipped</em>'],
  lede: 'Live websites, platforms and online stores, each with a short case study: the brief, what we built and the tools behind it. Every project here is real and online today.',
};

export const BLOG = {
  title: 'Blog: Web Development, SEO & Growth Guides | Urobins',
  description: 'Practical guides from the Urobins team on websites, SEO, Core Web Vitals, apps and digital marketing, written for founders and business owners.',
  eyebrow: 'Blog',
  h1Html: ['Notes from', '<em>the build</em>'],
  lede: 'Practical guides on websites, search, speed and growth, written by the people who do the work, for the people who run the business.',
};

// Each service may also carry `sprint` (a day-by-day plan shown as its own section) and `booking`
// ('discuss', 'scaling' or 'idea', the Cal.com page its CTAs open; 'discuss' when absent). The services
// added in the Dec 2026 overhaul live in content/services-more.mjs and are appended below.
const CORE_SERVICES = [
  {
    slug: 'mvp-development',
    name: 'MVP development',
    serviceType: 'MVP development',
    title: 'MVP Development Company in India for Startups | Urobins',
    description: `MVP development services for startups in India: a production-ready web, mobile or SaaS MVP in about 45 days, ${P('mvp')} + GST, by one in-house team.`,
    blurb: 'A production-ready MVP in about 45 days: scoped, designed, built, hosted and launched.',
    eyebrow: 'MVP development company in India',
    h1Html: ['MVP development company,', '<em>live in about 45 days</em>'],
    lede: 'Urobins turns a startup idea into a production-ready MVP in about 45 days: a tightly scoped first version, designed and built by one in-house team, hosted on cloud accounts you own and shipped in three two-week releases you can click through as they land.',
    chips: ['45-day production MVP', 'Web, iOS & Android', 'Fixed-scope first sprint', 'Code & cloud you own'],
    offer: {
      titleHtml: ['From idea to', '<em>paying users</em>'],
      lede: 'Everything a first version needs to go live and start learning from real customers, and nothing it does not.',
      items: [
        ['Scoping and product discovery', 'User journeys, must-have versus later features, and a written scope that fits about 45 days, so the first release tests the idea instead of the budget.'],
        ['UX and a clickable prototype', 'Flows and screens in Figma, tapped through on your own phone before development starts, so the expensive changes happen on paper.'],
        ['Web app and SaaS MVPs', 'Next.js and Node.js products with sign-in, roles, billing and an admin view, built on a codebase that can keep growing after launch.'],
        ['Mobile app MVPs', 'Flutter apps for iOS and Android from one codebase, published under your own App Store and Google Play accounts.'],
        ['Payments, WhatsApp and integrations', 'UPI and cards through Razorpay or Stripe, WhatsApp notifications through the official Business Platform, and the APIs your product depends on.'],
        ['Launch, analytics and iteration', 'Cloud hosting, monitoring, backups, analytics and a go-live checklist, then the next releases planned from what real users do.'],
      ],
    },
    why: {
      titleHtml: ['An MVP that is', '<em>ready for customers</em>'],
      items: [
        ['Production-ready, not a throwaway', 'Security, backups, monitoring and clean code come with the first version, so a successful launch does not mean starting again.'],
        ['Scope that fits 45 days', 'We cut to the smallest product that proves the idea and write it down before we start, so the date holds.'],
        ['Progress every two weeks', 'Three releases you can click through, on a staging link or a test build on your phone, instead of a big reveal at the end.'],
        ['You own everything', 'Repository, database, cloud and store accounts are yours from day one, documented so any team can take over.'],
      ],
    },
    process: [
      ['Scope', 'Workshops on users, features and risks, ending in a written scope, an architecture and a fixed-scope first sprint.'],
      ['Design', 'Flows, UI and a clickable prototype, tested with you (and ideally a few real users) before code.'],
      ['Build', 'Three two-week releases: the core flow first, then the supporting features, then hardening and launch.'],
      ['Launch and learn', 'Go-live, analytics and monitoring, then a plan for the next releases based on what users actually do.'],
    ],
    // the 45-day plan, shown as its own section on the page
    sprint: [
      ['Days 1–5', 'Scope and design', 'Discovery workshops, a written scope, the architecture and the clickable prototype signed off.'],
      ['Days 6–20', 'Release 1: the core flow', 'Sign-in, the main user journey end to end and the data model, on a staging link or test build.'],
      ['Days 21–35', 'Release 2: everything around it', 'Payments, notifications, the admin view and integrations, with QA on real devices.'],
      ['Days 36–45', 'Release 3: harden and launch', 'Performance, security and accessibility checks, monitoring and backups, store submission and go-live.'],
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Flutter', 'PostgreSQL', 'Firebase', 'Razorpay', 'Stripe', 'WhatsApp Business Platform', 'AWS', 'Google Cloud', 'Figma'],
    faqs: [
      ['How long does it take to build an MVP?', 'About 45 days from kickoff to a production-ready MVP for a typical product, in three two-week releases. Larger or more regulated products take longer, and we say so in writing before we start.'],
      ['How much does MVP development cost in India?', `A production-ready, launch-ready MVP costs ${P('mvp')} plus 18% GST, depending on the platforms, the number of user roles and the integrations. Our project estimator gives your range in about two minutes; after a free call we send a written proposal with a fixed scope and price for the first phase.`],
      ['Are you a SaaS development company?', 'Yes. A SaaS MVP gets sign-up, teams and roles, subscription billing through Razorpay or Stripe, an admin view and the cloud to run it. The first version goes live in about 45 days, and we keep shipping after launch.'],
      ['Do you build custom software for startups?', 'Yes. Beyond MVPs we build custom web apps, internal tools and business software for startups and growing companies, with the code, data and cloud accounts in your name.'],
      ['What is included in a 45-day MVP?', 'Scoping, UX and UI design, front end, back end, an admin view, QA, cloud hosting with monitoring and backups, analytics and launch, including App Store and Google Play submission for mobile apps.'],
      ['Should my MVP be a web app or a mobile app?', 'Usually whichever your first users already reach for. A web app is faster to change and needs no store review; a mobile app suits products used on the move or that need the camera, location or notifications. We recommend one after discovery and explain why.'],
      ['Do I own the code and accounts?', 'Yes, 100%. The repository, database, cloud and store accounts are created in your name from day one, and we sign a mutual NDA before you share anything confidential.'],
      ['What happens after the MVP launches?', 'We keep shipping in two-week releases based on what users do, or hand over to your team with documentation. Many founders keep a dedicated pod for engineering, SEO and marketing.'],
    ],
    related: ['web-development', 'mobile-app-development', 'cloud-devops'],
    ctaHtml: ['Got an idea', '<em>worth testing?</em>'],
    whatsappText: "Hi Urobins, I'd like to discuss building an MVP.",
  },
  {
    slug: 'web-development',
    name: 'Web development',
    serviceType: 'Web development',
    title: 'Website Development Company in India | Web Design | Urobins',
    description: `Website design and development company in India for startups and small businesses: fast, SEO-ready business websites and web apps, ${P('website')} + GST.`,
    blurb: 'Business websites, web apps, SaaS platforms and online stores, fast and SEO-ready.',
    eyebrow: 'Website development company in India',
    h1Html: ['Website development company,', '<em>built to rank and convert</em>'],
    lede: 'Urobins designs and builds custom websites and web applications for startups and growing businesses: marketing sites, SaaS platforms, client portals and online stores, engineered for speed, search and accessibility from the first commit, with clean code you own.',
    chips: ['Next.js & React', 'Core Web Vitals', 'Technical SEO built in', 'WCAG 2.2 accessibility'],
    offer: {
      titleHtml: ['Websites and web apps', '<em>for every stage</em>'],
      lede: 'From a launch-ready marketing site to a multi-tenant SaaS platform, one in-house team handles design, front end, back end and hosting.',
      items: [
        ['Custom web applications', 'SaaS products, dashboards, client portals and internal tools with secure sign-in, role-based access, APIs and a database designed to keep growing.'],
        ['Business and marketing websites', 'Fast, responsive company websites that explain what you do in seconds, on a CMS your team can edit without calling a developer.'],
        ['E-commerce development', 'Shopify and custom online stores with clear product pages, a quick checkout, payment gateways such as Razorpay and Stripe, and inventory, shipping and invoicing integrations.'],
        ['WordPress and headless CMS', 'Custom WordPress themes and headless builds that keep editing simple, stay secure with updates and backups, and load fast on every device.'],
        ['Progressive web apps', 'App-like experiences in the browser: installable, offline-ready and able to send notifications, without shipping to two app stores.'],
        ['Redesigns, migrations and speed', 'Audit, redesign or re-platform an existing site without losing rankings: redirect maps, Core Web Vitals fixes and accessibility upgrades.'],
      ],
    },
    why: {
      titleHtml: ['Why teams choose', '<em>Urobins for web</em>'],
      items: [
        ['Performance is a requirement', 'We set budgets for page weight and load time at the start and test against Core Web Vitals (LCP, INP and CLS) before every release, on real mid-range phones.'],
        ['SEO and accessibility from day one', 'Semantic HTML, structured data, clean URLs, XML sitemaps and WCAG 2.2 AA checks are part of the build, not an add-on after launch.'],
        ['Code you own', 'Readable, documented code in your repository, with CI/CD and hosting set up in your own accounts. No lock-in to us or to a page builder.'],
        ['One team, design to deployment', 'UX, UI, front end, back end and cloud sit in one in-house team, so nothing gets lost in a hand-off between agencies.'],
      ],
    },
    process: [
      ['Discover', 'Goals, audience, content and a technical audit of what exists, ending in a sitemap, an architecture plan and a fixed-scope first sprint.'],
      ['Design', 'Wireframes and a UI system in Figma, designed mobile first, with the copy and conversion paths worked out before any code.'],
      ['Build', 'Front end, back end and CMS in two-week releases you can click through on a staging link, with speed and accessibility checks on each.'],
      ['Launch and grow', 'A go-live checklist, redirects, analytics and Search Console, then ongoing support, testing and SEO.'],
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'JavaScript', 'Node.js', 'PostgreSQL', 'WordPress', 'Headless CMS', 'Firebase', 'Cloudflare', 'AWS', 'Figma'],
    faqs: [
      ['How much does website development cost in India?', `A production-ready business website costs ${P('website')} plus 18% GST (a single-page or 2–3 page site costs much less), and an online store ${P('store')}. Domain, hosting and maintenance are yearly extras. Our website cost calculator gives your range in about two minutes, and a free call gets you a fixed written quote.`],
      ['Do you design websites for small businesses?', 'Yes. A website for a clinic, shop, hotel or service firm comes with enquiry forms, WhatsApp, Google Maps and the SEO basics, and sits at the lower end of our price range; a single-page site costs less.'],
      ['How long does it take to build a website?', 'A business website usually takes a few weeks. A custom web application typically reaches a production-ready MVP in about 45 days, with a working build to review every two weeks along the way.'],
      ['Which technologies do you use for web development?', 'Mostly Next.js and React with TypeScript on the front end, Node.js and PostgreSQL on the back end, and WordPress or a headless CMS when your team needs to edit content. We choose the stack per project and explain why in writing.'],
      ['Will my website be fast and SEO-friendly?', 'Yes. Every build ships with semantic HTML, structured data, an XML sitemap, clean URLs, optimised images and Core Web Vitals checks, so search engines can crawl it and visitors never wait.'],
      ['Can you redesign my website without losing Google rankings?', 'Yes. We crawl the current site first, map every URL to its new home with 301 redirects, keep the content that ranks and watch Search Console closely after launch.'],
      ['Are you a website designer in Mathura or Vrindavan?', 'Yes. Our team works from our studio in Rukmani Vihar, Vrindavan, so businesses in Mathura and Vrindavan can meet us in person, by appointment.'],
      ['Do you work with clients outside India?', "Yes. Our founder's office is in Bengaluru and our studio is in Vrindavan, Mathura, and we work with clients across India and abroad, over video calls, WhatsApp and a shared project channel."],
    ],
    related: ['mobile-app-development', 'seo-services', 'cloud-devops'],
    ctaHtml: ['Planning a new', '<em>website?</em>'],
    whatsappText: "Hi Urobins, I'd like to discuss a web development project.",
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile app development',
    serviceType: 'Mobile app development',
    title: 'Mobile App Development Company in India | iOS & Android | Urobins',
    description: `App development company in India for startups and businesses: iOS, Android and Flutter apps with backend, admin and App Store launch, ${P('app')} + GST.`,
    blurb: 'iOS, Android and Flutter apps with the backend, admin panel and launch they need.',
    eyebrow: 'App development company in India',
    h1Html: ['Mobile app development company', '<em>for iOS and Android</em>'],
    lede: 'We design, build and launch mobile apps for iOS and Android, native in Swift and Kotlin or cross-platform in Flutter, together with the backend, admin panel and analytics they need to run. You test a real build on your own phone every two weeks.',
    chips: ['iOS & Android', 'Flutter', 'Swift & Kotlin', 'Backend & APIs'],
    offer: {
      titleHtml: ['Apps people', '<em>keep opening</em>'],
      lede: 'Consumer apps, business tools and everything behind them, from the first prototype to the App Store and Google Play.',
      items: [
        ['Cross-platform apps in Flutter', 'One codebase for iOS and Android with native performance: the right fit for most startup and business apps that need both stores quickly.'],
        ['Native iOS and Android apps', 'Swift and Kotlin builds for apps that lean on the camera, Bluetooth, background location, health data or heavy graphics.'],
        ['App UI and UX design', 'User research, flows and a design system in Figma, with clickable prototypes tested before development starts.'],
        ['Backend, APIs and admin panels', 'Secure APIs, databases, authentication, push notifications and an admin dashboard, so your team can run the app day to day.'],
        ['Payments, maps and integrations', 'In-app payments and subscriptions, maps and live tracking, chat, and connections to your CRM, ERP or existing systems.'],
        ['Launch, support and growth', 'App Store and Google Play submission, crash monitoring, analytics, regular updates and app store optimisation after launch.'],
      ],
    },
    why: {
      titleHtml: ['Why build your app', '<em>with Urobins</em>'],
      items: [
        ['A build on your phone every two weeks', 'Progress is something you install and use, not a slide. Each release goes to TestFlight or a Google Play test track for you to try.'],
        ['Native where it matters', 'We recommend Flutter or native per feature and budget, and explain the trade-off in writing before you commit.'],
        ['Built for the real world', 'Offline states, slow networks, older phones, accessibility settings and store review rules are planned for, not discovered at launch.'],
        ['The whole product, one team', 'Design, mobile, backend, cloud and marketing are in-house, so the app, its API and its launch campaign are built together.'],
      ],
    },
    process: [
      ['Discover', 'Users, features and monetisation mapped into a scoped MVP, a technical architecture and a release plan.'],
      ['Design', 'User flows, UI design and a clickable prototype you can tap through on your own phone.'],
      ['Build and test', 'Two-week sprints with test builds, automated tests and QA on real iOS and Android devices.'],
      ['Launch and improve', 'Store listings and submission, crash and analytics monitoring, then regular updates based on what users actually do.'],
    ],
    stack: ['Flutter', 'Swift', 'Kotlin', 'iOS', 'Android', 'Firebase', 'Node.js', 'TypeScript', 'PostgreSQL', 'Google Cloud', 'AWS', 'Figma'],
    faqs: [
      ['How much does it cost to develop a mobile app in India?', `A Flutter app for iOS and Android, with its backend, admin panel and push notifications, costs ${P('app')} plus 18% GST. A full startup product with payments and more user roles is an MVP, at ${P('mvp')}. Our app cost calculator gives your range in about two minutes, and we confirm a fixed price in writing after a free call.`],
      ['Do you build apps for startups?', 'Yes. For a founder launching a first product, we scope the smallest version worth launching, build it in about 45 days with a test build on your phone every two weeks, and keep shipping after launch.'],
      ['Do you offer app store optimisation (ASO)?', 'Yes. We write the App Store and Google Play listings, screenshots and keywords at launch, then improve them from install and search data. Paid app install campaigns are run by our performance marketing team.'],
      ['How long does mobile app development take?', 'A focused MVP usually reaches production in about 45 days. Larger apps ship in phases, with a new test build on your phone every two weeks.'],
      ['Should I choose Flutter or native iOS and Android development?', 'For most business and startup apps, Flutter gives you both platforms from one codebase at a lower cost. Native Swift and Kotlin make sense when an app depends heavily on device hardware or platform-specific features. We recommend one after discovery and explain why.'],
      ['Do you publish the app on the App Store and Google Play?', 'Yes. We prepare the store listings, screenshots and privacy details, handle submission and review, and publish under your own developer accounts, so you own the app.'],
      ['Do you provide app maintenance after launch?', 'Yes. We monitor crashes and performance, ship updates for new iOS and Android versions, fix issues and keep adding features in regular releases.'],
      ['Can you build the backend and admin panel too?', 'Yes. We build the API, database, authentication, notifications and an admin dashboard, and host them on secure cloud infrastructure with monitoring and backups.'],
    ],
    related: ['web-development', 'cloud-devops', 'digital-marketing'],
    ctaHtml: ['Got an app', '<em>idea?</em>'],
    whatsappText: "Hi Urobins, I'd like to discuss a mobile app project.",
  },
  {
    slug: 'crm-development',
    name: 'CRM development',
    serviceType: 'CRM development and automation',
    title: 'Custom CRM Development Company in India | Urobins',
    description: `Custom CRM development company in India: CRM software built around your sales process, CRM integration and WhatsApp follow-ups, ${P('crm')} + GST.`,
    blurb: 'Custom CRMs, CRM integrations and the sales and business workflows around them.',
    eyebrow: 'Custom CRM development company',
    h1Html: ['Custom CRM development', '<em>and workflow automation</em>'],
    lede: 'We build custom CRMs and automate the work around them: capturing leads from every channel, routing them to the right person, following up on WhatsApp and email, and reporting revenue in one place. Or we connect and extend the CRM you already use.',
    chips: ['Custom CRM', 'CRM integration', 'Sales automation', 'WhatsApp & email'],
    offer: {
      titleHtml: ['One pipeline,', '<em>no copy-paste</em>'],
      lede: 'Sales, support and billing connected into one reliable flow, so leads stop slipping through spreadsheets and inboxes.',
      items: [
        ['Custom CRM software', 'A CRM shaped around how you sell: your stages, fields, roles and approvals, on web and mobile, without paying for seats and features you never use.'],
        ['CRM integration and customisation', 'Connect and extend the CRM you already use, such as HubSpot, Zoho CRM or Salesforce, with custom fields, workflows and two-way data sync.'],
        ['Lead capture and routing', 'Leads from your website, ads, WhatsApp, calls and marketplaces land in one pipeline, de-duplicated and assigned automatically.'],
        ['Sales and marketing automation', 'Follow-up sequences, reminders, quotes and proposals triggered by what each lead does, over WhatsApp, email and SMS.'],
        ['Business process automation', 'Approvals, onboarding, invoicing and reporting moved from spreadsheets into automated workflows with an audit trail.'],
        ['Dashboards and reporting', 'Live pipeline, conversion and revenue dashboards, so sales, marketing and leadership read the same numbers.'],
      ],
    },
    why: {
      titleHtml: ['A CRM your team', '<em>actually uses</em>'],
      items: [
        ['Built around your process', 'We map how leads and deals really move before configuring anything, so the CRM matches the work instead of adding to it.'],
        ['Integrations that hold', 'APIs and webhooks with retries, logging and alerts, so a failed sync is noticed in minutes, not at month end.'],
        ['Secure by design', 'Role-based access, encrypted data, backups and audit logs, hosted in a cloud account you own.'],
        ['Adoption, not just delivery', 'Training, short screen-recorded guides and a review a few weeks after launch to fix whatever still slows your team down.'],
      ],
    },
    process: [
      ['Map', 'Workshops with sales, support and finance to map stages, data, hand-offs and the reports leaders need.'],
      ['Design', 'The data model, permissions, automations and integrations designed and agreed in writing.'],
      ['Build and migrate', 'Two-week releases, with your existing contacts and deals cleaned, de-duplicated and migrated.'],
      ['Train and improve', 'Training, guides, monitoring and regular improvements once real data is flowing.'],
    ],
    stack: ['Node.js', 'TypeScript', 'React', 'PostgreSQL', 'REST APIs & webhooks', 'WhatsApp Business Platform', 'HubSpot', 'Zoho CRM', 'Salesforce', 'Firebase', 'AWS', 'Google Cloud'],
    faqs: [
      ['Should we build a custom CRM or use HubSpot, Zoho or Salesforce?', 'If an off-the-shelf CRM fits your process with light configuration, we will say so and set it up. A custom CRM pays off when your workflow is unusual, when per-seat pricing gets expensive, or when you need deep integration with your own systems.'],
      ['How much does custom CRM development cost in India?', `A custom sales CRM costs ${P('crm')} plus 18% GST, depending on your stages, roles, integrations and data migration; wider business software (inventory, billing or bookings) is ${P('software')}. There are no per-seat fees, and the code and data are yours.`],
      ['Do you build CRM software for real estate?', 'Yes. A real-estate CRM puts leads from portals, ads and WhatsApp in one pipeline, assigned by project or locality, with site-visit reminders and WhatsApp follow-ups.'],
      ['Can you build a CRM for clinics or hospitals?', 'Yes. A clinic or hospital CRM tracks enquiries, appointments and follow-ups, sends WhatsApp reminders and limits who can see patient details by role, hosted in your own cloud account.'],
      ['How long does custom CRM development take?', 'A focused CRM with the core pipeline, roles and integrations typically reaches production in about 45 days, then grows in two-week releases.'],
      ['Can you migrate our data from spreadsheets or another CRM?', 'Yes. We clean, de-duplicate and map your contacts, companies and deals, run a test import, and migrate with a rollback plan.'],
      ['Can the CRM send WhatsApp messages automatically?', 'Yes. Through the official WhatsApp Business Platform the CRM can send approved template messages for follow-ups, reminders and notifications, and log every conversation against the lead.'],
      ['Who owns the CRM and the data?', 'You do. The code, the database and the cloud accounts are yours, and we document everything so your own team or another vendor can take it over.'],
    ],
    related: ['digital-marketing', 'web-development', 'cloud-devops'],
    ctaHtml: ['Leads slipping', '<em>through the cracks?</em>'],
    whatsappText: "Hi Urobins, I'd like to discuss a CRM or automation project.",
  },
  {
    slug: 'seo-services',
    booking: 'scaling',
    name: 'SEO services',
    serviceType: 'Search engine optimization',
    title: 'SEO Services in India: Technical, Local & AI Search SEO | Urobins',
    description: `SEO services in India for startups and small businesses: technical, local and AI search (GEO) SEO and Google Business Profile, ${PK('seo-services')}.`,
    blurb: 'Technical, on-page, content and local SEO, implemented by engineers and reported against revenue.',
    eyebrow: 'SEO agency in India',
    h1Html: ['SEO services in India,', '<em>for Google and AI search</em>'],
    lede: 'Rankings start with a site that search engines can crawl, understand and trust. We fix the technical foundations, then grow organic traffic with content and on-page work aimed at the searches your customers actually make, and report it against leads and revenue.',
    chips: ['Technical SEO', 'Core Web Vitals', 'Content & on-page', 'Local SEO'],
    offer: {
      titleHtml: ['Search visibility', '<em>you can measure</em>'],
      lede: 'Engineers and marketers on one team, so recommendations get implemented instead of sitting in a PDF.',
      items: [
        ['Technical SEO audits', 'Crawling, indexing, site architecture, redirects, canonicals, duplicate content and JavaScript rendering, fixed in order of impact.'],
        ['Core Web Vitals and site speed', 'Faster LCP, INP and CLS through image, font, script and server work, measured on real-user data in Search Console.'],
        ['On-page SEO and content', 'Keyword research, search intent mapping, page briefs and content that answers real questions better than the pages ranking today.'],
        ['Local SEO and Google Business Profile', 'Google Business Profile optimisation, local landing pages, citations and reviews for businesses that serve specific cities or regions.'],
        ['AI search optimisation (GEO and AEO)', 'Structured data, clear entity facts, an llms.txt file and answer-first content, so ChatGPT, Gemini, Perplexity and Google AI Overviews can understand and cite your business.'],
        ['E-commerce and programmatic SEO', 'Category, product and location pages at scale, with internal linking and quality controls, so they earn rankings rather than penalties.'],
      ],
    },
    why: {
      titleHtml: ['SEO that ships,', '<em>not just reports</em>'],
      items: [
        ['We implement, not only advise', 'Our developers make the fixes in your codebase or CMS, so audit findings turn into changes within a sprint.'],
        ['Reporting tied to revenue', 'Rankings, traffic, leads and revenue in one shared dashboard, with a monthly review against your goals.'],
        ['White-hat only', 'No link schemes, no doorway pages and no tricks that risk a penalty. Durable rankings come from a better site and better answers.'],
        ['Ready for AI search', 'Clear structure, schema and factual content help your brand appear in AI overviews and assistant answers, not only in the blue links.'],
      ],
    },
    process: [
      ['Audit', 'A technical crawl, a Search Console and analytics review, and competitor and keyword research.'],
      ['Prioritise', 'A roadmap ranked by impact and effort, with the target pages and keywords agreed.'],
      ['Implement', 'Technical fixes, on-page updates and new content shipped in two-week cycles.'],
      ['Measure and grow', 'Monthly reporting on rankings, traffic, leads and revenue, then the next round of priorities.'],
    ],
    stack: ['Google Search Console', 'Google Analytics 4', 'Google Tag Manager', 'Looker Studio', 'Bing Webmaster Tools', 'PageSpeed Insights', 'Schema.org', 'Google Business Profile', 'Next.js', 'WordPress'],
    faqs: [
      ['How much does SEO cost in India?', `Our SEO plan is ${PK('seo-services')}, with a three-month minimum: a full technical audit and fixes in the first month, keyword research kept up to date, four pages or articles a month, local SEO and a monthly report on rankings, AI citations and leads.`],
      ['Do you offer SEO for startups and small businesses?', 'Yes. On a new site we fix the technical basics first, then target the specific searches a startup or small business can win within months (local, price and industry searches) before going after broad, crowded terms.'],
      ['How long does SEO take to show results?', 'Technical fixes can show up within weeks of being crawled. Competitive rankings and steady organic leads usually build over three to six months or more, depending on your site, your competitors and how much useful content you publish.'],
      ['Do you guarantee first-page Google rankings?', 'No, and be wary of anyone who does: nobody controls Google. We commit to the work, the transparency and the reporting, and we measure success in qualified traffic, leads and revenue.'],
      ['What does a technical SEO audit include?', 'Crawling and indexing, site architecture, internal links, page speed and Core Web Vitals, mobile usability, structured data, on-page elements, content gaps and backlinks, delivered as a prioritised list of fixes that we can also implement.'],
      ['Do you offer local SEO and Google Business Profile optimisation?', 'Yes. For businesses that serve specific cities we optimise your Google Business Profile, build location pages, clean up citations and set up a steady review process.'],
      ['Can you help us appear in ChatGPT, Perplexity and Google AI Overviews?', 'We make your site easy for AI systems to read and cite: clear facts, structured data, an llms.txt file, fast pages and content that answers questions directly. Nobody can guarantee a mention, but these are the signals those systems rely on.'],
      ['What is GEO, and how is it different from SEO and AEO?', 'SEO earns rankings in search results. AEO (answer engine optimisation) shapes content so it can be quoted as a direct answer. GEO (generative engine optimisation) helps AI assistants such as ChatGPT, Gemini and Google AI Overviews find, trust and cite your business. All three rest on the same work: a fast, well-structured site with clear facts, which our plan covers.'],
      ['How do you report on SEO?', 'In a shared dashboard with rankings, organic traffic, conversions and revenue, plus a monthly review of what changed and what comes next.'],
    ],
    related: ['digital-marketing', 'web-development', 'crm-development'],
    ctaHtml: ['Ready to be', '<em>found?</em>'],
    whatsappText: "Hi Urobins, I'd like to discuss SEO for my business.",
  },
  {
    slug: 'digital-marketing',
    booking: 'scaling',
    name: 'Digital marketing',
    serviceType: 'Digital marketing',
    title: 'Digital Marketing Agency for Startups & Small Businesses | Urobins',
    description: 'Full-service digital marketing agency in India for startups, D2C brands and small businesses: Google and Meta ads, social, content, SEO and lead generation.',
    blurb: 'Google and Meta ads, social, content and lead generation, tracked to revenue.',
    eyebrow: 'Digital marketing agency in India',
    h1Html: ['Digital marketing agency', '<em>for startups, measured in revenue</em>'],
    lede: 'Paid ads, social media, content and email, planned around the customers you want and tracked all the way to a sale. We build the landing pages and the tracking ourselves, so every campaign can be traced to leads and revenue.',
    chips: ['Google Ads', 'Meta ads', 'Lead generation', 'Conversion tracking'],
    offer: {
      titleHtml: ['Growth you can', '<em>trace to a sale</em>'],
      lede: 'Strategy, creative, landing pages and analytics from one team, so the campaigns and the pages they point to improve together.',
      items: [
        ['Performance marketing and PPC', 'Google Search, Performance Max, YouTube and Meta campaigns built around cost per lead and return on ad spend, not clicks.'],
        ['Social media marketing', 'Content calendars, creative and community management on Instagram, LinkedIn, Facebook and X, plus paid social to reach beyond your followers.'],
        ['Lead generation funnels', 'Landing pages, lead magnets, forms and WhatsApp or email follow-up that turn ad clicks into qualified enquiries in your CRM.'],
        ['Content marketing', 'Articles, guides, case studies and video scripts that answer buyer questions and serve SEO, sales and social at once.'],
        ['Email and WhatsApp marketing', 'Segmented newsletters, nurture sequences and broadcast campaigns, with consent and deliverability handled properly.'],
        ['Analytics and conversion tracking', 'Google Analytics 4, Google Tag Manager, the Meta Conversions API and server-side tracking, so you can trust the numbers you budget on.'],
      ],
    },
    why: {
      titleHtml: ['Marketing with', '<em>engineers behind it</em>'],
      items: [
        ['Tracking first', 'We fix analytics and conversion tracking before scaling spend, so optimisation decisions rest on real data.'],
        ['Landing pages we build', 'Fast, focused pages designed and coded in-house and tested against each other, instead of sending paid traffic to a generic homepage.'],
        ['Revenue, not vanity metrics', 'Reports show cost per lead, pipeline and revenue next to impressions and clicks, in a dashboard you can open any time.'],
        ['Connected to sales', 'Leads flow straight into your CRM with their source attached, so you see which campaigns produce customers, not just form fills.'],
      ],
    },
    process: [
      ['Audit and plan', 'Audience, competitors, current channels and tracking reviewed; goals, budget split and KPIs agreed.'],
      ['Set up', 'Tracking, landing pages, creative and campaigns built and checked before a rupee is spent.'],
      ['Launch and test', 'Campaigns go live with structured tests on audiences, creative and pages.'],
      ['Optimise and scale', 'Weekly optimisation, monthly reviews against revenue, and budget moved to what works.'],
    ],
    stack: ['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'YouTube Ads', 'Google Analytics 4', 'Google Tag Manager', 'Meta Conversions API', 'Looker Studio', 'WhatsApp Business Platform', 'Figma'],
    faqs: [
      ['What digital marketing services does Urobins offer?', 'Performance marketing on Google and Meta, social media marketing, content marketing, email and WhatsApp marketing, landing pages and lead generation funnels, and analytics and conversion tracking, plus SEO from the same team.'],
      ['How much does digital marketing cost in India?', `Our performance and digital marketing fee is ${PK('digital-marketing')} (or 15% of that platform’s ad spend, whichever is higher), with a three-month minimum, and ad spend is paid to Google and Meta directly. Social media management is ${PK('social-media-management')} and SEO ${PK('seo-services')}. Every plan is on our pricing page.`],
      ['Are you a digital marketing agency for startups?', 'Yes: startups, D2C brands and growing businesses are who we work for. Because the same team builds the landing pages, the tracking and the CRM, we can launch, measure and fix the whole funnel, not only run the ads.'],
      ['Do you do digital marketing for real estate?', 'Yes. For builders, brokers and property portals we run Google and Meta lead campaigns, a landing page for each project, WhatsApp follow-up and a CRM that tracks every lead to a site visit and a sale.'],
      ['How much should we spend on ads?', 'It depends on your market, margins and goals. We usually start with a test budget large enough to learn from within a few weeks, then scale the campaigns that hit your target cost per lead.'],
      ['How soon will paid ads show results?', 'Campaigns bring traffic from the first day. Most accounts settle into a stable cost per lead after a few weeks of testing and optimisation.'],
      ['Do you create the ad creatives and landing pages?', 'Yes. Our designers make the static and video creative and our developers build and test the landing pages, so the whole funnel is in one team’s hands.'],
      ['How do you report on marketing performance?', 'In a shared dashboard with spend, leads, cost per lead, conversions and revenue, plus a monthly review against your goals.'],
      ['Do you work with B2B as well as B2C brands?', 'Yes. B2B campaigns lean on LinkedIn, search and content with longer nurture sequences; B2C leans on Meta, Google and fast landing pages. We plan the mix around how your customers buy.'],
    ],
    related: ['performance-marketing', 'lead-generation', 'seo-services'],
    ctaHtml: ['Want more', '<em>qualified leads?</em>'],
    whatsappText: "Hi Urobins, I'd like to discuss digital marketing for my business.",
  },
  {
    slug: 'cloud-devops',
    name: 'Cloud & DevOps',
    serviceType: 'Cloud computing and DevOps',
    title: 'Cloud & DevOps Services in India: AWS, GCP & CI/CD | Urobins',
    description: 'Cloud and DevOps services in India: AWS and Google Cloud, CI/CD, Kubernetes, website hosting and maintenance, monitoring and backups, 99.9% uptime target.',
    blurb: 'AWS and Google Cloud architecture, migration, CI/CD, Kubernetes and managed support.',
    eyebrow: 'Cloud & DevOps services in India',
    h1Html: ['Cloud and DevOps', '<em>that stays up</em>'],
    lede: 'We design, migrate and run secure cloud infrastructure on AWS and Google Cloud, with CI/CD pipelines, containers, monitoring and backups in place before your first user signs in, so releases are routine and outages are rare.',
    chips: ['AWS & Google Cloud', 'CI/CD', 'Docker & Kubernetes', '99.9% uptime target'],
    offer: {
      titleHtml: ['Infrastructure', '<em>you never think about</em>'],
      lede: 'Architecture, migration, automation and day-to-day operations from the same engineers who build the product.',
      items: [
        ['Cloud architecture and consulting', 'Scalable, secure designs on AWS, Google Cloud or Firebase, sized for today’s traffic with a clear path to the next stage.'],
        ['Cloud migration', 'Move from shared hosting, on-premise servers or another cloud with a tested plan, minimal downtime and a rollback at every step.'],
        ['CI/CD pipelines', 'Automated builds, tests and deployments with preview environments, so shipping is a routine merge rather than a risky event.'],
        ['Containers and Kubernetes', 'Docker images and Kubernetes or serverless setups that scale with demand and keep every environment identical, laptop to production.'],
        ['Monitoring, backups and security', 'Uptime and error monitoring, alerting, automated backups, patching, secrets management and least-privilege access.'],
        ['Managed cloud and cost optimisation', 'Ongoing support with agreed response times, plus regular reviews that remove idle resources and right-size your cloud bill.'],
      ],
    },
    why: {
      titleHtml: ['Calm launches,', '<em>quiet nights</em>'],
      items: [
        ['A 99.9% uptime target', 'Every environment we run has monitoring, alerts and backups configured before go-live, with a written runbook for incidents.'],
        ['Infrastructure as code', 'Environments defined in code and versioned, so they can be reviewed, rebuilt and audited instead of configured by hand.'],
        ['Security by default', 'Encrypted data, private networks, least-privilege roles and patched images are the starting point, not an upgrade.'],
        ['Your accounts, your keys', 'Everything runs in cloud accounts you own, documented so your team can operate it with or without us.'],
      ],
    },
    process: [
      ['Assess', 'Current hosting, costs, risks and release process reviewed; uptime, recovery and budget targets agreed.'],
      ['Design', 'Architecture, networking, security and CI/CD designed and written down as infrastructure as code.'],
      ['Migrate and automate', 'Environments built, data migrated after a rehearsal, and pipelines and monitoring switched on.'],
      ['Run and optimise', 'Monitoring, patching, backups and incident response, with regular cost and performance reviews.'],
    ],
    stack: ['AWS', 'Google Cloud', 'Firebase', 'Cloudflare', 'Docker', 'Kubernetes', 'CI/CD pipelines', 'Linux', 'Node.js', 'PostgreSQL'],
    faqs: [
      ['Which cloud platforms do you work with?', 'Mainly AWS, Google Cloud and Firebase, with Cloudflare for DNS, CDN and security. We recommend a platform based on your workload, your team and your budget.'],
      ['Can you migrate our website or app to the cloud without downtime?', 'We plan migrations to keep downtime to minutes or less: a rehearsal on a copy, data sync, a scheduled cut-over and a rollback plan if anything looks wrong.'],
      ['What does managed cloud support include?', 'Monitoring and alerting, security patching, backups and restore tests, scaling, and incident response with agreed response times and a 99.9% uptime target.'],
      ['How much does website or app maintenance cost in India?', `Our cloud care plan is ${PK('cloud-devops')} for one production website or app: uptime monitoring, nightly backups with restore tests, security patching and 8 hours of changes a month. Cloud bills are paid to the provider at cost, in your name.`],
      ['Do you offer DevOps for startups?', 'Yes. We set startups up with CI/CD, preview environments, monitoring and backups from the first release, sized so the cloud bill stays small until traffic grows.'],
      ['Can you reduce our cloud costs?', 'Usually, yes. We look for idle and oversized resources, storage and data-transfer waste, missing committed-use discounts and architecture changes, then report the savings.'],
      ['Do you set up CI/CD for existing projects?', 'Yes. We add automated builds, tests and deployments to your existing repositories, with preview environments and safe rollbacks.'],
    ],
    related: ['web-development', 'mobile-app-development', 'crm-development'],
    ctaHtml: ['Need infrastructure', '<em>that scales?</em>'],
    whatsappText: "Hi Urobins, I'd like to discuss cloud and DevOps support.",
  },
];

export const SERVICES = [...CORE_SERVICES, ...MORE_SERVICES];
