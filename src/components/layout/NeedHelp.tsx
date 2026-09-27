import Link from 'next/link';
import { Phone, MapPin, LifeBuoy } from 'lucide-react';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import PostalAddress from '@/components/ui/PostalAddress';

const copy = {
  en: {
    heading: 'Need help?',
    call: 'Call us',
    callNote: 'Free and confidential.',
    visit: 'Visit us',
    visitNote: 'Walk in during office hours. No appointment needed for intake.',
    directions: 'Hours and directions',
    crisis: 'In crisis?',
    crisisNote: 'Veterans Crisis Line, 24/7:',
    dial: 'dial',
    orText: 'or text',
  },
  es: {
    heading: '¿Necesita ayuda?',
    call: 'Llámenos',
    callNote: 'Gratis y confidencial.',
    visit: 'Visítenos',
    visitNote: 'Venga en horario de oficina. No necesita cita para la admisión.',
    directions: 'Horario y cómo llegar',
    crisis: '¿En crisis?',
    crisisNote: 'Línea de Crisis para Veteranos, las 24 horas:',
    dial: 'marque el',
    orText: 'o envíe un texto al',
  },
} as const;

/**
 * The same help block, in the same place, on every page. That consistency is
 * what WCAG 2.2 SC 3.2.6 (Consistent Help) asks for, and it is the "Need
 * help?" block VA.gov puts at the foot of its content pages.
 */
export default function NeedHelp({ locale }: { locale: Locale }) {
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];
  const { crisisLine } = siteConfig;
  return (
    <section className="need-help" aria-labelledby="need-help-heading">
      <div className="section-inner">
        <h2 id="need-help-heading" className="need-help-heading">{t.heading}</h2>
        <div className="need-help-grid">
          <div className="need-help-item">
            <Phone size={20} aria-hidden="true" className="need-help-icon" />
            <div>
              <h3>{t.call}</h3>
              <p>
                <a href={`tel:${siteConfig.phoneHref}`} className="need-help-strong">{siteConfig.phone}</a>
              </p>
              <p>{t.callNote}</p>
              {/* Weekday hours straight from siteConfig, so there is one source. */}
              {/* One line per entry. Spanish times already end in "p. m.", so
                  only add a period when the time does not have one. */}
              {siteConfig.hours.slice(0, 2).map((h) => (
                <p key={h.day}>{`${h.day}, ${h.time}`}{h.time.endsWith('.') ? '' : '.'}</p>
              ))}
            </div>
          </div>
          <div className="need-help-item">
            <MapPin size={20} aria-hidden="true" className="need-help-icon" />
            <div>
              <h3>{t.visit}</h3>
              <PostalAddress address={siteConfig.address} />
              <p>
                {t.visitNote}{' '}
                <Link href={localizedHref(locale, '/contact/')} className="prose-link">{t.directions}</Link>
              </p>
            </div>
          </div>
          <div className="need-help-item need-help-crisis">
            <LifeBuoy size={20} aria-hidden="true" className="need-help-icon" />
            <div>
              <h3>{t.crisis}</h3>
              <p>
                {t.crisisNote} {t.dial}{' '}
                <span className="nowrap">
                  <a href={`tel:${crisisLine.callHref}`} className="need-help-strong">{crisisLine.call}</a>{' '}
                  {crisisLine.callNote},
                </span>{' '}
                <span className="nowrap">
                  {t.orText}{' '}
                  <a href={`sms:${crisisLine.text}`} className="need-help-strong">{crisisLine.text}</a>.
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
