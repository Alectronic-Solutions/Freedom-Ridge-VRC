/**
 * Stamp the correct <html lang> on the Spanish export.
 *
 * Next requires the root layout at src/app/layout.tsx, which sits ABOVE the
 * [locale] segment and therefore has no route params to read. So it renders
 * lang="en" for every page, and LocaleProvider corrects the attribute on
 * mount. That is fine for assistive tech in a live browser and useless for
 * everything that reads the served HTML: crawlers, translation tools, and any
 * screen reader announcing before hydration all saw the Spanish pages declared
 * as English.
 *
 * This rewrites only the lang attribute inside the opening <html> tag of files
 * under out/es/. hrefLang attributes elsewhere in the head are a different
 * attribute and are left alone. <html> already carries suppressHydrationWarning
 * (for the pre-paint theme script), so React does not complain about the
 * attribute differing from what it rendered.
 *
 * Run: node scripts/localize-html-lang.mjs   (wired to `postbuild`)
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const OUT = 'out';
/** Locales whose pages need a lang other than the root layout's default. */
const LOCALES = ['es'];

async function htmlFilesIn(dir) {
  const found = [];
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return found; // locale directory absent, nothing to do
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await htmlFilesIn(full)));
    else if (entry.isFile() && entry.name.endsWith('.html')) found.push(full);
  }
  return found;
}

async function main() {
  let changed = 0;
  let skipped = 0;

  for (const locale of LOCALES) {
    const files = await htmlFilesIn(path.join(OUT, locale));
    for (const file of files) {
      const html = await readFile(file, 'utf8');
      // Anchored to the opening <html> tag so nothing else in the document,
      // including hreflang links and the RSC payload, is touched.
      const next = html.replace(
        /<html([^>]*?)\slang="[^"]*"/i,
        (_m, attrs) => `<html${attrs} lang="${locale}"`,
      );
      if (next === html) {
        skipped += 1;
        continue;
      }
      await writeFile(file, next, 'utf8');
      changed += 1;
    }
  }

  console.log(`localize-html-lang: ${changed} file(s) stamped, ${skipped} unchanged`);
  if (changed === 0 && skipped === 0) {
    console.warn('localize-html-lang: no localized HTML found. Did the export run?');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
