import manifest from '@/lib/imageManifest.json';
import { asset } from '@/lib/asset';

type Entry = { width: number; height: number; widths: number[] };
const entries = manifest as Record<string, Entry>;

export type ResponsiveImage = {
  src: string;
  srcSet: string;
  width: number;
  height: number;
};

/**
 * Build a `srcset` for a public/images/* path from the build-time manifest
 * written by scripts/optimize-images.mjs.
 *
 * Call this from a SERVER component and pass the result down as props. Keeping
 * the manifest import server-side means the whole lookup table is tree-shaken
 * out of the client bundle, and the client component just receives two strings.
 *
 * A path missing from the manifest throws. It used to fall back to the
 * original file, which was safe only while sources lived in public/. They now
 * live in assets/ (so the export does not ship 7 MB of unreferenced
 * originals), and that fallback would emit a guaranteed 404. Failing the build
 * is the honest outcome: the fix is always to rerun the prebuild.
 */
export function responsiveImage(src: string): ResponsiveImage {
  const entry = entries[src];
  if (!entry) {
    throw new Error(
      `responsiveImage: "${src}" is not in the image manifest. ` +
        'Add the file to assets/images/ and run `node scripts/optimize-images.mjs`.',
    );
  }

  const base = src.replace(/^\/images\//, '').replace(/\.[^.]+$/, '');
  const srcSet = entry.widths
    .map((w) => `${asset(`/images/opt/${base}-${w}.webp`)} ${w}w`)
    .join(', ');

  // Default src is the mid rung, so a browser that ignores srcset entirely
  // still gets something sane rather than the full-resolution original.
  const fallbackWidth = entry.widths.find((w) => w >= 1024) ?? entry.widths[entry.widths.length - 1];

  return {
    src: asset(`/images/opt/${base}-${fallbackWidth}.webp`),
    srcSet,
    width: entry.width,
    height: entry.height,
  };
}
