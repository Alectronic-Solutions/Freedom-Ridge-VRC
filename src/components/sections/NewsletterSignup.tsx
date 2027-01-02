'use client';

import { useState, type FormEvent } from 'react';
import { Mail } from 'lucide-react';
import ThankYou from '@/components/ui/ThankYou';
import type { Locale } from '@/lib/i18n';

const copy = {
  en: {
    heading: 'Get the monthly bulletin',
    body: 'One email a month: upcoming clinics and job fairs, benefit deadlines worth knowing, and what changed at the VA. No fundraising pitches.',
    label: 'Email address (required)',
    button: 'Sign me up',
    invalid: 'Please enter a valid email address.',
    privacy: 'This is a sample form, so your address is not sent or saved.',
  },
  es: {
    heading: 'Reciba el boletín mensual',
    body: 'Un correo al mes: próximas clínicas y ferias de empleo, plazos de beneficios que conviene conocer, y qué cambió en el VA. Sin peticiones de donaciones.',
    label: 'Correo electrónico (obligatorio)',
    button: 'Suscribirme',
    invalid: 'Por favor ingrese una dirección de correo electrónico válida.',
    privacy: 'Este es un formulario de muestra: su dirección no se envía ni se guarda.',
  },
} as const;

/**
 * Monthly bulletin signup.
 *
 * A static export with no backend, so nothing is sent. A good address opens the thank-you window, which
 * says so. Keep the line under the form honest too: this is a sample list, not a real one.
 */
export default function NewsletterSignup({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const input = e.currentTarget.elements.namedItem('newsletter-email') as HTMLInputElement;
    const value = input.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError(t.invalid);
      input.focus();
      return;
    }
    setError(null);
    input.value = '';
    setDone(true);
  }

  return (
    <div className="panel" style={{ padding: 'clamp(22px, 5vw, 32px) clamp(20px, 5vw, 28px)' }}>
          <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 9 }}>
            <Mail size={19} aria-hidden="true" style={{ color: 'var(--accent-500)', flexShrink: 0 }} />
            {t.heading}
          </h3>
          <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 18 }}>{t.body}</p>
          <form onSubmit={onSubmit} noValidate className="newsletter-form">
            <div style={{ flex: '1 1 240px', minWidth: 0 }}>
              <label className="field-label" htmlFor="newsletter-email">{t.label}</label>
              <input
                className="field"
                id="newsletter-email"
                name="newsletter-email"
                type="email"
                autoComplete="email"
                aria-required="true"
                aria-invalid={!!error}
                aria-describedby={error ? 'newsletter-error' : 'newsletter-privacy'}
              />
              {error && <p id="newsletter-error" className="field-error">{error}</p>}
            </div>
            <button type="submit" className="btn-primary newsletter-submit">
              {t.button}
            </button>
          </form>
          <p id="newsletter-privacy" style={{ fontSize: 14, color: 'var(--text-faint)', margin: '12px 0 0' }}>
            {t.privacy}
          </p>
      <ThankYou open={done} onClose={() => setDone(false)} lang={locale} />
    </div>
  );
}
