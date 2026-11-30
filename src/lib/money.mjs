// Rupee and dollar formatting for the estimator, shared by the build (the /estimate/ page and its
// Markdown twin) and the browser (src/scripts/estimate.js), so both print the same figures.
import { USD_RATE } from '../../content/estimate.mjs';

// ₹60k, ₹1.5L, ₹12L, ₹1.2Cr
export function inr(n) {
  if (n >= 1e7) return `₹${trim(n / 1e7)}Cr`;
  if (n >= 1e5) return `₹${trim(n / 1e5)}L`;
  return `₹${Math.round(n / 1000)}k`;
}

// $700, $1.7k, $18k (rounded to a friendly step)
export function usd(n) {
  const d = n / USD_RATE;
  if (d >= 10000) return `$${Math.round(d / 1000)}k`;
  if (d >= 1000) return `$${trim(Math.round(d / 100) / 10)}k`;
  return `$${Math.round(d / 50) * 50}`;
}

const trim = (x) => String(Math.round(x * 10) / 10).replace(/\.0$/, '');

export const range = ([lo, hi], cur = 'inr') => (cur === 'usd' ? `${usd(lo)}–${usd(hi)}` : `${inr(lo)}–${inr(hi)}`);

// "~45 days · 3 two-week releases" (short jobs read in weeks, with no release count)
export function timeline(days) {
  if (days < 30) {
    const w = Math.max(1, Math.round(days / 7));
    return `~${w} week${w > 1 ? 's' : ''}`;
  }
  const releases = Math.max(2, Math.round(days / 15));
  return `~${days} days · ${releases} two-week releases`;
}
