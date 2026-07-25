import PageShell from '@/components/layout/PageShell';
import Hero from '@/components/sections/Hero';
import FAQ from '@/components/sections/FAQ';
import { ServicesGrid, HowWeHelp, Testimonials, EventsPreview, CTASection } from '@/components/sections/Sections';
import { siteConfig } from '@/lib/siteConfig';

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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Hero />
      <ServicesGrid />
      <HowWeHelp />
      <Testimonials />
      <EventsPreview />
      <FAQ />
      <CTASection />
    </PageShell>
  );
}
