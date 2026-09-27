'use client';

import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { useLocale } from '@/components/ui/LocaleProvider';

const copy = {
  en: { pause: 'Pause background video', play: 'Play background video' },
  es: { pause: 'Pausar el video de fondo', play: 'Reproducir el video de fondo' },
} as const;

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

/** True when the visitor asked to save data or is on a slow connection. */
function prefersLightweight(): boolean {
  const conn = (navigator as Navigator & { connection?: NetworkInformation }).connection;
  if (!conn) return false;
  return Boolean(conn.saveData) || ['slow-2g', '2g', '3g'].includes(conn.effectiveType ?? '');
}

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
  const t = copy[useLocale()];
  const [reduced, setReduced] = useState(true); // assume reduced until we confirm otherwise
  /* The poster frame is what renders first, on the server and in the static
     HTML. The clips only load once we know motion is allowed AND the
     connection can carry them: three MP4s are the heaviest thing on the site,
     and someone on a phone plan with Data Saver on should not pay for them. */
  const [lightweight, setLightweight] = useState(true);
  const [active, setActive] = useState(0);
  /* WCAG 2.2.2: autoplaying video that runs longer than 5s needs a way to stop
     it. prefers-reduced-motion covers people who set it globally; this covers
     everyone else. Paused falls back to the poster frame, same as reduced. */
  const [paused, setPaused] = useState(false);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const layerRef = useRef<HTMLDivElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const still = reduced || paused || lightweight;

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    setLightweight(prefersLightweight());
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setActive((i) => (i + 1) % CLIPS.length), HOLD_MS);
    return () => clearInterval(id);
  }, [still]);

  // Restart the incoming clip from the top so each crossfade shows fresh motion.
  useEffect(() => {
    if (still) return;
    const el = videoRefs.current[active];
    if (el) {
      try {
        el.currentTime = 0;
        void el.play();
      } catch {
        /* autoplay guards can throw; the loop/autoplay attrs cover the common path */
      }
    }
  }, [active, still]);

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
    <>
      <div ref={layerRef} className="hero-video-layer" aria-hidden="true">
        <div ref={parallaxRef} className="hero-video-parallax">
          {!still &&
            CLIPS.map((src, i) => {
              const isActive = i === active;
              const isNext = i === (active + 1) % CLIPS.length;
              return (
                <video
                  key={src}
                  ref={(el) => {
                    videoRefs.current[i] = el;
                  }}
                  className="hero-video"
                  style={{ opacity: isActive ? 1 : 0 }}
                  src={src}
                  poster={POSTER}
                  muted
                  loop
                  playsInline
                  autoPlay={isActive}
                  preload={isActive || isNext ? 'auto' : 'none'}
                />
              );
            })}

          {still && (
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

      {/* Only offered when the video can actually run: under reduced motion or
          on a slow connection there is nothing to pause, just a still frame. */}
      {!reduced && !lightweight && (
        <button
          type="button"
          className="hero-video-toggle"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? t.play : t.pause}
        >
          {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
        </button>
      )}
    </>
  );
}
