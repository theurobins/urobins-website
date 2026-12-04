// The language / location suggestion pill ("suggest, don't force"). Loaded by page.js once the page
// is idle, so it never touches the first paint, and drawn position: fixed over the page, so it never
// shifts the layout. English pages only; it never redirects anyone.
//
// 1. A visitor who has picked a language (urobins_lang) or dismissed the pill (urobins_suggest) is
//    never asked again.
// 2. The browser's languages: any language the site has (Tamil offers தமிழ், German Deutsch …).
// 3. A device on a time zone abroad (Dubai, London, Berlin, Singapore, New York…) is offered its
//    country's page, in English.
// 4. A device on India's time zone, with no language hint, makes one IP lookup for its state
//    (PUBLIC_GEO_URL, GeoJS by default; skipped if the visitor rejected analytics). UP, Haryana,
//    Rajasthan, MP and the rest of the Hindi belt are offered Hinglish; Maharashtra, Gujarat, Tamil Nadu,
//    Telangana, Andhra, Karnataka, Punjab and West Bengal their own language (suggest.mjs REGIONS). Anything else, or any failure, shows nothing.
// The language link goes to the same page in that language where it exists (the switcher's own link),
// otherwise to that language's home page.
//
// Testing: ?suggest=hinglish | bn | pa | <location slug, e.g. uae> shows that offer even if remembered;
// ?suggest=reset forgets the choice and the dismissal.
import DATA from 'virtual:lang-suggest';
import { track } from './analytics.js';

const LANG_KEY = 'urobins_lang';
const DISMISS_KEY = 'urobins_suggest';
const GEO_KEY = 'urobins_geo';
const GEO_URL = import.meta.env.PUBLIC_GEO_URL ?? DATA.geoUrl;

const get = (k, s = window.localStorage) => { try { return s.getItem(k); } catch (e) { return null; } };
const set = (k, v, s = window.localStorage) => { try { s.setItem(k, v); } catch (e) { /* storage blocked: asked again next visit */ } };
const del = (k) => { try { localStorage.removeItem(k); } catch (e) { /* nothing to forget */ } };
const tz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return ''; } })();

// the switcher's link for a language from this page (the same page, or that language's home)
const langHref = (code) => document.querySelector(`[data-lang-link="${code}"]`)?.getAttribute('href') || DATA.locales[code].home;

async function regionFromIp() {
  const cached = get(GEO_KEY, sessionStorage);
  if (cached) return JSON.parse(cached);
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 2500);
  try {
    const res = await fetch(GEO_URL, { signal: ctl.signal, credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store' });
    const j = await res.json();
    const out = { country: j.country_code || '', region: j.region || '' };
    set(GEO_KEY, JSON.stringify(out), sessionStorage);
    return out;
  } finally {
    clearTimeout(timer);
  }
}

async function detect() {
  for (const l of navigator.languages || [navigator.language]) {
    const code = String(l || '').toLowerCase().split('-')[0];
    if (code !== 'en' && DATA.offers[code]) return { lang: code };
  }
  if (DATA.zones[tz]) return { place: DATA.zones[tz] };
  if (!/^Asia\/(Kolkata|Calcutta)$/.test(tz) || !GEO_URL || get('urobins_consent') === 'denied') return null;
  try {
    const g = await regionFromIp();
    const r = g.country === 'IN' && DATA.regions[g.region];
    return r ? { lang: r[0], region: r[1] } : null;
  } catch (e) {
    return null;
  }
}

function forced(v) {
  if (DATA.locales[v] && v !== 'en') return { lang: v };
  const place = Object.values(DATA.zones).find((z) => z.slug === v);
  return place ? { place } : null;
}

function offer(s) {
  if (s.lang) {
    const o = DATA.offers[s.lang];
    return { href: langHref(s.lang), text: s.region && o.region ? o.region.replace('{region}', s.region) : o.text, lang: DATA.locales[s.lang].lang, dir: DATA.locales[s.lang].dir, code: s.lang };
  }
  return { href: s.place.href, text: DATA.place.replace('{in}', s.place.in), lang: 'en', code: '', place: s.place.slug };
}

function show(o) {
  const box = document.createElement('aside');
  box.className = 'suggest';
  box.setAttribute('aria-label', o.code ? 'Language suggestion' : 'Location suggestion');
  const go = document.createElement('a');
  go.className = 'suggest__go';
  go.href = o.href;
  go.lang = o.lang;
  if (o.dir === 'rtl') go.dir = 'rtl';
  go.textContent = o.text;
  if (o.code) {
    go.hreflang = o.lang;
    go.dataset.langLink = o.code;
  }
  const x = document.createElement('button');
  x.type = 'button';
  x.className = 'suggest__x';
  x.setAttribute('aria-label', DATA.dismiss);
  x.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>';
  box.append(go, x);

  const label = o.code || `place_${o.place}`;
  const close = () => {
    box.classList.remove('is-in');
    setTimeout(() => box.remove(), 400);
  };
  go.addEventListener('click', () => {
    // a language pick is remembered by page.js (data-lang-link); a place offer only needs to stop
    if (!o.code) set(DISMISS_KEY, 'dismissed');
    track('lang_suggest_accept', { label });
  });
  x.addEventListener('click', () => {
    set(DISMISS_KEY, 'dismissed');
    track('lang_suggest_dismiss', { label });
    close();
  });
  box.addEventListener('keydown', (e) => { if (e.key === 'Escape') x.click(); });

  document.body.appendChild(box);
  requestAnimationFrame(() => requestAnimationFrame(() => box.classList.add('is-in')));
  track('lang_suggest_shown', { label });
}

// the analytics consent banner (EU devices) sits in the same corner: wait until it has been answered
const whenClear = () => new Promise((resolve) => {
  if (!document.getElementById('consent')) return resolve();
  const mo = new MutationObserver(() => {
    if (document.getElementById('consent')) return;
    mo.disconnect();
    resolve();
  });
  mo.observe(document.body, { childList: true });
});

export async function initSuggest() {
  const q = new URLSearchParams(location.search).get('suggest');
  if (q === 'reset') { del(LANG_KEY); del(DISMISS_KEY); }
  const test = q && q !== 'reset' ? forced(q) : null;
  if (!test) {
    if (get(LANG_KEY) || get(DISMISS_KEY)) return;
    // a visitor already reading another language chose it
    if ((document.documentElement.dataset.locale || 'en') !== 'en') return;
  }
  const s = test || (await detect());
  if (!s) return;
  const o = offer(s);
  // never offer the page they are on, nor another place to someone already on a location page
  if (o.href === location.pathname) return;
  if (!test && o.place && document.body.classList.contains('page--location')) return;
  await whenClear();
  if (!test && (get(LANG_KEY) || get(DISMISS_KEY))) return;
  show(o);
}
