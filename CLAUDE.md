# Freedom Ridge Veterans Resource Center — Project Rules

## Project Location
This folder IS the project root. Do not create subdirectories named after the project.
- `src/app/` — pages (App Router)
- `src/components/` — reusable components (`layout/`, `sections/`, `ui/`)
- `src/lib/` — config and utilities (`siteConfig.ts`)
- `src/styles/` — globals.css only
- `public/` — static assets

## Folder Rules
- NEVER create a folder called `freedom-ridge-vrc` inside this project
- NEVER nest the project inside itself
- New pages: `src/app/[locale]/[page-name]/page.tsx`. Every route lives under the `[locale]` segment
  (`en` / `es`); see "Bilingual (English/Spanish)" below. `src/app/layout.tsx`, `not-found.tsx`,
  `sitemap.ts`, and `robots.ts` stay at the true root (outside `[locale]`) since Next requires
  the root layout and treats the metadata route files as fixed paths.
- New components: `src/components/sections/` or `src/components/ui/` or `src/components/layout/`

## Visual identity — Heritage American
- Palette: parchment/cream + deep navy + muted Old Glory red, with brass as a sparing trim.
  Red is for fills, large text, and accents; body text stays navy (light) / cream (dark).
- Use CSS variables for ALL colors: `var(--bg-primary)`, `var(--text-primary)`, `var(--accent-500)`
  (heritage red), `var(--flag-red)`, `var(--flag-navy)`, `var(--flag-cream)`, `var(--brass-500)`.
- Heading font: Zilla Slab (slab serif). Body font: Public Sans. Loaded via Google Fonts in layout.tsx.
- Use `fontFamily: 'var(--font-heading)'` / `'var(--font-body)'` — never hardcode font names inline.
- No em dashes anywhere in copy. Use "and", commas, or periods instead.
- The homepage hero is `.field-navy on-navy` with the full-bleed crossfading video
  (`HeroVideoBackground.tsx`) behind the copy; the video's own navy scrim keeps cream text readable
  over any frame of the footage. The closing CTA banner is the other deliberately-heavy full navy
  block on a page. Do not add a THIRD full-bleed navy/video section on the same page without a
  specific reason.

## Theme
- Light (parchment) is the DEFAULT. `:root` = light; the `.dark` class repaints to a navy field.
- ThemeProvider/ThemeToggle add/remove the `dark` class and store `frvrc-theme`. First visit is
  always light (we do not follow OS dark preference), so the brand's parchment look lands first.

## Motifs (defined in globals.css, keep them intentional, never AI-generic)
- `.flag-rule` — red-over-navy service ribbon; used under the navbar and atop the footer/CTA.
- `.field-navy` + `.on-navy` — navy block with faint diagonal service-stripe texture; cream text and
  cream-outline secondary buttons. Used for the hero (behind the crossfading video) and the closing
  CTA banner.
- `.section-label` — uppercase slab label with a red service-chevron tick (no gold pill).
- `.chevron-bullet` / `.stars-row` — rank-chevron list markers and star accents.
- Emblem: `Logo.tsx` shield + three service stripes + star. Do not swap for a generic mark.
- Avoid radial "glow" gradients; prefer flat fields with stripe/star motifs.

## Content
- This is a FICTIONAL demo org. All content (name, address, phone, hours, staff, stats) is invented
  and lives in `src/lib/siteConfig.ts`. Swapping to a real client is a one-file change (English) plus
  `src/lib/siteConfig.es.ts` (Spanish) if bilingual content also needs to change.
- The Veterans Crisis Line (dial 988, then press 1, or text 838255) is a REAL public resource and
  must stay accurate in both languages.

## Bilingual (English / Spanish)
- Static export (`output: 'export'`) has no built-in i18n routing, so this is hand-rolled: every
  route lives under `src/app/[locale]/...`, with `generateStaticParams` in
  `src/app/[locale]/layout.tsx` building both `en` and `es` at build time.
- `src/lib/siteConfig.ts` (English) and `src/lib/siteConfig.es.ts` (Spanish) must stay in sync —
  `siteConfigEs` is typed as `SiteConfig`, so a missing/renamed field fails `tsc`, but content
  *values* (a new service, notice, or FAQ) must be added to both files by hand.
- `src/lib/i18n.ts` exports `Locale`, `locales`, `getSiteConfig(locale)`, `localizedHref(locale, path)`,
  and `swapLocale(pathname, targetLocale)`. Server components (pages) get `locale` from route
  `params`; client components (Navbar, Footer, Hero, CrisisLineBanner, ThemeToggle, BackToTop) read
  it from `useLocale()` (`src/components/ui/LocaleProvider.tsx`), set once per page in the locale layout.
- Every internal `<Link href="/...">` must go through `localizedHref(locale, path)` (or already carry
  a `/${locale}` prefix) — an unprefixed href silently 404s under static export, since there's no
  server fallback to catch it at request time.
- Page-level hardcoded prose (About's story, the Accessibility statement, Eligibility copy, legal
  pages) is translated inline via a small `copy = { en: {...}, es: {...} }` object at the top of each
  page file, not a separate translation-key system.
- `<html lang>` lives in the true root `layout.tsx` (outside `[locale]`, so it has no route params)
  and defaults to `en`; `LocaleProvider` syncs `document.documentElement.lang` to the active locale
  on mount, the same spirit as the existing pre-paint theme script's `suppressHydrationWarning` use.

## Accessibility (ADA / WCAG 2.1 AA) — non-negotiable
- Every page has one `<h1>` and correct heading order.
- Skip-to-content link first; `<main id="main">` is the target.
- Visible `:focus-visible` outlines everywhere. Never remove an outline without a replacement.
- Color contrast >= 4.5:1 body text, >= 3:1 large text and UI. Verify light AND dark themes.
- All form inputs have `<label>`; errors use `aria-describedby` + `aria-invalid`, not color alone.
- Honor `prefers-reduced-motion`.
- Decorative icons `aria-hidden`; meaningful images have `alt`.

## SEO
- Unique `<title>` + description per page via the Metadata API, in both languages.
- JSON-LD organization schema in `src/app/[locale]/layout.tsx` (locale-aware, sets `inLanguage`);
  Service schema on program pages; FAQPage where relevant.
- Every page's `metadata.alternates` sets `canonical` plus `languages: { en, es, 'x-default': en }`
  for hreflang. `sitemap.ts` emits both locale-prefixed paths per route with matching
  `alternates.languages`. Static export (`output: 'export'`).

## Design System (see src/styles/globals.css)
- Primary button: `className="btn-primary"` (solid Old Glory red, white text, ~5.9:1 AA)
- Secondary button: `className="btn-secondary"` (navy outline; add `.on-navy` wrapper on navy fields)
- Section label: `className="section-label"` (red chevron tick + uppercase slab)
- Card: `className="card"` (red top-accent rule on hover)
- Section fade-in: `className="fade-section"` + `useFadeIn()` hook (mount `<FadeInit />`)
- Scroll-activated card stack: `.svc-*` classes + `useServicesScroll()` (see `ServicesScroll.tsx`).
  JS writes only `--svc-progress` and `data-active`; every transition lives in CSS. Cards
  deliberately do NOT use `.card`, whose `:hover` transform would fight the resting transform.

## Dependencies
- lucide-react is the icon library, used everywhere.
- framer-motion, @tabler/icons-react, clsx and tailwind-merge were removed (never imported
  in `src/`). Do not reach for an animation/icon/classname package without a reason CSS and
  lucide-react cannot cover.
- `sharp` is a devDependency, used only by `scripts/optimize-images.mjs` at build time. It
  never ships to the client.
- Scroll animation is hand-rolled (rAF + CSS custom properties) to keep the client bundle
  small on the static export. See `useServicesScroll.ts` and `HeroVideoBackground.tsx`.
- Do NOT add packages without updating this file first.

## Responsive rules
- NEVER hardcode `padding: '72px 24px'` (or any gutter) in an inline `style` object. Inline
  styles are unreachable by media queries, which is how the site ended up with no mobile
  layer at all. Use `className="section"` / `"section-tight"` plus `"section-inner"` /
  `"section-inner-narrow"`, all defined in globals.css.
- The horizontal gutter is `var(--gutter)`: 24px, stepping to 18px at 600px and 14px at 380px.
- Any font size above ~18px goes through `clamp()`. Fixed px display type never shrinks.
- `repeat(auto-fit, minmax(N, 1fr))` must be `minmax(min(N, 100%), 1fr)`, or the track
  overflows once the container is narrower than N.
- A flex text column beside a fixed-width sibling needs `minWidth: 0`, or it cannot shrink
  below its min-content width.
- `body { overflow-x: hidden }` was deliberately REMOVED. It masked real overflow instead of
  preventing it. Verify with `document.documentElement.scrollWidth <= window.innerWidth`.

## Images
- `scripts/optimize-images.mjs` runs on `prebuild`. It emits a 640/1024/1600/intrinsic WebP
  ladder into `public/images/opt/` plus `src/lib/imageManifest.json`, and rasterizes
  `og-image.svg` to the PNG social crawlers actually accept.
- Photos go through `ParallaxPhoto`, fed by `responsiveImage()` from `src/lib/images.ts`.
  Call `responsiveImage()` in a SERVER component and pass the result down, so the manifest
  stays out of the client bundle.
- `next/image` is unusable here: `output: 'export'` forces `images.unoptimized`.
- Any hand-written asset path (`<img src>`, `<video src>`, favicon) MUST go through
  `asset()` from `src/lib/asset.ts`. Next only rewrites basePath for next/link, next/image
  and `_next/*`; everything else 404s on the project site.
