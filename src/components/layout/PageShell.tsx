import SampleBar from './SampleBar';
import UtilityBar from '@/components/layout/UtilityBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import NeedHelp from '@/components/layout/NeedHelp';
import PageFeedback from '@/components/layout/PageFeedback';
import ClosureAlert from '@/components/layout/ClosureAlert';
import FadeInit from '@/components/ui/FadeInit';
import { upcomingClosure } from '@/lib/content';
import { formatFullDate, formatLongDate } from '@/lib/format';
import { lastUpdated } from '@/lib/lastUpdated';
import { getSiteConfig, type Locale } from '@/lib/i18n';

const copy = {
  en: {
    updated: 'Last updated:',
    closedHeading: (name: string, date: string) => `Office closed ${date}, for ${name}`,
    closedBody: (dial: string, note: string) =>
      `We reopen the next business day. The Veterans Crisis Line is open 24/7: dial ${dial} ${note}.`,
  },
  es: {
    updated: 'Última actualización:',
    closedHeading: (name: string, date: string) => `Oficina cerrada el ${date} (${name})`,
    closedBody: (dial: string, note: string) =>
      `Abrimos de nuevo el siguiente día hábil. La Línea de Crisis para Veteranos está abierta las 24 horas: marque el ${dial} ${note}.`,
  },
} as const;

/**
 * Wraps every page: utility bar, sticky navbar, a landmarked <main>, and the
 * .gov end-of-page trio (Need help, page feedback, last updated) before the
 * footer.
 *
 * `source` is the page's own file, used for the git-based "Last updated"
 * date (plus the locale's siteConfig unless `usesConfig` is false).
 * `data-pagefind-body` marks what the site search indexes, and the shared
 * end-of-page blocks opt out so every page does not match "help".
 */
export default function PageShell({
  children,
  locale = 'en',
  source,
  usesConfig = true,
}: {
  children: React.ReactNode;
  locale?: Locale;
  source?: string;
  /** Most pages render content from siteConfig, so an edit there updates them too. */
  usesConfig?: boolean;
}) {
  const t = copy[locale];
  const { crisisLine } = getSiteConfig(locale);
  const configFile = locale === 'es' ? 'src/lib/siteConfig.es.ts' : 'src/lib/siteConfig.ts';
  const updated = source ? lastUpdated(usesConfig ? [source, configFile] : source) : null;
  const closure = upcomingClosure(locale);

  return (
    <>
      <SampleBar locale={locale} />
      <UtilityBar />
      <Navbar />
      {/* tabIndex={-1} so the skip link actually moves focus here. Without it,
          browsers differ: some move focus, some only scroll, which leaves a
          keyboard user's focus stranded back in the navbar. */}
      <main id="main" tabIndex={-1} data-pagefind-body>
        {closure && (
          <div data-pagefind-ignore>
            <ClosureAlert
              date={closure.date}
              heading={t.closedHeading(closure.name, formatFullDate(closure.date, locale))}
              body={t.closedBody(crisisLine.call, crisisLine.callNote)}
            />
          </div>
        )}
        {children}
        <div data-pagefind-ignore>
          <NeedHelp locale={locale} />
          <div className="page-end">
            <div className="section-inner page-end-inner">
              <PageFeedback />
              {updated && (
                <p className="page-updated">
                  {t.updated} <time dateTime={updated}>{formatLongDate(updated, locale)}</time>
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <FadeInit />
    </>
  );
}
