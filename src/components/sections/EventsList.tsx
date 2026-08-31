'use client';

import { useMemo, useState } from 'react';
import { Clock, MapPin, Ticket, DoorOpen } from 'lucide-react';
import type { Locale } from '@/lib/i18n';
import type { ResolvedEvent } from '@/lib/content';
import { formatEventDate, eventDateParts } from '@/lib/format';

const copy = {
  en: {
    filterLabel: 'Filter events by category',
    all: 'All events',
    dateTimeSr: 'Date and time: ',
    locationSr: 'Location: ',
    walkIn: 'Walk-ins welcome',
    rsvp: 'Please RSVP',
    countSr: (n: number) => `${n} event${n === 1 ? '' : 's'} shown`,
    empty: 'No events in this category right now. Check back soon, or contact us and we will tell you what is coming.',
  },
  es: {
    filterLabel: 'Filtrar eventos por categoría',
    all: 'Todos los eventos',
    dateTimeSr: 'Fecha y hora: ',
    locationSr: 'Ubicación: ',
    walkIn: 'Se aceptan visitas sin cita',
    rsvp: 'Favor de confirmar asistencia',
    countSr: (n: number) => `${n} evento${n === 1 ? '' : 's'} en la lista`,
    empty: 'No hay eventos en esta categoría por ahora. Vuelva pronto, o contáctenos y le diremos qué viene.',
  },
} as const;

/**
 * Upcoming events with a category filter.
 *
 * Dates are resolved on the server (see src/lib/content.ts) and arrive as
 * props. This component only filters: recomputing schedules in the browser
 * would let a visitor whose clock differs from the build machine's render
 * something the prerendered HTML never contained.
 */
export default function EventsList({ events, locale }: { events: ResolvedEvent[]; locale: Locale }) {
  const t = copy[locale];
  const [active, setActive] = useState<string | null>(null);

  const categories = useMemo(() => [...new Set(events.map((e) => e.category))], [events]);
  const shown = active ? events.filter((e) => e.category === active) : events;

  return (
    <div>
      {categories.length > 1 && (
        <div className="event-filter" role="group" aria-label={t.filterLabel}>
          <button
            type="button"
            className="event-chip"
            aria-pressed={active === null}
            onClick={() => setActive(null)}
          >
            {t.all}
          </button>
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              className="event-chip"
              aria-pressed={active === c}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>
      )}

      {/* Announced politely so a filter change is reported without stealing focus. */}
      <p className="sr-only" role="status">{t.countSr(shown.length)}</p>

      {shown.length === 0 ? (
        <p style={{ fontSize: 15, color: 'var(--text-muted)' }}>{t.empty}</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 18 }}>
          {shown.map((e) => {
            const { month, day } = eventDateParts(e.date, locale);
            return (
              <li key={`${e.id}-${e.date}`}>
                <article className="card fade-section" style={{ padding: 'clamp(18px, 4.5vw, 26px)', display: 'flex', gap: 'clamp(14px, 4vw, 22px)', flexWrap: 'wrap' }}>
                  <div
                    aria-hidden="true"
                    style={{ flexShrink: 0, width: 'clamp(62px, 17vw, 76px)', textAlign: 'center', border: '1px solid var(--border-mid)', borderRadius: 12, padding: '12px 6px', height: 'fit-content' }}
                  >
                    <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-500)', letterSpacing: '0.08em' }}>{month}</div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(24px, 5.5vw, 30px)', fontWeight: 800, color: 'var(--text-primary)' }}>{day}</div>
                  </div>
                  {/* minWidth:0, not 220: at 320px the card's inner box IS 220px, so a
                      220px floor left the text column with zero slack to shrink. */}
                  <div style={{ flex: '1 1 200px', minWidth: 0 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-500)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{e.category}</span>
                    <h3 style={{ fontSize: 'clamp(18px, 4vw, 21px)', fontWeight: 800, margin: '4px 0 10px' }}>{e.title}</h3>
                    <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 14 }}>{e.description}</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 20px', fontSize: 14, color: 'var(--text-secondary)' }}>
                      <span style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                        <Clock size={15} aria-hidden="true" style={{ color: 'var(--accent-500)', flexShrink: 0, marginTop: 5 }} />
                        <span className="sr-only">{t.dateTimeSr}</span>
                        {formatEventDate(e.date, locale)}, {e.time}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                        <MapPin size={15} aria-hidden="true" style={{ color: 'var(--accent-500)', flexShrink: 0, marginTop: 5 }} />
                        <span className="sr-only">{t.locationSr}</span>
                        {e.location}
                      </span>
                      <span style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                        {e.registration === 'rsvp' ? (
                          <Ticket size={15} aria-hidden="true" style={{ color: 'var(--accent-500)', flexShrink: 0, marginTop: 5 }} />
                        ) : (
                          <DoorOpen size={15} aria-hidden="true" style={{ color: 'var(--accent-500)', flexShrink: 0, marginTop: 5 }} />
                        )}
                        {e.registration === 'rsvp' ? t.rsvp : t.walkIn}
                      </span>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
