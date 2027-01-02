import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { asset } from '@/lib/asset';
import { documentInfo } from '@/lib/documentInfo';
import { resolvedNotices, type ResolvedNotice } from '@/lib/content';
import { formatLongDate } from '@/lib/format';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Public Notices and Meeting Agendas',
    description: 'Public notices, board meeting agendas, and meeting minutes for Freedom Ridge Veterans Resource Center.',
    heroTitle: 'Public notices and meeting agendas',
    heroIntro: 'Board meeting agendas, minutes, and required public notices, published as they become available. Looking for a downloadable form instead? Visit our forms library.',
    home: 'Home',
    notices: 'Notices',
    needForm: 'Need a form instead of a notice?',
    browseForms: 'Browse our forms library',
    categoryLabels: { notice: 'Public notices', agenda: 'Meeting agendas and minutes' },
    opensNewTab: '(opens in a new tab)',
    pages: (n: number) => (n === 1 ? '1 page' : `${n} pages`),
  },
  es: {
    title: 'Avisos Públicos y Agendas de Reuniones',
    description: 'Avisos públicos, agendas de reuniones de la junta directiva y minutas para Freedom Ridge Veterans Resource Center.',
    heroTitle: 'Avisos públicos y agendas de reuniones',
    heroIntro: 'Agendas de reuniones de la junta directiva, minutas y avisos públicos requeridos, publicados conforme están disponibles. ¿Busca un formulario descargable? Visite nuestra biblioteca de formularios.',
    home: 'Inicio',
    notices: 'Avisos',
    needForm: '¿Necesita un formulario en lugar de un aviso?',
    browseForms: 'Explore nuestra biblioteca de formularios',
    categoryLabels: { notice: 'Avisos públicos', agenda: 'Agendas y minutas de reuniones' },
    opensNewTab: '(se abre en una pestaña nueva)',
    pages: (n: number) => (n === 1 ? '1 página' : `${n} páginas`),
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${locale}/notices/`, languages: { en: '/en/notices/', es: '/es/notices/', 'x-default': '/en/notices/' } },
  };
}

export default async function NoticesPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];

  // Dates and {q}/{y}/{month} title placeholders are resolved against the
  // build date, so the upcoming board agenda always names a real future
  // meeting and the minutes always name the last one held.
  const notices = resolvedNotices(locale);

  const groups: { category: 'notice' | 'agenda'; items: ResolvedNotice[] }[] = (
    ['agenda', 'notice'] as const
  ).map((category) => ({
    category,
    items: notices.filter((n) => n.category === category),
  }));

  return (
    <PageShell locale={locale} source="src/app/[locale]/notices/page.tsx">
      <PageHero
        locale={locale}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.notices, href: `/${locale}/notices/` }]}
        image="/images/notices-hero-watch.jpg"
        imagePosition="center 30%"
      />

      <section className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner" style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(36px, 5vw, 64px)' }}>
          <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>
            {t.needForm} <Link href={localizedHref(locale, '/forms/')} className="prose-link">{t.browseForms}</Link>.
          </p>

          {groups.map((group) =>
            group.items.length > 0 ? (
              <div key={group.category} className="split">
                <h2 className="split-heading">{t.categoryLabels[group.category]}</h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {group.items.map((item) => {
                    const info = documentInfo(item.fileUrl);
                    return (
                    <li key={item.title}>
                      <a href={asset(item.fileUrl)} target="_blank" rel="noopener noreferrer" className="entry row">
                        <span className="row-side">
                          <span>{formatLongDate(item.date, locale)}</span>
                          <span>{`PDF, ${info.size}, ${t.pages(info.pages)}`}</span>
                        </span>
                        <span>
                          <span className="row-name">
                            {item.title} <span className="sr-only">{t.opensNewTab}</span>
                          </span>
                          <span className="row-note">{item.summary}</span>
                        </span>
                      </a>
                    </li>
                    );
                  })}
                </ul>
              </div>
            ) : null
          )}
        </div>
      </section>
    </PageShell>
  );
}
