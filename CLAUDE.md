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
- New pages: `src/app/[page-name]/page.tsx`
- New components: `src/components/sections/` or `src/components/ui/` or `src/components/layout/`

## Visual identity — Heritage American
- Palette: parchment/cream + deep navy + muted Old Glory red, with brass as a sparing trim.
  Red is for fills, large text, and accents; body text stays navy (light) / cream (dark).
- Use CSS variables for ALL colors: `var(--bg-primary)`, `var(--text-primary)`, `var(--accent-500)`
  (heritage red), `var(--flag-red)`, `var(--flag-navy)`, `var(--flag-cream)`, `var(--brass-500)`.
- Heading font: Zilla Slab (slab serif). Body font: Public Sans. Loaded via Google Fonts in layout.tsx.
- Use `fontFamily: 'var(--font-heading)'` / `'var(--font-body)'` — never hardcode font names inline.
- No em dashes anywhere in copy. Use "and", commas, or periods instead.

## Theme
- Light (parchment) is the DEFAULT. `:root` = light; the `.dark` class repaints to a navy field.
- ThemeProvider/ThemeToggle add/remove the `dark` class and store `frvrc-theme`. First visit is
  always light (we do not follow OS dark preference), so the brand's parchment look lands first.

## Motifs (defined in globals.css, keep them intentional, never AI-generic)
- `.flag-rule` — red-over-navy service ribbon; used under the navbar and atop the footer/CTA.
- `.field-navy` + `.on-navy` — navy block with faint diagonal service-stripe texture; cream text and
  cream-outline secondary buttons. Used for the hero and the closing CTA banner.
- `.section-label` — uppercase slab label with a red service-chevron tick (no gold pill).
- `.chevron-bullet` / `.stars-row` — rank-chevron list markers and star accents.
- Emblem: `Logo.tsx` shield + three service stripes + star. Do not swap for a generic mark.
- Avoid radial "glow" gradients; prefer flat fields with stripe/star motifs.

## Content
- This is a FICTIONAL demo org. All content (name, address, phone, hours, staff, stats) is invented
  and lives in `src/lib/siteConfig.ts`. Swapping to a real client is a one-file change.
- The Veterans Crisis Line (dial 988, then press 1, or text 838255) is a REAL public resource and
  must stay accurate.

## Accessibility (ADA / WCAG 2.1 AA) — non-negotiable
- Every page has one `<h1>` and correct heading order.
- Skip-to-content link first; `<main id="main">` is the target.
- Visible `:focus-visible` outlines everywhere. Never remove an outline without a replacement.
- Color contrast >= 4.5:1 body text, >= 3:1 large text and UI. Verify light AND dark themes.
- All form inputs have `<label>`; errors use `aria-describedby` + `aria-invalid`, not color alone.
- Honor `prefers-reduced-motion`.
- Decorative icons `aria-hidden`; meaningful images have `alt`.

## SEO
- Unique `<title>` + description per page via the Metadata API.
- JSON-LD organization schema in layout.tsx; Service schema on program pages; FAQPage where relevant.
- `sitemap.ts` and `robots.ts` generated. Static export (`output: 'export'`).

## Design System (see src/styles/globals.css)
- Primary button: `className="btn-primary"` (solid Old Glory red, white text, ~5.9:1 AA)
- Secondary button: `className="btn-secondary"` (navy outline; add `.on-navy` wrapper on navy fields)
- Section label: `className="section-label"` (red chevron tick + uppercase slab)
- Card: `className="card"` (red top-accent rule on hover)
- Section fade-in: `className="fade-section"` + `useFadeIn()` hook (mount `<FadeInit />`)

## Dependencies
- framer-motion, lucide-react, @tabler/icons-react are installed and in use.
- Do NOT add packages without updating this file first.
