import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';
import Logo from '@/components/ui/Logo';
import { Facebook, Instagram, Linkedin, Phone, Mail, MapPin } from 'lucide-react';

const linkStyle: React.CSSProperties = {
  fontSize: 14,
  color: 'var(--text-muted)',
  textDecoration: 'none',
  lineHeight: 1.5,
};

export default function Footer() {
  const year = new Date().getFullYear();
  const { crisisLine } = siteConfig;

  return (
    <footer style={{ background: 'var(--bg-secondary)' }}>
      <div className="flag-rule" aria-hidden="true" />
      <div style={{ maxWidth: 1152, margin: '0 auto', padding: '56px 24px 28px' }}>
        <div className="footer-grid">
          {/* Brand + crisis */}
          <div>
            <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 14, color: 'var(--text-primary)' }}>
              <Logo size={40} />
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 15, color: 'var(--text-primary)' }}>
                Freedom Ridge VRC
              </span>
            </Link>
            <p style={{ fontSize: 14, color: 'var(--text-muted)', maxWidth: 260, marginBottom: 16 }}>
              {siteConfig.serviceArea}
            </p>
            <div
              style={{
                background: 'var(--danger-bg)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 10,
                padding: '12px 14px',
                maxWidth: 280,
              }}
            >
              <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--danger)', margin: '0 0 4px', fontFamily: 'var(--font-heading)' }}>
                {crisisLine.label}
              </p>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: 0 }}>
                Call{' '}
                <a href={`tel:${crisisLine.callHref}`} className="prose-link" style={{ fontWeight: 700 }}>
                  {crisisLine.call}
                </a>{' '}
                {crisisLine.callNote}, or text {crisisLine.text}
              </p>
            </div>
          </div>

          {/* Services */}
          <nav aria-label="Services">
            <h2 style={{ fontSize: 12, letterSpacing: '0.12em', color: 'var(--accent-500)', fontWeight: 700, marginBottom: 14 }}>
              SERVICES
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {siteConfig.services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}/`} style={linkStyle}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Organization */}
          <nav aria-label="Organization">
            <h2 style={{ fontSize: 12, letterSpacing: '0.12em', color: 'var(--accent-500)', fontWeight: 700, marginBottom: 14 }}>
              ORGANIZATION
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {[
                { label: 'About us', href: '/about/' },
                { label: 'Eligibility', href: '/eligibility/' },
                { label: 'Resources', href: '/resources/' },
                { label: 'Events', href: '/events/' },
                { label: 'Get involved', href: '/get-involved/' },
                { label: 'Contact', href: '/contact/' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} style={linkStyle}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 style={{ fontSize: 12, letterSpacing: '0.12em', color: 'var(--accent-500)', fontWeight: 700, marginBottom: 14 }}>
              VISIT OR CALL
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <li style={{ display: 'flex', gap: 8 }}>
                <MapPin size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2, color: 'var(--accent-500)' }} />
                <address style={{ ...linkStyle, fontStyle: 'normal' }}>{siteConfig.address.full}</address>
              </li>
              <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Phone size={16} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--accent-500)' }} />
                <a href={`tel:${siteConfig.phoneHref}`} style={linkStyle}>
                  {siteConfig.phone}
                </a>
              </li>
              <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <Mail size={16} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--accent-500)' }} />
                <a href={`mailto:${siteConfig.email}`} style={linkStyle}>
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="theme-toggle" style={{ width: 38, height: 38 }}>
                <Facebook size={16} aria-hidden="true" />
              </a>
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="theme-toggle" style={{ width: 38, height: 38 }}>
                <Instagram size={16} aria-hidden="true" />
              </a>
              <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="theme-toggle" style={{ width: 38, height: 38 }}>
                <Linkedin size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: 20,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 12,
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <p style={{ fontSize: 13, color: 'var(--text-faint)', margin: 0 }}>
            &copy; {year} {siteConfig.name}. A 501(c)(3) nonprofit. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
            <Link href="/accessibility/" style={{ fontSize: 13, color: 'var(--text-faint)', textDecoration: 'none' }}>
              Accessibility
            </Link>
            <Link href="/privacy/" style={{ fontSize: 13, color: 'var(--text-faint)', textDecoration: 'none' }}>
              Privacy
            </Link>
            <Link href="/terms/" style={{ fontSize: 13, color: 'var(--text-faint)', textDecoration: 'none' }}>
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
