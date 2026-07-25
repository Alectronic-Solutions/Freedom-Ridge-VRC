import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { ValuesGrid, CTASection } from '@/components/sections/Sections';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Freedom Ridge Veterans Resource Center is a veteran-led 501(c)(3) nonprofit serving the Sacramento region since 2009. Meet our mission, values, and team.',
  alternates: { canonical: '/about/' },
};

export default function AboutPage() {
  return (
    <PageShell>
      <PageHero
        label="About us"
        title="Veteran-led, community-funded, built to serve"
        intro={`Since ${siteConfig.founded}, we have helped more than 18,000 veterans and families find benefits, homes, careers, and care in the Sacramento region.`}
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about/' }]}
      />

      {/* Mission / story */}
      <section aria-labelledby="mission-heading" style={{ padding: '64px 24px', background: 'var(--bg-primary)' }}>
        <div style={{ maxWidth: 1152, margin: '0 auto', display: 'grid', gap: 40, gridTemplateColumns: '1.4fr 1fr' }} className="about-cols">
          <div>
            <p className="section-label">Our mission</p>
            <h2 id="mission-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', fontWeight: 800, marginBottom: 16 }}>
              No veteran should have to fight the system alone
            </h2>
            <p style={{ fontSize: 17, color: 'var(--text-muted)', marginBottom: 16 }}>
              {siteConfig.mission}
            </p>
            <p style={{ fontSize: 16, color: 'var(--text-muted)', marginBottom: 16 }}>
              Freedom Ridge began in a single donated office with two volunteer service officers and a simple promise: if a
              veteran walks through the door, we help. Today our team of navigators, clinicians, and peer specialists carries
              that same promise across four connected programs so no one falls through the cracks between them.
            </p>
            <p style={{ fontSize: 16, color: 'var(--text-muted)', margin: 0 }}>
              We are an independent nonprofit, funded by grants and neighbors who believe those who served deserve a
              community that shows up for them in return.
            </p>
          </div>

          <aside>
            <div className="card" style={{ padding: '26px 24px' }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 18 }}>By the numbers</h2>
              <dl style={{ display: 'grid', gap: 18, margin: 0 }}>
                {siteConfig.stats.map((s) => (
                  <div key={s.label}>
                    <dt style={{ fontFamily: 'var(--font-heading)', fontSize: 26, fontWeight: 800, color: 'var(--accent-500)' }}>{s.value}</dt>
                    <dd style={{ fontSize: 14, color: 'var(--text-muted)', margin: 0 }}>{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>
        </div>
      </section>

      <ValuesGrid />

      {/* Team */}
      <section aria-labelledby="team-heading" style={{ padding: '72px 24px', background: 'var(--bg-secondary)' }}>
        <div style={{ maxWidth: 1152, margin: '0 auto' }}>
          <div style={{ marginBottom: 36, maxWidth: 620 }}>
            <p className="section-label">Our team</p>
            <h2 id="team-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.4rem)', fontWeight: 800, margin: 0 }}>
              People who have walked the path
            </h2>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 18, gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
            {siteConfig.team.map((m) => (
              <li key={m.name} className="card fade-section" style={{ padding: '24px 22px', display: 'flex', gap: 14, alignItems: 'center' }}>
                <span
                  aria-hidden="true"
                  style={{
                    flexShrink: 0, width: 54, height: 54, borderRadius: 999,
                    background: 'rgba(178,34,52,0.14)', border: '1px solid var(--border-mid)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 18, color: 'var(--accent-500)',
                  }}
                >
                  {m.initials}
                </span>
                <div>
                  <p style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 2px', fontFamily: 'var(--font-heading)' }}>{m.name}</p>
                  <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: 0 }}>{m.role}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection />
    </PageShell>
  );
}
