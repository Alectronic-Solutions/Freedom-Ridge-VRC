import type { Locale } from '@/lib/i18n';

const copy = { en: 'On this page', es: 'En esta página' } as const;

/**
 * "On this page" jump links, the VA.gov pattern for long pages. Items are
 * passed in by the page, which also puts the matching ids on its h2s, so the
 * links exist in the static HTML and work without JavaScript.
 */
export default function OnThisPage({ locale, items }: { locale: Locale; items: { id: string; label: string }[] }) {
  if (items.length < 2) return null;
  return (
    <nav className="on-this-page" aria-labelledby="on-this-page-heading">
      <h2 id="on-this-page-heading" className="on-this-page-heading">{copy[locale]}</h2>
      <ul>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`}>{i.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
