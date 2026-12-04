// Regional prices for clients abroad: APPROVED by the owner on 4 Dec 2026, on a revised proposal
// (reports/Regional pricing proposal.md): India +0% everywhere (the metro tier was dropped, so every
// Indian client keeps the same published prices), Gulf +20%, USA/Canada/UK/EU/Australia/Singapore +25%.
// Print the resulting table with `node scripts/regional-prices.mjs`.
//
// How it applies:
// - On our fees only: builds, monthly packages and fixed pieces. Never on pass-through costs (ad spend,
//   cloud, domain, app store, WhatsApp message fees), which stay at cost.
// - By the client's billing country (the invoice address), never by the visitor's IP or the page they
//   read. A client abroad billed through an Indian entity pays Indian prices.
// - Shown openly: each international location page shows its prices with the adjustment included and says
//   so; the pricing pages state the rule. Nobody meets a higher price for the first time in a proposal
//   (Misleading Advertisements Guidelines 2022).
// - Signed proposals are honoured at the price they were signed at. Rounded to the nearest ₹1,000.
// - Reviewed every 12 months, or sooner if the rupee moves more than 5% against the dollar (USD_RATE).

export const STATUS = 'approved';

export const REGIONS = {
  // India, and any country not listed below
  base: { uplift: 0, label: 'India and everywhere else' },
  // Gulf states: close time zone, local rates between India's and the West's
  gulf: {
    uplift: 0.2,
    label: 'Gulf (UAE, Saudi Arabia, Qatar, Oman, Bahrain, Kuwait)',
    countries: ['AE', 'SA', 'QA', 'OM', 'BH', 'KW'],
  },
  // high-income markets with the highest local agency rates
  west: {
    uplift: 0.25,
    label: 'USA, Canada, UK, EU, Australia, New Zealand, Singapore',
    countries: ['US', 'CA', 'GB', 'IE', 'DE', 'NL', 'FR', 'ES', 'PT', 'IT', 'BE', 'LU', 'AT', 'SE', 'DK', 'FI', 'NO', 'CH', 'PL', 'CZ', 'AU', 'NZ', 'SG'],
  },
};

const pct = (region) => Math.round((REGIONS[region]?.uplift || 0) * 100);
export const GULF_PCT = pct('gulf');
export const WEST_PCT = pct('west');

// the region a location entry (content/locations.mjs) falls in: Indian places and unlisted countries are base
export function regionOf(l) {
  if (!l || !l.country || l.country === 'IN') return 'base';
  for (const [id, r] of Object.entries(REGIONS)) if (r.countries?.includes(l.country)) return id;
  return 'base';
}

export const upliftFor = (region) => (STATUS === 'approved' ? 1 + (REGIONS[region]?.uplift || 0) : 1);

// a price or [low, high] range with a region's uplift, rounded to ₹1,000. `force` applies it whatever the
// status (the preview script)
export function withUplift(price, region, force = false) {
  const k = force ? 1 + (REGIONS[region]?.uplift || 0) : upliftFor(region);
  if (k === 1) return price;
  const r = (n) => Math.round((n * k) / 1000) * 1000;
  return Array.isArray(price) ? price.map(r) : r(price);
}

// The sentence each international location page shows under its prices, in the languages those pages
// exist in. `place`: where the client is billed ("the UK", "Deutschland")
export const REGIONAL_NOTE = {
  en: (p, place) => `Prices for clients billed in ${place} include a ${p}% regional adjustment. It covers what serving clients abroad adds (international payment and currency fees, local privacy and accessibility rules, calls outside our hours) and keeps us well below local agency rates.`,
  de: (p, place) => `Die Preise für Kunden mit Rechnungsadresse in ${place} enthalten einen regionalen Aufschlag von ${p} %. Er deckt den Mehraufwand für Kunden im Ausland (internationale Zahlungs- und Währungsgebühren, lokale Datenschutz- und Barrierefreiheitsregeln, Termine außerhalb unserer Zeiten) und liegt weit unter den Sätzen lokaler Agenturen.`,
  fr: (p, place) => `Les prix pour les clients facturés au ${place} incluent un ajustement régional de ${p} %. Il couvre ce que coûte le service à l’étranger (frais de paiement et de change internationaux, règles locales de confidentialité et d’accessibilité, appels hors de nos horaires) et reste bien inférieur aux tarifs des agences locales.`,
  es: (p, place) => `Los precios para clientes con facturación en ${place} incluyen un ajuste regional del ${p} %. Cubre lo que añade atender a clientes en el extranjero (comisiones de pago y de cambio internacionales, normas locales de privacidad y accesibilidad, llamadas fuera de nuestro horario) y sigue muy por debajo de las tarifas de las agencias locales.`,
};

// Which rate each global-language pricing page shows: Spanish, French and German readers are mostly in
// the +25% markets, so those pages show the adjusted prices (and say who pays less); Portuguese readers
// are mostly in Brazil, so that page shows the base prices and states the adjustment up front
export const PRICING_REGION = { es: 'west', fr: 'west', de: 'west', pt: 'base' };

// The rule as those pages state it, beside the prices
export const PRICING_NOTE = {
  es: (w, g) => `Precios para clientes con facturación en EE. UU., Canadá, Reino Unido, la UE, Australia, Nueva Zelanda o Singapur, con un ajuste regional del ${w} % incluido. En los países del Golfo el ajuste es del ${g} %, y en el resto del mundo no hay ajuste. Cubre las comisiones de pago internacionales, el cumplimiento normativo local y las llamadas fuera de nuestro horario.`,
  fr: (w, g) => `Prix pour les clients facturés aux États-Unis, au Canada, au Royaume-Uni, dans l’UE, en Australie, en Nouvelle-Zélande ou à Singapour, ajustement régional de ${w} % inclus. Dans les pays du Golfe, l’ajustement est de ${g} %, et ailleurs dans le monde il n’y en a pas. Il couvre les frais de paiement internationaux, la conformité locale et les appels hors de nos horaires.`,
  de: (w, g) => `Preise für Kunden mit Rechnungsadresse in den USA, Kanada, Großbritannien, der EU, Australien, Neuseeland oder Singapur, inklusive ${w} % regionalem Aufschlag. In den Golfstaaten beträgt der Aufschlag ${g} %, im Rest der Welt gibt es keinen. Er deckt internationale Zahlungsgebühren, lokale Compliance und Termine außerhalb unserer Zeiten.`,
  pt: (w, g) => `Preços para clientes no Brasil e no restante do mundo, sem ajuste regional. Para clientes com faturamento nos EUA, Canadá, Reino Unido, UE (incluindo Portugal), Austrália, Nova Zelândia ou Singapura, os preços têm um ajuste regional de ${w}%, e nos países do Golfo de ${g}%, que cobre taxas de pagamento internacionais, conformidade local e chamadas fora do nosso horário.`,
};
