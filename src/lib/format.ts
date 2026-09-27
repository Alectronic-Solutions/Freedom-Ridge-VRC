import type { Locale } from './i18n';

const intlLocale: Record<Locale, string> = { en: 'en-US', es: 'es-MX' };

/** Split an ISO date (YYYY-MM-DD) into a local-time Date, timezone-safe. */
function parseISO(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** Keep month and day on one line: "November\u00A011", "11\u00A0de\u00A0noviembre". */
function glue(date: string): string {
  return date
    .replace(/(\p{L}+) (\d{1,2})\b/u, '$1\u00A0$2')
    .replace(/(\d{1,2}) de (\p{L}+)/u, '$1\u00A0de\u00A0$2');
}

/** Format an ISO date (YYYY-MM-DD) as a readable date, timezone-safe. */
export function formatEventDate(iso: string, locale: Locale = 'en'): string {
  return glue(parseISO(iso).toLocaleDateString(intlLocale[locale], {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }));
}

/** Full weekday and date ("Wednesday, November 11, 2026"), for closure alerts. */
export function formatFullDate(iso: string, locale: Locale = 'en'): string {
  return glue(parseISO(iso).toLocaleDateString(intlLocale[locale], {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }));
}

/** Longer form without the weekday, for article bylines and notices. */
export function formatLongDate(iso: string, locale: Locale = 'en'): string {
  return glue(parseISO(iso).toLocaleDateString(intlLocale[locale], {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }));
}

/** The localized month name alone, used to fill {month} in notice titles. */
export function monthName(iso: string, locale: Locale = 'en'): string {
  return parseISO(iso).toLocaleDateString(intlLocale[locale], { month: 'long' });
}

export function eventDateParts(iso: string, locale: Locale = 'en'): { month: string; day: string } {
  const date = parseISO(iso);
  return {
    month: date.toLocaleDateString(intlLocale[locale], { month: 'short' }).toUpperCase(),
    day: String(date.getDate()),
  };
}
