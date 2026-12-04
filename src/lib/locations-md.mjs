// The Markdown twins of the location pages (/<location>/index.md) and of the /locations/ hub, in
// English, from the same data and strings as the HTML (content/locations.mjs, src/i18n/dict/en.ts)
import { SITE } from '../../content/site.mjs';
import { PRODUCTS, baseRange } from '../../content/estimate.mjs';
import { LOCATIONS, locationPath, locationBySlug, inName as inNameOf } from '../../content/locations.mjs';
import { abs, text, officeLine, frontmatter, contactMd, faqMd } from './text.mjs';
import { range, priced } from './money.mjs';
import { teamHoursIn } from '../i18n/ui';
import en from '../i18n/dict/en';
import { regionOf, withUplift, REGIONAL_NOTE, REGIONS } from '../../content/regional-pricing.mjs';

const T = en.location;

export function locationFaqs(l) {
  const intl = l.country !== 'IN';
  const R = (id) => range(withUplift(baseRange(id), regionOf(l)), intl ? 'usd' : 'inr');
  const office = SITE.offices.find((o) => o.kind === l.office);
  const hours = intl ? teamHoursIn(l.tz) : null;
  return [
    [T.faq.officeQ(l.name), l.local ? T.faq.officeLocalA(T.offices[l.office], officeLine(office)) : T.faq.officeRemoteA(l.name, T.offices[l.office], l.travel || '')],
    [T.faq.costQ(l.name), intl ? T.faq.costIntlA(R('website'), R('app'), R('mvp')) : T.faq.costInA(R('website'), R('store'), R('app'))],
    intl ? [T.faq.currencyQ(l.currency), T.faq.currencyA] : [T.faq.mapsQ(inNameOf(l)), T.faq.mapsA],
    ...(hours ? [[T.faq.hoursQ, T.faq.hoursA(hours.ist, hours.local, l.tzName || inNameOf(l).replace(/^in /, ''))]] : []),
    [T.faq.ownQ, T.faq.ownA],
    ...(l.faqs || []),
  ];
}

export function locationMd(l) {
  const intl = l.country !== 'IN';
  const inName = inNameOf(l);
  const title = intl ? T.titleIntl(inName) : T.titleIn(l.name);
  const description = intl ? T.descriptionIntl(inName) : T.descriptionIn(inName);
  const office = SITE.offices.find((o) => o.kind === l.office);
  const hours = intl ? teamHoursIn(l.tz) : null;
  const ids = intl ? ['website', 'mvp', 'app', 'crm', 'store'] : ['website', 'store', 'app', 'crm', 'software'];
  const children = LOCATIONS.filter((x) => x.parent === l.slug);
  const parent = l.parent ? locationBySlug(l.parent) : null;
  return frontmatter(title, description, abs(locationPath(l))) + `# ${text(T.h1Html(inName).join(' '))}

${l.intro}${l.local ? '' : ` ${T.remote(l.name, T.offices[l.office])}`}

## ${text(T.facts.titleHtml(l.name))}

- ${T.facts.office}: ${officeLine(office)}${l.travel ? ` (${l.travel})` : ''}
- ${T.facts.meet}: ${l.local ? T.facts.meetLocal : T.facts.meetRemote(T.offices[l.office])}
${hours ? `- ${T.facts.hours}: ${T.facts.hoursIntl(hours.ist, hours.local, l.tzName || inNameOf(l).replace(/^in /, ''))}\n` : ''}- ${T.facts.replies}: ${T.facts.repliesText}
- ${T.facts.prices}: ${intl ? T.facts.pricesIntl : T.facts.pricesIn}

## ${text(T.industries.titleHtml(l.name))}

${l.industries.map(([n, x, svc]) => `- **${n}**: ${x} ${abs(`/${svc}/`)}`).join('\n')}

## Prices

${ids.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean).map((p) => `- **${p.name}**: ${p.text} ${intl ? priced(withUplift(baseRange(p.id), regionOf(l)), 'usd') : `${range(baseRange(p.id))} + 18% GST`}. ${abs(`/${p.service}/`)}`).join('\n')}${regionOf(l) !== 'base' ? `\n\n${REGIONAL_NOTE.en(Math.round(REGIONS[regionOf(l)].uplift * 100), (l.kind === 'city' && locationBySlug(l.parent) ? inNameOf(locationBySlug(l.parent)) : inNameOf(l)).replace(/^in /, ''))}` : ''}

## ${text(T.rules.titleHtml(intl ? (l.inName ? l.inName.replace(/^in /, '') : l.name) : T.india))}

${T.rules.text(intl ? l.rules : T.rulesIndia)}
${children.length ? `\n## ${T.near.children(l.name)}\n\n${children.map((x) => `- [${x.name}](${abs(locationPath(x))})`).join('\n')}\n` : ''}${parent ? `\nPart of: [${parent.name}](${abs(locationPath(parent))}) · [${T.near.all}](${abs('/locations/')})\n` : ''}
## Questions

${faqMd(locationFaqs(l))}

${contactMd()}`;
}

// the hub's groups, in the order the page shows them
export const LOCATION_GROUPS = [
  ['Indian cities', (l) => l.country === 'IN' && l.kind === 'city'],
  ['Indian states', (l) => l.country === 'IN' && l.kind === 'state'],
  ['International', (l) => l.country !== 'IN'],
];

export const HUB = {
  title: 'Locations We Serve: Indian Cities, States & Worldwide | Urobins',
  description: 'Urobins builds websites, apps and marketing for businesses across India, from its Bengaluru office and Vrindavan studio, and for clients in the UAE, UK, EU, Singapore, USA and beyond.',
  eyebrow: 'Locations',
  h1Html: ['Where we', '<em>work with businesses</em>'],
  lede: "We have two offices, our founder's office in Bengaluru and our studio in Vrindavan, and work with businesses everywhere else remotely. Each page below says what businesses there ask us to build, and what we build for their rules and payments.",
};

export function hubMd() {
  return frontmatter(HUB.title, HUB.description, abs('/locations/')) + `# ${text(HUB.h1Html.join(' '))}

${HUB.lede}

${LOCATION_GROUPS.map(([g, f]) => `## ${g}\n\n${LOCATIONS.filter(f).map((l) => `- [${l.name}](${abs(locationPath(l))})`).join('\n')}`).join('\n\n')}

${contactMd()}`;
}
