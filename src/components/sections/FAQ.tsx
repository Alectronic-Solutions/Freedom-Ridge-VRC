'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { getSiteConfig, type Locale } from '@/lib/i18n';

const defaults = {
  en: { heading: 'Frequently asked questions' },
  es: { heading: 'Preguntas frecuentes' },
} as const;

export default function FAQ({
  locale,
  heading,
}: {
  locale: Locale;
  heading?: string;
}) {
  const siteConfig = getSiteConfig(locale);
  const resolvedHeading = heading ?? defaults[locale].heading;
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-labelledby="faq-heading" className="section" style={{ background: 'var(--bg-primary)' }}>
      <div className="section-inner faq-cols">
        <h2 id="faq-heading" className="band-heading">{resolvedHeading}</h2>
        <div>
          {siteConfig.faqs.map((f, i) => {
            const isOpen = open === i;
            const panelId = `faq-panel-${i}`;
            const btnId = `faq-button-${i}`;
            return (
              <div key={f.question} className="entry faq-item">
                <h3>
                  <button type="button" id={btnId} aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? null : i)}>
                    {f.question}
                    <ChevronDown size={22} aria-hidden="true" />
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen}>
                  <p>{f.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
