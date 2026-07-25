import type { Metadata, Viewport } from 'next';
import '../styles/globals.css';
import { siteConfig } from '@/lib/siteConfig';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import SkipToContent from '@/components/layout/SkipToContent';
import CrisisLineBanner from '@/components/layout/CrisisLineBanner';
import BackToTop from '@/components/ui/BackToTop';

// Icon hrefs are emitted verbatim, so they need the project-site prefix themselves.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F4EFE3' },
    { media: '(prefers-color-scheme: dark)', color: '#14203A' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Free Veteran Support in Sacramento`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    'veteran services Sacramento',
    'VA benefits help',
    'VA disability claims assistance',
    'veteran housing assistance',
    'homeless veterans help',
    'veteran job training',
    'veteran employment Sacramento',
    'veteran mental health counseling',
    'PTSD support veterans',
    'military family resources',
    'veterans resource center',
  ],
  authors: [{ name: siteConfig.name }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Free Veteran Support`,
    description: siteConfig.description,
    images: [{ url: '/og-image.svg', width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
    images: ['/og-image.svg'],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: `${BASE}/icon.svg`, type: 'image/svg+xml' }],
    apple: [{ url: `${BASE}/icon.svg` }],
  },
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  description: siteConfig.description,
  url: siteConfig.url,
  logo: `${siteConfig.url}/icon.svg`,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  foundingDate: String(siteConfig.founded),
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.region,
    postalCode: siteConfig.address.postalCode,
    addressCountry: 'US',
  },
  areaServed: [
    'Sacramento', 'Elk Grove', 'Roseville', 'Folsom',
    'Rancho Cordova', 'Citrus Heights', 'Greater Sacramento',
  ],
  openingHours: ['Mo-Th 08:00-18:00', 'Fr 08:00-16:00', 'Sa 09:00-13:00'],
  nonprofitStatus: 'Nonprofit501c3',
  knowsAbout: [
    'VA benefits and claims',
    'Veteran housing and homelessness',
    'Veteran employment and training',
    'Veteran mental health',
  ],
  sameAs: [siteConfig.social.facebook, siteConfig.social.instagram, siteConfig.social.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Zilla+Slab:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Public+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
        {/* Set theme before paint to avoid a flash. Parchment (light) is the
            brand default; only opt into dark when the visitor stored it. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('frvrc-theme')==='dark')document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body>
        <ThemeProvider>
          <SkipToContent />
          <CrisisLineBanner />
          {children}
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
