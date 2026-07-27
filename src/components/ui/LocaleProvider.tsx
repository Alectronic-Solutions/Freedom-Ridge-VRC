'use client';

import { createContext, useContext, useEffect } from 'react';
import type { Locale } from '@/lib/i18n';

const LocaleContext = createContext<Locale>('en');

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  // <html lang> lives in the true root layout (src/app/layout.tsx), which sits
  // above the [locale] segment and has no access to route params. Since the
  // root <html> already carries suppressHydrationWarning for the theme class,
  // syncing lang here on mount is a safe extension of that same pattern.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

/** Client components (Navbar, Hero, Footer, CrisisLineBanner, ...) read the active locale here. */
export function useLocale(): Locale {
  return useContext(LocaleContext);
}
