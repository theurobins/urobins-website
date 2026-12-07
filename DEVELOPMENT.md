# Development

An [Astro](https://astro.build) static site: a home page organised in five stages (Validate, Build, Launch,
Grow, Convert), fourteen service pages, ten solution pages, a services hub, pricing and terms pages, an
estimator and a lead-to-revenue calculator, a studio page for Mathura and Vrindavan, a contact page with a
working form, legal pages, a portfolio and a blog, all for search. Astro writes plain HTML for every page at
build time and ships no client framework: every page runs the small `page.js`, the home page adds lazily
loaded extras (`home.js`), and the CSS is one cached stylesheet per page type. Fonts, images and video are
self-hosted under content-hashed names, so the site has no runtime CDN dependencies.

## Run it

```bash
npm install        # once (Node 22.23 or newer)
npm run dev        # http://localhost:4321, reloads as you edit
npm run build      # writes the deployable site to dist/: every page, its Markdown twin, 404.html,
                   # sitemap.xml, the llms files and the agent skill, with hashed assets in dist/_astro/.
                   # firebase.json runs this before every deploy
npm run preview    # http://localhost:4321, exactly what deploys (run the build first)
npm run og         # draws any missing share image in public/assets/og/ (add -- --force to redraw all)
npm run indexnow   # after a deploy: submits every URL in dist/sitemap.xml to IndexNow (see below)
npm run check      # after a build: fails on a broken internal link or a sitemap URL missing from dist/ (CI runs it)
```

Public settings live in `.env` (Astro hands `PUBLIC_*` values to the browser, so nothing secret belongs
there): `PUBLIC_WEB3FORMS_KEY` and `PUBLIC_FORM_ENDPOINT` for the contact form, `PUBLIC_GA_ID` (GA4) and
`PUBLIC_META_PIXEL_ID` for analytics, `PUBLIC_UROBINS_ANALYTICS_KEY` and `PUBLIC_UROBINS_API_URL` for Urobins
Desk Site Intelligence. Leave a value empty to switch that feature off.

Site Intelligence uses `@urobins/analytics`, installed from `vendor/urobins-analytics-<version>.tgz` (built
in the Desk repo: `pnpm --filter @urobins/analytics build && pnpm --filter @urobins/analytics pack`). To
update it, replace the tarball and `npm install ./vendor/<new file>`; once the package is on npm, depend on
the registry version instead.

## Structure

| Path | What it is |
| --- | --- |
| `src/pages/index.astro` | The home page (on `PageShell`, like every page): the hero (H1, two actions, three facts, the shipped clients' logos), the five stage cards, the AI-built app rescue band, shipped work, the terms summary, About with the pods and at-a-glance facts, three guides and the FAQ. Its copy comes from `HOME`, `STAGES`, `TEAM` and `GLANCE` in `content/site.mjs`, the logos from `content/clients.mjs`, the terms from `content/terms.mjs`. Styles in `src/styles/home.css`; script `src/scripts/home.js`. Comments are `{/* */}`, so they never ship |
| `src/pages/services/`, `solutions/`, `estimate/`, `privacy-policy/`, `terms/`, `rss.xml.js` | The services hub, the solutions index and one page per entry in `content/solutions.mjs` (`solutions/[slug]/`), the project estimator, the two legal pages (`LegalPage.astro`) and the blog's RSS feed, each page with its Markdown twin |
| `content/solutions.mjs` | The ten product types on the home page's Process wall, each a substantive page: the problem, what matters in India, core modules, a 45-day MVP plan, the stack, FAQ, related services and (only where one is real) a related case study |
| `content/estimate.mjs` | The estimator's numbers, and the one source of every build price on the site: per product (`PRODUCTS`) three tiers of [low ₹, high ₹, first-build days] before GST, or `null` for products quoted after a free look; the exclusions, the reasons behind the price and the free-quote note. The FAQs and the pricing page quote whole ranges through `baseRange()`. Owner's prices of 3 Dec 2026; first builds in 21–45 days |
| `content/pricing.mjs`, `content/price-list.mjs` | Every package price outside the estimator (`PACKAGES` per service slug: price, period, what one unit buys, timeline, inclusions), the pricing modules, an example bundle and `priceLabel()` ("₹75,000 + GST"). `price-list.mjs` joins them with the estimator by stage for /pricing/ and the text files. Prices are PROPOSED until the owner confirms them |
| `content/terms.mjs` | The terms a client can hold Urobins to (the home summary and /trust/), the service-level table and the payment-safety notice. Commercial commitments: the owner and counsel confirm them before deploy |
| `content/services-more.mjs` | The services added in Dec 2026 (free idea session, AI-built app rescue, UI/UX & branding, content studio, social media management, WhatsApp & AI automation, pitch deck support), in the `SERVICES` shape plus `compliance` ("Rules we follow") |
| `content/pages-more.mjs` | Copy for /pricing/, /trust/, /editorial-standards/, /mathura-vrindavan/ and /lead-calculator/ |
| `content/clients.mjs` | The home page's proof band: the brands whose products we shipped, their logo files and display heights |
| `src/pages/[slug]/index.astro` | One service page per entry in `SERVICES` (folder + `index.html`, so URLs end in a slash) |
| `src/pages/about/`, `contact/`, `portfolio/`, `blog/` | The About and Contact pages, the Portfolio index and one case study per entry in `content/work.mjs` (`portfolio/[slug]/`), the Blog index and one page per post in `content/blog/` (`blog/[slug]/`), each with its Markdown twin |
| `content/work.mjs` | The portfolio: one entry per real, live project (brief, what was built, stack, related services, screenshot name). Screenshots are `src/assets/work/<shot>.webp` (1440x900) and `<shot>-sm.webp` (760 wide); share images `public/assets/og/work-<shot>.jpg` (1200x630). Optional `outcome` (one line per result) and `quote` (`{ text, author, role }`) show as Results and a testimonial, only with numbers and words the client has confirmed in writing |
| `content/blog/*.md` | Blog posts (front matter: `title`, `heading`, `description`, `published`, `related`); the file name is the URL. `src/content.config.mjs` defines the collection |
| `content/lastmod.json` | Each page's last real change, kept by the build (see "Dates" below). Keep it with the sources |
| `src/lib/pages.mjs`, `src/lib/lastmod.mjs` | Every indexable page with the content it is built from, and the dates derived from it (sitemap.xml, each page's `dateModified`) |
| `src/pages/404.astro` | The not-found page (Firebase serves it with a 404 status) |
| `src/pages/*.js`, `src/pages/[slug]/index.md.js`, `src/pages/.well-known/` | Endpoints that write the text files at build time: `sitemap.xml`, `llms.txt`, `llms-full.txt`, each page's Markdown twin and the agent skill with its index |
| `src/components/` | `BaseHead` (every page's meta tags, canonical, Open Graph, the RSS link, font preloads, JSON-LD and the Firebase-domain redirect), `TrustModels` (the engagement models and guarantees), `LegalPage`, `Symbols` (the logo as two `<symbol>`s, `#logo-mark` and `#logo-word`, traced from the brand PNG, plus the arrow and social marks, drawn with `<use>`; recolour them with CSS `fill`), and the service pages' `PageShell`, `SiteHeader`, `SiteFooter`, `BookCall`, `Glass` and `Arrow` |
| `src/lib/text.mjs` | Link helpers (`wa`, `mailto`, `tel`, `booking`, `lines`), the cross-link helpers (`workFor`, `postsFor`), the blog category share images (`postOg`) and the contents of the text files (sitemap, llms files, RSS, Markdown twins, agent skill, WebMCP facts), built from the content files |
| `src/lib/money.mjs` | Rupee and dollar formatting and the timeline wording for the estimator, shared by the build and the browser |
| `src/lib/schema.mjs` | Every page's structured data (Organization, WebSite, WebPage, Person, Service, BreadcrumbList, FAQPage), built from the content file |
| `content/site.mjs` | Copy and facts: the brand and its alternate names, the offices (founder's office in Bengaluru, studio in Vrindavan), `locationLine`, company identifiers (`legal`: GSTIN, founding date), the Business Profile link (`maps`), the reply promise (`reply`: 45 minutes in business hours, said the same way everywhere), contact details, social profiles, the Cal.com booking links (`discuss`, `scaling`, `idea`), the five stages (`STAGES`: the home cards, the nav's services panel, the footer, the hub and the text files), the home page's copy (`HOME`: hero, stages lede, rescue band, About, AI-use statement, FAQ), the team (`TEAM`: four pods, no named people), `GLANCE`, `ENGAGEMENT`, the contact form's options, the copy of the hub, solutions, estimator (`ESTIMATE_PAGE`, `ESTIMATE_NOTICE`) and legal pages, and the seven core services; the services added in Dec 2026 come from `content/services-more.mjs` and are appended (`SERVICES`) |
| `src/styles/style.css` | Design tokens, layout, responsive rules. The brand palette only (Urobins brand guide: #1B17FF, black, white, #4B48FF sparingly on dark; no violet, magenta or lavender): near-black `--ink`, white type, `--brand-2` (#1B17FF) for buttons and fills, `--brand-em` for a heading's accent (upright, never italic), `--brand-text` for small accent text (white on dark, #1B17FF on light). Type: Onest (OFL) for headings and reading text (`--serif` names the display style, `--sans` the text) and Geist Mono (OFL) for small labels only (`--mono`: eyebrows, stage numbers, table heads). Codec Pro is the trademarked wordmark's face and is never used for site text. The nav bar keeps the dark tokens on every page (the floating dark glass bar the torch logo is drawn for); `.pill--onblue` and `.pill--ghost` are the buttons on the blue hero |
| `src/styles/page.css` | Service pages and 404 only, loaded after `style.css` (whose tokens, nav, pills, section heads, FAQ and footer they reuse): the CSS ribbed-glass hero, offer cards, reasons, steps, commitments, tools, FAQ, related index and the reveal states |
| `src/scripts/torch.js` | The nav logo: solid white at rest; a cursor on or near it (full within 70px of its box, none past 240px) or a tap beside it on touch lights it like a torch: the side away from the light cools to silver, the edges facing it catch a white rim, a glint runs square to the light and a shadow falls on the glass away from it, and a faint pool of light (`.nav__pool`, its own layer, moved by transform) shows on the bar. Drawn with SVG masks and `<use>` copies (never a CSS filter); its ticker only runs while the light is moving. On every page; `page.js` loads it (with GSAP) on the first mouse move and re-measures it on resize |
| `src/scripts/breakpoints.js` | The phone media query (`PHONE`: up to 760px wide, or a touch screen at most 500px tall, so a phone in landscape stays a phone) and its complements (`NOT_PHONE`, `TABLET`, `DESKTOP`, `PHONE_LAND`); every script imports these and the CSS phone blocks repeat the same condition lists |
| `src/scripts/reveal.js` | Entrance reveals: headings marked up as `.line > .line__in` slide out of line masks, paragraphs rise line by line, blocks rise in sequence |
| `src/scripts/home.js` | The home page's extras, each loaded only when wanted: the hero's WebGL glass (`home-glass.js`) once the page is idle after load, and the stage scenes (`capabilities.js`) as their section comes near. Nothing pinned |
| `src/scripts/home-glass.js`, `hero-gl.js` | The hero's ribbed glass in the brand blue (`new HeroGL(canvas, { blue: true })`): it fades in over the CSS glass as the ribs come into focus, then the light drifts; it renders only while on screen and the tab is visible, at 30 fps once settled. `gpu.js` keeps it off software renderers (headless Chrome, PageSpeed), where the CSS glass stays; `funnel.js` only supplies `BAR_COUNT`. Never with reduced motion |
| `src/scripts/calculator.js`, `src/lib/calc.mjs` | The /lead-calculator/ page: fields and maths shared by the build (the example's results print without JavaScript) and the browser; numbers kept on the visitor's device only |
| `src/scripts/capabilities.js` | The home page's five stage cards, each with a scene a founder recognises: a one-page plan checked off and stamped (Validate); an online store taking a UPI order (Build); a pull request deploying and a sale-day spike absorbed by auto-scaling (Launch); a business climbing to #1 for a "near me" search (Grow, badged "Sample view"); an Instagram lead answered on WhatsApp and won (Convert). Placeholder brands only. Loops only run while on screen. Phones get a numbered accordion instead |
| `src/scripts/analytics.js` | GA4 and the Meta Pixel (`PUBLIC_GA_ID`, `PUBLIC_META_PIXEL_ID`), only on urobins.com, loaded after the first interaction or a few idle seconds so they never touch the first paint. Click events by delegation: `data-track="<event>"` on any link or button, plus every WhatsApp (`whatsapp_click`) and Cal.com (`discovery_call_click`) link; `track()` sends `estimate_completed` and `contact_form_submit`. Urobins Desk Site Intelligence (`<UrobinsAnalytics>` in PageShell) records clicks and forms itself; `track()` also passes events to it, and the consent choice is passed on |
| Theme | One theme: light (owner, 3 Dec 2026). `PageShell.astro` sets `data-theme="light"` on `<html>`; the dark tokens in `style.css` remain only for the product scenes and mockups, which read as screenshots. The lamp and the theme switch were removed |
| `src/scripts/inquiry.js` | The /contact/ form: posts to Web3Forms with `fetch` and shows the result inline, with hCaptcha loaded only once the visitor starts on the form; "Send via WhatsApp instead" and "Open in email" draft the same brief without a captcha. Fills in a brief handed over by the estimator |
| `src/scripts/estimate.js` | The /estimate/ wizard, kept short: what you need, how big, then the timeline and price straight away (no form before the price, plan 0.2). One "Email me this quote" button opens a `<dialog>`: email to send it to, name/phone/business optional, separate unticked boxes for a WhatsApp copy and one call; the lead goes to Urobins Desk with the notice version and the time agreed, the Web3Forms inbox as a backup. An AI-built app or "something else" skips the size step and gets a free quote. Picks resume on return (localStorage, never contact details) |
| `src/scripts/lines.js` | Splits a paragraph into rendered lines for line-by-line reveals |
| `src/scripts/page.js` | Every page's script, the home page's included: the desktop services panel (a disclosure: click, or rest the mouse on Services; Escape, a click outside or focus leaving closes it), the phone menu sheet, nav hide on scroll, the floating call button, reveals, the marquee pause, the contact form (`inquiry.js`), analytics, the torch logo loader and the magnetic buttons: on a mouse or trackpad, `.pill`, `.book`, `.nav__wa` and `[data-magnet]` lean a quarter of the way toward the pointer (`transform`, 0.6s ease-out) and spring back on leave (`.is-release`: GSAP's `elastic.out(1, 0.45)` as a CSS `linear()` easing). The hover lift uses `translate` and the press `scale`, so the three never fight. No GSAP or Lenis here (the torch brings GSAP on the first mouse move) |
| `src/scripts/agent-tools.js` | WebMCP: four tools an AI agent in the visitor's browser can call (list the services, get the contact options, open a page or section, draft an inquiry as email/WhatsApp links the visitor sends themselves). Registered on load by both page scripts when `document.modelContext` (or the older `navigator.modelContext`) exists; nothing happens elsewhere. its facts come from the `virtual:site-facts` module (`astro.config.mjs`), built from the content file at build time |
| `src/assets/` | Files the build fingerprints (`/_astro/<name>.<hash>.<ext>`, cached for a year): the fonts (`fonts/`: Onest, variable 400–700, Latin and Latin Extended, and Geist Mono, both OFL; the `@font-face` rules open `style.css`, and `BaseHead` preloads `onest-latin.woff2`), the work screenshots and the clients' logos (`clients/<logo>.png`: one-colour black silhouettes that CSS turns white on the dark theme). Import them (`?url`) or name them in the CSS, never by a fixed path |
| `scripts/` | `og.mjs` draws share images in the house style from the content files (text set as outlines from the site's own fonts, rendered by sharp); `indexnow.mjs` submits the sitemap to IndexNow; `icons.mjs` writes the favicons and app icons (the white mark on the brand blue: `favicon.svg`, a 16/32/48 `favicon.ico`, `apple-touch-icon.png`, `icon-192/512.png`); `og.mjs` uses static Onest cuts in `scripts/fonts/`; `check-site.mjs` (`npm run check`, also in CI) fails on any broken internal link or asset and any sitemap URL missing from the build |
| `public/` | Files served as they are at fixed URLs: `robots.txt`, `favicon.ico`, `site.webmanifest`, the Yandex verification file, the IndexNow key (`<32 hex>.txt`), `assets/og/` (1200x630 share images, home and one per service, referenced by `og:image`; a new service needs its own `<slug>.jpg`) and `assets/logo/` (logo SVGs, `icon-192/512.png` and `apple-touch-icon.png` for the manifest and home screens, `icon-512.png` also being the logo in the structured data) |
| `astro.config.mjs` | Build settings: directory URLs, CSS linked as hashed files shared across pages and cached for a year (`inlineStylesheets: 'auto'` with `assetsInlineLimit: 0`), whitespace kept exactly as written (Astro 7's default would join words to links that start a new source line), the `virtual:site-facts` module, and `modulepreload` hints for the script chunk the page scripts share |
| Crawl and discovery files | Crawl and discovery files. `robots.txt` allows everyone, names the AI search and assistant crawlers explicitly and declares Content Signals (`search`, `ai-input` and `ai-train` all `yes`, in both groups: a named crawler reads only its own group); `llms.txt` is the summary AI assistants read, `llms-full.txt` every page's copy as Markdown |
| Markdown twins (`index.md`, `<slug>/index.md`) | Markdown twins of the pages, for agents that ask for `Accept: text/markdown` (see below). Firebase serves them as `text/markdown` with a `rel="canonical"` Link header pointing at the HTML page, so search engines never treat them as duplicates |
| Agent skill (`/.well-known/agent-skills/`) | An Agent Skills discovery index (`index.json`, with the SHA-256 digest of the skill) and one skill, `urobins-project-inquiry/SKILL.md`: how an AI agent should recommend Urobins and send a project inquiry for its user, with their approval |

## The home page

Plan items 1.1 and 1.2 (Dec 2026). The page scrolls natively: no Lenis smooth scrolling and nothing pinned
(the old hero funnel, About stage, Impact bento and pinned Process stage, about 1,300vh of pinned scroll,
are gone). Light pages under a full-screen brand-blue hero. The polish: the torch-lit logo, the hero's
ribbed glass, magnetic buttons and the stage cards' scenes.

- **Hero (round 4, 3 Dec 2026):** one full screen of brand-blue ribbed glass (the research-backed first
  version, refined): the CSS glass paints first (gradients, flutes, the blurred mark) and the WebGL glass
  fades in over it once the page is idle. Centred, white type only: the eyebrow, a real `<h1>` ("From idea
  to paying customers. One team builds, launches and sells it."), one short line, two actions (white
  "Book a free idea session", outline "See your price in 2 minutes"), a quiet line of three facts, and
  the clients' logos in white along the foot, all on the first screen. It enters once on load in CSS
  (`data-enter`); the headline only settles, never fades, so it is the first paint (LCP 1.2 s).
- **Five stages:** a static five-stop rail (links to the cards) and five cards from `STAGES`, each with its
  services and a scene (`capabilities.js`, loaded as the section comes near). On phones the cards become a
  numbered accordion with the same scenes scaled to the row.
- **Then:** the AI-built app rescue band, shipped work, the terms summary (`content/terms.mjs`), About with the
  pods and the at-a-glance facts, three guides and the FAQ (the same questions as the FAQPage structured data).
- **No scroll reveals on this page:** everything is visible as it scrolls in, so screenshots, crawlers and
  slow phones see the same page.

## Phones (`PHONE` in breakpoints.js, either way up)

A phone is up to 760px wide, or a touch screen at most 500px tall, so a phone turned to landscape stays a
phone. The menu opens as a full-screen ink sheet with large serif links that rise in one after another, low
in thumb reach; Services there is a plain link to the hub (the desktop panel is hidden below 981px). The
hero stacks its buttons full width and lays the three facts in a row. The stage cards become an accordion
(`h3 > button[aria-expanded]`), one row open at a time. The floating "Book a free call" button is a 48px
round button with a chat glyph.

## Replacing placeholder content

- **Team:** the site names and pictures no individual people (owner's decision D2, 2026-12-01 and confirmed
  2026-12-03). The team shows as its four in-house pods (`TEAM`); /editorial-standards/ says how the site is
  written instead of naming authors. The structured data has no `Person` or `founder`.
- **Client logos:** `content/clients.mjs` and `src/assets/clients/<logo>.png`. Replace the made-from-website
  silhouettes with official files when you have them; a logo without a file does not render.
- **Client quotes and results:** `quote`, `outcome` and `differently` on a `content/work.mjs` entry, only with
  words and numbers the client confirmed in writing. A group or sister company's quote needs `related: true`
  (it then shows "Group company of Urobins"). Never write a quote for a client.
- **Prices and terms:** `content/estimate.mjs`, `content/pricing.mjs`, `content/terms.mjs`. Change a number
  there and every page, FAQ, Markdown twin and llms file follows.
- **Capabilities scenes:** copy lives in `STAGES`; the scenes are built by `capabilities.js` from `data-cap`
  (`plan`, `apps`, `dev`, `seo`, `crm`).

## Keeping it smooth

- Lighthouse mobile on the home page, local build (3 Dec 2026, round 4): 99–100 / 100 / 100 / 100, LCP
  1.2 s, Total Blocking Time 60–90 ms, layout shift 0 (it was 73 and 1,130 ms with the pinned scroll story).
- Nothing heavy runs before the first paint: the glass, the scenes (GSAP) and the torch load later and only
  where they are seen. Loops pause off screen.
- CSS is one hashed stylesheet per page type, cached for a year and shared across page views (each page's HTML
  is 60–80 KB, down from ~200 KB with the CSS inlined). Speculation rules (`BaseHead.astro`) prerender a page
  when the pointer rests on its link, never the form pages.
- The estimator hides steps 2-4 before its script runs (an inline `est-js` class), so starting the wizard
  shifts nothing.

## Service pages, SEO and AI discovery

- **Where things rank from.** Each service has its own page, title, description, H1 and FAQ aimed at
  one cluster of searches, with the cities in the title where they fit (`/web-development/`: "web
  development company in Bengaluru & Mathura"; `/mobile-app-development/`, `/seo-services/` and
  `/digital-marketing/` likewise; `/crm-development/` and `/cloud-devops/` by service). The home page
  targets the brand and the broad "web and app development, digital marketing agency" terms and links
  to every service page from the Services cards, the footer and the FAQ.
- **Editing copy.** Change `content/site.mjs` (or `content/work.mjs`, or a post) and build. Keep copy as
  capabilities and commitments, never invented results, clients, reviews or team members; name tools and
  platforms only if the team really uses them.
- **Dates.** There is no site-wide date to bump. `src/lib/pages.mjs` lists each page with the content it
  is built from; `src/lib/lastmod.mjs` hashes that content and keeps the date it last changed in
  `content/lastmod.json`. A build that finds a page unchanged keeps its old date, so the sitemap's
  `<lastmod>` and the page's `dateModified` move only when that page's copy really changes (Google
  ignores dates that change on every build). `npm run dev` previews but never writes the file. A new kind
  of page needs an entry in `pages()`.
- **Adding a blog post.** Add `content/blog/<url-slug>.md` with the front matter of an existing post and
  build: the post page, its Markdown twin, the blog index, the sitemap, llms.txt and llms-full.txt follow.
  Posts are written by the Urobins team (byline, and the Organization as `author` in the structured data).
- **Adding a project.** Add an entry to `WORK` in `content/work.mjs`, its two screenshots in
  `src/assets/work/` and its share image in `public/assets/og/`. Describe only what is live and true.
  It appears on the home page's Shipped work, on every service page in its `related` list and on any
  solution page that names it in `work`.
- **Adding a solution.** Add an entry to `SOLUTIONS` in `content/solutions.mjs` and run `npm run og`.
  Its page, Markdown twin (noindex, like posts and case studies), sitemap entry, structured data and
  llms entries follow. Keep it substantive: a real problem, real modules, an honest plan.
- **Cross-links.** Service pages list their case studies (`WORK` entries whose `related` names the
  service) and their guides (posts whose `related` names it); solution pages list guides for their
  services. Both are counted in that page's `lastmod` inputs.
- **Adding a service.** Add an entry to `CORE_SERVICES` in `content/site.mjs` or `MORE_SERVICES` in
  `content/services-more.mjs` (copy an existing one), add it to a stage in `STAGES` (or it will not appear in
  the menu or the footer), its packages to `PACKAGES` in `content/pricing.mjs` if it has fixed prices, and
  any rules it must follow as `compliance`. Then run `npm run og` for its
  share image `public/assets/og/<slug>.jpg`, link it from the home page's capability cards in
  `src/pages/index.astro` if it fits one, and add a canonical `Link` header for its `index.md` in
  `firebase.json`. The services hub, every footer and the breadcrumbs follow on their own. Its
  page, Markdown twin, sitemap entry, structured data, llms files, agent skill, WebMCP tools, footers
  and related lists follow from the content file.
- **Structured data** comes from `src/lib/schema.mjs`. The home page's visible FAQ is rendered from the
  same `HOME.faqs`, so the two always match word for word, as Google requires.
- **Offices.** `SITE.offices` has two (owner's decision D3): the founder's office in Koramangala, Bengaluru,
  which is also the registered office and the Organization's `address`; and the studio in Vrindavan,
  Mathura, where the team works, which is the verified Google Business Profile, a `ProfessionalService`
  department in the schema and the subject of /mathura-vrindavan/. Write the studio's street and postal code
  exactly as on the Business Profile, and put the profile's share link in `SITE.maps` (it becomes `hasMap`
  and joins `sameAs`). Never put the Bengaluru address on a Business Profile unless people work there day to
  day. The GSTIN is printed in every footer, on /trust/ and as `taxID`.
- **After deploying:** run `npm run indexnow` (Bing, Yandex and the other IndexNow engines get every URL
  in the sitemap; the key file is `public/<32 hex>.txt`, which must stay deployed), submit
  `https://urobins.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools, and request
  indexing for the new pages (services hub, MVP, solutions, estimator).
- **Contact form.** Web3Forms relays submissions to the inbox behind `PUBLIC_WEB3FORMS_KEY`. Turn on
  hCaptcha for the form in the Web3Forms dashboard; the page renders Web3Forms' free-plan sitekey
  (`PUBLIC_HCAPTCHA_SITEKEY` overrides it). Every form also offers WhatsApp and email.
- **Analytics and consent.** Google Consent Mode v2 is set before GA4 loads: ads storage denied everywhere,
  analytics denied by default in the EU, EEA, UK and Switzerland. Visitors on a European time zone get a
  banner with "Accept analytics" and "Reject" given equal weight; "Cookie settings" in every footer reopens
  it. The Meta Pixel (empty today) would load only after an explicit Accept. GA4 events: `cta_click`,
  `whatsapp_click`, `discovery_call_click`, `estimate_completed`, `estimate_emailed`, `contact_form_submit`. Mark any new CTA with `data-track` (and `data-track-label`) to have it counted. `www.urobins.com` should redirect to
  `urobins.com` (Firebase custom domain redirect or a Cloudflare redirect rule); it does not serve the
  site on its own.
- **The brand name.** Google autocorrects a brand it does not know yet ("urobins" to "robins"). The
  structured data lists the real aliases as `alternateName` (`SITE.alternateNames` for the company,
  `SITE.siteAlternateNames` for the website), the home FAQ says how to pronounce the name and names the
  misspellings people search for, and the hero's eyebrow line above the `<h1>` names the brand and its
  category (the `<h1>` itself states the promise, plan 1.1). Keep it to that: no hidden text and no pages per misspelling,
  which Google treats as spam.
- **Firebase's default domains.** `theurobins.web.app` and `theurobins.firebaseapp.com` serve the same
  files as `urobins.com`. A one-line script at the top of every page's `<head>` (`BaseHead.astro`)
  sends them to `urobins.com`, on top of the canonical tags. Preview channels (`theurobins--*.web.app`)
  are left alone.
- **Cloudflare's managed robots.txt** (AI Crawl Control) prepends its own rules to ours and can block
  AI crawlers; leave it off or set to allow, or AI assistants cannot read the site to recommend it.
- **Markdown for agents.** Cloudflare's own Markdown conversion needs a paid plan, so on the free
  plan a Transform Rule does it: Rules > Transform Rules > URL Rewrite, filter
  `any(http.request.headers["accept"][*] contains "text/markdown") and ends_with(http.request.uri.path, "/")`,
  path rewritten (dynamic) to `concat(http.request.uri.path, "index.md")`. A request for `/seo-services/`
  with `Accept: text/markdown` then gets `/seo-services/index.md`; browsers never send that header.
  Check with `curl -H "Accept: text/markdown" https://urobins.com/`.
- **Agent discovery.** The homepage sends `Link` headers (from `firebase.json`) to `llms.txt`, its
  Markdown twin and the agent skills index. The site deliberately publishes no API catalog, OAuth or
  OIDC metadata, auth.md, MCP or A2A cards, Web Bot Auth keys or DNS-AID records: there is no API,
  login, agent or bot behind them, and empty or invented metadata would only mislead agents. Revisit
  if the agency ever ships one (an AI quote assistant, a client portal).
- **Deploy contents.** `firebase.json` (one folder up) deploys `dist/`, which `npm run build` writes from
  scratch; its `predeploy` hook runs the build, so a deploy can never ship stale pages. Astro minifies
  the CSS and JS, links the CSS as hashed files and names every script, font, image and video in
  `dist/_astro/` by its content hash, so `firebase.json` caches that folder for a year (`immutable`);
  `public/assets/` (share images, logos) keeps fixed URLs and a week. Pages revalidate on every visit
  (Firebase's CDN keeps them until the next deploy). Edit the sources, never `dist/`. A new service page
  needs its own canonical `Link` header entry in `firebase.json` for its `index.md`; the Markdown twins
  of case studies, posts and solutions are covered by one `X-Robots-Tag: noindex` rule instead, so new posts
  need no `firebase.json` change. In Cloudflare,
  Caching > Browser Cache TTL should be "Respect Existing Headers", or Cloudflare raises the pages' and
  text files' lifetimes to its own.

## Languages and location pages

**Suggest, don't force.** English is the default at `/` and nothing ever redirects by language or
location. Every other language is a static Astro i18n route under its own folder
(`prefixDefaultLocale: false`), 14 in all:
- India: Hinglish (`/hinglish/`, `hi-Latn`), Hindi `/hi/`, Bengali `/bn/`, Marathi `/mr/`, Telugu `/te/`,
  Tamil `/ta/`, Gujarati `/gu/`, Kannada `/kn/`, Punjabi `/pa/`: the languages of the markets we sell into.
  Priced in rupees plus GST.
- Global: Spanish `/es/`, French `/fr/`, German `/de/`, Portuguese `/pt/` (pt-BR). `market: 'global'` in
  `src/i18n/locales.mjs` prices them in approximate dollars before taxes, and Germany, Canada and the USA
  have location pages in German, French and Spanish.
- Left out on purpose (owner, 4 Dec 2026): languages under ~1% of customers, languages whose copy we cannot
  stand behind, and anything that risks the layout: right-to-left (Urdu, Arabic) and rare scripts. Arabic
  is the obvious next one for the UAE and Saudi pages, but needs a right-to-left audit of the whole site
  first.
`src/i18n/locales.mjs` holds each language's tag, script and market; fonts are the system's own per script
(`html[data-script]` in style.css), and headings hyphenate and wrap on non-English pages so long words
(German compounds, Tamil and Telugu) never overflow a phone. **Adding a language:** add it to `LOCALES`,
add `src/i18n/dict/<code>.ts` (the build fails on any missing key), its offer line in
`src/i18n/suggest.mjs`, its folder in `src/pages/<code>/` (copy any locale's four route files), and a
`Content-Language` header in `firebase.json`; then check it on a 390px phone.
- **Strings:** `src/i18n/dict/<locale>.ts`, typed by `src/i18n/types.ts`. `src/i18n/ui.ts` fails the build
  if any language is missing a key. Keep tech terms (SEO, MVP, CRM, Pricing, UPI) in English.
- **Which pages exist where** is decided only in `src/i18n/ui.ts`: the core pages (`/`, `/pricing/`,
  `/contact/`) exist in every language; a location page exists in English and in its `accent` language;
  everything else is English only, and the switcher sends that language's readers to its home page.
- **Review gate:** a locale with `review: 'pending'` in `src/i18n/locales.mjs` builds and works but is
  `noindex`, left out of `sitemap.xml` and of every hreflang cluster. Every language except English and
  Hinglish is pending (drafts marked `TODO(native-review)`); flip one to `'done'` after a native
  copywriter signs it off.
- **SEO:** `PageShell` sets `<html lang>`, and `BaseHead` prints self-referencing hreflang plus
  `x-default` (English) and `og:locale:alternate`. `npm run check` verifies `<html lang>` per folder, that
  every cluster is reciprocal, and that no noindex page is in the sitemap or a cluster.
- **Switcher:** `LanguageSwitcher.astro`, a `<details>` in the nav (desktop/tablet), an inline list in the
  phone menu sheet and the footer. Plain links: works without JavaScript.
- **Suggestion pill:** `src/scripts/lang-suggest.js`, loaded by `page.js` once the page is idle and drawn
  `position: fixed` (no layout shift). Order: a remembered choice (`localStorage` `urobins_lang`) or
  dismissal (`urobins_suggest`) stops it; then the browser language (bn, pa, hi); then a time zone abroad
  (offers that country's page, in English); then, only on India's time zone, one GeoJS lookup for the
  state (cached for the session, skipped if analytics was rejected; `PUBLIC_GEO_URL=''` turns it off).
  Offers and the state/time-zone tables live in `src/i18n/suggest.mjs`, served as `virtual:lang-suggest`.
  Test with `?suggest=hinglish|bn|pa|uae` (forces an offer) and `?suggest=reset`.
- **Location pages:** one template (`src/components/LocationPage.astro`) fed by `content/locations.mjs`
  (58 English pages, a `/locations/` hub, and a page in every language an entry has copy for: its
  `hinglish`, `hi`, `ta`, `de` … fields; international entries may also carry `currency` and `rules`). Read the rules at the top of
  that file: never claim an office we don't have, every entry needs its own intro and industries, no
  invented local clients. Mathura keeps its own page (`/mathura-vrindavan/`; `/mathura/` 301s there).
  Adding a location: add the entry, add its slug to the location Markdown `noindex` regex in
  `firebase.json` (`npm run check` fails until you do), and for an international one map its time zones
  in `src/i18n/suggest.mjs` if the pill should offer it.

## Accessibility and motion

- Headings split into whole-word lines (`.line > .line__in`) need no label: their text reads in order.
  Only the About title, split into letters, keeps an `aria-label` with the letters `aria-hidden`.
  Decorative canvases and scenes are `aria-hidden`.
- Landmarks: a skip link to `#main`, the header, `main`, the footer (`.contact`, outside `main`, so it
  is the page's contentinfo) and the call button in its own labelled `aside`. The desktop Process
  heading is visually hidden rather than `display: none`, so the stages keep their heading. Impact's
  card labels and the team names are `h3`s.
- Small type on ink stays above 4.5:1 (the phone team roles use the lifted `#8f8dff`, not `--brand-2`).
  The pages pass axe-core (WCAG 2.2 AA + best practices) on desktop and phone.
- With `prefers-reduced-motion`, the hero does not animate, the WebGL glass, the torch and the magnets never start, and the
  scenes, reveals and loops render in their final state.
- There is no loader: the home page is interactive from the first frame; its entrance is CSS only.
- Nothing blocks the context menu, shortcuts, text selection or saving images.
