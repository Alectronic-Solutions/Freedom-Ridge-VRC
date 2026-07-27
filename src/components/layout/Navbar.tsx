'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getSiteConfig, localizedHref, swapLocale } from '@/lib/i18n';
import { useLocale } from '@/components/ui/LocaleProvider';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import Logo from '@/components/ui/Logo';
import { Menu, X, Phone, Languages } from 'lucide-react';

const copy = {
  en: { getHelp: 'Get help', getHelpNow: 'Get help now', openMenu: 'Open menu', closeMenu: 'Close menu', switchTo: 'Switch to Español' },
  es: { getHelp: 'Obtener ayuda', getHelpNow: 'Obtener ayuda ahora', openMenu: 'Abrir menú', closeMenu: 'Cerrar menú', switchTo: 'Switch to English' },
} as const;

export default function Navbar() {
  const pathname = usePathname();
  const locale = useLocale();
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];
  const otherLocale = locale === 'es' ? 'en' : 'es';
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menu on Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Move focus into the panel on open, and back to the toggle button on close.
  useEffect(() => {
    if (open) {
      menuPanelRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    } else if (wasOpenRef.current) {
      menuBtnRef.current?.focus();
    }
    wasOpenRef.current = open;
  }, [open]);

  /* The panel is ~570px of links and buttons hanging off a sticky header. On a
     360x640 phone that runs past the fold, and because the header is pinned,
     scrolling the page does not bring the bottom entries back. Cap the panel to
     whatever is left under the bar and let it scroll itself.

     Deliberately NO body scroll lock. `body { overflow: hidden }` used to be set
     here and it is what broke opening the menu once the page was scrolled: html
     is `overflow-x: clip`, so body's overflow no longer propagates to the
     viewport and body becomes its own (never scrolled) scroll container. A
     sticky header inside an unscrolled scrollport snaps back to its static
     position at the top of the document, so the bar and the panel both jumped
     off-screen. The panel's own `overscroll-behavior: contain` already keeps the
     swipe from chaining into the page, which is all the lock ever bought us.

     Measured against the visual viewport so the iOS URL bar collapsing (and an
     open keyboard) resizes the panel instead of pushing its tail past the fold. */
  useEffect(() => {
    if (!open) return;
    const setMax = () => {
      const bar = navRef.current;
      const panel = menuPanelRef.current;
      if (!bar || !panel) return;
      const vv = window.visualViewport;
      const barBottom = bar.getBoundingClientRect().bottom - (vv?.offsetTop ?? 0);
      const avail = (vv?.height ?? window.innerHeight) - barBottom - 8;
      panel.style.setProperty('--nav-panel-max', `${Math.max(avail, 200)}px`);
    };
    setMax();
    window.addEventListener('resize', setMax);
    window.addEventListener('scroll', setMax, { passive: true });
    window.visualViewport?.addEventListener('resize', setMax);
    window.visualViewport?.addEventListener('scroll', setMax);
    return () => {
      window.removeEventListener('resize', setMax);
      window.removeEventListener('scroll', setMax);
      window.visualViewport?.removeEventListener('resize', setMax);
      window.visualViewport?.removeEventListener('scroll', setMax);
    };
  }, [open]);

  /* Close on the way up to desktop. The toggle is display:none at >=1024, so an
     open panel would otherwise sit there with no button left to close it. */
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: scrolled ? 'var(--bg-secondary)' : 'var(--bg-primary)',
        borderBottom: '1px solid var(--border-subtle)',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        transition: 'background 0.3s ease, box-shadow 0.3s ease',
        boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.18)' : 'none',
      }}
    >
      {/* maxWidth/padding live in .navbar-inner so the bar shares --gutter and
          the 1152px measure with every section below it. */}
      <nav ref={navRef} aria-label="Primary" className="navbar-inner">
        {/* Brand */}
        <Link
          href={localizedHref(locale, '/')}
          className="navbar-brand"
          style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', minWidth: 0, color: 'var(--text-primary)' }}
        >
          <span className="navbar-brand-mark" style={{ display: 'inline-flex', flexShrink: 0 }}>
            <Logo size={42} />
          </span>
          {/* Type scale, gaps and the emblem size are fluid clamps in globals.css
              rather than inline values, so the lockup shrinks continuously from
              430px down instead of snapping at two breakpoints. */}
          <span
            className="navbar-brand-name"
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              lineHeight: 1.05,
              color: 'var(--text-primary)',
              letterSpacing: '0.01em',
            }}
          >
            Freedom Ridge
            <span className="navbar-brand-sub" style={{ display: 'block', fontWeight: 700, color: 'var(--accent-500)' }}>
              VETERANS RESOURCE CENTER
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul
          className="nav-desktop"
          style={{ listStyle: 'none', margin: 0, padding: 0, alignItems: 'center', gap: 2 }}
        >
          {siteConfig.nav.map((item) => {
            const href = localizedHref(locale, item.href);
            return (
              <li key={item.href}>
                <Link href={href} className="navbar-link" aria-current={pathname === href ? 'page' : undefined}>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Right cluster */}
        <div className="navbar-right" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
          <Link
            href={swapLocale(pathname, otherLocale)}
            hrefLang={otherLocale}
            className="theme-toggle nav-lang-toggle"
            aria-label={t.switchTo}
          >
            <Languages size={16} aria-hidden="true" />
            <span className="nav-lang-toggle-label">{otherLocale.toUpperCase()}</span>
          </Link>
          <ThemeToggle />
          <Link href={localizedHref(locale, '/contact/')} className="btn-primary nav-desktop-cta" style={{ padding: '10px 18px', fontSize: 14 }}>
            {t.getHelp}
          </Link>
          <button
            ref={menuBtnRef}
            type="button"
            className="nav-mobile-btn theme-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.closeMenu : t.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>
      <div className="flag-rule" aria-hidden="true" />

      {/* Mobile menu */}
      {open && (
        <div ref={menuPanelRef} id="mobile-menu" className="nav-mobile-panel">
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {siteConfig.nav.map((item) => {
              const href = localizedHref(locale, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === href ? 'page' : undefined}
                    style={{
                      display: 'block',
                      fontSize: 16,
                      fontWeight: 600,
                      color: 'var(--text-secondary)',
                      textDecoration: 'none',
                      padding: '12px 8px',
                      borderBottom: '1px solid var(--border-subtle)',
                    }}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
            <Link href={localizedHref(locale, '/contact/')} onClick={() => setOpen(false)} className="btn-primary" style={{ width: '100%' }}>
              {t.getHelpNow}
            </Link>
            <a href={`tel:${siteConfig.phoneHref}`} className="btn-secondary" style={{ width: '100%' }}>
              <Phone size={16} aria-hidden="true" /> {siteConfig.phone}
            </a>
            <Link
              href={swapLocale(pathname, otherLocale)}
              hrefLang={otherLocale}
              onClick={() => setOpen(false)}
              className="btn-secondary"
              style={{ width: '100%' }}
            >
              <Languages size={16} aria-hidden="true" /> {t.switchTo}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
