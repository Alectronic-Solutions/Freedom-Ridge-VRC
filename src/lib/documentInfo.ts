import { documentFile } from './documents';

/**
 * File size and page count of a PDF, read from the file itself while the site is being built.
 *
 * Federal plain-language and Section 508 guidance asks that a link to a
 * download say what it is and how big it is, so nobody on a slow phone plan
 * opens a large file by surprise. Each page object is a "/Type /Page" entry,
 * as opposed to "/Pages".
 */
export function documentInfo(publicPath: string): { size: string; pages: number } {
  const file = documentFile(publicPath);
  const pages = (Buffer.from(file).toString('latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length || 1;
  return { size: `${Math.max(1, Math.round(file.length / 1024))} KB`, pages };
}
