import Link from 'next/link';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { responsiveImage } from '@/lib/images';
import LivingPhoto from '@/components/living/LivingPhoto';
import StillButton from '@/components/living/StillButton';
import { Phone, ArrowRight } from 'lucide-react';

const copy = {
  en: { h1: 'Free help for veterans and military families', cta: 'Get help today', call: 'Call' },
  es: { h1: 'Ayuda gratuita para veteranos y familias militares', cta: 'Obtener ayuda hoy', call: 'Llame al' },
} as const;

/**
 * The hero is one still picture: a ridge at dusk, with a lantern-lit path to the top
 * and a cabin halfway with its lights on. The Trail section further down walks the
 * same picture step by step. The picture is decorative
 * (the words say everything), and it is the LCP image, so it loads eagerly.
 *
 * Phones get their own crop below the buttons, so the two ways to reach us are
 * on the first screen. A few seconds after loading, the lanterns flicker and the
 * cloud in the valley drifts (src/components/living/), until "Pause motion".
 */
export default function Hero({ locale }: { locale: Locale }) {
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];
  const wide = responsiveImage('/images/trail-night.webp');
  const phone = responsiveImage('/images/trail-night-phone.webp');

  return (
    <section className="hero on-navy" aria-labelledby="hero-heading">
      {/* Moved into <head>, so the picture starts downloading with the page. */}
      <link rel="preload" as="image" media="(max-width: 767px)" imageSrcSet={phone.srcSet} imageSizes="100vw" fetchPriority="high" />
      <link rel="preload" as="image" media="(min-width: 768px)" imageSrcSet={wide.srcSet} imageSizes="100vw" fetchPriority="high" />
      <div className="hero-pic">
        <picture>
          <source media="(max-width: 767px)" srcSet={phone.srcSet} sizes="100vw" />
          <img src={wide.src} srcSet={wide.srcSet} sizes="100vw" width={wide.width} height={wide.height} alt="" fetchPriority="high" decoding="async" />
        </picture>
        <LivingPhoto scene="ridge" />
      </div>
      <div className="section-inner hero-words">
        <h1 id="hero-heading">{t.h1}</h1>
        <p>{siteConfig.mission}</p>
        <div className="btn-row">
          <Link href={localizedHref(locale, '/contact/')} className="btn-primary">
            {t.cta} <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <a href={`tel:${siteConfig.phoneHref}`} className="btn-secondary">
            <Phone size={18} aria-hidden="true" /> {t.call} {siteConfig.phone}
          </a>
        </div>
      </div>
      <StillButton locale={locale} className="hero-still" />
    </section>
  );
}
