// /estimate/: the three-step estimator. Step 1 (what you need) and step 2 (how big) are plain radio
// groups; step 3 shows the timeline and price straight away (plan 0.2: no form before the price). A product
// quoted after a free look (an AI-built app, "something else") skips the size step and says so.
//
// "Email me this quote" opens a <dialog> with the only form on the page: an email to send it to; name,
// phone and business optional; separate unticked boxes for a WhatsApp copy and one call (a phone is asked
// for only then). The request, with the privacy notice's version and the time agreed, goes to our inbox
// (Web3Forms); with a name and phone it is also filed in Urobins Desk.
//
// Save and resume: the picks (never contact details) are kept on the visitor's device (localStorage).
import { PRODUCTS, SCOPES, estimateFor } from '../../content/estimate.mjs';
import { range } from '../lib/money.mjs';
import { track } from './analytics.js';

const LEAD_KEY = 'urobins_lead';
const PICKS_KEY = 'urobins_estimate';
const SEND_WAIT = 8000; // ms to wait for Urobins Desk before trying the inbox backup
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// 98765 43210, 098765-43210, +91 98765 43210 → +919876543210; another country keeps its + and digits
export function normalisePhone(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (/^[6-9]\d{9}$/.test(digits)) return `+91${digits}`;
  if (/^0[6-9]\d{9}$/.test(digits)) return `+91${digits.slice(1)}`;
  if (/^91[6-9]\d{9}$/.test(digits)) return `+${digits}`;
  if (String(raw).trim().startsWith('+') && digits.length >= 8 && digits.length <= 15) return `+${digits}`;
  return null;
}

const keep = (storage, key) => ({
  get() { try { return JSON.parse(storage.getItem(key) || 'null'); } catch (e) { return null; } },
  set(v) { try { storage.setItem(key, JSON.stringify(v)); } catch (e) { /* storage blocked */ } },
});
const li = (t) => Object.assign(document.createElement('li'), { textContent: t });
const withTimeout = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(() => r(null), ms))]);

export function initEstimator(form) {
  const steps = [...form.querySelectorAll('.est__step')];
  const marks = [...form.querySelectorAll('.est__progress li')];
  const back = form.querySelector('[data-back]');
  const next = form.querySelector('[data-next]');
  const nextLabel = form.querySelector('[data-next-label]');
  const details = form.querySelector('.est__field--details');
  const dialog = form.querySelector('#send');
  const sendBtn = form.querySelector('[data-send]');
  const status = form.querySelector('.est__status');
  const notice = form.querySelector('[data-notice]');
  const out = (k) => form.querySelector(`[data-out="${k}"]`);
  const el = (n) => form.elements.namedItem(n);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const opened = Date.now();
  const RESULT = steps.length - 1, SIZE = 1;
  const leadStore = keep(sessionStorage, LEAD_KEY);
  const picksStore = keep(localStorage, PICKS_KEY);
  let at = 0, lastTracked = '', sending = false;
  let lead = leadStore.get();

  const val = (n) => String(new FormData(form).get(n) || '').trim();
  const pick = () => {
    const f = new FormData(form);
    const product = PRODUCTS.find((p) => p.id === f.get('product')) || PRODUCTS[0];
    const scopeIndex = Math.max(0, SCOPES.findIndex((s) => s.id === f.get('scope')));
    return { product, scopeIndex, scope: SCOPES[scopeIndex], details: val('details') };
  };
  // products quoted after a look have no size step
  const sized = () => !!pick().product.tiers;

  const summary = (sel, est) => [
    `We build: ${sel.product.name}`,
    ...(sel.product.tiers ? [`Size: ${sel.scope.name}`] : []),
    ...(sel.details ? [`Notes: ${sel.details}`] : []),
    est ? `Estimate: first build in about ${est.days} days, ${range(est.inr)} + 18% GST` : 'Estimate: a free exact quote after a short look',
  ];

  const render = () => {
    const sel = pick();
    const est = estimateFor(sel.product, sel.scopeIndex);
    details.hidden = !(sel.product.custom || !sel.product.tiers);
    out('title').textContent = `Your estimate: ${sel.product.name.toLowerCase()}`;
    out('time').textContent = est ? `About ${est.days} days` : 'Agreed on a call';
    out('budget').textContent = est ? range(est.inr) : 'Free quote';
    out('tax').textContent = est ? '+ 18% GST' : 'after a free first look';
    out('note').hidden = !sel.product.note;
    out('note').textContent = sel.product.note || '';
    out('scope').replaceChildren(...summary(sel, est).slice(0, -1).map(li));
    out('stack').replaceChildren(...sel.product.stack.map(li));
    out('send-summary').textContent = est
      ? `${sel.product.name}, ${sel.scope.name.toLowerCase()}: ${range(est.inr)} + GST, first build in about ${est.days} days.`
      : `${sel.product.name}: we will email you to arrange a free exact quote.`;
    return { sel, est };
  };

  // ---- save and resume: the picks only, on this device ----
  const savePicks = () => picksStore.set({ product: val('product'), scope: val('scope'), details: val('details'), step: at, at: Date.now() });
  const restorePicks = () => {
    const p = picksStore.get();
    if (!p || Date.now() - (p.at || 0) > 30 * 864e5) return 0;
    const set = (name, v) => { const x = form.querySelector(`input[name="${name}"][value="${CSS.escape(String(v || ''))}"]`); if (x) x.checked = true; };
    set('product', p.product);
    set('scope', p.scope);
    if (p.details) el('details').value = p.details;
    return Math.max(0, Math.min(RESULT, p.step || 0));
  };

  // ---- the dialog ----
  const say = (msg, kind = '') => { status.textContent = msg; status.dataset.kind = kind; };
  if (lead) {
    if (lead.email) el('email').value = lead.email;
    if (lead.name) el('name').value = lead.name;
    if (lead.business) el('business').value = lead.business;
  }
  const showForm = (yes) => {
    dialog.querySelector('.send__form').hidden = !yes;
    dialog.querySelector('.send__done').hidden = yes;
  };
  form.querySelector('[data-open-send]').addEventListener('click', () => {
    render();
    showForm(true);
    say('');
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
    el('email').focus();
  });
  dialog.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => dialog.close()));
  // a click on the backdrop closes it too
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

  // the request reaches our inbox (Web3Forms) every time; when the visitor gave a name and phone it is also
  // filed as a lead in Urobins Desk, whose website-leads endpoint takes exactly those fields
  const sendLead = async (payload, text) => {
    const tasks = [];
    if (form.dataset.leads && payload.name && payload.phone) {
      const desk = JSON.stringify({ name: payload.name, phone: payload.phone, business: payload.business, email: payload.email, solution: payload.solution, scope: payload.scope, addons: [], details: payload.details, estimate: payload.estimate, page: payload.page, website: payload.website, elapsed: payload.elapsed });
      tasks.push(withTimeout(fetch(form.dataset.leads, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=UTF-8' }, body: desk, keepalive: true, credentials: 'omit' }).then((r) => r.ok).catch(() => false), SEND_WAIT));
    }
    const { endpoint, key } = form.dataset;
    if (endpoint && key) {
      const fd = new FormData();
      fd.append('access_key', key);
      fd.append('subject', `Estimate to email: ${payload.email}`);
      fd.append('from_name', 'Urobins estimator');
      fd.append('email', payload.email);
      if (payload.name) fd.append('name', payload.name);
      if (payload.phone) fd.append('phone', payload.phone);
      fd.append('message', text);
      tasks.push(fetch(endpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } }).then((r) => r.ok).catch(() => false));
    }
    const results = await Promise.all(tasks);
    return { ok: results.some(Boolean) };
  };

  const send = async () => {
    if (sending) return;
    const email = val('email'), name = val('name'), business = val('business'), phoneRaw = val('phone');
    const optWhatsapp = el('optWhatsapp').checked, optCall = el('optCall').checked;
    const fieldError = (field, msg) => { say(msg, 'error'); el(field).setAttribute('aria-invalid', 'true'); el(field).focus(); };
    ['email', 'phone'].forEach((n) => el(n).removeAttribute('aria-invalid'));
    if (!EMAIL.test(email)) { fieldError('email', 'Enter the email address to send the quote to.'); return; }
    let phone = '';
    if (phoneRaw || optWhatsapp || optCall) {
      phone = normalisePhone(phoneRaw) || '';
      if (!phone) { fieldError('phone', optWhatsapp || optCall ? 'Enter your phone number for WhatsApp or a call, or untick that box.' : 'That phone number looks incomplete. Fix it or leave it empty.'); return; }
    }
    sending = true;
    sendBtn.disabled = true;
    say('Sending…', 'info');
    lead = { email, name, business };
    leadStore.set(lead);
    const { sel, est } = render();
    const now = new Date().toISOString();
    const payload = {
      email,
      name: name || undefined,
      phone: phone || undefined,
      business: business || undefined,
      optWhatsapp,
      optCall,
      notice: { version: notice?.dataset.notice || '', agreedAt: now },
      solution: sel.product.name,
      scope: sel.product.tiers ? sel.scope.name : undefined,
      addons: [],
      details: sel.details || undefined,
      estimate: est ? { days: est.days, inrLow: est.inr[0], inrHigh: est.inr[1] } : undefined,
      page: location.href.slice(0, 300),
      website: val('website'),
      elapsed: Date.now() - opened,
    };
    const text = [
      [`Email: ${email}`, name && `Name: ${name}`, phone && `Phone: ${phone}`, business && `Business: ${business}`, `WhatsApp copy: ${optWhatsapp ? 'yes' : 'no'}`, `Call once: ${optCall ? 'yes' : 'no'}`, `Notice ${payload.notice.version} agreed ${now}`].filter(Boolean).join('\n'),
      summary(sel, est).join('\n'),
    ].join('\n\n');
    const result = await sendLead(payload, text);
    sending = false;
    sendBtn.disabled = false;
    if (!result.ok) { say(`That did not go through. Please try again, or write to ${form.dataset.mail}.`, 'error'); return; }
    track('estimate_emailed', { product: sel.product.id, scope: sel.scope.id, call: optCall ? 'yes' : 'no' });
    say('');
    out('done').textContent = `We will email your quote to ${email} within business hours.`;
    showForm(false);
    dialog.querySelector('.send__done [data-close]').focus();
  };
  sendBtn.addEventListener('click', send);
  dialog.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('input:not([type=checkbox])')) { e.preventDefault(); send(); } });

  // ---- moving between steps ----
  const show = (i, focus = true) => {
    at = Math.max(0, Math.min(RESULT, i));
    steps.forEach((s, k) => { s.hidden = k !== at; });
    marks.forEach((m, k) => { m.classList.toggle('is-on', k <= at); m.classList.toggle('is-now', k === at); });
    back.hidden = at === 0;
    next.hidden = at >= RESULT;
    nextLabel.textContent = at === SIZE || (at === 0 && !sized()) ? 'See my estimate' : 'Next';
    if (at === RESULT) {
      const { sel } = render();
      const key = `${sel.product.id}|${sel.scope.id}`;
      if (key !== lastTracked) { lastTracked = key; track('estimate_completed', { project_type: sel.product.id, scope: sel.scope.id }); }
    }
    savePicks();
    if (focus) {
      steps[at].querySelector('.est__legend')?.focus({ preventScroll: true });
      const top = form.getBoundingClientRect().top + window.scrollY - 110;
      if (window.scrollY > top) window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
    }
  };
  const forward = () => show(at === 0 && !sized() ? RESULT : at + 1);
  const backward = () => show(at === RESULT && !sized() ? 0 : at - 1);

  back.addEventListener('click', backward);
  next.addEventListener('click', forward);
  form.addEventListener('change', (e) => {
    if (e.target.name === 'product' || e.target.name === 'scope') { render(); savePicks(); show(at, false); }
  });
  form.addEventListener('input', (e) => { if (e.target.name === 'details') { render(); savePicks(); } });
  form.addEventListener('submit', (e) => { e.preventDefault(); if (at < RESULT) forward(); });
  form.classList.add('is-wizard');
  const resumeAt = restorePicks();
  render();
  show(resumeAt, false);
}
