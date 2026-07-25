'use client';

import { useEffect, useRef, useState } from 'react';

const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';

// Order the footage flag -> army uniform -> veteran uniform, then loop.
const CLIPS = [
  `${BASE}/videos/hero-flag.mp4`,
  `${BASE}/videos/hero-army.mp4`,
  `${BASE}/videos/hero-veteran.mp4`,
];
const POSTER = `${BASE}/videos/hero-poster.jpg`;

const HOLD_MS = 7000; // time each clip stays fully visible before the crossfade
const PARALLAX = 0.3; // background travels at 30% of scroll speed

export default function HeroVideoBackground() {
  const [reduced, setReduced] = useState(true); // assume reduced until we confirm otherwise
  const [active, setActive] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const layerRef = useRef<HTMLDivElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setActive((i) => (i + 1) % CLIPS.length), HOLD_MS);
    return () => clearInterval(id);
  }, [reduced]);

  // Restart the incoming clip from the top so each crossfade shows fresh motion.
  useEffect(() => {
    if (reduced) return;
    const el = videoRefs.current[active];
    if (el) {
      try {
        el.currentTime = 0;
        void el.play();
      } catch {
        /* autoplay guards can throw; the loop/autoplay attrs cover the common path */
      }
    }
  }, [active, reduced]);

  // Parallax: translate the clip layer slower than the page as the hero scrolls.
  useEffect(() => {
    if (reduced) return;
    const outer = layerRef.current;
    const inner = parallaxRef.current;
    if (!outer || !inner) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = outer.getBoundingClientRect();
      const headroom = rect.height * 0.25; // matches the oversized layer in CSS
      const offset = Math.min(Math.max(-rect.top, 0) * PARALLAX, headroom);
      inner.style.transform = `translate3d(0, ${offset}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <div ref={layerRef} className="hero-video-layer" aria-hidden="true">
      <div ref={parallaxRef} className="hero-video-parallax">
        {!reduced &&
          CLIPS.map((src, i) => (
            <video
              key={src}
              ref={(el) => {
                videoRefs.current[i] = el;
              }}
              className="hero-video"
              style={{ opacity: i === active ? 1 : 0 }}
              src={src}
              poster={POSTER}
              muted
              loop
              playsInline
              autoPlay
              preload="auto"
            />
          ))}

        {reduced && (
          <div
            className="hero-video"
            style={{
              opacity: 1,
              backgroundImage: `url(${POSTER})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        )}
      </div>

      {/* Cinematic scrim: stays fixed to the hero so text contrast never shifts. */}
      <div className="hero-video-scrim" />
    </div>
  );
}
