import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import FAQ from '@/components/sections/FAQ';
import { CTASection } from '@/components/sections/Sections';
import { siteConfig } from '@/lib/siteConfig';
import { ExternalLink } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Veteran Resource Directory',
  description:
    'A curated directory of trusted veteran resources: crisis lines, VA benefits, housing programs, employment and education, and mental health support.',
  alternates: { canonical: '/resources/' },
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

export default function ResourcesPage() {
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <PageHero
        label="Resources"
        title="Trusted resources, all in one place"
        intro="We vet these links so you do not have to. If you cannot find what you need, call us and we will point you to the right door."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Resources', href: '/resources/' }]}
      />

      <section style={{ padding: '56px 24px', background: 'var(--bg-primary)' }}>
        <div style={{ maxWidth: 1152, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 44 }}>
          {siteConfig.resources.map((group) => (
            <div key={group.category}>
              <h2 style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.7rem)', fontWeight: 800, marginBottom: 18, paddingBottom: 10, borderBottom: '1px solid var(--border-subtle)' }}>
                {group.category}
              </h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))' }}>
                {group.items.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card"
                      style={{ display: 'block', padding: '20px 22px', textDecoration: 'none', height: '100%' }}
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                        <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>{item.name}</span>
                        <ExternalLink size={15} aria-hidden="true" style={{ color: 'var(--accent-500)', flexShrink: 0 }} />
                        <span className="sr-only">(opens in a new tab)</span>
                      </span>
                      <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>{item.desc}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <FAQ heading="Common questions" label="Good to know" />
      <CTASection />
    </PageShell>
  );
}
