'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Drives the sticky services stack. Two channels come out of here:
 *
 *   - `--svc-progress` (0..1) written straight onto the section element every
 *     frame. The rail fill reads it as `scaleY()`, so the bar tracks scroll
 *     without React re-rendering.
 *   - `active` (index) in React state, which becomes `data-active` on the cards
 *     and rail items. Changes a handful of times per pass, not per frame.
 *
 * Everything visual stays in CSS so the global reduced-motion kill switch in
 * globals.css applies without extra work here.
 *
 * `enhanced` is false until the effect runs and only ever turns true on a wide
 * viewport, so the static export and no-JS visitors get the plain readable
 * stack (all cards lit, all offerings visible).
 */

/** Cards activate when their top crosses this fraction of the viewport. */
const ACTIVATION = 0.42;
/** Skip DOM writes smaller than this to avoid pointless style invalidation. */
const EPSILON = 0.004;
const NARROW = '(max-width: 960px)';

const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

export function useServicesScroll(count: number) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [narrow, setNarrow] = useState(false);
  const [enhanced, setEnhanced] = useState(false);

  // Track the breakpoint separately so crossing it re-runs the main effect.
  useEffect(() => {
    const mq = window.matchMedia(NARROW);
    const sync = () => setNarrow(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || narrow) {
      setEnhanced(false);
      return;
    }
    setEnhanced(true);

    // Touch and reduced-motion users get whole-step jumps instead of a
    // continuously sliding bar. CSS already forbids the card dim/offset there.
    const discrete =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches;

    let raf = 0;
    let listening = false;
    let lastProgress = -1;
    let lastIdx = -1;

    const measure = () => {
      raf = 0;
      const cards = cardsRef.current.filter(Boolean) as HTMLElement[];
      if (!cards.length) return;

      // Read phase: batch every rect before touching a single style.
      const line = window.innerHeight * ACTIVATION;
      const rects = cards.map((el) => el.getBoundingClientRect());

      let idx = 0;
      for (let i = 0; i < rects.length; i++) {
        if (rects[i].top <= line) idx = i;
      }

      // Fraction of the way from this card's top to the next one's, so the
      // fill reaches tick n exactly as item n activates at any card height.
      const cur = rects[idx];
      const next = rects[idx + 1];
      const span = next ? next.top - cur.top : cur.height;
      const frac = clamp01((line - cur.top) / Math.max(span, 1));

      const progress =
        rects[0].top > line ? 0 : discrete ? (idx + 1) / rects.length : (idx + frac) / rects.length;

      // Write phase.
      if (Math.abs(progress - lastProgress) >= EPSILON) {
        lastProgress = progress;
        section.style.setProperty('--svc-progress', progress.toFixed(3));
      }
      if (idx !== lastIdx) {
        lastIdx = idx;
        setActive(idx);
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    const attach = (on: boolean) => {
      if (on === listening) return;
      listening = on;
      if (on) {
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        measure();
      } else {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      }
    };

    // Only listen while the section is near the viewport, so scrolling the rest
    // of the page costs nothing.
    const io = new IntersectionObserver(([entry]) => attach(entry.isIntersecting), {
      rootMargin: '200px 0px 200px 0px',
    });
    io.observe(section);

    return () => {
      io.disconnect();
      attach(false);
    };
  }, [narrow, count]);

  return { sectionRef, cardsRef, active, enhanced };
}
