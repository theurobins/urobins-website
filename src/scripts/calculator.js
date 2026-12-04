// /lead-calculator/: recompute as the visitor types. Nothing is sent anywhere; the last numbers are
// kept on the visitor's own device (localStorage) so the page opens with them next time.
import { CALC_FIELDS, calc, fmtCalc } from '../lib/calc.mjs';

const KEY = 'urobins_calc';

export function initCalc(form) {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved) CALC_FIELDS.forEach((f) => { if (typeof saved[f.id] === 'number') form.elements.namedItem(f.id).value = saved[f.id]; });
  } catch (e) { /* storage blocked */ }

  const read = () => Object.fromEntries(CALC_FIELDS.map((f) => {
    const n = parseFloat(form.elements.namedItem(f.id).value);
    return [f.id, Number.isFinite(n) ? Math.min(f.max, Math.max(f.min, n)) : 0];
  }));
  const render = () => {
    const v = read();
    const today = calc(v, v.contact), fast = calc(v, v.contactFast);
    form.querySelectorAll('[data-today]').forEach((td) => { td.textContent = fmtCalc(td.dataset.today, today[td.dataset.today]); });
    form.querySelectorAll('[data-fast]').forEach((td) => { td.textContent = fmtCalc(td.dataset.fast, fast[td.dataset.fast]); });
    const gain = fast.revenue - today.revenue;
    form.querySelector('[data-gain]').textContent = gain > 0 ? fmtCalc('revenue', gain) : '₹0';
    try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* storage blocked */ }
  };
  form.addEventListener('input', render);
  form.addEventListener('submit', (e) => e.preventDefault());
  render();
}
