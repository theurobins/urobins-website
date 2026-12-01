// How we work: a pinned stage. The four stages sit in a column that slides up as the visitor
// scrolls, each one resting at the centre of the frame while the others dim; beside it a tilted
// wall of project mockups drifts past in two columns at different speeds. Everything is scrubbed,
// so it reads the same at any speed and simply runs backwards on the way up. Below 981px the stage
// unpins and stacks; on phones (breakpoints.js, either way up) it becomes a timeline whose rail fills
// with the scroll, and the wall is only built once the page is not a phone (a window widened past
// one builds it then). The mockups are realistic product screens, one per solution (mockups.js).
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { vp } from './viewport.js';
import { revealLines } from './reveal.js';
import { PHONE, NOT_PHONE, TABLET, DESKTOP, isPhone } from './breakpoints.js';

import { MOCKUPS } from './mockups.js';

export function initProcess({ reduced }) {
  const section = document.querySelector('.process');
  if (!section) return { resize() {} };
  const mobile = isPhone();
  let walled = false;
  const buildWall = () => {
    if (walled) return;
    walled = true;
    section.querySelectorAll('.mock').forEach((m) => {
      const build = MOCKUPS[m.dataset.slug];
      if (build) m.insertAdjacentHTML('afterbegin', build());
    });
  };
  const left = section.querySelector('.process__left');
  const scroller = section.querySelector('.process__scroller');
  const stages = [...section.querySelectorAll('.stage')];
  const dots = [...section.querySelectorAll('.process__dots i')];
  const colA = section.querySelector('.wall__col--a');
  const colB = section.querySelector('.wall__col--b');
  const fill = section.querySelector('.process__fill');
  const n = stages.length;
  let cur = -1;
  const setDot = (i) => {
    if (i === cur) return;
    cur = i;
    dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
    stages.forEach((s, k) => s.classList.toggle('is-on', k === i));
  };

  const mm = gsap.matchMedia();
  mm.add(NOT_PHONE, buildWall);
  mm.add(DESKTOP, () => {
    // where each stage's centre sits in the column, and the frame's centre
    let offs = [], centre = 0;
    const measure = () => {
      offs = stages.map((s) => s.offsetTop + s.offsetHeight / 2);
      centre = left.clientHeight / 2;
    };
    // raw scroll r (0..n-1) -> position p: the first 30% of each step rests on a stage, the middle
    // 42% travels to the next one on a smooth curve, and the rest rests again
    const settle = (r) => {
      const i = Math.floor(r);
      if (i >= n - 1) return n - 1;
      const t = Math.min(1, Math.max(0, (r - i - 0.3) / 0.42));
      return i + t * t * (3 - 2 * t);
    };
    const prog = { r: 0 };
    // most frames move only the column: skip the style writes whose value hasn't changed
    const shown = stages.map(() => ''); let fillShown = '';
    const apply = () => {
      const p = settle(prog.r);
      const i = Math.min(n - 2, Math.floor(p)), f = p - i;
      const off = offs[i] + (offs[i + 1] - offs[i]) * f;
      scroller.style.transform = `translate3d(0, ${(centre - off).toFixed(2)}px, 0)`;
      for (let k = 0; k < n; k++) {
        const o = (1 - 0.84 * Math.min(1, Math.abs(p - k))).toFixed(3);
        if (o !== shown[k]) stages[k].style.opacity = shown[k] = o;
      }
      const fx = `scaleX(${(prog.r / (n - 1)).toFixed(4)})`;
      if (fx !== fillShown) fill.style.transform = fillShown = fx;
      setDot(Math.round(p));
    };
    const tl = gsap.timeline({ defaults: { ease: 'none' } });
    tl.to(prog, { r: n - 1, duration: 1, onUpdate: apply }, 0);
    // the two mockup columns drift up at different speeds (a little parallax between them)
    tl.fromTo(colA, { yPercent: 0 }, { yPercent: -46, duration: 1 }, 0);
    tl.fromTo(colB, { yPercent: -18 }, { yPercent: -58, duration: 1 }, 0);
    const st = ScrollTrigger.create({
      trigger: section, start: 'top top', end: 'bottom bottom', animation: tl, scrub: true,
      onRefresh: () => { measure(); apply(); },
    });
    measure();
    apply();
    return () => {
      st.kill();
      tl.kill();
      scroller.style.transform = '';
      stages.forEach((s, k) => { s.style.opacity = ''; shown[k] = ''; });
      fillShown = '';
      setDot(-1);
      gsap.set([colA, colB, fill], { clearProps: 'all' });
    };
  });
  mm.add(TABLET, () => {
    setDot(0);
    stages.forEach((s) => s.classList.add('is-on'));
    return () => setDot(-1);
  });
  mm.add(PHONE, () => {
    // the rail runs from the first step's node to the last. Its fill follows a reading line at 60% of
    // the screen; a step lights once the line reaches its node and dims again only once the line is
    // 48px back above it, so a scroll resting on a node never flickers it
    const rail = section.querySelector('.process__rail');
    const nums = stages.map((s) => s.querySelector('.stage__num'));
    const lit = stages.map(() => false);
    let nodes = [], railTop = 0, len = 1, shown = '';
    // cur starts at -1 too, so force the reset: it clears the markup's lit first node
    cur = null;
    setDot(-1);
    const measure = () => {
      const top = left.getBoundingClientRect().top;
      nodes = nums.map((el) => { const r = el.getBoundingClientRect(); return r.top + r.height / 2 - top; });
      len = Math.max(1, nodes[n - 1] - nodes[0]);
      railTop = top + window.scrollY + nodes[0];
      rail.style.top = `${nodes[0].toFixed(1)}px`;
      rail.style.height = `${len.toFixed(1)}px`;
      dots.forEach((d, k) => { d.style.top = `${(nodes[k] - nodes[0]).toFixed(1)}px`; });
    };
    const apply = (scroll) => {
      const y = scroll + 0.6 * vp.h - railTop;
      const f = Math.min(1, Math.max(0, y / len)).toFixed(4);
      if (f !== shown) { shown = f; fill.style.transform = `scaleY(${f})`; }
      for (let k = 0; k < n; k++) {
        const at = nodes[k] - nodes[0];
        const on = lit[k] ? y >= at - 48 : y >= at;
        if (on === lit[k]) continue;
        lit[k] = on;
        stages[k].classList.toggle('is-lit', on);
        dots[k].classList.toggle('is-on', on);
      }
    };
    const st = ScrollTrigger.create({
      trigger: left, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => apply(self.scroll()),
      onRefresh: (self) => { measure(); apply(self.scroll()); },
    });
    measure();
    apply(window.scrollY);
    return () => {
      st.kill();
      gsap.set([rail, fill, ...dots], { clearProps: 'all' });
      stages.forEach((s) => s.classList.remove('is-lit'));
    };
  });
  if (mobile) revealLines(section.querySelector('.process__title'));

  return { resize() {} };
}
