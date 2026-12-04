// The i18n helpers every page and component uses: the strings for a locale, where a page lives in
// another language, its hreflang cluster and the language switcher's links. Which pages exist in which
// language is decided here and nowhere else:
// - the core pages (CORE_PAGES) exist in every language;
// - a location page (content/locations.mjs) exists in English and in every language the entry has
//   copy for (its `hinglish`, `hi`, `ta` … fields);
// - everything else is English only. Switching language there leads to that language's home page.
import { LOCALES, LOCALE_CODES, OTHER_LOCALES, DEFAULT_LOCALE, prefixed, splitPath, isIndexable } from './locales.mjs';
import { LOCATIONS, locationPath } from '../../content/locations.mjs';
import type { Dict, LocalizedDict } from './types';

// a locale code from src/i18n/locales.mjs ('en', 'hinglish', 'hi', 'ta' …)
export type Locale = string;
export { LOCALES, LOCALE_CODES, OTHER_LOCALES, DEFAULT_LOCALE, prefixed, splitPath, isIndexable };

// every language file in ./dict, by its file name: dict/ta.ts is Tamil. A language in locales.mjs
// without its file fails the build below
const DICTS: Record<string, Dict> = Object.fromEntries(
  Object.entries(import.meta.glob('./dict/*.ts', { eager: true, import: 'default' })).map(([f, d]) => [f.slice(7, -3), d as Dict]),
);
const en = DICTS.en;
const hinglish = DICTS.hinglish as LocalizedDict;

export const t = (locale: Locale): Dict => DICTS[locale];
export const pagesOf = (locale: Locale) => (DICTS[locale] as LocalizedDict).pages;

// the pages translated into every language: English path -> its own page in src/pages/<locale>/
export const CORE_PAGES = ['/', '/pricing/', '/contact/'];

const locationAt = (enPath: string) => LOCATIONS.find((l: any) => locationPath(l) === enPath);

/** does this English page exist in `locale`? */
export function hasVariant(locale: Locale, enPath: string): boolean {
  if (locale === 'en') return true;
  if (CORE_PAGES.includes(enPath)) return true;
  const l: any = locationAt(enPath);
  return Boolean(l && l[locale]);
}

/** the locales an English page exists in, English first */
export const variantsOf = (enPath: string): Locale[] => (LOCALE_CODES as Locale[]).filter((c) => hasVariant(c, enPath));

/**
 * A link from a page in `locale` to an English path: the same page in that language when it exists,
 * otherwise the English page. Keeps any #fragment. ('/pricing/' -> '/hinglish/pricing/', '/blog/' -> '/blog/')
 */
export function localHref(locale: Locale, href: string): string {
  if (locale === 'en' || !href.startsWith('/')) return href;
  const [path, hash = ''] = href.split('#');
  return (hasVariant(locale, path) ? prefixed(locale, path) : path) + (hash ? `#${hash}` : '');
}

/**
 * hreflang alternates for a page: one per reviewed language it exists in, plus x-default (English).
 * Empty when the page has no reviewed alternate (a lone self-reference adds nothing).
 */
export function alternates(enPath: string): { hreflang: string; href: string }[] {
  const langs = variantsOf(enPath).filter((c) => isIndexable(c));
  if (langs.length < 2) return [];
  return [
    ...langs.map((c) => ({ hreflang: LOCALES[c].hreflang, href: prefixed(c, enPath) })),
    { hreflang: 'x-default', href: enPath },
  ];
}

export interface SwitchLink { code: Locale; label: string; name: string; lang: string; href: string; current: boolean; exact: boolean }

/** the switcher's four links from this page: the same page where it exists, else that language's home */
export function switcherLinks(locale: Locale, enPath: string): SwitchLink[] {
  return (LOCALE_CODES as Locale[]).map((code) => {
    const exact = hasVariant(code, enPath);
    return {
      code,
      label: LOCALES[code].label,
      name: LOCALES[code].name,
      lang: LOCALES[code].htmlLang,
      href: prefixed(code, exact ? enPath : '/'),
      current: code === locale,
      exact,
    };
  });
}

// ---------- "our hours in your time" for the international location pages ----------
// The team's day is 10am to 7pm IST (SITE.reply.hours). Worked out at build time with Intl, in January
// and July, so daylight saving is shown both ways where the place has it.
// English reads "8:30am"; the other languages their own 24-hour clock ("05:30")
const clock = (d: Date, timeZone: string, lang = 'en') => (lang === 'en'
  ? new Intl.DateTimeFormat('en-US', { timeZone, hour: 'numeric', minute: '2-digit', hour12: true }).format(d).replace(':00', '').replace(/\s?([AP])M/, (_, x) => `${x.toLowerCase()}m`)
  : new Intl.DateTimeFormat(lang, { timeZone, hour: '2-digit', minute: '2-digit', hour12: false }).format(d));
// "in summer" / "in winter", for the languages that have international location pages
const SEASONS: Record<string, [string, string]> = {
  en: ['in summer', 'in winter'], de: ['im Sommer', 'im Winter'], fr: ['en été', 'en hiver'], es: ['en verano', 'en invierno'], pt: ['no verão', 'no inverno'],
};
const offsetMin = (d: Date, timeZone: string) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }).formatToParts(d).map((x) => [x.type, x.value]));
  return (Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute) - d.getTime()) / 60000;
};
export function teamHoursIn(timeZone: string, locale = 'en'): { ist: string; local: string } {
  const lang = locale === 'en' ? 'en' : LOCALES[locale]?.htmlLang || 'en';
  const [inSummer, inWinter] = SEASONS[locale] || SEASONS.en;
  // 10:00 and 19:00 IST are 04:30 and 13:30 UTC
  const span = (month: string, tz = timeZone) => {
    const a = new Date(`2026-${month}-15T04:30:00Z`), b = new Date(`2026-${month}-15T13:30:00Z`);
    return { text: `${clock(a, tz, lang)}–${clock(b, tz, lang)}`, offset: offsetMin(a, tz) };
  };
  const ist = span('01', 'Asia/Kolkata').text;
  const jan = span('01'), jul = span('07');
  if (jan.text === jul.text) return { ist, local: jan.text };
  // daylight saving moves the clock forward: the larger offset is summer, in either hemisphere
  const [summer, winter] = jan.offset > jul.offset ? [jan, jul] : [jul, jan];
  return { ist, local: `${summer.text} ${inSummer} (${winter.text} ${inWinter})` };
}

// ---------- every language has every string ----------
// Runs once when the build loads this module: a key missing from any language file fails the build.
function shape(ref: any, other: any, path: string, missing: string[]) {
  if (ref === null || typeof ref !== 'object' || Array.isArray(ref)) {
    if (typeof ref !== typeof other || Array.isArray(ref) !== Array.isArray(other)) missing.push(`${path} (expected ${Array.isArray(ref) ? 'array' : typeof ref})`);
    return;
  }
  if (!other || typeof other !== 'object') { missing.push(path); return; }
  for (const k of Object.keys(ref)) {
    if (!(k in other)) missing.push(`${path}.${k}`);
    else shape(ref[k], other[k], `${path}.${k}`, missing);
  }
}
{
  const missing: string[] = [];
  for (const code of OTHER_LOCALES) {
    if (!DICTS[code]) { missing.push(`src/i18n/dict/${code}.ts does not exist`); continue; }
    shape(en.ui, DICTS[code].ui, `${code}.ui`, missing);
    shape(en.location, DICTS[code].location, `${code}.location`, missing);
    if (code !== 'hinglish') shape(hinglish.pages, (DICTS[code] as LocalizedDict).pages, `${code}.pages`, missing);
  }
  for (const l of LOCATIONS as any[]) {
    if (l.accent !== 'en' && !l[l.accent]) missing.push(`content/locations.mjs ${l.slug}: accent ${l.accent} has no copy`);
    for (const code of OTHER_LOCALES) {
      const loc = l[code];
      if (loc && loc.industries?.length !== l.industries.length) missing.push(`content/locations.mjs ${l.slug}.${code}.industries: ${loc.industries?.length} of ${l.industries.length}`);
    }
  }
  if (missing.length) throw new Error(`i18n: missing strings\n  ${missing.join('\n  ')}`);
}

/** the location pages built in `locale`: [{ params, props }] for getStaticPaths ('/hinglish/agra/') */
export function localizedLocationPaths(locale: Locale) {
  return (LOCATIONS as any[])
    .filter((l) => l[locale])
    .map((l) => ({ params: { location: locationPath(l).slice(1, -1) }, props: { l } }));
}
