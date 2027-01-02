# Deploying this template for a government agency

The demo runs on GitHub Pages. That is fine for a demo, but a real agency site needs a few things Pages cannot provide. This is the short list.

## Domain and HTTPS

- A `.gov` domain (for federal, state, and local government) or `.mil` (Department of Defense). Registration goes through the agency's domain registrar (get.gov for `.gov`).
- HTTPS only, with HSTS. Federal `.gov` domains are preloaded for HSTS. Send `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`.

## Response headers

GitHub Pages cannot send custom headers, so the demo puts its Content Security Policy in a `<meta>` tag (`src/app/layout.tsx`). On a real host (Cloudflare, Netlify, S3 with CloudFront, an agency web server), send these as headers instead:

- `Content-Security-Policy`: the same policy as the meta tag, plus `frame-ancestors 'self'`, which only works as a header.
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

Then remove the meta tag, so there is one source for the policy.

## The official government banner

Federal sites show the U.S. Web Design System banner ("An official website of the United States government. Here's how you know."). This template deliberately does not include it, because showing it on a site that is not a real government site would be impersonation. An agency adding it should use the USWDS banner component and wording exactly as published at designsystem.digital.gov.

## Required links

Federal sites are expected to link to: About, Accessibility, FOIA, No FEAR Act data, Office of Inspector General, Performance reports, Privacy policy, and USA.gov. State and local sites have their own lists. Add them to the `legal` list in `src/components/layout/Footer.tsx` in both languages.

## Analytics

Federal sites usually join the Digital Analytics Program (DAP). If analytics is added:

- Add its domain to `script-src` and `connect-src` in the CSP.
- Update the privacy page, which currently says the site uses no analytics.

## Content that must change

- Everything in `src/lib/siteConfig.ts` and `src/lib/siteConfig.es.ts` (name, address, phone, staff, numbers).
- Remove the "Sample website" line in `UtilityBar.tsx` and the demo notice in `Footer.tsx`.
- Replace the sample PDFs with the agency's real ones. Ours are tagged to PDF/UA-1 by `src/lib/pdf/pdf.ts`; check any file the agency supplies with veraPDF before it goes up.
- Have the language help taglines (`src/app/[locale]/language-assistance/page.tsx`) checked by qualified translators.
- Run the manual checklist in `docs/a11y-testing.md` and update the accessibility statement and conformance report with the results.
