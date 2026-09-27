import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { CTASection } from '@/components/sections/Sections';
import { Icon } from '@/components/ui/iconMap';
import { getSiteConfig, localizedHref, locales, type Locale } from '@/lib/i18n';
import { siteConfig as siteConfigEn } from '@/lib/siteConfig';
import { jsonLd } from '@/lib/jsonLd';
import OnThisPage from '@/components/ui/OnThisPage';
import StepList from '@/components/ui/StepList';
import { Check, ArrowRight, Phone } from 'lucide-react';

type Params = { locale: string; slug: string };
type StaticParams = { locale: Locale; slug: string };

const copy = {
  en: {
    label: 'Service',
    home: 'Home',
    services: 'Services',
    whatWeCanDo: 'What we can do for you',
    programsUnder: 'Programs under this service',
    difference: 'The difference it makes',
    howToStart: 'How to get started',
    readyToStart: 'Ready to start?',
    readyBody: 'This service is free and confidential. Reach out and a navigator will follow up within one business day.',
    requestHelp: 'Request help',
    notSure: 'Not sure if this is the right fit?',
    checkEligibility: 'Check eligibility',
    otherServices: 'Explore our other services',
    freeOfCharge: 'Free of charge to veterans',
    audience: 'Veterans and military families',
  },
  es: {
    label: 'Servicio',
    home: 'Inicio',
    services: 'Servicios',
    whatWeCanDo: 'Lo que podemos hacer por usted',
    programsUnder: 'Programas bajo este servicio',
    difference: 'La diferencia que esto hace',
    howToStart: 'Cómo comenzar',
    readyToStart: '¿Listo para comenzar?',
    readyBody: 'Este servicio es gratuito y confidencial. Comuníquese y un navegador le dará seguimiento dentro de un día hábil.',
    requestHelp: 'Solicitar ayuda',
    notSure: '¿No está seguro si esto le conviene?',
    checkEligibility: 'Verifique su elegibilidad',
    otherServices: 'Explore nuestros otros servicios',
    freeOfCharge: 'Gratuito para veteranos',
    audience: 'Veteranos y familias militares',
  },
} as const;

export function generateStaticParams(): StaticParams[] {
  return locales.flatMap((locale) => siteConfigEn.services.map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale = localeParam as Locale;
  const service = getSiteConfig(locale).services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.short,
    alternates: {
      canonical: `/${locale}/services/${slug}/`,
      languages: { en: `/en/services/${slug}/`, es: `/es/services/${slug}/`, 'x-default': `/en/services/${slug}/` },
    },
  };
}

export default async function ServiceDetailPage({ params }: { params: Promise<Params> }) {
  const { locale: localeParam, slug } = await params;
  const locale = localeParam as Locale;
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];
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
    audience: { '@type': 'Audience', audienceType: t.audience },
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', description: t.freeOfCharge },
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
    <PageShell locale={locale} source="src/app/[locale]/services/[slug]/page.tsx">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(serviceJsonLd) }} />
      <PageHero
        locale={locale}
        label={t.label}
        title={service.title}
        intro={service.description}
        breadcrumb={[
          { label: t.home, href: `/${locale}/` },
          { label: t.services, href: `/${locale}/services/` },
          { label: service.title, href: `/${locale}/services/${service.slug}/` },
        ]}
        image={hero?.src}
        imagePosition={hero?.position}
      />

      <section className="section" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ display: 'grid', gap: 'clamp(32px, 5vw, 48px)', gridTemplateColumns: 'minmax(0, 1.6fr) minmax(0, 1fr)' }} className="service-cols section-inner">
          {/* Main */}
          <div>
            <OnThisPage
              locale={locale}
              items={[
                { id: 'offer-heading', label: t.whatWeCanDo },
                ...(service.subPrograms?.length ? [{ id: 'programs-heading', label: t.programsUnder }] : []),
                { id: 'difference-heading', label: t.difference },
                { id: 'start-heading', label: t.howToStart },
              ]}
            />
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

            <h2 id="offer-heading" style={{ fontSize: 'clamp(20px, 4vw, 24px)', fontWeight: 700, margin: '32px 0 16px' }}>{t.whatWeCanDo}</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))' }}>
              {service.offerings.map((o) => (
                <li key={o} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span
                    aria-hidden="true"
                    style={{ flexShrink: 0, width: 24, height: 24, borderRadius: 999, background: 'rgba(178,34,52,0.15)', color: 'var(--accent-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 1 }}
                  >
                    <Check size={15} />
                  </span>
                  <span style={{ fontSize: 16, color: 'var(--text-secondary)' }}>{o}</span>
                </li>
              ))}
            </ul>

            {/* Sub-programs (directory depth within this service) */}
            {service.subPrograms && service.subPrograms.length > 0 && (
              <>
                <h2 id="programs-heading" style={{ fontSize: 'clamp(20px, 4vw, 24px)', fontWeight: 700, margin: '40px 0 16px' }}>{t.programsUnder}</h2>
                <div className="auto-grid">
                  {service.subPrograms.map((p) => (
                    <div key={p.name} className="card" style={{ padding: 'clamp(18px, 4vw, 22px) clamp(16px, 4vw, 20px)' }}>
                      <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 6 }}>{p.name}</h3>
                      <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: 0 }}>{p.description}</p>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Outcomes */}
            <h2 id="difference-heading" style={{ fontSize: 'clamp(20px, 4vw, 24px)', fontWeight: 700, margin: '40px 0 16px' }}>{t.difference}</h2>
            <dl style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(min(150px, 100%), 1fr))', margin: 0 }}>
              {service.outcomes.map((o) => (
                <div key={o.label} className="card" style={{ padding: '20px 18px' }}>
                  <dt style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(23px, 5vw, 28px)', fontWeight: 800, color: 'var(--accent-500)' }}>{o.stat}</dt>
                  <dd style={{ fontSize: 14, color: 'var(--text-muted)', margin: 0 }}>{o.label}</dd>
                </div>
              ))}
            </dl>

            <h2 id="start-heading" style={{ fontSize: 'clamp(20px, 4vw, 24px)', fontWeight: 700, margin: '40px 0 20px' }}>{t.howToStart}</h2>
            <StepList steps={siteConfig.process.map((p) => ({ title: p.title, body: p.description }))} />
          </div>

          {/* Sidebar */}
          <aside>
            <div className="card sidebar-sticky" style={{ padding: 'clamp(20px, 5vw, 26px) clamp(18px, 5vw, 24px)' }}>
              <h2 style={{ fontSize: 19, fontWeight: 700, marginBottom: 10 }}>{t.readyToStart}</h2>
              <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 18 }}>
                {t.readyBody}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <Link href={localizedHref(locale, '/contact/')} className="btn-primary" style={{ width: '100%' }}>
                  {t.requestHelp} <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a href={`tel:${siteConfig.phoneHref}`} className="btn-secondary" style={{ width: '100%' }}>
                  <Phone size={16} aria-hidden="true" /> {siteConfig.phone}
                </a>
              </div>
              <p style={{ fontSize: 15, color: 'var(--text-muted)', marginTop: 16 }}>
                {t.notSure} <Link href={localizedHref(locale, '/eligibility/')} className="prose-link">{t.checkEligibility}</Link>.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Other services */}
      <section aria-labelledby="other-services" style={{ padding: 'clamp(16px, 3vw, 24px) var(--gutter) clamp(56px, 8vw, 72px)', background: 'var(--bg-secondary)' }}>
        <div className="section-inner">
          <h2 id="other-services" style={{ fontSize: 20, fontWeight: 700, marginBottom: 20, paddingTop: 'clamp(28px, 5vw, 40px)' }}>
            {t.otherServices}
          </h2>
          <div className="auto-grid">
            {others.map((s) => (
              <Link
                key={s.slug}
                href={localizedHref(locale, `/services/${s.slug}/`)}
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

      <CTASection locale={locale} />
    </PageShell>
  );
}
