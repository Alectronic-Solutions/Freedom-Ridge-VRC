'use client';

import Link from 'next/link';
import { getSiteConfig, localizedHref } from '@/lib/i18n';
import { useLocale } from '@/components/ui/LocaleProvider';
import Logo from '@/components/ui/Logo';
import { Facebook, Instagram, Linkedin, Phone, Mail, MapPin } from 'lucide-react';

/* inline-block + vertical padding so each footer link is a >=24px tall tap
   target (WCAG 2.5.8) instead of a 16px text run. These are navigation lists,
   not prose, so the standard's inline-text exemption does not apply. */
const linkStyle: React.CSSProperties = {
  fontSize: 14,
  color: 'var(--text-muted)',
  textDecoration: 'none',
  lineHeight: 1.5,
  display: 'inline-block',
  paddingTop: 7,
  paddingBottom: 7,
};

const copy = {
  en: {
    services: 'SERVICES',
    organization: 'ORGANIZATION',
    involved: 'GET INVOLVED',
    visitOrCall: 'VISIT OR CALL',
    call: 'Call',
    orText: 'or text',
    nonprofit: 'A 501(c)(3) nonprofit. All rights reserved.',
    designedBy: 'Designed by',
    accessibility: 'Accessibility',
    privacy: 'Privacy',
    terms: 'Terms',
    org: [
      { label: 'About us', href: '/about/' },
      { label: 'Eligibility', href: '/eligibility/' },
      { label: 'Resources', href: '/resources/' },
      { label: 'Forms', href: '/forms/' },
      { label: 'Events', href: '/events/' },
      { label: 'News and stories', href: '/news/' },
      { label: 'Notices', href: '/notices/' },
      { label: 'Contact', href: '/contact/' },
    ],
    involvedLinks: [
      { label: 'Ways to help', href: '/get-involved/' },
      { label: 'Donate', href: '/donate/' },
      { label: 'Volunteer', href: '/volunteer/' },
      { label: 'Partner with us', href: '/partners/' },
      { label: 'Financials and governance', href: '/transparency/' },
    ],
  },
  es: {
    services: 'SERVICIOS',
    organization: 'ORGANIZACIÓN',
    involved: 'PARTICIPA',
    visitOrCall: 'VISÍTENOS O LLAME',
    call: 'Llame al',
    orText: 'o envíe un mensaje de texto al',
    nonprofit: 'Una organización sin fines de lucro 501(c)(3). Todos los derechos reservados.',
    designedBy: 'Diseñado por',
    accessibility: 'Accesibilidad',
    privacy: 'Privacidad',
    terms: 'Términos',
    org: [
      { label: 'Nosotros', href: '/about/' },
      { label: 'Elegibilidad', href: '/eligibility/' },
      { label: 'Recursos', href: '/resources/' },
      { label: 'Formularios', href: '/forms/' },
      { label: 'Eventos', href: '/events/' },
      { label: 'Noticias e historias', href: '/news/' },
      { label: 'Avisos', href: '/notices/' },
      { label: 'Contacto', href: '/contact/' },
    ],
    involvedLinks: [
      { label: 'Formas de ayudar', href: '/get-involved/' },
      { label: 'Donar', href: '/donate/' },
      { label: 'Voluntariado', href: '/volunteer/' },
      { label: 'Sea nuestro aliado', href: '/partners/' },
      { label: 'Finanzas y gobernanza', href: '/transparency/' },
    ],
  },
} as const;

export default function Footer() {
  const locale = useLocale();
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];
  const year = new Date().getFullYear();
  const { crisisLine } = siteConfig;

  return (
    <footer style={{ background: 'var(--bg-secondary)' }}>
      <div className="flag-rule" aria-hidden="true" />
      <div className="section-inner footer-inner" style={{ padding: 'clamp(40px, 7vw, 56px) var(--gutter) 28px' }}>
        <div className="footer-grid">
          {/* Brand + crisis */}
          <div>
            <Link href={localizedHref(locale, '/')} style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', marginBottom: 14, color: 'var(--text-primary)' }}>
              <Logo size={40} />
              <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: 15, color: 'var(--text-primary)' }}>
                Freedom Ridge VRC
              </span>
            </Link>
            {/* The 260/280px caps are a desktop measure. Once the grid drops to
                one column they just make the block look starved, so globals.css
                releases them under 520px. */}
            <p className="footer-lede" style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 16 }}>
              {siteConfig.serviceArea}
            </p>
            <div
              className="footer-crisis-card"
              style={{
                background: 'var(--danger-bg)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 10,
                padding: '12px 14px',
              }}
            >
              <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--danger)', margin: '0 0 4px', fontFamily: 'var(--font-heading)' }}>
                {crisisLine.label}
              </p>
              <p style={{ fontSize: 13, color: 'var(--text-secondary)', margin: 0 }}>
                {t.call}{' '}
                <a href={`tel:${crisisLine.callHref}`} className="prose-link" style={{ fontWeight: 700 }}>
                  {crisisLine.call}
                </a>{' '}
                {crisisLine.callNote}, {t.orText} {crisisLine.text}
              </p>
            </div>
          </div>

          {/* Services */}
          {/* h2 here regardless of the preceding page's last heading depth is
              intentional: these are footer-landmark navigation headings, read
              as their own section by assistive tech, not a continuation of the
              page outline above. */}
          <nav aria-label="Services">
            <h2 style={{ fontSize: 12, letterSpacing: '0.12em', color: 'var(--accent-500)', fontWeight: 700, marginBottom: 14 }}>
              {t.services}
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
              {siteConfig.services.map((s) => (
                <li key={s.slug}>
                  <Link href={localizedHref(locale, `/services/${s.slug}/`)} style={linkStyle}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Organization */}
          <nav aria-label="Organization">
            <h2 style={{ fontSize: 12, letterSpacing: '0.12em', color: 'var(--accent-500)', fontWeight: 700, marginBottom: 14 }}>
              {t.organization}
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
              {t.org.map((l) => (
                <li key={l.href}>
                  <Link href={localizedHref(locale, l.href)} style={linkStyle}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Get involved */}
          <nav aria-label={t.involved}>
            <h2 style={{ fontSize: 12, letterSpacing: '0.12em', color: 'var(--accent-500)', fontWeight: 700, marginBottom: 14 }}>
              {t.involved}
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
              {t.involvedLinks.map((l) => (
                <li key={l.href}>
                  <Link href={localizedHref(locale, l.href)} style={linkStyle}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 style={{ fontSize: 12, letterSpacing: '0.12em', color: 'var(--accent-500)', fontWeight: 700, marginBottom: 14 }}>
              {t.visitOrCall}
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              <li style={{ display: 'flex', gap: 8, minWidth: 0 }}>
                <MapPin size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2, color: 'var(--accent-500)' }} />
                <address style={{ ...linkStyle, fontStyle: 'normal' }}>{siteConfig.address.full}</address>
              </li>
              <li style={{ display: 'flex', gap: 8, alignItems: 'center', minWidth: 0 }}>
                <Phone size={16} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--accent-500)' }} />
                <a href={`tel:${siteConfig.phoneHref}`} style={linkStyle}>
                  {siteConfig.phone}
                </a>
              </li>
              <li style={{ display: 'flex', gap: 8, alignItems: 'center', minWidth: 0 }}>
                <Mail size={16} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--accent-500)' }} />
                <a href={`mailto:${siteConfig.email}`} style={linkStyle}>
                  {siteConfig.email}
                </a>
              </li>
            </ul>
            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook (opens in a new tab)" className="theme-toggle">
                <Facebook size={16} aria-hidden="true" />
              </a>
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram (opens in a new tab)" className="theme-toggle">
                <Instagram size={16} aria-hidden="true" />
              </a>
              <a href={siteConfig.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)" className="theme-toggle">
                <Linkedin size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: 0 }}>
            &copy; {year} {siteConfig.name}. {t.nonprofit}{' '}
            {/* Own line on phones so the credit does not trail a four-line
                legal sentence. */}
            <span className="footer-credit">
              {t.designedBy}{' '}
              <a href="https://alectronicsolutions.com" target="_blank" rel="noopener noreferrer" className="prose-link" aria-label="AlectronicSolutions (opens in a new tab)">
                AlectronicSolutions
              </a>
              .
            </span>
          </p>
          <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap' }}>
            <Link href={localizedHref(locale, '/accessibility/')} style={{ fontSize: 13, color: 'var(--text-muted)', textDecoration: 'none', display: 'inline-block', padding: '5px 0' }}>
              {t.accessibility}
            </Link>
            <Link href={localizedHref(locale, '/privacy/')} style={{ fontSize: 13, color: 'var(--text-muted)', textDecoration: 'none', display: 'inline-block', padding: '5px 0' }}>
              {t.privacy}
            </Link>
            <Link href={localizedHref(locale, '/terms/')} style={{ fontSize: 13, color: 'var(--text-muted)', textDecoration: 'none', display: 'inline-block', padding: '5px 0' }}>
              {t.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
