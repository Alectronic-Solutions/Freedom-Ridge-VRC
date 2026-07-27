import type { Locale } from './i18n';

const intlLocale: Record<Locale, string> = { en: 'en-US', es: 'es-MX' };

/** Format an ISO date (YYYY-MM-DD) as a readable date, timezone-safe. */
export function formatEventDate(iso: string, locale: Locale = 'en'): string {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString(intlLocale[locale], {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export function eventDateParts(iso: string, locale: Locale = 'en'): { month: string; day: string } {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return {
    month: date.toLocaleDateString(intlLocale[locale], { month: 'short' }).toUpperCase(),
    day: String(d),
  };
}
