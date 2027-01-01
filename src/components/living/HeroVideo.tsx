'use client';

import { useEffect, useRef } from 'react';
import { isStill, onStill } from './still';

/*
  The film behind the opening words. The page paints with a still of its first frame, and the
  film is fetched only after everything else has loaded, so it never slows the page down.
  Phones get their own small upright file. It has no sound, stops off screen and with 'Pause motion',
  and is never fetched for visitors who ask for less motion or less data.
*/
export default function HeroVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!v || saveData || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ready = false;
    let near = true;
    let asked = false;
    let gone = false;
    let wait = 0;
    const sync = () => {
      if (!ready) return;
      if (!near || document.hidden || isStill()) return v.pause();
      if (!v.src) {
        const phone = matchMedia('(max-width: 767px)').matches;
        const av1 = v.canPlayType('video/mp4; codecs="av01.0.08M.08"') === 'probably';
        if (asked) return;
        asked = true;
        const url = `${src}${phone ? '-phone.mp4' : av1 ? '.av1.mp4' : '.mp4'}`;
        // Safari only plays a video it can read in pieces, and Cloudflare Pages sends whole files.
        // Handing it over from memory works everywhere. If that fails, try the plain address.
        fetch(url)
          .then((r) => (r.ok ? r.blob() : Promise.reject(new Error(url))))
          .then((b) => URL.createObjectURL(b), () => url)
          .then((s) => {
            if (gone) return;
            v.src = s;
            sync();
          });
        return;
      }
      v.play().catch(() => {});
    };
    const begin = () => {
      wait = window.setTimeout(() => {
        ready = true;
        sync();
      }, 900);
    };
    const show = () => {
      v.dataset.on = '';
    };
    const io = new IntersectionObserver(([e]) => {
      near = e.isIntersecting;
      sync();
    });
    io.observe(v);
    const off = onStill(sync);
    v.addEventListener('playing', show);
    document.addEventListener('visibilitychange', sync);
    if (document.readyState === 'complete') begin();
    else window.addEventListener('load', begin, { once: true });
    return () => {
      gone = true;
      clearTimeout(wait);
      io.disconnect();
      off();
      v.removeEventListener('playing', show);
      document.removeEventListener('visibilitychange', sync);
      window.removeEventListener('load', begin);
      v.pause();
      if (v.src.startsWith('blob:')) URL.revokeObjectURL(v.src);
      v.removeAttribute('src');
    };
  }, [src]);

  return <video ref={ref} className='hero-film' muted loop playsInline preload='none' aria-hidden='true' tabIndex={-1} />;
}
