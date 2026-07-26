'use client';

import { useState } from 'react';
import { Phone, MessageSquare, X } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

const { crisisLine } = siteConfig;

/* Rendered on the server so the bar is present on first paint. Returning
   visitors who already dismissed it are hidden pre-paint by the inline script
   in layout.tsx (data-crisis-dismissed on <html>), the same trick the theme
   uses, so nobody sees the banner pop in and shove the hero down. */
export default function CrisisLineBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const dismiss = () => {
    sessionStorage.setItem('frvrc-crisis-dismissed', '1');
    document.documentElement.dataset.crisisDismissed = '1';
    setDismissed(true);
  };

  return (
    <div
      className="crisis-bar"
      role="region"
      aria-label="Veterans Crisis Line"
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
          <span className="crisis-long">In crisis? You are not alone.</span>
          <span className="crisis-short">Crisis?</span>
        </strong>
        <span className="crisis-item">
          <Phone size={15} aria-hidden="true" />
          <span>
            <span className="crisis-long">{crisisLine.label}: </span>call{' '}
            <a href={`tel:${crisisLine.callHref}`} className="prose-link" style={{ fontWeight: 700 }}>
              {crisisLine.call}
            </a>{' '}
            {crisisLine.callNote}
          </span>
        </span>
        <span className="crisis-item">
          <MessageSquare size={15} aria-hidden="true" />
          <span>
            or text{' '}
            <a href={`sms:${crisisLine.text}`} className="prose-link" style={{ fontWeight: 700 }}>
              {crisisLine.text}
            </a>
          </span>
        </span>
        <button type="button" onClick={dismiss} aria-label="Dismiss crisis line banner" className="crisis-dismiss">
          <X size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
