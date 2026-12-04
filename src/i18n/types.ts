// The shape every language file in src/i18n/dict/ fills in. English (en.ts) fills `ui` and `location`
// (the English pages' own copy lives in content/*.mjs); Hinglish, Bengali and Punjabi also fill `pages`,
// the localized home, pricing and contact pages. src/i18n/ui.ts checks at build time that every
// language has every key, so a missing string fails the build instead of shipping blank.
//
// Copy rules (all languages): keep industry and tech terms in English (Website Design, SEO, Branding,
// Pricing, ROI, MVP, CRM, UPI, WhatsApp); Hinglish is everyday Roman-script Hindi, not regional slang.
// Fields that end in Html may hold <em> for the accent line; everything else is plain text.

export type Pair = [string, string];
export type StageId = 'validate' | 'build' | 'launch' | 'grow' | 'convert';
export type ProductId = 'website' | 'store' | 'mvp' | 'app' | 'crm' | 'software';

export interface UIStrings {
  skip: string;
  menu: string;
  homeAria: string;
  primaryNav: string;
  services: string;
  nav: { work: string; pricing: string; about: string; blog: string };
  ctaFull: string;
  ctaShort: string;
  estimate: string;
  bookCall: string;
  bookCallAria: string;
  whatsapp: string;
  whatsappAria: string;
  callUs: string;
  replies: string;
  social: string;
  socialOn: (network: string) => string;
  mega: { all: string; startups: string; pricing: string; estimate: string };
  /** the five stages' one-line titles, in the services panel */
  stages: Record<StageId, string>;
  footer: {
    lead: string;
    general: string;
    support: string;
    phone: string;
    services: string;
    company: string;
    tagline: string;
    cookies: string;
  };
  /** footer company and legal link labels, by path */
  links: Record<string, string>;
  lang: {
    /** the switcher's accessible name */
    label: string;
    /** "Language: English" on the header button */
    current: (name: string) => string;
  };
  crumbHome: string;
  readIn: string;
  plusGst: string;
}

export interface LocationStrings {
  hub: string;
  /** "India", for "Built for India’s rules" */
  india: string;
  /** the rules every Indian build accounts for (international pages carry their own, in English) */
  rulesIndia: string;
  eyebrow: (name: string) => string;
  titleIn: (name: string) => string;
  titleIntl: (inName: string) => string;
  descriptionIn: (inName: string) => string;
  descriptionIntl: (inName: string) => string;
  h1Html: (inName: string) => string[];
  remote: (name: string, office: string) => string;
  offices: { regional: string; head: string };
  officeIn: { regional: string; head: string };
  bookCta: string;
  waCta: string;
  waText: (name: string) => string;
  facts: {
    eyebrow: string;
    titleHtml: (name: string) => string;
    lede: string;
    office: string;
    meet: string;
    meetLocal: string;
    meetRemote: (office: string) => string;
    hours: string;
    hoursIntl: (ist: string, local: string, name: string) => string;
    replies: string;
    repliesText: string;
    prices: string;
    pricesIn: string;
    pricesIntl: string;
    language: string;
    languageHi: string;
    languageIn: string;
    languageIntl: string;
  };
  industries: { eyebrow: string; titleHtml: (name: string) => string };
  pricesSec: { eyebrow: string; titleHtml: string; ledeIn: string; ledeIntl: string; quote: string; seeScope: string };
  rules: { eyebrow: string; titleHtml: (name: string) => string; text: (rules: string) => string };
  work: { eyebrow: string; titleHtml: string; note: string };
  near: { children: (name: string) => string; nearby: string; all: string };
  faq: {
    eyebrow: string;
    titleHtml: string;
    officeQ: (name: string) => string;
    officeLocalA: (label: string, line: string) => string;
    officeRemoteA: (name: string, office: string, travel: string) => string;
    costQ: (name: string) => string;
    costInA: (website: string, store: string, app: string) => string;
    costIntlA: (website: string, app: string, mvp: string) => string;
    mapsQ: (inName: string) => string;
    mapsA: string;
    currencyQ: (currency: string) => string;
    currencyA: string;
    hoursQ: string;
    hoursA: (ist: string, local: string, name: string) => string;
    ownQ: string;
    ownA: string;
  };
  cta: string[];
}

export interface HomeStrings {
  title: string;
  description: string;
  ogAlt: string;
  waText: string;
  eyebrow: string;
  h1Html: string[];
  sub: string;
  facts: Pair[];
  proof: string;
  stagesEyebrow: string;
  stagesTitleHtml: string[];
  stagesLede: string;
  stageText: Record<StageId, string>;
  stagesRail: string;
  rescue: { eyebrow: string; titleHtml: string[]; text: string; points: string[]; cta: string; note: string };
  terms: { eyebrow: string; titleHtml: string[]; lede: string; items: Pair[]; aiTitle: string; ai: string; all: string };
  about: { eyebrow: string; titleHtml: string[]; paras: string[] };
  faq: { eyebrow: string; titleHtml: string[]; items: Pair[] };
  cta: string[];
}

export interface PricingStrings {
  title: string;
  description: string;
  eyebrow: string;
  h1Html: string[];
  lede: string;
  build: { eyebrow: string; titleHtml: string[]; lede: string };
  products: Record<ProductId, Pair>;
  monthly: { eyebrow: string; titleHtml: string[]; lede: string; perMonth: string; perPlatform: string; items: { seo: Pair; marketing: Pair; social: Pair; cloud: Pair } };
  payments: { eyebrow: string; titleHtml: string[]; steps: Pair[]; extras: string };
  faq: { eyebrow: string; titleHtml: string[]; items: Pair[] };
  full: string;
  cta: string[];
}

export interface ContactStrings {
  title: string;
  description: string;
  eyebrow: string;
  h1Html: string[];
  lede: string;
  waText: string;
  ways: { eyebrow: string; titleHtml: string[]; whatsapp: Pair; call: Pair; email: Pair; book: Pair };
  hours: { title: string; text: string };
  brief: { eyebrow: string; titleHtml: string[]; items: string[]; form: string };
  offices: { eyebrow: string; titleHtml: string[]; head: string; regional: string; visit: string };
  faq: { eyebrow: string; titleHtml: string[]; items: Pair[] };
  cta: string[];
}

export interface Dict {
  ui: UIStrings;
  location: LocationStrings;
  /** the localized core pages; English has its own pages in src/pages */
  pages?: { home: HomeStrings; pricing: PricingStrings; contact: ContactStrings };
}

export interface LocalizedDict extends Dict {
  pages: { home: HomeStrings; pricing: PricingStrings; contact: ContactStrings };
}
