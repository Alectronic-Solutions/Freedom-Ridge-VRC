import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import Hero from '@/components/sections/Hero';
import FAQ from '@/components/sections/FAQ';
import ServicesScroll from '@/components/sections/ServicesScroll';
import { HowWeHelp, Testimonials, EventsPreview, CTASection } from '@/components/sections/Sections';
import { siteConfig } from '@/lib/siteConfig';
import { jsonLd } from '@/lib/jsonLd';

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} | Free Veteran Support in Sacramento` },
  description: siteConfig.description,
  alternates: { canonical: '/' },
};

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: siteConfig.faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
};

export default function HomePage() {
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd) }} />
      <Hero />
      <ServicesScroll />
      <HowWeHelp />
      <Testimonials />
      <EventsPreview />
      <FAQ />
      <CTASection />
    </PageShell>
  );
}
