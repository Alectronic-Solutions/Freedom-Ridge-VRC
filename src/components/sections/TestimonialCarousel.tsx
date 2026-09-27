'use client';

import { useEffect, useState } from 'react';
import { Pause, Play, Star } from 'lucide-react';
import { getSiteConfig, type Locale } from '@/lib/i18n';
import { BranchBadge } from '@/components/ui/BranchBadge';
import type { BranchKey } from '@/lib/siteConfig';

const INTERVAL_MS = 6000;

/** Accessible names for the branch medallions, per locale. */
const branchLabels: Record<'en' | 'es', Record<BranchKey, string>> = {
  en: {
    army: 'U.S. Army emblem',
    usmc: 'U.S. Marine Corps emblem',
    navy: 'U.S. Navy emblem',
    usaf: 'U.S. Air Force emblem',
    ussf: 'U.S. Space Force emblem',
    uscg: 'U.S. Coast Guard emblem',
    guard: 'National Guard emblem',
    default: 'Veteran emblem',
  },
  es: {
    army: 'Emblema del Ejército de EE. UU.',
    usmc: 'Emblema del Cuerpo de Marines de EE. UU.',
    navy: 'Emblema de la Marina de EE. UU.',
    usaf: 'Emblema de la Fuerza Aérea de EE. UU.',
    ussf: 'Emblema de la Fuerza Espacial de EE. UU.',
    uscg: 'Emblema de la Guardia Costera de EE. UU.',
    guard: 'Emblema de la Guardia Nacional',
    default: 'Emblema de veterano',
  },
};

const copy = {
  en: {
    groupLabel: 'Veteran testimonials',
    slideLabel: (i: number, n: number) => `${i} of ${n}`,
    show: (i: number, n: number, name: string) => `Show testimonial ${i} of ${n}, from ${name}`,
    resume: 'Resume testimonial rotation',
    pause: 'Pause testimonial rotation',
  },
  es: {
    groupLabel: 'Testimonios de veteranos',
    slideLabel: (i: number, n: number) => `${i} de ${n}`,
    show: (i: number, n: number, name: string) => `Mostrar testimonio ${i} de ${n}, de ${name}`,
    resume: 'Reanudar la rotación de testimonios',
    pause: 'Pausar la rotación de testimonios',
  },
} as const;

/**
 * Veteran testimonials as a cross-fading stack.
 *
 * Every slide sits in the same CSS grid cell, so the container is always as
 * tall as the LONGEST quote and its height never changes. This replaced a
 * hidden spacer that rendered the *current* slide: the box snapped to a new
 * height the instant the index changed while the fade still had 0.9s to run,
 * and the outgoing quote (height-clamped by `inset: 0` to the incoming card)
 * spilled past the card border. On a 375px phone the quotes wrap to 5-6 lines
 * and that delta was ~60px on every turn.
 *
 * Rotation stops on hover, on focus, under prefers-reduced-motion, and via the
 * pause button. The button is what satisfies WCAG 2.2.2: hover and focus do not
 * exist for someone reading this on a touch screen.
 */
export function TestimonialCarousel({ locale }: { locale: Locale }) {
  const testimonials = getSiteConfig(locale).testimonials;
  const t = copy[locale];
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [manuallyPaused, setManuallyPaused] = useState(false);
  /* Only announce a slide the visitor actually asked for. A permanent
     aria-live region on an auto-rotating carousel interrupts a screen reader
     every 6 seconds regardless of where they are on the page. */
  const [announce, setAnnounce] = useState(false);

  useEffect(() => {
    if (paused || manuallyPaused || testimonials.length <= 1) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const id = setInterval(() => {
      setAnnounce(false);
      setIndex((i) => (i + 1) % testimonials.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, [paused, manuallyPaused, testimonials.length]);

  return (
    <div
      className="tc"
      role="group"
      aria-roledescription="carousel"
      aria-label={t.groupLabel}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="tc-stack" aria-live={announce ? 'polite' : 'off'}>
        {testimonials.map((item, i) => (
          /* role="group" is not allowed on <figure>, so the slide role lives on
             a wrapper and the figure inside stays a plain figure. */
          <div
            key={item.name}
            className="card tc-slide"
            role="group"
            aria-roledescription="slide"
            aria-label={t.slideLabel(i + 1, testimonials.length)}
            aria-hidden={i !== index}
            data-active={i === index ? 'true' : 'false'}
          >
            <figure style={{ margin: 0 }}>
            <div style={{ marginBottom: 14 }}>
              <BranchBadge branch={item.branch} label={branchLabels[locale][item.branch]} />
            </div>
            <blockquote style={{ margin: 0 }}>
              <p style={{ fontSize: 'clamp(16px, 4vw, 18px)', color: 'var(--text-secondary)', marginBottom: 20 }}>
                &ldquo;{item.text}&rdquo;
              </p>
            </blockquote>
            {/* flexWrap is load-bearing: stars + name + role runs to roughly
                320px of content inside a ~212px box on a 320px phone. */}
            <figcaption style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '4px 8px' }}>
              <span style={{ display: 'flex', gap: 2, color: 'var(--accent-500)', flexShrink: 0 }} aria-hidden="true">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={14} fill="currentColor" />
                ))}
              </span>
              {/* No "·" separator: the caption wraps on a phone and a leading
                  middot strands at the start of the next line. */}
              <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-primary)' }}>{item.name}</span>
              <span style={{ fontSize: 14, color: 'var(--text-faint)' }}>{item.role}</span>
            </figcaption>
            </figure>
          </div>
        ))}
      </div>

      {testimonials.length > 1 && (
        <div className="tc-controls">
          {testimonials.map((item, i) => (
            /* A 10px dot inside a 44px button: the visual stays small while the
               hit area clears WCAG 2.5.8 (24x24) and the practical touch
               minimum. The old 10x10 button was the whole target. */
            <button
              key={item.name}
              type="button"
              className="tc-dot"
              onClick={() => {
                setAnnounce(true);
                setIndex(i);
              }}
              aria-label={t.show(i + 1, testimonials.length, item.name)}
              aria-current={i === index}
            >
              <span aria-hidden="true" />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setManuallyPaused((v) => !v)}
            aria-label={manuallyPaused ? t.resume : t.pause}
            className="theme-toggle tc-play"
          >
            {manuallyPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
          </button>
        </div>
      )}
    </div>
  );
}
