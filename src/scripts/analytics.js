// Analytics, kept off the critical path. GA4 (PUBLIC_GA_ID) and the Meta Pixel (PUBLIC_META_PIXEL_ID)
// are set in .env and only run on urobins.com itself (never on localhost, previews or Firebase's own
// domains). The tag scripts load after the visitor first interacts or the browser goes idle, so they
// never compete with the first paint; anything tracked before then waits in the queue.
//
// Consent (plan 2.7). Google Consent Mode v2 is set before any tag loads: ads storage is denied for
// everyone (the site runs no ad tags), and analytics storage is denied by default in the EU, EEA and UK
// (Google applies a region default by the visitor's IP). Visitors whose device is on a European time
// zone see a banner with "Accept analytics" and "Reject" given equal weight; the choice is kept in
// localStorage (urobins_consent) and can be changed from "Cookie settings" in every footer. The Meta
// Pixel, if an ID is ever set, loads only after an explicit Accept, from any country.
//
// Events, by delegation: any link or button with data-track="<event>" (and an optional
// data-track-label), plus every WhatsApp link (whatsapp_click) and Cal.com link (discovery_call_click)
// even without the attribute. Scripts call track() for estimate_completed and contact_form_submit.
//
// Urobins Desk Site Intelligence (<UrobinsAnalytics> in PageShell) sees the same events first-party:
// it records data-track clicks, outbound links and forms by itself, and track() passes on the events
// scripts raise. It counts visitors cookieless until the consent choice is known: outside the banner
// regions that is "granted" from the start (as for GA), inside them the visitor's own choice.
import { setConsent as consentUrobins, track as trackUrobins } from '@urobins/analytics';

const GA = import.meta.env.PUBLIC_GA_ID || '';
const PIXEL = import.meta.env.PUBLIC_META_PIXEL_ID || '';
const LIVE = /^(www\.)?urobins\.com$/.test(location.hostname);
const ON = LIVE && Boolean(GA || PIXEL);
const CONSENT_KEY = 'urobins_consent';
// EU and EEA member states plus the UK and Switzerland (Consent Mode region codes)
const OPT_IN_REGIONS = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH'];
const stored = () => { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } };
const tz = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return ''; } })();
// the banner's audience: devices on a European time zone (Google's own region defaults cover the rest)
const NEEDS_OPT_IN = /^Europe\//.test(tz) || /^Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe)$/.test(tz);

// the Pixel's standard events for the ones it understands
const PIXEL_STANDARD = { contact_form_submit: 'Lead', estimate_unlocked: 'Lead', discovery_call_click: 'Schedule', whatsapp_click: 'Contact' };

export function track(name, params = {}) {
  trackUrobins(name, params);
  send(name, params);
}

// GA4 and the Pixel only (clicks: Urobins Desk analytics records those itself)
function send(name, params = {}) {
  if (!ON) return;
  const data = { page_path: location.pathname, ...params };
  if (GA && window.gtag) window.gtag('event', name, data);
  if (PIXEL && window.fbq) {
    if (PIXEL_STANDARD[name]) window.fbq('track', PIXEL_STANDARD[name], data);
    window.fbq('trackCustom', name, data);
  }
}

const load = (src) => {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
};

let started = false;
function loadTags() {
  if (started) return;
  started = true;
  if (GA) load(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA)}`);
  if (PIXEL && stored() === 'granted') load('https://connect.facebook.net/en_US/fbevents.js');
}

// the consent banner, built only when it is needed (so the HTML stays lean for everyone else)
function setConsent(value) {
  try { localStorage.setItem(CONSENT_KEY, value); } catch (e) { /* storage blocked: asked again next visit */ }
  consentUrobins(value === 'granted');
  if (window.gtag) window.gtag('consent', 'update', { analytics_storage: value });
}
function showBanner(focus) {
  if (document.getElementById('consent')) return;
  const box = document.createElement('div');
  box.id = 'consent';
  box.className = 'consent';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-labelledby', 'consent-title');
  box.innerHTML = '<p class="consent__title" id="consent-title">Analytics cookies</p>'
    + '<p class="consent__text">We would like to use Google Analytics to count visits and see which pages help. No advertising cookies. Your choice applies until you change it in Cookie settings. <a href="/privacy-policy/">Privacy policy</a></p>'
    + '<div class="consent__btns"><button type="button" class="pill pill--glass" data-consent="denied">Reject</button><button type="button" class="pill pill--glass" data-consent="granted">Accept analytics</button></div>';
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-consent]');
    if (!b) return;
    setConsent(b.dataset.consent);
    box.remove();
  });
  document.body.appendChild(box);
  if (focus) box.querySelector('button').focus();
}

export function initAnalytics() {
  document.addEventListener('click', (e) => {
    const el = e.target instanceof Element && e.target.closest('a, button');
    if (!el) return;
    const href = el.getAttribute('href') || '';
    const name = el.dataset.track
      || (/^https:\/\/wa\.me\//.test(href) ? 'whatsapp_click' : '')
      || (/^https:\/\/cal\.com\//.test(href) ? 'discovery_call_click' : '');
    if (!name) return;
    send(name, { label: el.dataset.trackLabel || el.textContent.replace(/\s+/g, ' ').trim().slice(0, 80) });
  }, { capture: true });

  // "Cookie settings" links (every footer) reopen the choice, wherever the visitor is
  document.addEventListener('click', (e) => {
    const b = e.target instanceof Element && e.target.closest('[data-consent-open]');
    if (!b) return;
    e.preventDefault();
    showBanner(true);
  });

  const choice = stored();
  if (choice === 'granted' || (!choice && !NEEDS_OPT_IN)) consentUrobins(true);
  else if (choice === 'denied') consentUrobins(false);

  if (!ON) return;
  // queues first, so events tracked before the scripts arrive are sent once they do
  if (GA) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', region: OPT_IN_REGIONS });
    if (choice === 'granted' || choice === 'denied') window.gtag('consent', 'update', { analytics_storage: choice });
    else if (NEEDS_OPT_IN) window.gtag('consent', 'update', { analytics_storage: 'denied' });
    window.gtag('js', new Date());
    window.gtag('config', GA, { anonymize_ip: true });
  }
  if (NEEDS_OPT_IN && !choice) showBanner(false);
  if (PIXEL && choice === 'granted' && !window.fbq) {
    const fbq = function fbq() { fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments); };
    fbq.push = fbq; fbq.loaded = true; fbq.version = '2.0'; fbq.queue = [];
    window.fbq = window._fbq = fbq;
    fbq('init', PIXEL);
    fbq('track', 'PageView');
  }
  const go = () => {
    ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((t) => window.removeEventListener(t, go, opts));
    loadTags();
  };
  const opts = { passive: true, once: true };
  ['pointerdown', 'keydown', 'scroll', 'touchstart'].forEach((t) => window.addEventListener(t, go, opts));
  // a visitor who only reads still counts: load once the page has been idle a few seconds
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1));
  const later = () => setTimeout(() => idle(go, { timeout: 2000 }), 3500);
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later, { once: true });
}
