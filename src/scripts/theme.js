// Light and dark themes. The head (BaseHead.astro) sets html[data-theme] before the first paint: the
// visitor's own choice (localStorage 'urobins_theme') if they made one, otherwise their device setting.
// Here: the hanging lamp (lamp.js) and the phone menu's row ([data-theme-toggle]) switch it and remember
// the choice, a device that changes its setting is followed while no choice is saved, and the browser's
// theme-color follows along.
//
// Like a real light, from wherever the switch is (the lamp's bulb, or the phone menu's row): switching
// on spreads the light theme out from it, with a soft, feathered edge, like a room filling with light;
// switching off draws the lit page back into it while the dark settles in (the new page starts dimmed
// and brightens as eyes adjust). Reduced motion, or a browser without view transitions: instant.
import { initLamp } from './lamp.js';

const KEY = 'urobins_theme';
const BAR = { light: '#f5f6fa', dark: '#09090b' };
const root = document.documentElement;

const saved = () => {
  try { const t = localStorage.getItem(KEY); return t === 'light' || t === 'dark' ? t : null; } catch (e) { return null; }
};
export const currentTheme = () => (root.dataset.theme === 'light' ? 'light' : 'dark');

const label = (t) => document.querySelectorAll('[data-theme-toggle], [data-lamp-switch]').forEach((b) => b.setAttribute('aria-label', t === 'light' ? 'Switch to dark theme' : 'Switch to light theme'));

function apply(t) {
  // every colour changes in the same frame, as a light does: no element eases into the new theme
  root.classList.add('theme-snap');
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('theme-snap')));
  root.dataset.theme = t;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = BAR[t];
  label(t);
  window.dispatchEvent(new CustomEvent('urobins:theme', { detail: t }));
}

// the running switch animation, if any
let active = null;

// a feathered edge needs --lamp-r registered as a length so it can be animated; where the browser
// cannot (no CSS.registerProperty), the edge is a clean circle (clip-path) instead
let soft = null;
const canFeather = () => {
  if (soft !== null) return soft;
  try {
    CSS.registerProperty({ name: '--lamp-r', syntax: '<length>', inherits: false, initialValue: '0px' });
    soft = true;
  } catch (e) {
    soft = !!e && e.name === 'InvalidModificationError'; // already registered
  }
  return soft;
};

// t: the theme to show. from: the viewport point the light spreads from or returns to ({ x, y }), or
// none for an instant switch. from.track, if given, reports where that point is now: the lamp can be
// swung while it switches, and the light follows its bulb every frame.
// The lamp itself is lifted out of the page's snapshot (style.css, view-transition-name: lamp), so it
// stays live and keeps swinging, and lights up or starts to cool the moment it is switched, while the
// page's light spreads from it or draws back into it. Both moves start fast, so the switch answers at
// once. A switch made while one is still running cuts it short and lands at once.
function show(t, from) {
  if (active) {
    const prev = active;
    prev.skipTransition();
    prev.updateCallbackDone.finally(() => { if (t !== currentTheme()) apply(t); });
    return;
  }
  if (t === currentTheme()) return;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!from || !document.startViewTransition || still) { apply(t); return; }
  const { x, y } = from;
  const on = t === 'light';
  // far enough to cover the farthest corner, plus the feathered edge
  const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const feather = canFeather();
  const r = feather ? far / 0.62 : far;
  root.style.setProperty('--lamp-x', `${x}px`);
  root.style.setProperty('--lamp-y', `${y}px`);
  root.classList.add(on ? 'is-lighting' : 'is-dimming');
  root.classList.toggle('vt-soft', feather);
  const vt = document.startViewTransition(() => apply(t));
  active = vt;
  if (feather && from.track) {
    const follow = () => {
      if (active !== vt) return;
      const pt = from.track();
      root.style.setProperty('--lamp-x', `${pt.x}px`);
      root.style.setProperty('--lamp-y', `${pt.y}px`);
      requestAnimationFrame(follow);
    };
    requestAnimationFrame(follow);
  }
  vt.ready.then(() => {
    // the lit page: the new one growing out of the bulb, or the old one shrinking back into it
    const pseudoElement = on ? '::view-transition-new(root)' : '::view-transition-old(root)';
    const ends = on ? [0, r] : [r, 0];
    const frames = feather
      ? { '--lamp-r': ends.map((v) => `${v}px`) }
      : { clipPath: ends.map((v) => `circle(${v}px at ${x}px ${y}px)`) };
    root.animate(frames, on
      ? { duration: 900, easing: 'cubic-bezier(0.25, 0.45, 0.3, 1)', fill: 'both', pseudoElement }
      : { duration: 750, easing: 'cubic-bezier(0.3, 0.55, 0.35, 1)', fill: 'both', pseudoElement });
    // going dark: the dark page starts dimmer and brightens a little as eyes adjust
    if (!on) {
      root.animate({ filter: ['brightness(0.5)', 'brightness(1)'] },
        { duration: 1000, easing: 'cubic-bezier(0.3, 0, 0.2, 1)', fill: 'both', pseudoElement: '::view-transition-new(root)' });
    }
  }).catch(() => {});
  vt.finished.finally(() => {
    if (active !== vt) return;
    active = null;
    root.classList.remove('is-lighting', 'is-dimming', 'vt-soft');
  });
}

// a visitor's switch: remembered over the device setting from now on
export function setTheme(t, from) {
  try { localStorage.setItem(KEY, t); } catch (err) { /* storage blocked: the choice lasts this page */ }
  show(t, from);
}

export function initTheme() {
  label(currentTheme());
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-theme-toggle]');
    if (!b) return;
    const r = b.getBoundingClientRect();
    setTheme(currentTheme() === 'light' ? 'dark' : 'light', { x: r.left + r.width / 2, y: r.top + r.height / 2 });
  });
  window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
    if (!saved()) show(e.matches ? 'light' : 'dark');
  });
  initLamp({ setTheme, currentTheme });
}
