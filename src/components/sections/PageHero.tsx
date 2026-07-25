import Link from 'next/link';

/** Standard inner-page header. Renders the page's single <h1>. */
export default function PageHero({
  label,
  title,
  intro,
  breadcrumb,
}: {
  label: string;
  title: string;
  intro?: string;
  breadcrumb?: { label: string; href: string }[];
}) {
  return (
    <section className="page-header">
      <div style={{ maxWidth: 1152, margin: '0 auto' }}>
        {breadcrumb && (
          <nav aria-label="Breadcrumb" style={{ marginBottom: 16 }}>
            <ol style={{ listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: 8, padding: 0, margin: 0, fontSize: 13, color: 'var(--text-faint)' }}>
              {breadcrumb.map((b, i) => (
                <li key={b.href} style={{ display: 'flex', gap: 8 }}>
                  <Link href={b.href} style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
                    {b.label}
                  </Link>
                  {i < breadcrumb.length - 1 && <span aria-hidden="true">/</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <p className="section-label">{label}</p>
        <h1 style={{ fontSize: 'clamp(2.1rem, 4.6vw, 3.2rem)', fontWeight: 700, lineHeight: 1.08, marginBottom: 18, maxWidth: 800 }}>
          {title}
        </h1>
        <div aria-hidden="true" style={{ width: 72, height: 4, background: 'var(--flag-red)', marginBottom: intro ? 20 : 0 }} />
        {intro && (
          <p style={{ fontSize: 18, color: 'var(--text-muted)', maxWidth: 640, margin: 0, lineHeight: 1.6 }}>{intro}</p>
        )}
      </div>
    </section>
  );
}
