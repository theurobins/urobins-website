// Submit every URL in dist/sitemap.xml to IndexNow (Bing, Yandex, Seznam, Naver and others share it),
// so new and changed pages are crawled within hours instead of weeks. Run after a deploy:
//   npm run build && firebase deploy && npm run indexnow
// The key is the <32 hex>.txt file in public/ (served at https://urobins.com/<key>.txt); keep it there.
// Google does not use IndexNow: submit the sitemap in Search Console for Google.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const keyFile = readdirSync(join(root, 'public')).find((f) => /^[a-f0-9]{32}\.txt$/.test(f));
if (!keyFile) throw new Error('No IndexNow key file (public/<32 hex>.txt) found');
const key = readFileSync(join(root, 'public', keyFile), 'utf8').trim();
const sitemap = readFileSync(join(root, 'dist', 'sitemap.xml'), 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error('dist/sitemap.xml lists no URLs: run `npm run build` first');
const host = new URL(urlList[0]).host;

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${keyFile}`, urlList }),
});
// 200 OK and 202 Accepted both mean the list was received
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URLs on ${host}`);
if (res.status >= 400) {
  console.error(await res.text());
  process.exit(1);
}
