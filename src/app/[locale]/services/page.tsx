import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import ServicesList from '@/components/sections/ServicesList';
import { CTASection } from '@/components/sections/Sections';
import { responsiveImage } from '@/lib/images';
import type { Locale } from '@/lib/i18n';

type Params = { locale: string };

/* One stop on the ridge trail for each service, the same four the homepage walks past. */
const SERVICE_PHOTOS = {
  'benefits-claims': responsiveImage('/images/trail-trailhead.webp'),
  housing: responsiveImage('/images/trail-cabin.webp'),
  employment: responsiveImage('/images/trail-summit.webp'),
  'mental-health': responsiveImage('/images/trail-lanterns.webp'),
};

const copy = {
  en: {
    title: 'Services for Veterans',
    description:
      'Free help for veterans and military families: VA benefits and claims, housing and homelessness, employment and training, and mental health and wellness.',
    heroTitle: 'Claims, housing, work, and counseling',
    heroIntro: 'Four programs, all free. One navigator can set you up with more than one at the same time.',
    home: 'Home',
    services: 'Services',
  },
  es: {
    title: 'Servicios para Veteranos',
    description:
      'Ayuda gratuita para veteranos y familias militares: beneficios y reclamos del VA, vivienda y personas sin hogar, empleo y capacitación, y salud mental y bienestar.',
    heroTitle: 'Reclamos, vivienda, empleo y consejería',
    heroIntro: 'Cuatro programas, todos gratuitos. Un mismo navegador puede inscribirle en más de uno a la vez.',
    home: 'Inicio',
    services: 'Servicios',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${locale}/services/`, languages: { en: '/en/services/', es: '/es/services/', 'x-default': '/en/services/' } },
  };
}

export default async function ServicesPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];

  return (
    <PageShell locale={locale} source="src/app/[locale]/services/page.tsx">
      <PageHero
        locale={locale}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.services, href: `/${locale}/services/` }]}
        image="/images/services-hero-road.webp"
      />
      <ServicesList locale={locale} compact photos={SERVICE_PHOTOS} />
      <CTASection locale={locale} />
    </PageShell>
  );
}
