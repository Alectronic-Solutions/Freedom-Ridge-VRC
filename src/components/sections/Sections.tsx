import Link from 'next/link';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { upcomingEvents } from '@/lib/content';
import { eventDateParts } from '@/lib/format';
import { MapPin, Clock, Phone } from 'lucide-react';
import LivingPhoto from '@/components/living/LivingPhoto';
import StillButton from '@/components/living/StillButton';
import { responsiveImage } from '@/lib/images';

const copy = {
  en: {
    events: { heading: 'Events and clinics', viewAll: 'View all events' },
    values: { heading: 'How we work' },
    cta: { heading: 'Start with one phone call', intro: 'Tell us what is going on and we will tell you what we can do about it. It is free, and it stays private.', button: 'Send a message', note: 'Walk in Monday to Friday, or call first. Saturdays are by appointment.' },
  },
  es: {
    events: { heading: 'Eventos y clínicas', viewAll: 'Ver todos los eventos' },
    values: { heading: 'Cómo trabajamos' },
    cta: { heading: 'Todo empieza con una llamada', intro: 'Cuéntenos qué está pasando y le diremos qué podemos hacer. Es gratis, y queda en privado.', button: 'Enviar un mensaje', note: 'Venga sin cita de lunes a viernes, o llame antes. Los sábados son con cita.' },
  },
} as const;

/* ── Events preview (homepage) ──────────────────────────── */
export function EventsPreview({ locale, limit = 3 }: { locale: Locale; limit?: number }) {
  const t = copy[locale].events;
  // Resolved against the build date, so this can never show a job fair that
  // already happened. See src/lib/schedule.ts.
  const events = upcomingEvents(locale, limit);
  return (
    <section aria-labelledby="events-heading" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="section-inner">
        <div className="band-head band-head-row">
          <h2 id="events-heading" className="band-heading">{t.heading}</h2>
          <Link href={localizedHref(locale, '/events/')} className="more-link">
            {t.viewAll}
          </Link>
        </div>
        <ul className="events-preview">
          {events.map((e) => {
            const { month, day } = eventDateParts(e.date, locale);
            return (
              <li key={`${e.id}-${e.date}`} className="entry">
                <div aria-hidden="true" className="event-date">
                  <span className="event-date-day">{day}</span> <span className="event-date-month">{month}</span>
                </div>
                <h3>{e.title}</h3>
                <p>{e.category}</p>
                <p>
                  <Clock size={16} aria-hidden="true" /> {e.time}
                </p>
                <p>
                  <MapPin size={16} aria-hidden="true" /> {e.location}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ── Values ─────────────────────────────────────────────── */
export function ValuesGrid({ locale }: { locale: Locale }) {
  const t = copy[locale].values;
  return (
    <section aria-labelledby="values-heading" className="section" style={{ background: 'var(--bg-primary)' }}>
      <div className="section-inner">
        <h2 id="values-heading" className="band-heading">{t.heading}</h2>
        <ul className="values-list" role="list">
          {getSiteConfig(locale).values.map((v) => (
            <li key={v.title} className="entry">
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── Closing call: the flag, waving ─────────────────────── */
export function CTASection({ locale }: { locale: Locale }) {
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale].cta;
  const flag = responsiveImage('/images/cta-flag.webp');
  return (
    <section aria-labelledby="cta-heading" className="cta on-navy">
      <div className="cta-pic">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={flag.src} srcSet={flag.srcSet} sizes="100vw" width={flag.width} height={flag.height} alt="" loading="lazy" decoding="async" />
        <LivingPhoto scene="flag" />
      </div>
      <div className="section-inner cta-words">
        <h2 id="cta-heading">{t.heading}</h2>
        <p>{t.intro}</p>
        <div className="btn-row">
          <a href={`tel:${siteConfig.phoneHref}`} className="btn-primary">
            <Phone size={18} aria-hidden="true" /> {siteConfig.phone}
          </a>
          <Link href={localizedHref(locale, '/contact/')} className="btn-secondary">
            {t.button}
          </Link>
        </div>
        <p className="cta-note">{t.note}</p>
      </div>
      <StillButton locale={locale} className="cta-still" />
    </section>
  );
}
