import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import { getSiteConfig } from '@/lib/i18n';
import { Home, Phone } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: true },
};

// Next.js does not pass route params to not-found.tsx, even nested under a
// dynamic [locale] segment (nothing matched, so there is no params object to
// read). Defaulting to English here matches the root not-found.tsx fallback.
export default function LocaleNotFound() {
  const siteConfig = getSiteConfig('en');

  return (
    <PageShell>
      <section style={{ padding: 'clamp(80px, 14vw, 120px) var(--gutter)', background: 'var(--bg-primary)', textAlign: 'center' }}>
        <div style={{ maxWidth: 560, margin: '0 auto' }}>
          <p className="section-label" style={{ display: 'inline-block' }}>Page not found</p>
          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 800, margin: '10px 0 14px' }}>
            We could not find that page
          </h1>
          <p style={{ fontSize: 17, color: 'var(--text-muted)', marginBottom: 28 }}>
            The link may be old or mistyped. Let us get you back on track, or reach out and a navigator will help directly.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, justifyContent: 'center' }}>
            <Link href="/en/" className="btn-primary">
              <Home size={18} aria-hidden="true" /> Back to home
            </Link>
            <a href={`tel:${siteConfig.phoneHref}`} className="btn-secondary">
              <Phone size={18} aria-hidden="true" /> {siteConfig.phone}
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
