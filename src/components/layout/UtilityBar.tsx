'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Languages, Phone } from 'lucide-react';
import { getSiteConfig, localizedHref, swapLocale } from '@/lib/i18n';
import { useLocale } from '@/components/ui/LocaleProvider';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import CrisisLineDialog from './CrisisLineDialog';

const copy = {
  en: {
    label: 'Site tools',
    demo: 'Sample website. A fictional organization, not affiliated with the VA.',
    contact: 'Contact us',
    langLabel: 'Español',
    langAria: 'Ver este sitio en español',
  },
  es: {
    label: 'Herramientas del sitio',
    demo: 'Sitio web de muestra. Organización ficticia, sin afiliación con el VA.',
    contact: 'Contáctenos',
    langLabel: 'English',
    langAria: 'View this site in English',
  },
} as const;

/**
 * Thin bar above the main header, the VA.gov / USWDS layout: the Veterans
 * Crisis Line button, phone, contact, language and theme. It scrolls away
 * with the page; the navbar below it is the sticky part.
 *
 * The demo disclaimer lives here on wide screens and in the footer on every
 * screen, so nobody mistakes a site built to look like VA.gov for a real
 * agency.
 */
export default function UtilityBar() {
  const locale = useLocale();
  const pathname = usePathname();
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];
  const otherLocale = locale === 'es' ? 'en' : 'es';

  return (
    <div className="utility-bar">
      <div className="utility-inner" role="region" aria-label={t.label}>
        <p className="utility-demo">{t.demo}</p>
        <div className="utility-actions">
          <CrisisLineDialog />
          <a href={`tel:${siteConfig.phoneHref}`} className="utility-link utility-wide">
            <Phone size={14} aria-hidden="true" /> {siteConfig.phone}
          </a>
          <Link href={localizedHref(locale, '/contact/')} className="utility-link utility-wide">
            {t.contact}
          </Link>
          <Link
            href={swapLocale(pathname, otherLocale)}
            hrefLang={otherLocale}
            lang={otherLocale}
            className="utility-link"
            aria-label={t.langAria}
          >
            <Languages size={15} aria-hidden="true" />
            <span className="utility-lang-label">{t.langLabel}</span>
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
