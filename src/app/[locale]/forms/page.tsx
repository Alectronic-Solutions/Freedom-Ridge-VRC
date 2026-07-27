import type { Metadata } from 'next';
import Link from 'next/link';
import { FileDown } from 'lucide-react';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { CTASection } from '@/components/sections/Sections';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { asset } from '@/lib/asset';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Forms Library',
    description: 'Downloadable intake, authorization, and partnership forms for Freedom Ridge Veterans Resource Center.',
    heroLabel: 'Forms',
    heroTitle: 'Forms library',
    heroIntro: 'Download and bring these forms to your visit, or mail them to our office. Looking for a public notice or meeting agenda instead? Visit our notices page.',
    home: 'Home',
    forms: 'Forms',
    needNotice: 'Need a notice or agenda instead?',
    browseNotices: 'Browse public notices and meeting agendas',
  },
  es: {
    title: 'Biblioteca de Formularios',
    description: 'Formularios descargables de admisión, autorización y alianzas para Freedom Ridge Veterans Resource Center.',
    heroLabel: 'Formularios',
    heroTitle: 'Biblioteca de formularios',
    heroIntro: 'Descargue y traiga estos formularios a su visita, o envíelos por correo a nuestra oficina. ¿Busca un aviso público o una agenda de reunión? Visite nuestra página de avisos.',
    home: 'Inicio',
    forms: 'Formularios',
    needNotice: '¿Necesita un aviso o agenda en su lugar?',
    browseNotices: 'Explore los avisos públicos y agendas de reuniones',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${locale}/forms/`, languages: { en: '/en/forms/', es: '/es/forms/', 'x-default': '/en/forms/' } },
  };
}

export default async function FormsPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];

  return (
    <PageShell>
      <PageHero
        label={t.heroLabel}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.forms, href: `/${locale}/forms/` }]}
        image="/images/forms-hero-documents.jpg"
        imagePosition="center 40%"
      />

      <section className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner">
          <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: '0 0 28px' }}>
            {t.needNotice} <Link href={localizedHref(locale, '/notices/')} className="prose-link">{t.browseNotices}</Link>.
          </p>
          <ul
            className="forms-pyramid"
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'grid',
              gap: 20,
            }}
          >
            {siteConfig.forms.map((form) => (
              <li key={form.name} className="forms-card-item">
                <a
                  href={asset(form.fileUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${form.name}, ${form.fileType} (opens in a new tab)`}
                  className="card"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    padding: 'clamp(20px, 4vw, 24px)',
                    textDecoration: 'none',
                    height: '100%',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 40,
                      height: 40,
                      borderRadius: 8,
                      background: 'var(--bg-secondary)',
                      flexShrink: 0,
                    }}
                  >
                    <FileDown size={19} style={{ color: 'var(--accent-500)' }} />
                  </span>
                  <span style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
                    <span style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
                      <span
                        style={{
                          fontSize: 17,
                          lineHeight: 1.3,
                          fontWeight: 700,
                          color: 'var(--text-primary)',
                          fontFamily: 'var(--font-heading)',
                        }}
                      >
                        {form.name}
                      </span>
                      <span
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          letterSpacing: '0.06em',
                          color: 'var(--accent-500)',
                          border: '1px solid var(--border-mid)',
                          borderRadius: 4,
                          padding: '2px 6px',
                          flexShrink: 0,
                          marginTop: 2,
                        }}
                      >
                        {form.fileType}
                      </span>
                    </span>
                    <span style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--text-muted)' }}>{form.description}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection locale={locale} />
    </PageShell>
  );
}
