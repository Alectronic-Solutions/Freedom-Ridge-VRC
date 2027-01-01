import Link from 'next/link';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { upcomingEvents } from '@/lib/content';
import { eventDateParts } from '@/lib/format';
import { ArrowRight, MapPin, Clock, Phone } from 'lucide-react';
import LivingPhoto from '@/components/living/LivingPhoto';
import StillButton from '@/components/living/StillButton';
import { responsiveImage } from '@/lib/images';

const copy = {
  en: {
    events: { heading: 'Events and clinics', viewAll: 'View all events' },
    values: { heading: 'Our values' },
    cta: { heading: 'You served. Now let us serve you.', intro: 'Call or send a message today. Getting started is free and private, and there is no waitlist.', button: 'Get help now', note: 'Same-week intake. Walk-ins welcome.' },
  },
  es: {
    events: { heading: 'Eventos y clínicas', viewAll: 'Ver todos los eventos' },
    values: { heading: 'Nuestros valores' },
    cta: { heading: 'Usted sirvió. Ahora déjenos servirle a usted.', intro: 'Llame o envíe un mensaje hoy. Comenzar es gratis y privado, y no hay lista de espera.', button: 'Obtener ayuda ahora', note: 'Admisión en la misma semana. Se aceptan visitas sin cita.' },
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
            {t.viewAll} <ArrowRight size={18} aria-hidden="true" />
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
          <Link href={localizedHref(locale, '/contact/')} className="btn-primary">
            {t.button} <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a href={`tel:${siteConfig.phoneHref}`} className="btn-secondary">
            <Phone size={18} aria-hidden="true" /> {siteConfig.phone}
          </a>
        </div>
        <p className="cta-note">{t.note}</p>
      </div>
      <StillButton locale={locale} className="cta-still" />
    </section>
  );
}
