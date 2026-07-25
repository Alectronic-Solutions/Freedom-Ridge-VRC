'use client';

import { useEffect, useState } from 'react';
import { Phone, MessageSquare, X } from 'lucide-react';
import { siteConfig } from '@/lib/siteConfig';

const { crisisLine } = siteConfig;

export default function CrisisLineBanner() {
  const [dismissed, setDismissed] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDismissed(sessionStorage.getItem('frvrc-crisis-dismissed') === '1');
  }, []);

  if (!mounted || dismissed) return null;

  const dismiss = () => {
    sessionStorage.setItem('frvrc-crisis-dismissed', '1');
    setDismissed(true);
  };

  return (
    <div
      role="region"
      aria-label="Veterans Crisis Line"
      style={{
        background: 'var(--danger-bg)',
        borderBottom: '1px solid var(--border-subtle)',
        color: 'var(--text-primary)',
      }}
    >
      <div
        style={{
          maxWidth: 1152,
          margin: '0 auto',
          padding: '8px 44px 8px 20px',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '6px 16px',
          fontSize: 14,
          position: 'relative',
        }}
      >
        <strong style={{ fontFamily: 'var(--font-heading)', color: 'var(--danger)' }}>
          In crisis? You are not alone.
        </strong>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <Phone size={15} aria-hidden="true" />
          <span>
            {crisisLine.label}: call{' '}
            <a href={`tel:${crisisLine.callHref}`} className="prose-link" style={{ fontWeight: 700 }}>
              {crisisLine.call}
            </a>{' '}
            {crisisLine.callNote}
          </span>
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <MessageSquare size={15} aria-hidden="true" />
          <span>
            or text{' '}
            <a href={`sms:${crisisLine.text}`} className="prose-link" style={{ fontWeight: 700 }}>
              {crisisLine.text}
            </a>
          </span>
        </span>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Dismiss crisis line banner"
          style={{
            position: 'absolute',
            right: 12,
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            padding: 6,
            display: 'inline-flex',
          }}
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
