import { execFileSync } from 'node:child_process';

/**
 * The date a page's source last changed in git, as YYYY-MM-DD, or null.
 *
 * This is the "Last updated" line .gov pages carry. It is content metadata,
 * so it comes from the commit history, never BUILD_DATE: the weekly cron
 * rebuild would otherwise stamp every page as updated every Monday.
 *
 * Runs at build time only (server components). CI needs a full clone
 * (actions/checkout with fetch-depth: 0), or every file reports the date of
 * the single commit a shallow clone contains. A file that has never been
 * committed returns null and the page simply omits the line.
 */
export function lastUpdated(paths: string | string[] | undefined): string | null {
  if (!paths) return null;
  const list = Array.isArray(paths) ? paths : [paths];
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', ...list], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(out) ? out : null;
  } catch {
    return null;
  }
}
