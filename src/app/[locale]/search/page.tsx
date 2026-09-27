import type { Metadata } from 'next';
import { Suspense } from 'react';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import SiteSearch from '@/components/sections/SiteSearch';
import type { Locale } from '@/lib/i18n';
import { BASE_PATH } from '@/lib/asset';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Search',
    description: 'Search every page of the Freedom Ridge Veterans Resource Center website.',
    heroLabel: 'Search',
    heroTitle: 'Search this site',
    home: 'Home',
    label: 'Search this site',
    button: 'Search',
  },
  es: {
    title: 'Buscar',
    description: 'Busque en todas las páginas del sitio web de Freedom Ridge Veterans Resource Center.',
    heroLabel: 'Buscar',
    heroTitle: 'Buscar en este sitio',
    home: 'Inicio',
    label: 'Buscar en este sitio',
    button: 'Buscar',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    // A results page is not content; keep it out of search engines.
    robots: { index: false, follow: true },
    alternates: { canonical: `/${locale}/search/`, languages: { en: '/en/search/', es: '/es/search/', 'x-default': '/en/search/' } },
  };
}

export default async function SearchPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return (
    <PageShell locale={locale} source="src/app/[locale]/search/page.tsx" usesConfig={false}>
      <PageHero
        locale={locale}
        label={t.heroLabel}
        title={t.heroTitle}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.title, href: `/${locale}/search/` }]}
      />
      <section className="section-tight" style={{ background: 'var(--bg-primary)' }} data-pagefind-ignore>
        <div className="section-inner-narrow">
          {/* useSearchParams needs a Suspense boundary under static export.
              The fallback is a plain GET form, so the exported HTML always has
              a working search box even before (or without) JavaScript. */}
          <Suspense
            fallback={
              <form action={`${BASE_PATH}/${locale}/search/`} role="search" className="site-search-form">
                <label htmlFor="site-search-input" className="field-label">{t.label}</label>
                <div className="site-search-row">
                  <input id="site-search-input" name="q" type="search" className="field" />
                  <button type="submit" className="btn-primary">{t.button}</button>
                </div>
              </form>
            }
          >
            <SiteSearch locale={locale} />
          </Suspense>
        </div>
      </section>
    </PageShell>
  );
}
