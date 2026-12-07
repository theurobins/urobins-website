// The home page's five stage cards, each with a scene a founder recognises: a one-page plan from a
// free idea session (Validate); an online store taking a UPI order (Build); a release going live and a
// sale-day traffic spike absorbed (Launch); a business climbing to #1 on a "near me" search (Grow); an
// Instagram lead answered on WhatsApp and won (Convert). Sample brands and data throughout. home.js
// loads this module as the section comes near; the loops only run while the section is on screen.
// Phones get a numbered index instead.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { revealRise } from './reveal.js';
import { PHONE } from './breakpoints.js';

// main.js used to register the plugin for the whole home page; this module now loads on its own
gsap.registerPlugin(ScrollTrigger);

// loops rewrite counters every frame: only touch the DOM when the text actually changes
const setText = (el, v) => { v = String(v); if (el.textContent !== v) el.textContent = v; };
const lines = (ws) => ws.map((w) => `<s style="--w:${w}"></s>`).join('');
// the store in the Web & Mobile card: a sample shop on yourbrand.in (a placeholder name, not a client)
const PRODUCTS = [
  { name: 'Saffron Glow Serum', art: 'serum', c1: '#ea580c', c2: '#fdba74', bg: '#fde7d3', rate: '4.8', reviews: '2.1k', price: '₹449', was: '₹649', off: '31% off', badge: 'Bestseller' },
  { name: 'Aloe Daily Gel', art: 'jar', c1: '#15803d', c2: '#bbf7d0', bg: '#dcf3e5', rate: '4.7', reviews: '986', price: '₹299', was: '₹399', off: '25% off' },
  { name: 'SPF 50 Sunscreen', art: 'tube', c1: '#6d28d9', c2: '#ddd6fe', bg: '#ebe5ff', rate: '4.9', reviews: '3.4k', price: '₹399', was: '₹549', off: '27% off', badge: 'New' },
];
// simple product shots: a dropper bottle, a jar, a tube
const art = (kind, c1, c2) => {
  const body = {
    serum: `<rect x="17" y="2" width="6" height="9" rx="2" fill="#1c1917"/><rect x="15" y="10" width="10" height="5" rx="1.5" fill="#44403c"/><rect x="9" y="15" width="22" height="33" rx="6" fill="${c1}"/><rect x="13" y="25" width="14" height="12" rx="2" fill="${c2}" opacity=".9"/>`,
    jar: `<rect x="7" y="16" width="26" height="8" rx="3" fill="#1c1917"/><rect x="5" y="23" width="30" height="24" rx="7" fill="${c1}"/><rect x="11" y="30" width="18" height="10" rx="2" fill="${c2}" opacity=".9"/>`,
    tube: `<path d="M11 6h18l-3 34H14z" fill="${c1}"/><rect x="13" y="40" width="14" height="8" rx="2" fill="#1c1917"/><rect x="14" y="14" width="12" height="14" rx="2" fill="${c2}" opacity=".9"/>`,
  }[kind];
  return `<svg class="prod__art" viewBox="0 0 40 50" aria-hidden="true">${body}</svg>`;
};

// the sample plan in the Validate card
const PLAN_ROWS = [
  ['Who it is for', 'Clinics with 2 to 5 doctors that book on WhatsApp'],
  ['Smallest version', 'Online slots, WhatsApp reminders, a patient list'],
  ['Leave for later', 'Video consults and insurance claims'],
  ['Biggest risk', 'Front-desk staff keep using the paper register'],
  ['Budget and time', '₹3L–₹6L + GST · about 6 weeks'],
];

const scenes = {
  // --- Validate: a free idea session's written plan, its rows checked off and a verdict stamped ---
  plan: () => `<div class="scene scene--plan">
    <div class="doc">
      <div class="doc__hd"><b>One-page plan</b><span class="sample-pill" title="An illustrative plan, not client data">Sample</span></div>
      <p class="doc__name">Clinic booking app<small>Free idea session · 45 min</small></p>
      <ul class="doc__rows">${PLAN_ROWS.map(([k, v]) => `<li class="doc__row"><i class="doc__tick"></i><div><b>${k}</b><span>${v}</span></div></li>`).join('')}</ul>
      <div class="doc__verdict"><span class="doc__stamp">Go: build it small</span><p>Test with three clinics before adding video consults.</p></div>
    </div>
    <div class="cal"><p class="cal__k">Free idea session</p><b>Tue, 11:00–11:45</b><span>Video call · a strategist and an engineer</span><div class="cal__who"><i>You</i><i>UR</i></div></div>
    <div class="remind plan__sent"><i>📄</i><div><b>Your plan is ready</b><span>Within 48 hours of the call, yours to keep</span></div></div>
  </div>`,
  apps: () => `<div class="scene scene--apps">
    <div class="shop">
      <div class="shop__bar"><i></i><i></i><i></i><span class="shop__url"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>yourbrand.in</span></div>
      <p class="shop__note">Free delivery over ₹499 · COD available · Easy returns</p>
      <div class="shop__nav"><b class="shop__logo">YourBrand</b><span>Shop</span><span>Bestsellers</span><span>Combos</span><span class="shop__cart"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1.2 12H6.2z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg><em class="shop__count">1</em></span></div>
      <div class="shop__hero"><div class="shop__hero-copy"><small>Winter sale</small><strong>Flat 30% off bestsellers</strong><span class="shop__btn">Shop now</span></div>
        <span class="shop__timer">Ends in <em class="shop__clock">02:14:36</em></span>${art('serum', '#fde68a', '#fff7ed')}</div>
      <div class="shop__grid">${PRODUCTS.map((p, i) => `<div class="prod"><div class="prod__img" style="--bg:${p.bg}">${art(p.art, p.c1, p.c2)}${p.badge ? `<b class="prod__badge">${p.badge}</b>` : ''}</div>` +
        `<p class="prod__name">${p.name}</p><p class="prod__rate">★ ${p.rate} <span>(${p.reviews})</span></p>` +
        `<p class="prod__price"><strong>${p.price}</strong><s>${p.was}</s><em>${p.off}</em></p><span class="prod__add${i === 0 ? ' prod__add--go' : ''}"></span></div>`).join('')}</div>
      <svg class="shop__cursor" viewBox="0 0 24 24"><path d="M5 3l13 8-6 1.5L9 19z" fill="#fff" stroke="#111" stroke-width="1.5" stroke-linejoin="round"/></svg>
      <i class="shop__fly"></i>
    </div>
    <div class="sales"><span class="sales__k">Today's sales</span><strong class="sales__v">₹47,362</strong><span class="sales__up">↑ 32%</span>
      <svg class="sales__spark" viewBox="0 0 200 30" preserveAspectRatio="none"><path d="M2 26 L 24 22 L 46 24 L 68 16 L 90 18 L 112 11 L 134 14 L 156 7 L 178 9 L 198 3"/></svg>
      <span class="sales__n"><b class="sales__orders">126</b> orders · 41% via UPI</span></div>
    <div class="phone2"><div class="phone2__screen">
      <div class="pay">
        <p class="pay__hd"><span>‹</span>Checkout<em>🔒 Secure</em></p>
        <div class="pay__item"><i class="pay__thumb">${art('serum', '#ea580c', '#fdba74')}</i><div><strong>Saffron Glow Serum</strong><span>Qty 2 · 30 ml</span></div><b>₹898</b></div>
        <div class="pay__addr"><small>Deliver to</small>Priya · Indiranagar, 560038<em>Arrives Thursday</em></div>
        <dl class="pay__bill"><div><dt>Subtotal</dt><dd>₹1,298</dd></div><div><dt>Sale discount</dt><dd class="is-green">−₹400</dd></div><div><dt>Delivery</dt><dd class="is-green">FREE</dd></div><div class="pay__total"><dt>Total</dt><dd>₹898</dd></div></dl>
        <p class="pay__k">Pay with UPI</p>
        <div class="pay__upi"><span class="is-on">GPay</span><span>PhonePe</span><span>Paytm</span></div>
        <span class="pay__btn"><em class="pay__label">Pay ₹898</em><i class="pay__spin"></i></span>
      </div>
      <div class="done">
        <svg class="done__check" viewBox="0 0 62 62"><circle cx="31" cy="31" r="31"/><path d="M19 32l8 8 16-17"/></svg>
        <strong>Order placed!</strong><span>#YB-4822 · ₹898 paid via UPI</span>
        <div class="done__track"><span>Confirmed</span><span>Packed</span><span>Shipped</span><span>Delivered</span></div>
        <em>Arriving Thursday, 4 Dec</em><span class="done__btn">Track order</span>
      </div>
    </div></div>
    <div class="toast"><i>₹</i><div><strong>New order #4822</strong><span>₹898 · UPI · Bengaluru</span></div></div>
  </div>`,
  // --- Development & Cloud: a pull request merged, its pipeline running, the release going live and the
  // site's monitor handling a sale-day traffic spike by scaling out ---
  dev: () => `<div class="scene scene--dev">
    <div class="ci">
      <div class="ci__hd"><svg viewBox="0 0 24 24"><circle cx="6" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="8" r="2.2"/><path d="M6 7.2v9.6M18 10.2c0 4-6 3-11 6.8"/></svg><b>yourbrand / store</b><span class="ci__pr">PR #142</span></div>
      <div class="ci__merge"><i>✓</i><span><b>feat: UPI checkout</b> merged into main</span></div>
      <ul class="ci__steps">${[['Build', '42s'], ['Run 318 tests', '1m 06s'], ['Security scan', '18s'], ['Deploy to production', '24s']].map(([n, t]) => `<li class="ci__step"><i class="ci__ic"></i><span>${n}</span><em>${t}</em></li>`).join('')}</ul>
      <div class="ci__live"><i></i>Live on yourbrand.in · v2.14 · zero downtime</div>
    </div>
    <div class="mon">
      <div class="mon__hd"><b>yourbrand.in</b><span class="mon__ok"><i></i>All systems normal</span></div>
      <div class="mon__kpis"><div><small>Uptime · 90 days</small><strong>99.99%</strong></div><div><small>Response time</small><strong><span class="mon__ms">182</span> ms</strong></div></div>
      <div class="mon__bars">${Array.from({ length: 45 }, (_, i) => `<i${i === 31 ? ' class="is-warn"' : ''}></i>`).join('')}</div>
      <div class="mon__servers"><span>Servers</span><b class="mon__n">2</b><span class="mon__rack">${Array.from({ length: 6 }, (_, i) => `<i${i < 2 ? ' class="is-on"' : ''}></i>`).join('')}</span></div>
    </div>
    <div class="backup"><i>✓</i>Nightly backup · 03:00 · 2.4 GB</div>
    <div class="alert"><i>⚡</i><div><b>Sale-day traffic: 12× normal</b><span>Auto-scaled 2 → 6 servers · checkout still fast</span></div></div>
  </div>`,
  // --- CRM & Automation: an Instagram lead lands on the board, gets an instant WhatsApp reply, a
  // reminder goes to the salesperson, the site visit is booked and the deal is won ---
  crm: () => {
    const card = (name, need, src, c, val, by) => `<div class="lead"><b>${name}</b><small>${need}</small><div class="lead__ft"><span class="src" style="--c:${c}">${src}</span><em>${val}</em></div></div>`;
    const col = (name, n, cards, extra = '') => `<div class="bcol${extra}"><p class="bcol__hd">${name}<i>${n}</i></p><div class="slot"></div>${cards}</div>`;
    return `<div class="scene scene--crm">
    <div class="board">
      <div class="board__hd"><b>Sales pipeline</b><span>Won this month <b class="board__won">₹3.6 Cr</b></span></div>
      <div class="board__cols">
        ${col('New lead', 6, card('Amit Verma', '2 BHK · Sarjapur', 'JustDial', '#2563eb', '₹68L'))}
        ${col('Contacted', 9, card('Sneha Iyer', '3 BHK · Hebbal', 'Google', '#ea4335', '₹1.1Cr'))}
        ${col('Site visit', 5, card('Karan Mehta', 'Villa · Devanahalli', 'Website', '#7c3aed', '₹2.4Cr'))}
        ${col('Won', 4, card('Divya Nair', '2 BHK · Whitefield', 'Referral', '#16a34a', '₹82L'), ' bcol--won')}
      </div>
      <div class="lead lead--live"><i class="lead__new">New</i><b>Priya Sharma</b><small>3 BHK · Whitefield</small><div class="lead__ft"><span class="src" style="--c:#db2777">Instagram</span><em>₹1.2Cr</em></div></div>
    </div>
    <div class="wa">
      <div class="wa__hd"><i>YB</i><div><b>YourBrand Realty</b><small>Business account</small></div></div>
      <div class="wa__body">
        <p class="msg msg--in">Hi, is the 3 BHK in Whitefield still available?<small>10:41</small></p>
        <p class="wa__typing"><i></i><i></i><i></i></p>
        <p class="msg msg--out"><span class="msg__auto">⚡ Sent automatically</span>Hi Priya 👋 Yes! Here's the brochure and price list 📄 When would you like to visit?<small>10:41 <b>✓✓</b></small></p>
        <p class="wa__quick"><span>Sat 11 AM</span><span>Sun 4 PM</span></p>
        <p class="msg msg--in msg--pick">Sat 11 AM 👍<small>10:43</small></p>
      </div>
    </div>
    <div class="remind"><i>⏰</i><div><b>Reminder for Rahul</b><span>Call Priya Sharma today at 5:00 PM</span></div></div>
  </div>`;
  },
  // --- SEO & Marketing: someone searches "bakery near me", the business climbs to #1 in the map
  // pack, and calls, directions and enquiries count up. A sample, badged as one ---
  seo: () => `<div class="scene scene--seo">
    <div class="serp">
      <div class="serp__q"><svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg><span class="serp__qt"></span><i class="serp__caret"></i></div>
      <div class="serp__tabs"><span class="is-on">All</span><span>Maps</span><span>Images</span><span>Shopping</span></div>
      <div class="serp__res">
        <div class="serp__ad"><small>Sponsored · yourbrand.in</small><b>YourBrand Bakery: Order Cakes Online</b><span>Same-day delivery · Eggless options · From ₹499</span></div>
        <div class="pack">
          <div class="pack__map"><i style="left:22%;top:30%"></i><i style="left:55%;top:52%"></i><i class="is-you" style="left:76%;top:24%"></i></div>
          <div class="pack__list">
            ${[['Daily Bread Co.', '4.4', '210', 'Bakery · Open till 9 PM', ''], ['Crumb &amp; Co.', '4.3', '96', 'Cake shop · Open till 10 PM', ''], ['YourBrand Bakery', '4.8', '312', 'Bakery · Open now · Delivery', ' biz--you']]
              .map(([n, r, c, t, x]) => `<div class="biz${x}"><div class="biz__info"><b>${n}${x ? ' <em class="biz__tag">#1</em>' : ''}</b><small><span class="stars">★ ${r}</span> (${c}) · ${t}</small></div><div class="biz__btns"><span>Call</span><span>Directions</span></div></div>`).join('')}
          </div>
        </div>
      </div>
    </div>
    <div class="leads">
      <div class="leads__hd"><b>This month</b><span class="sample-pill" title="An illustrative dashboard, not client data">Sample view</span></div>
      ${[['📞 Calls from Google', 142], ['🧭 Direction requests', 318], ['💬 Website enquiries', 96]].map(([k, v]) => `<div class="leads__row"><span>${k}</span><b class="ct" data-to="${v}">${v}</b></div>`).join('')}
      <div class="leads__row"><span>💰 Cost per lead</span><b>₹38</b></div>
      <div class="leads__bars">${[22, 30, 38, 52, 70, 100].map((h) => `<i style="--h:${h}%"></i>`).join('')}</div>
      <div class="leads__months"><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span></div>
    </div>
    <div class="callt"><i>📞</i><div><b>New call from Google Maps</b><span>“Do you have eggless cakes today?”</span></div></div>
  </div>`,
};

// Phones get an index instead of the cards: numbered rows that open one at a time onto the copy, the
// card's animated scene (drawn at its design size and scaled to the row) and chips.
// the phone rows draw each scene at this design width, then scale it to fit
const SCENE_W = 500;
const INDEX = {
  plan: { chips: ['Free idea session', 'One-page plan', 'Validation sprint', 'Pitch decks'] },
  apps: { chips: ['E-commerce', 'UPI & COD', 'iOS & Android', 'Order tracking', 'Web apps'] },
  dev: { chips: ['Zero-downtime deploys', 'Auto-scaling', 'Nightly backups', 'AWS', 'Google Cloud'] },
  crm: { chips: ['Instagram & Google leads', 'WhatsApp automation', 'Reminders', 'Pipeline reports'] },
  seo: { chips: ['Google Maps ranking', 'Technical SEO', 'Google & Meta ads', 'Lead reporting'] },
};

function buildIndex(section, cards) {
  section.classList.add('caps--index');
  const items = cards.map((card, i) => {
    const data = INDEX[card.dataset.cap] || { chips: [] };
    const tag = card.querySelector('.tag'), title = card.querySelector('.cap__title'), text = card.querySelector('.cap__text');
    const more = card.querySelector('.cap__more');
    const ic = tag ? tag.querySelector('.tag__ic').outerHTML : '';
    // the row's number column already shows "01": the label keeps only the stage name
    const kind = tag ? tag.textContent.trim().replace(/^\d+\s*·\s*/, '') : '';
    const n = String(i + 1).padStart(2, '0');
    const visual = card.querySelector('.cap__visual');
    tag && tag.remove();
    // the accordion pattern: the heading keeps its level and wraps the button
    title.innerHTML = `<button class="cap__head" type="button" id="cap-h-${n}" aria-expanded="false" aria-controls="cap-p-${n}">` +
      `<span class="cap__num">${n}</span><span class="cap__name"><span class="cap__kind">${ic}${kind}</span><span class="cap__label">${title.innerHTML}</span></span>` +
      `<span class="cap__plus" aria-hidden="true"></span></button>`;
    const panel = document.createElement('div');
    panel.className = 'cap__panel';
    panel.id = `cap-p-${n}`;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-labelledby', `cap-h-${n}`);
    panel.innerHTML = `<div class="cap__inner"></div>`;
    const inner = panel.firstChild;
    inner.append(text);
    // the desktop scene, drawn at a fixed design size and scaled to the row's width (fit() below)
    const stage = document.createElement('div');
    stage.className = 'cap__stage';
    stage.append(visual);
    inner.append(stage);
    inner.insertAdjacentHTML('beforeend', `<ul class="cap__chips">${data.chips.map((c) => `<li>${c}</li>`).join('')}</ul>`);
    // the links to the service pages close the open row
    if (more) inner.append(more);
    title.after(panel);
    return { card, btn: title.querySelector('button') };
  });

  // one row open at a time; the page below changes height, so the triggers under it are measured
  // again once the rows have settled. A row closing above the tapped one would pull it up from under
  // the finger, so the scroll follows the tapped header through the 0.7s change and it stays put
  let rt = 0, hold = null;
  const open = (item) => {
    const top0 = item.btn.getBoundingClientRect().top;
    items.forEach((it) => {
      const on = it === item && !it.card.classList.contains('is-open');
      it.card.classList.toggle('is-open', on);
      it.btn.setAttribute('aria-expanded', String(on));
      // closed rows leave the accessibility tree (inert) as they fold
      it.card.querySelector('.cap__panel').inert = !on;
    });
    if (hold) gsap.ticker.remove(hold);
    const until = performance.now() + 800;
    hold = () => {
      const d = item.btn.getBoundingClientRect().top - top0;
      if (Math.abs(d) >= 0.5) window.scrollBy(0, d);
      if (performance.now() > until) { gsap.ticker.remove(hold); hold = null; }
    };
    gsap.ticker.add(hold);
    clearTimeout(rt);
    rt = setTimeout(() => ScrollTrigger.refresh(), 760);
  };
  items.forEach((it) => it.btn.addEventListener('click', () => open(it)));
  // the first row starts open, so the index shows what a row holds
  items.forEach((it, i) => { it.card.querySelector('.cap__panel').inert = i > 0; });
  items[0].card.classList.add('is-open');
  items[0].btn.setAttribute('aria-expanded', 'true');
  // scale each scene from its design width to the row's width
  const stages = [...section.querySelectorAll('.cap__stage')];
  const fit = () => stages.forEach((st) => st.style.setProperty('--s', Math.min(1, st.clientWidth / SCENE_W).toFixed(4)));
  fit();
  window.addEventListener('resize', fit);
  return () => {
    clearTimeout(rt);
    if (hold) gsap.ticker.remove(hold);
    window.removeEventListener('resize', fit);
  };
}

export function initCapabilities({ reduced, reveal = true }) {
  const section = document.querySelector('.caps');
  if (!section) return { resize() { } };
  const cards = [...section.querySelectorAll('.cap')];
  // phones get the index, everything wider the cards with their scenes. Crossing the breakpoint
  // either way (a window resized, devtools' device mode toggled) tears one down and builds the other
  // from the cards' original markup, so a desktop never keeps the phone index
  const markup = cards.map((c) => c.innerHTML);
  const narrow = window.matchMedia(PHONE);
  let teardown = null, first = true;
  const build = () => {
    if (teardown) {
      teardown();
      cards.forEach((c, i) => { c.innerHTML = markup[i]; c.classList.remove('is-open'); });
      section.classList.remove('caps--index', 'is-live');
    }
    if (narrow.matches) {
      const index = buildIndex(section, cards), loops = buildScenes(section, cards, reduced);
      teardown = () => { loops(); index(); };
      if (first && reveal) revealRise(cards, { trigger: section.querySelector('.caps__grid'), start: 'top 86%', y: 24, stagger: 0.08 });
    } else {
      teardown = buildScenes(section, cards, reduced);
      if (first && reveal) revealRise(cards, { trigger: section, start: 'top 72%', stagger: 0.12 });
    }
    first = false;
  };
  build();
  narrow.addEventListener('change', build);
  return { resize() { } };
}

// the cards' scenes and their loops, which only run while the section is on screen; returns their teardown
function buildScenes(section, cards, reduced) {
  cards.forEach((c) => { c.querySelector('.cap__visual').innerHTML = (scenes[c.dataset.cap] || (() => ''))(); });
  const loops = [];
  let live = null;
  const teardown = () => {
    loops.forEach((l) => l.kill());
    loops.length = 0;
    if (live) live.kill();
  };
  const q = (s) => section.querySelector(s);
  const qa = (s) => [...section.querySelectorAll(s)];
  if (reduced) {
    // rest states
    q('.prod__add--go')?.classList.add('is-added');
    q('.shop__count') && (q('.shop__count').textContent = '2');
    q('.sales__v') && (q('.sales__v').textContent = '₹48,260');
    q('.sales__orders') && (q('.sales__orders').textContent = '127');
    gsap.set(q('.sales'), { opacity: 1 });
    gsap.set(q('.toast'), { opacity: 1 });
    // dev: released and scaled; crm: the chat and the won deal; seo: the query, #1 and the counts
    qa('.ci__step').forEach((s) => s.classList.add('is-done'));
    gsap.set([q('.ci__live'), q('.alert')], { opacity: 1 });
    q('.mon__n') && (q('.mon__n').textContent = '6');
    qa('.mon__rack i').forEach((i) => i.classList.add('is-on'));
    gsap.set(qa('.msg, .wa__quick'), { opacity: 1 });
    q('.serp__qt') && (q('.serp__qt').textContent = 'bakery near me');
    q('.biz--you')?.classList.add('is-top');
    gsap.set(q('.lead--live'), { opacity: 0 });
    // plan: every row checked, the verdict stamped
    qa('.doc__row').forEach((r) => r.classList.add('is-done'));
    gsap.set([q('.doc__stamp'), q('.plan__sent')], { opacity: 1 });
    return teardown;
  }

  // --- plan: the session is booked, the plan's rows are checked one by one, the verdict is stamped and
  // the founder is told the plan is theirs ---
  const doc = q('.doc');
  if (doc) {
    const rows = qa('.doc__row'), stamp = q('.doc__stamp'), sent = q('.plan__sent'), cal = q('.cal');
    const reset = () => {
      rows.forEach((r) => r.classList.remove('is-done'));
      gsap.set(stamp, { opacity: 0, scale: 1.5, rotate: -14 });
      gsap.set(sent, { opacity: 0 });
      gsap.set(cal, { opacity: 0, y: 14 });
    };
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4, onRepeat: reset });
    tl.call(reset, null, 0)
      .to(cal, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.6)' }, 0.3);
    rows.forEach((r, i) => tl.call(() => r.classList.add('is-done'), null, 1.3 + i * 0.55));
    tl.to(stamp, { opacity: 1, scale: 1, rotate: -6, duration: 0.45, ease: 'back.out(2.4)' }, 4.4)
      .fromTo(sent, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.6)', immediateRender: false }, 5.3)
      .to(sent, { opacity: 0, y: 8, duration: 0.4 }, 8.4)
      .to(cal, { opacity: 0, duration: 0.4 }, 9.0)
      .set({}, {}, 9.8);
    loops.push(tl);
  }

  // --- product scene: a shopper adds the bestseller to the cart, pays ₹898 by UPI on the phone, the
  // order is placed, and the owner's sales widget and a new-order toast tick up. The sale timer counts down ---
  const shop = q('.shop');
  if (shop) {
    const cursor = q('.shop__cursor'), fly = q('.shop__fly'), add = q('.prod__add--go'), count = q('.shop__count');
    const payBtn = q('.pay__btn'), done = q('.done'), check = q('.done__check path'), toast = q('.toast');
    const sales = q('.sales'), salesV = q('.sales__v'), orders = q('.sales__orders'), clock = q('.shop__clock');
    // positions inside the store, measured when each loop starts (the card can change size)
    const at = (el, fx = 0.5, fy = 0.5) => {
      const r = el.getBoundingClientRect(), o = shop.getBoundingClientRect(), k = o.width / shop.offsetWidth || 1;
      return { x: (r.left - o.left + r.width * fx) / k, y: (r.top - o.top + r.height * fy) / k };
    };
    const sale = { v: 47362, n: 126 };
    const paint = () => { setText(salesV, `₹${Math.round(sale.v).toLocaleString('en-IN')}`); setText(orders, Math.round(sale.n)); };
    const reset = () => {
      add.classList.remove('is-added');
      payBtn.classList.remove('is-busy');
      count.textContent = '1';
      sale.v = 47362; sale.n = 126; paint();
      gsap.set(done, { autoAlpha: 0, y: 20 });
      gsap.set(check, { strokeDashoffset: 40 });
      gsap.set([toast, sales], { opacity: 0 });
      const from = { x: shop.offsetWidth * 0.72, y: shop.offsetHeight * 1.02 };
      gsap.set(cursor, { x: from.x, y: from.y, opacity: 0, scale: 1 });
    };
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.6, onRepeat: reset });
    tl.call(reset, null, 0)
      .to(cursor, { opacity: 1, duration: 0.3 }, 0.3)
      .to(cursor, { duration: 1.1, ease: 'power2.inOut', x: () => at(add, 0.55, 0.45).x, y: () => at(add, 0.55, 0.45).y }, 0.35)
      .to(cursor, { scale: 0.82, duration: 0.12, yoyo: true, repeat: 1, transformOrigin: '20% 15%' }, 1.5)
      .to(add, { scale: 0.93, duration: 0.12, yoyo: true, repeat: 1 }, 1.5)
      .call(() => add.classList.add('is-added'), null, 1.62)
      .fromTo(fly, { opacity: 1, x: () => at(add).x, y: () => at(add).y, scale: 1 }, { duration: 0.75, ease: 'power1.in', x: () => at(count).x, y: () => at(count).y, scale: 0.6, immediateRender: false }, 1.7)
      .set(fly, { opacity: 0 }, 2.45)
      .call(() => { count.textContent = '2'; }, null, 2.45)
      .fromTo(count, { scale: 1.6 }, { scale: 1, duration: 0.5, ease: 'back.out(3)', immediateRender: false }, 2.45)
      .to(cursor, { opacity: 0, duration: 0.4 }, 2.9)
      // the phone: pay by UPI
      .to(payBtn, { scale: 0.95, duration: 0.12, yoyo: true, repeat: 1 }, 3.1)
      .call(() => payBtn.classList.add('is-busy'), null, 3.25)
      .to(done, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out' }, 4.4)
      .fromTo(done.querySelector('.done__check'), { scale: 0.4 }, { scale: 1, duration: 0.6, ease: 'back.out(2.2)', transformOrigin: '50% 50%' }, 4.45)
      .to(check, { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }, 4.8)
      // the owner sees it land
      .fromTo(toast, { x: 40, y: -10, opacity: 0, scale: 0.9 }, { x: 0, y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.6)', immediateRender: false }, 4.9)
      .fromTo(sales, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', immediateRender: false }, 5.3)
      .to(sale, { v: 48260, n: 127, duration: 1.2, ease: 'power2.out', onUpdate: paint }, 5.7)
      .to(toast, { x: 24, opacity: 0, duration: 0.5, ease: 'power2.in' }, 8.2)
      .to(sales, { y: 16, opacity: 0, duration: 0.5, ease: 'power2.in' }, 8.9)
      .to(done, { autoAlpha: 0, duration: 0.5 }, 9.4)
      .set({}, {}, 10);
    loops.push(tl);
    // the sale countdown ticks once a second
    let left = 2 * 3600 + 14 * 60 + 36;
    const two = (n) => String(n).padStart(2, '0');
    loops.push(gsap.timeline({ repeat: -1 }).call(() => {
      left = left > 0 ? left - 1 : 2 * 3600 + 14 * 60 + 36;
      setText(clock, `${two(Math.floor(left / 3600))}:${two(Math.floor(left / 60) % 60)}:${two(left % 60)}`);
    }, null, 1));
  }

  // --- dev: the pipeline runs step by step, the release goes live, then a sale-day spike is absorbed
  // by scaling out from 2 to 6 servers while the response time barely moves ---
  const ci = q('.ci');
  if (ci) {
    const steps = qa('.ci__step'), live = q('.ci__live'), alert = q('.alert'), n = q('.mon__n'), ms = q('.mon__ms');
    const rack = qa('.mon__rack i');
    const srv = { v: 2, ms: 182 };
    const paint = () => {
      const k = Math.round(srv.v);
      setText(n, k);
      setText(ms, Math.round(srv.ms));
      rack.forEach((r, i) => r.classList.toggle('is-on', i < k));
    };
    const reset = () => {
      steps.forEach((st) => st.classList.remove('is-run', 'is-done'));
      gsap.set([live, alert], { opacity: 0 });
      srv.v = 2; srv.ms = 182; paint();
    };
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4, onRepeat: reset });
    tl.call(reset, null, 0);
    steps.forEach((st, i) => {
      tl.call(() => st.classList.add('is-run'), null, 0.5 + i * 1.05)
        .call(() => { st.classList.remove('is-run'); st.classList.add('is-done'); }, null, 1.35 + i * 1.05);
    });
    tl.fromTo(live, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', immediateRender: false }, 4.9)
      .fromTo(alert, { opacity: 0, y: 16, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.6)', immediateRender: false }, 6.0)
      .to(srv, { ms: 246, duration: 0.6, ease: 'power2.out', onUpdate: paint }, 6.1)
      .to(srv, { v: 6, duration: 1.4, ease: 'steps(4)', onUpdate: paint }, 6.5)
      .to(srv, { ms: 191, duration: 1.2, ease: 'power2.inOut', onUpdate: paint }, 7.4)
      .to(alert, { opacity: 0, y: 10, duration: 0.5, ease: 'power2.in' }, 10.2)
      .set({}, {}, 11.2);
    loops.push(tl);
  }

  // --- crm: the lead card moves column to column as the WhatsApp conversation plays out ---
  const board = q('.board');
  if (board) {
    const live = q('.lead--live'), slots = qa('.slot'), won = q('.board__won'), remind = q('.remind');
    const msgs = qa('.msg'), typing = q('.wa__typing'), quick = q('.wa__quick');
    // a slot's top-left inside the board, measured when the loop starts (cards can change size)
    const at = (i) => {
      const r = slots[i].getBoundingClientRect(), o = board.getBoundingClientRect(), k = o.width / board.offsetWidth || 1;
      return { x: (r.left - o.left) / k, y: (r.top - o.top) / k };
    };
    const reset = () => {
      live.classList.remove('is-won');
      live.style.width = `${slots[0].offsetWidth}px`;
      const p = at(0);
      gsap.set(live, { x: p.x, y: p.y - 14, opacity: 0 });
      gsap.set([...msgs, typing, quick, remind], { opacity: 0 });
      setText(won, '₹3.6 Cr');
      setText(live.querySelector('.lead__new'), 'New');
    };
    const move = (i) => ({ x: () => at(i).x, y: () => at(i).y, duration: 0.7, ease: 'power3.inOut' });
    const pop = (el, t) => tl.fromTo(el, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out', immediateRender: false }, t);
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4, onRepeat: reset });
    tl.call(reset, null, 0)
      .to(live, { opacity: 1, y: () => at(0).y, duration: 0.5, ease: 'back.out(1.8)' }, 0.3);
    pop(msgs[0], 1.0);
    pop(typing, 1.6);
    tl.to(typing, { opacity: 0, duration: 0.15 }, 2.3);
    pop(msgs[1], 2.35);
    tl.to(live, move(1), 3.0)
      .call(() => setText(live.querySelector('.lead__new'), 'Replied'), null, 3.3)
      .fromTo(remind, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.6)', immediateRender: false }, 3.4)
      .to(remind, { opacity: 0, y: 8, duration: 0.4 }, 5.6);
    pop(quick, 4.1);
    pop(msgs[2], 4.8);
    tl.to(live, move(2), 5.3)
      .call(() => setText(live.querySelector('.lead__new'), 'Sat 11 AM'), null, 5.6)
      .to(live, move(3), 7.0)
      .call(() => { live.classList.add('is-won'); setText(live.querySelector('.lead__new'), 'Won 🎉'); setText(won, '₹4.8 Cr'); }, null, 7.5)
      .fromTo(won, { scale: 1.4 }, { scale: 1, duration: 0.5, ease: 'back.out(3)', immediateRender: false }, 7.5)
      .to([live, ...msgs, typing, quick], { opacity: 0, duration: 0.5 }, 10.2)
      .set({}, {}, 10.8);
    loops.push(tl);
  }

  // --- seo: the query types itself, the results come in, the business climbs from #3 to #1 in the
  // map pack, the month's calls, directions and enquiries count up and a call comes in ---
  const serp = q('.serp');
  if (serp) {
    const qt = q('.serp__qt'), res = q('.serp__res'), rows = qa('.biz'), you = q('.biz--you'), call = q('.callt');
    const counts = qa('.ct'), bars = qa('.leads__bars i');
    const QUERY = 'bakery near me', typed = { n: 0 }, num = { p: 0 };
    const paint = () => counts.forEach((c) => setText(c, Math.round(+c.dataset.to * (0.35 + 0.65 * num.p))));
    const reset = () => {
      typed.n = 0; setText(qt, '');
      num.p = 0; paint();
      you.classList.remove('is-top');
      gsap.set(rows, { y: 0 });
      gsap.set([res, call], { opacity: 0 });
      gsap.set(bars, { scaleY: 0.35, transformOrigin: '50% 100%' });
    };
    const h = () => rows[0].offsetHeight;
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.4, onRepeat: reset });
    tl.call(reset, null, 0)
      .to(typed, { n: QUERY.length, duration: 1.3, ease: 'none', onUpdate: () => setText(qt, QUERY.slice(0, Math.round(typed.n))) }, 0.3)
      .fromTo(res, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', immediateRender: false }, 1.9)
      // #3 to #1: the business rises two rows, the other two step down one
      .to(you, { y: () => -2 * h(), duration: 0.9, ease: 'power3.inOut' }, 3.1)
      .to(rows.filter((r) => r !== you), { y: () => h(), duration: 0.9, ease: 'power3.inOut' }, 3.1)
      .call(() => you.classList.add('is-top'), null, 3.7)
      .to(num, { p: 1, duration: 1.6, ease: 'power2.out', onUpdate: paint }, 3.9)
      .to(bars, { scaleY: 1, duration: 1.2, stagger: 0.08, ease: 'power3.out' }, 3.9)
      .fromTo(call, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.6)', immediateRender: false }, 5.4)
      .to(call, { opacity: 0, y: 8, duration: 0.4 }, 8.6)
      .to(res, { opacity: 0, duration: 0.5 }, 9.8)
      .set({}, {}, 10.6);
    loops.push(tl);
  }

  loops.forEach((l) => l.pause());
  live = ScrollTrigger.create({
    trigger: section, start: 'top bottom', end: 'bottom top',
    toggleClass: { targets: section, className: 'is-live' },
    onToggle: (self) => loops.forEach((l) => (self.isActive ? l.play() : l.pause())),
  });
  return teardown;
}
