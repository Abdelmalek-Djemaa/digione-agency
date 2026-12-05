/**
 * Rasterizes public/favicon.svg into the PNG icons referenced by index.html
 * and site.webmanifest. Run with `npm run icons` after changing the logo.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { Resvg } from '@resvg/resvg-js';

const root = new URL('../', import.meta.url);
const mark = await readFile(new URL('public/favicon.svg', root), 'utf8');
const inner = mark.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');

/** Mark centred on the brand background, with padding (safe zone for maskable icons). */
function tile(size, padding, background = '#080D19', radius = 0) {
  const scale = (size - padding * 2) / 64;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  ${background ? `<rect width="${size}" height="${size}" rx="${radius}" fill="${background}"/>` : ''}
  <radialGradient id="glow" cx="50%" cy="55%" r="50%"><stop offset="0" stop-color="#246BFE" stop-opacity=".35"/><stop offset="1" stop-color="#246BFE" stop-opacity="0"/></radialGradient>
  ${background ? `<rect width="${size}" height="${size}" rx="${radius}" fill="url(#glow)"/>` : ''}
  <g transform="translate(${padding} ${padding}) scale(${scale})">${inner}</g>
</svg>`;
}

const outputs = [
  { file: 'favicon-32.png', svg: tile(32, 1, null) },
  { file: 'apple-touch-icon.png', svg: tile(180, 26) },
  { file: 'icon-192.png', svg: tile(192, 28) },
  { file: 'icon-512.png', svg: tile(512, 76) },
  { file: 'icon-maskable-512.png', svg: tile(512, 110) },
];

for (const { file, svg } of outputs) {
  const png = new Resvg(svg, { fitTo: { mode: 'original' } }).render().asPng();
  await writeFile(new URL(`public/${file}`, root), png);
  console.log(`✓ public/${file}`);
}
