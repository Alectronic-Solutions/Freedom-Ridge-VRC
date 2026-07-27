'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { Phone, ArrowRight } from 'lucide-react';
import HeroVideoBackground from './HeroVideoBackground';

const CREAM = '#F4EFE3';
const CREAM_MUTED = '#C3CDDF';
const RED = '#EA6A5C'; // lighter heritage red, readable on the navy field

const copy = {
  en: { eyebrow: (year: number) => `Free, confidential, veteran-led since ${year}`, h1: 'Every veteran deserves', cta: 'Get help today', call: 'Call' },
  es: { eyebrow: (year: number) => `Gratuito, confidencial, dirigido por veteranos desde ${year}`, h1: 'Todo veterano merece', cta: 'Obtener ayuda hoy', call: 'Llame al' },
} as const;

function Star({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2l2.9 6.06 6.66.82-4.9 4.54 1.28 6.58L12 17.3l-5.94 3.5 1.28-6.58-4.9-4.54 6.66-.82L12 2Z" />
    </svg>
  );
}

/**
 * Full-bleed video hero: HeroVideoBackground fills the whole section behind
 * the copy, with its own navy scrim keeping cream text readable over any
 * frame of the footage. This is the one full-bleed navy/video moment above
 * the fold; the closing CTASection is the other deliberately-heavy navy
 * block further down the page.
 */
export default function Hero({ locale }: { locale: Locale }) {
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];
  const phrases = siteConfig.heroPhrases;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % phrases.length), 2600);
    return () => clearInterval(id);
  }, [phrases.length]);

  return (
    <section
      className="field-navy on-navy"
      aria-labelledby="hero-heading"
      style={{ position: 'relative', padding: 'clamp(60px, 10vw, 84px) var(--gutter) clamp(56px, 9vw, 76px)', overflow: 'hidden' }}
    >
      <HeroVideoBackground />
      <div className="section-inner" style={{ position: 'relative', zIndex: 1 }}>
        {/* Eyebrow with stars */}
        <p style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 22 }}>
          <span className="stars-row" style={{ color: RED }} aria-hidden="true">
            <Star size={15} />
            <Star size={15} />
            <Star size={15} />
          </span>
          <span
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: CREAM_MUTED,
            }}
          >
            {t.eyebrow(siteConfig.founded)}
          </span>
        </p>

        <h1
          id="hero-heading"
          style={{ fontSize: 'clamp(2.6rem, 6.4vw, 4.6rem)', fontWeight: 700, lineHeight: 1.02, maxWidth: 900, color: CREAM, marginBottom: 6 }}
        >
          {t.h1}
        </h1>
        {/* Every phrase is stacked in one grid cell, so the box is always as tall
            as the LONGEST phrase and never changes height. Reserving a single
            line was fine at desktop widths, but on a phone the longer phrases
            wrap to two lines and the whole page below jumped every 2.6s. */}
        <p aria-hidden="true" className="hero-rotator">
          {phrases.map((phrase, i) => (
            <span key={phrase} className="hero-rotator-line" data-active={i === index ? 'true' : 'false'}>
              {phrase}
            </span>
          ))}
        </p>
        <span className="sr-only">
          {t.h1} {phrases.join(' ')}
        </span>

        {/* Red rule */}
        <div aria-hidden="true" style={{ width: 88, height: 4, background: RED, marginBottom: 26 }} />

        <p style={{ fontSize: 19, color: CREAM_MUTED, maxWidth: 640, marginBottom: 34, lineHeight: 1.65 }}>
          {siteConfig.mission}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginBottom: 44 }}>
          <Link href={localizedHref(locale, '/contact/')} className="btn-primary">
            {t.cta} <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a href={`tel:${siteConfig.phoneHref}`} className="btn-secondary">
            <Phone size={18} aria-hidden="true" /> {t.call} {siteConfig.phone}
          </a>
        </div>

        {/* Stat row split by red ticks (reflows 4-up -> 2-up on mobile) */}
        <dl className="hero-stats">
          {siteConfig.stats.map((s) => (
            <div key={s.label}>
              <dt style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(25px, 6vw, 32px)', fontWeight: 700, color: CREAM }}>
                {s.value}
              </dt>
              <dd style={{ fontSize: 14, color: CREAM_MUTED, margin: 0 }}>{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
