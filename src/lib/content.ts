/**
 * Resolve schedule-driven content (events, news, notices) into concrete dates.
 *
 * Everything here runs at build time against BUILD_DATE. Keep these functions
 * out of client components: the resolved dates must be baked into the exported
 * HTML, not recomputed in a browser whose clock may have crossed midnight
 * relative to the build machine.
 */
import { BUILD_DATE } from './buildDate';
import { nextDates, previousDates, quarterOf, toISO, yearOf } from './schedule';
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

/** A holiday on a Saturday is taken on Friday, and one on a Sunday on Monday. */
function observedOn(iso: string, observed?: boolean): Date {
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  if (observed && date.getDay() === 6) date.setDate(date.getDate() - 1);
  if (observed && date.getDay() === 0) date.setDate(date.getDate() + 1);
  return date;
}

/**
 * Days with no events: every office closure, Christmas Eve, New Year's Eve and the
 * Friday after Thanksgiving. Without this, "last Friday of the month" puts a housing
 * workshop on Christmas Day.
 */
function quietDays(locale: Locale, now: Date): Set<string> {
  const days = new Set<string>();
  for (const c of getSiteConfig(locale).closures) {
    for (const iso of [...previousDates(c.schedule, now, 2), ...nextDates(c.schedule, now, 2)]) {
      const day = observedOn(iso, c.observed);
      days.add(iso).add(toISO(day));
      if (c.id === 'christmas' || c.id === 'new-year') {
        const [y, m, d] = iso.split('-').map(Number);
        days.add(toISO(new Date(y, m - 1, d - 1)));
      }
      if (c.id === 'thanksgiving') {
        day.setDate(day.getDate() + 1);
        days.add(toISO(day));
      }
    }
  }
  return days;
}

/**
 * Upcoming events, soonest first.
 *
 * Each event is expanded to several future occurrences before sorting, so the
 * listing reads as a calendar (this month's clinic, then next month's) rather
 * than one row per event type. Occurrences today still count as upcoming.
 */
export function upcomingEvents(locale: Locale, limit?: number, now: Date = BUILD_DATE): ResolvedEvent[] {
  const { events } = getSiteConfig(locale);
  const quiet = quietDays(locale, now);
  const all = events.flatMap((e) =>
    nextDates(e.schedule, now, HORIZON + 1)
      .filter((date) => !quiet.has(date))
      .slice(0, HORIZON)
      .map((date) => ({ ...e, date })),
  );
  all.sort((a, b) => a.date.localeCompare(b.date));
  return typeof limit === 'number' ? all.slice(0, limit) : all;
}

/** The most recently held occurrences, newest first. */
export function pastEvents(locale: Locale, limit = 3, now: Date = BUILD_DATE): ResolvedEvent[] {
  const { events } = getSiteConfig(locale);
  const quiet = quietDays(locale, now);
  const all = events.flatMap((e) =>
    previousDates(e.schedule, now, 3)
      .filter((date) => !quiet.has(date))
      .slice(0, 2)
      .map((date) => ({ ...e, date })),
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

export type ResolvedClosure = { id: string; name: string; date: string };

/** How far ahead a closure starts showing as a site-wide alert. */
const CLOSURE_NOTICE_DAYS = 14;

/**
 * The next office closure inside the notice window, or null.
 *
 * `observed` holidays that land on a weekend move to the nearest weekday
 * (Saturday to Friday, Sunday to Monday), the same way federal holidays are
 * observed. The window is measured from BUILD_DATE; the alert also carries the
 * date so a client-side check can hide it once the day has passed, since the
 * weekly rebuild can leave it up for a few days after.
 */
export function upcomingClosure(locale: Locale, now: Date = BUILD_DATE): ResolvedClosure | null {
  const { closures } = getSiteConfig(locale);
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const limit = new Date(today);
  limit.setDate(limit.getDate() + CLOSURE_NOTICE_DAYS);

  const found = closures
    .flatMap((c) => {
      // Look a few days back too, so an observed Friday for a Saturday holiday
      // is still found when the build runs on that Friday.
      const from = new Date(today);
      from.setDate(from.getDate() - 3);
      return nextDates(c.schedule, from, 2).map((iso) => {
        return { id: c.id, name: c.name, date: observedOn(iso, c.observed) };
      });
    })
    .filter((c) => c.date >= today && c.date <= limit)
    .sort((a, b) => a.date.getTime() - b.date.getTime());

  const first = found[0];
  return first ? { id: first.id, name: first.name, date: toISO(first.date) } : null;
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
