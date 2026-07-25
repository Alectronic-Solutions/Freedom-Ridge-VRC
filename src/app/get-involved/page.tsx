import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { Icon } from '@/components/ui/iconMap';
import { siteConfig } from '@/lib/siteConfig';
import { Heart, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Get Involved: Donate, Volunteer, Partner',
  description:
    'Support Sacramento-area veterans. Donate to fund free services, volunteer your time or skills, or partner as an employer or landlord with Freedom Ridge VRC.',
  alternates: { canonical: '/get-involved/' },
};

const donationTiers = [
  { amount: '$50', impact: 'Covers document and records fees for a veteran filing a claim.' },
  { amount: '$150', impact: 'Funds a move-in kit for a veteran leaving homelessness.' },
  { amount: '$500', impact: 'Sponsors a month of peer-led counseling support groups.' },
];

export default function GetInvolvedPage() {
  return (
    <PageShell>
      <PageHero
        label="Get involved"
        title="Stand with those who stood for us"
        intro="Every service we offer is free because of people like you. Give, volunteer, or open a door. It all comes back to a veteran finding their footing."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Get Involved', href: '/get-involved/' }]}
      />

      {/* Ways to help */}
      <section aria-labelledby="ways-heading" style={{ padding: '64px 24px', background: 'var(--bg-primary)' }}>
        <div style={{ maxWidth: 1152, margin: '0 auto' }}>
          <h2 id="ways-heading" className="sr-only">Ways to get involved</h2>
          <div className="auto-grid">
            {siteConfig.ways.map((w) => (
              <article key={w.title} className="card fade-section" style={{ padding: '28px 26px' }}>
                <div style={{ color: 'var(--accent-500)', marginBottom: 16 }}>
                  <Icon name={w.icon} size={28} />
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>{w.title}</h3>
                <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>{w.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Donation impact */}
      <section aria-labelledby="give-heading" style={{ padding: '24px 24px 64px', background: 'var(--bg-secondary)' }}>
        <div style={{ maxWidth: 1152, margin: '0 auto', paddingTop: 40 }}>
          <div style={{ maxWidth: 620, marginBottom: 32 }}>
            <p className="section-label">Your impact</p>
            <h2 id="give-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.3rem)', fontWeight: 800, margin: 0 }}>
              Where your gift goes
            </h2>
          </div>
          <div style={{ display: 'grid', gap: 18, gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
            {donationTiers.map((t) => (
              <div key={t.amount} className="card fade-section" style={{ padding: '26px 24px' }}>
                <p style={{ fontFamily: 'var(--font-heading)', fontSize: 34, fontWeight: 800, color: 'var(--accent-500)', margin: '0 0 10px' }}>{t.amount}</p>
                <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>{t.impact}</p>
              </div>
            ))}
          </div>

          <div
            className="card"
            style={{ marginTop: 28, padding: 'clamp(28px, 4vw, 40px)', textAlign: 'center', background: 'var(--bg-tertiary)' }}
          >
            <Heart size={30} aria-hidden="true" style={{ color: 'var(--accent-500)', marginBottom: 12 }} />
            <h2 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 800, marginBottom: 10 }}>
              Ready to make a difference?
            </h2>
            <p style={{ fontSize: 16, color: 'var(--text-muted)', maxWidth: 520, margin: '0 auto 24px' }}>
              Contact our team to donate, sign up as a volunteer, or explore an employer or landlord partnership. We will
              match you to the opportunity that fits.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
              <Link href="/contact/" className="btn-primary">
                Get in touch <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a href={`mailto:${siteConfig.email}`} className="btn-secondary">
                Email us
              </a>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-faint)', marginTop: 18 }}>
              {siteConfig.name} is a 501(c)(3) nonprofit. Donations are tax-deductible to the extent allowed by law. EIN {siteConfig.ein}.
            </p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
