import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import type { PartnerKind } from '@/lib/siteConfig';
import { FileText } from 'lucide-react';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Partner With Us',
    description:
      'Employers, landlords, congregations, and service providers: join the Freedom Ridge partner network and open doors for Sacramento-area veterans.',
    heroTitle: 'Hire, house, or refer a veteran',
    heroIntro: 'We do not build housing or create jobs. Our partners do, and we send them veterans who are ready.',
    home: 'Home',
    getInvolved: 'Get Involved',
    partners: 'Partners',
    typesHeading: 'What we ask, and what you get',
    whatWeAsk: 'What we ask',
    networkHeading: 'Current partners',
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
    heroTitle: 'Contrate, aloje o refiera a un veterano',
    heroIntro: 'No construimos viviendas ni creamos empleos. Nuestros aliados sí, y les enviamos veteranos que están listos.',
    home: 'Inicio',
    getInvolved: 'Participa',
    partners: 'Aliados',
    typesHeading: 'Lo que pedimos, y lo que usted recibe',
    whatWeAsk: 'Lo que pedimos',
    networkHeading: 'Aliados actuales',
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
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[
          { label: t.home, href: `/${locale}/` },
          { label: t.getInvolved, href: `/${locale}/get-involved/` },
          { label: t.partners, href: `/${locale}/partners/` },
        ]}
        image="/images/trail-lanterns.webp"
        imagePosition="72% center"
      />

      {/* Partner types */}
      <section aria-labelledby="types-heading" className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner">
          <div style={{ maxWidth: 620, marginBottom: 28 }}>
            <h2 id="types-heading" style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)', fontWeight: 800, margin: 0 }}>
              {t.typesHeading}
            </h2>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, }} className="two-up">
            {siteConfig.partnerTypes.map((p) => (
              <li key={p.title} className="entry">
                <h3 style={{ fontSize: 'clamp(1.3rem, 2vw, 1.55rem)', fontWeight: 700, marginBottom: 8 }}>{p.title}</h3>
                <p style={{ fontSize: 16, color: 'var(--text-muted)', marginBottom: 16 }}>{p.text}</p>
                <p style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 8px' }}>
                  {t.whatWeAsk}
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>
                  {p.asks.map((a) => (
                    <li key={a} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', fontSize: 16, color: 'var(--text-secondary)' }}>
                      <span aria-hidden="true" className="chevron-bullet" />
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
            <h2 id="network-heading" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, margin: 0 }}>
              {t.networkHeading}
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(28px, 4vw, 44px)' }}>
            {kinds.map((kind) => (
              <div key={kind} className="split">
                <h3 style={{ fontSize: 'clamp(1.2rem, 2vw, 1.45rem)', fontWeight: 700, margin: 0 }}>{t.groups[kind]}</h3>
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
        <div className="section-inner split">
          <h2 id="start-heading" className="split-heading">{t.startHeading}</h2>
          <div>
            <p style={{ fontSize: 17, color: 'var(--text-secondary)', margin: '0 0 22px', maxWidth: '36em' }}>{t.startBody}</p>
            <div className="btn-row">
              {interestForm && (
                <Link href={localizedHref(locale, `/forms/${interestForm.slug}/`)} className="btn-primary">
                  <FileText size={17} aria-hidden="true" /> {t.form}
                </Link>
              )}
              <Link href={localizedHref(locale, '/contact/')} className="btn-secondary">
                {t.talk}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
