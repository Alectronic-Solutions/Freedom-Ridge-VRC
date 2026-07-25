/** Simple, readable prose container for legal and statement pages. */
export default function Prose({ children }: { children: React.ReactNode }) {
  return (
    <section style={{ padding: '48px 24px 72px', background: 'var(--bg-primary)' }}>
      <div
        style={{ maxWidth: 760, margin: '0 auto', fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.75 }}
        className="prose-body"
      >
        {children}
      </div>
    </section>
  );
}
