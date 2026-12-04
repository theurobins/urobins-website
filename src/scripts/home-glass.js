// The home hero's WebGL ribbed glass (hero-gl.js) in the brand blue, started by home.js once the page is
// idle. The CSS glass under it is already on screen; this fades in over it as the ribs come into focus (the
// original site's entrance), then the light drifts slowly. It renders only while the hero is on screen and
// the tab is visible, at 30 fps once settled. Without a GPU (gpu.js: e.g. PageSpeed's headless Chrome)
// HeroGL fails over and the CSS glass stays.
import { HeroGL } from './hero-gl.js';

const ease = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
const inOut = (t) => { t = Math.min(1, Math.max(0, t)); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const HAND = [0.106, 0.09, 1.0]; // the glass fades in from the brand blue

export function startGlass(canvas) {
  const gl = new HeroGL(canvas, { blue: true });
  if (gl.failed) { canvas.remove(); return; }
  const s = gl.state;
  Object.assign(s, { mix: 0, heroBottom: 1, shift: 0, reveal: 0, hyp: 0.55, flash: 0, lg: 30, fan: 0, pitch: gl.restPitch * 2.4, hand: HAND, mark: [0, 0, 0, 0] });
  gl.setBars([]);

  const t0 = performance.now();
  let visible = true, raf = 0, last = 0;
  const frame = (now) => {
    raf = 0;
    if (!visible || document.hidden) return;
    const t = (now - t0) / 1000;
    s.reveal = ease(t / 0.85);
    s.hyp = 0.55 * (1 - inOut(t / 1.8));
    s.pitch = gl.restPitch * (1 + 1.4 * (1 - ease(t / 1.9)));
    s.mix = inOut((t - 2.4) / 3.2);
    const settled = t > 5.8;
    if (!settled || now - last > 32) { gl.render(t); last = now; }
    raf = requestAnimationFrame(frame);
  };
  const run = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); };

  gl.render(0);
  canvas.classList.add('is-on');
  run();
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); }).observe(canvas);
  document.addEventListener('visibilitychange', run);
  let rt = 0;
  window.addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { gl.resize(); gl.render((performance.now() - t0) / 1000); }, 150);
  });
}
