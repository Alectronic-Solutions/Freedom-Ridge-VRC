import formDefinitions from './formDefinitions.json';
import { resolvedNotices, type ResolvedNotice } from './content';
import { getSiteConfig, locales, type Locale } from './i18n';
import { formatLongDate } from './format';
import { noticeText } from './noticeText';
import { makePdf, type PdfBlock, type PdfDocument, type PdfField } from './pdf/pdf';

/**
 * Every PDF the site links to, made while the site is being built, in English and Spanish. The form
 * fields come from formDefinitions.json (the web versions read it too) and the notice dates from the
 * schedule, so a file always matches the page. They follow PDF/UA-1: see src/lib/pdf/pdf.ts.
 */
const words = {
  en: {
    sample: 'Sample document from a made-up organization, not connected to the U.S. Department of Veterans Affairs.',
    page: (page: number, total: number) => `Page ${page} of ${total}`,
    date: 'Date', time: 'Time', place: 'Place', since: 'In effect since',
    signature: 'Signature (type or sign your name)', signHeading: 'Signature',
  },
  es: {
    sample: 'Documento de muestra de una organización ficticia, sin relación con el Departamento de Asuntos de Veteranos.',
    page: (page: number, total: number) => `Página ${page} de ${total}`,
    date: 'Fecha', time: 'Hora', place: 'Lugar', since: 'Vigente desde',
    signature: 'Firma (escriba o firme su nombre)', signHeading: 'Firma',
  },
};

function letter(locale: Locale, title: string, subtitle: string, blocks: PdfBlock[]): PdfDocument {
  const site = getSiteConfig(locale);
  return {
    language: locale,
    title,
    subtitle,
    organization: 'Freedom Ridge Veterans Resource Center',
    contact: ['1450 Sample Address Drive, Suite 200, Sacramento, CA 95814', `${site.phone}, ${site.email}`],
    footer: words[locale].sample,
    pageLabel: words[locale].page,
    colors: { heading: '#14203C', rule: '#9D2528' },
    blocks,
  };
}

type Row = { label?: string; type?: string; options?: string[]; multiple?: boolean }[];
type Definition = { title: string; subtitle: string; footNote: string; sections: { title: string; rows: Row[] }[] };

function form(locale: Locale, slug: string): PdfDocument {
  const definition = (formDefinitions as Record<string, Record<Locale, Definition>>)[slug][locale];
  const blocks: PdfBlock[] = [{ kind: 'text', text: definition.footNote }];
  definition.sections.forEach((section, i) => {
    blocks.push({ kind: 'heading', text: `${i + 1}. ${section.title}` });
    blocks.push({
      kind: 'fields',
      // A "line" is extra writing room under a long answer. The boxes here are already that tall.
      rows: section.rows
        .filter((row) => row[0].type !== 'line')
        .map((row) => row.map((field): PdfField => ({
          label: field.label ?? '',
          type: field.type === 'choice' ? 'choice' : field.type === 'textarea' ? 'area' : 'text',
          options: field.options,
          multiple: field.multiple,
        }))),
    });
  });
  const t = words[locale];
  blocks.push({ kind: 'heading', text: `${definition.sections.length + 1}. ${t.signHeading}` });
  blocks.push({ kind: 'fields', rows: [[{ label: t.signature }, { label: t.date }]] });
  return letter(locale, definition.title, definition.subtitle, blocks);
}

function notice(locale: Locale, item: ResolvedNotice): PdfDocument {
  const t = words[locale];
  const body = noticeText[item.id][locale];
  const rows: [string, string][] = [[body.time ? t.date : t.since, formatLongDate(item.date, locale)]];
  if (body.time) rows.push([t.time, body.time]);
  if (body.place) rows.push([t.place, body.place]);
  return letter(locale, item.title, body.subtitle, [{ kind: 'facts', rows }, ...body.blocks]);
}

const made = new Map<string, Uint8Array<ArrayBuffer>>();
const makers = new Map<string, () => PdfDocument>();
for (const locale of locales) {
  for (const item of getSiteConfig(locale).forms) makers.set(item.fileUrl, () => form(locale, item.slug));
  for (const item of resolvedNotices(locale)) makers.set(item.fileUrl, () => notice(locale, item));
}

/** Site paths of every document, such as /documents/forms/donation-pledge-form.pdf. */
export const documentPaths: string[] = [...makers.keys()];

export function documentFile(path: string): Uint8Array<ArrayBuffer> {
  const maker = makers.get(path);
  if (!maker) throw new Error(`No document is made for ${path}. Add it to src/lib/documents.ts.`);
  const file = made.get(path) ?? makePdf(maker());
  made.set(path, file);
  return file;
}
