import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import OnThisPage from '@/components/ui/OnThisPage';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { acrRows, acrStatusLabel, acrEvaluated, type AcrRow } from '@/lib/acr';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Accessibility Conformance Report',
    description: 'Accessibility Conformance Report (VPAT 2.5, WCAG edition) for the Freedom Ridge Veterans Resource Center website, covering WCAG 2.2 Level A and AA.',
    heroTitle: 'Accessibility Conformance Report',
    heroIntro: 'Based on the VPAT 2.5 WCAG edition. This report lists every WCAG 2.2 Level A and AA success criterion and how this website meets it.',
    home: 'Home',
    accessibility: 'Accessibility',
    report: 'Conformance report',
    infoHeading: 'Report details',
    product: 'Product',
    productValue: 'Freedom Ridge Veterans Resource Center website, English and Spanish',
    date: 'Report date',
    contact: 'Contact',
    standards: 'Standards covered',
    standardsValue: 'WCAG 2.2 Level A and AA. This also covers Section 508 (which uses WCAG 2.0 AA) and the ADA Title II rule (which uses WCAG 2.1 AA).',
    methods: 'Evaluation methods',
    methodsValue:
      'Automated testing with axe-core on every page, in both languages, both color themes, and at phone and desktop widths, run before every deploy. Code review against each success criterion. Review of the names, roles, and states a screen reader is given. PDF files checked against PDF/UA-1 with veraPDF. Not yet tested by people who use assistive technology every day.',
    demo: 'Note',
    demoValue: 'This is a demo website for a fictional organization. The report describes the website as built.',
    termsHeading: 'Terms used',
    terms: [
      ['Supports', 'The website meets the criterion without known defects.'],
      ['Partially Supports', 'Some content does not meet the criterion.'],
      ['Does Not Support', 'Most content does not meet the criterion.'],
      ['Not Applicable', 'The criterion does not apply to this website.'],
    ],
    levelA: 'Table 1: WCAG 2.2 Level A',
    levelAA: 'Table 2: WCAG 2.2 Level AA',
    colCriterion: 'Criterion',
    colLevel: 'Conformance level',
    colRemarks: 'Remarks and explanations',
    tableRegion: (caption: string) => `${caption}, scrollable table`,
    back: 'Back to the accessibility statement',
  },
  es: {
    title: 'Informe de Conformidad de Accesibilidad',
    description: 'Informe de conformidad de accesibilidad (VPAT 2.5, edición WCAG) del sitio web de Freedom Ridge Veterans Resource Center, que cubre WCAG 2.2 niveles A y AA.',
    heroTitle: 'Informe de conformidad de accesibilidad',
    heroIntro: 'Basado en el VPAT 2.5, edición WCAG. Este informe enumera cada criterio de conformidad de WCAG 2.2 de nivel A y AA y cómo lo cumple este sitio web.',
    home: 'Inicio',
    accessibility: 'Accesibilidad',
    report: 'Informe de conformidad',
    infoHeading: 'Detalles del informe',
    product: 'Producto',
    productValue: 'Sitio web de Freedom Ridge Veterans Resource Center, en inglés y en español',
    date: 'Fecha del informe',
    contact: 'Contacto',
    standards: 'Normas que cubre',
    standardsValue: 'WCAG 2.2 niveles A y AA. Esto también cubre la Sección 508 (que usa WCAG 2.0 AA) y la regla del Título II de la ADA (que usa WCAG 2.1 AA).',
    methods: 'Métodos de evaluación',
    methodsValue:
      'Pruebas automáticas con axe-core en cada página, en ambos idiomas, ambos temas de color y en anchos de teléfono y de computadora, antes de cada publicación. Revisión del código contra cada criterio. Revisión de los nombres, funciones y estados que recibe un lector de pantalla. Archivos PDF comprobados según PDF/UA-1 con veraPDF. Aún no lo han probado personas que usan tecnología de asistencia a diario.',
    demo: 'Nota',
    demoValue: 'Este es un sitio web de demostración para una organización ficticia. El informe describe el sitio web tal como está construido.',
    termsHeading: 'Términos que se usan',
    terms: [
      ['Compatible', 'El sitio web cumple el criterio sin defectos conocidos.'],
      ['Parcialmente compatible', 'Parte del contenido no cumple el criterio.'],
      ['No compatible', 'La mayor parte del contenido no cumple el criterio.'],
      ['No aplica', 'El criterio no aplica a este sitio web.'],
    ],
    levelA: 'Tabla 1: WCAG 2.2 nivel A',
    levelAA: 'Tabla 2: WCAG 2.2 nivel AA',
    colCriterion: 'Criterio',
    colLevel: 'Nivel de conformidad',
    colRemarks: 'Observaciones y explicaciones',
    tableRegion: (caption: string) => `${caption}, tabla desplazable`,
    back: 'Volver a la declaración de accesibilidad',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: {
      canonical: `/${locale}/accessibility/conformance-report/`,
      languages: {
        en: '/en/accessibility/conformance-report/',
        es: '/es/accessibility/conformance-report/',
        'x-default': '/en/accessibility/conformance-report/',
      },
    },
  };
}

function AcrTable({ id, caption, rows, locale }: { id: string; caption: string; rows: AcrRow[]; locale: Locale }) {
  const t = copy[locale];
  return (
    <>
      <h2 id={id}>{caption}</h2>
      {/* A wide table scrolls inside its own region rather than making the
          page scroll sideways (WCAG 1.4.10). The region is focusable and
          named so keyboard users can scroll it too. */}
      <div className="table-scroll" role="region" aria-label={t.tableRegion(caption)} tabIndex={0}>
        <table className="acr-table">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <th scope="col">{t.colCriterion}</th>
              <th scope="col">{t.colLevel}</th>
              <th scope="col">{t.colRemarks}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <th scope="row">
                  {r.id} {r.name[locale]}
                </th>
                <td>
                  <span className={`acr-status acr-status-${r.status}`}>{acrStatusLabel[r.status][locale]}</span>
                </td>
                <td>{r.remarks[locale]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default async function ConformanceReportPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  const siteConfig = getSiteConfig(locale);

  return (
    <PageShell locale={locale} source="src/app/[locale]/accessibility/conformance-report/page.tsx" usesConfig={false}>
      <PageHero
        locale={locale}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[
          { label: t.home, href: `/${locale}/` },
          { label: t.accessibility, href: `/${locale}/accessibility/` },
          { label: t.report, href: `/${locale}/accessibility/conformance-report/` },
        ]}
      />
      <section className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner prose-body">
          <OnThisPage
            locale={locale}
            items={[
              { id: 'details', label: t.infoHeading },
              { id: 'terms', label: t.termsHeading },
              { id: 'level-a', label: t.levelA },
              { id: 'level-aa', label: t.levelAA },
            ]}
          />

          <h2 id="details">{t.infoHeading}</h2>
          <dl className="acr-details">
            <dt>{t.product}</dt>
            <dd>{t.productValue}</dd>
            <dt>{t.date}</dt>
            <dd>{acrEvaluated[locale]}</dd>
            <dt>{t.standards}</dt>
            <dd>{t.standardsValue}</dd>
            <dt>{t.methods}</dt>
            <dd>{t.methodsValue}</dd>
            <dt>{t.contact}</dt>
            <dd>
              <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>, <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a>
            </dd>
            <dt>{t.demo}</dt>
            <dd>{t.demoValue}</dd>
          </dl>

          <h2 id="terms">{t.termsHeading}</h2>
          <dl className="acr-details">
            {t.terms.map(([term, def]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{def}</dd>
              </div>
            ))}
          </dl>

          <AcrTable id="level-a" caption={t.levelA} rows={acrRows.filter((r) => r.level === 'A')} locale={locale} />
          <AcrTable id="level-aa" caption={t.levelAA} rows={acrRows.filter((r) => r.level === 'AA')} locale={locale} />

          <p style={{ marginTop: 32 }}>
            <Link href={localizedHref(locale, '/accessibility/')}>{t.back}</Link>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
