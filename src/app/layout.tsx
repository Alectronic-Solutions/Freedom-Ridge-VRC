import type { Metadata, Viewport } from 'next';
import { Zilla_Slab, Public_Sans, Black_Ops_One } from 'next/font/google';
import '../styles/globals.css';
import { siteConfig } from '@/lib/siteConfig';

// Icon hrefs are emitted verbatim, so they need the project-site prefix themselves.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

const zillaSlab = Zilla_Slab({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-zilla-slab',
  display: 'swap',
});
const publicSans = Public_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-public-sans',
  display: 'swap',
});
const blackOpsOne = Black_Ops_One({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-black-ops-one',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F4EFE3' },
    { media: '(prefers-color-scheme: dark)', color: '#14203A' },
  ],
};

// Locale-agnostic fallback metadata (favicon, metadataBase). Per-page/per-locale
// title, description, OpenGraph, and hreflang alternates are set in
// src/app/[locale]/layout.tsx and each page's own metadata export, which
// override these when present.
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  icons: {
    icon: [
      { url: `${BASE}/icon.svg`, type: 'image/svg+xml' },
      { url: `${BASE}/icon-192.png`, sizes: '192x192', type: 'image/png' },
    ],
    // iOS ignores an SVG apple-touch-icon entirely and falls back to a
    // screenshot of the page, so this one has to be a raster.
    apple: [{ url: `${BASE}/apple-touch-icon.png`, sizes: '180x180', type: 'image/png' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${zillaSlab.variable} ${publicSans.variable} ${blackOpsOne.variable}`}
    >
      <head>
        {/* Content Security Policy. GitHub Pages cannot send response headers,
            so this is the meta-tag form (which cannot carry frame-ancestors).
            'unsafe-inline' scripts are required by Next's inline RSC payload
            and the pre-paint theme script below; 'wasm-unsafe-eval' is for
            the Pagefind search index. The only third party
            is the chat. No analytics, no trackers.
            A real .gov deploy should send this as a header instead, plus HSTS. */}
        {/* Production only: the dev server needs eval and a websocket for hot reload. */}
        {process.env.NODE_ENV === 'production' && (
          <meta
            httpEquiv="Content-Security-Policy"
            content="default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; media-src 'self'; connect-src 'self' https://demo-chat-preview.alecit-b101.workers.dev https://demo-chat.alecit-b101.workers.dev; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'"
          />
        )}
        {/* Set theme before paint to avoid a flash. Parchment (light) is the
            brand default; only opt into dark when the visitor stored it. This
            script is locale-agnostic, so it stays in the true root layout
            rather than being duplicated per-locale. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('frvrc-theme')==='dark')document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
