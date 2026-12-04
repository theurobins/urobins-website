// Astro builds the site into dist/ as plain static HTML (no client framework), which Firebase deploys.
import { defineConfig } from 'astro/config';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteFacts } from './src/lib/text.mjs';
import { astroI18n } from './src/i18n/locales.mjs';
import { suggestData } from './src/i18n/suggest.mjs';

// The home and service scripts share a small chunk (breakpoints, the guard, the WebMCP tools), which the
// browser would only find after downloading and parsing the page's script. A modulepreload in the head
// fetches it alongside.
function modulePreloads() {
  return {
    name: 'urobins-modulepreloads',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const out = fileURLToPath(dir);
        const pages = readdirSync(out, { recursive: true }).filter((f) => String(f).endsWith('.html'));
        for (const page of pages) {
          const file = join(out, page);
          let html = readFileSync(file, 'utf8');
          const links = new Set();
          for (const [, src] of html.matchAll(/<script type="module" src="(\/_astro\/[^"]+\.js)"/g)) {
            const js = readFileSync(join(out, src), 'utf8');
            for (const [, dep] of js.matchAll(/(?:^|[;}\s])import\s*(?:[\w${},\s*]+from\s*)?["']\.\/([^"']+\.js)["']/g)) links.add(`/_astro/${dep}`);
          }
          if (!links.size) continue;
          html = html.replace('</head>', `${[...links].map((h) => `<link rel="modulepreload" href="${h}">`).join('\n')}\n</head>`);
          writeFileSync(file, html);
        }
      },
    },
  };
}

// `import { FACTS } from 'virtual:site-facts'` (agent-tools.js): the WebMCP tools' facts, built from
// content/site.mjs at build time, so the bundle carries only the contact details and service list
function siteFactsModule() {
  const id = 'virtual:site-facts';
  return {
    name: 'urobins-site-facts',
    resolveId: (source) => (source === id ? `\0${id}` : undefined),
    load: (resolved) => (resolved === `\0${id}` ? siteFacts() : undefined),
  };
}

// `import DATA from 'virtual:lang-suggest'` (lang-suggest.js): what the language/location pill may offer,
// built from src/i18n/suggest.mjs and content/locations.mjs (a few hundred bytes, not the whole list)
function langSuggestModule() {
  const id = 'virtual:lang-suggest';
  return {
    name: 'urobins-lang-suggest',
    resolveId: (source) => (source === id ? `\0${id}` : undefined),
    load: (resolved) => (resolved === `\0${id}` ? suggestData() : undefined),
  };
}

export default defineConfig({
  site: 'https://urobins.com',
  // every page is a folder with an index.html, so its URL ends in a slash (/web-development/)
  build: {
    format: 'directory',
    // one hashed stylesheet per page type, cached for a year (/_astro/ is immutable in firebase.json)
    // and shared across page views, instead of ~150 KB of CSS inlined into every page (plan 1.7).
    // With assetsInlineLimit 0, 'auto' inlines nothing
    inlineStylesheets: 'auto',
  },
  // keep the markup's whitespace exactly as written. Astro 7's default ('jsx') drops line breaks around
  // elements, which glues words to links that start a new source line ("development,custom CRM")
  compressHTML: false,
  devToolbar: { enabled: false },
  // English at the root (/), the other languages under their own folder (/hinglish/, /bn/, /pa/).
  // Static routing only: nothing redirects by language or location (src/i18n/locales.mjs)
  i18n: astroI18n,
  integrations: [modulePreloads()],
  // the site is light-only, and .prose pre paints a light panel (--code), so code is highlighted with the
  // light theme (the default github-dark tokens were pale grey and pastel on that panel: ~1.1–2:1)
  markdown: { shikiConfig: { theme: 'github-light' } },
  vite: {
    plugins: [siteFactsModule(), langSuggestModule()],
    build: {
      // fonts, images and video always get their own hashed file (cached for a year), never a data: URI
      assetsInlineLimit: 0,
    },
  },
});
