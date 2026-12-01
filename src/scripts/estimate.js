// /estimate/: the five-step estimator. Steps 1-3 are plain radio and checkbox groups (all visible
// without JavaScript); with it, one step shows at a time with Back and Next. Step 1 starts from a
// problem the visitor recognises (filtered by industry) or their own words. Step 4 asks for a name and
// phone number before the price shows: they are posted to Urobins Desk (data-leads, the website-leads
// endpoint) as a CRM lead, with the Web3Forms inbox as a backup, and the estimate unlocks either way so
// a slow or sleeping API never blocks the visitor. Step 5 shows the timeline, our price beside a typical
// agency quote, and hands the scope to a Cal.com call, WhatsApp or the /contact/ form (through
// sessionStorage, so nothing personal lands in a URL or in analytics).
import { PROBLEMS, SCOPES, ADDONS, estimateFor } from '../../content/estimate.mjs';
import { money, range, timeline } from '../lib/money.mjs';
import { track } from './analytics.js';

const LEAD_KEY = 'urobins_lead';
const UNLOCK_WAIT = 3500; // ms the unlock waits for the lead to be filed before showing the price anyway
// the contact form's budget bands, by the range's midpoint in rupees
const BUDGETS = ['Under ₹50k (under $600)', '₹50k–₹1L ($600–$1.2k)', '₹1L–₹2L ($1.2k–$2.5k)', '₹2L–₹5L ($2.5k–$6k)', '₹5L+ ($6k+)'];
const band = (mid) => (mid < 50000 ? 0 : mid < 100000 ? 1 : mid < 200000 ? 2 : mid < 500000 ? 3 : 4);

// 98765 43210, 098765-43210, +91 98765 43210 → +919876543210; another country keeps its + and digits
export function normalisePhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (/^[6-9]\d{9}$/.test(digits)) return `+91${digits}`;
  if (/^0[6-9]\d{9}$/.test(digits)) return `+91${digits.slice(1)}`;
  if (/^91[6-9]\d{9}$/.test(digits)) return `+${digits}`;
  if (String(raw).trim().startsWith('+') && digits.length >= 8 && digits.length <= 15) return `+${digits}`;
  return null;
}

const store = {
  get() { try { return JSON.parse(sessionStorage.getItem(LEAD_KEY) || 'null'); } catch (e) { return null; } },
  set(v) { try { sessionStorage.setItem(LEAD_KEY, JSON.stringify(v)); } catch (e) { /* storage blocked */ } },
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const li = (t) => Object.assign(document.createElement('li'), { textContent: t });

export function initEstimator(form) {
  const steps = [...form.querySelectorAll('.est__step')];
  const marks = [...form.querySelectorAll('.est__progress li')];
  const back = form.querySelector('[data-back]');
  const next = form.querySelector('[data-next]');
  const unlockBtn = form.querySelector('[data-unlock]');
  const status = form.querySelector('.est__status');
  const out = (k) => form.querySelector(`[data-out="${k}"]`);
  const el = (n) => form.elements.namedItem(n);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const opened = Date.now();
  const RESULT = steps.length - 1, GATE = RESULT - 1;
  let at = 0, lastTracked = '', sending = false;
  let lead = store.get();

  const val = (n) => String(new FormData(form).get(n) || '').trim();
  const pick = () => {
    const f = new FormData(form);
    const solution = PROBLEMS.find((s) => s.id === f.get('solution')) || PROBLEMS[0];
    const scope = SCOPES.find((s) => s.id === f.get('scope')) || SCOPES[0];
    const addons = ADDONS.filter((a) => f.getAll('addons').includes(a.id));
    return { solution, scope, addons, cur: f.get('cur') || 'inr', details: val('details'), extras: val('extras') };
  };

  // ---- step 1: industry filters, and "your own problem" makes the notes required ----
  const filters = form.querySelector('.est__filters');
  const cards = [...form.querySelectorAll('.opt--problem')];
  if (filters) {
    filters.hidden = false;
    filters.addEventListener('click', (e) => {
      const b = e.target.closest('[data-industry]');
      if (!b) return;
      const id = b.dataset.industry;
      filters.querySelectorAll('[data-industry]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      cards.forEach((c) => { c.hidden = !(id === 'all' || c.dataset.industry === id || c.dataset.industry === 'all'); });
      // keep a visible card picked
      const checked = form.querySelector('.opt--problem input:checked');
      if (checked && checked.closest('.opt--problem').hidden) {
        const first = cards.find((c) => !c.hidden);
        if (first) { first.querySelector('input').checked = true; sync(); }
      }
    });
  }
  const hint = form.querySelector('[data-details-hint]');

  // ---- step 3: add-ons the solution already includes are ticked, locked and marked "Included" ----
  const sync = () => {
    const { solution } = pick();
    if (hint) hint.textContent = solution.custom ? '(required)' : '(optional)';
    el('details').required = !!solution.custom;
    form.querySelectorAll('[data-addon]').forEach((label) => {
      const input = label.querySelector('input');
      const incl = solution.includes.includes(label.dataset.addon);
      if (incl) input.checked = true;
      else if (input.disabled) input.checked = false;
      input.disabled = incl;
      label.classList.toggle('is-included', incl);
      label.querySelector('.opt__incl').hidden = !incl;
    });
  };

  const scopeText = (sel, est) => [
    `Problem: ${sel.solution.custom ? sel.details || 'described on the call' : sel.solution.problem}`,
    `We build: ${sel.solution.name}`,
    `Size: ${sel.scope.name}`,
    `Add-ons: ${sel.addons.length ? sel.addons.map((a) => a.name).join(', ') : 'none'}`,
    ...(sel.extras ? [`Also needs: ${sel.extras}`] : []),
    ...(sel.details && !sel.solution.custom ? [`Notes: ${sel.details}`] : []),
    `Estimate: ${timeline(est.days)}, ${range(est.inr)} (${range(est.inr, 'usd')}); other agencies ${range(est.agency)}`,
  ];

  const render = () => {
    const sel = pick();
    const est = estimateFor(sel.solution, sel.scope, sel.addons);
    const { cur } = sel;
    const mid = (r) => (r[0] + r[1]) / 2;
    const pct = `${Math.floor(est.saving * 100)}%`;
    out('teaser-time').textContent = `~${est.days} days`;
    out('teaser-save').textContent = pct;
    out('time').textContent = timeline(est.days);
    out('budget').textContent = range(est.inr, cur);
    out('agency').textContent = range(est.agency, cur);
    out('save-pct').textContent = pct;
    out('save-amt').textContent = `(about ${money(mid(est.agency) - mid(est.inr), cur)} less than a typical agency quote)`;
    out('bar-them').textContent = range(est.agency, cur);
    out('bar-us').textContent = range(est.inr, cur);
    out('bar-us-w').style.setProperty('--w', Math.max(0.06, mid(est.inr) / mid(est.agency)).toFixed(3));
    const first = lead?.name ? lead.name.split(/\s+/)[0] : '';
    out('hello').textContent = first ? `${first}, here is your estimate` : 'Your rough estimate';
    out('scope').replaceChildren(...scopeText(sel, est).slice(0, -1).map(li));
    const stack = [...sel.solution.stack, ...sel.addons.filter((a) => !sel.solution.includes.includes(a.id)).map((a) => a.name)];
    out('stack').replaceChildren(...stack.filter((v, i, all) => all.indexOf(v) === i).map(li));
    const who = lead?.name ? `I'm ${lead.name}${lead.business ? ` from ${lead.business}` : ''}. ` : '';
    const message = `Hi Urobins, ${who}I used your estimator.\n\n${scopeText(sel, est).join('\n')}\n\nCan we lock the scope and price?`;
    out('wa').href = `${form.dataset.wa}?text=${encodeURIComponent(message)}`;
    return { sel, est };
  };

  // ---- the unlock: name + phone, filed as a lead ----
  const say = (msg, kind = '') => { status.textContent = msg; status.dataset.kind = kind; };
  if (lead) {
    el('name').value = lead.name || '';
    el('phone').value = lead.phone || '';
    el('business').value = lead.business || '';
  }

  const sendLead = async (payload, summary) => {
    const body = JSON.stringify(payload);
    if (form.dataset.leads) {
      try {
        const r = await fetch(form.dataset.leads, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body, keepalive: body.length < 60000, credentials: 'omit' });
        if (r.ok) return true;
      } catch (e) { /* fall through to the inbox */ }
    }
    // backup: the same lead to our inbox through Web3Forms
    const { endpoint, key } = form.dataset;
    if (endpoint && key) {
      try {
        const fd = new FormData();
        fd.append('access_key', key);
        fd.append('subject', `Estimator lead: ${payload.name} (${payload.phone})`);
        fd.append('from_name', 'Urobins estimator');
        fd.append('name', payload.name);
        fd.append('phone', payload.phone);
        fd.append('message', summary);
        const r = await fetch(endpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
        return r.ok;
      } catch (e) { /* nothing more to try */ }
    }
    return false;
  };

  const unlock = async () => {
    if (sending) return;
    const name = val('name'), phoneRaw = val('phone'), business = val('business');
    if (name.length < 2) { say('Please enter your name.', 'error'); el('name').focus(); return; }
    const phone = normalisePhone(phoneRaw);
    if (!phone) { say('Please enter a valid phone number (10 digits, or with a country code).', 'error'); el('phone').focus(); return; }
    sending = true;
    unlockBtn.disabled = true;
    say('Preparing your estimate…', 'info');
    lead = { name, phone, business };
    store.set(lead);
    const { sel, est } = render();
    const payload = {
      name, phone, business,
      problem: sel.solution.custom ? undefined : sel.solution.problem.slice(0, 300),
      solution: sel.solution.name,
      industry: sel.solution.industry === 'all' ? undefined : sel.solution.industry,
      scope: sel.scope.name,
      addons: sel.addons.map((a) => a.name),
      details: sel.details || undefined,
      extras: sel.extras || undefined,
      estimate: { days: est.days, inrLow: est.inr[0], inrHigh: est.inr[1] },
      page: location.href.slice(0, 300),
      website: val('website'),
      elapsed: Date.now() - opened,
    };
    const summary = [[`Name: ${name}`, `Phone: ${phone}`, business && `Business: ${business}`].filter(Boolean).join('\n'), scopeText(sel, est).join('\n')].join('\n\n');
    track('estimate_unlocked', { solution: sel.solution.id, scope: sel.scope.id });
    await Promise.race([sendLead(payload, summary), sleep(UNLOCK_WAIT)]);
    sending = false;
    unlockBtn.disabled = false;
    say('');
    show(RESULT);
  };
  unlockBtn.addEventListener('click', unlock);

  // hand the scope to the contact form
  out('brief').addEventListener('click', () => {
    const { sel, est } = render();
    try {
      sessionStorage.setItem('urobins_brief', JSON.stringify({
        type: sel.solution.contact,
        name: lead?.name,
        company: lead?.business,
        timeline: est.days <= 30 ? 'Within a month' : '1 to 3 months',
        budget: BUDGETS[band((est.inr[0] + est.inr[1]) / 2)],
        brief: `${scopeText(sel, est).join('\n')}\n\nAbout the project: `,
      }));
    } catch (e) { /* storage blocked: the form opens empty */ }
  });

  // ---- moving between steps ----
  const valid = (i) => {
    if (i === 0 && pick().solution.custom && val('details').length < 10) {
      el('details').focus();
      el('details').setAttribute('aria-invalid', 'true');
      el('details').placeholder = 'A sentence or two about the problem, so we can price it…';
      return false;
    }
    el('details').removeAttribute('aria-invalid');
    return true;
  };

  const show = (i, focus = true) => {
    at = Math.max(0, Math.min(RESULT, i));
    steps.forEach((s, k) => { s.hidden = k !== at; });
    marks.forEach((m, k) => { m.classList.toggle('is-on', k <= at); m.classList.toggle('is-now', k === at); });
    back.hidden = at === 0;
    next.hidden = at >= GATE;
    if (at === GATE) render();
    if (at === RESULT) {
      const { sel } = render();
      const key = `${sel.solution.id}|${sel.scope.id}|${sel.addons.map((a) => a.id).join(',')}`;
      if (key !== lastTracked) {
        lastTracked = key;
        track('estimate_completed', { project_type: sel.solution.id, scope: sel.scope.id, addons: sel.addons.map((a) => a.id).join(',') || 'none' });
      }
    }
    if (focus) {
      steps[at].querySelector('.est__legend')?.focus({ preventScroll: true });
      const top = form.getBoundingClientRect().top + window.scrollY - 110;
      if (window.scrollY > top) window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
    }
  };
  const forward = () => {
    if (!valid(at)) return;
    // a visitor who already unlocked this visit goes straight to the price
    show(at + 1 === GATE && lead ? RESULT : at + 1);
  };

  back.addEventListener('click', () => show(at === RESULT && lead ? GATE - 1 : at - 1));
  next.addEventListener('click', forward);
  form.addEventListener('change', (e) => {
    if (e.target.name === 'solution') {
      sync();
      if (pick().solution.custom) el('details').focus();
    }
    render();
  });
  form.addEventListener('input', (e) => { if (e.target.name === 'details' || e.target.name === 'extras') render(); });
  form.addEventListener('submit', (e) => { e.preventDefault(); if (at === GATE) unlock(); else if (at < GATE) forward(); });
  form.classList.add('is-wizard');
  sync();
  render();
  show(0, false);
}
