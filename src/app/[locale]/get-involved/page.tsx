import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Get Involved: Donate, Volunteer, Partner',
    description:
      'Support Sacramento-area veterans. Donate to fund free services, volunteer your time or skills, or partner as an employer or landlord with Freedom Ridge VRC.',
    heroTitle: 'Ways to help',
    heroIntro: 'Everything we do is free to veterans. Donors, volunteers, and local employers and landlords make that possible.',
    home: 'Home',
    getInvolved: 'Get Involved',
    waysHeading: 'Ways to get involved',
    links: { '/donate/': 'See what a gift pays for', '/volunteer/': 'See the volunteer roles', '/partners/': 'See what partners do' } as Record<string, string>,
    impactHeading: 'Where your gift goes',
    donationTiers: [
      { amount: '$50', impact: 'Covers document and records fees for a veteran filing a claim.' },
      { amount: '$150', impact: 'Funds a move-in kit for a veteran leaving homelessness.' },
      { amount: '$500', impact: 'Sponsors a month of peer-led counseling support groups.' },
    ],
    ready: 'Talk to us',
    readyBody: 'Tell us what you have in mind and how much time you have. Someone will answer within one business day.',
    getInTouch: 'Send a message',
    emailUs: 'Email us',
    nonprofitNote: (name: string, ein: string) =>
      `${name} is a 501(c)(3) nonprofit. Donations are tax-deductible to the extent allowed by law. EIN\u00A0${ein}.`,
  },
  es: {
    title: 'Participa: Dona, Sé Voluntario, Sé Aliado',
    description:
      'Apoye a los veteranos del área de Sacramento. Done para financiar servicios gratuitos, sea voluntario con su tiempo o habilidades, o sea aliado como empleador o propietario con Freedom Ridge VRC.',
    heroTitle: 'Formas de ayudar',
    heroIntro: 'Todo lo que hacemos es gratuito para los veteranos. Donantes, voluntarios, empleadores y propietarios de la zona lo hacen posible.',
    home: 'Inicio',
    getInvolved: 'Participa',
    waysHeading: 'Formas de participar',
    links: { '/donate/': 'Ver qué paga una donación', '/volunteer/': 'Ver los puestos de voluntariado', '/partners/': 'Ver qué hacen los aliados' } as Record<string, string>,
    impactHeading: 'A dónde va su donación',
    donationTiers: [
      { amount: '$50', impact: 'Cubre los costos de documentos y expedientes para un veterano que presenta un reclamo.' },
      { amount: '$150', impact: 'Financia un kit de mudanza para un veterano que sale de la falta de vivienda.' },
      { amount: '$500', impact: 'Patrocina un mes de grupos de apoyo de consejería dirigidos por pares.' },
    ],
    ready: 'Hable con nosotros',
    readyBody: 'Cuéntenos qué tiene en mente y cuánto tiempo tiene. Alguien le responderá en un día hábil.',
    getInTouch: 'Enviar un mensaje',
    emailUs: 'Escríbanos',
    nonprofitNote: (name: string, ein: string) =>
      `${name} es una organización sin fines de lucro 501(c)(3). Las donaciones son deducibles de impuestos en la medida permitida por la ley. EIN\u00A0${ein}.`,
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${locale}/get-involved/`, languages: { en: '/en/get-involved/', es: '/es/get-involved/', 'x-default': '/en/get-involved/' } },
  };
}

export default async function GetInvolvedPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];

  return (
    <PageShell locale={locale} source="src/app/[locale]/get-involved/page.tsx">
      <PageHero
        locale={locale}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.getInvolved, href: `/${locale}/get-involved/` }]}
        image="/images/get-involved-hero-soldiers.webp"
        imagePosition="center 30%"
      />

      {/* Ways to help */}
      <section aria-labelledby="ways-heading" className="section" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner">
          <h2 id="ways-heading" className="sr-only">{t.waysHeading}</h2>
          <div className="auto-grid">
            {/* Each card is now the entry point to a real page rather than a
                dead-end blurb that funnelled everything to the contact form. */}
            {siteConfig.ways.map((w) => (
              <Link
                key={w.title}
                href={localizedHref(locale, w.href)}
                className="entry"
                style={{ display: 'block' }}
              >
                <h3 style={{ fontSize: 'clamp(1.5rem, 2.4vw, 1.9rem)', fontWeight: 700, marginBottom: 10, color: 'var(--text-primary)' }}>{w.title}</h3>
                <p style={{ fontSize: 17, color: 'var(--text-muted)', margin: '0 0 14px' }}>{w.text}</p>
                <span className="more-link">{t.links[w.href]}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Donation impact */}
      <section aria-labelledby="give-heading" style={{ padding: 'clamp(16px, 3vw, 24px) var(--gutter) clamp(48px, 7vw, 64px)', background: 'var(--bg-secondary)' }}>
        <div className="section-inner" style={{ paddingTop: 'clamp(28px, 5vw, 40px)' }}>
          <div style={{ maxWidth: 620, marginBottom: 32 }}>
            <h2 id="give-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.3rem)', fontWeight: 800, margin: 0 }}>
              {t.impactHeading}
            </h2>
          </div>
          <div style={{ display: 'grid', gap: 18, gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))' }}>
            {t.donationTiers.map((tier) => (
              <div key={tier.amount} className="entry">
                <p style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2.4rem, 5vw, 4rem)', lineHeight: 1, fontWeight: 800, color: 'var(--accent-500)', margin: '0 0 10px' }}>{tier.amount}</p>
                <p style={{ fontSize: 17, color: 'var(--text-muted)', margin: 0, textWrap: 'balance' }}>{tier.impact}</p>
              </div>
            ))}
          </div>

          <div className="entry ready">
            <h3>{t.ready}</h3>
            <p>{t.readyBody}</p>
            <div className="btn-row">
              <Link href={localizedHref(locale, '/contact/')} className="btn-primary">
                {t.getInTouch}
              </Link>
              <a href={`mailto:${siteConfig.email}`} className="btn-secondary">
                {t.emailUs}
              </a>
            </div>
            <p className="ready-note">{t.nonprofitNote(siteConfig.name, siteConfig.ein)}</p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
