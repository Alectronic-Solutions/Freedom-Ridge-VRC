import type { MetadataRoute } from 'next';
import { siteConfig } from '@/lib/siteConfig';

export const dynamic = 'force-static';

// Emitted verbatim into the manifest JSON, so unlike next/link hrefs these
// need the project-site prefix applied by hand.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

/**
 * Web app manifest.
 *
 * start_url points at /en/ rather than /, because the root is only a locale
 * chooser that immediately redirects. An installed shortcut should land on
 * real content, not bounce through a doorway on every launch.
 *
 * Icons are PNG: SVG is not reliably accepted for install prompts or home
 * screen icons. scripts/optimize-images.mjs rasterizes them from icon.svg.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: `${BASE}/en/`,
    scope: `${BASE}/`,
    display: 'standalone',
    background_color: '#F4EFE3',
    theme_color: '#F4EFE3',
    lang: 'en',
    dir: 'ltr',
    categories: ['government', 'social', 'lifestyle'],
    icons: [
      { src: `${BASE}/icon-192.png`, sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: `${BASE}/icon-512.png`, sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: `${BASE}/icon.svg`, sizes: 'any', type: 'image/svg+xml' },
    ],
  };
}
