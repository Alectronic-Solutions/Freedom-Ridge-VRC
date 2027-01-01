'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';
import type { Locale } from '@/lib/i18n';

const copy = {
  en: {
    heading: 'Get the monthly bulletin',
    body: 'One email a month: upcoming clinics and job fairs, benefit deadlines worth knowing, and what changed at the VA. No fundraising pitches.',
    label: 'Email address (required)',
    button: 'Sign me up',
    invalid: 'Please enter a valid email address.',
    doneTitle: 'This is a demo form',
    doneBody:
      'This site is a demonstration, so nothing was sent and no address was stored. On a live site this would subscribe you to the monthly bulletin.',
    privacy: 'We never sell or share addresses. Unsubscribe any time.',
  },
  es: {
    heading: 'Reciba el boletín mensual',
    body: 'Un correo al mes: próximas clínicas y ferias de empleo, plazos de beneficios que conviene conocer, y qué cambió en el VA. Sin peticiones de donaciones.',
    label: 'Correo electrónico (obligatorio)',
    button: 'Suscribirme',
    invalid: 'Por favor ingrese una dirección de correo electrónico válida.',
    doneTitle: 'Este es un formulario de demostración',
    doneBody:
      'Este sitio es una demostración, por lo que no se envió nada ni se almacenó ninguna dirección. En un sitio real esto lo suscribiría al boletín mensual.',
    privacy: 'Nunca vendemos ni compartimos direcciones. Puede darse de baja cuando quiera.',
  },
} as const;

/**
 * Monthly bulletin signup.
 *
 * The events page has promised a newsletter in copy for a while with no way to
 * actually ask for it. Like ContactForm, this is a static export with no
 * backend, so the success state says plainly that nothing was sent rather than
 * implying a subscription that will never arrive.
 */
export default function NewsletterSignup({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const doneRef = useRef<HTMLDivElement>(null);

  // The message takes the place of the form, so it takes the focus too.
  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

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
    setDone(true);
  }

  return (
    <div className="panel" style={{ padding: 'clamp(22px, 5vw, 32px) clamp(20px, 5vw, 28px)' }}>
      {done ? (
        <div ref={doneRef} tabIndex={-1} role="status">
          <CheckCircle2 size={36} aria-hidden="true" style={{ color: 'var(--accent-500)', marginBottom: 10 }} />
          <h3 style={{ fontSize: 19, fontWeight: 700, marginBottom: 8 }}>{t.doneTitle}</h3>
          <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>{t.doneBody}</p>
        </div>
      ) : (
        <>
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
        </>
      )}
    </div>
  );
}
