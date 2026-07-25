import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';
import { Icon } from '@/components/ui/iconMap';
import { eventDateParts } from '@/lib/format';
import { ArrowRight, Star, Quote, CalendarDays, MapPin, Clock, Phone } from 'lucide-react';

/* ── Services overview grid ─────────────────────────────── */
export function ServicesGrid({ heading = true }: { heading?: boolean }) {
  return (
    <section aria-labelledby="services-heading" style={{ padding: '72px 24px', background: 'var(--bg-primary)' }}>
      <div style={{ maxWidth: 1152, margin: '0 auto' }}>
        {heading && (
          <div style={{ marginBottom: 40, maxWidth: 640 }}>
            <p className="section-label">How we help</p>
            <h2 id="services-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.5rem)', fontWeight: 800, marginBottom: 12 }}>
              Four ways forward, one team
            </h2>
            <p style={{ fontSize: 17, color: 'var(--text-muted)', margin: 0 }}>
              Whatever you are facing, start anywhere. We connect the pieces so you never have to navigate the system alone.
            </p>
          </div>
        )}
        <div className="auto-grid">
          {siteConfig.services.map((s) => (
            <article key={s.slug} className="card fade-section" style={{ padding: '28px 26px' }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 12,
                  background: 'rgba(178,34,52,0.12)',
                  border: '1px solid var(--border-mid)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--accent-500)',
                  marginBottom: 18,
                }}
              >
                <Icon name={s.icon} size={26} />
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 10 }}>{s.title}</h3>
              <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 18 }}>{s.description}</p>
              <Link
                href={`/services/${s.slug}/`}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--link)', fontWeight: 600, fontSize: 15, textDecoration: 'none' }}
              >
                Learn more<span className="sr-only"> about {s.title}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── How we help / process ──────────────────────────────── */
export function HowWeHelp() {
  return (
    <section aria-labelledby="process-heading" style={{ padding: '72px 24px', background: 'var(--bg-secondary)' }}>
      <div style={{ maxWidth: 1152, margin: '0 auto' }}>
        <div style={{ marginBottom: 40, maxWidth: 620 }}>
          <p className="section-label">The process</p>
          <h2 id="process-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.5rem)', fontWeight: 800, marginBottom: 12 }}>
            Getting help is simple
          </h2>
          <p style={{ fontSize: 17, color: 'var(--text-muted)', margin: 0 }}>
            No red tape to get started. Here is what to expect from your first contact.
          </p>
        </div>
        <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 20, gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))' }}>
          {siteConfig.process.map((p) => (
            <li key={p.step} className="card fade-section" style={{ padding: '26px 24px' }}>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: 15, fontWeight: 800, color: 'var(--accent-500)', letterSpacing: '0.1em' }}>
                {p.step}
              </span>
              <h3 style={{ fontSize: 18, fontWeight: 700, margin: '10px 0 8px' }}>{p.title}</h3>
              <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>{p.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── Testimonials ───────────────────────────────────────── */
export function Testimonials() {
  return (
    <section aria-labelledby="voices-heading" style={{ padding: '72px 24px', background: 'var(--bg-primary)' }}>
      <div style={{ maxWidth: 1152, margin: '0 auto' }}>
        <div style={{ marginBottom: 40, maxWidth: 620 }}>
          <p className="section-label">Veteran voices</p>
          <h2 id="voices-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: 0 }}>
            Neighbors we have stood beside
          </h2>
        </div>
        <div className="auto-grid">
          {siteConfig.testimonials.map((t) => (
            <figure key={t.name} className="card fade-section" style={{ padding: '26px 24px', margin: 0 }}>
              <Quote size={26} aria-hidden="true" style={{ color: 'var(--accent-500)', marginBottom: 12 }} />
              <blockquote style={{ margin: 0 }}>
                <p style={{ fontSize: 16, color: 'var(--text-secondary)', marginBottom: 18 }}>&ldquo;{t.text}&rdquo;</p>
              </blockquote>
              <figcaption style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ display: 'flex', gap: 2, color: 'var(--accent-500)' }} aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{t.name}</span>
                <span style={{ fontSize: 13, color: 'var(--text-faint)' }}>· {t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Events preview (homepage) ──────────────────────────── */
export function EventsPreview({ limit = 3 }: { limit?: number }) {
  const events = siteConfig.events.slice(0, limit);
  return (
    <section aria-labelledby="events-heading" style={{ padding: '72px 24px', background: 'var(--bg-secondary)' }}>
      <div style={{ maxWidth: 1152, margin: '0 auto' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'end', marginBottom: 32 }}>
          <div style={{ maxWidth: 560 }}>
            <p className="section-label">What is coming up</p>
            <h2 id="events-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: 0 }}>
              Events and clinics
            </h2>
          </div>
          <Link href="/events/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--link)', fontWeight: 600, textDecoration: 'none' }}>
            View all events <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))' }}>
          {events.map((e) => {
            const { month, day } = eventDateParts(e.date);
            return (
              <li key={e.title} className="card fade-section" style={{ padding: 22, display: 'flex', gap: 16 }}>
                <div
                  aria-hidden="true"
                  style={{ flexShrink: 0, width: 56, textAlign: 'center', border: '1px solid var(--border-mid)', borderRadius: 10, padding: '8px 4px', height: 'fit-content' }}
                >
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--accent-500)', letterSpacing: '0.08em' }}>{month}</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: 22, fontWeight: 800, color: 'var(--text-primary)' }}>{day}</div>
                </div>
                <div>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-500)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{e.category}</span>
                  <h3 style={{ fontSize: 17, fontWeight: 700, margin: '4px 0 8px' }}>{e.title}</h3>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0, display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Clock size={13} aria-hidden="true" /> {e.time}
                  </p>
                  <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: '4px 0 0', display: 'flex', alignItems: 'center', gap: 6 }}>
                    <MapPin size={13} aria-hidden="true" /> {e.location}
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

/* ── Values grid ────────────────────────────────────────── */
export function ValuesGrid() {
  return (
    <section aria-labelledby="values-heading" style={{ padding: '72px 24px', background: 'var(--bg-primary)' }}>
      <div style={{ maxWidth: 1152, margin: '0 auto' }}>
        <div style={{ marginBottom: 40, maxWidth: 620 }}>
          <p className="section-label">What guides us</p>
          <h2 id="values-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: 0 }}>
            Our values
          </h2>
        </div>
        <div className="auto-grid">
          {siteConfig.values.map((v) => (
            <article key={v.title} className="card fade-section" style={{ padding: '26px 24px' }}>
              <div style={{ color: 'var(--accent-500)', marginBottom: 14 }}>
                <Icon name={v.icon} size={26} />
              </div>
              <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>{v.title}</h3>
              <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>{v.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Closing CTA (navy call-to-service banner) ──────────── */
export function CTASection() {
  return (
    <section aria-labelledby="cta-heading" style={{ padding: '24px 24px 80px', background: 'var(--bg-secondary)' }}>
      <div className="field-navy on-navy" style={{ maxWidth: 1000, margin: '0 auto', borderRadius: 8, overflow: 'hidden' }}>
        <div className="flag-rule" aria-hidden="true" />
        <div style={{ padding: 'clamp(34px, 5vw, 60px)', textAlign: 'center' }}>
          <span className="stars-row" style={{ color: '#EA6A5C', marginBottom: 16 }} aria-hidden="true">
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
            <Star size={16} fill="currentColor" />
          </span>
          <h2 id="cta-heading" style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.7rem)', fontWeight: 700, margin: '10px 0 14px', color: '#F4EFE3' }}>
            You served. Now let us serve you.
          </h2>
          <p style={{ fontSize: 18, color: '#C3CDDF', maxWidth: 560, margin: '0 auto 28px', lineHeight: 1.65 }}>
            Reach out today. Intake is free, confidential, and there is no waitlist just to get started.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
            <Link href="/contact/" className="btn-primary">
              Get help now <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={`tel:${siteConfig.phoneHref}`} className="btn-secondary">
              <Phone size={18} aria-hidden="true" /> {siteConfig.phone}
            </a>
          </div>
          <p style={{ fontSize: 13, color: '#8A99B6', marginTop: 20, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <CalendarDays size={14} aria-hidden="true" /> Same-week intake · Walk-ins welcome
          </p>
        </div>
      </div>
    </section>
  );
}
