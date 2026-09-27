import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import Hero from '@/components/sections/Hero';
import FAQ from '@/components/sections/FAQ';
import ServicesScroll from '@/components/sections/ServicesScroll';
import TopTasks from '@/components/sections/TopTasks';
import { HowWeHelp, Testimonials, EventsPreview, CTASection } from '@/components/sections/Sections';
import { getSiteConfig, type Locale } from '@/lib/i18n';
import { jsonLd } from '@/lib/jsonLd';

type Params = { locale: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);
  return {
    title: {
      absolute:
        locale === 'es'
          ? `${siteConfig.name} | Apoyo Gratuito para Veteranos en Sacramento`
          : `${siteConfig.name} | Free Veteran Support in Sacramento`,
    },
    description: siteConfig.description,
    alternates: {
      canonical: `/${locale}/`,
      languages: { en: '/en/', es: '/es/', 'x-default': '/en/' },
    },
  };
}

export default async function HomePage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: siteConfig.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <PageShell locale={locale} source="src/app/[locale]/page.tsx">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd) }} />
      <Hero locale={locale} />
      <TopTasks locale={locale} />
      <ServicesScroll locale={locale} />
      <HowWeHelp locale={locale} />
      <Testimonials locale={locale} />
      <EventsPreview locale={locale} />
      <FAQ locale={locale} />
      <CTASection locale={locale} />
    </PageShell>
  );
}
