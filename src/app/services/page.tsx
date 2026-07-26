import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import ServicesScroll from '@/components/sections/ServicesScroll';
import { HowWeHelp, CTASection } from '@/components/sections/Sections';

export const metadata: Metadata = {
  title: 'Services for Veterans',
  description:
    'Free help for veterans and military families: VA benefits and claims, housing and homelessness, employment and training, and mental health and wellness.',
  alternates: { canonical: '/services/' },
};

export default function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        label="Services"
        title="Support for every part of the journey home"
        intro="From filing a VA claim to finding a home, landing a job, or finding someone to talk to, our services work together so you never face the system alone."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Services', href: '/services/' }]}
        image="/images/services-hero-road.webp"
      />
      <ServicesScroll compact />
      <HowWeHelp />
      <CTASection />
    </PageShell>
  );
}
