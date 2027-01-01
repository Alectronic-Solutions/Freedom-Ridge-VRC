import { getSiteConfig, type Locale } from '@/lib/i18n';
import { responsiveImage } from '@/lib/images';
import StillButton from '@/components/living/StillButton';
import TrailLoader from './TrailLoader';

const copy = {
  en: { heading: 'Four steps, with someone beside you', intro: 'You make the first call. We walk the rest with you, one step at a time.' },
  es: { heading: 'Cuatro pasos, con alguien a su lado', intro: 'Usted hace la primera llamada. El resto lo recorremos con usted, paso a paso.' },
} as const;

/** One picture for each step in siteConfig.process, in order. */
const stills = ['/images/trail-1.webp', '/images/trail-2.webp', '/images/trail-3.webp', '/images/trail-4.webp'];

/**
 * How getting help works, told as a walk up the ridge. From 900px one picture
 * is pinned and the camera climbs the lit path from stop to stop as the page scrolls.
 * Phones and small tablets get one still above each step, and no scroll script.
 * With no script or with reduced motion, every step still has its own picture.
 */
export default function Trail({ locale }: { locale: Locale }) {
  const { process } = getSiteConfig(locale);
  const t = copy[locale];
  return (
    <section className="trail" aria-labelledby="trail-heading" data-trail>
      <div className="section-inner trail-head">
        <h2 id="trail-heading">{t.heading}</h2>
        <p>{t.intro}</p>
      </div>
      <div className="trail-walk">
        <div className="trail-stage" data-trail-stage aria-hidden="true">
          <canvas />
          <canvas data-living />
        </div>
        <ol className="trail-stops" role="list">
          {process.map((p, i) => {
            const pic = responsiveImage(stills[i]);
            return (
              <li key={p.step} className="trail-stop" data-trail-stop>
                <img src={pic.src} srcSet={pic.srcSet} sizes="(min-width: 600px) 50vw, 100vw" width={pic.width} height={pic.height} alt="" loading="lazy" decoding="async" />
                <div className="section-inner">
                  <div className="trail-words">
                    <h3>
                      <span className="trail-num">{i + 1}</span> {p.title}
                    </h3>
                    <p>{p.description}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        <div className="trail-still">
          <StillButton locale={locale} />
        </div>
      </div>
      <TrailLoader />
    </section>
  );
}
