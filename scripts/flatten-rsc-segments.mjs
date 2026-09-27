// Postbuild: give Next 16's segment prefetch files the names the browser asks for.
//
// `output: 'export'` writes per-segment RSC payloads as nested folders, e.g.
//   out/en/contact/__next.$d$locale/contact/__PAGE__.txt
// but the client router requests them as one dotted file name:
//   /en/contact/__next.$d$locale.contact.__PAGE__.txt
// A server with Next's rewrites maps one to the other; GitHub Pages does not,
// so every link prefetch 404'd and client navigation fell back to a slower
// full fetch. This copies each nested file to its dotted twin. Pages keep
// working without it; they are just faster with it.
import { readdirSync, statSync, copyFileSync, existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('out');
let copied = 0;

function filesUnder(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = path.join(dir, name);
    return statSync(p).isDirectory() ? filesUnder(p) : [p];
  });
}

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (!statSync(p).isDirectory()) continue;
    if (name.startsWith('__next.')) {
      for (const file of filesUnder(p)) {
        const alias = path.join(dir, path.relative(dir, file).split(path.sep).join('.'));
        if (!existsSync(alias)) {
          copyFileSync(file, alias);
          copied += 1;
        }
      }
    } else {
      walk(p);
    }
  }
}

if (existsSync(ROOT)) walk(ROOT);
console.log(`flatten-rsc-segments: ${copied} prefetch file(s) aliased`);
