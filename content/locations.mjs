// The regional landing pages (/lucknow/, /kolkata/, /punjab/, /dubai/, /uk/ …), one reusable template
// (src/components/LocationPage.astro) fed by this list. Read DEVELOPMENT.md "Location pages" first.
//
// Rules that keep these pages honest and out of Google's doorway-page trap:
// - Never claim an office, address or phone number we do not have. Urobins has two offices
//   (SITE.offices): the founder's office in Bengaluru and the studio in Vrindavan. Every other page says
//   plainly that we work with that place remotely, and which office is nearest.
// - Every entry needs its own `intro` and `industries`: the businesses that place is known for and what
//   we build for them. A page that would only swap the city name should not exist.
// - Never invent local clients, results or reviews. Add a real local project to `work` (a slug from
//   content/work.mjs) once one ships there, with the client's permission.
// - Prices are the same published prices everywhere in India (content/estimate.mjs). Clients billed
//   abroad pay the regional adjustment of content/regional-pricing.mjs, which the page states.
//
// Fields
//   slug, name        URL and display name. `inName` reads "in Lucknow" / "in the UAE"
//   kind              'city' | 'state' | 'country'
//   region            the state (Indian cities) or country (international cities) it sits in
//   parent            the slug of its state or country page, if there is one
//   country           ISO code: 'IN' pages are priced in rupees, others show approximate dollars too
//   accent            the place's main language besides English ('hinglish', 'ta', 'bn' … or 'en'): the
//                     language its page offers first. It must have copy (below)
//   office            the nearest Urobins office: 'regional' (Vrindavan studio) or 'head' (Bengaluru)
//   local             true where one of our two offices is in that place (Mathura, Bengaluru and
//                     their states): the page then names the office and its address
//   travel            optional: how far that office is, only where it is genuinely close
//   tz, tzName        international pages: the IANA time zone, for "our hours in your time", and the
//                     city it is named after when the country spans several (New York, Toronto, Sydney)
//   currency          international pages: the local currency, named in the FAQ
//   rules             international pages: the privacy, accessibility and payment rules we build for
//   intro             one or two sentences only this page has
//   industries        [name, what we build for them, service slug] x 3-4
//   faqs              optional extra [question, answer] pairs only this page has
//   <locale code>     the page in that language (`hinglish`, `hi`, `ta`, `bn` …): `intro`, `industries`
//                     as [name, text], and optionally `name`, `travel`, `faqs`; international places
//                     also `currency` and `rules` in that language. Each one builds
//                     /<code>/<slug>/; a place can have several (Bihar: Hinglish, Hindi, Maithili). Bengali and Punjabi are drafts awaiting native
//                     review (TODO(native-review)); their pages stay noindex until src/i18n/locales.mjs
//                     marks the locale reviewed
//   path              optional: the English page lives elsewhere (Mathura is /mathura-vrindavan/, the
//                     studio's own page); only the localized variant is built from this entry

const INDIA_RULES = 'India’s DPDP Act 2023 consent notices, GST invoices, UPI, cards and COD through Razorpay or Cashfree, and hosting in AWS or Google Cloud’s Mumbai and Delhi regions';

export const LOCATIONS = [
  // ---------------------------------------------------------------- Uttar Pradesh and the Hindi belt
  {
    slug: 'mathura', local: true, path: '/mathura-vrindavan/', name: 'Mathura & Vrindavan', inName: 'in Mathura and Vrindavan', kind: 'city', region: 'Uttar Pradesh', parent: 'uttar-pradesh', country: 'IN', accent: 'hinglish', office: 'regional',
    intro: 'Our studio is in Rukmani Vihar, Vrindavan, so Mathura and Vrindavan businesses can meet the team in person.',
    industries: [
      ['Hotels, guest houses and dharamshalas', 'Direct-booking websites with UPI advances, room calendars and WhatsApp confirmations, so fewer bookings pay app commissions.', 'web-development'],
      ['Temples, trusts and puja services', 'Donation pages with 80G receipts, darshan and seva bookings, and live updates on WhatsApp.', 'web-development'],
      ['Sweet shops and local retail', 'Google Maps listings, an online menu or catalogue, and orders on WhatsApp.', 'seo-services'],
    ],
    hinglish: {
      intro: 'Hamara studio Rukmani Vihar, Vrindavan mein hai. Mathura aur Vrindavan ke business owners team se seedha mil sakte hain, bas pehle appointment le lijiye.',
      industries: [
        ['Hotels, guest houses aur dharamshalas', 'Direct-booking website jismein UPI advance, room calendar aur WhatsApp confirmation ho, taaki booking apps ko kam commission dena pade.'],
        ['Mandir, trust aur puja services', 'Donation page 80G receipt ke saath, darshan aur seva booking, aur WhatsApp par updates.'],
        ['Mithai ki dukaan aur local retail', 'Google Maps listing, online menu ya catalogue, aur WhatsApp par orders.'],
      ],
    },
  },
  {
    slug: 'agra', name: 'Agra', kind: 'city', region: 'Uttar Pradesh', parent: 'uttar-pradesh', country: 'IN', accent: 'hinglish', office: 'regional', travel: 'about 70 km from our Vrindavan studio',
    intro: 'Agra runs on visitors and craft: hotels and travel desks around the Taj, leather footwear makers, marble inlay workshops and petha brands that now sell across India.',
    industries: [
      ['Hotels and travel agents', 'Direct-booking sites and tour packages that rank for “Taj Mahal tour” searches, with WhatsApp enquiries in any language.', 'web-development'],
      ['Leather footwear makers and exporters', 'B2B catalogue sites, export enquiry forms and a CRM so buyer leads from abroad are never lost.', 'crm-development'],
      ['Marble inlay and handicraft workshops', 'An online store with international shipping, product photography and Instagram reels.', 'content-studio'],
      ['Petha and sweet brands', 'Online ordering with UPI and COD, gift boxes and Google Maps listings for every outlet.', 'seo-services'],
    ],
    hinglish: {
      travel: 'Vrindavan studio se lagbhag 70 km',
      intro: 'Agra ka business tourism aur craft par chalta hai: Taj ke aas-paas hotels aur travel desks, leather footwear makers, marble inlay workshops aur petha brands jo ab poore India mein bikte hain.',
      industries: [
        ['Hotels aur travel agents', 'Direct-booking site aur tour packages jo “Taj Mahal tour” searches mein rank karein, saath mein WhatsApp enquiries.'],
        ['Leather footwear makers aur exporters', 'B2B catalogue website, export enquiry form aur CRM, taaki bahar ke buyers ki ek bhi lead na chhoote.'],
        ['Marble inlay aur handicraft workshops', 'International shipping wala online store, product photography aur Instagram reels.'],
        ['Petha aur sweet brands', 'UPI aur COD ke saath online ordering, gift boxes, aur har outlet ki Google Maps listing.'],
      ],
    },
  },
  {
    slug: 'lucknow', name: 'Lucknow', kind: 'city', region: 'Uttar Pradesh', parent: 'uttar-pradesh', country: 'IN', accent: 'hinglish', office: 'regional',
    intro: 'Lucknow’s chikankari houses, Awadhi restaurants, coaching institutes and Gomti Nagar clinics are moving online fast, and most need leads they can follow up, not just a website.',
    industries: [
      ['Chikankari and textile brands', 'An online store with UPI and COD, size guides, Instagram shopping and reels that sell.', 'web-development'],
      ['Restaurants and cloud kitchens', 'Your own ordering site and Google Maps presence, so fewer orders pay aggregator commissions.', 'seo-services'],
      ['Coaching institutes and schools', 'Admission landing pages, Meta and Google lead ads, and a CRM that calls back every enquiry.', 'lead-generation'],
      ['Clinics and diagnostic centres', 'Appointment booking, WhatsApp reminders and local SEO for “near me” searches.', 'business-automation'],
    ],
    hinglish: {
      intro: 'Lucknow ke chikankari houses, Awadhi restaurants, coaching institutes aur Gomti Nagar ke clinics tezi se online aa rahe hain. Zyada-tar ko sirf website nahi, aisi leads chahiye jinka follow-up ho sake.',
      industries: [
        ['Chikankari aur textile brands', 'UPI aur COD wala online store, size guide, Instagram shopping aur bikne wale reels.'],
        ['Restaurants aur cloud kitchens', 'Apni ordering website aur Google Maps presence, taaki aggregator commission kam lage.'],
        ['Coaching institutes aur schools', 'Admission landing pages, Meta aur Google lead ads, aur ek CRM jo har enquiry ko call back kare.'],
        ['Clinics aur diagnostic centres', 'Appointment booking, WhatsApp reminders aur “near me” searches ke liye local SEO.'],
      ],
    },
  },
  {
    slug: 'kanpur', name: 'Kanpur', kind: 'city', region: 'Uttar Pradesh', parent: 'uttar-pradesh', country: 'IN', accent: 'hinglish', office: 'regional',
    intro: 'Kanpur is an industrial city: leather and saddlery exporters, textile mills and engineering units, most of whom sell B2B and need buyers to find them online.',
    industries: [
      ['Leather and saddlery exporters', 'Export-ready catalogue websites, SEO for overseas buyer searches and a CRM for RFQs.', 'seo-services'],
      ['Textile and garment units', 'B2B catalogues with price lists behind a login, and WhatsApp order updates.', 'web-development'],
      ['Engineering and manufacturing', 'Dealer and distributor portals, quotation tools and order tracking.', 'crm-development'],
    ],
    hinglish: {
      intro: 'Kanpur ek industrial shehar hai: leather aur saddlery exporters, textile mills aur engineering units. Inmein se zyada-tar B2B bechte hain, aur unhe online buyers chahiye.',
      industries: [
        ['Leather aur saddlery exporters', 'Export-ready catalogue website, overseas buyers ki searches ke liye SEO, aur RFQs ke liye CRM.'],
        ['Textile aur garment units', 'Login ke peeche price list wala B2B catalogue, aur WhatsApp par order updates.'],
        ['Engineering aur manufacturing', 'Dealer aur distributor portals, quotation tools aur order tracking.'],
      ],
    },
  },
  {
    slug: 'varanasi', name: 'Varanasi', kind: 'city', region: 'Uttar Pradesh', parent: 'uttar-pradesh', country: 'IN', accent: 'hinglish', office: 'regional',
    intro: 'Varanasi’s ghat-side hotels, Banarasi silk weavers and puja services serve visitors from all over the world, who search, compare and book on their phones.',
    industries: [
      ['Hotels, homestays and boat tours', 'Direct-booking websites with UPI and card payments, and listings that show up on Google Maps.', 'web-development'],
      ['Banarasi silk and saree brands', 'An online store with international shipping, video catalogues and Instagram marketing.', 'social-media-management'],
      ['Puja and ritual services', 'Booking pages with clear prices, WhatsApp confirmations and reviews.', 'business-automation'],
    ],
    hinglish: {
      intro: 'Varanasi ke ghat wale hotels, Banarasi silk weavers aur puja services duniya bhar ke logon ko serve karte hain, jo phone par hi search, compare aur book karte hain.',
      industries: [
        ['Hotels, homestays aur boat tours', 'UPI aur card payment wali direct-booking website, aur Google Maps par dikhne wali listings.'],
        ['Banarasi silk aur saree brands', 'International shipping wala online store, video catalogue aur Instagram marketing.'],
        ['Puja aur ritual services', 'Saaf prices wale booking pages, WhatsApp confirmations aur reviews.'],
      ],
    },
  },
  {
    slug: 'noida', name: 'Noida', kind: 'city', region: 'Uttar Pradesh', parent: 'uttar-pradesh', country: 'IN', accent: 'hinglish', office: 'regional', travel: 'about 140 km from our Vrindavan studio, straight down the Yamuna Expressway',
    intro: 'Noida mixes SaaS and IT startups in Sector 62 and 63 with electronics and garment manufacturing, and a busy real estate market along the expressway.',
    industries: [
      ['SaaS and tech startups', 'Production-ready MVPs, AI-built app rescue and cloud in your own accounts.', 'mvp-development'],
      ['Real estate developers and brokers', 'Project microsites, Meta lead ads and a CRM that assigns every lead to a salesperson in seconds.', 'lead-generation'],
      ['Manufacturers and exporters', 'B2B websites, dealer portals and SEO for buyer searches.', 'web-development'],
    ],
    hinglish: {
      travel: 'Vrindavan studio se lagbhag 140 km, seedha Yamuna Expressway se',
      intro: 'Noida mein Sector 62 aur 63 ke SaaS aur IT startups bhi hain, electronics aur garment manufacturing bhi, aur expressway ke saath ek bada real estate market bhi.',
      industries: [
        ['SaaS aur tech startups', 'Production-ready MVP, AI-built app rescue, aur aapke apne accounts mein cloud.'],
        ['Real estate developers aur brokers', 'Project microsites, Meta lead ads aur ek CRM jo har lead ko seconds mein salesperson ko assign kare.'],
        ['Manufacturers aur exporters', 'B2B website, dealer portals aur buyer searches ke liye SEO.'],
      ],
    },
  },
  {
    slug: 'delhi', name: 'Delhi', inName: 'in Delhi NCR', kind: 'city', region: 'Delhi NCR', country: 'IN', accent: 'hinglish', office: 'regional', travel: 'a few hours from our Vrindavan studio by the Yamuna Expressway',
    intro: 'From Chandni Chowk and Sadar Bazaar wholesalers to D2C brands, coaching hubs and clinics, Delhi businesses compete hard for the same searches, so speed and follow-up decide who wins.',
    industries: [
      ['Wholesalers and traders', 'B2B catalogues, bulk-order forms and WhatsApp price updates for retailers.', 'web-development'],
      ['D2C and fashion brands', 'Fast online stores, Meta and Google ads, and UGC content that converts.', 'performance-marketing'],
      ['Coaching hubs', 'Lead ads for admissions and a CRM that calls back within minutes.', 'lead-generation'],
      ['Clinics and diagnostics', 'Appointment booking, WhatsApp reminders and local SEO for each branch.', 'seo-services'],
    ],
    hinglish: {
      travel: 'Vrindavan studio se Yamuna Expressway par kuch ghante',
      intro: 'Chandni Chowk aur Sadar Bazaar ke wholesalers se lekar D2C brands, coaching hubs aur clinics tak, Delhi mein sab ek hi searches ke liye compete karte hain. Jo tez hai aur follow-up karta hai, wahi jeet-ta hai.',
      industries: [
        ['Wholesalers aur traders', 'B2B catalogue, bulk-order forms aur retailers ke liye WhatsApp par price updates.'],
        ['D2C aur fashion brands', 'Fast online store, Meta aur Google ads, aur UGC content jo convert kare.'],
        ['Coaching hubs', 'Admissions ke liye lead ads aur ek CRM jo minutes mein call back kare.'],
        ['Clinics aur diagnostics', 'Appointment booking, WhatsApp reminders aur har branch ke liye local SEO.'],
      ],
    },
    hi: {
      // TODO(native-review)
      name: 'दिल्ली',
      travel: 'वृन्दावन studio से यमुना एक्सप्रेसवे पर कुछ घंटे',
      intro: 'चाँदनी चौक और सदर बाज़ार के wholesalers से लेकर D2C brands, coaching hubs और clinics तक, दिल्ली में सब एक ही searches के लिए मुकाबला करते हैं। जो तेज़ है और follow-up करता है, वही जीतता है।',
      industries: [
        ['Wholesalers और व्यापारी', 'B2B catalogue, bulk-order forms और WhatsApp पर price updates।'],
        ['D2C और fashion brands', 'Fast online store, Meta और Google ads, और UGC content।'],
        ['Coaching hubs', 'Admissions के लिए lead ads और मिनटों में call back करने वाला CRM।'],
        ['Clinics और diagnostics', 'Appointment booking, WhatsApp reminders और हर branch का local SEO।'],
      ],
    },
  },
  {
    slug: 'gurugram', name: 'Gurugram', kind: 'city', region: 'Haryana', parent: 'haryana', country: 'IN', accent: 'hinglish', office: 'regional',
    intro: 'Gurugram is startups, corporate services and premium real estate, with the auto-component belt of Manesar next door, and buyers here expect software that feels like a product, not a template.',
    industries: [
      ['Funded startups and SaaS', 'MVPs in about 45 days, product design and cloud that scales.', 'mvp-development'],
      ['Premium real estate', 'Project sites, lead ads and a CRM with site-visit scheduling and follow-ups.', 'crm-development'],
      ['Auto components and manufacturing', 'Dealer portals, quotation tools and B2B SEO.', 'web-development'],
    ],
    hinglish: {
      intro: 'Gurugram matlab startups, corporate services aur premium real estate, aur paas mein Manesar ki auto-component belt. Yahan ke buyers ko template nahi, product jaisa software chahiye.',
      industries: [
        ['Funded startups aur SaaS', 'Lagbhag 45 din mein MVP, product design aur scale hone wala cloud.'],
        ['Premium real estate', 'Project sites, lead ads, aur site-visit scheduling aur follow-up wala CRM.'],
        ['Auto components aur manufacturing', 'Dealer portals, quotation tools aur B2B SEO.'],
      ],
    },
  },
  {
    slug: 'jaipur', name: 'Jaipur', kind: 'city', region: 'Rajasthan', parent: 'rajasthan', country: 'IN', accent: 'hinglish', office: 'regional',
    intro: 'Jaipur sells to the world: gems and jewellery from Johari Bazaar, Sanganeri block prints, heritage hotels and wedding venues, often to buyers who never visit before they pay.',
    industries: [
      ['Gems and jewellery', 'Online stores with certificates, video product pages and secure international payments.', 'web-development'],
      ['Block-print and handicraft brands', 'D2C stores, Instagram and Meta ads, and product shoots from our content studio.', 'content-studio'],
      ['Heritage hotels and wedding venues', 'Direct-booking sites, enquiry CRMs and Google Maps visibility.', 'crm-development'],
    ],
    hinglish: {
      intro: 'Jaipur poori duniya ko bechta hai: Johari Bazaar ke gems aur jewellery, Sanganeri block prints, heritage hotels aur wedding venues, aksar aise buyers ko jo pay karne se pehle kabhi aate bhi nahi.',
      industries: [
        ['Gems aur jewellery', 'Certificates ke saath online store, video product pages aur secure international payments.'],
        ['Block-print aur handicraft brands', 'D2C store, Instagram aur Meta ads, aur hamare content studio se product shoots.'],
        ['Heritage hotels aur wedding venues', 'Direct-booking site, enquiry CRM aur Google Maps visibility.'],
      ],
    },
  },
  {
    slug: 'indore', name: 'Indore', kind: 'city', region: 'Madhya Pradesh', parent: 'madhya-pradesh', country: 'IN', accent: 'hinglish', office: 'regional',
    intro: 'Indore’s namkeen and food brands, pharma distributors, coaching institutes and a growing startup scene all want the same thing: more enquiries, answered faster.',
    industries: [
      ['Namkeen and food brands', 'D2C stores with UPI and COD, distributor portals and performance marketing.', 'performance-marketing'],
      ['Pharma and distribution', 'Order-taking apps for retailers, stock visibility and a CRM for field teams.', 'crm-development'],
      ['Startups', 'Idea sessions, MVPs and launch campaigns from one team.', 'startups'],
    ],
    hinglish: {
      intro: 'Indore ke namkeen aur food brands, pharma distributors, coaching institutes aur badhta hua startup scene, sabko ek hi cheez chahiye: zyada enquiries, aur unka jaldi jawab.',
      industries: [
        ['Namkeen aur food brands', 'UPI aur COD wala D2C store, distributor portals aur performance marketing.'],
        ['Pharma aur distribution', 'Retailers ke liye order-taking app, stock visibility aur field teams ke liye CRM.'],
        ['Startups', 'Ek hi team se idea session, MVP aur launch campaigns.'],
      ],
    },
  },
  {
    slug: 'bhopal', name: 'Bhopal', kind: 'city', region: 'Madhya Pradesh', parent: 'madhya-pradesh', country: 'IN', accent: 'hinglish', office: 'regional',
    intro: 'Bhopal’s schools, coaching centres, hospitals and growing housing projects need websites that bring enquiries and systems that make sure each one is followed up.',
    industries: [
      ['Schools and coaching centres', 'Admission sites, lead ads and fee reminders on WhatsApp.', 'lead-generation'],
      ['Hospitals and clinics', 'Doctor profiles, appointment booking and local SEO.', 'seo-services'],
      ['Real estate and builders', 'Project sites and a CRM for site visits and bookings.', 'crm-development'],
    ],
    hinglish: {
      intro: 'Bhopal ke schools, coaching centres, hospitals aur naye housing projects ko aisi website chahiye jo enquiries laaye, aur aisa system jo har enquiry ka follow-up pakka kare.',
      industries: [
        ['Schools aur coaching centres', 'Admission sites, lead ads aur WhatsApp par fee reminders.'],
        ['Hospitals aur clinics', 'Doctor profiles, appointment booking aur local SEO.'],
        ['Real estate aur builders', 'Project sites, aur site visits aur bookings ke liye CRM.'],
      ],
    },
  },
  {
    slug: 'patna', name: 'Patna', kind: 'city', region: 'Bihar', parent: 'bihar', country: 'IN', accent: 'hinglish', office: 'regional',
    intro: 'Patna is one of India’s biggest coaching and education markets, with hospitals and distributors serving the whole state, and most enquiries now start on a phone.',
    industries: [
      ['Coaching and test prep', 'Batch landing pages, lead ads and a CRM that tracks every call-back.', 'lead-generation'],
      ['Hospitals and diagnostics', 'Online appointments, report delivery on WhatsApp and local SEO.', 'business-automation'],
      ['Distributors and retail', 'Order apps for retailers and simple stock dashboards.', 'mobile-app-development'],
    ],
    hinglish: {
      intro: 'Patna India ke sabse bade coaching aur education markets mein se ek hai, aur yahan ke hospitals aur distributors poore Bihar ko serve karte hain. Aaj zyada-tar enquiries phone se hi shuru hoti hain.',
      industries: [
        ['Coaching aur test prep', 'Batch landing pages, lead ads aur ek CRM jo har call-back track kare.'],
        ['Hospitals aur diagnostics', 'Online appointments, WhatsApp par report delivery aur local SEO.'],
        ['Distributors aur retail', 'Retailers ke liye order app aur simple stock dashboards.'],
      ],
    },
  },
  {
    slug: 'dehradun', name: 'Dehradun', kind: 'city', region: 'Uttarakhand', parent: 'uttarakhand', country: 'IN', accent: 'hinglish', office: 'regional',
    intro: 'Dehradun’s boarding schools, Mussoorie and Rishikesh homestays and wellness retreats attract families and travellers from across India and abroad, who decide online.',
    industries: [
      ['Boarding schools', 'Admission websites, virtual tours and a CRM for parent enquiries.', 'web-development'],
      ['Homestays, resorts and retreats', 'Direct booking, Google Maps visibility and Instagram content.', 'social-media-management'],
      ['Wellness and yoga', 'Course booking with international payments and email follow-ups.', 'business-automation'],
    ],
    hinglish: {
      intro: 'Dehradun ke boarding schools, Mussoorie aur Rishikesh ke homestays aur wellness retreats poore India aur bahar se families aur travellers ko bulate hain, jo online hi decide karte hain.',
      industries: [
        ['Boarding schools', 'Admission website, virtual tours aur parents ki enquiries ke liye CRM.'],
        ['Homestays, resorts aur retreats', 'Direct booking, Google Maps visibility aur Instagram content.'],
        ['Wellness aur yoga', 'International payments ke saath course booking aur email follow-ups.'],
      ],
    },
  },

  // ---------------------------------------------------------------- Punjab and Chandigarh
  {
    slug: 'chandigarh', name: 'Chandigarh', inName: 'in Chandigarh Tricity', kind: 'city', region: 'Punjab & Haryana', parent: 'punjab', country: 'IN', accent: 'pa', office: 'regional',
    intro: 'Chandigarh, Mohali and Panchkula have a strong startup and IT base, busy study-abroad and immigration consultants, and hospitals that serve the whole region.',
    industries: [
      ['Study-abroad and immigration consultants', 'Lead ads, eligibility forms and a CRM that tracks every file from enquiry to visa.', 'crm-development'],
      ['IT startups in Mohali', 'MVPs, product design and cloud in your own accounts.', 'mvp-development'],
      ['Hospitals and clinics', 'Appointment booking, doctor pages and local SEO.', 'seo-services'],
    ],
    pa: {
      // TODO(native-review)
      name: 'ਚੰਡੀਗੜ੍ਹ',
      intro: 'ਚੰਡੀਗੜ੍ਹ, ਮੋਹਾਲੀ ਅਤੇ ਪੰਚਕੂਲਾ ਵਿੱਚ ਮਜ਼ਬੂਤ startup ਅਤੇ IT ਕੰਮ ਹੈ, ਬਹੁਤ ਸਾਰੇ study-abroad ਅਤੇ immigration consultants ਹਨ, ਅਤੇ ਹਸਪਤਾਲ ਜੋ ਪੂਰੇ ਇਲਾਕੇ ਦੀ ਸੇਵਾ ਕਰਦੇ ਹਨ।',
      industries: [
        ['Study-abroad ਅਤੇ immigration consultants', 'Lead ads, eligibility forms ਅਤੇ ਇੱਕ CRM ਜੋ enquiry ਤੋਂ visa ਤੱਕ ਹਰ file ਨੂੰ track ਕਰੇ।'],
        ['ਮੋਹਾਲੀ ਦੇ IT startups', 'MVP, product design ਅਤੇ ਤੁਹਾਡੇ ਆਪਣੇ accounts ਵਿੱਚ cloud।'],
        ['ਹਸਪਤਾਲ ਅਤੇ clinics', 'Appointment booking, doctor pages ਅਤੇ local SEO।'],
      ],
    },
  },
  {
    slug: 'ludhiana', name: 'Ludhiana', kind: 'city', region: 'Punjab', parent: 'punjab', country: 'IN', accent: 'pa', office: 'regional',
    intro: 'Ludhiana makes things: hosiery and woollens, bicycles and their parts, machine tools and auto components, sold through dealers across India and to buyers abroad.',
    industries: [
      ['Hosiery and woollen brands', 'B2B catalogues for retailers, a D2C store and seasonal ad campaigns.', 'web-development'],
      ['Bicycle and auto-parts makers', 'Dealer portals, export enquiry handling and SEO for buyer searches.', 'crm-development'],
      ['Machine tools and engineering', 'Product catalogues with specs and drawings, and a quotation workflow.', 'web-development'],
    ],
    pa: {
      // TODO(native-review)
      name: 'ਲੁਧਿਆਣਾ',
      intro: 'ਲੁਧਿਆਣਾ ਚੀਜ਼ਾਂ ਬਣਾਉਂਦਾ ਹੈ: hosiery ਅਤੇ ਊਨੀ ਕੱਪੜੇ, ਸਾਈਕਲ ਅਤੇ ਉਨ੍ਹਾਂ ਦੇ ਪੁਰਜ਼ੇ, machine tools ਅਤੇ auto components, ਜੋ ਪੂਰੇ ਭਾਰਤ ਦੇ dealers ਅਤੇ ਵਿਦੇਸ਼ੀ buyers ਨੂੰ ਵਿਕਦੇ ਹਨ।',
      industries: [
        ['Hosiery ਅਤੇ ਊਨੀ brands', 'Retailers ਲਈ B2B catalogue, ਇੱਕ D2C store ਅਤੇ ਮੌਸਮੀ ad campaigns।'],
        ['ਸਾਈਕਲ ਅਤੇ auto-parts makers', 'Dealer portals, export enquiries ਦੀ ਸੰਭਾਲ ਅਤੇ buyer searches ਲਈ SEO।'],
        ['Machine tools ਅਤੇ engineering', 'Specs ਅਤੇ drawings ਵਾਲੇ product catalogue, ਅਤੇ quotation workflow।'],
      ],
    },
  },
  {
    slug: 'amritsar', name: 'Amritsar', kind: 'city', region: 'Punjab', parent: 'punjab', country: 'IN', accent: 'pa', office: 'regional',
    intro: 'Amritsar welcomes visitors to the Golden Temple every day, so hotels, travel desks and food brands here compete for travellers who book on their phones, many from abroad.',
    industries: [
      ['Hotels and travel desks', 'Direct-booking websites, Wagah border and city tour packages, and WhatsApp enquiries.', 'web-development'],
      ['Food and sweet brands', 'Online ordering, nationwide shipping and Google Maps listings.', 'seo-services'],
      ['Phulkari and textile sellers', 'Online stores with international shipping and Instagram marketing.', 'social-media-management'],
    ],
    pa: {
      // TODO(native-review)
      name: 'ਅੰਮ੍ਰਿਤਸਰ',
      intro: 'ਅੰਮ੍ਰਿਤਸਰ ਹਰ ਰੋਜ਼ ਸ੍ਰੀ ਹਰਿਮੰਦਰ ਸਾਹਿਬ ਆਉਣ ਵਾਲੇ ਯਾਤਰੀਆਂ ਦਾ ਸਵਾਗਤ ਕਰਦਾ ਹੈ, ਇਸ ਲਈ ਇੱਥੇ ਦੇ hotels, travel desks ਅਤੇ food brands ਉਨ੍ਹਾਂ ਯਾਤਰੀਆਂ ਲਈ ਮੁਕਾਬਲਾ ਕਰਦੇ ਹਨ ਜੋ phone ਤੋਂ book ਕਰਦੇ ਹਨ।',
      industries: [
        ['Hotels ਅਤੇ travel desks', 'Direct-booking website, ਵਾਹਗਾ ਬਾਰਡਰ ਅਤੇ city tour packages, ਅਤੇ WhatsApp enquiries।'],
        ['Food ਅਤੇ ਮਠਿਆਈ brands', 'Online ordering, ਪੂਰੇ ਦੇਸ਼ ਵਿੱਚ shipping ਅਤੇ Google Maps listings।'],
        ['ਫੁਲਕਾਰੀ ਅਤੇ textile sellers', 'International shipping ਵਾਲੇ online store ਅਤੇ Instagram marketing।'],
      ],
    },
  },
  {
    slug: 'jalandhar', name: 'Jalandhar', kind: 'city', region: 'Punjab', parent: 'punjab', country: 'IN', accent: 'pa', office: 'regional',
    intro: 'Jalandhar is India’s sports-goods capital, with leather tanneries and a large NRI community whose families run businesses that serve customers in Canada, the UK and beyond.',
    industries: [
      ['Sports-goods makers and exporters', 'Export catalogue sites, B2B SEO and a CRM for distributor enquiries.', 'seo-services'],
      ['NRI services and immigration', 'Lead ads, document checklists and WhatsApp updates for every file.', 'business-automation'],
      ['Retail and showrooms', 'Google Maps listings, an online catalogue and WhatsApp orders.', 'web-development'],
    ],
    pa: {
      // TODO(native-review)
      name: 'ਜਲੰਧਰ',
      intro: 'ਜਲੰਧਰ ਭਾਰਤ ਦੀ sports-goods ਰਾਜਧਾਨੀ ਹੈ, ਜਿੱਥੇ leather tanneries ਹਨ ਅਤੇ ਵੱਡਾ NRI ਭਾਈਚਾਰਾ ਹੈ, ਜਿਨ੍ਹਾਂ ਦੇ ਪਰਿਵਾਰ Canada, UK ਅਤੇ ਹੋਰ ਦੇਸ਼ਾਂ ਦੇ ਗਾਹਕਾਂ ਲਈ ਕਾਰੋਬਾਰ ਚਲਾਉਂਦੇ ਹਨ।',
      industries: [
        ['Sports-goods makers ਅਤੇ exporters', 'Export catalogue sites, B2B SEO ਅਤੇ distributor enquiries ਲਈ CRM।'],
        ['NRI services ਅਤੇ immigration', 'Lead ads, document checklists ਅਤੇ ਹਰ file ਲਈ WhatsApp updates।'],
        ['Retail ਅਤੇ showrooms', 'Google Maps listings, online catalogue ਅਤੇ WhatsApp orders।'],
      ],
    },
  },

  // ---------------------------------------------------------------- West Bengal
  {
    slug: 'kolkata', name: 'Kolkata', kind: 'city', region: 'West Bengal', parent: 'west-bengal', country: 'IN', accent: 'bn', office: 'head',
    intro: 'Kolkata trades: tea and jute houses, Burrabazar wholesalers, sweet shops with a century of history, and hospitals that serve all of eastern India and beyond.',
    industries: [
      ['Tea, jute and trading houses', 'B2B and export websites, buyer CRMs and SEO for international searches.', 'crm-development'],
      ['Burrabazar wholesalers', 'Catalogue apps for retailers, bulk orders and WhatsApp price updates.', 'mobile-app-development'],
      ['Mishti and food brands', 'Online ordering, festival gift boxes and nationwide shipping.', 'web-development'],
      ['Hospitals and clinics', 'Appointment booking, report delivery on WhatsApp and local SEO.', 'business-automation'],
    ],
    bn: {
      // TODO(native-review)
      name: 'কলকাতা',
      intro: 'কলকাতা ব্যবসার শহর: চা আর পাটের হাউস, বড়বাজারের পাইকারি ব্যবসায়ী, শতবর্ষ পুরোনো মিষ্টির দোকান, আর এমন হাসপাতাল যারা গোটা পূর্ব ভারতকে পরিষেবা দেয়।',
      industries: [
        ['চা, পাট আর ট্রেডিং হাউস', 'B2B আর export website, buyer CRM, আর আন্তর্জাতিক সার্চের জন্য SEO।'],
        ['বড়বাজারের পাইকারি ব্যবসায়ী', 'খুচরো বিক্রেতাদের জন্য catalogue app, bulk order আর WhatsApp-এ দামের আপডেট।'],
        ['মিষ্টি আর ফুড ব্র্যান্ড', 'Online ordering, পুজো আর উৎসবের gift box, আর সারা দেশে shipping।'],
        ['হাসপাতাল আর ক্লিনিক', 'Appointment booking, WhatsApp-এ রিপোর্ট পাঠানো আর local SEO।'],
      ],
    },
  },

  // ---------------------------------------------------------------- West and South India
  {
    slug: 'mumbai', name: 'Mumbai', kind: 'city', region: 'Maharashtra', parent: 'maharashtra', country: 'IN', accent: 'mr', office: 'head',
    intro: 'Mumbai is where many D2C brands, fintechs and media companies are built, and where buyers compare agencies hardest, so we publish our prices and terms up front.',
    industries: [
      ['D2C and consumer brands', 'Fast stores, performance marketing and UGC from our content studio.', 'performance-marketing'],
      ['Fintech and financial services', 'Secure web apps, KYC flows and dashboards, built with audits in mind.', 'web-development'],
      ['Media, events and entertainment', 'Content-heavy websites, ticketing and social media management.', 'social-media-management'],
    ],
    mr: {
      // TODO(native-review)
      name: 'मुंबई',
      intro: 'अनेक D2C brands, fintech आणि media कंपन्या मुंबईत उभ्या राहतात, आणि इथले ग्राहक agencies ची सर्वात कसून तुलना करतात. म्हणून आम्ही आमचे दर आणि अटी आधीच जाहीर करतो.',
      industries: [
        ['D2C आणि consumer brands', 'Fast stores, performance marketing आणि आमच्या content studio मधून UGC.'],
        ['Fintech आणि वित्तीय सेवा', 'Audit लक्षात ठेवून बनवलेले secure web apps, KYC flows आणि dashboards.'],
        ['Media, events आणि मनोरंजन', 'Content-heavy websites, ticketing आणि social media management.'],
      ],
    },
  },
  {
    slug: 'pune', name: 'Pune', kind: 'city', region: 'Maharashtra', parent: 'maharashtra', country: 'IN', accent: 'mr', office: 'head',
    intro: 'Pune pairs a deep SaaS and IT scene with the auto and engineering belts of Chakan and Pimpri-Chinchwad, and a large education sector.',
    industries: [
      ['SaaS startups', 'MVPs, AI-built app rescue and cloud in your own accounts.', 'ai-app-rescue'],
      ['Auto and engineering suppliers', 'Dealer and vendor portals, quotation tools and B2B SEO.', 'crm-development'],
      ['Colleges and training institutes', 'Admission funnels, lead ads and CRM follow-up.', 'lead-generation'],
    ],
    mr: {
      // TODO(native-review)
      name: 'पुणे',
      intro: 'पुण्यात SaaS आणि IT ची मोठी परिसंस्था आहे, चाकण आणि पिंपरी-चिंचवडचा auto आणि engineering पट्टा आहे, आणि मोठे शिक्षण क्षेत्र आहे.',
      industries: [
        ['SaaS startups', 'MVP, AI-built app rescue आणि तुमच्याच accounts मध्ये cloud.'],
        ['Auto आणि engineering suppliers', 'Dealer आणि vendor portals, quotation tools आणि B2B SEO.'],
        ['कॉलेज आणि training institutes', 'Admission funnels, lead ads आणि CRM follow-up.'],
      ],
    },
  },
  {
    slug: 'bengaluru', local: true, name: 'Bengaluru', kind: 'city', region: 'Karnataka', parent: 'karnataka', country: 'IN', accent: 'kn', office: 'head', travel: 'our founder’s office is in Koramangala',
    intro: 'Our founder’s office is in Koramangala, so Bengaluru founders can meet us in person. Most of our startup work starts here: an idea, a deadline and an investor meeting.',
    industries: [
      ['Pre-seed and seed startups', 'Free idea sessions, MVPs in about 45 days and pitch decks for the round.', 'mvp-development'],
      ['SaaS and B2B products', 'Product design, web apps, cloud and SEO for software buyers.', 'web-development'],
      ['Founders with AI-built prototypes', 'We make Lovable, Bolt or Cursor apps safe and ready for real users.', 'ai-app-rescue'],
    ],
    kn: {
      // TODO(native-review)
      name: 'ಬೆಂಗಳೂರು',
      travel: 'ನಮ್ಮ founder’s office ಕೋರಮಂಗಲದಲ್ಲಿದೆ',
      intro: 'ನಮ್ಮ founder’s office ಕೋರಮಂಗಲದಲ್ಲಿದೆ, ಹಾಗಾಗಿ ಬೆಂಗಳೂರಿನ founders ನಮ್ಮನ್ನು ನೇರವಾಗಿ ಭೇಟಿಯಾಗಬಹುದು. ನಮ್ಮ ಹೆಚ್ಚಿನ startup ಕೆಲಸ ಇಲ್ಲೇ ಶುರುವಾಗುತ್ತದೆ: ಒಂದು idea, ಒಂದು deadline ಮತ್ತು ಒಂದು investor meeting.',
      industries: [
        ['Pre-seed ಮತ್ತು seed startups', 'ಉಚಿತ idea sessions, ಸುಮಾರು 45 ದಿನಗಳಲ್ಲಿ MVP ಮತ್ತು round ಗಾಗಿ pitch decks.'],
        ['SaaS ಮತ್ತು B2B products', 'Product design, web apps, cloud ಮತ್ತು SEO.'],
        ['AI-built prototypes ಇರುವ founders', 'Lovable, Bolt ಅಥವಾ Cursor apps ಅನ್ನು ಸುರಕ್ಷಿತ ಮತ್ತು ನಿಜವಾದ users ಗೆ ಸಿದ್ಧ ಮಾಡುತ್ತೇವೆ.'],
      ],
    },
  },
  {
    slug: 'hyderabad', name: 'Hyderabad', kind: 'city', region: 'Telangana', parent: 'telangana', country: 'IN', accent: 'te', office: 'head',
    intro: 'Hyderabad combines pharma and life sciences, a large IT and SaaS base, and one of India’s most active real estate markets.',
    industries: [
      ['Pharma and life sciences', 'Distributor portals, product catalogues and compliant enquiry handling.', 'crm-development'],
      ['IT and SaaS', 'MVPs, product design and cloud and DevOps.', 'mvp-development'],
      ['Real estate', 'Project sites, lead ads and site-visit CRMs.', 'lead-generation'],
    ],
    te: {
      // TODO(native-review)
      name: 'హైదరాబాద్',
      intro: 'హైదరాబాద్‌లో pharma, life sciences, పెద్ద IT మరియు SaaS రంగం, దేశంలోనే అత్యంత చురుకైన real estate మార్కెట్లలో ఒకటి ఉన్నాయి.',
      industries: [
        ['Pharma మరియు life sciences', 'Distributor portals, product catalogues మరియు enquiry handling.'],
        ['IT మరియు SaaS', 'MVP, product design మరియు cloud & DevOps.'],
        ['Real estate', 'Project sites, lead ads మరియు site-visit CRMలు.'],
      ],
    },
  },
  {
    slug: 'chennai', name: 'Chennai', kind: 'city', region: 'Tamil Nadu', parent: 'tamil-nadu', country: 'IN', accent: 'ta', office: 'head',
    intro: 'Chennai is a SaaS hub, a car-manufacturing centre and a destination for medical travel, and each of those buyers checks you out online first.',
    industries: [
      ['SaaS companies', 'Marketing sites that rank, product design and cloud.', 'seo-services'],
      ['Auto and manufacturing', 'Vendor portals, dealer apps and B2B catalogues.', 'web-development'],
      ['Hospitals and medical travel', 'Multilingual enquiry sites, appointment booking and WhatsApp follow-ups.', 'business-automation'],
    ],
    ta: {
      // TODO(native-review)
      name: 'சென்னை',
      intro: 'சென்னை ஒரு SaaS மையம், கார் உற்பத்தி மையம், மருத்துவப் பயணத்தின் இலக்கு; இந்த வாங்குபவர்கள் அனைவரும் முதலில் உங்களை online-இல் சரிபார்க்கிறார்கள்.',
      industries: [
        ['SaaS நிறுவனங்கள்', 'Rank ஆகும் marketing sites, product design மற்றும் cloud.'],
        ['Auto மற்றும் உற்பத்தி', 'Vendor portals, dealer apps மற்றும் B2B catalogues.'],
        ['மருத்துவமனைகள் மற்றும் மருத்துவப் பயணம்', 'பல மொழி enquiry sites, appointment booking மற்றும் WhatsApp follow-ups.'],
      ],
    },
  },
  {
    slug: 'ahmedabad', name: 'Ahmedabad', kind: 'city', region: 'Gujarat', parent: 'gujarat', country: 'IN', accent: 'gu', office: 'head',
    intro: 'Ahmedabad’s textile, pharma and chemicals businesses sell B2B across India and abroad, and its startups are moving quickly into D2C.',
    industries: [
      ['Textile and garment businesses', 'B2B catalogues, distributor apps and D2C stores.', 'web-development'],
      ['Pharma and chemicals', 'Export websites, product finders and buyer CRMs.', 'crm-development'],
      ['D2C startups', 'Stores, performance marketing and content.', 'performance-marketing'],
    ],
    gu: {
      // TODO(native-review)
      name: 'અમદાવાદ',
      intro: 'અમદાવાદના textile, pharma અને chemicals વ્યવસાયો આખા ભારત અને વિદેશમાં B2B વેચે છે, અને અહીંના startups ઝડપથી D2C તરફ વળી રહ્યા છે.',
      industries: [
        ['Textile અને garment વ્યવસાય', 'B2B catalogues, distributor apps અને D2C stores.'],
        ['Pharma અને chemicals', 'Export websites, product finders અને buyer CRMs.'],
        ['D2C startups', 'Stores, performance marketing અને content.'],
      ],
    },
  },
  {
    slug: 'surat', name: 'Surat', kind: 'city', region: 'Gujarat', parent: 'gujarat', country: 'IN', accent: 'gu', office: 'head',
    intro: 'Surat cuts most of the world’s diamonds and weaves much of India’s synthetic textiles, and its traders need catalogues and order systems that keep up.',
    industries: [
      ['Diamond and jewellery traders', 'Secure B2B inventory portals, certificates and buyer logins.', 'web-development'],
      ['Saree and textile wholesalers', 'Catalogue apps for resellers, bulk orders and WhatsApp updates.', 'mobile-app-development'],
      ['Manufacturers', 'Order tracking, dealer portals and simple ERPs.', 'crm-development'],
    ],
    gu: {
      // TODO(native-review)
      name: 'સુરત',
      intro: 'સુરત દુનિયાના મોટા ભાગના હીરા કાપે છે અને ભારતનું ઘણું synthetic કાપડ વણે છે; અહીંના વેપારીઓને ઝડપી catalogues અને order systems જોઈએ.',
      industries: [
        ['હીરા અને ઝવેરાતના વેપારી', 'Secure B2B inventory portals, certificates અને buyer logins.'],
        ['સાડી અને કાપડના જથ્થાબંધ વેપારી', 'Resellers માટે catalogue apps, bulk orders અને WhatsApp updates.'],
        ['Manufacturers', 'Order tracking, dealer portals અને સરળ ERP.'],
      ],
    },
  },
  {
    slug: 'kochi', name: 'Kochi', kind: 'city', region: 'Kerala', parent: 'kerala', country: 'IN', accent: 'en', office: 'head',
    intro: 'Kochi’s tourism and ayurveda businesses, spice and seafood exporters and Gulf-connected families serve customers across the world.',
    industries: [
      ['Ayurveda resorts and tourism', 'Direct-booking sites with international payments and Instagram content.', 'web-development'],
      ['Spice and seafood exporters', 'Export websites, buyer CRMs and B2B SEO.', 'seo-services'],
      ['Clinics and hospitals', 'Appointment booking and WhatsApp reminders.', 'business-automation'],
    ],
  },

  // ---------------------------------------------------------------- Indian states
  {
    slug: 'uttar-pradesh', local: true, name: 'Uttar Pradesh', inName: 'in Uttar Pradesh', kind: 'state', region: 'India', country: 'IN', accent: 'hinglish', office: 'regional',
    intro: 'Our studio is in Vrindavan, so Uttar Pradesh is home ground: from Noida’s startups to Agra’s hotels, Kanpur’s exporters and Lucknow’s retailers.',
    industries: [
      ['Hotels, travel and pilgrimage', 'Direct booking with UPI, WhatsApp confirmations and Google Maps.', 'web-development'],
      ['Exporters and manufacturers', 'B2B catalogues, export SEO and buyer CRMs.', 'crm-development'],
      ['Coaching and education', 'Admission funnels, lead ads and call-backs within minutes.', 'lead-generation'],
    ],
    hinglish: {
      intro: 'Hamara studio Vrindavan mein hai, isliye Uttar Pradesh hamara apna ghar hai: Noida ke startups se lekar Agra ke hotels, Kanpur ke exporters aur Lucknow ke retailers tak.',
      industries: [
        ['Hotels, travel aur teerth yatra', 'UPI ke saath direct booking, WhatsApp confirmations aur Google Maps.'],
        ['Exporters aur manufacturers', 'B2B catalogue, export SEO aur buyer CRM.'],
        ['Coaching aur education', 'Admission funnels, lead ads aur minutes mein call-back.'],
      ],
    },
    hi: {
      // TODO(native-review)
      name: 'उत्तर प्रदेश',
      intro: 'हमारा studio वृन्दावन में है, इसलिए उत्तर प्रदेश हमारा अपना घर है: नोएडा के startups से लेकर आगरा के होटल, कानपुर के exporters और लखनऊ के retailers तक।',
      industries: [
        ['होटल, यात्रा और तीर्थ', 'UPI के साथ direct booking, WhatsApp confirmations और Google Maps।'],
        ['Exporters और manufacturers', 'B2B catalogue, export SEO और buyer CRM।'],
        ['Coaching और शिक्षा', 'Admission funnels, lead ads और मिनटों में call-back।'],
      ],
    },
  },
  {
    slug: 'haryana', name: 'Haryana', inName: 'in Haryana', kind: 'state', region: 'India', country: 'IN', accent: 'hinglish', office: 'regional',
    intro: 'Haryana runs from Gurugram’s startups and offices to the auto belt of Manesar, the textile mills of Panipat and the farm businesses around Karnal and Hisar.',
    industries: [
      ['Startups and corporate services', 'MVPs, product design and cloud.', 'mvp-development'],
      ['Auto, textile and manufacturing', 'Dealer portals, B2B catalogues and export SEO.', 'web-development'],
      ['Agri and dairy businesses', 'Ordering apps for retailers and simple stock and delivery tracking.', 'mobile-app-development'],
    ],
    hinglish: {
      intro: 'Haryana mein Gurugram ke startups aur offices se lekar Manesar ki auto belt, Panipat ki textile mills aur Karnal-Hisar ke agri business tak sab kuch hai.',
      industries: [
        ['Startups aur corporate services', 'MVP, product design aur cloud.'],
        ['Auto, textile aur manufacturing', 'Dealer portals, B2B catalogue aur export SEO.'],
        ['Agri aur dairy business', 'Retailers ke liye ordering app aur simple stock aur delivery tracking.'],
      ],
    },
    hi: {
      // TODO(native-review)
      name: 'हरियाणा',
      intro: 'हरियाणा में गुरुग्राम के startups और offices से लेकर मानेसर की auto belt, पानीपत की textile mills और करनाल-हिसार के कृषि व्यवसाय तक सब कुछ है।',
      industries: [
        ['Startups और corporate services', 'MVP, product design और cloud।'],
        ['Auto, textile और manufacturing', 'Dealer portals, B2B catalogue और export SEO।'],
        ['कृषि और dairy व्यवसाय', 'Retailers के लिए ordering app और stock व delivery tracking।'],
      ],
    },
  },
  {
    slug: 'rajasthan', name: 'Rajasthan', inName: 'in Rajasthan', kind: 'state', region: 'India', country: 'IN', accent: 'hinglish', office: 'regional',
    intro: 'Rajasthan sells heritage and craft to the world: Jaipur’s jewellery, Udaipur’s and Jodhpur’s hotels, Jodhpur’s furniture exporters and the state’s marble and stone trade.',
    industries: [
      ['Heritage hotels and wedding venues', 'Direct booking, enquiry CRMs and Instagram content.', 'crm-development'],
      ['Jewellery, furniture and handicrafts', 'Online stores and export catalogues with international shipping.', 'web-development'],
      ['Marble and stone traders', 'B2B catalogues with photos, specs and quote requests.', 'seo-services'],
    ],
    hinglish: {
      intro: 'Rajasthan duniya ko heritage aur craft bechta hai: Jaipur ki jewellery, Udaipur aur Jodhpur ke hotels, Jodhpur ke furniture exporters aur marble-stone ka vyapar.',
      industries: [
        ['Heritage hotels aur wedding venues', 'Direct booking, enquiry CRM aur Instagram content.'],
        ['Jewellery, furniture aur handicrafts', 'International shipping ke saath online store aur export catalogue.'],
        ['Marble aur stone traders', 'Photos, specs aur quote request ke saath B2B catalogue.'],
      ],
    },
    hi: {
      // TODO(native-review)
      name: 'राजस्थान',
      intro: 'राजस्थान दुनिया को विरासत और शिल्प बेचता है: जयपुर के गहने, उदयपुर और जोधपुर के होटल, जोधपुर के furniture exporters और मार्बल-पत्थर का व्यापार।',
      industries: [
        ['Heritage होटल और wedding venues', 'Direct booking, enquiry CRM और Instagram content।'],
        ['गहने, furniture और हस्तशिल्प', 'International shipping के साथ online store और export catalogue।'],
        ['मार्बल और पत्थर व्यापारी', 'Photos, specs और quote request के साथ B2B catalogue।'],
      ],
    },
  },
  {
    slug: 'madhya-pradesh', name: 'Madhya Pradesh', inName: 'in Madhya Pradesh', kind: 'state', region: 'India', country: 'IN', accent: 'hinglish', office: 'regional',
    intro: 'Madhya Pradesh’s businesses range from Indore’s food brands and startups to Bhopal’s schools and hospitals and the state’s growing tourism around its national parks.',
    industries: [
      ['Food brands and distributors', 'D2C stores, distributor apps and ads.', 'performance-marketing'],
      ['Education and healthcare', 'Lead funnels, appointment booking and local SEO.', 'lead-generation'],
      ['Wildlife and heritage tourism', 'Resort booking sites and Instagram content.', 'web-development'],
    ],
    hinglish: {
      intro: 'Madhya Pradesh mein Indore ke food brands aur startups se lekar Bhopal ke schools aur hospitals, aur national parks ke aas-paas badhta tourism, sab hai.',
      industries: [
        ['Food brands aur distributors', 'D2C store, distributor app aur ads.'],
        ['Education aur healthcare', 'Lead funnels, appointment booking aur local SEO.'],
        ['Wildlife aur heritage tourism', 'Resort booking sites aur Instagram content.'],
      ],
    },
    hi: {
      // TODO(native-review)
      name: 'मध्य प्रदेश',
      intro: 'मध्य प्रदेश में इंदौर के food brands और startups से लेकर भोपाल के स्कूल और अस्पताल, और national parks के आसपास बढ़ता पर्यटन है।',
      industries: [
        ['Food brands और distributors', 'D2C store, distributor app और ads।'],
        ['शिक्षा और स्वास्थ्य', 'Lead funnels, appointment booking और local SEO।'],
        ['Wildlife और heritage पर्यटन', 'Resort booking sites और Instagram content।'],
      ],
    },
  },
  {
    slug: 'bihar', name: 'Bihar', inName: 'in Bihar', kind: 'state', region: 'India', country: 'IN', accent: 'hinglish', office: 'regional',
    intro: 'Bihar’s coaching institutes, hospitals, distributors and pilgrimage towns like Bodh Gaya need enquiries online and fast, reliable follow-up.',
    industries: [
      ['Coaching and schools', 'Admission funnels and CRM follow-up.', 'lead-generation'],
      ['Hospitals and diagnostics', 'Appointments and reports on WhatsApp.', 'business-automation'],
      ['Pilgrimage tourism', 'Hotel and tour booking sites for visitors from India and abroad.', 'web-development'],
    ],
    hinglish: {
      intro: 'Bihar ke coaching institutes, hospitals, distributors aur Bodh Gaya jaise teerth sthal, sabko online enquiries aur tez, bharosemand follow-up chahiye.',
      industries: [
        ['Coaching aur schools', 'Admission funnels aur CRM follow-up.'],
        ['Hospitals aur diagnostics', 'WhatsApp par appointments aur reports.'],
        ['Teerth tourism', 'India aur videsh ke yatriyon ke liye hotel aur tour booking sites.'],
      ],
    },
    hi: {
      // TODO(native-review)
      name: 'बिहार',
      intro: 'बिहार के coaching institutes, अस्पताल, distributors और बोधगया जैसे तीर्थ स्थल, सबको online enquiries और तेज़, भरोसेमंद follow-up चाहिए।',
      industries: [
        ['Coaching और स्कूल', 'Admission funnels और CRM follow-up।'],
        ['अस्पताल और diagnostics', 'WhatsApp पर appointments और reports।'],
        ['तीर्थ पर्यटन', 'भारत और विदेश के यात्रियों के लिए होटल और tour booking sites।'],
      ],
    },
  },
  {
    slug: 'uttarakhand', name: 'Uttarakhand', inName: 'in Uttarakhand', kind: 'state', region: 'India', country: 'IN', accent: 'hinglish', office: 'regional',
    intro: 'Uttarakhand lives on travel and learning: Rishikesh’s yoga schools, hill-station homestays, Char Dham operators and Dehradun’s boarding schools.',
    industries: [
      ['Yoga and wellness schools', 'Course booking with international payments and email follow-ups.', 'business-automation'],
      ['Homestays and tour operators', 'Direct booking, Google Maps and Instagram content.', 'web-development'],
      ['Boarding schools', 'Admission sites and parent-enquiry CRMs.', 'crm-development'],
    ],
    hinglish: {
      intro: 'Uttarakhand travel aur padhai par chalta hai: Rishikesh ke yoga schools, pahadon ke homestays, Char Dham operators aur Dehradun ke boarding schools.',
      industries: [
        ['Yoga aur wellness schools', 'International payments ke saath course booking aur email follow-ups.'],
        ['Homestays aur tour operators', 'Direct booking, Google Maps aur Instagram content.'],
        ['Boarding schools', 'Admission sites aur parents ki enquiries ke liye CRM.'],
      ],
    },
    hi: {
      // TODO(native-review)
      name: 'उत्तराखण्ड',
      intro: 'उत्तराखण्ड यात्रा और पढ़ाई पर चलता है: ऋषिकेश के yoga schools, पहाड़ों के homestays, चारधाम operators और देहरादून के boarding schools।',
      industries: [
        ['Yoga और wellness schools', 'International payments के साथ course booking और email follow-ups।'],
        ['Homestays और tour operators', 'Direct booking, Google Maps और Instagram content।'],
        ['Boarding schools', 'Admission sites और अभिभावकों की enquiries के लिए CRM।'],
      ],
    },
  },
  {
    slug: 'punjab', name: 'Punjab', inName: 'in Punjab', kind: 'state', region: 'India', country: 'IN', accent: 'pa', office: 'regional',
    intro: 'Punjab builds and exports: Ludhiana’s hosiery and cycle parts, Jalandhar’s sports goods, Amritsar’s hotels and food, and immigration consultants in every city.',
    industries: [
      ['Manufacturers and exporters', 'B2B catalogues, dealer portals and export SEO.', 'web-development'],
      ['Immigration and study-abroad', 'Lead ads and a CRM that tracks every file.', 'crm-development'],
      ['Hotels, food and retail', 'Direct booking, online ordering and Google Maps.', 'seo-services'],
    ],
    pa: {
      // TODO(native-review)
      name: 'ਪੰਜਾਬ',
      intro: 'ਪੰਜਾਬ ਬਣਾਉਂਦਾ ਵੀ ਹੈ ਅਤੇ export ਵੀ ਕਰਦਾ ਹੈ: ਲੁਧਿਆਣੇ ਦੀ hosiery ਅਤੇ ਸਾਈਕਲ ਪੁਰਜ਼ੇ, ਜਲੰਧਰ ਦਾ sports goods, ਅੰਮ੍ਰਿਤਸਰ ਦੇ hotels ਅਤੇ ਖਾਣਾ, ਅਤੇ ਹਰ ਸ਼ਹਿਰ ਵਿੱਚ immigration consultants।',
      industries: [
        ['Manufacturers ਅਤੇ exporters', 'B2B catalogue, dealer portals ਅਤੇ export SEO।'],
        ['Immigration ਅਤੇ study-abroad', 'Lead ads ਅਤੇ ਇੱਕ CRM ਜੋ ਹਰ file ਨੂੰ track ਕਰੇ।'],
        ['Hotels, food ਅਤੇ retail', 'Direct booking, online ordering ਅਤੇ Google Maps।'],
      ],
    },
  },
  {
    slug: 'west-bengal', name: 'West Bengal', inName: 'in West Bengal', kind: 'state', region: 'India', country: 'IN', accent: 'bn', office: 'head',
    intro: 'West Bengal’s businesses run from Kolkata’s trading houses to Darjeeling’s tea estates and Siliguri’s distributors serving the Northeast.',
    industries: [
      ['Tea estates and exporters', 'Export websites, D2C tea stores and buyer CRMs.', 'web-development'],
      ['Distributors and wholesalers', 'Order apps for retailers and delivery tracking.', 'mobile-app-development'],
      ['Hospitals, schools and retail', 'Booking, admissions and local SEO.', 'seo-services'],
    ],
    bn: {
      // TODO(native-review)
      name: 'পশ্চিমবঙ্গ',
      intro: 'পশ্চিমবঙ্গের ব্যবসা কলকাতার ট্রেডিং হাউস থেকে দার্জিলিংয়ের চা-বাগান আর উত্তর-পূর্বে মাল পাঠানো শিলিগুড়ির ডিস্ট্রিবিউটর পর্যন্ত ছড়িয়ে।',
      industries: [
        ['চা-বাগান আর exporter', 'Export website, D2C চায়ের store আর buyer CRM।'],
        ['ডিস্ট্রিবিউটর আর পাইকারি ব্যবসায়ী', 'খুচরো বিক্রেতাদের জন্য order app আর delivery tracking।'],
        ['হাসপাতাল, স্কুল আর খুচরো ব্যবসা', 'Booking, admission আর local SEO।'],
      ],
    },
  },
  {
    slug: 'maharashtra', name: 'Maharashtra', inName: 'in Maharashtra', kind: 'state', region: 'India', country: 'IN', accent: 'mr', office: 'head',
    intro: 'Maharashtra spans Mumbai’s brands and fintechs, Pune’s SaaS and auto suppliers and Nashik’s wine and agri businesses.',
    industries: [
      ['Consumer brands and fintech', 'Stores, secure web apps and performance marketing.', 'performance-marketing'],
      ['SaaS and engineering', 'MVPs, vendor portals and cloud.', 'mvp-development'],
      ['Agri and food businesses', 'D2C stores and distributor apps.', 'web-development'],
    ],
    mr: {
      // TODO(native-review)
      name: 'महाराष्ट्र',
      intro: 'महाराष्ट्रात मुंबईचे brands आणि fintech, पुण्याचे SaaS आणि auto suppliers, आणि नाशिकचे wine आणि शेती व्यवसाय आहेत.',
      industries: [
        ['Consumer brands आणि fintech', 'Stores, secure web apps आणि performance marketing.'],
        ['SaaS आणि engineering', 'MVP, vendor portals आणि cloud.'],
        ['शेती आणि अन्न व्यवसाय', 'D2C stores आणि distributor apps.'],
      ],
    },
  },
  {
    slug: 'karnataka', local: true, name: 'Karnataka', inName: 'in Karnataka', kind: 'state', region: 'India', country: 'IN', accent: 'kn', office: 'head',
    intro: 'Our founder’s office is in Bengaluru. Beyond the city, Karnataka’s Mysuru silk and sandalwood brands, Mangaluru’s exporters and Coorg’s coffee estates sell across India.',
    industries: [
      ['Startups', 'Idea sessions, MVPs and pitch decks.', 'startups'],
      ['Coffee, silk and sandalwood brands', 'D2C stores and content.', 'web-development'],
      ['Exporters', 'B2B websites and export SEO.', 'seo-services'],
    ],
    kn: {
      // TODO(native-review)
      name: 'ಕರ್ನಾಟಕ',
      intro: 'ನಮ್ಮ founder’s office ಬೆಂಗಳೂರಿನಲ್ಲಿದೆ. ನಗರದ ಆಚೆಗೆ, ಮೈಸೂರಿನ ರೇಷ್ಮೆ ಮತ್ತು ಶ್ರೀಗಂಧ brands, ಮಂಗಳೂರಿನ exporters ಮತ್ತು ಕೊಡಗಿನ ಕಾಫಿ ತೋಟಗಳು ದೇಶದಾದ್ಯಂತ ಮಾರುತ್ತವೆ.',
      industries: [
        ['Startups', 'Idea sessions, MVP ಮತ್ತು pitch decks.'],
        ['ಕಾಫಿ, ರೇಷ್ಮೆ ಮತ್ತು ಶ್ರೀಗಂಧ brands', 'D2C stores ಮತ್ತು content.'],
        ['Exporters', 'B2B websites ಮತ್ತು export SEO.'],
      ],
    },
  },
  {
    slug: 'tamil-nadu', name: 'Tamil Nadu', inName: 'in Tamil Nadu', kind: 'state', region: 'India', country: 'IN', accent: 'ta', office: 'head',
    intro: 'Tamil Nadu’s manufacturing runs from Chennai’s car plants to Tiruppur’s knitwear and Coimbatore’s pumps and textiles, with Chennai’s SaaS and hospitals alongside.',
    industries: [
      ['Knitwear and textile exporters', 'Export catalogues, buyer CRMs and B2B SEO.', 'crm-development'],
      ['Engineering and pumps', 'Dealer portals and product finders.', 'web-development'],
      ['SaaS and healthcare', 'Marketing sites, product design and booking systems.', 'seo-services'],
    ],
    ta: {
      // TODO(native-review)
      name: 'தமிழ்நாடு',
      intro: 'தமிழ்நாட்டின் உற்பத்தி சென்னையின் கார் தொழிற்சாலைகள் முதல் திருப்பூரின் பின்னலாடை, கோயம்புத்தூரின் pumps மற்றும் ஜவுளி வரை பரவியுள்ளது.',
      industries: [
        ['பின்னலாடை மற்றும் ஜவுளி ஏற்றுமதியாளர்கள்', 'Export catalogues, buyer CRMs மற்றும் B2B SEO.'],
        ['Engineering மற்றும் pumps', 'Dealer portals மற்றும் product finders.'],
        ['SaaS மற்றும் சுகாதாரம்', 'Marketing sites, product design மற்றும் booking systems.'],
      ],
    },
  },
  {
    slug: 'gujarat', name: 'Gujarat', inName: 'in Gujarat', kind: 'state', region: 'India', country: 'IN', accent: 'gu', office: 'head',
    intro: 'Gujarat trades everywhere: Surat’s diamonds and textiles, Ahmedabad’s pharma and chemicals, Rajkot’s engineering and Morbi’s ceramics.',
    industries: [
      ['Diamonds, textiles and ceramics', 'B2B catalogues, reseller apps and export SEO.', 'web-development'],
      ['Pharma and chemicals', 'Export websites and buyer CRMs.', 'crm-development'],
      ['Engineering', 'Dealer portals and quotation workflows.', 'business-automation'],
    ],
    gu: {
      // TODO(native-review)
      name: 'ગુજરાત',
      intro: 'ગુજરાત દરેક જગ્યાએ વેપાર કરે છે: સુરતના હીરા અને કાપડ, અમદાવાદનું pharma અને chemicals, રાજકોટનું engineering અને મોરબીના ceramics.',
      industries: [
        ['હીરા, કાપડ અને ceramics', 'B2B catalogues, reseller apps અને export SEO.'],
        ['Pharma અને chemicals', 'Export websites અને buyer CRMs.'],
        ['Engineering', 'Dealer portals અને quotation workflows.'],
      ],
    },
  },
  {
    slug: 'telangana', name: 'Telangana', inName: 'in Telangana', kind: 'state', region: 'India', country: 'IN', accent: 'te', office: 'head',
    intro: 'Telangana’s business centres on Hyderabad: pharma, IT and SaaS, and a fast-growing real estate market.',
    industries: [
      ['Pharma and life sciences', 'Distributor portals and product catalogues.', 'crm-development'],
      ['IT and SaaS', 'MVPs, product design and cloud.', 'mvp-development'],
      ['Real estate', 'Lead ads and site-visit CRMs.', 'lead-generation'],
    ],
    te: {
      // TODO(native-review)
      name: 'తెలంగాణ',
      intro: 'తెలంగాణ వ్యాపారం హైదరాబాద్ చుట్టూ తిరుగుతుంది: pharma, IT మరియు SaaS, వేగంగా పెరుగుతున్న real estate.',
      industries: [
        ['Pharma మరియు life sciences', 'Distributor portals మరియు product catalogues.'],
        ['IT మరియు SaaS', 'MVP, product design మరియు cloud.'],
        ['Real estate', 'Lead ads మరియు site-visit CRMలు.'],
      ],
    },
  },
  {
    slug: 'kerala', name: 'Kerala', inName: 'in Kerala', kind: 'state', region: 'India', country: 'IN', accent: 'en', office: 'head',
    intro: 'Kerala’s tourism, ayurveda, spice and seafood businesses serve customers worldwide, and many families run businesses between Kerala and the Gulf.',
    industries: [
      ['Tourism and ayurveda', 'Direct-booking sites with international payments.', 'web-development'],
      ['Spice and seafood exporters', 'Export websites and buyer CRMs.', 'crm-development'],
      ['Gulf-connected businesses', 'One website and CRM for customers in India and the UAE.', 'business-automation'],
    ],
  },

  // ---------------------------------------------------------------- More states (English, and Telugu / Hindi where noted)
  {
    slug: 'andhra-pradesh', name: 'Andhra Pradesh', inName: 'in Andhra Pradesh', kind: 'state', region: 'India', country: 'IN', accent: 'te', office: 'head',
    intro: 'Andhra Pradesh runs on its coast and its farms: Visakhapatnam’s port and pharma units, aquaculture exporters, Guntur’s chilli trade and Tirupati’s pilgrim economy.',
    industries: [
      ['Aquaculture and food exporters', 'Export websites, buyer CRMs and B2B SEO.', 'crm-development'],
      ['Pharma and port businesses in Vizag', 'Distributor portals, tracking and internal tools.', 'web-development'],
      ['Pilgrimage hotels and travel', 'Direct-booking sites with UPI and WhatsApp confirmations.', 'business-automation'],
    ],
    te: {
      // TODO(native-review)
      name: 'ఆంధ్రప్రదేశ్',
      intro: 'ఆంధ్రప్రదేశ్ తీరం, పొలాల మీద నడుస్తుంది: విశాఖపట్నం port మరియు pharma, ఆక్వా ఎగుమతిదారులు, గుంటూరు మిర్చి వ్యాపారం, తిరుపతి యాత్రికుల ఆర్థిక వ్యవస్థ.',
      industries: [
        ['ఆక్వా మరియు ఆహార ఎగుమతిదారులు', 'Export websites, buyer CRMలు మరియు B2B SEO.'],
        ['విశాఖ pharma మరియు port వ్యాపారాలు', 'Distributor portals, tracking మరియు internal tools.'],
        ['యాత్రా హోటళ్ళు మరియు ట్రావెల్', 'UPI మరియు WhatsApp confirmations తో direct-booking sites.'],
      ],
    },
  },
  {
    slug: 'odisha', name: 'Odisha', inName: 'in Odisha', kind: 'state', region: 'India', country: 'IN', accent: 'en', office: 'head',
    intro: 'Odisha’s businesses span Bhubaneswar’s IT parks, the temple coast of Puri and Konark, the steel and mining belt, and Sambalpuri handloom weavers.',
    industries: [
      ['Temple-coast hotels and tours', 'Direct booking, Google Maps and Instagram content.', 'web-development'],
      ['Steel, mining and industrial suppliers', 'Vendor portals, quotation tools and B2B SEO.', 'crm-development'],
      ['Handloom and craft brands', 'Online stores with nationwide shipping.', 'social-media-management'],
    ],
  },
  {
    slug: 'bhubaneswar', name: 'Bhubaneswar', kind: 'city', region: 'Odisha', parent: 'odisha', country: 'IN', accent: 'en', office: 'head',
    intro: 'Bhubaneswar, the Temple City, now also has an IT and startup base around Infocity, colleges and hospitals that serve the whole state.',
    industries: [
      ['IT companies and startups', 'MVPs, product design and cloud.', 'mvp-development'],
      ['Colleges and coaching', 'Admission funnels and CRM follow-up.', 'lead-generation'],
      ['Hospitals and clinics', 'Appointment booking and local SEO.', 'seo-services'],
    ],
  },
  {
    slug: 'assam', name: 'Assam', inName: 'in Assam', kind: 'state', region: 'India', country: 'IN', accent: 'en', office: 'regional',
    intro: 'Assam grows much of India’s tea, weaves Muga and Eri silk, welcomes Kaziranga’s visitors and, through Guwahati, supplies the whole Northeast.',
    industries: [
      ['Tea estates and tea brands', 'D2C tea stores, export websites and buyer CRMs.', 'web-development'],
      ['Silk and handloom', 'Online stores and Instagram marketing.', 'social-media-management'],
      ['Wildlife and river tourism', 'Resort and tour booking sites.', 'business-automation'],
    ],
  },
  {
    slug: 'guwahati', name: 'Guwahati', kind: 'city', region: 'Assam', parent: 'assam', country: 'IN', accent: 'en', office: 'regional',
    intro: 'Guwahati is the Northeast’s trading gateway: distributors, hospitals, colleges and travel desks serving seven states.',
    industries: [
      ['Distributors and wholesalers', 'Order apps for retailers across the Northeast.', 'mobile-app-development'],
      ['Hospitals and diagnostics', 'Appointments and reports on WhatsApp.', 'business-automation'],
      ['Northeast travel operators', 'Tour booking sites and Google Maps.', 'seo-services'],
    ],
  },
  {
    slug: 'goa', name: 'Goa', inName: 'in Goa', kind: 'state', region: 'India', country: 'IN', accent: 'en', office: 'head',
    intro: 'Goa lives on hospitality, villas and its own food and drink brands, with a pharma and manufacturing base most visitors never see.',
    industries: [
      ['Hotels, homestays and villas', 'Direct-booking sites so fewer stays pay commission.', 'web-development'],
      ['Real estate', 'Villa listings, lead ads and CRMs for buyers in India and abroad.', 'lead-generation'],
      ['Cashew, feni and food brands', 'D2C stores and Instagram content.', 'content-studio'],
    ],
  },
  {
    slug: 'jharkhand', name: 'Jharkhand', inName: 'in Jharkhand', kind: 'state', region: 'India', country: 'IN', accent: 'hi', office: 'regional',
    intro: 'Jharkhand pairs Jamshedpur’s steel and engineering suppliers with Ranchi’s colleges and hospitals, and Dokra metal craft and forest produce sold across India.',
    industries: [
      ['Engineering and steel suppliers', 'Vendor portals, quotation tools and B2B SEO.', 'crm-development'],
      ['Colleges and hospitals', 'Admission funnels, appointments and local SEO.', 'lead-generation'],
      ['Crafts and forest produce', 'Online stores with nationwide shipping.', 'web-development'],
    ],
    hi: {
      // TODO(native-review)
      name: 'झारखण्ड',
      intro: 'झारखण्ड में जमशेदपुर के steel और engineering suppliers, राँची के कॉलेज और अस्पताल, और देशभर में बिकने वाला डोकरा शिल्प और वन उपज है।',
      industries: [
        ['Engineering और steel suppliers', 'Vendor portals, quotation tools और B2B SEO।'],
        ['कॉलेज और अस्पताल', 'Admission funnels, appointments और local SEO।'],
        ['शिल्प और वन उपज', 'देशभर में shipping के साथ online store।'],
      ],
    },
  },

  // ---------------------------------------------------------------- International (English; no language ask)
  {
    slug: 'uae', name: 'UAE', inName: 'in the UAE', kind: 'country', region: 'United Arab Emirates', country: 'AE', accent: 'en', office: 'head', tz: 'Asia/Dubai', currency: 'UAE dirhams (AED)',
    rules: 'the UAE’s PDPL (Federal Decree-Law No. 45 of 2021), Arabic and right-to-left layouts, VAT-ready invoices, and payments through Stripe, Telr or Network International',
    intro: 'UAE businesses hire Indian product teams for the same reason they hire Indian talent: strong engineering, a short flight and working hours that overlap almost completely.',
    industries: [
      ['Real estate brokers and developers', 'Project sites in English and Arabic, lead ads and CRMs with WhatsApp follow-up.', 'crm-development'],
      ['Trading and logistics companies', 'Customer portals, quotation tools and shipment tracking.', 'web-development'],
      ['Restaurants, clinics and salons', 'Booking and ordering, Google Maps and Instagram.', 'business-automation'],
    ],
  },
  {
    slug: 'dubai', name: 'Dubai', kind: 'city', region: 'United Arab Emirates', parent: 'uae', country: 'AE', accent: 'en', office: 'head', tz: 'Asia/Dubai', currency: 'UAE dirhams (AED)',
    rules: 'the UAE’s PDPL (or the DIFC’s own data protection law for DIFC companies), Arabic and right-to-left layouts, and payments through Stripe, Telr or Network International',
    intro: 'Dubai startups and SMEs work with us for production-grade software at Indian team rates, with a working day that is only an hour and a half apart.',
    industries: [
      ['Startups in the free zones', 'MVPs, AI-built app rescue and cloud in your own accounts.', 'mvp-development'],
      ['Real estate and property management', 'Listings sites, lead ads and CRMs.', 'lead-generation'],
      ['E-commerce and D2C', 'Stores with Arabic support, performance marketing and UGC.', 'performance-marketing'],
    ],
  },
  {
    slug: 'saudi-arabia', name: 'Saudi Arabia', inName: 'in Saudi Arabia', kind: 'country', region: 'Saudi Arabia', country: 'SA', accent: 'en', office: 'head', tz: 'Asia/Riyadh', currency: 'Saudi riyals (SAR)',
    rules: 'the Saudi PDPL (enforced by SDAIA), ZATCA e-invoicing, Arabic and right-to-left layouts, and mada, Apple Pay and STC Pay through gateways such as Moyasar, HyperPay or Tap',
    intro: 'Saudi Arabia’s Vision 2030 has created a wave of new startups and digital services, and many need a product team that can ship quickly in Arabic and English.',
    industries: [
      ['Startups and new ventures', 'MVPs, product design and cloud.', 'mvp-development'],
      ['Retail and e-commerce', 'Arabic-first stores with local payments.', 'web-development'],
      ['Services businesses', 'Booking systems, CRMs and WhatsApp automation.', 'business-automation'],
    ],
  },
  {
    slug: 'uk', name: 'UK', inName: 'in the UK', kind: 'country', region: 'United Kingdom', country: 'GB', accent: 'en', office: 'head', tz: 'Europe/London', currency: 'pounds sterling (GBP)',
    rules: 'UK GDPR and PECR cookie consent, WCAG 2.2 accessibility, and payments through Stripe or GoCardless Direct Debit',
    intro: 'UK founders and SMEs work with us when they want an in-house-quality product team without London rates, and a written price before any work starts.',
    industries: [
      ['Startups and scale-ups', 'MVPs, product design and AI-built app rescue.', 'ai-app-rescue'],
      ['Professional services firms', 'Client portals, CRMs and workflow automation.', 'crm-development'],
      ['E-commerce brands', 'Fast stores, SEO and performance marketing.', 'seo-services'],
    ],
  },
  {
    slug: 'london', name: 'London', kind: 'city', region: 'United Kingdom', parent: 'uk', country: 'GB', accent: 'en', office: 'head', tz: 'Europe/London', currency: 'pounds sterling (GBP)',
    rules: 'UK GDPR and PECR cookie consent, WCAG 2.2 accessibility, and payments through Stripe or GoCardless',
    intro: 'London fintechs, agencies and startups use us as their engineering team: a release to click through every two weeks, everything in their own accounts.',
    industries: [
      ['Fintech and insurtech', 'Secure web apps, onboarding flows and dashboards.', 'web-development'],
      ['Agencies needing a build partner', 'White-label web and app development with documentation.', 'mobile-app-development'],
      ['Startups', 'MVPs and pitch decks for the round.', 'pitch-deck'],
    ],
  },
  {
    slug: 'germany', name: 'Germany', inName: 'in Germany', kind: 'country', region: 'European Union', country: 'DE', accent: 'en', office: 'head', tz: 'Europe/Berlin', currency: 'euros (EUR)',
    rules: 'GDPR (DSGVO), TDDDG cookie consent, an Impressum, the European Accessibility Act, hosting in Frankfurt (AWS or Google Cloud), and payments through Stripe, PayPal, Klarna or SEPA Direct Debit',
    intro: 'German SMEs and startups come to us for careful, well-documented engineering and GDPR-first builds hosted in the EU.',
    industries: [
      ['Mittelstand manufacturers', 'B2B portals, product configurators and dealer CRMs.', 'crm-development'],
      ['Startups', 'MVPs and cloud in your own EU accounts.', 'mvp-development'],
      ['E-commerce', 'Stores with German and English versions and EU payments.', 'web-development'],
    ],
    de: {
      // TODO(native-review)
      name: 'Deutschland',
      currency: 'Euro (EUR)',
      intro: 'Mittelständler und Startups aus Deutschland kommen zu uns für sorgfältige, gut dokumentierte Softwareentwicklung, von Anfang an auf die DSGVO ausgelegt und in der EU gehostet.',
      industries: [
        ['Mittelständische Hersteller', 'B2B-Portale, Produktkonfiguratoren und Händler-CRMs.'],
        ['Startups', 'MVPs und Cloud in Ihren eigenen EU-Konten.'],
        ['E-Commerce', 'Shops auf Deutsch und Englisch mit EU-Zahlungsarten.'],
      ],
      rules: 'die DSGVO, die Cookie-Einwilligung nach TDDDG, ein Impressum, den European Accessibility Act, Hosting in Frankfurt (AWS oder Google Cloud) sowie Zahlungen über Stripe, PayPal, Klarna oder SEPA-Lastschrift',
    },
  },
  {
    slug: 'netherlands', name: 'Netherlands', inName: 'in the Netherlands', kind: 'country', region: 'European Union', country: 'NL', accent: 'en', office: 'head', tz: 'Europe/Amsterdam', currency: 'euros (EUR)',
    rules: 'GDPR (AVG), cookie consent, the European Accessibility Act, EU hosting, and iDEAL and card payments through Mollie, Adyen or Stripe',
    intro: 'Dutch e-commerce, logistics and SaaS companies work with us for fast, English-first builds with EU hosting and iDEAL payments.',
    industries: [
      ['E-commerce', 'Fast stores, iDEAL checkout and performance marketing.', 'performance-marketing'],
      ['Logistics', 'Tracking portals and internal tools.', 'web-development'],
      ['SaaS', 'Product design, MVPs and cloud.', 'mvp-development'],
    ],
  },
  {
    slug: 'ireland', name: 'Ireland', inName: 'in Ireland', kind: 'country', region: 'European Union', country: 'IE', accent: 'en', office: 'head', tz: 'Europe/Dublin', currency: 'euros (EUR)',
    rules: 'GDPR, cookie consent, the European Accessibility Act, hosting in AWS’s Dublin region, and payments through Stripe',
    intro: 'Irish startups and SMEs use us as a product team that ships, with EU hosting in Dublin and prices in writing before work starts.',
    industries: [
      ['SaaS startups', 'MVPs, product design and cloud.', 'mvp-development'],
      ['Professional services', 'Client portals and CRMs.', 'crm-development'],
      ['Tourism and hospitality', 'Direct-booking sites and SEO.', 'seo-services'],
    ],
  },
  {
    slug: 'singapore', name: 'Singapore', inName: 'in Singapore', kind: 'country', region: 'Singapore', country: 'SG', accent: 'en', office: 'head', tz: 'Asia/Singapore', currency: 'Singapore dollars (SGD)',
    rules: 'the PDPA, GST-ready invoices, hosting in AWS or Google Cloud’s Singapore region, and PayNow and card payments through Stripe',
    intro: 'Singapore startups and SMEs work with us for regional products built to production standards, two and a half hours behind their working day.',
    industries: [
      ['Fintech and B2B SaaS', 'Secure web apps, dashboards and cloud.', 'web-development'],
      ['Logistics and trading', 'Customer portals and automation.', 'business-automation'],
      ['F&B and retail', 'Ordering, loyalty and Instagram.', 'social-media-management'],
    ],
  },
  {
    slug: 'usa', name: 'USA', inName: 'in the USA', kind: 'country', region: 'United States', country: 'US', accent: 'en', office: 'head', tz: 'America/New_York', tzName: 'New York', currency: 'US dollars (USD)',
    rules: 'CCPA/CPRA privacy notices, ADA-minded WCAG 2.2 accessibility, cloud in your own AWS or Google Cloud account, and payments through Stripe',
    intro: 'US founders use us to build and launch while they sleep: work moves overnight, and a release to click through lands every two weeks.',
    industries: [
      ['Pre-seed and seed startups', 'MVPs, AI-built app rescue and pitch decks.', 'ai-app-rescue'],
      ['SaaS companies', 'Product design, web apps and cloud.', 'web-development'],
      ['Agencies', 'White-label builds with documentation.', 'mobile-app-development'],
    ],
    es: {
      // TODO(native-review)
      name: 'Estados Unidos',
      currency: 'dólares estadounidenses (USD)',
      intro: 'Fundadores en Estados Unidos trabajan con nosotros para construir y lanzar mientras duermen: el trabajo avanza de noche y cada dos semanas llega una versión que pueden probar.',
      industries: [
        ['Startups pre-seed y seed', 'MVP, rescate de apps hechas con IA y pitch decks.'],
        ['Empresas SaaS', 'Diseño de producto, aplicaciones web y cloud.'],
        ['Agencias', 'Desarrollo white-label con documentación.'],
      ],
      rules: 'avisos de privacidad CCPA/CPRA, accesibilidad WCAG 2.2 pensada para la ADA, cloud en su propia cuenta de AWS o Google Cloud, y pagos con Stripe',
    },
  },
  {
    slug: 'canada', name: 'Canada', inName: 'in Canada', kind: 'country', region: 'Canada', country: 'CA', accent: 'en', office: 'head', tz: 'America/Toronto', tzName: 'Toronto', currency: 'Canadian dollars (CAD)',
    rules: 'PIPEDA and Quebec’s Law 25 consent rules, English and French versions, AODA-minded accessibility, and payments through Stripe or Moneris',
    intro: 'Canadian founders and small businesses, many with family ties to India, work with us for a full product team at a fraction of local rates.',
    industries: [
      ['Startups', 'MVPs and cloud in your own accounts.', 'mvp-development'],
      ['Immigration and education consultants', 'Lead funnels and file-tracking CRMs.', 'crm-development'],
      ['Local services', 'Booking sites and Google Maps.', 'seo-services'],
    ],
    fr: {
      // TODO(native-review)
      name: 'Canada',
      currency: 'dollars canadiens (CAD)',
      intro: 'Des fondateurs et des PME du Canada, souvent avec des liens familiaux en Inde, travaillent avec nous pour disposer d’une équipe produit complète à une fraction des tarifs locaux.',
      industries: [
        ['Startups', 'MVP et cloud dans vos propres comptes.'],
        ['Conseillers en immigration et en études', 'Tunnels de prospection et CRM de suivi des dossiers.'],
        ['Services de proximité', 'Sites de réservation et visibilité sur Google Maps.'],
      ],
      rules: 'la LPRPDE et la Loi 25 du Québec sur le consentement, des versions française et anglaise, une accessibilité inspirée de la LAPHO, et les paiements par Stripe ou Moneris',
    },
  },
  {
    slug: 'australia', name: 'Australia', inName: 'in Australia', kind: 'country', region: 'Australia', country: 'AU', accent: 'en', office: 'head', tz: 'Australia/Sydney', tzName: 'Sydney', currency: 'Australian dollars (AUD)',
    rules: 'the Privacy Act 1988 and its Australian Privacy Principles, WCAG accessibility, GST-ready invoices, hosting in Sydney, and payments through Stripe, PayID or Afterpay',
    intro: 'Australian businesses work with us across a short time difference: our working day starts in your afternoon.',
    industries: [
      ['Startups', 'MVPs, product design and cloud.', 'mvp-development'],
      ['Trades and local services', 'Quote and booking systems, CRMs and Google Maps.', 'business-automation'],
      ['E-commerce', 'Stores and performance marketing.', 'performance-marketing'],
    ],
  },
];

export const INDIA_LOCATION_RULES = INDIA_RULES;

// the English URL of a location ('/lucknow/', or the studio's own page for Mathura)
export const locationPath = (l) => l.path || `/${l.slug}/`;
// the locations built by the template (Mathura has its own page, /mathura-vrindavan/)
export const TEMPLATE_LOCATIONS = LOCATIONS.filter((l) => !l.path);
export const locationBySlug = (slug) => LOCATIONS.find((l) => l.slug === slug);
export const inName = (l) => l.inName || `in ${l.name}`;
