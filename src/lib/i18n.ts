import { siteConfig } from './siteConfig';
import { siteConfigEs } from './siteConfig.es';

export type Locale = 'en' | 'es';
export const locales: Locale[] = ['en', 'es'];
export const defaultLocale: Locale = 'en';

export function getSiteConfig(locale: Locale) {
  return locale === 'es' ? siteConfigEs : siteConfig;
}

/** Prefix an already-locale-agnostic internal path (e.g. "/services/") with the current locale. */
export function localizedHref(locale: Locale, path: string): string {
  if (path === '/') return `/${locale}/`;
  return `/${locale}${path}`;
}

/** Swap the locale segment of the current pathname, preserving the rest of the path. */
export function swapLocale(pathname: string, targetLocale: Locale): string {
  const swapped = pathname.replace(/^\/(en|es)(\/|$)/, `/${targetLocale}$2`);
  return swapped.endsWith('/') ? swapped : `${swapped}/`;
}
