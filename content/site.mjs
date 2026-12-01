// Copy and facts for every page, the structured data, sitemap.xml, the Markdown twins, llms.txt,
// llms-full.txt and the agent skill. Edit here; `npm run dev` shows the change and `npm run build`
// writes the site. The home page's own markup (src/pages/index.astro) reads its FAQ, About text and
// contact details from here.
// Fields that end in Html may hold <em> for the serif italic; everything else is plain text.
// Keep the copy as commitments and capabilities, never invented results or client names.

export const SITE = {
  origin: 'https://urobins.com',
  name: 'Urobins',
  // other names the brand is known or said by, for the structured data's alternateName. Misspellings
  // people search for (Yurobins, Eurobins) are answered in the visible FAQ instead, not claimed here
  alternateNames: ['U Robins', 'URobins', 'You Robins', 'The Urobins', 'theurobins'],
  // no site-wide "updated" date: each page's <lastmod> and dateModified come from content/lastmod.json,
  // which the build keeps (src/lib/lastmod.mjs), so a date only moves when that page's content changes
  // The two offices, confirmed by the founder on 2026-11-22. Bengaluru is the registered head office
  // (the company's legal address; the team does not work there day to day), so it is the
  // Organization's address but must never go on a Google Business Profile. Mathura is the regional
  // office where the team works, and it is the verified Business Profile, so its address is written
  // exactly as on that profile. `line` is the address shown on the pages, word for word as the founder
  // gave it; the other fields are the same address split up for the structured data. `city` is the
  // market named in titles and copy; `locality`, when given, is the town in the postal address (the
  // Mathura office is in Vrindavan, Mathura district).
  offices: [
    { kind: 'head', label: 'Registered head office', line: '475, 80 Feet Rd, 6th Block, Koramangala, Bengaluru, Karnataka 560095, India', street: '475, 80 Feet Rd, 6th Block, Koramangala', city: 'Bengaluru', region: 'Karnataka', postalCode: '560095', country: 'IN' },
    { kind: 'regional', label: 'Regional office', line: 'E-20, 2nd Floor, Shri Radha Florence, Rukmani Vihar, Vrindavan, Mathura, Uttar Pradesh, 281121', street: 'E-20, 2nd Floor, Shri Radha Florence, Rukmani Vihar', city: 'Mathura', locality: 'Vrindavan', region: 'Uttar Pradesh', postalCode: '281121', country: 'IN' },
  ],
  basedIn: 'Bengaluru and Mathura',
  // a sentence fragment: "Urobins is <where>"
  where: 'headquartered in Bengaluru, Karnataka, with its regional office in Mathura, Uttar Pradesh',
  // the WebSite's alternateName (Google site names): only names that really refer to the site
  siteAlternateNames: ['U Robins', 'URobins', 'urobins.com'],
  slogan: 'Engineered for Growth. Powered by Innovation.',
  // the Organization's knowsAbout in the structured data
  knowsAbout: [
    'Web development', 'Website design', 'Web application development', 'E-commerce development',
    'Mobile app development', 'iOS app development', 'Android app development', 'Flutter',
    'UI/UX design', 'Custom CRM development', 'CRM integration', 'Sales automation',
    'Business process automation', 'Cloud computing', 'DevOps', 'AWS', 'Google Cloud', 'Kubernetes',
    'Search engine optimization', 'Technical SEO', 'Local SEO', 'Digital marketing',
    'Performance marketing', 'Google Ads', 'Social media marketing', 'Content marketing',
  ],
  tagline: 'Web and app development, CRM, cloud, SEO and digital marketing agency',
  summary: 'Urobins is a digital agency headquartered in Bengaluru, with a regional office in Mathura, India. One in-house team designs, builds and grows websites, mobile apps, custom CRMs and cloud infrastructure, then markets them with SEO and performance marketing, for startups and growing businesses across India and worldwide.',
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
  },
  // the home page's commitments (Impact section): targets and cadences, not past results
  commitments: [
    ['45 days', 'from kickoff to a production-ready MVP for a typical product'],
    ['2 weeks', 'between releases you can click through yourself'],
    ['99.9%', 'uptime target for every environment we run'],
    ['24h', 'to answer every inquiry with next steps and a rough timeline'],
    ['100%', 'of design and engineering done by our own team'],
  ],
};

// The home page, as llms-full.txt describes it (index.html holds the real markup)
export const HOME = {
  title: 'Urobins | Web & App Development, Digital Marketing Agency',
  description: 'Urobins is a web and app development and digital marketing agency in Bengaluru and Mathura. We build websites, apps, CRMs and cloud, then grow them with SEO.',
  about: [
    'Urobins is an engineering-led digital agency, based in Bengaluru and Mathura, India, and working worldwide. We design, build, and ship custom websites, mobile apps, and CRM workflows end to end, from architecture and code through launch, monitoring, and iteration.',
    'Every system runs on secure cloud infrastructure with monitoring, backups, and uptime designed in from day one. Growth work is just as transparent: clear SEO and performance marketing plans, shared dashboards, and reporting tied to revenue.',
  ],
  process: [
    ['Discover', 'A technical audit of your product, users and systems, then the architecture and a roadmap you can hold us to. A fixed-scope first sprint: working software inside the first two weeks, not a deck.'],
    ['Build', 'Design and engineering move together: UX, front end, back end and QA, shipped in two-week releases you can click through. Production-ready in about 45 days for a typical MVP.'],
    ['Launch', 'Cloud infrastructure, monitoring, backups and a go-live checklist, so launch day is the quietest day of the project.'],
    ['Scale', 'SEO, performance marketing and CRM automation turn a launched product into a growing business, reported against revenue.'],
  ],
  faqs: [
    ['What services does Urobins offer?', 'MVP development, web development, mobile app development, custom CRM development and automation, cloud and DevOps, SEO, and digital marketing, all from one in-house team.', '<a href="/mvp-development/">MVP development</a>, <a href="/web-development/">web development</a>, <a href="/mobile-app-development/">mobile app development</a>, <a href="/crm-development/">custom CRM development and automation</a>, <a href="/cloud-devops/">cloud and DevOps</a>, <a href="/seo-services/">SEO</a>, and <a href="/digital-marketing/">digital marketing</a>, all from one in-house team. <a href="/services/">See every service</a>.'],
    ['Where is Urobins based?', 'Urobins is headquartered in Bengaluru, Karnataka, and the team works from our regional office in Mathura, Uttar Pradesh. We work with startups and businesses across India and worldwide, over video calls, WhatsApp and a shared project channel.'],
    ['How do you pronounce Urobins?', 'Say it “you-robins”. Urobins is one word, though people also search for it as U Robins, You Robins, Yurobins or Eurobins. Our only website is urobins.com.'],
    ['How long does a typical project take?', 'Most MVPs launch in about 45 days. Larger platforms ship in phased releases, with a working build to review every two weeks.'],
    ['How much does a website or app cost?', 'Less than most agencies quote: a business website starts at ₹9,999, an online store at ₹14,999 and a custom CRM or app at about ₹30,000 to ₹1L, and every build goes live within 45 days. Our project estimator shows your price and timeline in about a minute, beside what other agencies typically charge. Tell us what you are building and we reply within one business day; a written proposal with a fixed price follows a short call.', 'Less than most agencies quote: a business website starts at ₹9,999, an online store at ₹14,999 and a custom CRM or app at about ₹30,000 to ₹1L, and every build goes live within 45 days. Our <a href="/estimate/">project estimator</a> shows your price and timeline in about a minute, beside what other agencies typically charge. Tell us what you are building and we reply within one business day with next steps; a written proposal with a fixed scope follows a short discovery call.'],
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
  description: 'Urobins is an engineering-led digital agency in Bengaluru and Mathura, India. One in-house team builds websites, apps, CRMs and cloud, then grows them with SEO.',
  eyebrow: 'About Urobins',
  h1Html: ['One team that builds,', '<em>then grows it</em>'],
  lede: 'Urobins is an engineering-led digital agency headquartered in Bengaluru, with a regional office in Mathura. We design and build websites, mobile apps, CRMs and cloud systems, then grow them with SEO and digital marketing, for startups and growing businesses across India and worldwide.',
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
  lede: 'Urobins is one in-house team in Bengaluru and Mathura, India. Strategy, engineering, design, cloud and growth work in four pods that plan, build and grow your product together, with one point of contact and no hand-offs between agencies.',
  pods: [
    { name: 'Strategy & Delivery pod', role: 'Scoping, roadmaps & delivery', focus: 'Technical audits, architecture and a roadmap you can hold us to, with one point of contact for every release', icon: 'strategy' },
    { name: 'Engineering pod', role: 'Web, mobile & backend', focus: 'Next.js, React, Node.js and Flutter, shipped in two-week releases with QA on real devices', icon: 'code' },
    { name: 'Design pod', role: 'UX, UI & design systems', focus: 'User flows, Figma prototypes tested before any code, and accessible WCAG 2.2 AA interfaces', icon: 'design' },
    { name: 'Cloud & Growth pod', role: 'Cloud, DevOps, SEO & marketing', focus: 'AWS and Google Cloud, CI/CD, technical SEO and performance marketing reported against revenue', icon: 'growth' },
  ],
};

// "Urobins at a glance": the company's key facts as short, quotable pairs, the same on the home page,
// /about/, the Markdown twins and llms.txt, so search engines and AI answers read one consistent
// description of the entity. Facts only, all of them also stated elsewhere in this file.
export const GLANCE = {
  question: 'What is Urobins?',
  answer: 'Urobins (said “you-robins”) is an engineering-led web and app development, CRM, cloud, SEO and digital marketing agency, headquartered in Bengaluru with a regional office in Mathura, India. One in-house team designs, builds, launches and grows digital products for startups and growing businesses in India and worldwide.',
  facts: [
    ['Type', 'Digital agency: web, apps, CRM, cloud, SEO and marketing'],
    ['Headquarters', 'Bengaluru, Karnataka, India'],
    ['Regional office', 'Vrindavan, Mathura, Uttar Pradesh'],
    ['Serves', 'Startups and growing businesses, India and worldwide'],
    ['Delivery', 'Production MVP in about 45 days, releases every 2 weeks'],
    ['Team', '100% in-house across four pods, nothing outsourced'],
    ['Ownership', 'Clients own all code, data and cloud accounts'],
    ['Response', 'Every inquiry answered within one business day'],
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
    ['24h response', 'Every inquiry answered within one business day with next steps and a rough timeline.'],
    ['In-house only', 'Design and engineering by our own team. Nothing is outsourced or resold.'],
  ],
};

// /contact/: every way to reach the team. The form posts to Web3Forms (an email relay, see
// PUBLIC_WEB3FORMS_KEY in .env) with hCaptcha, and always offers WhatsApp and email instead
export const CONTACT = {
  title: 'Contact Urobins | Get a Quote for Your Project',
  description: 'Contact Urobins for MVPs, web and app development, CRM, cloud, SEO and marketing. Book a free 15-min call, send a brief, or WhatsApp us; we reply within 24h.',
  eyebrow: 'Contact',
  h1Html: ['Tell us what', '<em>you are building</em>'],
  lede: 'Book a free 15-minute discovery call, send a short brief, or message us on WhatsApp. We reply within one business day with next steps and a rough timeline; a written proposal follows the call.',
  brief: ['What you want built or improved', 'Platforms: web, iOS, Android', 'Must-have features and any existing systems', 'Your timeline, and a budget range if you have one'],
  projectTypes: ['MVP for a new product', 'Website', 'Web app or SaaS', 'Mobile app (iOS / Android)', 'Custom CRM & automation', 'E-commerce store', 'Cloud & DevOps', 'SEO & digital marketing', 'Something else'],
  timelines: ['As soon as possible', 'Within a month', '1 to 3 months', '3 months or more', 'Just exploring'],
  // honest planning bands, in rupees with rough dollar equivalents
  budgets: ['Under ₹50k (under $600)', '₹50k–₹1L ($600–$1.2k)', '₹1L–₹2L ($1.2k–$2.5k)', '₹2L–₹5L ($2.5k–$6k)', '₹5L+ ($6k+)', 'Not sure yet'],
  faqs: [
    ['How quickly will you reply?', 'Within one business day, with next steps and a rough timeline. If your project is a good fit, we suggest a short discovery call, or you can book one straight away.'],
    ['What should I include in my message?', 'What you want built or improved, the platforms (web, iOS, Android), must-have features, any existing systems or codebase, your timeline and, if you have one, a budget range. A few lines is enough to start.'],
    ['Do you publish prices?', 'Yes, as starting prices: websites from ₹9,999, online stores from ₹14,999, and CRMs and apps from about ₹30,000, all live within 45 days. Our project estimator gives your range in a minute; after a short call we send a written proposal with a fixed price for the first phase.'],
    ['Will you sign an NDA?', 'Yes. We sign a mutual NDA before you share anything confidential, and you own 100% of the code, data and cloud accounts we create for you.'],
    ['What happens to the details I send?', 'They reach our inbox and are used only to reply to you about your project. No newsletters, no lists, no selling. See our privacy policy for the details.'],
    ['I am an existing client. Where do I get support?', `Write to ${SITE.support} with what happened and where, and we pick it up from there.`],
  ],
  whatsappText: "Hi Urobins, I'd like to discuss a project.",
};

// /services/: the hub that lists every service, the product types we build and the engagement models
export const SERVICES_PAGE = {
  title: 'Services: MVPs, Web, Apps, CRM, Cloud & SEO | Urobins',
  description: 'Every Urobins service in one place: MVP, web and mobile app development, custom CRM, cloud and DevOps, SEO and digital marketing, from one in-house team.',
  eyebrow: 'Services',
  h1Html: ['Everything your product needs,', '<em>under one roof</em>'],
  lede: 'Seven services, one accountable team. We scope, design, build, host and grow digital products for startups and growing businesses across India and worldwide, so nothing gets lost between agencies.',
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
  title: 'What Will Your App or Website Cost? Free Estimator | Urobins',
  description: 'Pick the business problem you want solved (bookings, orders, leads, stock, fees) and see the price and timeline in a minute. Live within 45 days, from ₹9,999, at a fraction of typical agency quotes.',
  eyebrow: 'Project estimator',
  h1Html: ['What will it cost?', '<em>Less than you think</em>'],
  lede: 'Pick the problem that sounds like your business, or describe your own. See your timeline and price in under a minute, next to what other agencies typically quote. Every build goes live within 45 days.',
};

// /privacy-policy/ and /terms/: plain-English legal pages. `updated` is the date the text last changed
export const LEGAL = {
  privacy: {
    title: 'Privacy Policy | Urobins',
    description: 'What Urobins collects on urobins.com, why, who processes it, how long we keep it and how to reach us about your data. Plain English, no spam.',
    h1Html: ['Privacy', '<em>policy</em>'],
    updated: '2026-11-30',
    lede: 'This policy explains what we collect when you use urobins.com or contact us, why we collect it and what you can ask us to do with it. The short version: we collect only what we need to reply to you and to understand how the site is used, and we never sell it or add you to a mailing list.',
    sections: [
      ['Who we are', [`${SITE.name} is a digital agency ${SITE.where}. We are responsible for the personal data described here. You can reach us at ${SITE.email} or at either office listed at the end of this page.`]],
      ['What we collect', [
        'Details you send us: when you use the contact form, the project estimator, email, WhatsApp, a phone call or a booking link, we receive what you choose to share, such as your name, phone number, work email, company, project type, timeline, budget range and project brief. The estimator asks for your name and phone number before it shows a price; we keep them, with the options you picked, in our own customer database (Urobins Desk) so we can call or WhatsApp you once about that estimate.',
        'Usage data: on urobins.com we use Google Analytics 4 to count visits and see which pages and buttons are used (for example, how many people open the estimator or book a call). It uses cookies and collects pseudonymous data such as pages viewed, approximate location, device and browser. We do not use it to identify you.',
        'Spam protection: the contact form uses hCaptcha, which processes information about your device and browser to tell people from bots.',
        'Your browser also remembers whether you chose the light or dark theme (in local storage), so the site opens the way you left it. It never leaves your device.',
        'Technical logs: our hosting providers keep standard server logs (such as IP address, time and requested page) for security and reliability.',
      ]],
      ['Why we use it', [
        'To reply to your inquiry, prepare a proposal and deliver the work you ask us for.',
        'To understand which pages help visitors and to improve the site.',
        'To keep the site secure and the contact form free of spam.',
        'We do not sell, rent or trade your data, we do not send newsletters you did not ask for, and we do not use your details for advertising lists.',
      ]],
      ['Who processes it for us', [
        'Web3Forms delivers contact form submissions to our inbox. hCaptcha protects the form from spam. Google (Google Analytics and Firebase Hosting) measures visits and serves the site, and Cloudflare protects and speeds up delivery. Cal.com handles bookings when you choose a call slot, and WhatsApp (Meta) carries messages you send us there. Each acts under its own privacy policy, and some may store data outside India.',
      ]],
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
        'Our commitments (such as about 45 days to a production-ready MVP, a release every two weeks, a 99.9% uptime target and a reply within one business day) are the standards we work to. The exact scope, timelines and service levels for your project are the ones written in your signed proposal.',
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
// ('discuss' or 'scaling', the Cal.com page its CTAs open; 'discuss' when absent).
export const SERVICES = [
  {
    slug: 'mvp-development',
    name: 'MVP development',
    serviceType: 'MVP development',
    title: 'MVP Development Company in India & Bengaluru | Urobins',
    description: 'Launch a production-ready MVP in about 45 days: scoping, UX, a web or mobile build, cloud and launch, in three two-week releases. Built for startup founders.',
    blurb: 'A production-ready MVP in about 45 days: scoped, designed, built, hosted and launched.',
    eyebrow: 'MVP development company',
    h1Html: ['MVP development,', '<em>live in about 45 days</em>'],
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
      ['How much does MVP development cost in India?', 'It depends on the platforms, the number of user roles and the integrations. Our project estimator gives an illustrative planning range in about a minute; after a free discovery call we send a written proposal with a fixed scope and price for the first phase.'],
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
    title: 'Web Development Company in Bengaluru & Mathura | Urobins',
    description: 'Custom website and web app development in Next.js, React, Node.js and WordPress. Fast, SEO-ready and built to scale, by an in-house team in Bengaluru and Mathura.',
    blurb: 'Business websites, web apps, SaaS platforms and online stores, fast and SEO-ready.',
    eyebrow: 'Web development company',
    h1Html: ['Web development', '<em>built to rank and convert</em>'],
    lede: 'Urobins designs and builds custom websites and web applications for startups and growing businesses: marketing sites, SaaS platforms, client portals and online stores, engineered for speed, search and accessibility from the first commit, with clean code you own.',
    chips: ['Next.js & React', 'Core Web Vitals', 'Technical SEO built in', 'WCAG 2.2 accessibility'],
    offer: {
      titleHtml: ['Websites and web apps', '<em>for every stage</em>'],
      lede: 'From a launch-ready marketing site to a multi-tenant SaaS platform, one in-house team handles design, front end, back end and hosting.',
      items: [
        ['Custom web applications', 'SaaS products, dashboards, client portals and internal tools with secure sign-in, role-based access, APIs and a database designed to keep growing.'],
        ['Business and marketing websites', 'Fast, responsive company websites that explain what you do in seconds, on a CMS your team can edit without calling a developer.'],
        ['E-commerce development', 'Online stores with clear product pages, a quick checkout, payment gateways such as Razorpay and Stripe, and inventory, shipping and invoicing integrations.'],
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
      ['How much does website development cost in India?', 'It depends on scope: a focused business website and a custom web application are very different builds. We price each project after a short discovery call and send a written proposal with a fixed scope for the first phase and a timeline, rather than an open-ended hourly estimate.'],
      ['How long does it take to build a website?', 'A business website usually takes a few weeks. A custom web application typically reaches a production-ready MVP in about 45 days, with a working build to review every two weeks along the way.'],
      ['Which technologies do you use for web development?', 'Mostly Next.js and React with TypeScript on the front end, Node.js and PostgreSQL on the back end, and WordPress or a headless CMS when your team needs to edit content. We choose the stack per project and explain why in writing.'],
      ['Will my website be fast and SEO-friendly?', 'Yes. Every build ships with semantic HTML, structured data, an XML sitemap, clean URLs, optimised images and Core Web Vitals checks, so search engines can crawl it and visitors never wait.'],
      ['Can you redesign my website without losing Google rankings?', 'Yes. We crawl the current site first, map every URL to its new home with 301 redirects, keep the content that ranks and watch Search Console closely after launch.'],
      ['Do you work with clients outside India?', 'Yes. We are headquartered in Bengaluru, with a regional office in Mathura, and work with clients across India and abroad, over video calls, WhatsApp and a shared project channel.'],
    ],
    related: ['mobile-app-development', 'seo-services', 'cloud-devops'],
    ctaHtml: ['Planning a new', '<em>website?</em>'],
    whatsappText: "Hi Urobins, I'd like to discuss a web development project.",
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile app development',
    serviceType: 'Mobile app development',
    title: 'Mobile App Development in Bengaluru & Mathura | Urobins',
    description: 'iOS, Android and cross-platform Flutter app development: UX design, native code, secure backends and App Store launch, with a test build every two weeks.',
    blurb: 'iOS, Android and Flutter apps with the backend, admin panel and launch they need.',
    eyebrow: 'App development company',
    h1Html: ['Mobile app development', '<em>for iOS and Android</em>'],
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
      ['How much does it cost to develop a mobile app in India?', 'It depends on the features, the platforms and the backend the app needs. After a short discovery call we send a written proposal with a fixed scope for the first release and a timeline, so you know what you are paying for before we start.'],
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
    title: 'Custom CRM Development & Automation Services | Urobins',
    description: 'Custom CRM development, CRM integration and sales automation: one pipeline for every lead, WhatsApp and email follow-ups, and dashboards your team will use.',
    blurb: 'Custom CRMs, CRM integrations and the sales and business workflows around them.',
    eyebrow: 'CRM development & automation',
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
    title: 'SEO Services in Bengaluru & Mathura | Technical SEO | Urobins',
    description: 'SEO services from an engineering-led agency: technical SEO audits, Core Web Vitals, on-page, content and local SEO, with reporting tied to revenue.',
    blurb: 'Technical, on-page, content and local SEO, implemented by engineers and reported against revenue.',
    eyebrow: 'SEO agency',
    h1Html: ['SEO services', '<em>built on engineering</em>'],
    lede: 'Rankings start with a site that search engines can crawl, understand and trust. We fix the technical foundations, then grow organic traffic with content and on-page work aimed at the searches your customers actually make, and report it against leads and revenue.',
    chips: ['Technical SEO', 'Core Web Vitals', 'Content & on-page', 'Local SEO'],
    offer: {
      titleHtml: ['Search visibility', '<em>you can measure</em>'],
      lede: 'Engineers and marketers on one team, so recommendations get implemented instead of sitting in a PDF.',
      items: [
        ['Technical SEO audits', 'Crawling, indexing, site architecture, redirects, canonicals, duplicate content and JavaScript rendering, fixed in order of impact.'],
        ['Core Web Vitals and site speed', 'Faster LCP, INP and CLS through image, font, script and server work, measured on real-user data in Search Console.'],
        ['On-page SEO and content', 'Keyword research, search intent mapping, page briefs and content that answers real questions better than the pages ranking today.'],
        ['Local SEO', 'Google Business Profile, local landing pages, citations and reviews for businesses that serve specific cities or regions.'],
        ['Schema and AI search visibility', 'Structured data, clear entity information and an llms.txt file, so search engines and AI assistants can understand and cite your business.'],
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
      ['How long does SEO take to show results?', 'Technical fixes can show up within weeks of being crawled. Competitive rankings and steady organic leads usually build over three to six months or more, depending on your site, your competitors and how much useful content you publish.'],
      ['Do you guarantee first-page Google rankings?', 'No, and be wary of anyone who does: nobody controls Google. We commit to the work, the transparency and the reporting, and we measure success in qualified traffic, leads and revenue.'],
      ['What does a technical SEO audit include?', 'Crawling and indexing, site architecture, internal links, page speed and Core Web Vitals, mobile usability, structured data, on-page elements, content gaps and backlinks, delivered as a prioritised list of fixes that we can also implement.'],
      ['Do you offer local SEO in India?', 'Yes. For businesses that serve specific cities we optimise your Google Business Profile, build location pages, clean up citations and set up a steady review process.'],
      ['Can you help us appear in ChatGPT, Perplexity and Google AI Overviews?', 'We make your site easy for AI systems to read and cite: clear facts, structured data, an llms.txt file, fast pages and content that answers questions directly. Nobody can guarantee a mention, but these are the signals those systems rely on.'],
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
    title: 'Digital Marketing Agency in Bengaluru & Mathura | Urobins',
    description: 'Google Ads, Meta ads, social media and content marketing, landing pages and lead generation funnels, with conversion tracking and reporting tied to revenue.',
    blurb: 'Google and Meta ads, social, content and lead generation, tracked to revenue.',
    eyebrow: 'Digital marketing agency',
    h1Html: ['Digital marketing', '<em>measured in revenue</em>'],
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
      ['How much should we spend on ads?', 'It depends on your market, margins and goals. We usually start with a test budget large enough to learn from within a few weeks, then scale the campaigns that hit your target cost per lead.'],
      ['How soon will paid ads show results?', 'Campaigns bring traffic from the first day. Most accounts settle into a stable cost per lead after a few weeks of testing and optimisation.'],
      ['Do you create the ad creatives and landing pages?', 'Yes. Our designers make the static and video creative and our developers build and test the landing pages, so the whole funnel is in one team’s hands.'],
      ['How do you report on marketing performance?', 'In a shared dashboard with spend, leads, cost per lead, conversions and revenue, plus a monthly review against your goals.'],
      ['Do you work with B2B as well as B2C brands?', 'Yes. B2B campaigns lean on LinkedIn, search and content with longer nurture sequences; B2C leans on Meta, Google and fast landing pages. We plan the mix around how your customers buy.'],
    ],
    related: ['seo-services', 'crm-development', 'web-development'],
    ctaHtml: ['Want more', '<em>qualified leads?</em>'],
    whatsappText: "Hi Urobins, I'd like to discuss digital marketing for my business.",
  },
  {
    slug: 'cloud-devops',
    name: 'Cloud & DevOps',
    serviceType: 'Cloud computing and DevOps',
    title: 'Cloud & DevOps Services: AWS, GCP & CI/CD | Urobins',
    description: 'Cloud architecture, AWS and Google Cloud migration, CI/CD, Docker and Kubernetes, monitoring and managed cloud support, with a 99.9% uptime target.',
    blurb: 'AWS and Google Cloud architecture, migration, CI/CD, Kubernetes and managed support.',
    eyebrow: 'Cloud & DevOps services',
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
      ['Can you reduce our cloud costs?', 'Usually, yes. We look for idle and oversized resources, storage and data-transfer waste, missing committed-use discounts and architecture changes, then report the savings.'],
      ['Do you set up CI/CD for existing projects?', 'Yes. We add automated builds, tests and deployments to your existing repositories, with preview environments and safe rollbacks.'],
    ],
    related: ['web-development', 'mobile-app-development', 'crm-development'],
    ctaHtml: ['Need infrastructure', '<em>that scales?</em>'],
    whatsappText: "Hi Urobins, I'd like to discuss cloud and DevOps support.",
  },
];
