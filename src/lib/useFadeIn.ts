'use client';

import { useEffect } from 'react';

/**
 * Reveals elements with the `.fade-section` class as they scroll into view.
 * Reduced-motion and touch users get content shown immediately (handled in CSS).
 * Call once near the top of any client page/section that uses `.fade-section`.
 */
export function useFadeIn() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = Array.from(document.querySelectorAll<HTMLElement>('.fade-section'));

    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
