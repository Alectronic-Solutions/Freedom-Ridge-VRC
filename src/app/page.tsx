import type { Metadata } from 'next';
import Link from 'next/link';
import Logo from '@/components/ui/Logo';
import { siteConfig } from '@/lib/siteConfig';
import { BASE_PATH } from '@/lib/asset';
import { Phone, MessageSquare, ArrowRight } from 'lucide-react';

/**
 * Locale chooser at the site root.
 *
 * Every route lives under /[locale]/, so before this page existed the export
 * had no out/index.html at all and the bare URL served 404.html. Anyone typing
 * the domain, or following an old link, landed on "we could not find that
 * page".
 *
 * Static export has no server to negotiate Accept-Language, so the split is:
 * the inline script below redirects on the browser's own language preference,
 * and the rendered chooser is what a crawler (or anyone without JS) gets. The
 * crisis line is repeated here because this can be the first page a person in
 * crisis sees, and it must never be a page they have to click through first.
 *
 * noindex: /en/ and /es/ are the canonical entry points and carry the hreflang
 * pair. This page is a doorway, not content to rank.
 */
export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name}` },
  description: siteConfig.description,
  alternates: {
    canonical: '/en/',
    languages: { en: '/en/', es: '/es/', 'x-default': '/en/' },
  },
  robots: { index: false, follow: true },
};

const REDIRECT = `(function(){try{
var l=(navigator.language||'en').toLowerCase();
var target=l.indexOf('es')===0?'${BASE_PATH}/es/':'${BASE_PATH}/en/';
location.replace(target);
}catch(e){}})();`;

export default function RootLocalePage() {
  const { crisisLine } = siteConfig;

  return (
    <>
      {/* Runs as soon as it parses, so the chooser is normally never painted. */}
      <script dangerouslySetInnerHTML={{ __html: REDIRECT }} />
      <main
        id="main"
        style={{
          minHeight: '100svh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 'clamp(32px, 8vw, 64px) var(--gutter)',
          background: 'var(--bg-primary)',
        }}
      >
        <div style={{ maxWidth: 520, width: '100%', textAlign: 'center' }}>
          <span style={{ display: 'inline-flex', marginBottom: 20 }}>
            <Logo size={64} />
          </span>
          <h1
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.6rem, 5vw, 2.2rem)',
              fontWeight: 700,
              lineHeight: 1.15,
              color: 'var(--text-primary)',
              margin: '0 0 10px',
            }}
          >
            {siteConfig.name}
          </h1>
          <p style={{ fontSize: 16, color: 'var(--text-muted)', margin: '0 0 32px' }}>
            Choose a language <span aria-hidden="true">·</span> Elija un idioma
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
            <Link href="/en/" hrefLang="en" className="btn-primary" style={{ minWidth: 190, justifyContent: 'center' }}>
              English <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/es/" hrefLang="es" className="btn-secondary" style={{ minWidth: 190, justifyContent: 'center' }}>
              Español <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>

          <div
            style={{
              marginTop: 40,
              background: 'var(--danger-bg)',
              border: '1px solid var(--border-subtle)',
              borderRadius: 10,
              padding: '16px 18px',
              textAlign: 'left',
            }}
          >
            <p
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: 'var(--danger)',
                margin: '0 0 6px',
                fontFamily: 'var(--font-heading)',
              }}
            >
              {crisisLine.label}
            </p>
            <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0, display: 'flex', flexWrap: 'wrap', gap: '4px 16px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Phone size={14} aria-hidden="true" />
                <a href={`tel:${crisisLine.callHref}`} className="prose-link" style={{ fontWeight: 700 }}>
                  {crisisLine.call}
                </a>{' '}
                {crisisLine.callNote}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <MessageSquare size={14} aria-hidden="true" />
                <a href={`sms:${crisisLine.text}`} className="prose-link" style={{ fontWeight: 700 }}>
                  {crisisLine.text}
                </a>
              </span>
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
