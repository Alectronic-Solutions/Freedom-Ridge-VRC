'use client';

import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/components/ui/ThemeProvider';
import { useLocale } from '@/components/ui/LocaleProvider';

const copy = {
  en: { dark: 'Switch to dark mode', light: 'Switch to light mode' },
  es: { dark: 'Cambiar a modo oscuro', light: 'Cambiar a modo claro' },
} as const;

/**
 * Reads and writes theme through ThemeProvider. It used to duplicate the
 * localStorage logic and watch <html class> with a MutationObserver, which made
 * the provider's context dead code and left two sources of truth for one value.
 */
export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const locale = useLocale();
  const isLight = theme === 'light';

  return (
    <button
      type="button"
      onClick={toggle}
      className="theme-toggle"
      aria-label={isLight ? copy[locale].dark : copy[locale].light}
    >
      {isLight ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
    </button>
  );
}
