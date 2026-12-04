// What the suggestion pill (src/scripts/lang-suggest.js) may offer, and to whom. "Suggest, don't
// force": English stays the default, nothing redirects, and the pill shows at most until the visitor
// picks a language or dismisses it (both remembered in localStorage).
//
// Plain JavaScript: astro.config.mjs serves suggestData() to the browser as `virtual:lang-suggest`,
// a few hundred bytes, so the client never bundles content/locations.mjs.
import { LOCALES } from './locales.mjs';
import { locationBySlug, locationPath, inName } from '../../content/locations.mjs';

// The offers, written in the language they offer. {region} is the visitor's state, when known. The
// Hinglish, Bengali and Punjabi lines are the owner's own wording. TODO(native-review): the others are
// drafts, to be checked with each language's dictionary
export const OFFERS = {
  hinglish: { text: 'UP/Haryana se hain? Hinglish mein dekhein →', region: '{region} se hain? Hinglish mein dekhein →' },
  hi: { text: 'हिन्दी में देखें →' },
  bn: { text: 'বাংলায় দেখতে চান? Switch to Bengali →' },
  mr: { text: 'मराठीत पाहा →' },
  te: { text: 'తెలుగులో చూడండి →' },
  ta: { text: 'தமிழில் பார்க்க →' },
  gu: { text: 'ગુજરાતીમાં જુઓ →' },
  kn: { text: 'ಕನ್ನಡದಲ್ಲಿ ನೋಡಿ →' },
  pa: { text: 'ਪੰਜਾਬੀ ਵਿੱਚ ਦੇਖੋ →' },
  // offered to visitors whose browser is set to that language, wherever they are
  es: { text: '¿Prefiere español? Ver en español →' },
  fr: { text: 'Vous préférez le français ? Voir en français →' },
  de: { text: 'Lieber auf Deutsch? Auf Deutsch ansehen →' },
  pt: { text: 'Prefere português? Ver em português →' },
};
// abroad the page stays in English (English is English in the US, UK and India): the pill offers the
// visitor's own country page instead. {in}: "in the UAE"
export const PLACE_OFFER = 'Based {in}? See how we work with you →';
export const DISMISS = 'Dismiss';

// Indian states, as IP lookups name them -> [language to offer, how to name the state in the offer]
export const REGIONS = {
  'Uttar Pradesh': ['hinglish', 'UP'],
  Haryana: ['hinglish', 'Haryana'],
  Rajasthan: ['hinglish', 'Rajasthan'],
  'Madhya Pradesh': ['hinglish', 'MP'],
  Delhi: ['hinglish', 'Delhi'],
  'National Capital Territory of Delhi': ['hinglish', 'Delhi'],
  Bihar: ['hinglish', 'Bihar'],
  Uttarakhand: ['hinglish', 'Uttarakhand'],
  Jharkhand: ['hinglish', 'Jharkhand'],
  Chhattisgarh: ['hinglish', 'Chhattisgarh'],
  'Himachal Pradesh': ['hinglish', 'Himachal'],
  Punjab: ['pa', 'Punjab'],
  Chandigarh: ['pa', 'Chandigarh'],
  'West Bengal': ['bn', 'West Bengal'],
  Tripura: ['bn', 'Tripura'],
  Maharashtra: ['mr', 'Maharashtra'],
  Gujarat: ['gu', 'Gujarat'],
  'Tamil Nadu': ['ta', 'Tamil Nadu'],
  Puducherry: ['ta', 'Puducherry'],
  Pondicherry: ['ta', 'Puducherry'],
  Telangana: ['te', 'Telangana'],
  'Andhra Pradesh': ['te', 'Andhra Pradesh'],
  Karnataka: ['kn', 'Karnataka'],
};

// device time zones abroad -> the location page to offer (content/locations.mjs)
const ZONES = {
  uae: ['Asia/Dubai'],
  'saudi-arabia': ['Asia/Riyadh'],
  uk: ['Europe/London'],
  germany: ['Europe/Berlin', 'Europe/Busingen'],
  netherlands: ['Europe/Amsterdam'],
  ireland: ['Europe/Dublin'],
  singapore: ['Asia/Singapore'],
  usa: ['America/New_York', 'America/Detroit', 'America/Chicago', 'America/Denver', 'America/Phoenix', 'America/Los_Angeles', 'America/Anchorage', 'Pacific/Honolulu', 'America/Indiana/Indianapolis', 'America/Kentucky/Louisville', 'America/Boise'],
  canada: ['America/Toronto', 'America/Vancouver', 'America/Edmonton', 'America/Winnipeg', 'America/Halifax', 'America/Regina', 'America/St_Johns', 'America/Montreal'],
  australia: ['Australia/Sydney', 'Australia/Melbourne', 'Australia/Brisbane', 'Australia/Perth', 'Australia/Adelaide', 'Australia/Hobart', 'Australia/Darwin', 'Australia/Canberra'],
};

// the one IP lookup, only for devices on India's time zone whose browser names no Indian language
// (free, no key, CORS, no cookies). Set PUBLIC_GEO_URL='' in .env to switch it off
export const GEO_URL = 'https://get.geojs.io/v1/ip/geo.json';

export function suggestData(geoUrl = GEO_URL) {
  const zones = {};
  for (const [slug, tzs] of Object.entries(ZONES)) {
    const l = locationBySlug(slug);
    if (!l) throw new Error(`src/i18n/suggest.mjs: no location "${slug}" in content/locations.mjs`);
    for (const tz of tzs) zones[tz] = { slug, href: locationPath(l), in: inName(l) };
  }
  const locales = Object.fromEntries(Object.entries(LOCALES).map(([code, l]) => [code, { home: l.prefix ? `/${l.prefix}/` : '/', lang: l.htmlLang, dir: l.dir }]));
  const missing = Object.keys(LOCALES).filter((c) => c !== 'en' && !OFFERS[c]);
  if (missing.length) throw new Error(`src/i18n/suggest.mjs: no offer for ${missing.join(', ')}`);
  const data = { offers: OFFERS, place: PLACE_OFFER, dismiss: DISMISS, regions: REGIONS, zones, locales, geoUrl };
  return `export default ${JSON.stringify(data)};`;
}
