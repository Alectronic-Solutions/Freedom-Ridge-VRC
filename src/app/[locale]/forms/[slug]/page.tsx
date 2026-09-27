import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { FileDown } from 'lucide-react';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import PostalAddress from '@/components/ui/PostalAddress';
import Alert from '@/components/ui/Alert';
import PrintButton from '@/components/ui/PrintButton';
import { getSiteConfig, localizedHref, locales, type Locale } from '@/lib/i18n';
import { siteConfig as siteConfigEn } from '@/lib/siteConfig';
import { asset } from '@/lib/asset';
import { documentInfo } from '@/lib/documentInfo';
import formDefinitions from '@/lib/formDefinitions.json';

type Params = { locale: string; slug: string };

type FieldDef = {
  label?: string;
  type?: string;
  autocomplete?: string;
  options?: string[];
  multiple?: boolean;
};
type FormDef = { title: string; subtitle: string; footNote: string; sections: { title: string; rows: FieldDef[][] }[] };
const defs = formDefinitions as Record<string, Record<Locale, FormDef>>;

const copy = {
  en: {
    home: 'Home',
    forms: 'Forms',
    label: 'Web form',
    howHeading: 'How to use this form',
    how: (address: ReactNode) => (
      <>
        Fill it in on screen and print it, or print it blank and fill it in by hand. Bring it to our office or mail it to {address}. This page does not send anything. It is a demo site, and your answers stay on your device.
      </>
    ),
    print: 'Print this form',
    pdf: 'Download the PDF',
    newTab: 'opens in a new tab',
    pages: (n: number) => (n === 1 ? '1 page' : `${n} pages`),
    sign: 'Sign and date the printed form before you hand it in.',
    help: 'Need help filling this out? Call',
    allForms: 'Back to all forms',
    metaDescription: (title: string) => `${title}: an accessible web version you can fill in on screen and print.`,
  },
  es: {
    home: 'Inicio',
    forms: 'Formularios',
    label: 'Formulario web',
    howHeading: 'Cómo usar este formulario',
    how: (address: ReactNode) => (
      <>
        Llénelo en pantalla e imprímalo, o imprímalo en blanco y llénelo a mano. Tráigalo a nuestra oficina o envíelo por correo a {address}. Esta página no envía nada. Es un sitio de demostración y sus respuestas se quedan en su dispositivo.
      </>
    ),
    print: 'Imprimir este formulario',
    pdf: 'Descargar el PDF (en inglés)',
    newTab: 'se abre en una pestaña nueva',
    pages: (n: number) => (n === 1 ? '1 página' : `${n} páginas`),
    sign: 'Firme y ponga la fecha en el formulario impreso antes de entregarlo.',
    help: '¿Necesita ayuda para llenarlo? Llame al',
    allForms: 'Volver a todos los formularios',
    metaDescription: (title: string) => `${title}: una versión web accesible que puede llenar en pantalla e imprimir.`,
  },
} as const;

export function generateStaticParams(): Params[] {
  return locales.flatMap((locale) => siteConfigEn.forms.map((f) => ({ locale, slug: f.slug })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  const def = defs[slug]?.[locale];
  if (!def) return {};
  return {
    title: def.title,
    description: copy[locale].metaDescription(def.title),
    alternates: {
      canonical: `/${locale}/forms/${slug}/`,
      languages: { en: `/en/forms/${slug}/`, es: `/es/forms/${slug}/`, 'x-default': `/en/forms/${slug}/` },
    },
  };
}

function Field({ field, id }: { field: FieldDef; id: string }) {
  const type = field.type ?? 'text';
  if (type === 'line') return null;
  if (type === 'statement') return <p className="web-form-statement">{field.label}</p>;
  if (type === 'textarea') {
    return (
      <div className="web-form-field web-form-wide">
        <label className="field-label" htmlFor={id}>{field.label}</label>
        <textarea className="field" id={id} name={id} rows={4} />
      </div>
    );
  }
  if (type === 'choice') {
    return (
      <fieldset className="field-group web-form-wide">
        <legend className="field-label">{field.label}</legend>
        {field.options?.map((opt, i) => (
          <div key={opt} className="field-choice">
            <input type={field.multiple ? 'checkbox' : 'radio'} id={`${id}-${i}`} name={id} value={opt} />
            <label htmlFor={`${id}-${i}`}>{opt}</label>
          </div>
        ))}
      </fieldset>
    );
  }
  return (
    <div className="web-form-field">
      <label className="field-label" htmlFor={id}>{field.label}</label>
      <input className="field" id={id} name={id} type={type} autoComplete={field.autocomplete ?? 'off'} />
    </div>
  );
}

/**
 * The accessible HTML version of each downloadable form. The PDFs are drawn
 * by hand and carry no tag structure, so a screen reader cannot read them
 * well; this page is the Section 508 alternative, and the only Spanish
 * version. Fields come from the same JSON the PDF generator reads.
 */
export default async function FormPage({ params }: { params: Promise<Params> }) {
  const { locale: l, slug } = await params;
  const locale = l as Locale;
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];
  const form = siteConfig.forms.find((f) => f.slug === slug);
  const def = defs[slug]?.[locale];
  if (!form || !def) notFound();
  const info = documentInfo(form.fileUrl);

  return (
    <PageShell locale={locale} source="src/app/[locale]/forms/[slug]/page.tsx">
      <PageHero
        locale={locale}
        label={t.label}
        title={def.title}
        intro={def.subtitle}
        breadcrumb={[
          { label: t.home, href: `/${locale}/` },
          { label: t.forms, href: `/${locale}/forms/` },
          { label: def.title, href: `/${locale}/forms/${slug}/` },
        ]}
      />
      <section className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner-narrow">
          <Alert variant="info" heading={t.howHeading}>
            <p>{t.how(<PostalAddress address={siteConfig.address} inline />)}</p>
          </Alert>

          <div className="web-form-actions">
            <PrintButton label={t.print} />
            <a href={asset(form.fileUrl)} target="_blank" rel="noopener noreferrer" className="prose-link forms-card-link">
              <FileDown size={18} aria-hidden="true" />
              <span>
                {t.pdf} ({form.fileType}, {info.size}, {t.pages(info.pages)})<span className="sr-only">, {t.newTab}</span>
              </span>
            </a>
          </div>

          {/* No submit button and no action: this form is for filling in and
              printing. Nothing leaves the visitor's device. */}
          <form className="web-form" aria-label={def.title}>
            {def.sections.map((section, si) => (
              <fieldset key={section.title} className="web-form-section">
                <legend>
                  <h2 className="web-form-section-title">
                    {si + 1}. {section.title}
                  </h2>
                </legend>
                <div className="web-form-grid">
                  {section.rows.flatMap((row, ri) =>
                    row.map((field, fi) => <Field key={`${ri}-${fi}`} field={field} id={`${slug}-${si}-${ri}-${fi}`} />),
                  )}
                </div>
              </fieldset>
            ))}
            <p className="web-form-sign">{t.sign}</p>
          </form>

          <p className="web-form-foot">{def.footNote}</p>
          <p className="web-form-foot">
            {t.help} <a href={`tel:${siteConfig.phoneHref}`} className="prose-link">{siteConfig.phone}</a>.
          </p>
          <p>
            <Link href={localizedHref(locale, '/forms/')} className="prose-link">{t.allForms}</Link>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
