import type { Metadata } from 'next';
import { getSiteConfig, locales, type Locale } from '@/lib/i18n';
import { jsonLd } from '@/lib/jsonLd';
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { LocaleProvider } from '@/components/ui/LocaleProvider';
import SkipToContent from '@/components/layout/SkipToContent';
import CrisisLineBanner from '@/components/layout/CrisisLineBanner';
import BackToTop from '@/components/ui/BackToTop';

type Params = { locale: string };

export function generateStaticParams(): Params[] {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);
  const other = locale === 'es' ? 'en' : 'es';

  return {
    title: {
      default:
        locale === 'es'
          ? `${siteConfig.name} | Apoyo Gratuito para Veteranos en Sacramento`
          : `${siteConfig.name} | Free Veteran Support in Sacramento`,
      template: `%s | ${siteConfig.shortName}`,
    },
    description: siteConfig.description,
    applicationName: siteConfig.name,
    keywords:
      locale === 'es'
        ? [
            'servicios para veteranos Sacramento',
            'ayuda con beneficios del VA',
            'reclamos de discapacidad del VA',
            'asistencia de vivienda para veteranos',
            'veteranos sin hogar ayuda',
            'capacitación laboral para veteranos',
            'empleo para veteranos Sacramento',
            'consejería de salud mental para veteranos',
            'apoyo TEPT veteranos',
            'recursos para familias militares',
            'centro de recursos para veteranos',
          ]
        : [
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
    alternates: {
      canonical: `/${locale}/`,
      languages: {
        en: '/en/',
        es: '/es/',
        'x-default': '/en/',
      },
    },
    openGraph: {
      type: 'website',
      locale: locale === 'es' ? 'es_ES' : 'en_US',
      url: `${siteConfig.url}/${locale}/`,
      siteName: siteConfig.name,
      title: locale === 'es' ? `${siteConfig.name} | Apoyo Gratuito para Veteranos` : `${siteConfig.name} | Free Veteran Support`,
      description: siteConfig.description,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: siteConfig.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: siteConfig.name,
      description: siteConfig.description,
      images: ['/og-image.png'],
    },
    robots: { index: true, follow: true },
    other: { 'hreflang-alternate': other },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NGO',
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    description: siteConfig.description,
    url: `${siteConfig.url}/${locale}/`,
    inLanguage: locale,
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
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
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
    // Free to the veteran at the point of service, which is the single most
    // common question we get and worth stating in the structured data too.
    isAcceptingHealthInsurance: false,
    publicAccess: true,
  };

  return (
    <LocaleProvider locale={locale}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(orgJsonLd) }} />
      <ThemeProvider>
        <SkipToContent />
        <CrisisLineBanner />
        {children}
        <BackToTop />
      </ThemeProvider>
    </LocaleProvider>
  );
}
