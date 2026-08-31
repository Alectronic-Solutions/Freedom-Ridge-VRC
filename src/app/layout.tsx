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
        {/* Set theme before paint to avoid a flash. Parchment (light) is the
            brand default; only opt into dark when the visitor stored it.
            Same pass hides an already-dismissed crisis banner before paint, so
            the bar never renders and then vanishes, shifting the page. This
            script is locale-agnostic, so it stays in the true root layout
            rather than being duplicated per-locale. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('frvrc-theme')==='dark')document.documentElement.classList.add('dark');if(sessionStorage.getItem('frvrc-crisis-dismissed')==='1')document.documentElement.setAttribute('data-crisis-dismissed','1');}catch(e){}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
