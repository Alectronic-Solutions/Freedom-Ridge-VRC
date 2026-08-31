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
 * Sources live in assets/, NOT public/. Next copies public/ into the export
 * wholesale, so full-resolution originals sitting there shipped on every
 * deploy (7.2 MB, including one 3.5 MB JPEG) even though no page ever
 * references them: every photo goes through responsiveImage(), which only ever
 * points at public/images/opt/. Keeping the sources outside public/ means the
 * export carries the ladder and nothing else.
 *
 * public/images/team/ stays where it is. Those are referenced directly by
 * asset() and are small enough not to need a ladder.
 *
 * Run: node scripts/optimize-images.mjs   (wired to `prebuild` in package.json)
 */
import sharp from 'sharp';
import { readdir, mkdir, stat, writeFile, unlink } from 'node:fs/promises';
import path from 'node:path';

const SRC_DIR = 'assets/images';
const OUT_DIR = 'public/images/opt';
const MANIFEST = 'src/lib/imageManifest.json';

/** Ladder covers 320px phones at 2x through 1440px desktops at ~1.4x. */
const WIDTHS = [640, 1024, 1600, 2000];
const QUALITY = 74;

/**
 * Hard ceiling on the largest variant.
 *
 * Without this the ladder always included the source's intrinsic width, so a
 * 6000px stock photo emitted a 6000w / 2.3 MB rung. ParallaxPhoto declares
 * sizes="100vw", so a 2x desktop display duly picked it as the LCP image. No
 * layout on this site is ever wider than 1152px, so 1920 already covers a 2x
 * full-bleed hero with room to spare.
 */
const MAX_WIDTH = 1920;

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

    // Never upscale, and never exceed MAX_WIDTH. The top rung is the smaller
    // of the source's intrinsic width and the ceiling, so the largest variant
    // is always a real file and never an oversized one.
    const ceiling = Math.min(meta.width, MAX_WIDTH);
    const targets = [...new Set(WIDTHS.filter((w) => w < ceiling).concat(ceiling))].sort(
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

  await pruneOrphans(manifest);
  await buildOgImage();
  await buildAppIcons();
}

/**
 * Delete variants the manifest no longer references.
 *
 * public/ is copied into the export wholesale, so a rung that stopped being
 * referenced (after MAX_WIDTH changed, or a source was renamed) would keep
 * shipping to visitors as dead weight forever.
 */
async function pruneOrphans(manifest) {
  const keep = new Set();
  for (const [src, entry] of Object.entries(manifest)) {
    const base = src.replace(/^\/images\//, '').replace(/\.[^.]+$/, '');
    for (const w of entry.widths) keep.add(`${base}-${w}.webp`);
  }

  const existing = (await readdir(OUT_DIR, { withFileTypes: true }))
    .filter((d) => d.isFile() && d.name.endsWith('.webp'))
    .map((d) => d.name);

  let removed = 0;
  for (const name of existing) {
    if (keep.has(name)) continue;
    await unlink(path.join(OUT_DIR, name));
    removed += 1;
  }
  if (removed > 0) console.log(`optimize-images: pruned ${removed} orphaned variant(s)`);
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

/**
 * Rasterize the app icons.
 *
 * iOS ignores an SVG apple-touch-icon outright, so an SVG-only icons block
 * meant every home-screen bookmark fell back to a screenshot. The manifest
 * icons need PNG for the same reason.
 */
async function buildAppIcons() {
  const src = 'public/icon.svg';
  const targets = [
    { out: 'public/apple-touch-icon.png', size: 180 },
    { out: 'public/icon-192.png', size: 192 },
    { out: 'public/icon-512.png', size: 512 },
  ];

  for (const { out, size } of targets) {
    if (!(await stale(src, out))) continue;
    await sharp(src, { density: 384 })
      .resize(size, size, { fit: 'contain', background: { r: 244, g: 239, b: 227, alpha: 1 } })
      .flatten({ background: { r: 244, g: 239, b: 227 } })
      .png({ compressionLevel: 9 })
      .toFile(out);
    console.log(`app-icons: wrote ${out}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
