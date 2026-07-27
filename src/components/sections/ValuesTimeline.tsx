'use client';

import type { Ref } from 'react';
import { getSiteConfig, type Locale } from '@/lib/i18n';
import { useValuesReveal } from '@/lib/useValuesReveal';

/** 1 -> "01" to match the services rail's numeral style. */
const pad = (i: number) => String(i + 1).padStart(2, '0');

/**
 * "Our values" as a numbered rail that fills in as you scroll past each
 * principle, with the row itself sliding and fading into place. No icon
 * badges: the identity is carried by the stencilled numerals and the
 * red-fill rail, same chevron/service-stripe language as the rest of the
 * site rather than a generic icon-card grid.
 */
export default function ValuesTimeline({ locale }: { locale: Locale }) {
  const values = getSiteConfig(locale).values;
  const { sectionRef, itemsRef, enhanced } = useValuesReveal(values.length);

  return (
    <div
      ref={sectionRef as Ref<HTMLDivElement>}
      className="values-timeline"
      data-enhanced={enhanced ? 'true' : 'false'}
    >
      <span className="values-rail-line" aria-hidden="true" />
      <ol className="values-list" role="list">
        {values.map((v, i) => (
          <li
            key={v.title}
            className="values-item"
            ref={(el) => {
              itemsRef.current[i] = el;
            }}
          >
            <span className="values-num" aria-hidden="true">
              {pad(i)}
            </span>
            <h3 className="values-title">{v.title}</h3>
            <p className="values-text">{v.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
