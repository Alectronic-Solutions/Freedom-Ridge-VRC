import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { ValuesGrid, CTASection } from '@/components/sections/Sections';
import { siteConfig } from '@/lib/siteConfig';
import { asset } from '@/lib/asset';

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
        image="/images/about-hero-flag.webp"
        imagePosition="center 95%"
      />

      {/* Mission / story */}
      <section aria-labelledby="mission-heading" className="section" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ display: 'grid', gap: 'clamp(28px, 4vw, 40px)', gridTemplateColumns: '1.4fr 1fr' }} className="about-cols section-inner">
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
            <div className="card" style={{ padding: 'clamp(20px, 5vw, 26px) clamp(18px, 5vw, 24px)' }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 18 }}>By the numbers</h2>
              <dl style={{ display: 'grid', gap: 18, margin: 0 }}>
                {siteConfig.stats.map((s) => (
                  <div key={s.label}>
                    <dt style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(22px, 5vw, 26px)', fontWeight: 800, color: 'var(--accent-500)' }}>{s.value}</dt>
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
      <section aria-labelledby="team-heading" className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="section-inner">
          <div style={{ marginBottom: 36, maxWidth: 620 }}>
            <p className="section-label">Our team</p>
            <h2 id="team-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.4rem)', fontWeight: 800, margin: 0 }}>
              People who have walked the path
            </h2>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 22, gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))' }}>
            {siteConfig.team.map((m) => (
              <li key={m.name} className="card fade-section" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ position: 'relative', aspectRatio: '1 / 1', overflow: 'hidden', background: 'var(--flag-navy)' }}>
                  {/* Already a small hand-sized webp (8-28 KB) and this is a
                      static export, so next/image would add nothing. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(m.photo)}
                    alt=""
                    width={480}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute', bottom: 0, left: 0, right: 0, height: 4,
                      background: 'linear-gradient(90deg, var(--flag-red) 0 50%, var(--flag-navy) 50% 100%)',
                    }}
                  />
                </div>
                <div style={{ padding: '18px 20px 22px' }}>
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
