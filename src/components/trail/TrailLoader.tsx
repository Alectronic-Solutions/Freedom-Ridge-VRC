'use client';

import { useEffect } from 'react';

/** Fetches the scroll script when the section comes near, on wide screens only. */
export default function TrailLoader() {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('[data-trail]');
    const wide = window.matchMedia('(min-width: 900px)');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!root) return;
    let stop: (() => void) | undefined;
    let run = 0;
    let near = false;
    const start = async () => {
      const mine = ++run;
      stop?.();
      stop = undefined;
      if (!near || !wide.matches || still.matches) return;
      const { startTrail } = await import('./trailScroll');
      if (mine === run) stop = startTrail(root);
    };
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near = true;
        seen.disconnect();
        void start();
      },
      { rootMargin: '900px 0px' },
    );
    seen.observe(root);
    wide.addEventListener('change', start);
    still.addEventListener('change', start);
    return () => {
      run = -1;
      seen.disconnect();
      stop?.();
      wide.removeEventListener('change', start);
      still.removeEventListener('change', start);
    };
  }, []);
  return null;
}
