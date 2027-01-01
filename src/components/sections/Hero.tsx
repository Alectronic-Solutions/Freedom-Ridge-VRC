import Link from 'next/link';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { responsiveImage } from '@/lib/images';
import { asset } from '@/lib/asset';
import HeroVideo from '@/components/living/HeroVideo';
import StillButton from '@/components/living/StillButton';
import { Phone, ArrowRight } from 'lucide-react';

const copy = {
  en: { h1: 'Free help for veterans and military families', cta: 'Get help today', call: 'Call' },
  es: { h1: 'Ayuda gratuita para veteranos y familias militares', cta: 'Obtener ayuda hoy', call: 'Llame al' },
} as const;

/**
 * The hero is a film of the flag at full staff (Alec asked on 2027-01-01 for
 * video back in the openings). The page paints with a still of its first frame, which is
 * the LCP image, and the film follows once everything has loaded. It is decorative: the
 * words say everything. The walk up the ridge starts further down, in Trail.
 *
 * Phones and tablets get the film below the buttons, so the two ways to reach us are on the
 * first screen. "Pause motion" stops it (src/components/living/HeroVideo.tsx).
 */
export default function Hero({ locale }: { locale: Locale }) {
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];
  const wide = responsiveImage('/images/hero-film.webp');
  const phone = responsiveImage('/images/hero-film-phone.webp');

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
        <HeroVideo src={asset('/videos/hero')} />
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
