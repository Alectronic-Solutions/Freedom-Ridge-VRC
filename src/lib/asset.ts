/**
 * Prefix a public/ path with the deployment basePath.
 *
 * Next rewrites basePath for next/link, next/image and _next/* only. Anything
 * we reference by hand — a raw <img src>, a CSS background-image, a <video>
 * source, a favicon — has to be prefixed here or it 404s on the GitHub Pages
 * project site (where basePath is /Freedom-Ridge-VRC) while working fine at
 * the root in dev. That mismatch is exactly why this lives in one place.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function asset(path: string): string {
  if (!path.startsWith('/')) return path;
  return `${BASE_PATH}${path}`;
}
