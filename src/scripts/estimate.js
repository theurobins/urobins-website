// /estimate/: the four-step estimator. Steps 1-3 are plain radio and checkbox groups (all visible
// without JavaScript); with it, one step shows at a time with Back and Next, and step 4 works out an
// honest ballpark from content/estimate.mjs: a timeline, an illustrative INR or USD range and a
// recommended stack. It then hands the scope to a Cal.com call, a WhatsApp message or the /contact/
// form (through sessionStorage, so nothing personal lands in a URL or in analytics).
import { TYPES, SCOPES, ADDONS } from '../../content/estimate.mjs';
import { range, timeline } from '../lib/money.mjs';
import { track } from './analytics.js';

// extra stack for the add-ons
const ADDON_STACK = { payments: ['Razorpay (UPI, cards)', 'Stripe'], whatsapp: ['WhatsApp Business Platform'], dashboard: ['Admin dashboard'], seo: ['Search Console & GA4'], cloud: ['CI/CD & infrastructure as code'] };
// the contact form's budget bands, by the range's midpoint in rupees
const band = (mid) => (mid < 200000 ? 0 : mid < 500000 ? 1 : mid < 1200000 ? 2 : 3);
const BUDGETS = ['Under ₹2L (under $2.5k)', '₹2L–₹5L ($2.5k–$6k)', '₹5L–₹12L ($6k–$15k)', '₹12L+ ($15k+)'];

export function initEstimator(form) {
  const steps = [...form.querySelectorAll('.est__step')];
  const marks = [...form.querySelectorAll('.est__progress li')];
  const back = form.querySelector('[data-back]');
  const next = form.querySelector('[data-next]');
  const out = (k) => form.querySelector(`[data-out="${k}"]`);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let at = 0;
  let lastTracked = '';

  const pick = () => {
    const f = new FormData(form);
    const type = TYPES.find((t) => t.id === f.get('type')) || TYPES[0];
    const scope = SCOPES.find((s) => s.id === f.get('scope')) || SCOPES[0];
    const addons = ADDONS.filter((a) => f.getAll('addons').includes(a.id));
    const cur = f.get('cur') || 'inr';
    return { type, scope, addons, cur };
  };

  const compute = ({ type, scope, addons }) => {
    const base = type.scope[scope.id];
    // an add-on the project type already includes (a CRM's dashboard, a store's payments) adds nothing
    const extra = addons.filter((a) => !type.includes.includes(a.id));
    const days = Math.round((base.days + extra.reduce((n, a) => n + a.days, 0)) / 5) * 5;
    const inr = [base.inr[0] + extra.reduce((n, a) => n + a.inr[0], 0), base.inr[1] + extra.reduce((n, a) => n + a.inr[1], 0)];
    const stack = [...type.stack, ...addons.flatMap((a) => ADDON_STACK[a.id] || [])].filter((v, i, all) => all.indexOf(v) === i);
    return { days, inr, stack };
  };

  const scopeText = (sel, est) => [
    `Project: ${sel.type.name}`,
    `Scope: ${sel.scope.name}`,
    `Add-ons: ${sel.addons.length ? sel.addons.map((a) => a.name).join(', ') : 'none'}`,
    `Estimator ballpark: ${timeline(est.days)}, ${range(est.inr)} (${range(est.inr, 'usd')}), illustrative`,
  ];

  const render = () => {
    const sel = pick();
    const est = compute(sel);
    out('time').textContent = timeline(est.days);
    out('budget').textContent = range(est.inr, sel.cur);
    const list = out('scope');
    list.replaceChildren(...scopeText(sel, est).slice(0, 3).map((t) => Object.assign(document.createElement('li'), { textContent: t })));
    out('stack').replaceChildren(...est.stack.map((t) => Object.assign(document.createElement('li'), { textContent: t })));
    const message = `Hi Urobins, I used your estimator.\n\n${scopeText(sel, est).join('\n')}\n\nCan we talk about the exact scope?`;
    out('wa').href = `${form.dataset.wa}?text=${encodeURIComponent(message)}`;
    return { sel, est };
  };

  // hand the scope to the contact form
  out('brief').addEventListener('click', () => {
    const { sel, est } = render();
    try {
      sessionStorage.setItem('urobins_brief', JSON.stringify({
        type: sel.type.contact,
        budget: BUDGETS[band((est.inr[0] + est.inr[1]) / 2)],
        brief: `${scopeText(sel, est).join('\n')}\n\nAbout the project: `,
      }));
    } catch (e) { /* storage blocked: the form opens empty */ }
  });

  const show = (i, focus = true) => {
    at = Math.max(0, Math.min(steps.length - 1, i));
    steps.forEach((s, k) => { s.hidden = k !== at; });
    marks.forEach((m, k) => { m.classList.toggle('is-on', k <= at); m.classList.toggle('is-now', k === at); });
    back.hidden = at === 0;
    next.hidden = at === steps.length - 1;
    if (at === steps.length - 1) {
      const { sel } = render();
      const key = `${sel.type.id}|${sel.scope.id}|${sel.addons.map((a) => a.id).join(',')}`;
      if (key !== lastTracked) {
        lastTracked = key;
        track('estimate_completed', { project_type: sel.type.id, scope: sel.scope.id, addons: sel.addons.map((a) => a.id).join(',') || 'none' });
      }
    }
    if (focus) {
      steps[at].querySelector('.est__legend')?.focus({ preventScroll: true });
      const top = form.getBoundingClientRect().top + window.scrollY - 110;
      if (window.scrollY > top) window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  back.addEventListener('click', () => show(at - 1));
  next.addEventListener('click', () => show(at + 1));
  form.addEventListener('change', render);
  form.addEventListener('submit', (e) => { e.preventDefault(); show(at + 1); });
  form.classList.add('is-wizard');
  render();
  show(0, false);
}
