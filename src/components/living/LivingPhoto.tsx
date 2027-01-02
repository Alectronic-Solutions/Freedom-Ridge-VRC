'use client';

import { useEffect, useRef } from 'react';
import type { Scene } from './living';

// Goes beside a picture in the same box and brings it to life once the page has loaded and it is near the
// screen. Never under reduced motion.
export default function LivingPhoto({ scene }: { scene: Scene }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const img = canvas?.parentElement?.querySelector('img');
    if (!canvas || !img || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const stop = new AbortController();
    let wait = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      wait = window.setTimeout(() => {
        void import('./living').then((m) => (stop.signal.aborted ? undefined : m.livePhoto(canvas, img, scene, stop.signal))).catch(() => {});
      }, innerWidth < 768 ? 4000 : 2400);
    });
    const begin = () => io.observe(canvas);
    if (document.readyState === 'complete') begin();
    else window.addEventListener('load', begin, { once: true, signal: stop.signal });
    return () => {
      clearTimeout(wait);
      io.disconnect();
      stop.abort();
    };
  }, [scene]);
  return <canvas ref={ref} aria-hidden="true" data-living className="living" />;
}
