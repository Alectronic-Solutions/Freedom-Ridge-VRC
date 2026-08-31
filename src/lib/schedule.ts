/**
 * Build-time date resolution for recurring content.
 *
 * The site is a static export, so every date it shows is frozen at build time.
 * Hardcoding ISO dates in siteConfig meant the homepage kept advertising a job
 * fair that had already happened. Instead, dated content declares the RULE it
 * repeats on ("second Wednesday of every month") and the concrete date is
 * computed against the build date, so a rebuild always lands the schedule in
 * the future without anyone editing content.
 *
 * A weekly cron in .github/workflows/deploy.yml rebuilds the site so those
 * dates keep rolling even when nobody pushes.
 *
 * All arithmetic runs in local time and is serialized with toISO() rather than
 * Date#toISOString(), which converts to UTC first and would shift a date across
 * midnight for anyone west of Greenwich.
 */

export type Recurrence =
  /**
   * The `nth` weekday of a month. Use nth: -1 for "last". `interval` repeats
   * every N months (3 = quarterly) counted from `anchorMonth` (0-indexed), so
   * a quarterly rule stays pinned to the same months year over year instead of
   * drifting with the build date.
   */
  | { kind: 'monthly'; nth: number; weekday: number; interval?: number; anchorMonth?: number }
  /** A fixed calendar day each year. `month` is 1-indexed to match how it reads in config. */
  | { kind: 'annual'; month: number; day: number }
  /** A one-off pinned a fixed distance from the build date. Keeps demo content fresh. */
  | { kind: 'relative'; daysAgo?: number; daysAhead?: number };

/** How many months of candidates to generate on each side of the build date. */
const WINDOW_MONTHS = 30;

export function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/** Serialize as YYYY-MM-DD in LOCAL time. See the note above about toISOString. */
export function toISO(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/**
 * The nth `weekday` of a given month, or null when the month is too short to
 * contain it (a 5th Friday does not exist every month). nth: -1 means last.
 */
function nthWeekdayOf(year: number, month: number, nth: number, weekday: number): Date | null {
  if (nth < 0) {
    const last = new Date(year, month + 1, 0);
    const back = (last.getDay() - weekday + 7) % 7;
    return new Date(year, month, last.getDate() - back);
  }
  const first = new Date(year, month, 1);
  const forward = (weekday - first.getDay() + 7) % 7;
  const day = 1 + forward + (nth - 1) * 7;
  const candidate = new Date(year, month, day);
  // Rolled into the next month, so this month has no nth weekday.
  return candidate.getMonth() === month ? candidate : null;
}

/** Every occurrence of `rule` within the window around `from`, ascending. */
function candidates(rule: Recurrence, from: Date): Date[] {
  const out: Date[] = [];

  if (rule.kind === 'monthly') {
    const interval = rule.interval ?? 1;
    const anchor = rule.anchorMonth ?? 0;
    const base = from.getFullYear() * 12 + from.getMonth();
    for (let k = -WINDOW_MONTHS; k <= WINDOW_MONTHS; k += 1) {
      const abs = base + k;
      const year = Math.floor(abs / 12);
      const month = abs % 12;
      // Anchored modulo, so quarterly means Feb/May/Aug/Nov forever rather
      // than "every third month counting from whenever this build ran".
      if ((((month - anchor) % interval) + interval) % interval !== 0) continue;
      const d = nthWeekdayOf(year, month, rule.nth, rule.weekday);
      if (d) out.push(d);
    }
  } else if (rule.kind === 'annual') {
    for (let k = -3; k <= 3; k += 1) {
      out.push(new Date(from.getFullYear() + k, rule.month - 1, rule.day));
    }
  } else {
    const d = startOfDay(from);
    d.setDate(d.getDate() + (rule.daysAhead ?? 0) - (rule.daysAgo ?? 0));
    out.push(d);
  }

  return out.sort((a, b) => a.getTime() - b.getTime());
}

/**
 * The next `count` occurrences on or after `from`.
 *
 * "On or after", not "after": an event happening today is still upcoming until
 * the day is over, and dropping it would blank the homepage on exactly the day
 * someone might walk in.
 */
export function nextDates(rule: Recurrence, from: Date, count = 1): string[] {
  const floor = startOfDay(from).getTime();
  return candidates(rule, from)
    .filter((d) => d.getTime() >= floor)
    .slice(0, count)
    .map(toISO);
}

/** The most recent `count` occurrences strictly before `from`, newest first. */
export function previousDates(rule: Recurrence, from: Date, count = 1): string[] {
  const floor = startOfDay(from).getTime();
  const past = candidates(rule, from).filter((d) => d.getTime() < floor);
  return past.slice(-count).reverse().map(toISO);
}

/** Calendar quarter (1-4) of an ISO date. */
export function quarterOf(iso: string): number {
  const month = Number(iso.split('-')[1]);
  return Math.floor((month - 1) / 3) + 1;
}

export function yearOf(iso: string): number {
  return Number(iso.split('-')[0]);
}
