// Tiny static server for the exported site in out/, with no dependencies.
// Used by the Playwright accessibility tests (and handy for a local look at
// the production build, which `next dev` is not: no CSP, no search index).
//
//   node scripts/serve-out.mjs            -> http://localhost:4180/en/
//   BASE_PATH=/Freedom-Ridge-VRC node ... -> serves the build made with that
//                                            NEXT_PUBLIC_BASE_PATH, as Pages does
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve('out');
const PORT = Number(process.env.PORT || 4180);
const BASE = process.env.BASE_PATH || '';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.wasm': 'application/wasm',
  '.webmanifest': 'application/manifest+json',
};

async function resolveFile(urlPath) {
  let p = decodeURIComponent(urlPath.split('?')[0]);
  if (BASE && p.startsWith(BASE)) p = p.slice(BASE.length) || '/';
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT)) return null;
  try {
    const s = await stat(file);
    if (s.isDirectory()) return path.join(file, 'index.html');
    return file;
  } catch {
    return null;
  }
}

createServer(async (req, res) => {
  const file = await resolveFile(req.url || '/');
  try {
    if (!file) throw new Error('not found');
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    const body = await readFile(path.join(ROOT, '404.html')).catch(() => 'Not found');
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(body);
  }
}).listen(PORT, () => {
  console.log(`Serving out/ at http://localhost:${PORT}${BASE}/`);
});
