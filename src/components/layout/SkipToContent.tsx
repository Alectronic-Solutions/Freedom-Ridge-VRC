import type { Locale } from '@/lib/i18n';

const copy = { en: 'Skip to main content', es: 'Saltar al contenido principal' } as const;

export default function SkipToContent({ locale = 'en' }: { locale?: Locale }) {
  return (
    <a href="#main" className="skip-link">
      {copy[locale]}
    </a>
  );
}
