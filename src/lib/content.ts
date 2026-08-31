/**
 * Resolve schedule-driven content (events, news, notices) into concrete dates.
 *
 * Everything here runs at build time against BUILD_DATE. Keep these functions
 * out of client components: the resolved dates must be baked into the exported
 * HTML, not recomputed in a browser whose clock may have crossed midnight
 * relative to the build machine.
 */
import { BUILD_DATE } from './buildDate';
import { nextDates, previousDates, quarterOf, yearOf } from './schedule';
import { getSiteConfig, type Locale } from './i18n';
import type { SiteConfig } from './siteConfig';
import { monthName } from './format';

type EventDef = SiteConfig['events'][number];
type NewsDef = SiteConfig['news'][number];
type NoticeDef = SiteConfig['notices'][number];

export type ResolvedEvent = EventDef & { date: string };
export type ResolvedNews = NewsDef & { date: string };
export type ResolvedNotice = Omit<NoticeDef, 'title'> & { date: string; title: string };

/** How many future occurrences of each recurring event to consider. */
const HORIZON = 4;

/**
 * Upcoming events, soonest first.
 *
 * Each event is expanded to several future occurrences before sorting, so the
 * listing reads as a calendar (this month's clinic, then next month's) rather
 * than one row per event type. Occurrences today still count as upcoming.
 */
export function upcomingEvents(locale: Locale, limit?: number, now: Date = BUILD_DATE): ResolvedEvent[] {
  const { events } = getSiteConfig(locale);
  const all = events.flatMap((e) =>
    nextDates(e.schedule, now, HORIZON).map((date) => ({ ...e, date })),
  );
  all.sort((a, b) => a.date.localeCompare(b.date));
  return typeof limit === 'number' ? all.slice(0, limit) : all;
}

/** The most recently held occurrences, newest first. */
export function pastEvents(locale: Locale, limit = 3, now: Date = BUILD_DATE): ResolvedEvent[] {
  const { events } = getSiteConfig(locale);
  const all = events.flatMap((e) =>
    previousDates(e.schedule, now, 2).map((date) => ({ ...e, date })),
  );
  all.sort((a, b) => b.date.localeCompare(a.date));
  return all.slice(0, limit);
}

/** Every event category present in the config, in first-seen order. */
export function eventCategories(locale: Locale): string[] {
  return [...new Set(getSiteConfig(locale).events.map((e) => e.category))];
}

/** News stories, newest first. Relative schedules keep the top story recent. */
export function resolvedNews(locale: Locale, limit?: number, now: Date = BUILD_DATE): ResolvedNews[] {
  const { news } = getSiteConfig(locale);
  const all = news.map((n) => {
    // A relative rule in the past has no future occurrence, so fall back to the
    // next one. Either way each story resolves to exactly one date.
    const past = previousDates(n.schedule, now, 1);
    const [date] = past.length ? past : nextDates(n.schedule, now, 1);
    return { ...n, date };
  });
  all.sort((a, b) => b.date.localeCompare(a.date));
  return typeof limit === 'number' ? all.slice(0, limit) : all;
}

export function newsBySlug(locale: Locale, slug: string, now: Date = BUILD_DATE): ResolvedNews | undefined {
  return resolvedNews(locale, undefined, now).find((n) => n.slug === slug);
}

/**
 * Public notices with their dates resolved and title placeholders filled.
 *
 * {q}, {y}, and {month} come from the resolved date, so a quarterly agenda
 * names its own quarter and nobody has to retitle it four times a year. The
 * placeholders sit inside the localized string, which lets Spanish put the
 * quarter and year where its own grammar wants them.
 */
export function resolvedNotices(locale: Locale, now: Date = BUILD_DATE): ResolvedNotice[] {
  const { notices } = getSiteConfig(locale);
  return notices
    .map((n) => {
      const [date] =
        n.when === 'next' ? nextDates(n.schedule, now, 1) : previousDates(n.schedule, now, 1);
      if (!date) return null;
      const title = n.title
        .replace('{q}', String(quarterOf(date)))
        .replace('{y}', String(yearOf(date)))
        .replace('{month}', monthName(date, locale));
      return { ...n, date, title };
    })
    .filter((n): n is ResolvedNotice => n !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}
