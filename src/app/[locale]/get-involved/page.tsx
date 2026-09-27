import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { ArrowRight } from 'lucide-react';
import { Icon } from '@/components/ui/iconMap';
import ParallaxPhoto from '@/components/sections/ParallaxPhoto';
import { responsiveImage } from '@/lib/images';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Get Involved: Donate, Volunteer, Partner',
    description:
      'Support Sacramento-area veterans. Donate to fund free services, volunteer your time or skills, or partner as an employer or landlord with Freedom Ridge VRC.',
    heroLabel: 'Get involved',
    heroTitle: 'Stand with those who stood for us',
    heroIntro: 'Every service we offer is free because of people like you. Give, volunteer, or open a door. It all comes back to a veteran finding their footing.',
    home: 'Home',
    getInvolved: 'Get Involved',
    waysHeading: 'Ways to get involved',
    learnMore: 'Learn more',
    impactLabel: 'Your impact',
    impactHeading: 'Where your gift goes',
    donationTiers: [
      { amount: '$50', impact: 'Covers document and records fees for a veteran filing a claim.' },
      { amount: '$150', impact: 'Funds a move-in kit for a veteran leaving homelessness.' },
      { amount: '$500', impact: 'Sponsors a month of peer-led counseling support groups.' },
    ],
    ready: 'Ready to make a difference?',
    readyBody: 'Contact our team to donate, sign up as a volunteer, or explore an employer or landlord partnership. We will match you to the opportunity that fits.',
    getInTouch: 'Get in touch',
    emailUs: 'Email us',
    nonprofitNote: (name: string, ein: string) =>
      `${name} is a 501(c)(3) nonprofit. Donations are tax-deductible to the extent allowed by law. EIN ${ein}.`,
  },
  es: {
    title: 'Participa: Dona, Sé Voluntario, Sé Aliado',
    description:
      'Apoye a los veteranos del área de Sacramento. Done para financiar servicios gratuitos, sea voluntario con su tiempo o habilidades, o sea aliado como empleador o propietario con Freedom Ridge VRC.',
    heroLabel: 'Participa',
    heroTitle: 'Acompañe a quienes nos acompañaron',
    heroIntro: 'Cada servicio que ofrecemos es gratuito gracias a personas como usted. Done, sea voluntario, o abra una puerta. Todo regresa a un veterano encontrando su camino.',
    home: 'Inicio',
    getInvolved: 'Participa',
    waysHeading: 'Formas de participar',
    learnMore: 'Conozca más',
    impactLabel: 'Su impacto',
    impactHeading: 'A dónde va su donación',
    donationTiers: [
      { amount: '$50', impact: 'Cubre los costos de documentos y expedientes para un veterano que presenta un reclamo.' },
      { amount: '$150', impact: 'Financia un kit de mudanza para un veterano que sale de la falta de vivienda.' },
      { amount: '$500', impact: 'Patrocina un mes de grupos de apoyo de consejería dirigidos por pares.' },
    ],
    ready: '¿Listo para hacer la diferencia?',
    readyBody: 'Comuníquese con nuestro equipo para donar, inscribirse como voluntario, o explorar una alianza como empleador o propietario. Le conectaremos con la oportunidad que le convenga.',
    getInTouch: 'Comuníquese',
    emailUs: 'Escríbanos',
    nonprofitNote: (name: string, ein: string) =>
      `${name} es una organización sin fines de lucro 501(c)(3). Las donaciones son deducibles de impuestos en la medida permitida por la ley. EIN ${ein}.`,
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
        label={t.heroLabel}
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
                className="card fade-section"
                style={{ padding: 'clamp(22px, 5vw, 28px) clamp(18px, 5vw, 26px)', textAlign: 'center', textDecoration: 'none', display: 'block' }}
              >
                <div style={{ color: 'var(--accent-500)', marginBottom: 12, display: 'flex', justifyContent: 'center' }}>
                  <Icon name={w.icon} size={26} />
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10, color: 'var(--text-primary)' }}>{w.title}</h3>
                <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: '0 0 14px' }}>{w.text}</p>
                <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--accent-500)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  {t.learnMore} <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Donation impact */}
      <section aria-labelledby="give-heading" style={{ padding: 'clamp(16px, 3vw, 24px) var(--gutter) clamp(48px, 7vw, 64px)', background: 'var(--bg-secondary)' }}>
        <div className="section-inner" style={{ paddingTop: 'clamp(28px, 5vw, 40px)' }}>
          <div style={{ maxWidth: 620, marginBottom: 32 }}>
            <p className="section-label">{t.impactLabel}</p>
            <h2 id="give-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.3rem)', fontWeight: 800, margin: 0 }}>
              {t.impactHeading}
            </h2>
          </div>
          <div style={{ display: 'grid', gap: 18, gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))' }}>
            {t.donationTiers.map((tier) => (
              <div key={tier.amount} className="card fade-section" style={{ padding: 'clamp(20px, 5vw, 26px) clamp(18px, 5vw, 24px)' }}>
                <p style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(27px, 6vw, 34px)', fontWeight: 800, color: 'var(--accent-500)', margin: '0 0 10px' }}>{tier.amount}</p>
                <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>{tier.impact}</p>
              </div>
            ))}
          </div>

          <div
            className="field-navy on-navy"
            style={{ position: 'relative', marginTop: 28, borderRadius: 8, overflow: 'hidden' }}
          >
            <ParallaxPhoto {...responsiveImage('/images/cta-flag.webp')} scrimOpacity={0.82} />
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div className="flag-rule" aria-hidden="true" />
              <div style={{ padding: 'clamp(22px, 4vw, 40px)', textAlign: 'center' }}>
                <h3 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 800, marginBottom: 10, color: '#F4EFE3' }}>
                  {t.ready}
                </h3>
                <p style={{ fontSize: 16, color: '#C3CDDF', maxWidth: 520, margin: '0 auto 24px' }}>
                  {t.readyBody}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
                  <Link href={localizedHref(locale, '/contact/')} className="btn-primary">
                    {t.getInTouch} <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                  <a href={`mailto:${siteConfig.email}`} className="btn-secondary">
                    {t.emailUs}
                  </a>
                </div>
                <p style={{ fontSize: 14, color: 'var(--text-faint-on-navy)', marginTop: 18 }}>
                  {t.nonprofitNote(siteConfig.name, siteConfig.ein)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
