import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import FAQ from '@/components/sections/FAQ';
import { CTASection } from '@/components/sections/Sections';
import { siteConfig } from '@/lib/siteConfig';
import { jsonLd } from '@/lib/jsonLd';
import { Check, FileText, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Who We Serve and Eligibility',
  description:
    'Find out who qualifies for free help at Freedom Ridge Veterans Resource Center, what to bring to your first visit, and how to get started. No wrong door.',
  alternates: { canonical: '/eligibility/' },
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

const whoWeServe = [
  'Veterans of every era and branch of service',
  'Active-duty service members and those transitioning out',
  'National Guard and Reserve members',
  'Military spouses, dependents, and survivors',
  'Caregivers of veterans',
  'Veterans regardless of discharge status (we can help you understand or upgrade a discharge)',
];

const whatToBring = [
  { item: 'DD-214', note: 'Your discharge paperwork, if you have it. If not, we can help you request it.' },
  { item: 'Photo ID', note: "A driver's license, state ID, or military ID." },
  { item: 'VA correspondence', note: 'Any recent letters or decisions from the VA, if your visit is benefits-related.' },
  { item: 'A list of your goals', note: 'Even a rough idea of what you need helps your navigator build a plan.' },
];

export default function EligibilityPage() {
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd) }} />
      <PageHero
        label="Eligibility"
        title="If you served, or love someone who did, you belong here"
        intro="We keep the door wide open on purpose. Most services are available regardless of discharge status, and family members are welcome too."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Eligibility', href: '/eligibility/' }]}
        image="/images/eligibility-writing.webp"
      />

      <section aria-labelledby="who-heading" className="section" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ display: 'grid', gap: 'clamp(28px, 4vw, 40px)', gridTemplateColumns: '1fr 1fr' }} className="about-cols section-inner">
          <div>
            <p className="section-label">Who we serve</p>
            <h2 id="who-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 800, marginBottom: 16 }}>
              You do not have to prove you are worthy of help
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {whoWeServe.map((w) => (
                <li key={w} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span aria-hidden="true" style={{ flexShrink: 0, width: 24, height: 24, borderRadius: 999, background: 'rgba(178,34,52,0.15)', color: 'var(--accent-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 1 }}>
                    <Check size={15} />
                  </span>
                  <span style={{ fontSize: 16, color: 'var(--text-secondary)' }}>{w}</span>
                </li>
              ))}
            </ul>
            <div className="card" style={{ padding: '20px 22px', marginTop: 28 }}>
              <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>
                Not sure if you qualify for a specific VA benefit? That is exactly what our accredited service officers are for.{' '}
                <Link href="/contact/" className="prose-link">Reach out</Link> and we will figure it out together.
              </p>
            </div>
          </div>

          <div>
            <p className="section-label">Your first visit</p>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 800, marginBottom: 16 }}>
              What to bring
            </h2>
            <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 20 }}>
              Bring what you have. If you are missing something, come anyway. We can help you gather the rest.
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {whatToBring.map((b) => (
                <li key={b.item} className="card" style={{ padding: '16px 18px', display: 'flex', gap: 12 }}>
                  <FileText size={20} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--accent-500)', marginTop: 2 }} />
                  <div>
                    <p style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 2px', fontFamily: 'var(--font-heading)' }}>{b.item}</p>
                    <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: 0 }}>{b.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="cost-heading" style={{ padding: 'clamp(16px, 3vw, 24px) var(--gutter) clamp(48px, 7vw, 64px)', background: 'var(--bg-secondary)' }}>
        <h2 id="cost-heading" className="sr-only">What this costs you</h2>
        <div className="section-inner" style={{ paddingTop: 'clamp(28px, 5vw, 40px)', display: 'grid', gap: 20, gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))' }}>
          {[
            { stat: '$0', label: 'Every service is free of charge' },
            { stat: 'Same week', label: 'Intake with no waitlist to start' },
            { stat: 'No wrong door', label: 'We connect you even if it is not our program' },
          ].map((c) => (
            <div key={c.label} className="card fade-section" style={{ padding: 'clamp(20px, 5vw, 24px) clamp(18px, 5vw, 22px)' }}>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(24px, 5.5vw, 30px)', fontWeight: 800, color: 'var(--accent-500)', margin: '0 0 6px' }}>
                {c.stat}
              </p>
              <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>{c.label}</p>
            </div>
          ))}
        </div>
        <div className="section-inner" style={{ marginTop: 32, textAlign: 'center' }}>
          <Link href="/contact/" className="btn-primary">
            Start your intake <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <FAQ heading="Common questions" label="Good to know" />
      <CTASection />
    </PageShell>
  );
}
