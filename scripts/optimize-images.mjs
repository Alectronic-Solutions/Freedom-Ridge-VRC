/**
 * Generate responsive image variants for the static export.
 *
 * `output: 'export'` forces `images.unoptimized`, so next/image cannot resize
 * anything. Without this step every phone downloads the full desktop-resolution
 * hero (up to ~560 KB each) and scales it down in the browser. This emits a
 * width ladder plus a manifest that src/lib/images.ts turns into a srcset, so
 * the browser can pick a 640px file for a 640px screen.
 *
 * Idempotent: a variant is only re-encoded when the source is newer, so
 * repeated builds cost close to nothing.
 *
 * Run: node scripts/optimize-images.mjs   (wired to `prebuild` in package.json)
 */
import sharp from 'sharp';
import { readdir, mkdir, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';

const SRC_DIR = 'public/images';
const OUT_DIR = 'public/images/opt';
const MANIFEST = 'src/lib/imageManifest.json';

/** Ladder covers 320px phones at 2x through 1440px desktops at ~1.4x. */
const WIDTHS = [640, 1024, 1600, 2000];
const QUALITY = 74;

const isSource = (f) => /\.(jpe?g|png|webp)$/i.test(f) && !f.startsWith('.');

/** True when `out` is missing or older than `src`. */
async function stale(src, out) {
  try {
    const [a, b] = await Promise.all([stat(src), stat(out)]);
    return a.mtimeMs > b.mtimeMs;
  } catch {
    return true; // output does not exist yet
  }
}

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  const files = (await readdir(SRC_DIR, { withFileTypes: true }))
    .filter((d) => d.isFile() && isSource(d.name))
    .map((d) => d.name)
    .sort();

  /** @type {Record<string, { width: number, height: number, widths: number[] }>} */
  const manifest = {};
  let written = 0;
  let skipped = 0;

  for (const file of files) {
    const srcPath = path.join(SRC_DIR, file);
    const base = file.replace(/\.[^.]+$/, '');
    const meta = await sharp(srcPath).metadata();
    if (!meta.width || !meta.height) {
      console.warn(`  ! skipping ${file}: could not read dimensions`);
      continue;
    }

    // Never upscale. Always include the intrinsic width so the largest variant
    // is a real file rather than a rung the source cannot reach.
    const targets = [...new Set(WIDTHS.filter((w) => w < meta.width).concat(meta.width))].sort(
      (a, b) => a - b,
    );

    for (const w of targets) {
      const outPath = path.join(OUT_DIR, `${base}-${w}.webp`);
      if (await stale(srcPath, outPath)) {
        await sharp(srcPath).resize({ width: w, withoutEnlargement: true }).webp({ quality: QUALITY }).toFile(outPath);
        written += 1;
      } else {
        skipped += 1;
      }
    }

    manifest[`/images/${file}`] = {
      width: meta.width,
      height: meta.height,
      widths: targets,
    };
  }

  await writeFile(MANIFEST, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  console.log(
    `optimize-images: ${files.length} sources, ${written} variants written, ${skipped} up to date -> ${OUT_DIR}`,
  );

  await buildOgImage();
}

/**
 * Rasterize the social card. Facebook, X/Twitter, LinkedIn and iMessage all
 * reject SVG for og:image, so the SVG stays the single source of art and this
 * emits the PNG the crawlers will actually accept.
 */
async function buildOgImage() {
  const src = 'public/og-image.svg';
  const out = 'public/og-image.png';
  if (!(await stale(src, out))) {
    console.log('og-image: up to date');
    return;
  }
  await sharp(src, { density: 144 }).resize(1200, 630, { fit: 'cover' }).png({ compressionLevel: 9 }).toFile(out);
  console.log(`og-image: wrote ${out}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
