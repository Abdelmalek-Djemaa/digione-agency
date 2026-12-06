/**
 * Production HTTP server for cPanel (Phusion Passenger) and standalone Node.js hosting.
 * Serves the prerendered static output from `dist/` with security and cache headers.
 */
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = fileURLToPath(new URL('./', import.meta.url));
const DIST_DIR = resolve(ROOT_DIR, 'dist');
const PORT = Number(process.env.PORT) || 3000;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

const BASE_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
};

async function getFileStats(filePath) {
  try {
    const info = await stat(filePath);
    return info.isFile() ? info : null;
  } catch {
    return null;
  }
}

function safePathFromUrl(rawUrl) {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(rawUrl, 'http://localhost').pathname);
  } catch {
    return null;
  }

  // Prevent path traversal outside DIST_DIR.
  const cleaned = normalize(pathname).replace(/^(\.\.(\/|\\|$))+/, '');
  const resolved = resolve(DIST_DIR, `.${cleaned.startsWith('/') ? cleaned : `/${cleaned}`}`);
  if (resolved !== DIST_DIR && !resolved.startsWith(`${DIST_DIR}/`) && !resolved.startsWith(`${DIST_DIR}\\`)) {
    return null;
  }
  return { pathname, resolved };
}

function cacheControlFor(pathname, ext) {
  if (pathname.startsWith('/assets/')) {
    return 'public, max-age=31536000, immutable';
  }
  if (ext === '.html') {
    return 'no-cache';
  }
  return 'public, max-age=86400';
}

function sendFile(res, method, filePath, fileStats, pathname, statusCode = 200) {
  const ext = extname(filePath).toLowerCase();
  const headers = {
    ...BASE_HEADERS,
    'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
    'Content-Length': fileStats.size,
    'Cache-Control': cacheControlFor(pathname, ext),
  };

  if (pathname === '/admin' || pathname.startsWith('/admin/')) {
    headers['X-Robots-Tag'] = 'noindex, nofollow';
  }

  res.writeHead(statusCode, headers);
  if (method === 'HEAD') {
    res.end();
    return;
  }

  const stream = createReadStream(filePath);
  stream.on('error', () => {
    if (!res.headersSent) {
      res.writeHead(500, BASE_HEADERS);
    }
    res.end('Internal Server Error');
  });
  stream.pipe(res);
}

const server = createServer(async (req, res) => {
  const method = req.method || 'GET';
  if (method !== 'GET' && method !== 'HEAD') {
    res.writeHead(405, { ...BASE_HEADERS, Allow: 'GET, HEAD' });
    res.end('Method Not Allowed');
    return;
  }

  const parsed = safePathFromUrl(req.url || '/');
  if (!parsed) {
    res.writeHead(400, BASE_HEADERS);
    res.end('Bad Request');
    return;
  }

  const { pathname, resolved } = parsed;

  // 1. Exact file match (assets, robots.txt, sitemap.xml, icons, etc.)
  const exactStats = await getFileStats(resolved);
  if (exactStats) {
    sendFile(res, method, resolved, exactStats, pathname, 200);
    return;
  }

  // 2. Prerendered directory index (e.g. /, /ar/, /services/, /admin/)
  const indexCandidate = join(resolved, 'index.html');
  const indexStats = await getFileStats(indexCandidate);
  if (indexStats) {
    sendFile(res, method, indexCandidate, indexStats, pathname, 200);
    return;
  }

  // 3. Client-side admin subroutes fallback
  if (pathname.startsWith('/admin/')) {
    const adminIndex = join(DIST_DIR, 'admin', 'index.html');
    const adminStats = await getFileStats(adminIndex);
    if (adminStats) {
      sendFile(res, method, adminIndex, adminStats, pathname, 200);
      return;
    }
  }

  // 4. Prerendered 404 page
  const notFoundPath = join(DIST_DIR, '404.html');
  const notFoundStats = await getFileStats(notFoundPath);
  if (notFoundStats) {
    sendFile(res, method, notFoundPath, notFoundStats, pathname, 404);
    return;
  }

  // 5. Fallback if dist/ hasn't been built yet
  res.writeHead(503, { ...BASE_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' });
  res.end('Application is not built yet. Run "npm run build" first.');
});

server.listen(PORT, () => {
  console.log(`DigiOne server listening on port ${PORT}`);
});
