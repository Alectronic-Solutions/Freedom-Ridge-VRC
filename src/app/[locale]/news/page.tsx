import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import NewsletterSignup from '@/components/sections/NewsletterSignup';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { jsonLd } from '@/lib/jsonLd';
import { resolvedNews } from '@/lib/content';
import { formatLongDate } from '@/lib/format';
import { responsiveImage } from '@/lib/images';
import ParallaxPhoto from '@/components/sections/ParallaxPhoto';

type Params = { locale: string };

const copy = {
  en: {
    title: 'News and Stories',
    description:
      'Veteran stories, program updates, and practical guidance from the team at Freedom Ridge Veterans Resource Center in Sacramento.',
    heroTitle: 'News from Freedom Ridge',
    heroIntro: 'Program updates, plain answers about VA claims, and stories from people we have worked with.',
    home: 'Home',
    news: 'News',
    readMore: 'Read the story',
    minRead: (n: number) => `${n} min read`,
    latest: 'Latest',
    more: 'Earlier stories',
  },
  es: {
    title: 'Noticias e Historias',
    description:
      'Historias de veteranos, actualizaciones de programas y orientación práctica del equipo de Freedom Ridge Veterans Resource Center en Sacramento.',
    heroTitle: 'Noticias de Freedom Ridge',
    heroIntro: 'Novedades de los programas, respuestas claras sobre reclamos del VA e historias de personas con quienes hemos trabajado.',
    home: 'Inicio',
    news: 'Noticias',
    readMore: 'Leer la historia',
    minRead: (n: number) => `${n} min de lectura`,
    latest: 'Lo más reciente',
    more: 'Historias anteriores',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${locale}/news/`, languages: { en: '/en/news/', es: '/es/news/', 'x-default': '/en/news/' } },
  };
}

export default async function NewsPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];

  // Dates come from relative schedule rules, so the lead story is always
  // recent no matter how long ago the site was last edited.
  const stories = resolvedNews(locale);
  const [lead, ...rest] = stories;

  const listJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${siteConfig.shortName} ${t.news}`,
    url: `${siteConfig.url}/${locale}/news/`,
    inLanguage: locale,
    publisher: { '@type': 'NGO', name: siteConfig.name, url: siteConfig.url },
    blogPost: stories.map((n) => ({
      '@type': 'BlogPosting',
      headline: n.title,
      description: n.excerpt,
      datePublished: n.date,
      author: { '@type': 'Person', name: n.author },
      url: `${siteConfig.url}/${locale}/news/${n.slug}/`,
    })),
  };

  return (
    <PageShell locale={locale} source="src/app/[locale]/news/page.tsx">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(listJsonLd) }} />
      <PageHero
        locale={locale}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.news, href: `/${locale}/news/` }]}
        image="/images/events-flags-bg.webp"
        imagePosition="center 40%"
      />

      <section aria-labelledby="lead-heading" className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner">
          <article className="entry news-lead">
            <div className="news-lead-media">
              <ParallaxPhoto {...responsiveImage(lead.image)} position="74% center" scrimOpacity={0} factor={0.12} priority />
            </div>
            <div className="news-lead-body">
              <p className="news-meta">
                <span className="news-cat">{lead.category}</span>
                <time dateTime={lead.date}>{formatLongDate(lead.date, locale)}</time>
                <span>{t.minRead(lead.readMinutes)}</span>
              </p>
              <h2 id="lead-heading" style={{ fontSize: 'clamp(1.5rem, 3.4vw, 2.1rem)', fontWeight: 800, margin: '0 0 12px', lineHeight: 1.15 }}>
                {lead.title}
              </h2>
              <p style={{ fontSize: 16, color: 'var(--text-muted)', marginBottom: 18 }}>{lead.excerpt}</p>
              <Link href={localizedHref(locale, `/news/${lead.slug}/`)} className="btn-primary">
                {t.readMore}
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section aria-labelledby="more-heading" className="section-tight" style={{ background: 'var(--bg-secondary)' }}>
        <div className="section-inner split">
          <h2 id="more-heading" className="split-heading">{t.more}</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {rest.map((n) => (
              <li key={n.slug}>
                <Link href={localizedHref(locale, `/news/${n.slug}/`)} className="entry row">
                  <p className="row-side">
                    <span className="news-cat">{n.category}</span>
                    <time dateTime={n.date}>{formatLongDate(n.date, locale)}</time>
                    <span>{t.minRead(n.readMinutes)}</span>
                  </p>
                  <div>
                    <h3>{n.title}</h3>
                    <p>{n.excerpt}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner">
          <NewsletterSignup locale={locale} />
        </div>
      </section>
    </PageShell>
  );
}
