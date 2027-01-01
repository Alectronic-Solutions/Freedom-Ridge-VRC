'use client';

import { useState } from 'react';
import type { Locale } from '@/lib/i18n';

const copy = {
  en: {
    count: (n: number, all: number) => `${n} of ${all} in the folder`,
    start: 'Check things off as you find them. Nothing is saved or sent.',
    done: 'That is everything. Bring the folder and come on in.',
  },
  es: {
    count: (n: number, all: number) => `${n} de ${all} en la carpeta`,
    start: 'Marque cada cosa al encontrarla. No se guarda ni se envía nada.',
    done: 'Eso es todo. Traiga la carpeta y venga.',
  },
} as const;

/** The "what to bring" list, which visitors can check off. Nothing leaves the page. */
export default function BringList({ locale, items }: { locale: Locale; items: readonly { item: string; note: string }[] }) {
  const [have, setHave] = useState<readonly string[]>([]);
  const t = copy[locale];
  const all = have.length === items.length;

  return (
    <div>
      <div className="bring-status">
        <div className="bring-track" aria-hidden="true">
          <span style={{ transform: `scaleX(${have.length / items.length})` }} />
        </div>
        <p role="status">{have.length === 0 ? t.start : all ? t.done : t.count(have.length, items.length)}</p>
      </div>
      <ul role="list" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {items.map((b) => (
          <li key={b.item} className="entry bring-item">
            <label>
              <input
                type="checkbox"
                checked={have.includes(b.item)}
                onChange={(e) => setHave(e.target.checked ? [...have, b.item] : have.filter((h) => h !== b.item))}
              />
              <span>
                <strong>{b.item}</strong>
                <span>{b.note}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
