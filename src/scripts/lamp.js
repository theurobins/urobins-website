// The theme switch: a pendant lamp hanging from the top of the screen on the right (ThemeLamp.astro).
// Press it (click, tap, or Enter / Space from the keyboard) to switch the light on or off (theme.js): it
// switches the moment it is pressed, not on release. On, the light theme spreads out from the bulb; off,
// the light draws back into it.
//
// It hangs as a damped pendulum (angle a, in degrees) with its pull cord on a stiff spring (stretch s, in
// px), stepped only while either is moving. It sways a little on its own (CSS), swings a little when the
// page scrolls, and follows the hand while it is held. Hovering leaves it still.
const K = 16, C = 1.2; // pendulum: stiffness (a ~1.6s swing) and damping
const SK = 520, SC = 16; // pull cord spring: stiffness and damping
const MAX_PULL = 64; // px the cord stretches before it stops giving

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export function initLamp({ setTheme, currentTheme }) {
  const lamp = document.querySelector('[data-lamp]');
  if (!lamp) return;
  const swing = lamp.querySelector('.lamp__swing');
  const sw = lamp.querySelector('[data-lamp-switch]');
  const bulb = lamp.querySelector('.lamp__glass');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cord = parseFloat(getComputedStyle(lamp).getPropertyValue('--cord')) || 86;

  let a = 0, v = 0, s = 0, sv = 0, raf = 0, last = 0, drag = null, settle = 0;

  const draw = () => {
    swing.style.transform = `rotate(${a.toFixed(3)}deg)`;
    // on the swing, so the cord lengthens with the chain's tug and the shade stays on it (style.css)
    swing.style.setProperty('--pull', s.toFixed(2));
  };
  const step = (now) => {
    const dt = Math.min(0.033, (now - last) / 1000 || 0.016);
    last = now;
    if (!drag) {
      v += (-K * a - C * v) * dt;
      a += v * dt;
      sv += (-SK * s - SC * sv) * dt;
      s = Math.max(-6, s + sv * dt);
    }
    draw();
    if (drag || Math.abs(a) > 0.02 || Math.abs(v) > 0.05 || Math.abs(s) > 0.1 || Math.abs(sv) > 0.5) {
      raf = requestAnimationFrame(step);
    } else {
      a = v = s = sv = 0;
      draw();
      raf = 0;
    }
  };
  const kick = () => {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(step);
  };

  // the light spreads from the bulb (or draws back into it), wherever the swing has carried it. On, the
  // filament flickers into life; off, it glows on for a moment and cools (style.css)
  const toggle = () => {
    const next = currentTheme() === 'light' ? 'dark' : 'light';
    lamp.classList.remove('is-igniting', 'is-dousing');
    void lamp.offsetWidth; // restart the animation
    lamp.classList.add(next === 'light' ? 'is-igniting' : 'is-dousing');
    clearTimeout(settle);
    settle = setTimeout(() => lamp.classList.remove('is-igniting', 'is-dousing'), 1600);
    // while it switches, the lamp is drawn above the nav bar (style.css): clip off the stretch of cord
    // that the bar normally hides, if the bar overlaps it (phones)
    const bar = document.querySelector('.nav__bar')?.getBoundingClientRect();
    const top = swing.getBoundingClientRect();
    const hidden = bar && bar.right > top.left && bar.left < top.right ? Math.max(0, bar.bottom - top.top) : 0;
    document.documentElement.style.setProperty('--lamp-clip', `${hidden.toFixed(1)}px`);
    const at = () => { const r = bulb.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };
    setTheme(next, { ...at(), track: at });
  };

  // pressed: the chain dips and the light switches at once; holding on lets the hand lean the lamp
  sw.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: 0, t: performance.now() };
    try { sw.setPointerCapture(e.pointerId); } catch (err) { /* the pointer already left */ }
    sv = 340;
    toggle();
    kick();
  });
  sw.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    drag.moved = Math.max(drag.moved, Math.hypot(dx, dy));
    // the cord gives a little, then resists; the lamp leans towards the hand
    s = MAX_PULL * (1 - Math.exp(-Math.max(0, dy) / MAX_PULL));
    const na = clamp((-Math.atan2(dx, cord + 40 + s) * 180) / Math.PI, -30, 30);
    const now = performance.now();
    v = (na - a) / Math.max(0.008, (now - drag.t) / 1000);
    drag.t = now;
    a = na;
  });
  // let go (or the pointer is lost): the lamp swings back on its own, never stays held
  const release = (e) => {
    if (!drag || (e.pointerId !== undefined && e.pointerId !== drag.id)) return;
    drag = null;
    v = clamp(v, -120, 120);
    if (s > 1) sv = Math.max(sv, 120);
    kick();
  };
  sw.addEventListener('pointerup', release);
  sw.addEventListener('pointercancel', release);
  sw.addEventListener('lostpointercapture', release);
  // the keyboard (Enter or Space): no pointer came first, so the click itself switches
  sw.addEventListener('click', (e) => {
    if (e.detail !== 0) return;
    sv = 340;
    kick();
    toggle();
  });

  if (reduced) return;
  // the page scrolling under it sets it swinging a little
  let sy = window.scrollY;
  window.addEventListener('scroll', () => {
    const d = window.scrollY - sy;
    sy = window.scrollY;
    if (drag || !d) return;
    v += clamp(d * 0.05, -8, 8);
    kick();
  }, { passive: true });
  // it settles in with a swing once the page has drawn
  setTimeout(() => { v += 60; kick(); }, 900);
}
