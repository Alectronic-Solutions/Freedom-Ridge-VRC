import { defineConfig } from '@playwright/test';

/**
 * Accessibility tests run against the real static export in out/, served the
 * way GitHub Pages serves it (scripts/serve-out.mjs), not against `next dev`.
 * Build first: `npm run build && npm run test:a11y`.
 *
 * BASE_PATH must match the NEXT_PUBLIC_BASE_PATH the site was built with
 * (CI builds with /Freedom-Ridge-VRC; a local build usually has none).
 */
const PORT = Number(process.env.PORT || 4180);
const BASE = process.env.BASE_PATH || '';

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  workers: process.env.CI ? 4 : undefined,
  retries: 0,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${PORT}${BASE}/`,
    browserName: 'chromium',
    // Scroll-reveal sections start at opacity 0 until they scroll into view.
    // Reduced motion shows everything at once, so contrast is measured on the
    // final colors rather than a half-faded frame.
    reducedMotion: 'reduce',
  },
  webServer: {
    command: 'node scripts/serve-out.mjs',
    url: `http://localhost:${PORT}${BASE}/en/`,
    reuseExistingServer: !process.env.CI,
    env: { PORT: String(PORT), BASE_PATH: BASE },
  },
});
