/** Simple, readable prose container for legal and statement pages. */
export default function Prose({ children }: { children: React.ReactNode }) {
  return (
    <section style={{ padding: 'clamp(36px, 6vw, 48px) var(--gutter) clamp(56px, 8vw, 72px)', background: 'var(--bg-primary)' }}>
      <div
        style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.75 }}
        className="prose-body section-inner-narrow"
      >
        {children}
      </div>
    </section>
  );
}
