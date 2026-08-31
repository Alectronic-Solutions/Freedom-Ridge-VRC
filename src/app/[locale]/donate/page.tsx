import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { CTASection } from '@/components/sections/Sections';
import { Icon } from '@/components/ui/iconMap';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { asset } from '@/lib/asset';
import { ArrowRight, FileDown, ShieldCheck } from 'lucide-react';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Donate',
    description:
      'Fund free VA benefits help, emergency housing, and counseling for Sacramento-area veterans. Every dollar stays local, and 84 cents of each one goes straight to programs.',
    heroLabel: 'Donate',
    heroTitle: 'Every dollar stays local',
    heroIntro: 'We charge veterans nothing, which only works because neighbors, employers, and congregations cover the cost. Here is exactly what your gift buys.',
    home: 'Home',
    getInvolved: 'Get Involved',
    donate: 'Donate',
    impactLabel: 'Your impact',
    impactHeading: 'Where your gift goes',
    tiers: [
      { amount: '$50', impact: 'Covers document and records fees for a veteran filing a claim.' },
      { amount: '$150', impact: 'Funds a move-in kit for a veteran leaving homelessness.' },
      { amount: '$500', impact: 'Sponsors a month of peer-led counseling support groups.' },
      { amount: '$1,500', impact: 'Covers a deposit and first month of rent, the difference between a lease and a shelter bed.' },
    ],
    waysLabel: 'Ways to give',
    waysHeading: 'More than one way to help',
    demoLabel: 'Demo site',
    demoBody:
      'This is a demonstration site with no payment processing. On a live site the button below would open a secure donation form. For now, the pledge form and our team are the way to start.',
    pledge: 'Download the pledge form',
    contact: 'Talk to our team',
    accountabilityHeading: 'Where the money actually goes',
    accountabilityBody:
      'We publish the full annual report and Form 990 rather than a summary. 84 cents of every dollar goes directly to veteran programs.',
    seeFinancials: 'See our financials and governance',
    taxNote: (name: string, ein: string) =>
      `${name} is a 501(c)(3) nonprofit. Donations are tax-deductible to the extent allowed by law. EIN ${ein}.`,
  },
  es: {
    title: 'Donar',
    description:
      'Financie ayuda gratuita con beneficios del VA, vivienda de emergencia y consejería para veteranos del área de Sacramento. Cada dólar se queda en la comunidad, y 84 centavos de cada uno van directo a los programas.',
    heroLabel: 'Donar',
    heroTitle: 'Cada dólar se queda en la comunidad',
    heroIntro: 'No cobramos nada a los veteranos, y eso solo funciona porque vecinos, empleadores y congregaciones cubren el costo. Esto es exactamente lo que compra su donación.',
    home: 'Inicio',
    getInvolved: 'Participa',
    donate: 'Donar',
    impactLabel: 'Su impacto',
    impactHeading: 'A dónde va su donación',
    tiers: [
      { amount: '$50', impact: 'Cubre los costos de documentos y expedientes para un veterano que presenta un reclamo.' },
      { amount: '$150', impact: 'Financia un kit de mudanza para un veterano que sale de la falta de vivienda.' },
      { amount: '$500', impact: 'Patrocina un mes de grupos de apoyo de consejería dirigidos por pares.' },
      { amount: '$1,500', impact: 'Cubre un depósito y el primer mes de renta, la diferencia entre un contrato y una cama en un refugio.' },
    ],
    waysLabel: 'Formas de donar',
    waysHeading: 'Hay más de una manera de ayudar',
    demoLabel: 'Sitio de demostración',
    demoBody:
      'Este es un sitio de demostración sin procesamiento de pagos. En un sitio real, el botón de abajo abriría un formulario seguro de donación. Por ahora, el formulario de compromiso y nuestro equipo son la manera de comenzar.',
    pledge: 'Descargar el formulario de compromiso',
    contact: 'Hable con nuestro equipo',
    accountabilityHeading: 'A dónde va el dinero en realidad',
    accountabilityBody:
      'Publicamos el informe anual completo y el Formulario 990, no un resumen. 84 centavos de cada dólar van directamente a programas para veteranos.',
    seeFinancials: 'Vea nuestras finanzas y gobernanza',
    taxNote: (name: string, ein: string) =>
      `${name} es una organización sin fines de lucro 501(c)(3). Las donaciones son deducibles de impuestos en la medida permitida por la ley. EIN ${ein}.`,
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${locale}/donate/`, languages: { en: '/en/donate/', es: '/es/donate/', 'x-default': '/en/donate/' } },
  };
}

export default async function DonatePage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];
  const pledgeForm = siteConfig.forms.find((f) => f.fileUrl.includes('donation-pledge'));

  return (
    <PageShell>
      <PageHero
        label={t.heroLabel}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[
          { label: t.home, href: `/${locale}/` },
          { label: t.getInvolved, href: `/${locale}/get-involved/` },
          { label: t.donate, href: `/${locale}/donate/` },
        ]}
        image="/images/cta-flag.webp"
        imagePosition="center 45%"
      />

      {/* Impact tiers */}
      <section aria-labelledby="impact-heading" className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner">
          <div style={{ maxWidth: 620, marginBottom: 28 }}>
            <p className="section-label">{t.impactLabel}</p>
            <h2 id="impact-heading" style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)', fontWeight: 800, margin: 0 }}>
              {t.impactHeading}
            </h2>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 18, gridTemplateColumns: 'repeat(auto-fit, minmax(min(230px, 100%), 1fr))' }}>
            {t.tiers.map((tier) => (
              <li key={tier.amount} className="card fade-section" style={{ padding: 'clamp(20px, 5vw, 26px) clamp(18px, 5vw, 24px)' }}>
                <p style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(27px, 6vw, 34px)', fontWeight: 800, color: 'var(--accent-500)', margin: '0 0 10px' }}>
                  {tier.amount}
                </p>
                <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>{tier.impact}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ways to give */}
      <section aria-labelledby="ways-heading" className="section-tight" style={{ background: 'var(--bg-secondary)' }}>
        <div className="section-inner">
          <div style={{ maxWidth: 620, marginBottom: 28 }}>
            <p className="section-label">{t.waysLabel}</p>
            <h2 id="ways-heading" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, margin: 0 }}>
              {t.waysHeading}
            </h2>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }} className="auto-grid">
            {siteConfig.givingWays.map((w) => (
              <li key={w.title} className="card fade-section" style={{ padding: 'clamp(20px, 4vw, 24px)' }}>
                <div style={{ color: 'var(--accent-500)', marginBottom: 12 }}>
                  <Icon name={w.icon} size={22} />
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 8 }}>{w.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: 0 }}>{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How to give, stated plainly for a site with no payment processing */}
      <section aria-labelledby="give-now-heading" className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <div className="card" style={{ padding: 'clamp(22px, 5vw, 32px)' }}>
            <p className="section-label">{t.demoLabel}</p>
            <h2 id="give-now-heading" style={{ fontSize: 'clamp(1.3rem, 2.6vw, 1.7rem)', fontWeight: 800, margin: '0 0 12px' }}>
              {t.heroTitle}
            </h2>
            <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 20 }}>{t.demoBody}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {pledgeForm && (
                <a
                  href={asset(pledgeForm.fileUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <FileDown size={17} aria-hidden="true" /> {t.pledge}
                </a>
              )}
              <Link href={localizedHref(locale, '/contact/')} className="btn-secondary">
                {t.contact} <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-faint)', marginTop: 18, marginBottom: 0 }}>
              {t.taxNote(siteConfig.name, siteConfig.ein)}
            </p>
          </div>

          <div className="card" style={{ padding: 'clamp(20px, 4vw, 26px)', marginTop: 20 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 9 }}>
              <ShieldCheck size={19} aria-hidden="true" style={{ color: 'var(--accent-500)', flexShrink: 0 }} />
              {t.accountabilityHeading}
            </h2>
            <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 14 }}>{t.accountabilityBody}</p>
            <Link href={localizedHref(locale, '/transparency/')} className="prose-link">
              {t.seeFinancials}
            </Link>
          </div>
        </div>
      </section>

      <CTASection locale={locale} />
    </PageShell>
  );
}
