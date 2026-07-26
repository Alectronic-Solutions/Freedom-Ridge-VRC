'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Drives the "Our values" scroll timeline. As the list scrolls up the
 * viewport, each item's arrival is tracked continuously (0..1, not just a
 * boolean) so its slide-and-fade can track the scroll position exactly the
 * way the services rail's fill does, and the connecting rail line's height
 * is written as one `--values-progress` custom property so it visually
 * "fills in" behind the numbers as you pass them.
 *
 * Reduced-motion and coarse-pointer visitors skip the continuous math (CSS
 * shows everything immediately); this hook still runs but its writes are
 * inert because the CSS ignores the custom properties in that case.
 */

const LINE = 0.8; // items "arrive" 80% of the way down the viewport
const EPSILON = 0.004;
const clamp01 = (n: number) => (n < 0 ? 0 : n > 1 ? 1 : n);

export function useValuesReveal(count: number) {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const itemsRef = useRef<(HTMLElement | null)[]>([]);
  const [enhanced, setEnhanced] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const skip =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia('(pointer: coarse)').matches;
    if (skip) {
      setEnhanced(false);
      return;
    }
    setEnhanced(true);

    let raf = 0;
    let listening = false;
    const last: number[] = new Array(count).fill(-1);
    let lastRail = -1;

    const measure = () => {
      raf = 0;
      const items = itemsRef.current.filter(Boolean) as HTMLElement[];
      if (!items.length) return;

      const line = window.innerHeight * LINE;
      let passed = 0;

      items.forEach((el, i) => {
        const rect = el.getBoundingClientRect();
        const progress = clamp01((line - rect.top) / (rect.height * 0.9));
        if (Math.abs(progress - last[i]) >= EPSILON) {
          last[i] = progress;
          el.style.setProperty('--v-progress', progress.toFixed(3));
        }
        if (progress > 0.6) passed = i + 1;
      });

      const railProgress = passed / count;
      if (Math.abs(railProgress - lastRail) >= EPSILON) {
        lastRail = railProgress;
        section.style.setProperty('--values-progress', railProgress.toFixed(3));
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

    const io = new IntersectionObserver(([entry]) => attach(entry.isIntersecting), {
      rootMargin: '200px 0px 200px 0px',
    });
    io.observe(section);

    return () => {
      io.disconnect();
      attach(false);
    };
  }, [count]);

  return { sectionRef, itemsRef, enhanced };
}
