import { readFileSync, statSync } from 'node:fs';
import path from 'node:path';

/**
 * File size and page count for a document under public/, read at build time.
 *
 * Federal plain-language and Section 508 guidance asks that a link to a
 * download say what it is and how big it is, so nobody on a slow phone plan
 * opens a large file by surprise. Page count is read from the PDF itself
 * (each page object is a "/Type /Page" entry, as opposed to "/Pages").
 */
export function documentInfo(publicPath: string): { size: string; pages: number } {
  const file = path.join(process.cwd(), 'public', publicPath);
  const bytes = statSync(file).size;
  const size = bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  const body = readFileSync(file, 'latin1');
  const pages = (body.match(/\/Type\s*\/Page(?!s)/g) ?? []).length || 1;
  return { size, pages };
}
