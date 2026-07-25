'use client';

import { useState, type FormEvent } from 'react';
import { siteConfig } from '@/lib/siteConfig';
import { CheckCircle2, Send } from 'lucide-react';

type Errors = { name?: string; email?: string; message?: string };

const topics = ['Benefits and claims', 'Housing', 'Employment', 'Mental health', 'Volunteer or donate', 'Something else'];

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(form: HTMLFormElement): Errors {
    const next: Errors = {};
    const name = (form.elements.namedItem('name') as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value.trim();
    if (!name) next.name = 'Please enter your name.';
    if (!email) next.email = 'Please enter an email so we can reach you.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Please enter a valid email address.';
    if (!message) next.message = 'Please tell us briefly how we can help.';
    return next;
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // Move focus to the first field with an error for keyboard/screen-reader users.
      const firstKey = Object.keys(found)[0];
      (form.elements.namedItem(firstKey) as HTMLElement | null)?.focus();
      return;
    }
    // DEMO: no backend on a static export. Swap this for a real endpoint
    // (e.g. a Formspree action on the <form>) when connecting live.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="card" role="status" style={{ padding: '32px 28px', textAlign: 'center' }}>
        <CheckCircle2 size={40} aria-hidden="true" style={{ color: 'var(--accent-500)', marginBottom: 12 }} />
        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>Thank you for reaching out</h3>
        <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>
          A navigator will follow up within one business day. If this is urgent, please call us at{' '}
          <a href={`tel:${siteConfig.phoneHref}`} className="prose-link">{siteConfig.phone}</a>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby="form-intro">
      <p id="form-intro" style={{ fontSize: 14, color: 'var(--text-faint)', marginBottom: 20 }}>
        Fields marked &ldquo;required&rdquo; must be filled in. Your information stays confidential.
      </p>

      <div style={{ display: 'grid', gap: 18 }}>
        <div>
          <label className="field-label" htmlFor="name">Full name (required)</label>
          <input
            className="field" id="name" name="name" type="text" autoComplete="name"
            aria-required="true" aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && <p id="name-error" className="field-error">{errors.name}</p>}
        </div>

        <div>
          <label className="field-label" htmlFor="email">Email (required)</label>
          <input
            className="field" id="email" name="email" type="email" autoComplete="email"
            aria-required="true" aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && <p id="email-error" className="field-error">{errors.email}</p>}
        </div>

        <div>
          <label className="field-label" htmlFor="phone">Phone (optional)</label>
          <input className="field" id="phone" name="phone" type="tel" autoComplete="tel" />
        </div>

        <div>
          <label className="field-label" htmlFor="topic">What can we help with?</label>
          <select className="field" id="topic" name="topic" defaultValue={topics[0]}>
            {topics.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="field-label" htmlFor="message">How can we help? (required)</label>
          <textarea
            className="field" id="message" name="message" rows={5}
            aria-required="true" aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error message-hint' : 'message-hint'}
          />
          <p id="message-hint" className="field-hint">A sentence or two is plenty. We will follow up with the details.</p>
          {errors.message && <p id="message-error" className="field-error">{errors.message}</p>}
        </div>

        <button type="submit" className="btn-primary" style={{ justifySelf: 'start' }}>
          Send message <Send size={16} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
