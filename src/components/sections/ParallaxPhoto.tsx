'use client';

import { useEffect, useRef, useState } from 'react';

export type ParallaxPhotoProps = {
  /** Responsive sources, built server-side by responsiveImage(). */
  src: string;
  srcSet?: string;
  /** Intrinsic dimensions, so the browser knows the aspect ratio up front. */
  width?: number;
  height?: number;
  /** CSS object-position for the crop, e.g. "45% 90%". */
  position?: string;
  /** Scrim color. Defaults to the navy field. */
  scrim?: string;
  scrimOpacity?: number;
  /** Fraction of scroll speed the photo travels at. */
  factor?: number;
  /** Above the fold: skip lazy-loading and hint the LCP image. */
  priority?: boolean;
};

/**
 * Faded photo backdrop that drifts slower than the page as its section scrolls.
 *
 * Replaces four near-identical copies (CTABackground, EventsBackground,
 * ProcessBackground, PageHeroBackground) that differed only in image, scrim and
 * factor. Two things changed beyond the dedupe:
 *
 * 1. It renders a real <img srcset> rather than a CSS background-image. CSS
 *    image-set() only takes x-descriptors, so it cannot select on viewport
 *    width; an <img> can, which is the whole point of the variant ladder.
 * 2. The scroll listener is gated on an IntersectionObserver and skipped
 *    entirely on coarse pointers. Previously every instance ran a
 *    getBoundingClientRect() plus a style write on every frame for the life of
 *    the page, on-screen or not. A service detail page mounts three of these,
 *    and on iOS the deferred scroll events made the drift visibly lag anyway.
 */
export default function ParallaxPhoto({
  src,
  srcSet,
  width,
  height,
  position = 'center',
  scrim = 'var(--flag-navy)',
  scrimOpacity = 0.82,
  factor = 0.2,
  priority = false,
}: ParallaxPhotoProps) {
  // Assume no motion until the media queries confirm otherwise, so the first
  // paint (and the static export) never carries a transform.
  const [animate, setAnimate] = useState(false);
  const layerRef = useRef<HTMLDivElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarse = window.matchMedia('(pointer: coarse)');
    const sync = () => setAnimate(!reduce.matches && !coarse.matches);
    sync();
    reduce.addEventListener('change', sync);
    coarse.addEventListener('change', sync);
    return () => {
      reduce.removeEventListener('change', sync);
      coarse.removeEventListener('change', sync);
    };
  }, []);

  useEffect(() => {
    const outer = layerRef.current;
    const inner = parallaxRef.current;
    if (!outer || !inner) return;

    if (!animate || factor === 0) {
      inner.style.transform = '';
      inner.style.willChange = '';
      return;
    }

    let raf = 0;
    let listening = false;

    const update = () => {
      raf = 0;
      const rect = outer.getBoundingClientRect();
      const headroom = rect.height * 0.2; // matches the oversized layer in CSS
      const offset = Math.min(Math.max(-rect.top, 0) * factor, headroom);
      inner.style.transform = `translate3d(0, ${offset}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    // Only listen while the layer is near the viewport, and only promote it to
    // its own compositor layer for that window. A permanent will-change on a
    // full-bleed photo is real GPU memory on a low-end phone.
    const attach = (on: boolean) => {
      if (on === listening) return;
      listening = on;
      if (on) {
        inner.style.willChange = 'transform';
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        update();
      } else {
        inner.style.willChange = '';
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
    io.observe(outer);

    return () => {
      io.disconnect();
      attach(false);
    };
  }, [animate, factor]);

  return (
    <div ref={layerRef} className="pp-layer" aria-hidden="true">
      <div ref={parallaxRef} className="pp-parallax">
        {/* next/image cannot help here: output: 'export' forces
            images.unoptimized, so it would emit this same tag minus the srcset
            we generate at build time. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="pp-img"
          src={src}
          srcSet={srcSet || undefined}
          // The trail close-ups are wide, and a phone shows only the middle of one.
          sizes={src.includes('/trail-') ? '(max-width: 767px) 170vw, 100vw' : '100vw'}
          width={width || undefined}
          height={height || undefined}
          alt=""
          decoding="async"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          style={{ objectPosition: position }}
        />
      </div>
      <div className="pp-scrim" style={{ background: scrim, opacity: scrimOpacity }} />
    </div>
  );
}
