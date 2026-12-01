// The How we work wall: one realistic product screen per solution page (keyed by its slug), drawn in
// HTML and CSS so it stays sharp at any size and costs no image requests. Brands and figures are
// placeholders and sample data, not clients. Type is set in em on a root sized to the tile's width
// (.rm in style.css), so every screen scales with its tile. Static: the wall itself does the moving.

const pill = (text, c) => `<span class="rm-pill" style="--c:${c}">${text}</span>`;
const ava = (initials, c) => `<i class="rm-ava" style="--c:${c}">${initials}</i>`;
const url = (u) => `<div class="rm-url"><i></i><i></i><i></i><span>🔒 ${u}</span></div>`;
const GREEN = '#16a34a', AMBER = '#d97706', BLUE = '#2563eb', RED = '#dc2626', VIOLET = '#7c3aed';

// a small product shot: a kurta, a building, a dish, a beach
const shot = {
  kurta: (c) => `<svg viewBox="0 0 40 50"><path d="M14 4h12l8 6-3 8-3-2v30H12V16l-3 2-3-8z" fill="${c}"/><path d="M17 4l3 8 3-8" fill="none" stroke="#fff" stroke-width="1.4" opacity=".7"/><path d="M12 30h16M12 36h16" stroke="#fff" stroke-width=".8" stroke-dasharray="2 2" opacity=".5"/></svg>`,
  tower: (c) => `<svg viewBox="0 0 60 40" preserveAspectRatio="xMidYMax slice"><rect width="60" height="40" fill="#bae6fd"/><circle cx="48" cy="9" r="4" fill="#fde68a"/><rect x="10" y="8" width="18" height="32" fill="${c}"/><rect x="30" y="16" width="16" height="24" fill="#64748b"/>${[0, 1, 2, 3, 4, 5].map((r) => `<rect x="13" y="${11 + r * 5}" width="4" height="2.4" fill="#e0f2fe"/><rect x="21" y="${11 + r * 5}" width="4" height="2.4" fill="#e0f2fe"/>`).join('')}<rect y="37" width="60" height="3" fill="#4ade80"/></svg>`,
  beach: () => `<svg viewBox="0 0 60 34" preserveAspectRatio="xMidYMid slice"><rect width="60" height="20" fill="#7dd3fc"/><circle cx="44" cy="9" r="5" fill="#fde047"/><rect y="17" width="60" height="7" fill="#0ea5e9"/><rect y="24" width="60" height="10" fill="#fde68a"/><path d="M14 30c0-8 1-14 3-18M17 12c-4-1-7 1-8 3M17 12c3-2 7-1 8 1M17 12c-1-3-4-4-6-4" stroke="#166534" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`,
  dish: (c) => `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="17" fill="#fafaf9"/><circle cx="20" cy="20" r="12" fill="${c}"/>${[[15, 16], [24, 15], [19, 24], [26, 23], [13, 23]].map(([x, y]) => `<rect x="${x}" y="${y}" width="5" height="4" rx="1.2" fill="#fef3c7" opacity=".9"/>`).join('')}</svg>`,
};

export const MOCKUPS = {
  'fintech-dashboard': () => `<div class="rm rm--dark rm--fin">
    <aside class="rm-side"><b class="rm-logo">PayLedger</b><span class="is-on">Overview</span><span>Payments</span><span>Payouts</span><span>Invoices</span><span>GST returns</span></aside>
    <div class="rm-main">
      <div class="rm-row"><span class="rm-h">Good morning, Arjun</span>${ava('AK', '#4b48ff')}</div>
      <div class="rm-kpis rm-kpis--2">
        <div class="rm-card"><small class="rm-k">Balance</small><strong class="rm-v">₹12,48,320</strong><em class="up">↑ 8.2% this month</em></div>
        <div class="rm-card"><small class="rm-k">Collected today</small><strong class="rm-v">₹1,86,400</strong><em class="up">142 UPI payments</em></div>
      </div>
      <div class="rm-card rm-chart"><svg viewBox="0 0 200 50" preserveAspectRatio="none"><defs><linearGradient id="rmFin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b48ff" stop-opacity=".5"/><stop offset="1" stop-color="#4b48ff" stop-opacity="0"/></linearGradient></defs><path d="M0 40 L20 36 L40 38 L60 28 L80 30 L100 22 L120 25 L140 15 L160 18 L180 8 L200 10 V50 H0Z" fill="url(#rmFin)"/><path d="M0 40 L20 36 L40 38 L60 28 L80 30 L100 22 L120 25 L140 15 L160 18 L180 8 L200 10" fill="none" stroke="#8f8dff" stroke-width="1.6"/></svg></div>
      <div class="rm-list">
        <div class="rm-row">${ava('S', '#f97316')}<span>Swiggy Instamart<small>UPI · 10:42 AM</small></span><b class="down">−₹1,240</b></div>
        <div class="rm-row">${ava('A', GREEN)}<span>Acme Traders<small>Invoice #1042 paid</small></span><b class="up">+₹48,000</b></div>
        <div class="rm-row">${ava('R', '#64748b')}<span>Office rent<small>NEFT · Scheduled</small></span><b class="down">−₹35,000</b></div>
      </div>
    </div>
  </div>`,

  'healthcare-app': () => `<div class="rm rm--stage" style="--stage:linear-gradient(135deg,#064e3b,#10b981)">
    <div class="rm-phone" style="left:12%;top:7%">
      <p class="rm-ph-hd">Book a consult</p>
      <div class="rm-card rm-doc">${ava('AR', '#0d9488')}<span><b>Dr. Ananya Rao</b><small>Cardiologist · 12 yrs</small><em class="rm-star">★ 4.9 <i>(1.2k)</i></em></span></div>
      <p class="rm-k">December</p>
      <div class="rm-chips">${[['Mon', 8], ['Tue', 9], ['Wed', 10], ['Thu', 11]].map(([d, n], i) => `<span class="${i === 1 ? 'is-on' : ''}"><small>${d}</small>${n}</span>`).join('')}</div>
      <div class="rm-slots">${['10:00', '10:30', '11:00', '4:30', '5:00', '6:30'].map((t, i) => `<span class="${i === 1 ? 'is-on' : ''}">${t}</span>`).join('')}</div>
      <span class="rm-btn" style="--c:#0d9488">Video consult · ₹499</span>
    </div>
    <div class="rm-phone" style="left:52%;top:15%">
      <div class="rm-ok"><i>✓</i><b>Appointment booked</b><small>Tue 9 Dec · 10:30 AM</small></div>
      <div class="rm-card rm-rx"><small class="rm-k">Prescription</small><span>Atorvastatin 10 mg<small>1-0-0 · after food</small></span><span>Vitamin D3 60K<small>once a week</small></span></div>
      <span class="rm-btn rm-btn--ghost">Join video call</span>
    </div>
    <div class="rm-note" style="right:4%;top:6%">⏰ Your consult starts in 15 min</div>
  </div>`,

  'logistics-crm': () => `<div class="rm rm--light rm--log">
    <div class="rm-row rm-top"><b class="rm-logo">ShipTrack</b><span class="rm-search">Search AWB, driver, city…</span><span class="rm-btn" style="--c:${AMBER}">+ New shipment</span></div>
    <div class="rm-kpis rm-kpis--4">
      <div><small class="rm-k">In transit</small><strong>142</strong></div><div><small class="rm-k">Delivered today</small><strong>386</strong></div>
      <div><small class="rm-k">On time</small><strong class="up">98.2%</strong></div><div><small class="rm-k">Delayed</small><strong class="down">4</strong></div>
    </div>
    <div class="rm-table">
      <div class="rm-tr rm-th"><span>AWB</span><span>Route</span><span>Driver</span><span>Status</span><span>ETA</span></div>
      ${[['YB48211', 'Bengaluru → Pune', 'Ramesh K', pill('In transit', AMBER), '6:00 PM'],
        ['YB48207', 'Delhi → Jaipur', 'Suresh M', pill('Delivered', GREEN), '✓ 11:20'],
        ['YB48199', 'Mumbai → Surat', 'Imran S', pill('Out for delivery', BLUE), '2:00 PM'],
        ['YB48190', 'Chennai → Kochi', 'Vijay P', pill('Delayed', RED), '+3 h'],
        ['YB48186', 'Hyderabad → Nagpur', 'Ajay R', pill('In transit', AMBER), '9:15 PM']]
        .map((r) => `<div class="rm-tr">${r.map((c, i) => `<span${i === 0 ? ' class="rm-mono"' : ''}>${c}</span>`).join('')}</div>`).join('')}
    </div>
  </div>`,

  'insurance-portal': () => `<div class="rm rm--light rm--ins">
    ${url('securecover.in')}
    <div class="rm-row rm-nav"><b class="rm-logo">SecureCover</b><span>Health</span><span>Motor</span><span>Life</span><span>Claims</span><span class="rm-btn rm-btn--ghost">Login</span></div>
    <div class="rm-split">
      <div class="rm-hero">
        <small class="rm-pill" style="--c:#0284c7">Family floater plans</small>
        <h4>Health cover for your family from <em>₹21/day</em></h4>
        <p>✓ Cashless at 9,000+ hospitals</p><p>✓ Claims settled in 3 days</p><p>✓ Tax benefit under 80D</p>
      </div>
      <div class="rm-card rm-quote">
        <b>Get your quote in 30 sec</b>
        <small class="rm-k">Who do you want to cover?</small>
        <div class="rm-chips rm-chips--wrap"><span class="is-on">✓ Self</span><span class="is-on">✓ Spouse</span><span>Kids</span><span>Parents</span></div>
        <div class="rm-fields"><span><small>Eldest age</small>34</span><span><small>City</small>Bengaluru</span></div>
        <span class="rm-btn" style="--c:#0284c7">View plans →</span>
        <div class="rm-row rm-plan"><span>₹10L cover</span><b>₹7,620/yr</b></div>
      </div>
    </div>
  </div>`,

  'travel-booking-app': () => `<div class="rm rm--stage" style="--stage:linear-gradient(135deg,#9a3412,#fb7185)">
    <div class="rm-phone" style="left:10%;top:6%">
      <div class="rm-search rm-search--ph">Goa · 12–15 Dec · 2 guests</div>
      <div class="rm-card rm-hotel"><div class="rm-photo">${shot.beach()}<i class="rm-like">♥</i></div>
        <b>Seaside Villa, Calangute</b><small><em class="rm-star">★ 4.7</em> · 860 reviews · 200 m to beach</small>
        <div class="rm-row"><span><b>₹4,299</b><small>/night</small></span>${pill('Free cancellation', GREEN)}</div>
      </div>
      <span class="rm-btn" style="--c:#ea580c">Book now</span>
    </div>
    <div class="rm-phone" style="left:52%;top:14%">
      <div class="rm-ok"><i>✓</i><b>Trip confirmed</b><small>PNR X7K2LM · 2 travellers</small></div>
      <div class="rm-card rm-flight"><div class="rm-row"><b>BLR</b><small>✈ Non-stop · 1h 15m</small><b>GOI</b></div><div class="rm-row"><small>06:10</small><small>07:25</small></div></div>
      <div class="rm-card rm-flight"><div class="rm-row"><b>Check-in</b><small>Fri 12 Dec, 2 PM</small></div><div class="rm-row"><small>Seaside Villa</small><small>3 nights</small></div></div>
    </div>
    <div class="rm-note" style="right:4%;top:5%">📉 Price drop: −₹800 on your trip</div>
  </div>`,

  'saas-website': () => `<div class="rm rm--dark rm--saas">
    ${url('invoicely.app')}
    <div class="rm-row rm-nav"><b class="rm-logo">Invoicely</b><span>Product</span><span>Pricing</span><span>Customers</span><span class="rm-btn" style="--c:#7c5cff">Start free</span></div>
    <div class="rm-center">
      ${pill('New · GST e-invoicing is live', '#a78bfa')}
      <h4>Get paid <em>2× faster</em></h4>
      <p>GST-ready invoices, UPI collection and WhatsApp reminders that chase dues for you.</p>
      <div class="rm-row rm-ctas"><span class="rm-btn" style="--c:#7c5cff">Start 14-day free trial</span><span class="rm-btn rm-btn--ghost">Book a demo</span></div>
      <small class="rm-k">No credit card · Set up in 5 minutes</small>
    </div>
    <div class="rm-card rm-shot">
      <div class="rm-row"><b>Invoice #INV-2041</b>${pill('Paid via UPI', GREEN)}</div>
      <div class="rm-row"><small>Sharma Traders · Due 12 Dec</small><b>₹48,000</b></div>
      <div class="rm-bar"><i style="width:100%"></i></div>
    </div>
  </div>`,

  'ecommerce-app': () => `<div class="rm rm--stage" style="--stage:linear-gradient(135deg,#7c2d12,#f59e0b)">
    <div class="rm-phone" style="left:10%;top:6%">
      <div class="rm-row rm-ph-top"><b class="rm-logo">Kalaa</b><span>🛍 <i class="rm-badge">2</i></span></div>
      <div class="rm-search rm-search--ph">Search kurtas, sarees…</div>
      <div class="rm-banner">Festive sale<b>Up to 50% off</b></div>
      <div class="rm-prods">${[['#b91c1c', '₹799'], ['#1d4ed8', '₹649'], ['#047857', '₹899'], ['#a21caf', '₹1,099']].map(([c, p]) => `<div><span class="rm-photo">${shot.kurta(c)}</span><b>${p}</b></div>`).join('')}</div>
    </div>
    <div class="rm-phone" style="left:52%;top:14%">
      <div class="rm-photo rm-photo--big" style="background:#fee2e2">${shot.kurta('#b91c1c')}</div>
      <b class="rm-ph-name">Cotton Block-print Kurta</b>
      <div class="rm-row rm-price"><b>₹799</b><s>₹1,599</s><em class="up">50% off</em></div>
      <div class="rm-sizes">${['S', 'M', 'L', 'XL'].map((s) => `<span class="${s === 'M' ? 'is-on' : ''}">${s}</span>`).join('')}</div>
      <small class="rm-k">🚚 Free delivery by Friday · COD available</small>
      <span class="rm-btn" style="--c:#c2410c">Add to bag</span>
    </div>
  </div>`,

  'real-estate-portal': () => `<div class="rm rm--light rm--re">
    ${url('homesquare.in')}
    <div class="rm-row rm-top"><b class="rm-logo">HomeSquare</b><span class="rm-search">3 BHK in Whitefield, Bengaluru</span><span class="rm-btn" style="--c:#0284c7">Search</span></div>
    <div class="rm-chips rm-chips--wrap rm-filters"><span class="is-on">Ready to move</span><span class="is-on">₹80L – ₹1.5 Cr</span><span>Gated society</span><span>Near metro</span></div>
    <div class="rm-split rm-split--re">
      <div class="rm-listings">
        ${[['₹1.2 Cr', 'Palm Grove Residences', '3 BHK · 1,650 sq ft · 9th floor', '#0369a1'], ['₹96 L', 'Lakeview Heights', '3 BHK · 1,420 sq ft · East facing', '#7c3aed']].map(([p, n, d, c]) => `<div class="rm-card rm-listing"><span class="rm-photo">${shot.tower(c)}</span><span><b>${p}</b><strong>${n}</strong><small>${d}</small><em class="rm-btn" style="--c:#0284c7">Schedule site visit</em></span></div>`).join('')}
      </div>
      <div class="rm-map">${[['₹1.2Cr', 30, 28], ['₹96L', 62, 50], ['₹1.4Cr', 40, 70]].map(([p, x, y], i) => `<i class="${i === 0 ? 'is-on' : ''}" style="left:${x}%;top:${y}%">${p}</i>`).join('')}</div>
    </div>
  </div>`,

  'analytics-platform': () => `<div class="rm rm--dark rm--an">
    <div class="rm-row rm-top"><b class="rm-logo">Insights</b><span class="rm-k">Last 30 days ▾</span>${ava('NC', '#10b981')}</div>
    <div class="rm-kpis rm-kpis--4">
      ${[['Revenue', '₹18.4L', '↑ 12.4%'], ['Orders', '3,214', '↑ 8.1%'], ['Conversion', '3.8%', '↑ 0.6 pt'], ['Avg order', '₹573', '↑ 4%']].map(([k, v, d]) => `<div class="rm-card"><small class="rm-k">${k}</small><strong>${v}</strong><em class="up">${d}</em></div>`).join('')}
    </div>
    <div class="rm-split rm-split--an">
      <div class="rm-card rm-bars"><small class="rm-k">Revenue by week</small><div>${[38, 46, 41, 55, 52, 63, 70, 84].map((h, i) => `<i style="--h:${h}%"><small>W${i + 1}</small></i>`).join('')}</div></div>
      <div class="rm-card rm-chan"><small class="rm-k">Top channels</small>${[['Google', 42], ['Instagram', 28], ['WhatsApp', 18], ['Direct', 12]].map(([n, p]) => `<div><span>${n}<b>${p}%</b></span><i style="--p:${p / 42}"></i></div>`).join('')}</div>
    </div>
  </div>`,

  'restaurant-ordering': () => `<div class="rm rm--stage" style="--stage:linear-gradient(135deg,#713f12,#eab308)">
    <div class="rm-phone" style="left:10%;top:6%">
      <p class="rm-ph-hd">Spice Route<small>Table 7 · Scan &amp; order</small></p>
      <div class="rm-chips">${['Starters', 'Mains', 'Breads'].map((c, i) => `<span class="${i === 0 ? 'is-on' : ''}">${c}</span>`).join('')}</div>
      ${[['Paneer Tikka', '₹280', true, '#ea580c', '+ Add'], ['Chicken 65', '₹320', false, '#b91c1c', '− 1 +'], ['Hara Bhara Kebab', '₹240', true, '#15803d', '+ Add']].map(([n, p, veg, c, a]) => `<div class="rm-row rm-dish"><span class="rm-dish__img">${shot.dish(c)}</span><span><i class="rm-veg${veg ? '' : ' is-non'}"></i><b>${n}</b><small>${p}</small></span><em>${a}</em></div>`).join('')}
      <div class="rm-cart"><span>2 items · ₹600</span><b>View order →</b></div>
    </div>
    <div class="rm-kot rm-card" style="left:52%;top:16%">
      <div class="rm-row"><b>KOT #318</b>${pill('New', '#dc2626')}</div>
      <small class="rm-k">Table 7 · 2 min ago · UPI paid</small>
      <p>1 × Chicken 65</p><p>1 × Paneer Tikka</p><p class="rm-k">Less spicy, please</p>
      <span class="rm-btn" style="--c:#16a34a">Mark ready</span>
    </div>
    <div class="rm-note" style="right:4%;top:5%">🔔 Order sent to kitchen</div>
  </div>`,
};
