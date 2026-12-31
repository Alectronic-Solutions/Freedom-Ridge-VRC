import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { CTASection } from '@/components/sections/Sections';
import { getSiteConfig, localizedHref, locales, type Locale } from '@/lib/i18n';
import { siteConfig as siteConfigEn } from '@/lib/siteConfig';
import { jsonLd } from '@/lib/jsonLd';
import { newsBySlug, resolvedNews } from '@/lib/content';
import { formatLongDate } from '@/lib/format';
import { ArrowLeft, ArrowRight, Clock, User } from 'lucide-react';

type Params = { locale: string; slug: string };
type StaticParams = { locale: Locale; slug: string };

const copy = {
  en: {
    label: 'Story',
    home: 'Home',
    news: 'News',
    minRead: (n: number) => `${n} min read`,
    back: 'All news and stories',
    keepReading: 'Keep reading',
    disclaimer:
      'Freedom Ridge VRC is a fictional demonstration organization. This story, its author, and everyone in it are invented.',
  },
  es: {
    label: 'Historia',
    home: 'Inicio',
    news: 'Noticias',
    minRead: (n: number) => `${n} min de lectura`,
    back: 'Todas las noticias e historias',
    keepReading: 'Siga leyendo',
    disclaimer:
      'Freedom Ridge VRC es una organización ficticia de demostración. Esta historia, su autor y todas las personas mencionadas son inventados.',
  },
} as const;

export function generateStaticParams(): StaticParams[] {
  return locales.flatMap((locale) => siteConfigEn.news.map((n) => ({ locale, slug: n.slug })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale: localeParam, slug } = await params;
  const locale = localeParam as Locale;
  const story = newsBySlug(locale, slug);
  if (!story) return {};
  return {
    title: story.title,
    description: story.excerpt,
    alternates: {
      canonical: `/${locale}/news/${slug}/`,
      languages: { en: `/en/news/${slug}/`, es: `/es/news/${slug}/`, 'x-default': `/en/news/${slug}/` },
    },
    openGraph: { type: 'article', publishedTime: story.date, authors: [story.author] },
  };
}

export default async function NewsArticlePage({ params }: { params: Promise<Params> }) {
  const { locale: localeParam, slug } = await params;
  const locale = localeParam as Locale;
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];

  const story = newsBySlug(locale, slug);
  if (!story) notFound();

  const others = resolvedNews(locale).filter((n) => n.slug !== slug).slice(0, 3);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: story.title,
    description: story.excerpt,
    datePublished: story.date,
    dateModified: story.date,
    inLanguage: locale,
    articleSection: story.category,
    author: { '@type': 'Person', name: story.author },
    publisher: {
      '@type': 'NGO',
      name: siteConfig.name,
      url: siteConfig.url,
      logo: { '@type': 'ImageObject', url: `${siteConfig.url}/icon.svg` },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteConfig.url}/${locale}/news/${slug}/`,
    },
  };

  return (
    <PageShell locale={locale} source="src/app/[locale]/news/[slug]/page.tsx">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(articleJsonLd) }} />
      <PageHero
        locale={locale}
        title={story.title}
        breadcrumb={[
          { label: t.home, href: `/${locale}/` },
          { label: t.news, href: `/${locale}/news/` },
          { label: story.title, href: `/${locale}/news/${slug}/` },
        ]}
        image={story.image}
        imagePosition={story.image.startsWith('/images/trail-') ? '72% center' : 'center 40%'}
      />

      <article className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <p className="news-meta" style={{ marginBottom: 24 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <User size={13} aria-hidden="true" /> {story.author}
            </span>
            <time dateTime={story.date}>{formatLongDate(story.date, locale)}</time>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Clock size={13} aria-hidden="true" /> {t.minRead(story.readMinutes)}
            </span>
          </p>

          {/* The lede carries the visual weight the excerpt has on the index. */}
          <p style={{ fontSize: 'clamp(17px, 3vw, 19px)', color: 'var(--text-secondary)', lineHeight: 1.65, fontWeight: 500, marginBottom: 24, paddingLeft: 16, borderLeft: '3px solid var(--flag-red)' }}>
            {story.excerpt}
          </p>

          {story.body.map((para) => (
            <p key={para.slice(0, 48)} style={{ fontSize: 17, color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: 18 }}>
              {para}
            </p>
          ))}

          <p style={{ fontSize: 14, color: 'var(--text-faint)', marginTop: 28, paddingTop: 18, borderTop: '1px solid var(--border-subtle)' }}>
            {t.disclaimer}
          </p>

          <p style={{ marginTop: 24 }}>
            <Link href={localizedHref(locale, '/news/')} className="prose-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <ArrowLeft size={15} aria-hidden="true" /> {t.back}
            </Link>
          </p>
        </div>
      </article>

      <section aria-labelledby="keep-reading" className="section-tight" style={{ background: 'var(--bg-secondary)' }}>
        <div className="section-inner">
          <h2 id="keep-reading" style={{ fontSize: 20, fontWeight: 700, marginBottom: 20 }}>{t.keepReading}</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))' }}>
            {others.map((n) => (
              <li key={n.slug}>
                <Link
                  href={localizedHref(locale, `/news/${n.slug}/`)}
                  className="card"
                  style={{ display: 'block', height: '100%', padding: 'clamp(16px, 4vw, 20px)', textDecoration: 'none' }}
                >
                  <p className="news-meta">
                    <span className="news-cat">{n.category}</span>
                    <time dateTime={n.date}>{formatLongDate(n.date, locale)}</time>
                  </p>
                  <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 8px', color: 'var(--text-primary)', lineHeight: 1.3 }}>
                    {n.title}
                  </h3>
                  <span style={{ fontSize: 14, color: 'var(--accent-500)', display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 600 }}>
                    {copy[locale].minRead(n.readMinutes)} <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection locale={locale} />
    </PageShell>
  );
}
