'use client';

import { Sun, Moon } from 'lucide-react';
import { useTheme } from '@/components/ui/ThemeProvider';

/**
 * Reads and writes theme through ThemeProvider. It used to duplicate the
 * localStorage logic and watch <html class> with a MutationObserver, which made
 * the provider's context dead code and left two sources of truth for one value.
 */
export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isLight = theme === 'light';

  return (
    <button
      type="button"
      onClick={toggle}
      className="theme-toggle"
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      {isLight ? <Moon size={18} aria-hidden="true" /> : <Sun size={18} aria-hidden="true" />}
    </button>
  );
}
