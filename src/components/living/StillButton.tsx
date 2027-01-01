'use client';

import { useSyncExternalStore } from 'react';
import type { Locale } from '@/lib/i18n';
import { isStill, onStill, setStill } from './still';

const copy = {
  en: { pause: 'Pause motion', play: 'Play motion' },
  es: { pause: 'Pausar movimiento', play: 'Reanudar movimiento' },
} as const;

/**
 * Stops everything that moves by itself, on every page (WCAG 2.2.2). The label
 * changes, so there is no aria-pressed. Hidden under reduced motion, where
 * nothing starts in the first place.
 */
export default function StillButton({ locale, className = '' }: { locale: Locale; className?: string }) {
  const still = useSyncExternalStore(onStill, isStill, () => false);
  return (
    <button type="button" onClick={() => setStill(!still)} className={`still-button ${className}`}>
      {still ? copy[locale].play : copy[locale].pause}
    </button>
  );
}
