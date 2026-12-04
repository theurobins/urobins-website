// Every page, the home page included, and the 404 (loaded by PageShell.astro): the nav and its services
// panel, the floating call button, entrance reveals, the footer marquee, the contact form, analytics and
// the WebMCP tools. No GSAP or Lenis here; pages scroll natively and stay light (the home page adds
// its own lazily loaded extras in home.js).
import { PHONE, isPhone } from './breakpoints.js';
import { registerAgentTools } from './agent-tools.js';
import { initAnalytics } from './analytics.js';
import { initInquiry } from './inquiry.js';

const root = document.documentElement;
root.classList.add('js');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// tools for AI agents in the browser (WebMCP), where the browser supports them
registerAgentTools();
initAnalytics();

// ---------- nav ----------
// on phones the menu is a full-screen sheet, as on the home page: focus moves into it, the page and the
// call button behind it go inert and hold still, and Escape or a link closes it
const nav = document.getElementById('nav');
const toggle = document.getElementById('nav-toggle');
const book = document.getElementById('book');
const behind = [document.querySelector('main'), document.querySelector('body > footer'), book];
const setMenu = (open) => {
  nav.classList.toggle('is-open', open);
  toggle.setAttribute('aria-expanded', String(open));
  const sheet = open && isPhone();
  behind.forEach((el) => { if (el) el.inert = sheet; });
  root.classList.toggle('is-menu', sheet);
  if (sheet) nav.querySelector('.nav__menu a').focus({ preventScroll: true });
};
toggle.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.querySelectorAll('.nav__menu a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
window.matchMedia(PHONE).addEventListener('change', () => {
  if (nav.classList.contains('is-open')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !nav.classList.contains('is-open')) return;
  setMenu(false);
  toggle.focus();
});

// ---------- the services panel (desktop): every stage and service at once ----------
// a click opens and closes it; with a mouse, resting on Services opens it too. Escape, a click outside,
// or focus leaving the panel closes it. The panel is a disclosure: a button with aria-expanded and a
// region after it, no menu roles
const svc = document.getElementById('nav-svc');
const mega = document.getElementById('mega');
if (svc && mega) {
  let closeT = 0, openedAt = 0;
  const setMega = (open) => {
    clearTimeout(closeT);
    if (open === !mega.hidden) return;
    if (open) openedAt = performance.now();
    mega.hidden = !open;
    svc.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-mega', open);
  };
  // a click right after the pointer opened it on hover keeps it open (it is what the visitor wanted)
  svc.addEventListener('click', () => { if (!mega.hidden && performance.now() - openedAt < 400) return; setMega(mega.hidden); });
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  const later = () => { clearTimeout(closeT); closeT = setTimeout(() => setMega(false), 220); };
  [svc, mega].forEach((el) => {
    el.addEventListener('mouseenter', () => { if (fine.matches) { clearTimeout(closeT); setMega(true); } });
    el.addEventListener('mouseleave', () => { if (fine.matches) later(); });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !mega.hidden) { setMega(false); svc.focus(); }
  });
  document.addEventListener('click', (e) => {
    if (!mega.hidden && !mega.contains(e.target) && !svc.contains(e.target)) setMega(false);
  });
  mega.addEventListener('focusout', (e) => {
    if (!mega.contains(e.relatedTarget) && e.relatedTarget !== svc) setMega(false);
  });
  mega.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMega(false)));
  // the bar hides while scrolling down: the panel goes with it
  window.addEventListener('scroll', () => { if (!mega.hidden && nav.classList.contains('is-hidden')) setMega(false); }, { passive: true });
}

// the bar slides away while reading down and returns on any upward scroll, or when focus enters it
let lastY = window.scrollY;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (!nav.classList.contains('is-open')) {
    if (y > 80 && y > lastY + 1) nav.classList.add('is-hidden');
    else if (y <= 80 || y < lastY - 2) nav.classList.remove('is-hidden');
  }
  lastY = y;
}, { passive: true });
nav.addEventListener('focusin', () => nav.classList.remove('is-hidden'));

// ---------- languages ----------
// A language picked anywhere (the switcher, a "read this page in …" link, the suggestion pill) is
// remembered, so the pill never asks again. It is never used to redirect: English stays at /.
document.addEventListener('click', (e) => {
  const a = e.target instanceof Element && e.target.closest('[data-lang-link]');
  if (!a) return;
  try { localStorage.setItem('urobins_lang', a.dataset.langLink); } catch (err) { /* storage blocked */ }
}, { capture: true });
// the nav's language menu (a <details>): a click outside or Escape closes it
const langsw = document.querySelector('[data-langsw]');
if (langsw) {
  document.addEventListener('click', (e) => { if (langsw.open && !langsw.contains(e.target)) langsw.open = false; });
  langsw.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !langsw.open) return;
    langsw.open = false;
    langsw.querySelector('summary').focus();
  });
  // the bar hides while scrolling down: the menu goes with it
  window.addEventListener('scroll', () => { if (langsw.open && nav.classList.contains('is-hidden')) langsw.open = false; }, { passive: true });
}
// the suggestion pill (lang-suggest.js): fetched once the page has loaded and gone idle
window.addEventListener('load', () => {
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1500));
  idle(() => import('./lang-suggest.js').then((m) => m.initSuggest()), { timeout: 4000 });
}, { once: true });

// ---------- floating call button ----------
// shows once most of the hero is behind the visitor and leaves for good once the footer's own CTA
// comes up (as on the home page), so it never sits on the footer
const hero = document.querySelector('.page-hero, .home-hero');
const cta = document.querySelector('.contact__cta');
if (book && hero && cta) {
  let pastHero = false, atFooter = false;
  const set = () => book.classList.toggle('is-on', pastHero && !atFooter);
  new IntersectionObserver(([e]) => {
    pastHero = e.intersectionRatio < 0.3 && e.boundingClientRect.top < 0;
    set();
  }, { threshold: [0, 0.3, 1] }).observe(hero);
  new IntersectionObserver(([e]) => {
    atFooter = e.isIntersecting || e.boundingClientRect.top < 0;
    set();
  }, { rootMargin: '0px 0px -15% 0px' }).observe(cta);
}

// ---------- footer marquee: only runs while on screen ----------
const contact = document.querySelector('.contact');
if (contact) {
  new IntersectionObserver(([e]) => contact.classList.toggle('is-live', e.isIntersecting)).observe(contact);
}

// ---------- contact page: the inquiry form (inquiry.js) ----------
const inquiry = document.getElementById('inquiry');
if (inquiry) initInquiry(inquiry);

// ---------- blog: filter the guides by topic ----------
// the chips show one category's cards (or all); the choice is kept in the URL (#topic=…) so it can be
// shared and survives the back button. Without JavaScript every post simply shows
const filter = document.getElementById('blog-filter');
const grid = document.getElementById('blog-grid');
if (filter && grid) {
  const chips = [...filter.querySelectorAll('[data-filter]')];
  const show = (cat) => {
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === cat)));
    grid.querySelectorAll('[data-cat]').forEach((card) => {
      card.hidden = Boolean(cat) && card.dataset.cat !== cat;
      if (!card.hidden) card.classList.add('is-in');
    });
  };
  const fromHash = () => {
    const m = /topic=([^&]+)/.exec(location.hash);
    const cat = m ? decodeURIComponent(m[1]) : '';
    show(chips.some((c) => c.dataset.filter === cat) ? cat : '');
  };
  filter.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-filter]');
    if (!chip) return;
    const cat = chip.dataset.filter;
    history.replaceState(null, '', cat ? `#topic=${encodeURIComponent(cat)}` : location.pathname);
    show(cat);
  });
  window.addEventListener('hashchange', fromHash);
  fromHash();
}

// ---------- the torch-lit logo (torch.js, with GSAP), on the first pointer move of a mouse ----------
if (!reduced && document.querySelector('.nav__pool') && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  window.addEventListener('pointermove', () => import('./torch.js').then((m) => {
    const torch = m.initTorch({ reduced });
    // the bar is centred, so the logo moves with the window's width
    let rt = 0;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => torch.resize(), 120); });
  }), { once: true, passive: true });
}

// ---------- magnetic buttons (the original site's feel), mouse and trackpad only ----------
// a button leans toward the pointer (a quarter of its offset from the centre) and springs back when the
// pointer leaves. It moves with `transform`; the hover lift uses `translate` and the press `scale`, so the
// three never fight. The easing lives in style.css (.pill, .is-release)
if (!reduced && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const PULL = 0.26;
  const MAGNETS = '.pill, .book, .nav__wa, [data-magnet]';
  document.addEventListener('pointerover', (e) => {
    const el = e.target.closest && e.target.closest(MAGNETS);
    if (!el || el.dataset.pull || el.disabled) return;
    el.dataset.pull = '1';
    clearTimeout(el.releasing);
    el.classList.remove('is-release');
    // the rest position: the box without the lean it may still be springing back from
    const r = el.getBoundingClientRect();
    const t = new DOMMatrixReadOnly(getComputedStyle(el).transform);
    const cx = r.left + r.width / 2 - t.m41, cy = r.top + r.height / 2 - t.m42;
    const move = (ev) => {
      el.style.transform = `translate(${((ev.clientX - cx) * PULL).toFixed(1)}px, ${((ev.clientY - cy) * PULL).toFixed(1)}px)`;
    };
    const leave = () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      delete el.dataset.pull;
      el.classList.add('is-release');
      el.style.transform = '';
      el.releasing = setTimeout(() => el.classList.remove('is-release'), 950);
    };
    el.addEventListener('pointermove', move, { passive: true });
    el.addEventListener('pointerleave', leave);
  }, { passive: true });
}

// ---------- entrance reveals ----------
const items = document.querySelectorAll('[data-rv]');
if (reduced || !('IntersectionObserver' in window)) {
  items.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    io.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px' });
  items.forEach((el) => io.observe(el));
}
