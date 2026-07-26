import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import ContactForm from '@/components/sections/ContactForm';
import { siteConfig } from '@/lib/siteConfig';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with Freedom Ridge Veterans Resource Center in Sacramento. Call, email, or send a message. Free, confidential, same-week intake with no waitlist.',
  alternates: { canonical: '/contact/' },
};

export default function ContactPage() {
  return (
    <PageShell>
      <PageHero
        label="Contact"
        title="Reach out. We are ready to help."
        intro="Call, email, walk in, or send the form below. Intake is free and confidential, and there is no waitlist just to get started."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact/' }]}
        image="/images/contact-hero-radio.webp"
        imagePosition="center 40%"
      />

      <section className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ display: 'grid', gap: 'clamp(30px, 4vw, 44px)', gridTemplateColumns: '1fr 1fr' }} className="contact-cols section-inner">
          {/* Details */}
          <div>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, marginBottom: 22 }}>Ways to reach us</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 18 }}>
              <li style={{ display: 'flex', gap: 14, minWidth: 0 }}>
                <Phone size={22} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--accent-500)', marginTop: 2 }} />
                <div>
                  <p style={{ fontSize: 14, color: 'var(--text-faint)', margin: '0 0 2px' }}>Call us</p>
                  <a href={`tel:${siteConfig.phoneHref}`} style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)', textDecoration: 'none', fontFamily: 'var(--font-heading)', display: 'inline-block', padding: '3px 0' }}>
                    {siteConfig.phone}
                  </a>
                </div>
              </li>
              <li style={{ display: 'flex', gap: 14, minWidth: 0 }}>
                <Mail size={22} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--accent-500)', marginTop: 2 }} />
                <div>
                  <p style={{ fontSize: 14, color: 'var(--text-faint)', margin: '0 0 2px' }}>Email us</p>
                  <a href={`mailto:${siteConfig.email}`} style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)', textDecoration: 'none', fontFamily: 'var(--font-heading)', display: 'inline-block', padding: '3px 0' }}>
                    {siteConfig.email}
                  </a>
                </div>
              </li>
              <li style={{ display: 'flex', gap: 14, minWidth: 0 }}>
                <MapPin size={22} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--accent-500)', marginTop: 2 }} />
                <div>
                  <p style={{ fontSize: 14, color: 'var(--text-faint)', margin: '0 0 2px' }}>Visit us</p>
                  <address style={{ fontSize: 16, color: 'var(--text-secondary)', fontStyle: 'normal', lineHeight: 1.5 }}>
                    {siteConfig.address.street}<br />
                    {siteConfig.address.city}, {siteConfig.address.region} {siteConfig.address.postalCode}
                  </address>
                </div>
              </li>
            </ul>

            {/* Hours */}
            <div className="card" style={{ padding: '22px 22px', marginTop: 26 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Clock size={18} aria-hidden="true" style={{ color: 'var(--accent-500)' }} /> Hours
              </h3>
              <dl style={{ margin: 0, display: 'grid', gap: 8 }}>
                {siteConfig.hours.map((h) => (
                  <div key={h.day} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 14 }}>
                    {/* flexShrink: 0 so the day name is never squeezed narrow
                        enough to break; the time is what should wrap. */}
                    <dt style={{ color: 'var(--text-muted)', flexShrink: 0 }}>{h.day}</dt>
                    <dd style={{ color: 'var(--text-secondary)', margin: 0, fontWeight: 600, textAlign: 'right' }}>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Map: OpenStreetMap embed, zoomed out around Sacramento (no API key/script needed) */}
            <div
              className="card"
              style={{ marginTop: 20, borderRadius: 16, overflow: 'hidden' }}
            >
              {/* Third-party frame: no referrer leaks the visiting page, and the
                  sandbox keeps it from navigating the top-level window. */}
              <iframe
                title={`Map showing ${siteConfig.name} in the Sacramento area`}
                src="https://www.openstreetmap.org/export/embed.html?bbox=-121.62%2C38.50%2C-121.37%2C38.66&layer=mapnik&marker=38.5816%2C-121.4944"
                loading="lazy"
                referrerPolicy="no-referrer"
                sandbox="allow-scripts allow-same-origin allow-popups"
                style={{ width: '100%', aspectRatio: '16 / 10', maxHeight: 260, border: 0, display: 'block' }}
              />
              <p style={{ margin: '8px 0 0', padding: '0 16px 12px', fontSize: 13, color: 'var(--text-muted)' }}>
                {siteConfig.address.full}
              </p>
            </div>
          </div>

          {/* Form */}
          <div>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, marginBottom: 22 }}>Send us a message</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
