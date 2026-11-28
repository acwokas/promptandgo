import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';

const dir = 'dist';
const files = (await readdir(dir)).filter(file => /^sitemap-\d+\.xml$/.test(file));
const paths = new Set();
for (const file of files) {
  const xml = await readFile(join(dir, file), 'utf8');
  for (const match of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const url = new URL(match[1]);
    if (url.origin !== 'https://www.promptandgo.ai') throw new Error('Unexpected sitemap host');
    paths.add(url.pathname);
  }
}
const catalog = [...paths].filter(path => /^\/library\/[^/]+\/[^/]+\/$/.test(path));
const categories = new Set(catalog.map(path => path.split('/')[2]));
// The prior live build has over 1,000 prompt URLs across ten categories.
// Guard against silent empty/partial data fetches before Pages can promote.
if (catalog.length < 900 || categories.size < 8) {
  throw new Error(`Refusing incomplete PromptAndGo deployment: ${catalog.length} prompt routes across ${categories.size} categories.`);
}
for (const path of ['/library/', '/packs/', '/models/', '/optimize/']) {
  if (!paths.has(path)) throw new Error(`Missing public sitemap route: ${path}`);
}
await Promise.all(catalog.map(async path => {
  const segments = path.split('/').filter(Boolean).map(decodeURIComponent);
  if (segments.some(segment => segment === '.' || segment === '..' || /[\/\\]/.test(segment))) {
    throw new Error('Unsafe generated catalogue path');
  }
  const output = join(dir, ...segments, 'index.html');
  if (!(await stat(output)).isFile()) throw new Error(`Missing generated page: ${path}`);
}));
console.log(`Verified ${catalog.length} generated prompt pages across ${categories.size} categories.`);
