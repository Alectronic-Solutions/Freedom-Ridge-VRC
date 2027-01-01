'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Form from 'next/form';
import { usePathname } from 'next/navigation';
import { getSiteConfig, localizedHref } from '@/lib/i18n';
import { useLocale } from '@/components/ui/LocaleProvider';
import Logo from '@/components/ui/Logo';
import { Menu, X, Phone, Search, ChevronDown } from 'lucide-react';

const copy = {
  en: {
    navLabel: 'Main',
    getHelp: 'Get help',
    openMenu: 'Menu',
    closeMenu: 'Close',
    search: 'Search',
    searchLabel: 'Search this site',
    home: 'Freedom Ridge Veterans Resource Center home',
  },
  es: {
    navLabel: 'Principal',
    getHelp: 'Obtener ayuda',
    openMenu: 'Menú',
    closeMenu: 'Cerrar',
    search: 'Buscar',
    searchLabel: 'Buscar en este sitio',
    home: 'Inicio de Freedom Ridge Veterans Resource Center',
  },
} as const;

/**
 * Main header bar. Navigation is grouped into disclosure menus, the USWDS /
 * VA.gov pattern: each group is a <button aria-expanded> that shows a plain
 * list of links. Not an ARIA `menu`: that role promises arrow-key menubar
 * behaviour and application mode, which is wrong for site navigation.
 *
 * Opens on click, never on hover. Escape closes and returns focus to the
 * button; clicking outside or tabbing out of the nav closes too. Only one
 * group is open at a time.
 */
export default function Navbar() {
  const pathname = usePathname();
  const locale = useLocale();
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<number | null>(null);
  const [openMobileGroup, setOpenMobileGroup] = useState<number | null>(null);
  const [wideMenu, setWideMenu] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const desktopNavRef = useRef<HTMLUListElement>(null);
  const groupBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close whatever is open on route change.
  useEffect(() => {
    setOpen(false);
    setOpenGroup(null);
  }, [pathname]);

  // Escape closes an open dropdown (focus back to its button) or the mobile menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (openGroup !== null) {
        groupBtnRefs.current[openGroup]?.focus();
        setOpenGroup(null);
      } else if (open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openGroup, open]);

  // A click anywhere outside the desktop nav closes an open dropdown.
  useEffect(() => {
    if (openGroup === null) return;
    const onDown = (e: PointerEvent) => {
      if (!desktopNavRef.current?.contains(e.target as Node)) setOpenGroup(null);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [openGroup]);

  // Move focus into the panel on open, and back to the toggle button on close. The panel itself takes it, not
  // the search box at its top: focusing a text box brings up a phone keyboard over the menu.
  useEffect(() => {
    if (open) {
      menuPanelRef.current?.focus();
    } else if (wasOpenRef.current) {
      menuBtnRef.current?.focus();
    }
    wasOpenRef.current = open;
  }, [open]);

  /* The panel hangs off a sticky header, so on a short phone its tail would
     run past the fold where page scrolling cannot reach it. Cap it to the
     space left under the bar and let it scroll itself. No body scroll lock:
     html is overflow-x: clip, so locking body turns it into its own scroll
     container and the sticky header jumps. Measured against the visual
     viewport so the iOS URL bar and an open keyboard resize the panel. */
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

  /* Tablets (720-1279px) get the collapsed menu too, but a one-column
     accordion stretched across a 1024px screen was mostly empty space and a
     tap per group. There, every group shows at once as a column grid. The
     panel only renders after a click, so reading matchMedia here cannot cause
     a hydration mismatch. */
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 720px)');
    const onChange = () => setWideMenu(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  /* Close on the way up to desktop. The toggle is hidden at the desktop
     breakpoint, so an open panel would otherwise have no button to close it. */
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1280px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const groups = siteConfig.navGroups.map((g) => ({
    ...g,
    items: g.items.map((i) => ({ ...i, href: localizedHref(locale, i.href) })),
  }));
  const groupIsCurrent = (i: number) => groups[i].items.some((item) => item.href === pathname);
  const mobileLinks = (items: (typeof groups)[number]['items']) =>
    items.map((item) => (
      <li key={item.href}>
        <Link
          href={item.href}
          onClick={() => setOpen(false)}
          aria-current={pathname === item.href ? 'page' : undefined}
          className="nav-mobile-link"
        >
          {item.label}
        </Link>
      </li>
    ));

  return (
    <header
      className="site-header"
      style={{
        background: scrolled ? 'var(--bg-secondary)' : 'var(--bg-primary)',
        boxShadow: scrolled ? '0 4px 20px rgba(0,0,0,0.18)' : 'none',
      }}
    >
      <nav ref={navRef} aria-label={t.navLabel} className="navbar-inner">
        <Link
          href={localizedHref(locale, '/')}
          className="navbar-brand"
          aria-label={t.home}
          style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', minWidth: 0, color: 'var(--text-primary)' }}
        >
          <span className="navbar-brand-mark" style={{ display: 'inline-flex', flexShrink: 0 }}>
            <Logo size={42} />
          </span>
          <span
            className="navbar-brand-name"
            aria-hidden="true"
            style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, lineHeight: 1.05, color: 'var(--text-primary)', letterSpacing: '0.01em' }}
          >
            Freedom Ridge{' '}
            <span className="navbar-brand-sub" style={{ fontWeight: 700, color: 'var(--accent-500)' }}>
              Veterans Resource Center
            </span>
          </span>
        </Link>

        {/* Desktop groups */}
        <ul
          ref={desktopNavRef}
          className="nav-desktop"
          onBlur={(e) => {
            // Tabbing out of the whole nav closes the open group.
            if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpenGroup(null);
          }}
        >
          {groups.map((g, i) => {
            const isOpen = openGroup === i;
            const panelId = `nav-group-${i}`;
            return (
              <li key={g.label} className="nav-group">
                <button
                  ref={(el) => {
                    groupBtnRefs.current[i] = el;
                  }}
                  type="button"
                  className="nav-group-btn"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  data-current={groupIsCurrent(i) ? 'true' : undefined}
                  onClick={() => setOpenGroup(isOpen ? null : i)}
                >
                  {g.label}
                  <ChevronDown size={16} aria-hidden="true" className="nav-group-chevron" />
                </button>
                <ul id={panelId} className="nav-group-panel" hidden={!isOpen}>
                  {g.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="nav-group-link"
                        aria-current={pathname === item.href ? 'page' : undefined}
                        onClick={() => setOpenGroup(null)}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>

        <div className="navbar-right" style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}>
          <Link
            href={localizedHref(locale, '/search/')}
            className="theme-toggle nav-search-link"
            aria-current={pathname === localizedHref(locale, '/search/') ? 'page' : undefined}
          >
            <Search size={18} aria-hidden="true" />
            <span className="nav-search-label">{t.search}</span>
          </Link>
          <Link href={localizedHref(locale, '/contact/')} className="btn-primary nav-desktop-cta" style={{ padding: '10px 18px', fontSize: 15 }}>
            {t.getHelp}
          </Link>
          <button
            ref={menuBtnRef}
            type="button"
            className="nav-mobile-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            <span>{open ? t.closeMenu : t.openMenu}</span>
          </button>
        </div>
      </nav>
      <div className="flag-rule" aria-hidden="true" />

      {open && (
        <div ref={menuPanelRef} tabIndex={-1} id="mobile-menu" className="nav-mobile-panel">
          <Form action={localizedHref(locale, '/search/')} className="nav-mobile-search" role="search">
            <label htmlFor="mobile-search" className="sr-only">{t.searchLabel}</label>
            <input id="mobile-search" name="q" type="search" className="field" placeholder={t.searchLabel} />
            <button type="submit" className="btn-primary" aria-label={t.search}>
              <Search size={18} aria-hidden="true" />
            </button>
          </Form>
          {wideMenu ? (
            <ul className="nav-mobile-groups nav-mobile-groups-wide">
              {groups.map((g, i) => {
                const labelId = `mobile-group-label-${i}`;
                return (
                  <li key={g.label}>
                    {/* A label, not a heading: this sits above the page's h1 in
                        the DOM and must not start the page outline. */}
                    <span id={labelId} className="nav-mobile-group-label" data-current={groupIsCurrent(i) ? 'true' : undefined}>
                      {g.label}
                    </span>
                    <ul aria-labelledby={labelId} className="nav-mobile-links">
                      {mobileLinks(g.items)}
                    </ul>
                  </li>
                );
              })}
            </ul>
          ) : (
            <ul className="nav-mobile-groups">
              {groups.map((g, i) => {
                const isOpen = openMobileGroup === i;
                const panelId = `mobile-group-${i}`;
                return (
                  <li key={g.label}>
                    <button
                      type="button"
                      className="nav-mobile-group-btn"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      data-current={groupIsCurrent(i) ? 'true' : undefined}
                      onClick={() => setOpenMobileGroup(isOpen ? null : i)}
                    >
                      {g.label}
                      <ChevronDown size={18} aria-hidden="true" className="nav-group-chevron" />
                    </button>
                    <ul id={panelId} hidden={!isOpen} className="nav-mobile-links">
                      {mobileLinks(g.items)}
                    </ul>
                  </li>
                );
              })}
            </ul>
          )}
          <div className="nav-mobile-actions">
            <Link href={localizedHref(locale, '/contact/')} onClick={() => setOpen(false)} className="btn-primary">
              {t.getHelp}
            </Link>
            <a href={`tel:${siteConfig.phoneHref}`} className="btn-secondary">
              <Phone size={16} aria-hidden="true" /> {siteConfig.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
