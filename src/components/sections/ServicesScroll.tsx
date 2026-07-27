'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { useServicesScroll } from '@/lib/useServicesScroll';

/** 1 -> "01" for the rail. */
const pad = (i: number) => String(i + 1).padStart(2, '0');

const copy = {
  en: {
    label: 'How we help',
    headingCompact: 'The four ways we help',
    heading: 'Four ways forward, one team',
    intro: 'Whatever you are facing, start anywhere. We connect the pieces so you never have to navigate the system alone.',
    railLabel: 'Service sections',
    learnMore: 'Learn more',
    learnMoreSr: (title: string) => ` about ${title}`,
  },
  es: {
    label: 'Cómo ayudamos',
    headingCompact: 'Las cuatro formas en que ayudamos',
    heading: 'Cuatro caminos hacia adelante, un solo equipo',
    intro: 'Sea cual sea su situación, comience por donde quiera. Conectamos cada pieza para que nunca tenga que navegar el sistema solo.',
    railLabel: 'Secciones de servicios',
    learnMore: 'Más información',
    learnMoreSr: (title: string) => ` sobre ${title}`,
  },
} as const;

/**
 * Services as a sticky brief plus a scroll-activated stack. The heading and the
 * 01-04 rail pin on the left while the cards scroll past on the right, each one
 * taking over as the active card and lifting its offerings into view.
 *
 * `compact` is for /services, where PageHero already supplies the label, title,
 * and intro. The h2 still renders (screen-reader only) so `aria-labelledby`
 * resolves and heading order stays h1 -> h2 -> h3 on both pages.
 */
export default function ServicesScroll({ locale, compact = false }: { locale: Locale; compact?: boolean }) {
  const services = getSiteConfig(locale).services;
  const t = copy[locale];
  const { sectionRef, cardsRef, active, enhanced } = useServicesScroll(services.length);

  // Compact sits under PageHero, which already draws its own border-bottom, so
  // only the closing edge is ours to draw. Two hairlines a pixel apart look like
  // a mistake.
  const edge = compact ? 'section-edge-bottom' : 'section-edge';

  return (
    <section
      ref={sectionRef}
      className={`svc-section ${edge}`}
      aria-labelledby="services-heading"
      data-enhanced={enhanced ? 'true' : 'false'}
    >
      <div className="svc-cols" data-compact={compact ? 'true' : 'false'}>
        <div className="svc-sticky">
          {!compact && <p className="section-label">{t.label}</p>}
          <h2
            id="services-heading"
            className={compact ? 'sr-only' : undefined}
            style={compact ? undefined : { fontSize: 'clamp(1.7rem, 3.5vw, 2.5rem)', fontWeight: 800, marginBottom: 12 }}
          >
            {compact ? t.headingCompact : t.heading}
          </h2>
          {!compact && (
            <p style={{ fontSize: 17, color: 'var(--text-muted)', margin: 0 }}>
              {t.intro}
            </p>
          )}

          <nav aria-label={t.railLabel}>
            <ol className="svc-rail" role="list">
              {services.map((s, i) => (
                <li key={s.slug} className="svc-rail-item" data-active={i === active ? 'true' : 'false'}>
                  <a
                    className="svc-rail-link"
                    href={`#svc-${s.slug}`}
                    aria-current={i === active ? 'true' : undefined}
                  >
                    <span className="svc-rail-num" aria-hidden="true">
                      {pad(i)}
                    </span>
                    <span className="svc-rail-label">{s.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <ol className="svc-stack" role="list">
          {services.map((s, i) => (
            <li
              key={s.slug}
              id={`svc-${s.slug}`}
              tabIndex={-1}
              className="svc-card"
              data-active={i === active ? 'true' : 'false'}
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
            >
              <h3 style={{ fontSize: 'clamp(18px, 4.5vw, 21px)', fontWeight: 700, marginBottom: 10 }}>{s.title}</h3>
              <p style={{ fontSize: 'clamp(14.5px, 3.6vw, 15.5px)', color: 'var(--text-muted)', marginBottom: 18 }}>{s.description}</p>

              {/* Always rendered. Only opacity and transform animate, so these
                  stay in the accessibility tree and in the exported HTML. */}
              <ul className="svc-offers" role="list">
                {s.offerings.slice(0, 3).map((o) => (
                  <li key={o} className="svc-offer">
                    <span className="chevron-bullet" aria-hidden="true" />
                    {o}
                  </li>
                ))}
              </ul>

              <Link
                href={localizedHref(locale, `/services/${s.slug}/`)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  color: 'var(--link)',
                  fontWeight: 600,
                  fontSize: 15,
                  textDecoration: 'none',
                }}
              >
                {t.learnMore}<span className="sr-only">{t.learnMoreSr(s.title)}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
