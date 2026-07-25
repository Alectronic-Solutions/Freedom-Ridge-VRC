'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import Logo from '@/components/ui/Logo';
import { Menu, X, Phone } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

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
      <nav
        aria-label="Primary"
        className="navbar-inner"
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '10px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        {/* Brand */}
        <Link
          href="/"
          className="navbar-brand"
          style={{ display: 'flex', alignItems: 'center', gap: 11, textDecoration: 'none', flexShrink: 0, color: 'var(--text-primary)', minWidth: 0 }}
        >
          <span className="navbar-brand-mark" style={{ display: 'inline-flex', flexShrink: 0 }}>
            <Logo size={42} />
          </span>
          <span
            className="navbar-brand-name"
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: 18,
              lineHeight: 1.05,
              color: 'var(--text-primary)',
              letterSpacing: '0.01em',
            }}
          >
            Freedom Ridge
            <span className="navbar-brand-sub" style={{ display: 'block', fontSize: 10.5, fontWeight: 700, color: 'var(--accent-500)', letterSpacing: '0.16em' }}>
              VETERANS RESOURCE CENTER
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul
          className="nav-desktop"
          style={{ listStyle: 'none', margin: 0, padding: 0, alignItems: 'center', gap: 2 }}
        >
          {siteConfig.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                style={{
                  display: 'inline-block',
                  fontSize: 14,
                  fontWeight: 600,
                  color: 'var(--text-muted)',
                  textDecoration: 'none',
                  padding: '8px 12px',
                  borderRadius: 8,
                  transition: 'color 0.2s, background 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'var(--accent-500)';
                  e.currentTarget.style.background = 'rgba(178,34,52,0.09)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'var(--text-muted)';
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right cluster */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
          <ThemeToggle />
          <Link href="/contact/" className="btn-primary nav-desktop-cta" style={{ padding: '10px 18px', fontSize: 14 }}>
            Get help
          </Link>
          <button
            type="button"
            className="nav-mobile-btn theme-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>
      <div className="flag-rule" aria-hidden="true" />

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          style={{
            borderTop: '1px solid var(--border-subtle)',
            background: 'var(--bg-secondary)',
            padding: '8px 20px 20px',
          }}
        >
          <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  style={{
                    display: 'block',
                    fontSize: 16,
                    fontWeight: 600,
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                    padding: '13px 8px',
                    borderBottom: '1px solid var(--border-subtle)',
                  }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16 }}>
            <Link href="/contact/" onClick={() => setOpen(false)} className="btn-primary" style={{ width: '100%' }}>
              Get help now
            </Link>
            <a href={`tel:${siteConfig.phoneHref}`} className="btn-secondary" style={{ width: '100%' }}>
              <Phone size={16} aria-hidden="true" /> {siteConfig.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
