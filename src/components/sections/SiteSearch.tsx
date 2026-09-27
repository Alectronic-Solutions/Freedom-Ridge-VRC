'use client';

import { useEffect, useRef, useState } from 'react';
import Form from 'next/form';
import { useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import { localizedHref, type Locale } from '@/lib/i18n';
import { BASE_PATH } from '@/lib/asset';

const copy = {
  en: {
    label: 'Search this site',
    button: 'Search',
    searching: 'Searching...',
    results: (n: number, q: string) => (n === 1 ? `1 result for "${q}"` : `${n} results for "${q}"`),
    none: (q: string) => `No results for "${q}". Try a shorter or different word, or call us and we will help you find it.`,
    unavailable:
      'Search is not available right now. You can use the menu to browse every page, or call us and we will help.',
    hint: 'Try "housing", "DD-214", or "job fair".',
  },
  es: {
    label: 'Buscar en este sitio',
    button: 'Buscar',
    searching: 'Buscando...',
    results: (n: number, q: string) => (n === 1 ? `1 resultado para "${q}"` : `${n} resultados para "${q}"`),
    none: (q: string) => `No hay resultados para "${q}". Pruebe con una palabra más corta o diferente, o llámenos y le ayudamos a encontrarlo.`,
    unavailable:
      'La búsqueda no está disponible en este momento. Puede usar el menú para ver todas las páginas, o llámenos y le ayudamos.',
    hint: 'Pruebe "vivienda", "DD-214" o "feria de empleo".',
  },
} as const;

type PagefindResult = { url: string; excerpt: string; meta: { title?: string } };
type Pagefind = {
  options: (o: Record<string, unknown>) => Promise<void>;
  search: (q: string) => Promise<{ results: { data: () => Promise<PagefindResult> }[] }>;
};

let pagefindPromise: Promise<Pagefind> | null = null;

/**
 * Pagefind's index is written into out/pagefind/ by the postbuild step, so it
 * only exists on a built site, never under `next dev`. The import is left to
 * the browser (bundlers are told to ignore it) because the file is not part
 * of the Next build at all.
 */
function loadPagefind(): Promise<Pagefind> {
  if (!pagefindPromise) {
    const url = `${BASE_PATH}/pagefind/pagefind.js`;
    pagefindPromise = import(/* webpackIgnore: true */ /* turbopackIgnore: true */ url).then(async (pf: Pagefind) => {
      // Result URLs are relative to the indexed folder; add the basePath back.
      await pf.options({ baseUrl: `${BASE_PATH}/` });
      return pf;
    });
    pagefindPromise.catch(() => {
      pagefindPromise = null;
    });
  }
  return pagefindPromise;
}

/**
 * Accessible search UI over Pagefind's JS API (not its bundled widget, so the
 * markup, labels and live announcements are ours). The result count is in a
 * polite live region, so a screen reader hears how many results came back
 * without focus being moved.
 */
export default function SiteSearch({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const params = useSearchParams();
  const query = (params.get('q') ?? '').trim();
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [results, setResults] = useState<PagefindResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) inputRef.current.value = query;
    if (!query) {
      setState('idle');
      setResults([]);
      return;
    }
    let cancelled = false;
    setState('loading');
    loadPagefind()
      .then((pf) => pf.search(query))
      .then((res) => Promise.all(res.results.slice(0, 20).map((r) => r.data())))
      .then((data) => {
        if (cancelled) return;
        setResults(data);
        setState('done');
      })
      .catch(() => {
        if (!cancelled) setState('error');
      });
    return () => {
      cancelled = true;
    };
  }, [query]);

  return (
    <div className="site-search">
      <Form action={localizedHref(locale, '/search/')} role="search" className="site-search-form">
        <label htmlFor="site-search-input" className="field-label">{t.label}</label>
        <div className="site-search-row">
          <input
            ref={inputRef}
            id="site-search-input"
            name="q"
            type="search"
            className="field"
            defaultValue={query}
            aria-describedby="site-search-hint"
          />
          <button type="submit" className="btn-primary">
            <Search size={18} aria-hidden="true" /> {t.button}
          </button>
        </div>
        <p id="site-search-hint" className="field-hint">{t.hint}</p>
      </Form>

      <div aria-live="polite" className="site-search-status">
        {state === 'loading' && <p>{t.searching}</p>}
        {state === 'error' && <p>{t.unavailable}</p>}
        {state === 'done' && (
          <h2 className="site-search-count">{results.length ? t.results(results.length, query) : t.none(query)}</h2>
        )}
      </div>

      {state === 'done' && results.length > 0 && (
        <ol className="site-search-results">
          {results.map((r) => (
            <li key={r.url}>
              <a href={r.url} className="site-search-title">{r.meta.title ?? r.url}</a>
              {/* Pagefind excerpts are built from our own page text, with
                  matches wrapped in <mark>. */}
              <p className="site-search-excerpt" dangerouslySetInnerHTML={{ __html: r.excerpt }} />
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
