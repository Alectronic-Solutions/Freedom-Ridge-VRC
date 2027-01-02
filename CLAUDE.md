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
- Page routes: `/`, `/services/` (+ `[slug]`), `/eligibility/`, `/resources/`, `/events/`,
  `/news/` (+ `[slug]`), `/notices/`, `/forms/`, `/about/`, `/get-involved/`, `/donate/`,
  `/volunteer/`, `/partners/`, `/transparency/`, `/contact/`, `/accessibility/`
  (+ `/accessibility/conformance-report/`), `/privacy/`, `/terms/`, `/forms/[slug]/` (web
  version of each PDF form), `/search/`, `/language-assistance/`, `/nondiscrimination/`. `src/app/page.tsx` (outside `[locale]`) is the root locale chooser: static export
  has no server to negotiate Accept-Language, so it redirects with an inline script and renders
  a visible EN/ES chooser for crawlers and no-JS visitors. Without it the bare URL 404s.

## Visual identity — Heritage American
- Palette: parchment/cream + deep navy + muted Old Glory red, with brass as a sparing trim.
  Red is for fills, large text, and accents; body text stays navy (light) / cream (dark).
- Use CSS variables for ALL colors: `var(--bg-primary)`, `var(--text-primary)`, `var(--accent-500)`
  (heritage red), `var(--flag-red)`, `var(--flag-navy)`, `var(--flag-cream)`, `var(--brass-500)`.
- Heading font: Zilla Slab (slab serif). Body font: Public Sans. Loaded via Google Fonts in layout.tsx.
- Use `fontFamily: 'var(--font-heading)'` / `'var(--font-body)'` — never hardcode font names inline.
- No em dashes anywhere in copy. Use "and", commas, or periods instead.
- The homepage hero is a silent film of the US flag at full staff, on the right (Alec asked for video
  back on 2027-01-01; Pexels 7704860) behind a dark fade on the left. The page paints with a still of its
  first frame, and `HeroVideo.tsx` fetches the film (`public/videos/hero*`) after load, never under reduced
  motion or data saver. The headline is a plain, static statement. Do not bring back rotating text or
  invented numbers. Never use a clip where the flag hangs below the top of the pole: that means mourning.
- Movement (Alec asked for it on 2026-12-31, so this replaces the older "nothing moves" rules):
  `src/components/living/` redraws two photographs on a canvas laid over them. `ridge` (the
  trail) makes the lanterns flicker and the valley cloud drift; `flag` (the closing call) waves the flag.
  It starts 2.4 seconds after load (4 on phones), runs only on screen, never under reduced motion, and
  "Pause motion" (`StillButton`, beside each one) stops it on every page. Everything else
  follows the scroll in CSS alone (end of globals.css): rules draw in, headings and photographs slide and
  sharpen into place. Alec asked for these reveals on 2026-12-31. Words use position, blur and clipping,
  never opacity (service photos and portraits do fade up), whatever has keyboard focus is in place, and the "Need help?" block never moves.
- `src/components/trail/` is the site's one big scroll moment: a walk up a ridge at dusk, along a
  lantern-lit path past a cabin to the top. It is one very large picture (made with an AI image
  tool, not a photo of a real place). On wide screens a camera moves across it as you scroll and a
  sharp close-up fades in at each of the four steps. Below 900px, with reduced motion, or without
  JavaScript, it is four still crops beside the same text. Pictures live in `public/images/trail/`
  and `assets/images/trail-*.webp`, so no 3D library ships. The section is dark in both themes: it
  is the one allowed exception to the two-navy-blocks rule below.
- `SampleBar.tsx` is the thin bar above the utility bar. Visitors can close it, so it never
  replaces the "Sample website" line or the footer notice.
- The AI chat (`src/components/chat/`) loads after the page. It reads `public/chat-profile.json`,
  which has to be rebuilt after hours, services or phones change. Messages about suicide or
  self-harm get a fixed Veterans Crisis Line reply from the server, never one written by the AI.
- No testimonials, outcome totals or social accounts: a made-up organization cannot have real ones.
- Directly under the hero, `TopTasks.tsx` lists what people come to do (VA.gov pattern). Keep the
  homepage task-first.
- Inner-page `PageHero` photos drift a little with the scroll in CSS (`.page-header-photo .pp-img`); the
  script version stays off (`factor={0}`). `/services/` shows a photograph beside each program
  (`ServicesList` `photos`), and `/eligibility/` has `BringList`, a checklist people can tick off. It
  saves nothing. The closing flag call (`CTASection`; home, services,
  eligibility, about, events and resources only) is the other
  deliberately-heavy full navy block on a page. Do not add a THIRD full-bleed navy section on the same page.

## Theme
- Light (parchment) is the DEFAULT. `:root` = light; the `.dark` class repaints to a navy field.
- ThemeProvider/ThemeToggle add/remove the `dark` class and store `frvrc-theme`. First visit is
  always light (we do not follow OS dark preference), so the brand's parchment look lands first.

## Motifs (defined in globals.css, keep them intentional, never AI-generic)
- `.flag-rule` — red-over-navy service ribbon; used under the navbar and atop the footer.
- `.field-navy` + `.on-navy` — navy block with faint diagonal service-stripe texture; cream text and
  cream-outline secondary buttons. Used for the hero (over the film) and the closing call.
- `.section-label` — slab label with a red service-chevron tick. Never above a heading, never uppercase.
- `.chevron-bullet` / `.stars-row` — rank-chevron list markers and star accents.
- Emblem: `Logo.tsx` shield + three service stripes + star. Do not swap for a generic mark.
- Avoid radial "glow" gradients; prefer flat fields with stripe/star motifs.

## Dates: nothing is hardcoded
- `src/lib/schedule.ts` defines the recurrence vocabulary (`monthly` nth-weekday with an
  optional `interval`/`anchorMonth`, `annual`, `relative`) and resolves rules to ISO dates.
- `src/lib/content.ts` turns siteConfig's `events`, `news`, and `notices` into dated content:
  `upcomingEvents`, `pastEvents`, `resolvedNews`, `newsBySlug`, `resolvedNotices`.
- Everything resolves against `BUILD_DATE` (`src/lib/buildDate.ts`), evaluated ONCE per build.
  Never call these from a client component: the dates must be baked into the exported HTML,
  not recomputed in a browser whose clock may differ from the build machine's.
  `SITE_NOW=2026-12-01 npm run build` pins the date to preview a future state.
- A weekly cron in `.github/workflows/deploy.yml` rebuilds the site so the dates keep rolling
  without a push. Removing that cron silently re-freezes every date on the site.
- Notice titles carry `{q}`, `{y}`, and `{month}` placeholders filled from the resolved date,
  so a quarterly agenda names its own quarter and Spanish can order the words its own way.
- `quietDays()` in `content.ts` keeps events off holidays the office is closed.
- Do NOT add a literal `date: '2026-08-12'` back to siteConfig. That is exactly the bug this
  replaced: the homepage kept advertising a job fair that had already happened.

## Content
- This is a FICTIONAL demo org. All content (name, address, phone, hours, staff, stats) is invented
  and lives in `src/lib/siteConfig.ts`. Swapping to a real client is a one-file change (English) plus
  `src/lib/siteConfig.es.ts` (Spanish) if bilingual content also needs to change.
- The Veterans Crisis Line (dial 988, then press 1, or text 838255, chat at
  veteranscrisisline.net, TTY 800-799-4889 as published on va.gov) is a REAL public resource and
  must stay accurate in both languages. It lives in `siteConfig.crisisLine`.
- The site is built to look like a public-service / VA.gov site, so it must never pass for a
  real agency: the "Sample website" line in `UtilityBar.tsx` and the demo notice in `Footer.tsx`
  stay, no VA seal or official-government banner, no claim of affiliation. See
  `docs/government-deployment.md` for what a real agency would change.
- Office closures (federal holidays) are rules in `siteConfig.closures`. `upcomingClosure()` in
  `content.ts` shows one as a site-wide alert when it falls within 14 days of the build.
  `ClosureAlert.tsx` only hides it client-side once the date has passed; it never computes a
  date to show.
- Form fields live in `src/lib/formDefinitions.json` (en + es). Both the web form pages and
  `src/lib/documents.ts` read it, so a PDF and its web version cannot drift.

## Bilingual (English / Spanish)
- Static export (`output: 'export'`) has no built-in i18n routing, so this is hand-rolled: every
  route lives under `src/app/[locale]/...`, with `generateStaticParams` in
  `src/app/[locale]/layout.tsx` building both `en` and `es` at build time.
- `src/lib/siteConfig.ts` (English) and `src/lib/siteConfig.es.ts` (Spanish) must stay in sync —
  `siteConfigEs` is typed as `SiteConfig`, so a missing/renamed field fails `tsc`, but content
  *values* (a new service, notice, or FAQ) must be added to both files by hand.
- `src/lib/i18n.ts` exports `Locale`, `locales`, `getSiteConfig(locale)`, `localizedHref(locale, path)`,
  and `swapLocale(pathname, targetLocale)`. Server components (pages) get `locale` from route
  `params`; client components (Navbar, UtilityBar, Footer, CrisisLineDialog, ThemeToggle, BackToTop) read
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

## Accessibility (WCAG 2.2 AA, Section 508, ADA Title II): non-negotiable
- The target is WCAG 2.2 AA, which covers Section 508 (WCAG 2.0 AA) and the DOJ Title II rule
  (WCAG 2.1 AA). `npm run build && npm run test:a11y` runs axe-core on every exported page in
  both languages and themes plus keyboard/focus checks (`tests/a11y.spec.ts`); CI blocks the
  deploy on any failure. `docs/a11y-testing.md` is the manual checklist axe cannot replace.
- The accessibility statement and the conformance report (`src/lib/acr.ts`) must describe the
  site as it actually is. A new known problem goes in both, with a workaround.
- Every page has one `<h1>` and correct heading order.
- Skip-to-content link first; `<main id="main">` is the target.
- Visible `:focus-visible` outlines everywhere. Never remove an outline without a replacement.
- Color contrast >= 4.5:1 body text, >= 3:1 large text and UI. Verify light AND dark themes.
- All form inputs have `<label>`; errors use `aria-describedby` + `aria-invalid`, not color alone.
  Radio/checkbox groups use `<fieldset>` + `<legend>`. On a failed submit, focus moves to an error
  summary (`.error-summary`, an error `Alert`) that links to each field.
- Anything that appears in place of what the user clicked (a thank-you, a dialog, an error
  summary) takes focus. Never let focus drop to `<body>`.
- A toggle either changes its label OR uses `aria-pressed`, never both.
- Honor `prefers-reduced-motion`. Anything that moves on its own for more than 5 seconds needs a
  visible pause button (WCAG 2.2.2).
- `html { scroll-padding-top }` keeps focused items clear of the sticky header (WCAG 2.4.11).
- `@media (forced-colors: active)` at the end of globals.css keeps buttons, the focus ring, the
  current menu item and the flag motifs visible in Windows High Contrast. New filled shapes
  that carry meaning need a rule there.
- Minimum text size is 14px for anything people read.
- Every download link says the file type and size (`documentInfo()` in `src/lib/documentInfo.ts`).
- The PDFs are tagged and accessible (PDF/UA-1, checked with veraPDF). `src/lib/pdf/pdf.ts` writes them at build time from
  `src/lib/documents.ts` and `noticeText.ts`, in both languages, with no package. Every form also has a web version; do not add a PDF without
  one.
- No accessibility overlay widgets. Fix the site itself.
- Decorative icons `aria-hidden`; meaningful images have `alt`.

## SEO
- Unique `<title>` + description per page via the Metadata API, in both languages.
- JSON-LD organization schema in `src/app/[locale]/layout.tsx` (locale-aware, sets `inLanguage`);
  Service schema on program pages; FAQPage where relevant.
- Every page's `metadata.alternates` sets `canonical` plus `languages: { en, es, 'x-default': en }`
  for hreflang. `sitemap.ts` emits both locale-prefixed paths per route with matching
  `alternates.languages`. Static export (`output: 'export'`).

## Page template (PageShell)
- Every page renders `<PageShell locale={locale} source="src/app/[locale]/x/page.tsx">`. It adds
  the utility bar, sticky navbar, `<main data-pagefind-body>`, the closure alert, the "Need help?"
  block (same place on every page, WCAG 3.2.6), "Was this page helpful?", and a "Last updated"
  date taken from git (`src/lib/lastUpdated.ts`, never BUILD_DATE). Pass `usesConfig={false}` for
  pages that do not render siteConfig content. CI checks out full history for these dates.
- `PageHero` takes `locale` too (breadcrumb label). The last breadcrumb is plain text with
  `aria-current="page"`.
- Header: `UtilityBar.tsx` (Crisis Line button + dialog, phone, contact, language, theme; it scrolls
  away) above `Navbar.tsx` (sticky; grouped disclosure menus from `siteConfig.navGroups`, search,
  "Get help"). Menus are `<button aria-expanded>` disclosures that open on click, not ARIA
  `menu`s. The full menu shows at >= 1280px (Spanish labels need the room); below that, the Menu
  button. In that collapsed panel, phones (< 720px) get an accordion; tablets get every group
  open as a column grid (3 across, 5 from 1100px), labelled with a `<span>`, never a heading. The Crisis Line button is never dismissible.
- Long pages get `<OnThisPage>` jump links; the page puts matching ids on its h2s.
- Site search is Pagefind (`/search/`, `SiteSearch.tsx`). Shared chrome and end-of-page blocks
  carry `data-pagefind-ignore`.

## Design System (see src/styles/globals.css)
- Alert: `<Alert variant="info|warning|error|success|emergency">` (`src/components/ui/Alert.tsx`),
  USWDS pattern, icon shape plus color. Tokens `--info-*` etc. are defined per theme.
- Step list: `<StepList steps={[...]}/>`, the USWDS numbered process list, a real `<ol>`.
- Primary button: `className="btn-primary"` (solid Old Glory red, white text, ~5.9:1 AA)
- Secondary button: `className="btn-secondary"` (navy outline; add `.on-navy` wrapper on navy fields)
- Section label: `className="section-label"` (red chevron tick, sentence case, never above a heading)
- No card boxes. List item: `className="entry"`, a rule on top that draws in, nothing else. Form or fact
  panel: `className="panel"`, flat with a square edge that fades toward the bottom. Band heading: `.band-heading` in a `.band-head`.
- Divider lines start firm for 48px and then fade out (`--rule-soft`, `--line-soft`; Alec asked for softer lines
  on 2027-01-01). Buttons and form fields keep a full border.
- Inner page layout: `.split` (heading left, content right from 900px), `.row` (name, note, a side line) inside it,
  `.two-up` for two lists side by side, `.mark-item` for a chevron and a line of text, `.byline` for who and when.
- Scroll bar (Alec asked on 2027-01-01): navy on parchment at the right, and a red and brass line along the
  header's flag rule that fills as you read. CSS only, in the "scroll bar" block at the end of globals.css, both themes.
- The phone menu takes the focus on its panel, never on its search box: that brings up the keyboard over the menu.
- Copy is plain and short. No slogans ("you served, now let us serve you"), no promises about feelings. Say what
  happens, who does it and what it costs. Both languages change together.
- The four services are `.svc-row` rows (`ServicesList.tsx`), name left, details right.
- Event category filter: `.event-filter` + `.event-chip`, plain words with a red underline on the chosen one. Selected state keys off
  `[aria-pressed='true']` so the visual can never drift from what a screen reader is told.
- News: `.news-lead` / `.news-lead-media` / `.news-lead-body`, `.news-meta`, `.news-cat`.
- Proportion bars (transparency): `.share-row` and friends. The percentage is printed as text
  beside every bar, so the figure never depends on reading a length or a colour.
- `--branch-ink` is the BranchBadge medallion ink. NOT `--flag-navy`: on dark that is #0E1830
  on a #1B2A48 card, about 1.3:1, and the emblems disappeared.
- `@media print` at the end of globals.css repaints to white, drops chrome and parallax layers,
  expands every stop of the trail, and prints absolute link targets. People print the eligibility
  checklist and our hours to take to an appointment.

## Build scripts
- `prebuild` -> `scripts/optimize-images.mjs`: WebP ladder (capped at `MAX_WIDTH` 1920, never
  the source's intrinsic width), prunes variants the manifest no longer references, rasterizes
  `og-image.svg` and the PNG app icons. iOS ignores an SVG apple-touch-icon, hence the raster.
- `postbuild` -> `scripts/localize-html-lang.mjs`, then `scripts/flatten-rsc-segments.mjs`, then
  `pagefind --site out`. The flatten step copies Next 16's nested segment-prefetch files to the
  dotted names the client router requests; without it every prefetch 404s on GitHub Pages.
  Pagefind must run last so it sees the stamped `lang` and builds one index per language.
- `scripts/serve-out.mjs` serves `out/` like Pages does (optional `BASE_PATH`); Playwright uses it.
- `scripts/localize-html-lang.mjs`: stamps `lang="es"` on `out/es/**`. The root
  layout sits above `[locale]` and has no route params, so it renders `lang="en"` for every
  page; `LocaleProvider` fixes the DOM on mount but crawlers read the served HTML. Dropping
  this script silently reverts the Spanish pages to declaring themselves English.

## Dependencies
- lucide-react is the icon library, used everywhere.
- framer-motion, @tabler/icons-react, clsx and tailwind-merge were removed (never imported
  in `src/`). Do not reach for an animation/icon/classname package without a reason CSS and
  lucide-react cannot cover.
- `sharp` is a devDependency, used only by `scripts/optimize-images.mjs` at build time. It
  never ships to the client.
- `pagefind` is a devDependency. The `postbuild` step runs it over `out/` to write a static
  search index into `out/pagefind/`. The browser loads that index only on `/search/`
  (`SiteSearch.tsx`); nothing from the npm package ships in the Next bundle. It builds one
  index per `<html lang>`, which is why it runs AFTER `localize-html-lang.mjs`.
- `@playwright/test` and `@axe-core/playwright` are devDependencies for `tests/`, the
  automated WCAG 2.2 AA check that gates every deploy. Test-only, never shipped.
- Scroll animation is hand-rolled (rAF + CSS custom properties) to keep the client bundle
  small on the static export. See `trailScroll.ts` and `src/components/living/living.ts`.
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
- Button pairs go in `.btn-row` (add `.btn-row-center` to centre them). At <= 520px they stack
  full width. A lone submit/print button takes `.btn-block-phone` for the same effect.
- Card grids use explicit column counts per breakpoint, not `auto-fit`, when auto-fit leaves a
  3 + 1 or 2 + 1 orphan on tablets. An odd last card may span the row
  (`li:last-child:nth-child(odd) { grid-column: 1 / -1 }`, see `.events-preview`).
- The navbar tagline is hidden below 600px (it had to shrink to 8.5px to fit). Do not bring it
  back smaller than 13px.
- `body { overflow-x: hidden }` was deliberately REMOVED. It masked real overflow instead of
  preventing it. Verify with `document.documentElement.scrollWidth <= window.innerWidth`.

## Images
- Source photos live in `assets/images/`, NOT `public/`. Next copies `public/` into the export
  wholesale, so originals kept there shipped on every deploy (7.2 MB, including one 3.5 MB
  JPEG) while no page ever referenced them. `public/images/team/` is the exception: those are
  loaded directly through `asset()` and are small enough not to need a ladder.
- `scripts/optimize-images.mjs` runs on `prebuild`. It reads `assets/images/`, emits a
  640/1024/1600 WebP ladder capped at `MAX_WIDTH` (1920) into `public/images/opt/` plus
  `src/lib/imageManifest.json`, prunes variants the manifest no longer lists, and rasterizes
  `og-image.svg` and the PNG app icons that crawlers and iOS actually accept.
- Never add the source's intrinsic width back to the ladder. A 6000px stock photo emitted a
  6000w / 2.3 MB rung, and `sizes="100vw"` meant a 2x desktop picked it as the LCP image.
- `responsiveImage()` THROWS on a path missing from the manifest. With sources outside
  `public/`, the old silent fallback to the original file was a guaranteed 404.
- Photos go through `ParallaxPhoto`, fed by `responsiveImage()` from `src/lib/images.ts`.
  Call `responsiveImage()` in a SERVER component and pass the result down, so the manifest
  stays out of the client bundle.
- `next/image` is unusable here: `output: 'export'` forces `images.unoptimized`.
- Any hand-written asset path (`<img src>`, `<video src>`, favicon) MUST go through
  `asset()` from `src/lib/asset.ts`. Next only rewrites basePath for next/link, next/image
  and `_next/*`; everything else 404s on the project site.

## Forms, chat and security (Alec, 2027-01-01)
- Every form is for trying out. It checks the answers, then opens one window ("Thank you. If you like this demo, contact Alec."
  with the text and email links). It also says nothing was sent or saved, because nothing is. `ThankYou.tsx` is the window; the same one is on every demo.
- The chat opens from a plain "Ask a question" link that sits flat on the bottom edge, and from the same link in the footer
  (`data-chat-slot`). No bubble, icon or shadow. The link hides while the footer one is on screen.
- The build ends with `scripts/secure.mjs`. It writes a security policy into every page (only this site's own scripts run, each named by its
  hash, and no form can post anywhere) and into `out/_headers`. A new outside address has to be added there or the browser blocks it.
- Before publishing: `npm audit` shows 0, axe finds nothing on any page, and the keyboard focus is never under the header or the chat link.
  In Windows high contrast a filled button keeps an edge and a chosen one keeps its own colour (end of `globals.css`).
