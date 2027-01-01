import Link from 'next/link';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';

const copy = {
  en: {
    headingCompact: 'The four ways we help',
    heading: 'What we help with',
    intro: 'Start with whatever is most urgent. Your navigator can add the rest later.',
    links: {
      'benefits-claims': 'How claims help works',
      housing: 'How housing help works',
      employment: 'How job help works',
      'mental-health': 'How counseling works',
    } as Record<string, string>,
  },
  es: {
    headingCompact: 'Las cuatro formas en que ayudamos',
    heading: 'En qué ayudamos',
    intro: 'Comience por lo más urgente. Su navegador puede sumar lo demás después.',
    links: {
      'benefits-claims': 'Cómo ayudamos con reclamos',
      housing: 'Cómo ayudamos con vivienda',
      employment: 'Cómo ayudamos con empleo',
      'mental-health': 'Cómo funciona la consejería',
    } as Record<string, string>,
  },
} as const;

/**
 * The four services as large ruled rows: the name on the left, what it covers on
 * the right. The rules draw themselves in with the scroll, in CSS alone.
 *
 * `compact` is for /services, where PageHero already supplies the title
 * and intro. The h2 still renders (screen-reader only) so `aria-labelledby`
 * resolves and heading order stays h1 -> h2 -> h3 on both pages.
 */
export default function ServicesList({ locale, compact = false, photos }: {
  locale: Locale;
  compact?: boolean;
  /** /services shows a photograph beside each service. Keyed by slug. */
  photos?: Record<string, { src: string; srcSet?: string; width?: number; height?: number }>;
}) {
  const services = getSiteConfig(locale).services;
  const t = copy[locale];

  return (
    <section className="section" style={{ background: 'var(--bg-primary)' }} aria-labelledby="services-heading">
      <div className="section-inner">
        {compact ? (
          <h2 id="services-heading" className="sr-only">{t.headingCompact}</h2>
        ) : (
          <div className="band-head">
            <h2 id="services-heading" className="band-heading">{t.heading}</h2>
            <p>{t.intro}</p>
          </div>
        )}
        <ul className="svc-list" role="list">
          {services.map((s) => (
            <li key={s.slug} id={`svc-${s.slug}`} className={photos ? 'entry svc-row svc-row-photo' : 'entry svc-row'}>
              <h3>{s.title}</h3>
              <div>
                <p>{s.description}</p>
                <ul className="svc-offers" role="list">
                  {s.offerings.slice(0, 3).map((o) => (
                    <li key={o}>
                      <span className="chevron-bullet" aria-hidden="true" />
                      {o}
                    </li>
                  ))}
                </ul>
                <Link href={localizedHref(locale, `/services/${s.slug}/`)} className="more-link">
                  {t.links[s.slug]}
                </Link>
              </div>
              {photos?.[s.slug] && (
                <div className="svc-photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img {...photos[s.slug]} sizes="(min-width: 760px) 75vw, 170vw" alt="" loading="lazy" decoding="async" />
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
