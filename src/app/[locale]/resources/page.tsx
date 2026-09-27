import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import FAQ from '@/components/sections/FAQ';
import { CTASection } from '@/components/sections/Sections';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { jsonLd } from '@/lib/jsonLd';
import { ExternalLink } from 'lucide-react';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Veteran Resource Directory',
    description:
      'A curated directory of trusted veteran resources: crisis lines, VA benefits, housing programs, employment and education, and mental health support.',
    heroLabel: 'Resources',
    heroTitle: 'Trusted resources, all in one place',
    heroIntro: 'We vet these links so you do not have to. If you cannot find what you need, call us and we will point you to the right door.',
    home: 'Home',
    resources: 'Resources',
    opensNewTab: '(opens in a new tab)',
    faqHeading: 'Common questions',
    faqLabel: 'Good to know',
    needForm: 'Looking for a downloadable form instead of a link?',
    browseForms: 'Browse our forms library',
  },
  es: {
    title: 'Directorio de Recursos para Veteranos',
    description:
      'Un directorio verificado de recursos confiables para veteranos: líneas de crisis, beneficios del VA, programas de vivienda, empleo y educación, y apoyo de salud mental.',
    heroLabel: 'Recursos',
    heroTitle: 'Recursos confiables, todos en un solo lugar',
    heroIntro: 'Verificamos estos enlaces para que usted no tenga que hacerlo. Si no encuentra lo que necesita, llámenos y le indicaremos la puerta correcta.',
    home: 'Inicio',
    resources: 'Recursos',
    opensNewTab: '(se abre en una pestaña nueva)',
    faqHeading: 'Preguntas comunes',
    faqLabel: 'Bueno saberlo',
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
        label={t.heroLabel}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.resources, href: `/${locale}/resources/` }]}
        image="/images/resources-hero-medals.webp"
      />

      <section className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner" style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(32px, 5vw, 44px)' }}>
          {siteConfig.resources.map((group) => (
            <div key={group.category}>
              <h2 style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.7rem)', fontWeight: 800, marginBottom: 18, paddingBottom: 10, borderBottom: '1px solid var(--border-subtle)' }}>
                {group.category}
              </h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))' }}>
                {group.items.map((item) => (
                  <li key={item.name}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card"
                      style={{ display: 'block', padding: 'clamp(17px, 4vw, 20px) clamp(18px, 4.5vw, 22px)', textDecoration: 'none', height: '100%' }}
                    >
                      <span style={{ display: 'flex', alignItems: 'baseline', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                        <span style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'var(--font-heading)' }}>{item.name}</span>
                        <ExternalLink size={15} aria-hidden="true" style={{ color: 'var(--accent-500)', flexShrink: 0 }} />
                        <span className="sr-only">{t.opensNewTab}</span>
                      </span>
                      <span style={{ fontSize: 14, color: 'var(--text-muted)' }}>{item.desc}</span>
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

      <FAQ locale={locale} heading={t.faqHeading} label={t.faqLabel} />
      <CTASection locale={locale} />
    </PageShell>
  );
}
