import { Fragment } from 'react';
import Link from 'next/link';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { upcomingEvents } from '@/lib/content';
import { eventDateParts } from '@/lib/format';
import { ArrowRight, Star, CalendarDays, MapPin, Clock, Phone } from 'lucide-react';
import { TestimonialCarousel } from './TestimonialCarousel';
import ParallaxPhoto from './ParallaxPhoto';
import ValuesTimeline from './ValuesTimeline';
import { responsiveImage } from '@/lib/images';

const copy = {
  en: {
    process: { label: 'The process', heading: 'Getting help is simple', intro: 'No red tape to get started. Here is what to expect from your first contact.' },
    testimonials: { label: 'Veteran voices', heading: 'Neighbors we have stood beside' },
    events: { label: 'What is coming up', heading: 'Events and clinics', viewAll: 'View all events' },
    values: { label: 'What guides us', heading: 'Our values' },
    cta: { heading: 'You served. Now let us serve you.', intro: 'Reach out today. Intake is free, confidential, and there is no waitlist just to get started.', button: 'Get help now', note: 'Same-week intake · Walk-ins welcome' },
  },
  es: {
    process: { label: 'El proceso', heading: 'Recibir ayuda es sencillo', intro: 'Sin trámites para comenzar. Esto es lo que puede esperar desde su primer contacto.' },
    testimonials: { label: 'Voces de veteranos', heading: 'Vecinos a quienes hemos acompañado' },
    events: { label: 'Próximamente', heading: 'Eventos y clínicas', viewAll: 'Ver todos los eventos' },
    values: { label: 'Lo que nos guía', heading: 'Nuestros valores' },
    cta: { heading: 'Usted sirvió. Ahora déjenos servirle a usted.', intro: 'Comuníquese hoy. La admisión es gratuita, confidencial, y no hay lista de espera solo para comenzar.', button: 'Obtener ayuda ahora', note: 'Admisión en la misma semana · Se aceptan visitas sin cita' },
  },
} as const;

/* ── How we help / process ──────────────────────────────── */
export function HowWeHelp({ locale }: { locale: Locale }) {
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale].process;
  return (
    <section aria-labelledby="process-heading" className="process-section-wrap section">
      <ParallaxPhoto
        {...responsiveImage('/images/process-fistbump.webp')}
        position="45% 90%"
        scrim="var(--bg-secondary)"
        scrimOpacity={0.88}
        factor={0.25}
      />
      <div className="process-section-content section-inner">
        <div style={{ marginBottom: 40, maxWidth: 620 }}>
          <p className="section-label">{t.label}</p>
          <h2 id="process-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.5rem)', fontWeight: 800, marginBottom: 12 }}>
            {t.heading}
          </h2>
          <p style={{ fontSize: 17, color: 'var(--text-muted)', margin: 0 }}>
            {t.intro}
          </p>
        </div>
        <ol style={{ listStyle: 'none', padding: 0, margin: 0 }} className="process-row">
          {siteConfig.process.map((p, i) => (
            <Fragment key={p.step}>
              <li className="card fade-section process-step" style={{ padding: 'clamp(20px, 5vw, 26px) clamp(18px, 5vw, 24px)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span className="process-badge" aria-hidden="true">{p.step}</span>
                <h3 style={{ fontSize: 18, fontWeight: 700, margin: '0 0 8px' }}>{p.title}</h3>
                <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>{p.description}</p>
              </li>
              {i < siteConfig.process.length - 1 && (
                <span className="process-connector" aria-hidden="true">
                  <ArrowRight size={20} />
                </span>
              )}
            </Fragment>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── Testimonials ───────────────────────────────────────── */
export function Testimonials({ locale }: { locale: Locale }) {
  const t = copy[locale].testimonials;
  return (
    <section aria-labelledby="voices-heading" className="section" style={{ background: 'var(--bg-primary)' }}>
      <div className="section-inner">
        <div style={{ marginBottom: 40, maxWidth: 620 }}>
          <p className="section-label">{t.label}</p>
          <h2 id="voices-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: 0 }}>
            {t.heading}
          </h2>
        </div>
        <TestimonialCarousel locale={locale} />
      </div>
    </section>
  );
}

/* ── Events preview (homepage) ──────────────────────────── */
export function EventsPreview({ locale, limit = 3 }: { locale: Locale; limit?: number }) {
  const t = copy[locale].events;
  // Resolved against the build date, so this can never show a job fair that
  // already happened. See src/lib/schedule.ts.
  const events = upcomingEvents(locale, limit);
  return (
    <section aria-labelledby="events-heading" className="field-navy on-navy section" style={{ position: 'relative', overflow: 'hidden' }}>
      <ParallaxPhoto
        {...responsiveImage('/images/events-flags-bg.webp')}
        scrimOpacity={0.82}
        factor={0.25}
      />
      <div className="section-inner" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'end', marginBottom: 32 }}>
          <div style={{ maxWidth: 560 }}>
            <p className="section-label on-photo">{t.label}</p>
            <h2 id="events-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: 0, color: '#F4EFE3' }}>
              {t.heading}
            </h2>
          </div>
          <Link href={localizedHref(locale, '/events/')} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#F4EFE3', fontWeight: 600, textDecoration: 'none' }}>
            {t.viewAll} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))' }}>
          {events.map((e) => {
            const { month, day } = eventDateParts(e.date, locale);
            return (
              <li key={`${e.id}-${e.date}`} className="card fade-section" style={{ padding: 'clamp(16px, 4vw, 22px)', display: 'flex', gap: 'clamp(12px, 3vw, 16px)' }}>
                <div
                  aria-hidden="true"
                  style={{ flexShrink: 0, width: 56, textAlign: 'center', border: '1px solid var(--border-mid)', borderRadius: 10, padding: '8px 4px', height: 'fit-content' }}
                >
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-500)', letterSpacing: '0.08em' }}>{month}</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 800, color: 'var(--text-primary)' }}>{day}</div>
                </div>
                <div style={{ minWidth: 0 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-500)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{e.category}</span>
                  <h3 style={{ fontSize: 17, fontWeight: 700, margin: '4px 0 8px' }}>{e.title}</h3>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0, display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                    <Clock size={13} aria-hidden="true" style={{ flexShrink: 0, marginTop: 5 }} /> {e.time}
                  </p>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: '4px 0 0', display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                    <MapPin size={13} aria-hidden="true" style={{ flexShrink: 0, marginTop: 5 }} /> {e.location}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ── Values timeline ────────────────────────────────────── */
export function ValuesGrid({ locale }: { locale: Locale }) {
  const t = copy[locale].values;
  return (
    <section aria-labelledby="values-heading" className="section" style={{ background: 'var(--bg-primary)' }}>
      <div className="section-inner-narrow">
        <div style={{ marginBottom: 8, maxWidth: 620 }}>
          <p className="section-label">{t.label}</p>
          <h2 id="values-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: 0 }}>
            {t.heading}
          </h2>
        </div>
        <ValuesTimeline locale={locale} />
      </div>
    </section>
  );
}

/* ── Closing CTA (navy call-to-service banner) ──────────── */
export function CTASection({ locale }: { locale: Locale }) {
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale].cta;
  return (
    <section aria-labelledby="cta-heading" style={{ padding: 'clamp(16px, 3vw, 24px) var(--gutter) clamp(56px, 8vw, 80px)', background: 'var(--bg-secondary)' }}>
      <div className="field-navy on-navy" style={{ position: 'relative', maxWidth: 1000, margin: '0 auto', borderRadius: 8, overflow: 'hidden' }}>
        <ParallaxPhoto {...responsiveImage('/images/cta-flag.webp')} scrimOpacity={0.82} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="flag-rule" aria-hidden="true" />
          <div style={{ padding: 'clamp(22px, 5vw, 60px)', textAlign: 'center' }}>
            <span className="stars-row" style={{ color: '#EA6A5C', marginBottom: 16 }} aria-hidden="true">
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
              <Star size={16} fill="currentColor" />
            </span>
            <h2 id="cta-heading" style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.7rem)', fontWeight: 700, margin: '10px 0 14px', color: '#F4EFE3' }}>
              {t.heading}
            </h2>
            <p style={{ fontSize: 18, color: '#C3CDDF', maxWidth: 560, margin: '0 auto 28px', lineHeight: 1.65 }}>
              {t.intro}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
              <Link href={localizedHref(locale, '/contact/')} className="btn-primary">
                {t.button} <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a href={`tel:${siteConfig.phoneHref}`} className="btn-secondary">
                <Phone size={18} aria-hidden="true" /> {siteConfig.phone}
              </a>
            </div>
            {/* flex-start, not center: once this wraps to two lines on a phone
                a centred icon floats beside the gap between them. */}
            <p style={{ fontSize: 13, color: 'var(--text-faint-on-navy)', marginTop: 20, display: 'inline-flex', alignItems: 'flex-start', gap: 6, textAlign: 'left' }}>
              <CalendarDays size={14} aria-hidden="true" style={{ flexShrink: 0, marginTop: 4 }} /> {t.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
