import type { Metadata } from 'next';
import Link from 'next/link';
import { FileDown, FileText } from 'lucide-react';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { CTASection } from '@/components/sections/Sections';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { asset } from '@/lib/asset';
import { documentInfo } from '@/lib/documentInfo';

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
    download: 'Download PDF',
    webVersion: 'Fill out or print the web version',
    newTab: 'opens in a new tab',
    pages: (n: number) => (n === 1 ? '1 page' : `${n} pages`),
    accessibleNote:
      'Every form has a web version that works with screen readers and can be filled in on screen and printed. If you need a form in another format, such as large print, call us and we will send it.',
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
    download: 'Descargar PDF (en inglés)',
    webVersion: 'Llenar o imprimir la versión web en español',
    newTab: 'se abre en una pestaña nueva',
    pages: (n: number) => (n === 1 ? '1 página' : `${n} páginas`),
    accessibleNote:
      'Cada formulario tiene una versión web que funciona con lectores de pantalla y que puede llenar en pantalla e imprimir. Si necesita un formulario en otro formato, como letra grande, llámenos y se lo enviamos.',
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
    <PageShell locale={locale} source="src/app/[locale]/forms/page.tsx">
      <PageHero
        locale={locale}
        label={t.heroLabel}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.forms, href: `/${locale}/forms/` }]}
        image="/images/forms-hero-documents.jpg"
        imagePosition="center 40%"
      />

      <section className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner">
          <p style={{ fontSize: 16, color: 'var(--text-secondary)', margin: '0 0 12px', maxWidth: 760 }}>{t.accessibleNote}</p>
          <p style={{ fontSize: 16, color: 'var(--text-muted)', margin: '0 0 28px' }}>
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
            {siteConfig.forms.map((form) => {
              const info = documentInfo(form.fileUrl);
              const meta = `${form.fileType}, ${info.size}, ${t.pages(info.pages)}`;
              return (
                <li key={form.slug} className="forms-card-item">
                  <div className="card forms-card">
                    <h2 className="forms-card-title">{form.name}</h2>
                    <p className="forms-card-desc">{form.description}</p>
                    <ul className="forms-card-links">
                      <li>
                        <Link href={localizedHref(locale, `/forms/${form.slug}/`)} className="prose-link forms-card-link">
                          <FileText size={18} aria-hidden="true" />
                          {t.webVersion}
                        </Link>
                      </li>
                      <li>
                        {/* The file type and size are part of the link text, so
                            nobody downloads a file without knowing what it is. */}
                        <a href={asset(form.fileUrl)} target="_blank" rel="noopener noreferrer" className="prose-link forms-card-link">
                          <FileDown size={18} aria-hidden="true" />
                          <span>
                            {t.download} <span className="forms-card-meta">({meta})</span>
                            <span className="sr-only">, {t.newTab}</span>
                          </span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <CTASection locale={locale} />
    </PageShell>
  );
}
