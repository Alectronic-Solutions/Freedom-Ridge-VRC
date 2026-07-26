import { Fragment } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';
import { eventDateParts } from '@/lib/format';
import { ArrowRight, Star, CalendarDays, MapPin, Clock, Phone } from 'lucide-react';
import { TestimonialCarousel } from './TestimonialCarousel';
import ParallaxPhoto from './ParallaxPhoto';
import ValuesTimeline from './ValuesTimeline';
import { responsiveImage } from '@/lib/images';

/* ── How we help / process ──────────────────────────────── */
export function HowWeHelp() {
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
          <p className="section-label">The process</p>
          <h2 id="process-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.5rem)', fontWeight: 800, marginBottom: 12 }}>
            Getting help is simple
          </h2>
          <p style={{ fontSize: 17, color: 'var(--text-muted)', margin: 0 }}>
            No red tape to get started. Here is what to expect from your first contact.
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
export function Testimonials() {
  return (
    <section aria-labelledby="voices-heading" className="section" style={{ background: 'var(--bg-primary)' }}>
      <div className="section-inner">
        <div style={{ marginBottom: 40, maxWidth: 620 }}>
          <p className="section-label">Veteran voices</p>
          <h2 id="voices-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: 0 }}>
            Neighbors we have stood beside
          </h2>
        </div>
        <TestimonialCarousel />
      </div>
    </section>
  );
}

/* ── Events preview (homepage) ──────────────────────────── */
export function EventsPreview({ limit = 3 }: { limit?: number }) {
  const events = siteConfig.events.slice(0, limit);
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
            <p className="section-label on-photo">What is coming up</p>
            <h2 id="events-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: 0, color: '#F4EFE3' }}>
              Events and clinics
            </h2>
          </div>
          <Link href="/events/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#F4EFE3', fontWeight: 600, textDecoration: 'none' }}>
            View all events <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))' }}>
          {events.map((e) => {
            const { month, day } = eventDateParts(e.date);
            return (
              <li key={e.title} className="card fade-section" style={{ padding: 'clamp(16px, 4vw, 22px)', display: 'flex', gap: 'clamp(12px, 3vw, 16px)' }}>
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
export function ValuesGrid() {
  return (
    <section aria-labelledby="values-heading" className="section" style={{ background: 'var(--bg-primary)' }}>
      <div className="section-inner-narrow">
        <div style={{ marginBottom: 8, maxWidth: 620 }}>
          <p className="section-label">What guides us</p>
          <h2 id="values-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: 0 }}>
            Our values
          </h2>
        </div>
        <ValuesTimeline />
      </div>
    </section>
  );
}

/* ── Closing CTA (navy call-to-service banner) ──────────── */
export function CTASection() {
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
            {/* flex-start, not center: once this wraps to two lines on a phone
                a centred icon floats beside the gap between them. */}
            <p style={{ fontSize: 13, color: '#8A99B6', marginTop: 20, display: 'inline-flex', alignItems: 'flex-start', gap: 6, textAlign: 'left' }}>
              <CalendarDays size={14} aria-hidden="true" style={{ flexShrink: 0, marginTop: 4 }} /> Same-week intake · Walk-ins welcome
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
