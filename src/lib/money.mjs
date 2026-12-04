// Rupee and dollar formatting for the estimator, shared by the build (the /estimate/ page and its
// Markdown twin) and the browser (src/scripts/estimate.js), so both print the same figures.
import { USD_RATE } from '../../content/estimate.mjs';

// ₹60,000, ₹95,000, ₹1.4L, ₹12L, ₹1.2Cr
export function inr(n) {
  if (n >= 1e7) return `₹${trim(n / 1e7)}Cr`;
  if (n >= 1e5) return `₹${trim(n / 1e5)}L`;
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
}

// $120, $450, $1.7k, $18k (rounded to a friendly step)
export function usd(n) {
  const d = n / USD_RATE;
  if (d >= 10000) return `$${Math.round(d / 1000)}k`;
  if (d >= 1000) return `$${trim(Math.round(d / 100) / 10)}k`;
  return `$${Math.max(10, Math.round(d / 10) * 10)}`;
}

const trim = (x) => String(Math.round(x * 10) / 10).replace(/\.0$/, '');

export const money = (n, cur = 'inr') => (cur === 'usd' ? usd(n) : inr(n));
export const range = ([lo, hi], cur = 'inr') => `${money(lo, cur)}–${money(hi, cur)}`;
// a price as it first appears anywhere: the tax said at once, never added later (no drip pricing)
export const priced = (r, cur = 'inr') => (cur === 'usd' ? `${range(r, 'usd')} before taxes` : `${range(r)} + 18% GST`);

// "~21 days · 3 weekly demos" (a week or less reads in days, with no demo count)
export function timeline(days) {
  if (days <= 7) return `~${days} days`;
  const demos = Math.max(2, Math.ceil(days / 7));
  return `~${days} days · ${demos} weekly demos`;
}
