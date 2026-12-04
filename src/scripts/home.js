// The home page: everything page.js does (nav, services panel, call button, torch logo, magnetic buttons,
// analytics), plus two extras, each loaded only when it is wanted so neither touches the first paint
// (plan 1.2: the page's Total Blocking Time was 1,130 ms on mobile):
// - the WebGL ribbed glass behind the hero, once the page is idle (home-glass.js; the CSS glass is
//   already on screen under it);
// - the five stage cards' scenes and their loops, loaded as the section comes near (capabilities.js).
// page.js (nav, services panel, call button, analytics) is loaded by PageShell for every page

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const idle = (fn, timeout = 2500) => ('requestIdleCallback' in window ? window.requestIdleCallback(fn, { timeout }) : setTimeout(fn, 1200));

// ---------- the hero glass: WebGL over the CSS glass, once the page is idle ----------
const canvas = document.querySelector('.home-hero__gl');
if (canvas && !reduced) {
  window.addEventListener('load', () => idle(() => import('./home-glass.js').then((m) => m.startGlass(canvas))), { once: true });
}

// ---------- the stage scenes ----------
const caps = document.querySelector('.caps');
if (caps && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    import('./capabilities.js').then((m) => m.initCapabilities({ reduced, reveal: false }));
  }, { rootMargin: '700px 0px' });
  io.observe(caps);
}
