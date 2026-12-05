/**
 * Verifies that every internal link and asset referenced by the prerendered
 * pages in dist/ exists. Run after `npm run build`: `npm run check:links`.
 */
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(full)));
    else if (entry.name.endsWith('.html')) out.push(full);
  }
  return out;
}

function exists(urlPath) {
  const path = decodeURIComponent(urlPath.split(/[?#]/)[0]);
  if (path.endsWith('/')) return existsSync(join(dist, path, 'index.html'));
  return existsSync(join(dist, path)) || existsSync(join(dist, path, 'index.html'));
}

const files = await htmlFiles(dist);
const broken = new Map();
let checked = 0;
for (const file of files) {
  const html = await readFile(file, 'utf8');
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    if (url.startsWith('//')) continue;
    checked++;
    if (!exists(url)) broken.set(url, (broken.get(url) ?? 0) + 1);
  }
}

console.log(`Checked ${checked} internal references in ${files.length} pages.`);
if (broken.size) {
  console.error(`✗ ${broken.size} broken target(s):`);
  for (const [url, count] of broken) console.error(`  ${url} (×${count})`);
  process.exit(1);
}
console.log('✓ No broken internal links.');
