// The home page's proof band: brands whose products Urobins built and shipped, each linking to its case
// study. Owner's instruction (2026-12-03): use the logos of the projects in the work section, plus Ace
// Graphics (Parvatiya Colony, Faridabad). A logo shows only once its file is in src/assets/clients/
// (<logo>.png, a one-colour black silhouette on transparent: CSS turns it white on the dark theme).
// The four files there were made on 2026-12-03 from each brand's live site; replace them with the
// official logo files when you have them. `h` is the display height in px, set by eye so the marks
// look the same size; `w`/`hPx` are the file's own size.
export const CLIENTS = [
  { name: '95Acre', logo: '95acre', href: '/portfolio/95acre/', w: 369, hPx: 89, h: 30 },
  { name: 'Couponbaazi', logo: 'couponbaazi', href: '/portfolio/couponbaazi/', w: 667, hPx: 83, h: 19 },
  { name: 'Swarica', logo: 'swarica', href: '/portfolio/swarica/', w: 285, hPx: 96, h: 36 },
  { name: 'Ajar Organics', logo: 'ajar-organics', href: '/portfolio/ajar-organics/', w: 151, hPx: 96, h: 42 },
  // logo from its own site (owner, 3 Dec 2026); no case study yet, so it links to the site we built
  { name: 'Ace Graphics', logo: 'ace-graphics', href: 'https://acegraphics-fbd.web.app/', w: 155, hPx: 96, h: 32 },
];
