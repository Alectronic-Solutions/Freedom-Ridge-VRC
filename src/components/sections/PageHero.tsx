import Link from 'next/link';
import ParallaxPhoto from '@/components/sections/ParallaxPhoto';
import { responsiveImage } from '@/lib/images';
import { siteConfig } from '@/lib/siteConfig';
import { jsonLd } from '@/lib/jsonLd';

/** Standard inner-page header. Renders the page's single <h1>. */
export default function PageHero({
  label,
  title,
  intro,
  breadcrumb,
  image,
  imagePosition,
}: {
  label: string;
  title: string;
  intro?: string;
  breadcrumb?: { label: string; href: string }[];
  /** Optional public/ path to a photo shown as a faded parallax backdrop. */
  image?: string;
  /** Optional CSS background-position override for the photo (e.g. "center 70%"). */
  imagePosition?: string;
}) {
  /* Every inner page already renders a visible breadcrumb; this publishes the
     same trail as BreadcrumbList so search results can show the hierarchy
     instead of a bare URL. Emitted here rather than per page so the markup can
     never drift from the trail actually on screen.

     Crumb hrefs are locale-prefixed but carry no basePath, and siteConfig.url
     already ends in the project path, so concatenating gives the canonical
     absolute URL. */
  const breadcrumbJsonLd = breadcrumb && breadcrumb.length > 1
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumb.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.label,
          item: `${siteConfig.url}${b.href}`,
        })),
      }
    : null;

  return (
    <section className={image ? 'page-header page-header-photo' : 'page-header'}>
      {breadcrumbJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(breadcrumbJsonLd) }} />
      )}
      {image && (
        /* Above the fold on every inner page, so this is the LCP element:
           eager + high priority rather than lazy. */
        <ParallaxPhoto
          {...responsiveImage(image)}
          position={imagePosition}
          scrimOpacity={0.8}
          factor={0.2}
          priority
        />
      )}
      <div className="page-header-content section-inner">
        {breadcrumb && (
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16 }}>
            {/* The "/" is a ::after on the crumb rather than a sibling span, so a
                wrapped breadcrumb can never strand a separator at the start of
                the next line. */}
            <ol className="breadcrumb" style={{ color: image ? 'rgba(244,239,227,0.78)' : 'var(--text-faint)' }}>
              {breadcrumb.map((b) => (
                <li key={b.href}>
                  <Link href={b.href} style={{ color: image ? 'rgba(244,239,227,0.88)' : 'var(--text-muted)', textDecoration: 'none' }}>
                    {b.label}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <p className={image ? 'section-label on-photo' : 'section-label'}>{label}</p>
        <h1 style={{ fontSize: 'clamp(2.1rem, 4.6vw, 3.2rem)', fontWeight: 700, lineHeight: 1.08, marginBottom: 18, maxWidth: 800, color: image ? '#F4EFE3' : undefined }}>
          {title}
        </h1>
        <div aria-hidden="true" style={{ width: 72, height: 4, background: 'var(--flag-red)', marginBottom: intro ? 20 : 0 }} />
        {intro && (
          <p style={{ fontSize: 18, color: image ? 'rgba(244,239,227,0.88)' : 'var(--text-muted)', maxWidth: 640, margin: 0, lineHeight: 1.6 }}>{intro}</p>
        )}
      </div>
    </section>
  );
}
