// The lead-to-revenue calculator's fields and maths, shared by the build (/lead-calculator/ prints the
// example's results so the page reads without JavaScript) and the browser (src/scripts/calculator.js).
// The starting values are an example only, labelled as such on the page; every one is the visitor's to
// change.
export const CALC_FIELDS = [
  { id: 'spend', label: 'Monthly ad spend', hint: '(₹)', pre: '₹', post: '', value: 100000, min: 0, max: 100000000, step: 1000 },
  { id: 'cpl', label: 'Cost per lead', hint: '(₹, from your ads dashboard)', pre: '₹', post: '', value: 250, min: 1, max: 100000, step: 10 },
  { id: 'contact', label: 'Leads you reach today', hint: '(%)', pre: '', post: '%', value: 45, min: 0, max: 100, step: 1 },
  { id: 'contactFast', label: 'Leads you would reach replying in minutes', hint: '(%, your estimate)', pre: '', post: '%', value: 75, min: 0, max: 100, step: 1 },
  { id: 'close', label: 'Reached leads who buy', hint: '(%)', pre: '', post: '%', value: 10, min: 0, max: 100, step: 0.5 },
  { id: 'value', label: 'Average sale', hint: '(₹ per customer)', pre: '₹', post: '', value: 15000, min: 0, max: 100000000, step: 500 },
];

// one month: leads, leads reached, customers, revenue, cost per customer, revenue per rupee of ads
export function calc(v, contactPct) {
  const leads = v.cpl > 0 ? v.spend / v.cpl : 0;
  const reached = leads * (contactPct / 100);
  const customers = reached * (v.close / 100);
  const revenue = customers * v.value;
  return { leads, reached, customers, revenue, cpa: customers > 0 ? v.spend / customers : 0, roas: v.spend > 0 ? revenue / v.spend : 0 };
}

const inr = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
export function fmtCalc(k, n) {
  if (k === 'revenue' || k === 'cpa') return n > 0 ? inr(n) : '–';
  if (k === 'roas') return n > 0 ? `₹${n.toFixed(2)}` : '–';
  return Math.round(n).toLocaleString('en-IN');
}
