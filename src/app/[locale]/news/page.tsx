import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import NewsletterSignup from '@/components/sections/NewsletterSignup';
import { CTASection } from '@/components/sections/Sections';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { jsonLd } from '@/lib/jsonLd';
import { resolvedNews } from '@/lib/content';
import { formatLongDate } from '@/lib/format';
import { responsiveImage } from '@/lib/images';
import { ArrowRight, Clock } from 'lucide-react';
import ParallaxPhoto from '@/components/sections/ParallaxPhoto';

type Params = { locale: string };

const copy = {
  en: {
    title: 'News and Stories',
    description:
      'Veteran stories, program updates, and practical guidance from the team at Freedom Ridge Veterans Resource Center in Sacramento.',
    heroLabel: 'News',
    heroTitle: 'What is happening, and what it means for you',
    heroIntro: 'Stories from veterans we have stood beside, updates from our programs, and plain-language guidance from the people who do this work every day.',
    home: 'Home',
    news: 'News',
    readMore: 'Read the full story',
    minRead: (n: number) => `${n} min read`,
    latest: 'Latest',
    more: 'More from Freedom Ridge',
  },
  es: {
    title: 'Noticias e Historias',
    description:
      'Historias de veteranos, actualizaciones de programas y orientación práctica del equipo de Freedom Ridge Veterans Resource Center en Sacramento.',
    heroLabel: 'Noticias',
    heroTitle: 'Qué está pasando, y qué significa para usted',
    heroIntro: 'Historias de veteranos a quienes hemos acompañado, novedades de nuestros programas y orientación en lenguaje claro de quienes hacen este trabajo todos los días.',
    home: 'Inicio',
    news: 'Noticias',
    readMore: 'Leer la historia completa',
    minRead: (n: number) => `${n} min de lectura`,
    latest: 'Lo más reciente',
    more: 'Más de Freedom Ridge',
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
        label={t.heroLabel}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.news, href: `/${locale}/news/` }]}
        image="/images/events-flags-bg.webp"
        imagePosition="center 40%"
      />

      <section aria-labelledby="lead-heading" className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner">
          <p className="section-label">{t.latest}</p>
          <article className="card news-lead">
            <div className="news-lead-media">
              <ParallaxPhoto {...responsiveImage(lead.image)} scrimOpacity={0} factor={0.12} priority />
            </div>
            <div className="news-lead-body">
              <p className="news-meta">
                <span className="news-cat">{lead.category}</span>
                <time dateTime={lead.date}>{formatLongDate(lead.date, locale)}</time>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Clock size={13} aria-hidden="true" /> {t.minRead(lead.readMinutes)}
                </span>
              </p>
              <h2 id="lead-heading" style={{ fontSize: 'clamp(1.5rem, 3.4vw, 2.1rem)', fontWeight: 800, margin: '0 0 12px', lineHeight: 1.15 }}>
                {lead.title}
              </h2>
              <p style={{ fontSize: 16, color: 'var(--text-muted)', marginBottom: 18 }}>{lead.excerpt}</p>
              <Link href={localizedHref(locale, `/news/${lead.slug}/`)} className="btn-primary">
                {t.readMore} <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section aria-labelledby="more-heading" className="section-tight" style={{ background: 'var(--bg-secondary)' }}>
        <div className="section-inner">
          <h2 id="more-heading" style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.7rem)', fontWeight: 800, marginBottom: 22 }}>
            {t.more}
          </h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 20, gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))' }}>
            {rest.map((n) => (
              <li key={n.slug}>
                <Link
                  href={localizedHref(locale, `/news/${n.slug}/`)}
                  className="card fade-section"
                  style={{ display: 'block', height: '100%', padding: 'clamp(18px, 4vw, 24px)', textDecoration: 'none' }}
                >
                  <p className="news-meta">
                    <span className="news-cat">{n.category}</span>
                    <time dateTime={n.date}>{formatLongDate(n.date, locale)}</time>
                  </p>
                  <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 10px', color: 'var(--text-primary)', lineHeight: 1.25 }}>
                    {n.title}
                  </h3>
                  <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: '0 0 12px' }}>{n.excerpt}</p>
                  <span style={{ fontSize: 14, color: 'var(--text-faint)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Clock size={13} aria-hidden="true" /> {t.minRead(n.readMinutes)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <NewsletterSignup locale={locale} />
        </div>
      </section>

      <CTASection locale={locale} />
    </PageShell>
  );
}
