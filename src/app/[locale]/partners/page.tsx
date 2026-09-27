import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { CTASection } from '@/components/sections/Sections';
import { Icon } from '@/components/ui/iconMap';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import type { PartnerKind } from '@/lib/siteConfig';
import { ArrowRight, FileText, Check } from 'lucide-react';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Partner With Us',
    description:
      'Employers, landlords, congregations, and service providers: join the Freedom Ridge partner network and open doors for Sacramento-area veterans.',
    heroLabel: 'Partners',
    heroTitle: 'The programs only work because other people say yes',
    heroIntro: 'We do not build housing or create jobs. We connect veterans to the people who do. That network is the actual product, and it is built one commitment at a time.',
    home: 'Home',
    getInvolved: 'Get Involved',
    partners: 'Partners',
    typesLabel: 'Ways to partner',
    typesHeading: 'What we ask, and what you get',
    whatWeAsk: 'What we ask',
    networkLabel: 'Our network',
    networkHeading: 'Organizations standing with us',
    groups: { employer: 'Employers', housing: 'Housing partners', community: 'Community and service partners' } as Record<PartnerKind, string>,
    fictionNote: 'These partner organizations are fictional, part of this demonstration site.',
    startHeading: 'Start a partnership',
    startBody: 'Send the interest form or talk to our Director of Community Partnerships. There is no fee, and no minimum commitment beyond the one you choose.',
    form: 'Get the partnership form',
    talk: 'Talk to our team',
  },
  es: {
    title: 'Sea Nuestro Aliado',
    description:
      'Empleadores, propietarios, congregaciones y proveedores de servicios: únase a la red de aliados de Freedom Ridge y abra puertas para los veteranos del área de Sacramento.',
    heroLabel: 'Aliados',
    heroTitle: 'Los programas funcionan porque otras personas dicen que sí',
    heroIntro: 'No construimos viviendas ni creamos empleos. Conectamos a los veteranos con quienes sí lo hacen. Esa red es el verdadero producto, y se construye un compromiso a la vez.',
    home: 'Inicio',
    getInvolved: 'Participa',
    partners: 'Aliados',
    typesLabel: 'Formas de aliarse',
    typesHeading: 'Lo que pedimos, y lo que usted recibe',
    whatWeAsk: 'Lo que pedimos',
    networkLabel: 'Nuestra red',
    networkHeading: 'Organizaciones que nos acompañan',
    groups: { employer: 'Empleadores', housing: 'Aliados de vivienda', community: 'Aliados comunitarios y de servicios' } as Record<PartnerKind, string>,
    fictionNote: 'Estas organizaciones aliadas son ficticias, parte de este sitio de demostración.',
    startHeading: 'Inicie una alianza',
    startBody: 'Envíe el formulario de interés o hable con nuestra Directora de Alianzas Comunitarias. No hay cuota ni compromiso mínimo más allá del que usted elija.',
    form: 'Obtener el formulario de alianza',
    talk: 'Hable con nuestro equipo',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${locale}/partners/`, languages: { en: '/en/partners/', es: '/es/partners/', 'x-default': '/en/partners/' } },
  };
}

export default async function PartnersPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];
  const interestForm = siteConfig.forms.find((f) => f.fileUrl.includes('partnership-interest'));
  const kinds: PartnerKind[] = ['employer', 'housing', 'community'];

  return (
    <PageShell locale={locale} source="src/app/[locale]/partners/page.tsx">
      <PageHero
        locale={locale}
        label={t.heroLabel}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[
          { label: t.home, href: `/${locale}/` },
          { label: t.getInvolved, href: `/${locale}/get-involved/` },
          { label: t.partners, href: `/${locale}/partners/` },
        ]}
        image="/images/employment-hero-training.webp"
        imagePosition="center 35%"
      />

      {/* Partner types */}
      <section aria-labelledby="types-heading" className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner">
          <div style={{ maxWidth: 620, marginBottom: 28 }}>
            <p className="section-label">{t.typesLabel}</p>
            <h2 id="types-heading" style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)', fontWeight: 800, margin: 0 }}>
              {t.typesHeading}
            </h2>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 20, gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))' }}>
            {siteConfig.partnerTypes.map((p) => (
              <li key={p.title} className="card fade-section" style={{ padding: 'clamp(20px, 4vw, 26px)' }}>
                <div style={{ color: 'var(--accent-500)', marginBottom: 12 }}>
                  <Icon name={p.icon} size={24} />
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{p.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 16 }}>{p.text}</p>
                <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--accent-500)', textTransform: 'uppercase', letterSpacing: '0.06em', margin: '0 0 8px' }}>
                  {t.whatWeAsk}
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>
                  {p.asks.map((a) => (
                    <li key={a} style={{ display: 'flex', gap: 9, alignItems: 'flex-start', fontSize: 14, color: 'var(--text-secondary)' }}>
                      <span
                        aria-hidden="true"
                        style={{ flexShrink: 0, width: 20, height: 20, borderRadius: 999, background: 'rgba(178,34,52,0.15)', color: 'var(--accent-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 1 }}
                      >
                        <Check size={13} />
                      </span>
                      {a}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Network roster */}
      <section aria-labelledby="network-heading" className="section-tight" style={{ background: 'var(--bg-secondary)' }}>
        <div className="section-inner">
          <div style={{ maxWidth: 620, marginBottom: 28 }}>
            <p className="section-label">{t.networkLabel}</p>
            <h2 id="network-heading" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, margin: 0 }}>
              {t.networkHeading}
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {kinds.map((kind) => (
              <div key={kind}>
                <h3 style={{ fontSize: 15, fontWeight: 700, color: 'var(--accent-500)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
                  {t.groups[kind]}
                </h3>
                <ul className="partner-roster">
                  {siteConfig.partners.filter((p) => p.type === kind).map((p) => (
                    <li key={p.name}>{p.name}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p style={{ fontSize: 14, color: 'var(--text-faint)', marginTop: 24, marginBottom: 0 }}>{t.fictionNote}</p>
        </div>
      </section>

      {/* Start */}
      <section aria-labelledby="start-heading" className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <div className="card" style={{ padding: 'clamp(22px, 5vw, 32px)' }}>
            <h2 id="start-heading" style={{ fontSize: 'clamp(1.3rem, 2.6vw, 1.7rem)', fontWeight: 800, margin: '0 0 12px' }}>
              {t.startHeading}
            </h2>
            <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 20 }}>{t.startBody}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {interestForm && (
                <Link href={localizedHref(locale, `/forms/${interestForm.slug}/`)} className="btn-primary">
                  <FileText size={17} aria-hidden="true" /> {t.form}
                </Link>
              )}
              <Link href={localizedHref(locale, '/contact/')} className="btn-secondary">
                {t.talk} <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTASection locale={locale} />
    </PageShell>
  );
}
