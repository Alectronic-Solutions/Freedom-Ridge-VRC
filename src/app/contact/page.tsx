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
      />

      <section style={{ padding: '56px 24px', background: 'var(--bg-primary)' }}>
        <div style={{ maxWidth: 1152, margin: '0 auto', display: 'grid', gap: 44, gridTemplateColumns: '1fr 1fr' }} className="contact-cols">
          {/* Details */}
          <div>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, marginBottom: 22 }}>Ways to reach us</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 18 }}>
              <li style={{ display: 'flex', gap: 14 }}>
                <Phone size={22} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--accent-500)', marginTop: 2 }} />
                <div>
                  <p style={{ fontSize: 14, color: 'var(--text-faint)', margin: '0 0 2px' }}>Call us</p>
                  <a href={`tel:${siteConfig.phoneHref}`} style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)', textDecoration: 'none', fontFamily: 'var(--font-heading)' }}>
                    {siteConfig.phone}
                  </a>
                </div>
              </li>
              <li style={{ display: 'flex', gap: 14 }}>
                <Mail size={22} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--accent-500)', marginTop: 2 }} />
                <div>
                  <p style={{ fontSize: 14, color: 'var(--text-faint)', margin: '0 0 2px' }}>Email us</p>
                  <a href={`mailto:${siteConfig.email}`} style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)', textDecoration: 'none', fontFamily: 'var(--font-heading)' }}>
                    {siteConfig.email}
                  </a>
                </div>
              </li>
              <li style={{ display: 'flex', gap: 14 }}>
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
                  <div key={h.day} style={{ display: 'flex', justifyContent: 'space-between', gap: 16, fontSize: 14 }}>
                    <dt style={{ color: 'var(--text-muted)' }}>{h.day}</dt>
                    <dd style={{ color: 'var(--text-secondary)', margin: 0, fontWeight: 600, textAlign: 'right' }}>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Map (static, no external script needed) */}
            <div
              role="img"
              aria-label={`Map placeholder showing the location of ${siteConfig.name} at ${siteConfig.address.full}`}
              className="card"
              style={{
                marginTop: 20, height: 220, borderRadius: 16,
                background:
                  'repeating-linear-gradient(45deg, var(--bg-tertiary), var(--bg-tertiary) 12px, var(--bg-secondary) 12px, var(--bg-secondary) 24px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 20,
              }}
            >
              <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 6, color: 'var(--text-muted)' }}>
                <MapPin size={26} aria-hidden="true" style={{ color: 'var(--accent-500)' }} />
                <span style={{ fontSize: 14, fontWeight: 600 }}>{siteConfig.address.full}</span>
              </span>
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
