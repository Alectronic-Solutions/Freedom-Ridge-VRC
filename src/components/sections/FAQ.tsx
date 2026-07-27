'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { getSiteConfig, type Locale } from '@/lib/i18n';

const defaults = {
  en: { heading: 'Frequently asked questions', label: 'Questions' },
  es: { heading: 'Preguntas frecuentes', label: 'Preguntas' },
} as const;

export default function FAQ({
  locale,
  heading,
  label,
}: {
  locale: Locale;
  heading?: string;
  label?: string;
}) {
  const siteConfig = getSiteConfig(locale);
  const resolvedHeading = heading ?? defaults[locale].heading;
  const resolvedLabel = label ?? defaults[locale].label;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-labelledby="faq-heading" className="section" style={{ background: 'var(--bg-primary)' }}>
      <div style={{ maxWidth: 820, margin: '0 auto' }}>
        <div style={{ marginBottom: 32 }}>
          <p className="section-label">{resolvedLabel}</p>
          <h2 id="faq-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.5rem)', fontWeight: 800, margin: 0 }}>
            {resolvedHeading}
          </h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {siteConfig.faqs.map((f, i) => {
            const isOpen = open === i;
            const panelId = `faq-panel-${i}`;
            const btnId = `faq-button-${i}`;
            return (
              <div key={f.question} className="card" style={{ overflow: 'hidden' }}>
                <h3 style={{ margin: 0 }}>
                  <button
                    type="button"
                    id={btnId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 16,
                      textAlign: 'left',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      padding: '20px 22px',
                      fontFamily: 'var(--font-heading)',
                      fontSize: 17,
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {f.question}
                    <ChevronDown
                      size={20}
                      aria-hidden="true"
                      style={{ flexShrink: 0, color: 'var(--accent-500)', transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }}
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  hidden={!isOpen}
                  style={{ padding: '0 22px 22px' }}
                >
                  <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>{f.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
