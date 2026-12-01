// Analytics, kept off the critical path. GA4 (PUBLIC_GA_ID) and the Meta Pixel (PUBLIC_META_PIXEL_ID)
// are set in .env and only run on urobins.com itself (never on localhost, previews or Firebase's own
// domains). The tag scripts load after the visitor first interacts or the browser goes idle, so they
// never compete with the first paint; anything tracked before then waits in the queue.
//
// Events, by delegation: any link or button with data-track="<event>" (and an optional
// data-track-label), plus every WhatsApp link (whatsapp_click) and Cal.com link (discovery_call_click)
// even without the attribute. Scripts call track() for estimate_completed and contact_form_submit.
const GA = import.meta.env.PUBLIC_GA_ID || '';
const PIXEL = import.meta.env.PUBLIC_META_PIXEL_ID || '';
const LIVE = /^(www\.)?urobins\.com$/.test(location.hostname);
const ON = LIVE && Boolean(GA || PIXEL);

// the Pixel's standard events for the ones it understands
const PIXEL_STANDARD = { contact_form_submit: 'Lead', estimate_unlocked: 'Lead', discovery_call_click: 'Schedule', whatsapp_click: 'Contact' };

export function track(name, params = {}) {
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
  if (PIXEL) load('https://connect.facebook.net/en_US/fbevents.js');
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
    track(name, { label: el.dataset.trackLabel || el.textContent.replace(/\s+/g, ' ').trim().slice(0, 80) });
  }, { capture: true });

  if (!ON) return;
  // queues first, so events tracked before the scripts arrive are sent once they do
  if (GA) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA, { anonymize_ip: true });
  }
  if (PIXEL && !window.fbq) {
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
