'use client';

import { useState } from 'react';
import { Phone, MessageSquare, X } from 'lucide-react';
import { getSiteConfig } from '@/lib/i18n';
import { useLocale } from '@/components/ui/LocaleProvider';

const copy = {
  en: { regionLabel: 'Veterans Crisis Line', long: 'In crisis? You are not alone.', short: 'Crisis?', call: 'call', orText: 'or text', dismiss: 'Dismiss crisis line banner' },
  es: { regionLabel: 'Línea de Crisis para Veteranos', long: '¿En crisis? No está solo.', short: '¿Crisis?', call: 'llame al', orText: 'o envíe un mensaje de texto al', dismiss: 'Cerrar el aviso de la línea de crisis' },
} as const;

/* Rendered on the server so the bar is present on first paint. Returning
   visitors who already dismissed it are hidden pre-paint by the inline script
   in layout.tsx (data-crisis-dismissed on <html>), the same trick the theme
   uses, so nobody sees the banner pop in and shove the hero down. */
export default function CrisisLineBanner() {
  const locale = useLocale();
  const { crisisLine } = getSiteConfig(locale);
  const t = copy[locale];
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const dismiss = () => {
    sessionStorage.setItem('frvrc-crisis-dismissed', '1');
    document.documentElement.dataset.crisisDismissed = '1';
    setDismissed(true);
    // The banner unmounts immediately, which would otherwise drop keyboard
    // focus to <body>. #main is always present (PageShell.tsx) and already
    // focusable via tabIndex={-1} for the skip link, so it's a safe landing spot.
    document.getElementById('main')?.focus();
  };

  return (
    <div
      className="crisis-bar"
      role="region"
      aria-label={t.regionLabel}
      style={{
        background: 'var(--danger-bg)',
        borderBottom: '1px solid var(--border-subtle)',
        color: 'var(--text-primary)',
      }}
    >
      {/* Below 480px the .crisis-long spans drop out and .crisis-short takes
          over, collapsing this to one line. display:none also removes the
          hidden copy from the a11y tree, so it is never announced twice. */}
      <div className="crisis-bar-inner">
        <strong style={{ fontFamily: 'var(--font-heading)', color: 'var(--danger)' }}>
          <span className="crisis-long">{t.long}</span>
          <span className="crisis-short">{t.short}</span>
        </strong>
        <span className="crisis-item">
          <Phone size={15} aria-hidden="true" />
          <span>
            <span className="crisis-long">{crisisLine.label}: </span>{t.call}{' '}
            <a href={`tel:${crisisLine.callHref}`} className="prose-link" style={{ fontWeight: 700 }}>
              {crisisLine.call}
            </a>{' '}
            {crisisLine.callNote}
          </span>
        </span>
        <span className="crisis-item">
          <MessageSquare size={15} aria-hidden="true" />
          <span>
            {t.orText}{' '}
            <a href={`sms:${crisisLine.text}`} className="prose-link" style={{ fontWeight: 700 }}>
              {crisisLine.text}
            </a>
          </span>
        </span>
        <button type="button" onClick={dismiss} aria-label={t.dismiss} className="crisis-dismiss">
          <X size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
