// The site's languages: one registry, read by astro.config.mjs (Astro's i18n routing), the pages'
// <html lang dir>, hreflang and og:locale (BaseHead), the switcher, the sitemap and the suggestion pill.
// Plain JavaScript, so astro.config.mjs can import it.
//
// English is the default and lives at the root (/, prefixDefaultLocale: false). Every other language
// lives under its own folder (/hinglish/, /hi/, /es/ …): Hinglish and the Indian languages of the markets
// we sell into, plus the main global business languages. Chosen on customer share (owner, 4 Dec 2026:
// nothing under ~1% of customers), copy confidence and layout safety: no right-to-left or rare-script
// languages, whose layouts are not audited. Nothing ever redirects between them: a visitor is only *offered* another
// language (the suggestion pill) and can always switch back (the switcher).
//
// `review`: 'done' when a fluent person has read the copy. A language still 'pending' builds and works
// (anyone can switch to it), but its pages are noindex, left out of sitemap.xml and out of every
// hreflang cluster, so unreviewed copy is never offered to search engines. Flip it to 'done' after
// native review (TODO(native-review) marks every draft) and the next build indexes it everywhere.
//
// `script` picks the font stack (style.css, html[data-script]); `dir` stays 'ltr' (every language here
// is left to right). `market`: 'IN' pages are priced in rupees plus GST, 'global' ones in dollars.

const L = (code, htmlLang, label, name, script, extra = {}) => ({
  code, prefix: code, htmlLang, hreflang: htmlLang, ogLocale: `${code}_IN`, label, name, script, dir: 'ltr', market: 'IN', review: 'pending', ...extra,
});

export const DEFAULT_LOCALE = 'en';

export const LOCALES = {
  en: { code: 'en', prefix: '', htmlLang: 'en', hreflang: 'en', ogLocale: 'en_IN', label: 'EN', name: 'English', script: 'Latn', dir: 'ltr', market: 'IN', review: 'done' },
  // Hindi in the Latin script, as people type it on WhatsApp
  hinglish: { code: 'hinglish', prefix: 'hinglish', htmlLang: 'hi-Latn', hreflang: 'hi-Latn', ogLocale: 'hi_IN', label: 'Hinglish', name: 'Hinglish', script: 'Latn', dir: 'ltr', market: 'IN', review: 'done' },
  // TODO(native-review): every language below is a draft until a native copywriter signs it off.
  // India: the languages of the metros and business hubs we sell into (Delhi NCR, Mumbai, Pune, Kolkata,
  // Hyderabad, Chennai, Ahmedabad, Surat, Bengaluru, Ludhiana); priced in rupees plus GST
  hi: L('hi', 'hi', 'हिन्दी', 'Hindi', 'Deva'),
  bn: L('bn', 'bn', 'বাংলা', 'Bengali', 'Beng'),
  mr: L('mr', 'mr', 'मराठी', 'Marathi', 'Deva'),
  te: L('te', 'te', 'తెలుగు', 'Telugu', 'Telu'),
  ta: L('ta', 'ta', 'தமிழ்', 'Tamil', 'Taml'),
  gu: L('gu', 'gu', 'ગુજરાતી', 'Gujarati', 'Gujr'),
  kn: L('kn', 'kn', 'ಕನ್ನಡ', 'Kannada', 'Knda'),
  pa: L('pa', 'pa', 'ਪੰਜਾਬੀ', 'Punjabi', 'Guru'),
  // Global: the most widely used business languages after English, for clients abroad. `market:
  // 'global'` prices them in approximate US dollars before taxes (no Indian GST)
  es: L('es', 'es', 'Español', 'Spanish', 'Latn', { ogLocale: 'es_ES', market: 'global' }),
  fr: L('fr', 'fr', 'Français', 'French', 'Latn', { ogLocale: 'fr_FR', market: 'global' }),
  de: L('de', 'de', 'Deutsch', 'German', 'Latn', { ogLocale: 'de_DE', market: 'global' }),
  pt: L('pt', 'pt-BR', 'Português', 'Portuguese', 'Latn', { ogLocale: 'pt_BR', market: 'global' }),
};

// switcher order: English, Hinglish, the Indian languages, then the global ones
export const LOCALE_CODES = Object.keys(LOCALES);
export const OTHER_LOCALES = LOCALE_CODES.filter((c) => c !== DEFAULT_LOCALE);

export const isIndexable = (code) => LOCALES[code]?.review === 'done';

// Astro's i18n config: every folder name is its locale code; Hinglish's folder is `hinglish`, its
// language tag hi-Latn
export const astroI18n = {
  defaultLocale: DEFAULT_LOCALE,
  locales: LOCALE_CODES.map((c) => (c === 'hinglish' ? { path: 'hinglish', codes: ['hi-Latn'] } : c)),
  routing: { prefixDefaultLocale: false },
};

// '/pricing/' -> '/ta/pricing/' (English stays at the root)
export const prefixed = (code, path) => (LOCALES[code].prefix ? `/${LOCALES[code].prefix}${path}` : path);

// which locale a path belongs to, and its English path: '/bn/kolkata/' -> ['bn', '/kolkata/']
const PREFIX = new RegExp(`^/(${OTHER_LOCALES.join('|')})(/.*)$`);
export function splitPath(path) {
  const m = PREFIX.exec(path);
  return m ? [m[1], m[2]] : ['en', path];
}
