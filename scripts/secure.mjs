// Runs last in the build. It writes the site's security rules into the exported pages.
//
// 1. Every HTML page gets its own Content-Security-Policy in a <meta> tag. Next puts its start-up data in
//    inline scripts that differ per page, so each page allows exactly the scripts it holds, by SHA-256 hash.
//    Anything slipped into a page later does not run. This works on GitHub Pages too, which has no headers.
// 2. out/_headers carries the rules that only work as HTTP headers. Cloudflare Pages reads that file.
//
// Node's own modules only, no packages.
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = process.env.SECURE_OUT || 'out';

// What differs between sites.
const site = {
  // The one outside address a page may talk to: the chat.
  connect: [process.env.NEXT_PUBLIC_CHAT_URL || 'https://demo-chat-preview.alecit-b101.workers.dev'],
  // The site search is a form that loads the results page. No form may send anything to another address.
  form: "'self'",
  // Pagefind, the site search, is a small WebAssembly program. This allows that and nothing else.
  script: ["'wasm-unsafe-eval'"],
  worker: "'self'",
};

const files = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return files(path);
    return name.endsWith('.html') ? [path] : [];
  });

const hash = (text) => `'sha256-${createHash('sha256').update(text, 'utf8').digest('base64')}'`;

const policy = (scripts) => [
  "default-src 'self'",
  `script-src ${["'self'", ...site.script, ...scripts].join(' ')}`,
  // React and next/image write style attributes, which cannot be hashed.
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self' blob:",
  "font-src 'self'",
  `connect-src ${["'self'", ...site.connect].join(' ')}`,
  `worker-src ${site.worker}`,
  "frame-src 'none'",
  `form-action ${site.form}`,
  "base-uri 'self'",
  "object-src 'none'",
];

let count = 0;
for (const file of files(OUT)) {
  const html = readFileSync(file, 'utf8').replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, '');
  const inline = new Set();
  for (const [, attrs, body] of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
    // JSON-LD is data, never run, so it needs no hash.
    if (body && !/type=["']application\/(ld\+)?json["']/.test(attrs)) inline.add(hash(body));
  }
  const tag = `<meta http-equiv="Content-Security-Policy" content="${policy([...inline]).join('; ')}"/>`;
  // First thing in <head>, before any script it governs. The charset still has to sit in the first 1024 bytes,
  // so it moves up with it.
  const charset = html.match(/<meta char[sS]et="utf-8"\s*\/?>/)?.[0] ?? '';
  const next = html.replace(charset, '').replace(/<head([^>]*)>/, `<head$1>${charset}${tag}`);
  if (!next.includes(tag)) throw new Error(`${file} has no <head>.`);
  writeFileSync(file, next);
  count += 1;
}

// frame-ancestors names the one site allowed to show this one in a frame: the Alectronic Solutions portfolio.
// 'unsafe-inline' here does not open anything up: a browser enforces this policy and the page's own one, and the
// page's own one allows only its hashed scripts.
writeFileSync(
  join(OUT, '_headers'),
  `/*
  Content-Security-Policy: ${policy(["'unsafe-inline'"]).join('; ')}; frame-ancestors https://alectronicsolutions.com; upgrade-insecure-requests
  X-Robots-Tag: noindex, nofollow
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()
  Cross-Origin-Opener-Policy: same-origin
  Strict-Transport-Security: max-age=31536000
${existsSync(join(OUT, '_next')) ? '\n/_next/static/*\n  Cache-Control: public, max-age=31536000, immutable\n' : ''}`,
);
console.log(`Security rules written into ${count} pages and ${OUT}/_headers.`);
