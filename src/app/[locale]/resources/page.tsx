import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import FAQ from '@/components/sections/FAQ';
import { CTASection } from '@/components/sections/Sections';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { jsonLd } from '@/lib/jsonLd';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Veteran Resource Directory',
    description:
      'Official veteran resources in one list: crisis lines, VA benefits, housing programs, employment and education, and mental health support.',
    heroTitle: 'Veteran resources',
    heroIntro: 'Official VA, California, and national programs. If you cannot find what you need, call us and we will look with you.',
    home: 'Home',
    resources: 'Resources',
    opensNewTab: '(opens in a new tab)',
    faqHeading: 'Common questions',
    needForm: 'Looking for a downloadable form instead of a link?',
    browseForms: 'Browse our forms library',
  },
  es: {
    title: 'Directorio de Recursos para Veteranos',
    description:
      'Recursos oficiales para veteranos en una sola lista: líneas de crisis, beneficios del VA, programas de vivienda, empleo y educación, y apoyo de salud mental.',
    heroTitle: 'Recursos para veteranos',
    heroIntro: 'Programas oficiales del VA, de California y nacionales. Si no encuentra lo que necesita, llámenos y lo buscamos con usted.',
    home: 'Inicio',
    resources: 'Recursos',
    opensNewTab: '(se abre en una pestaña nueva)',
    faqHeading: 'Preguntas comunes',
    needForm: '¿Busca un formulario descargable en lugar de un enlace?',
    browseForms: 'Explore nuestra biblioteca de formularios',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${locale}/resources/`, languages: { en: '/en/resources/', es: '/es/resources/', 'x-default': '/en/resources/' } },
  };
}

export default async function ResourcesPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: siteConfig.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <PageShell locale={locale} source="src/app/[locale]/resources/page.tsx">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd) }} />
      <PageHero
        locale={locale}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.resources, href: `/${locale}/resources/` }]}
        image="/images/resources-hero-medals.webp"
      />

      <section className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner" style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(36px, 5vw, 64px)' }}>
          {siteConfig.resources.map((group) => (
            <div key={group.category} className="split">
              <h2 className="split-heading">{group.category}</h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {group.items.map((item) => (
                  <li key={item.name}>
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="entry row">
                      <span className="row-name">
                        {item.name} <span className="sr-only">{t.opensNewTab}</span>
                      </span>
                      <span className="row-note">{item.desc}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p style={{ fontSize: 14, color: 'var(--text-faint)', margin: 0 }}>
            {t.needForm} <Link href={localizedHref(locale, '/forms/')} className="prose-link">{t.browseForms}</Link>.
          </p>
        </div>
      </section>

      <FAQ locale={locale} heading={t.faqHeading} />
      <CTASection locale={locale} />
    </PageShell>
  );
}
