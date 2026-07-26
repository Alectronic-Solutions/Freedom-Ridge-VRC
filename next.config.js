/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  // For GitHub Pages project sites, set NEXT_PUBLIC_BASE_PATH=/repo-name at build time.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
  // Required by output: 'export'. Responsive variants are generated at build
  // time instead, by scripts/optimize-images.mjs.
  images: { unoptimized: true },
  // The dev-only overlay badge sits bottom-left and covers the footer's
  // Accessibility link in mobile previews. Never present in the export anyway.
  devIndicators: false,
};

module.exports = nextConfig;
