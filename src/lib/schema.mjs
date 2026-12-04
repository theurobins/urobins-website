// The pages' structured data (JSON-LD), built from content/site.mjs so the facts, the FAQ and the
// visible copy can never drift apart.
// Every builder takes the page's own dateModified (src/lib/pages.mjs lastmodOf), never a site-wide date.
import { SITE, HOME, SERVICES, ABOUT, CONTACT, PORTFOLIO, BLOG, SERVICES_PAGE, SOLUTIONS_PAGE, ESTIMATE_PAGE, LEGAL, ENGAGEMENT } from '../../content/site.mjs';
import { SOLUTIONS } from '../../content/solutions.mjs';
import { ORG, WEBSITE, abs, pageUrl, solutionUrl, workUrl, postUrl, postOg, isoDate } from './text.mjs';

const phoneLd = SITE.phone.replace(' ', '-');
const logo = {
  '@type': 'ImageObject',
  '@id': `${SITE.origin}/#logo`,
  url: abs('/assets/logo/icon-512.png'),
  width: 512,
  height: 512,
  caption: SITE.name,
};
const postal = (o) => ({
  '@type': 'PostalAddress',
  ...(o.street && { streetAddress: o.street }),
  addressLocality: o.locality || o.city,
  addressRegion: o.region,
  ...(o.postalCode && { postalCode: o.postalCode }),
  addressCountry: o.country,
});
const head = SITE.offices.find((o) => o.kind === 'head');
const regional = SITE.offices.filter((o) => o.kind === 'regional');
// the Organization's address is the founder's office, which is also the registered office (Bengaluru)
const address = postal(head);
// the profiles that are the company (social, and the studio's Business Profile once its link is in)
const sameAs = [...SITE.social.map(([, h]) => h), ...(SITE.maps ? [SITE.maps] : [])];
// company identifiers (plan 0.5): only the ones the owner has confirmed are printed
const ids = {
  ...(SITE.legal.legalName && { legalName: SITE.legal.legalName }),
  ...(SITE.legal.gstin && { taxID: SITE.legal.gstin }),
  ...(SITE.legal.foundingDate && { foundingDate: SITE.legal.foundingDate }),
  ...(SITE.legal.cin && { identifier: { '@type': 'PropertyValue', propertyID: 'CIN', value: SITE.legal.cin } }),
};
// the studio as a local business of its own: this is the one the Google Business Profile describes,
// so its name (the plain brand name, as on the profile), address and phone must match it
const departments = regional.map((o) => ({
  '@type': 'ProfessionalService',
  '@id': `${SITE.origin}/#office-${o.city.toLowerCase()}`,
  name: SITE.name,
  description: `${SITE.name}'s ${o.label.toLowerCase()} in ${[o.locality, o.city].filter(Boolean).join(', ')}, ${o.region}.`,
  url: `${SITE.origin}/`,
  image: abs('/assets/logo/icon-512.png'),
  telephone: SITE.phone.replace(' ', '-'),
  email: SITE.email,
  address: postal(o),
  ...(SITE.maps && { hasMap: SITE.maps }),
  parentOrganization: { '@id': `${SITE.origin}/#organization` },
}));
const areaServed = [
  ...SITE.offices.flatMap((o) => [o.city, o.locality].filter(Boolean)).map((name) => ({ '@type': 'City', name })),
  { '@type': 'Country', name: 'India' },
  { '@type': 'Place', name: 'Worldwide' },
];
const faqLd = (url, faqs) => ({
  '@type': 'FAQPage',
  '@id': `${url}#faq`,
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

const organization = {
  '@type': 'Organization',
  '@id': ORG,
  name: SITE.name,
  ...ids,
  alternateName: SITE.alternateNames,
  url: `${SITE.origin}/`,
  logo,
  image: { '@id': `${SITE.origin}/#logo` },
  description: SITE.summary,
  slogan: SITE.slogan,
  email: SITE.email,
  telephone: phoneLd,
  address,
  department: departments,
  areaServed,
  knowsAbout: SITE.knowsAbout,
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: SITE.email,
      telephone: phoneLd,
      areaServed: ['IN', 'Worldwide'],
      availableLanguage: ['English'],
    },
    {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      email: SITE.support,
      availableLanguage: ['English'],
    },
  ],
  sameAs,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Urobins services',
    itemListElement: SERVICES.map((s) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', '@id': `${pageUrl(s)}#service`, name: s.name, url: pageUrl(s) },
    })),
  },
};

// the service pages carry a short reference to the same organization (same @id)
const orgRef = {
  '@type': 'Organization',
  '@id': ORG,
  name: SITE.name,
  alternateName: SITE.alternateNames,
  url: `${SITE.origin}/`,
  logo: abs('/assets/logo/icon-512.png'),
  email: SITE.email,
  telephone: phoneLd,
  address,
  sameAs,
};

const websiteRef = { '@type': 'WebSite', '@id': WEBSITE, url: `${SITE.origin}/`, name: SITE.name, publisher: { '@id': ORG } };

// crumbs: [[name, path], ...] after Home
const breadcrumb = (url, crumbs) => ({
  '@type': 'BreadcrumbList',
  '@id': `${url}#breadcrumb`,
  itemListElement: [['Home', '/'], ...crumbs].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

// the WebPage node shared by About, Contact, Portfolio, the case studies and the blog
const webPage = (type, url, title, description, date, image, extra = {}) => ({
  '@type': type,
  '@id': `${url}#webpage`,
  url,
  name: title,
  description,
  inLanguage: 'en',
  isPartOf: { '@id': WEBSITE },
  breadcrumb: { '@id': `${url}#breadcrumb` },
  primaryImageOfPage: { '@type': 'ImageObject', url: abs(image), width: 1200, height: 630 },
  dateModified: date,
  ...extra,
});

export function aboutLd(date) {
  const url = abs('/about/');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      // the full Organization (as on the home page): /about/ is where search engines and AI answers
      // look for the entity's facts
      organization,
      websiteRef,
      webPage('AboutPage', url, ABOUT.title, ABOUT.description, date, '/assets/og/home.jpg', { about: { '@id': ORG }, mainEntity: { '@id': ORG } }),
      breadcrumb(url, [['About', '/about/']]),
    ],
  };
}

export function contactLd(date) {
  const url = abs('/contact/');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      orgRef,
      websiteRef,
      webPage('ContactPage', url, CONTACT.title, CONTACT.description, date, '/assets/og/home.jpg', { about: { '@id': ORG } }),
      breadcrumb(url, [['Contact', '/contact/']]),
      faqLd(url, CONTACT.faqs),
    ],
  };
}

export function portfolioLd(work, date) {
  const url = abs('/portfolio/');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      orgRef,
      websiteRef,
      webPage('CollectionPage', url, PORTFOLIO.title, PORTFOLIO.description, date, '/assets/og/work-urobins.jpg', {
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: work.map((w, i) => ({ '@type': 'ListItem', position: i + 1, name: w.name, url: workUrl(w) })),
        },
      }),
      breadcrumb(url, [['Portfolio', '/portfolio/']]),
    ],
  };
}

export function workLd(w, date) {
  const url = workUrl(w);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      orgRef,
      websiteRef,
      webPage('WebPage', url, w.title, w.description, date, `/assets/og/work-${w.shot}.jpg`, { about: { '@id': `${url}#work` }, mainEntity: { '@id': `${url}#work` } }),
      {
        '@type': 'CreativeWork',
        '@id': `${url}#work`,
        name: w.name,
        description: w.summary,
        url: w.url,
        genre: w.kind,
        dateCreated: w.year,
        creator: { '@id': ORG },
        image: abs(`/assets/og/work-${w.shot}.jpg`),
        keywords: w.stack.join(', '),
      },
      breadcrumb(url, [['Portfolio', '/portfolio/'], [w.name, `/portfolio/${w.slug}/`]]),
    ],
  };
}

export function blogLd(posts, date) {
  const url = abs('/blog/');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      orgRef,
      websiteRef,
      webPage('CollectionPage', url, BLOG.title, BLOG.description, date, '/assets/og/home.jpg', { mainEntity: { '@id': `${url}#blog` } }),
      {
        '@type': 'Blog',
        '@id': `${url}#blog`,
        name: `${SITE.name} blog`,
        url,
        publisher: { '@id': ORG },
        blogPost: posts.map((p) => ({ '@type': 'BlogPosting', '@id': `${postUrl(p)}#post`, headline: p.data.heading, url: postUrl(p), datePublished: isoDate(p.data.published) })),
      },
      breadcrumb(url, [['Blog', '/blog/']]),
    ],
  };
}

export function postLd(p, date) {
  const url = postUrl(p);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      orgRef,
      websiteRef,
      webPage('WebPage', url, p.data.title, p.data.description, date, postOg(p), { mainEntity: { '@id': `${url}#post` } }),
      {
        '@type': 'BlogPosting',
        '@id': `${url}#post`,
        headline: p.data.heading,
        description: p.data.description,
        url,
        mainEntityOfPage: { '@id': `${url}#webpage` },
        image: abs(postOg(p)),
        datePublished: isoDate(p.data.published),
        dateModified: date,
        // written by the company's team: the Organization is the author (no named individuals)
        author: { '@type': 'Organization', '@id': ORG, name: SITE.name, url: `${SITE.origin}/about/` },
        publisher: { '@id': ORG },
        isPartOf: { '@id': `${abs('/blog/')}#blog` },
        articleSection: p.data.category,
        ...(p.data.takeaways.length && { abstract: p.data.takeaways.join(' ') }),
        inLanguage: 'en',
        wordCount: p.body.split(/\s+/).filter(Boolean).length,
      },
      breadcrumb(url, [['Blog', '/blog/'], [p.data.heading, `/blog/${p.id}/`]]),
      ...(p.data.faqs.length ? [faqLd(url, p.data.faqs.map(({ q, a }) => [q, a]))] : []),
    ],
  };
}

export function homeLd(date) {
  const url = `${SITE.origin}/`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organization,
      {
        '@type': 'WebSite',
        '@id': WEBSITE,
        url,
        name: SITE.name,
        alternateName: SITE.siteAlternateNames,
        description: SITE.tagline,
        publisher: { '@id': ORG },
        inLanguage: 'en',
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: HOME.title,
        description: HOME.description,
        isPartOf: { '@id': WEBSITE },
        about: { '@id': ORG },
        primaryImageOfPage: { '@type': 'ImageObject', url: abs('/assets/og/home.jpg'), width: 1200, height: 630 },
        inLanguage: 'en',
        dateModified: date,
      },
      faqLd(url, HOME.faqs),
    ],
  };
}

export function serviceLd(s, date) {
  const url = pageUrl(s);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      orgRef,
      { '@type': 'WebSite', '@id': WEBSITE, url: `${SITE.origin}/`, name: SITE.name, publisher: { '@id': ORG } },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: s.title,
        description: s.description,
        inLanguage: 'en',
        isPartOf: { '@id': WEBSITE },
        about: { '@id': `${url}#service` },
        mainEntity: { '@id': `${url}#service` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        primaryImageOfPage: { '@type': 'ImageObject', url: abs(`/assets/og/${s.slug}.jpg`), width: 1200, height: 630 },
        dateModified: date,
      },
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: s.name,
        serviceType: s.serviceType,
        description: s.lede,
        url,
        provider: { '@id': ORG },
        areaServed,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${s.name} services`,
          itemListElement: s.offer.items.map(([n, d]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n, description: d } })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE.origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Services', item: abs('/services/') },
          { '@type': 'ListItem', position: 3, name: s.name, item: url },
        ],
      },
      faqLd(url, s.faqs),
    ],
  };
}

// /services/: the hub, an ItemList of every service page, and the engagement models as offers
export function servicesLd(date) {
  const url = abs('/services/');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      orgRef,
      websiteRef,
      webPage('CollectionPage', url, SERVICES_PAGE.title, SERVICES_PAGE.description, date, '/assets/og/services.jpg', {
        about: { '@id': ORG },
        mainEntity: {
          '@type': 'ItemList',
          name: `${SITE.name} services`,
          itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: pageUrl(s) })),
        },
      }),
      {
        '@type': 'OfferCatalog',
        '@id': `${url}#engagement`,
        name: `${SITE.name} engagement models`,
        itemListElement: ENGAGEMENT.models.map((m) => ({ '@type': 'Offer', name: m.name, description: m.text, seller: { '@id': ORG } })),
      },
      breadcrumb(url, [['Services', '/services/']]),
    ],
  };
}

export function solutionsLd(date) {
  const url = abs('/solutions/');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      orgRef,
      websiteRef,
      webPage('CollectionPage', url, SOLUTIONS_PAGE.title, SOLUTIONS_PAGE.description, date, '/assets/og/solutions.jpg', {
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: SOLUTIONS.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: solutionUrl(s) })),
        },
      }),
      breadcrumb(url, [['Solutions', '/solutions/']]),
    ],
  };
}

export function solutionLd(s, date) {
  const url = solutionUrl(s);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      orgRef,
      websiteRef,
      webPage('WebPage', url, s.title, s.description, date, `/assets/og/solution-${s.slug}.jpg`, { about: { '@id': `${url}#service` }, mainEntity: { '@id': `${url}#service` } }),
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: s.name,
        serviceType: s.eyebrow,
        description: s.lede,
        url,
        provider: { '@id': ORG },
        areaServed,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: `${s.name}: core modules`,
          itemListElement: s.modules.map(([n, d]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n, description: d } })),
        },
      },
      breadcrumb(url, [['Solutions', '/solutions/'], [s.name, `/solutions/${s.slug}/`]]),
      faqLd(url, s.faqs),
    ],
  };
}

export function estimateLd(date) {
  const url = abs('/estimate/');
  return {
    '@context': 'https://schema.org',
    '@graph': [
      orgRef,
      websiteRef,
      webPage('WebPage', url, ESTIMATE_PAGE.title, ESTIMATE_PAGE.description, date, '/assets/og/estimate.jpg', { about: { '@id': ORG } }),
      {
        '@type': 'WebApplication',
        '@id': `${url}#app`,
        name: `${SITE.name} project estimator`,
        url,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Any (runs in the browser)',
        isAccessibleForFree: true,
        description: ESTIMATE_PAGE.lede,
        publisher: { '@id': ORG },
      },
      breadcrumb(url, [['Project estimator', '/estimate/']]),
    ],
  };
}

export function legalLd(kind, date) {
  const L = LEGAL[kind];
  const path = kind === 'privacy' ? '/privacy-policy/' : '/terms/';
  const url = abs(path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      orgRef,
      websiteRef,
      webPage('WebPage', url, L.title, L.description, date, '/assets/og/home.jpg', { about: { '@id': ORG } }),
      breadcrumb(url, [[kind === 'privacy' ? 'Privacy policy' : 'Terms of use', path]]),
    ],
  };
}

// ---------- the pages added in the Dec 2026 overhaul ----------
// a plain page node with its breadcrumb, plus any extra nodes (an offer catalogue, an FAQ, an app)
// lang: the page's language (hi-Latn, bn, pa for the localized pages); crumbs: [[name, path], ...] after
// Home, when the page sits deeper than one level (a city under its state)
export function pageLd({ path, title, description, crumb, crumbs, date, og = '/assets/og/home.jpg', type = 'WebPage', extra = [], lang = 'en' }) {
  const url = abs(path);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      orgRef,
      websiteRef,
      webPage(type, url, title, description, date, og, { about: { '@id': ORG }, inLanguage: lang }),
      ...extra.map((x) => (typeof x === 'function' ? x(url) : x)),
      breadcrumb(url, crumbs || [[crumb, path]]),
    ],
  };
}
// the FAQ node for a page (questions as [q, a])
export const faqNode = (faqs) => (url) => faqLd(url, faqs);
// an offer for a priced package: INR, before GST (valueAddedTaxIncluded false)
export const offerNode = (name, price, url, unitText) => {
  const spec = Array.isArray(price)
    ? { '@type': 'PriceSpecification', minPrice: price[0], maxPrice: price[1], priceCurrency: 'INR', valueAddedTaxIncluded: false }
    : { '@type': 'PriceSpecification', price, priceCurrency: 'INR', valueAddedTaxIncluded: false };
  return { '@type': 'Offer', name, url, priceSpecification: unitText ? { ...spec, unitText } : spec, seller: { '@id': ORG } };
};
// the studio as the local business its Google Business Profile describes (same @id as the Organization's
// department, so the two are one entity)
export const studioRef = { '@id': `${SITE.origin}/#office-${regional[0].city.toLowerCase()}` };
