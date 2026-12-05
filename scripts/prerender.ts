/**
 * Prerenders every route to static HTML after `vite build` and
 * `vite build --ssr src/entry-server.tsx --outDir dist-ssr`:
 *   dist/<route>/index.html for each page and language (+ dist/404.html),
 *   dist/sitemap.xml (when siteConfig.siteUrl is set) and dist/robots.txt.
 * Each page embeds its own <title>, meta tags, hreflang links and JSON-LD,
 * and preloads the JavaScript chunk of its language.
 */
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const ssr = await import(pathToFileURL(join(root, 'dist-ssr', 'entry-server.js')).href);
const { render, prerenderRoutes, sitemapEntries, siteUrl, NOT_FOUND_URL } = ssr;

const template = await readFile(join(dist, 'index.html'), 'utf8');
const manifest = JSON.parse(await readFile(join(dist, '.vite', 'manifest.json'), 'utf8'));

/** The language chunk and the chunks it imports, as modulepreload links. */
function localePreloads(lang) {
  const files = new Set();
  const visit = (key) => {
    const chunk = manifest[key];
    if (!chunk || files.has(chunk.file)) return;
    files.add(chunk.file);
    (chunk.imports ?? []).forEach(visit);
  };
  visit(`src/locales/${lang}/index.ts`);
  return [...files].map((file) => `<link rel="modulepreload" crossorigin href="/${file}" />`).join('\n    ');
}

/** The font files every page of a language needs first (Latin variable font; Arabic regular + bold). */
const assets = await readdir(join(dist, 'assets'));
const fontLink = (pattern) => {
  const file = assets.find((name) => pattern.test(name));
  return file ? `<link rel="preload" as="font" type="font/woff2" crossorigin href="/assets/${file}" />` : '';
};
const latinFont = fontLink(/^plus-jakarta-sans-latin-wght-normal-.*\.woff2$/);
const arabicFonts = [fontLink(/^ibm-plex-sans-arabic-arabic-400-normal-.*\.woff2$/), fontLink(/^ibm-plex-sans-arabic-arabic-700-normal-.*\.woff2$/)].join('\n    ');

const preloads = {
  fr: [latinFont, localePreloads('fr')].join('\n    '),
  ar: [arabicFonts, localePreloads('ar')].join('\n    '),
  en: [latinFont, localePreloads('en')].join('\n    '),
};
if (!localePreloads('fr')) console.warn('⚠ Locale chunks not found in the Vite manifest: pages will still work, without preloading.');

function page(url, { html, head, lang, dir }, ssrPath = url) {
  if (!template.includes('<!--app-html-->') || !template.includes('<!--app-head-->')) {
    throw new Error('dist/index.html is missing the <!--app-head--> / <!--app-html--> placeholders');
  }
  return template
    .replace(/<html lang="[^"]*" dir="[^"]*">/, `<html lang="${lang}" dir="${dir}">`)
    .replace('<!--app-head-->', `${head}\n    ${url.startsWith('/admin') ? '' : (preloads[lang] ?? '')}`)
    .replace('<div id="root"><!--app-html--></div>', `<div id="root" data-ssr-path="${ssrPath}">${html}</div>`);
}

async function write(relative, content) {
  const file = join(dist, relative);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content);
}

const routes = prerenderRoutes();
let count = 0;
for (const url of routes) {
  const result = render(url);
  await write(join(url, 'index.html'), page(url, result));
  count++;
}

// Served by static hosts for unknown URLs; rendered client-side in the visitor's language.
// Without JavaScript, its language links lead to each language's homepage.
const notFound = page(NOT_FOUND_URL, render(NOT_FOUND_URL)).replace(
  new RegExp(`href="(/(?:ar|en))?${NOT_FOUND_URL}"`, 'g'),
  (_, prefix) => `href="${prefix ? `${prefix}/` : '/'}"`,
);
await write('404.html', notFound);

const entries = sitemapEntries();
if (entries) {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = entries
    .map(
      (entry) =>
        `  <url>\n    <loc>${entry.loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n${entry.alternates
          .map((alt) => `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${alt.href}" />`)
          .join('\n')}\n  </url>`,
    )
    .join('\n');
  await write(
    'sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
  );
}

await write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin/\n${siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''}`);

// Build metadata no longer needed once pages are generated. On Windows a file
// watcher (e.g. a running dev server) can briefly lock these folders: retry,
// and never fail the build over a cleanup.
for (const dir of [join(dist, '.vite'), join(root, 'dist-ssr')]) {
  try {
    await rm(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
  } catch (error) {
    console.warn(`⚠ Could not remove ${dir} (${error.code ?? error.message}); it is safe to delete it manually.`);
  }
}

console.log(`✓ Prerendered ${count} pages + 404.html`);
if (entries) {
  console.log(`✓ sitemap.xml (${entries.length} URLs) and robots.txt`);
} else {
  console.warn('⚠ siteConfig.siteUrl is empty: no sitemap.xml, canonical or hreflang URLs were generated.');
  console.warn('  Set it in src/config/site.ts once the domain is known, then rebuild.');
}
