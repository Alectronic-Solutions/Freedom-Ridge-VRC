import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { CTASection } from '@/components/sections/Sections';
import { Icon } from '@/components/ui/iconMap';
import { siteConfig } from '@/lib/siteConfig';
import { jsonLd } from '@/lib/jsonLd';
import { Check, ArrowRight, Phone } from 'lucide-react';

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return siteConfig.services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.short,
    alternates: { canonical: `/services/${service.slug}/` },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug);
  if (!service) notFound();

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.description,
    serviceType: service.title,
    provider: { '@type': 'NGO', name: siteConfig.name, url: siteConfig.url },
    areaServed: { '@type': 'City', name: 'Sacramento' },
    audience: { '@type': 'Audience', audienceType: 'Veterans and military families' },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: 'Free of charge to veterans' },
  };

  const others = siteConfig.services.filter((s) => s.slug !== service.slug);

  const heroImages: Record<string, { src: string; position?: string }> = {
    'benefits-claims': { src: '/images/benefits-claims-hero-paperwork.webp', position: 'center 20%' },
    housing: { src: '/images/housing-hero-tents.webp', position: 'center 55%' },
    employment: { src: '/images/employment-hero-training.webp', position: 'center 30%' },
    'mental-health': { src: '/images/mental-health-hero-therapy.webp', position: 'center 30%' },
  };
  const hero = heroImages[service.slug];

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceJsonLd) }} />
      <PageHero
        label="Service"
        title={service.title}
        intro={service.description}
        breadcrumb={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services/' },
          { label: service.title, href: `/services/${service.slug}/` },
        ]}
        image={hero?.src}
        imagePosition={hero?.position}
      />

      <section className="section" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ display: 'grid', gap: 'clamp(32px, 5vw, 48px)', gridTemplateColumns: 'minmax(0, 1.6fr) minmax(0, 1fr)' }} className="service-cols section-inner">
          {/* Main */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20 }}>
              <div
                style={{
                  width: 52, height: 52, borderRadius: 12,
                  background: 'rgba(178,34,52,0.12)', border: '1px solid var(--border-mid)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-500)',
                }}
              >
                <Icon name={service.icon} size={26} />
              </div>
              <p style={{ fontSize: 18, color: 'var(--text-secondary)', margin: 0, fontWeight: 500 }}>{service.detail}</p>
            </div>

            <h2 style={{ fontSize: 'clamp(19px, 4vw, 22px)', fontWeight: 700, margin: '32px 0 16px' }}>What we can do for you</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))' }}>
              {service.offerings.map((o) => (
                <li key={o} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span
                    aria-hidden="true"
                    style={{ flexShrink: 0, width: 24, height: 24, borderRadius: 999, background: 'rgba(178,34,52,0.15)', color: 'var(--accent-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 1 }}
                  >
                    <Check size={15} />
                  </span>
                  <span style={{ fontSize: 15, color: 'var(--text-secondary)' }}>{o}</span>
                </li>
              ))}
            </ul>

            {/* Outcomes */}
            <h2 style={{ fontSize: 'clamp(19px, 4vw, 22px)', fontWeight: 700, margin: '40px 0 16px' }}>The difference it makes</h2>
            <dl style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(min(150px, 100%), 1fr))', margin: 0 }}>
              {service.outcomes.map((o) => (
                <div key={o.label} className="card" style={{ padding: '20px 18px' }}>
                  <dt style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(23px, 5vw, 28px)', fontWeight: 800, color: 'var(--accent-500)' }}>{o.stat}</dt>
                  <dd style={{ fontSize: 14, color: 'var(--text-muted)', margin: 0 }}>{o.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Sidebar */}
          <aside>
            <div className="card sidebar-sticky" style={{ padding: 'clamp(20px, 5vw, 26px) clamp(18px, 5vw, 24px)' }}>
              <h2 style={{ fontSize: 19, fontWeight: 700, marginBottom: 10 }}>Ready to start?</h2>
              <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 18 }}>
                This service is free and confidential. Reach out and a navigator will follow up within one business day.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <Link href="/contact/" className="btn-primary" style={{ width: '100%' }}>
                  Request help <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a href={`tel:${siteConfig.phoneHref}`} className="btn-secondary" style={{ width: '100%' }}>
                  <Phone size={16} aria-hidden="true" /> {siteConfig.phone}
                </a>
              </div>
              <p style={{ fontSize: 13, color: 'var(--text-faint)', marginTop: 16 }}>
                Not sure if this is the right fit? <Link href="/eligibility/" className="prose-link">Check eligibility</Link>.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Other services */}
      <section aria-labelledby="other-services" style={{ padding: 'clamp(16px, 3vw, 24px) var(--gutter) clamp(56px, 8vw, 72px)', background: 'var(--bg-secondary)' }}>
        <div className="section-inner">
          <h2 id="other-services" style={{ fontSize: 20, fontWeight: 700, marginBottom: 20, paddingTop: 'clamp(28px, 5vw, 40px)' }}>
            Explore our other services
          </h2>
          <div className="auto-grid">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}/`}
                className="card"
                style={{ padding: 'clamp(18px, 4vw, 22px) clamp(16px, 4vw, 20px)', textDecoration: 'none', display: 'block' }}
              >
                <div style={{ color: 'var(--accent-500)', marginBottom: 12 }}>
                  <Icon name={s.icon} size={24} />
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: 0 }}>{s.short}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </PageShell>
  );
}
