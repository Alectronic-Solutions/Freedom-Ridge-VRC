import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { CTASection } from '@/components/sections/Sections';
import { siteConfig } from '@/lib/siteConfig';
import { jsonLd } from '@/lib/jsonLd';
import { formatEventDate, eventDateParts } from '@/lib/format';
import { Clock, MapPin, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Events, Clinics, and Job Fairs',
  description:
    'Upcoming events at Freedom Ridge Veterans Resource Center: job fairs, VA benefits and claims clinics, wellness days, and housing workshops. All free and open to veterans.',
  alternates: { canonical: '/events/' },
};

const eventsJsonLd = {
  '@context': 'https://schema.org',
  '@graph': siteConfig.events.map((e) => ({
    '@type': 'Event',
    name: e.title,
    startDate: e.date,
    description: e.description,
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: e.location, address: 'Sacramento, CA' },
    organizer: { '@type': 'NGO', name: siteConfig.name, url: siteConfig.url },
    isAccessibleForFree: true,
  })),
};

export default function EventsPage() {
  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(eventsJsonLd) }} />
      <PageHero
        label="Events"
        title="Show up. Connect. Move forward."
        intro="Our events are free and open to veterans and families. No registration required unless noted, and walk-ins are always welcome."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Events', href: '/events/' }]}
        image="/images/events-hero-parade.webp"
      />

      <section className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 18 }}>
          {siteConfig.events.map((e) => {
            const { month, day } = eventDateParts(e.date);
            return (
              <article key={e.title} className="card fade-section" style={{ padding: 'clamp(18px, 4.5vw, 26px)', display: 'flex', gap: 'clamp(14px, 4vw, 22px)', flexWrap: 'wrap' }}>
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
                  <h2 style={{ fontSize: 'clamp(18px, 4vw, 21px)', fontWeight: 800, margin: '4px 0 10px' }}>{e.title}</h2>
                  <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 14 }}>{e.description}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 20px', fontSize: 14, color: 'var(--text-secondary)' }}>
                    <span style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                      <Clock size={15} aria-hidden="true" style={{ color: 'var(--accent-500)', flexShrink: 0, marginTop: 5 }} />
                      <span className="sr-only">Date and time: </span>
                      {formatEventDate(e.date)}, {e.time}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                      <MapPin size={15} aria-hidden="true" style={{ color: 'var(--accent-500)', flexShrink: 0, marginTop: 5 }} />
                      <span className="sr-only">Location: </span>
                      {e.location}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div style={{ maxWidth: 900, margin: '36px auto 0', textAlign: 'center' }}>
          <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 16 }}>
            Want these in your inbox? Ask about our monthly newsletter when you reach out.
          </p>
          <Link href="/contact/" className="btn-primary">
            Contact us <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CTASection />
    </PageShell>
  );
}
