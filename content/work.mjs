// Portfolio and case studies: /portfolio/ and /portfolio/<slug>/. Every entry is a real, live project.
// Describe only what is true and visible on the live site; add results (traffic, leads, sales) only
// with numbers the client has confirmed and agreed to publish. Screenshots: src/assets/work/<shot>.webp
// (1440x900) and <shot>-sm.webp (760 wide); share image: public/assets/og/work-<shot>.jpg (1200x630).
// `related` lists service pages that fit the project, shown as "Related services".
// Optional, only once the client has confirmed them in writing and agreed to publish:
//   outcome: ['<a result the client confirmed>', ...]   one line per result, shown as "Results"
//   quote:   { text: '...', author: 'Full Name', role: 'Founder, Company' }   shown as a testimonial
//            (if the client is a group or sister company of Urobins, add `related: true` and the quote shows
//            "Group company" beside the name: ASCI and the 2022 Guidelines require that connection disclosed)
//   differently: 'One or two candid sentences on what we would change next time'   shown as "What we would
//            do differently" (plan 2.6; it helps only beside real results, so add it with an outcome)
// Never estimate, round up or invent these: leave the field out until there is a confirmed number.

export const WORK = [
  {
    slug: 'urobins',
    name: 'Urobins.com',
    client: 'Urobins (our own website)',
    url: 'https://urobins.com/',
    industry: 'Digital agency',
    kind: 'Marketing website',
    year: '2026',
    shot: 'urobins',
    summary: 'Our own website: scroll-driven storytelling with WebGL, built static with Astro to stay fast for people and crawlers.',
    title: 'Urobins.com Case Study: A Fast Astro Website | Urobins',
    description: 'How we built urobins.com: a scroll-driven Astro website with WebGL, six search-focused service pages, structured data and files for AI assistants.',
    h1Html: ['Urobins.com:', '<em>craft that still loads fast</em>'],
    lede: 'Our own website had to show what we can build in the first few seconds, load fast on mid-range phones and for Google’s crawler, and explain a brand-new agency clearly to search engines and AI assistants.',
    brief: {
      titleHtml: ['The', '<em>brief</em>'],
      paras: [
        'A new agency on a brand-new domain has no reputation to lean on, so the website is the first proof of skill. It needed real motion and depth, not a template.',
        'It also had to do the unglamorous work: rank for local service searches, tell search engines exactly who Urobins is, and stay fast on devices without a graphics chip, including the headless browsers that PageSpeed Insights and Googlebot use.',
      ],
    },
    built: {
      titleHtml: ['What we', '<em>built</em>'],
      items: [
        ['A scroll-driven home page', 'Pinned stages driven by GSAP ScrollTrigger and Lenis smooth scrolling, a WebGL ribbed-glass hero, and torch-lit loading scenes drawn separately for desktop and phones.'],
        ['Speed without a GPU', 'When a device has no graphics chip, the hero switches to a CSS version and the loaders draw at a lower resolution. That fixed the 21 seconds of blocking time PageSpeed Insights measured on desktop.'],
        ['Six service pages for search', 'Web, app, CRM, SEO, marketing and cloud pages, each with its own title, headline, FAQ and structured data aimed at one group of searches.'],
        ['Structured data and brand signals', 'Organization, Service, FAQ and breadcrumb schema, the brand’s alternate spellings and links to every official profile, so Google can tie the name to the business.'],
        ['Ready for AI assistants', 'An llms.txt summary, a Markdown version of every page, an agent skill and WebMCP tools, so assistants can read the site and send an inquiry with the visitor’s approval.'],
        ['Static hosting at the edge', 'An Astro static build on Firebase Hosting behind Cloudflare: CSS inlined into each page, self-hosted fonts and fingerprinted files cached for a year.'],
      ],
    },
    stack: ['Astro', 'JavaScript', 'GSAP', 'Lenis', 'WebGL', 'Schema.org', 'Firebase Hosting', 'Cloudflare'],
    related: ['web-development', 'seo-services', 'cloud-devops'],
  },
  {
    slug: 'couponbaazi',
    name: 'Couponbaazi',
    client: 'Couponbaazi',
    url: 'https://couponbaazi.com/',
    industry: 'Consumer app',
    kind: 'Product website',
    year: '2026',
    shot: 'couponbaazi',
    summary: 'The website for a peer-to-peer coupon exchange app: a new idea explained in seconds, built to drive app downloads.',
    title: 'Couponbaazi Case Study: Coupon Exchange Website | Urobins',
    description: 'The Couponbaazi website: a Next.js product site that explains a peer-to-peer coupon exchange, its expiry tracker and business listings, and drives app installs.',
    h1Html: ['Couponbaazi:', '<em>a new idea, explained fast</em>'],
    lede: 'Couponbaazi lets people swap and sell the vouchers they will never use, and reminds them before the rest expire. Its website has to explain a new kind of product in seconds and turn visitors into app downloads.',
    brief: {
      titleHtml: ['The', '<em>brief</em>'],
      paras: [
        'Couponbaazi describes itself as India’s first peer-to-peer coupon exchange. Most visitors have never seen one before, so the page has to show the problem and the product before anyone scrolls away.',
        'It also speaks to two audiences: people with unused rewards, and shops and brands that want to reach them with offers.',
      ],
    },
    built: {
      titleHtml: ['What the site', '<em>does</em>'],
      items: [
        ['A hero that shows the product', 'An animated phone mockup of the coupon vault and a scrolling feed of example swaps, with Google Play and App Store buttons up front.'],
        ['The problem, told visually', 'Three panels on rewards trapped across 10+ apps, the gap between rewards earned and rewards needed, and codes that expire without warning.'],
        ['How it works in three steps', 'Snap and auto-detect a coupon, browse and request a trade, then chat in the app and settle.'],
        ['Feature sections', 'The coupon vault, one-on-one negotiation, the expiry tracker and offers from local shops, each with its own visual.'],
        ['Clappy Birds', 'A section for the in-app mini game, where players can win Amazon gift cards every day.'],
        ['For Business and FAQ', 'A section for service providers and product businesses that want to list offers, followed by common questions answered.'],
      ],
    },
    stack: ['Next.js', 'React', 'Responsive design', 'App store links'],
    related: ['web-development', 'mobile-app-development', 'digital-marketing'],
  },
  {
    slug: '95acre',
    name: '95Acre',
    client: '95Acre.com',
    url: 'https://www.95acre.com/',
    industry: 'Real estate',
    kind: 'Property listing platform',
    year: '2026',
    shot: '95acre',
    summary: 'A property portal to buy, rent and sell plots, flats, villas and shops, free for owners and with no brokerage.',
    title: '95Acre Case Study: Property Listing Platform | Urobins',
    description: 'The 95Acre property portal: search by city, locality and budget, free listings for owners and no brokerage. Built with React and Firebase.',
    h1Html: ['95Acre:', '<em>property, without the broker</em>'],
    lede: '95Acre connects people who want to buy or rent property directly with owners and dealers across India, with free listings and no brokerage. Many of its listings are in Mathura and Vrindavan, close to home for us.',
    brief: {
      titleHtml: ['The', '<em>brief</em>'],
      paras: [
        'Property searches start with a place, a type and a budget, so search had to come first, with filters that match how people in India actually describe property: plots, BHKs, gaj and lakh.',
        'Owners needed to list for free without calling anyone, and the platform needed a way to earn from advertising without getting in the way of search.',
      ],
    },
    built: {
      titleHtml: ['What the platform', '<em>does</em>'],
      items: [
        ['Search that fits how people look', 'Buy, rent and sell tabs, a city picker with a “near me” option, and search by locality, society or project.'],
        ['Filters that matter', 'Property type from flats and villas to plots, shops, farm land and office space, plus BHK, budget, state and verified-only filters.'],
        ['Free listings for owners', 'A “Post Property FREE” flow with sign-in, so owners and dealers can list without a broker.'],
        ['A live listings feed', 'The latest listings with type, locality and price, from residential plots in Vrindavan to flats in Chennai and Mumbai.'],
        ['Advertising slots', 'A featured banner with an “Advertise here” link: a revenue stream that sits beside search, not on top of it.'],
        ['Content and support', 'News and blogs, About and Contact pages, and a “Need help?” button on every page.'],
      ],
    },
    stack: ['React', 'Firebase', 'Geolocation', 'Hostinger'],
    related: ['web-development', 'seo-services', 'cloud-devops'],
  },
  {
    slug: 'swarica',
    name: 'Swarica',
    client: 'Swarica by Lumithos',
    url: 'https://swarica.com/',
    industry: 'Fragrance',
    kind: 'E-commerce website',
    year: '2026',
    shot: 'swarica',
    summary: 'A custom e-commerce website for a fragrance brand that sells six extrait de parfum scents as moods, with a scent quiz and a discovery kit.',
    title: 'Swarica Case Study: Fragrance E-commerce Website | Urobins',
    description: 'The Swarica e-commerce website: six extrait de parfum fragrances presented as moods, a scent quiz, The Impression Kit discovery set and an editorial brand story, built with Astro.',
    h1Html: ['Swarica:', '<em>fragrance as expression</em>'],
    lede: 'Swarica, by Lumithos, sells fragrance as self-expression: six extrait de parfum scents made in India, each tied to a mood, and The Impression Kit to try them all. The website had to feel like a luxury brand and still make choosing a scent online easy.',
    brief: {
      titleHtml: ['The', '<em>brief</em>'],
      paras: [
        'Fragrance is hard to sell online: nobody can smell the screen. The website has to sell a feeling first, through imagery, words and a clear idea of who each scent is for.',
        'Shoppers who are new to the brand also need help choosing, so the site has to guide them to one scent, or to the discovery kit, before they give up.',
      ],
    },
    built: {
      titleHtml: ['What the website', '<em>does</em>'],
      items: [
        ['An editorial home page', 'The Chapter One collection, the bottles and short lines of copy set the mood before a single price appears.'],
        ['Six fragrances, six moods', 'A scroll-through of Chapter One: Self Obsessed, Dark Longing, Silent Pull, Divine Vale, One Last Taste and Dewy Wave, each with its expression, character and top, heart and base notes.'],
        ['Find your scent', 'A six-question quiz about the impression you want to leave, which matches each shopper to a fragrance.'],
        ['The Impression Kit', 'A discovery set of all six scents at 6 × 10 ml, so new customers can try before choosing a full 50 ml bottle.'],
        ['Bag, accounts and orders', 'A slide-out bag on every page, and customer accounts to see orders.'],
        ['The brand story and policies', 'Our Story, Our Journey and Our Philosophy pages, an FAQ, and shipping, returns, privacy and terms pages in place for checkout.'],
      ],
    },
    stack: ['Astro', 'JavaScript', 'Cloudflare'],
    related: ['web-development', 'digital-marketing', 'seo-services'],
  },
  {
    slug: 'ajar-organics',
    name: 'Ajar Organics',
    client: 'AJAR Organics',
    url: 'https://ajarorganics.com/',
    industry: 'Health food',
    kind: 'Shopify store',
    year: '2026',
    shot: 'ajar-organics',
    summary: 'A Shopify store for sea buckthorn pulp concentrate, built to make two products easy to compare and buy.',
    title: 'Ajar Organics Case Study: Shopify Store | Urobins',
    description: 'The AJAR Organics Shopify store: two sea buckthorn pulp concentrates compared side by side, pack discounts, Razorpay checkout and search-friendly copy.',
    h1Html: ['Ajar Organics:', '<em>two bottles, one clear choice</em>'],
    lede: 'AJAR Organics sells sea buckthorn pulp concentrate, made from a berry that grows in the cold desert of Ladakh, in two strengths. Its store makes the choice simple: two bottles, three pack sizes and clear answers on how to use them.',
    brief: {
      titleHtml: ['The', '<em>brief</em>'],
      paras: [
        'Sea buckthorn is unfamiliar to many shoppers and goes by several names: seabuckthorn, Leh berry. The store had to explain the product plainly and be findable under each name.',
        'With only two products, the job was to make comparing and buying effortless, and to reward people who buy more than one bottle.',
      ],
    },
    built: {
      titleHtml: ['What the store', '<em>does</em>'],
      items: [
        ['Choose your bottle, then your plan', 'S70 (70% pulp) and S50 (50% pulp) side by side, each as a single bottle, a 4-pack or a 6-pack.'],
        ['Pack discounts, applied automatically', '5% off a 4-pack and 10% off a 6-pack at checkout, with no codes to remember.'],
        ['A clear comparison', 'A table of pulp content, bottle size and price, so the difference between the two is obvious.'],
        ['How to use and store', 'The daily ritual (10 ml in 200 ml of water), storage and delivery explained on the home page, plus a “Good to know” FAQ.'],
        ['Razorpay checkout', 'UPI, cards and netbanking, with free delivery across India.'],
        ['Search-friendly copy and partners', 'Titles and copy written around how people search for the product, and a “Be Our Partner” route for resellers.'],
      ],
    },
    stack: ['Shopify', 'Liquid', 'Razorpay'],
    related: ['web-development', 'seo-services', 'digital-marketing'],
  },
];
