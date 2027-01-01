'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { getSiteConfig, type Locale } from '@/lib/i18n';
import Alert from '@/components/ui/Alert';
import { CheckCircle2, Send } from 'lucide-react';

type Errors = { name?: string; email?: string; message?: string };

const dict = {
  en: {
    topics: ['Benefits and claims', 'Housing', 'Employment', 'Mental health', 'Volunteer or donate', 'Something else'],
    nameRequired: 'Please enter your name.',
    emailRequired: 'Please enter an email so we can reach you.',
    emailInvalid: 'Please enter a valid email address.',
    messageRequired: 'Please tell us briefly how we can help.',
    demoTag: 'Demo site',
    demoTitle: 'Thank you for reaching out',
    demoBody1a: 'This is a demo site, so your message was',
    demoBody1b: 'not',
    demoBody1c: 'sent and nothing was saved. This is a sample organization. The sample phone number is',
    demoBody1d: 'and the sample email is',
    demoBody2a: 'In a crisis, the',
    demoBody2b: 'is real and staffed 24/7: dial',
    demoBody2c: 'or text',
    intro1: 'Fields marked "required" must be filled in.',
    intro2: 'Note:',
    intro3: 'this is a demonstration site, so this form does not send anywhere. The sample phone number is',
    nameLabel: 'Full name (required)',
    emailLabel: 'Email (required)',
    phoneLabel: 'Phone (optional)',
    topicLabel: 'What can we help with?',
    messageLabel: 'How can we help? (required)',
    messageHint: 'A sentence or two is plenty. We will follow up with the details.',
    send: 'Send message',
    summary: (n: number) => (n === 1 ? 'There is 1 problem with this form' : `There are ${n} problems with this form`),
    summaryIntro: 'Fix the following, then send the form again:',
    errorPrefix: 'Error:',
    contactMethod: 'How should we contact you?',
    methods: ['Phone call', 'Email', 'Either is fine'],
  },
  es: {
    topics: ['Beneficios y reclamos', 'Vivienda', 'Empleo', 'Salud mental', 'Ser voluntario o donar', 'Otro asunto'],
    nameRequired: 'Por favor ingrese su nombre.',
    emailRequired: 'Por favor ingrese un correo electrónico para poder contactarlo.',
    emailInvalid: 'Por favor ingrese una dirección de correo electrónico válida.',
    messageRequired: 'Por favor cuéntenos brevemente cómo podemos ayudarle.',
    demoTag: 'Sitio de demostración',
    demoTitle: 'Gracias por comunicarse con nosotros',
    demoBody1a: 'Este es un sitio de demostración, así que su mensaje',
    demoBody1b: 'no',
    demoBody1c: 'se envió y no se guardó nada. Esta es una organización de muestra. El teléfono de muestra es',
    demoBody1d: 'y el correo de muestra es',
    demoBody2a: 'En caso de crisis, la',
    demoBody2b: 'es real y está disponible las 24 horas: marque',
    demoBody2c: 'o envíe un mensaje de texto al',
    intro1: 'Los campos marcados "obligatorio" deben completarse.',
    intro2: 'Nota:',
    intro3: 'este es un sitio de demostración, por lo que este formulario no se envía a ningún lugar. El teléfono de muestra es',
    nameLabel: 'Nombre completo (obligatorio)',
    emailLabel: 'Correo electrónico (obligatorio)',
    phoneLabel: 'Teléfono (opcional)',
    topicLabel: '¿En qué podemos ayudarle?',
    messageLabel: '¿Cómo podemos ayudarle? (obligatorio)',
    messageHint: 'Una o dos frases son suficientes. Le daremos seguimiento con los detalles.',
    send: 'Enviar mensaje',
    summary: (n: number) => (n === 1 ? 'Hay 1 problema con este formulario' : `Hay ${n} problemas con este formulario`),
    summaryIntro: 'Corrija lo siguiente y envíe el formulario de nuevo:',
    errorPrefix: 'Error:',
    contactMethod: '¿Cómo prefiere que lo contactemos?',
    methods: ['Por teléfono', 'Por correo electrónico', 'Cualquiera de los dos'],
  },
} as const;

export default function ContactForm({ locale }: { locale: Locale }) {
  const siteConfig = getSiteConfig(locale);
  const t = dict[locale];
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const { crisisLine } = siteConfig;
  const successRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  // Bumped on every failed submit so the summary takes focus even when the
  // same set of errors comes back twice.
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (attempt > 0) summaryRef.current?.focus();
  }, [attempt]);

  // The form unmounts on success, which would drop keyboard focus to <body>.
  // Land it on the thank-you card instead so it gets read out.
  useEffect(() => {
    if (submitted) successRef.current?.focus();
  }, [submitted]);

  function validate(form: HTMLFormElement): Errors {
    const next: Errors = {};
    const name = (form.elements.namedItem('name') as HTMLInputElement).value.trim();
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value.trim();
    if (!name) next.name = t.nameRequired;
    if (!email) next.email = t.emailRequired;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = t.emailInvalid;
    if (!message) next.message = t.messageRequired;
    return next;
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // USWDS / VA pattern: focus moves to an error summary at the top of the
      // form, which says how many problems there are and links to each field.
      setAttempt((n) => n + 1);
      return;
    }
    // DEMO: this is a static export with no backend, so nothing is transmitted
    // or stored. The success state says so plainly rather than promising a
    // follow-up that cannot happen. Swap in a real endpoint (a Formspree action
    // on the <form>, say) and this whole branch goes away.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="panel"
        role="status"
        style={{ padding: 'clamp(22px, 5vw, 32px) clamp(20px, 5vw, 28px)', textAlign: 'center' }}
      >
        <CheckCircle2 size={40} aria-hidden="true" style={{ color: 'var(--accent-500)', marginBottom: 12 }} />
        <p className="section-label">{t.demoTag}</p>
        <h3 style={{ fontSize: 20, fontWeight: 700, marginBottom: 8 }}>{t.demoTitle}</h3>
        <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: '0 0 12px' }}>
          {t.demoBody1a} <strong>{t.demoBody1b}</strong> {t.demoBody1c}{' '}
          <a href={`tel:${siteConfig.phoneHref}`} className="prose-link">{siteConfig.phone}</a> {t.demoBody1d}{' '}
          <a href={`mailto:${siteConfig.email}`} className="prose-link">{siteConfig.email}</a>.
        </p>
        <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>
          {t.demoBody2a} {crisisLine.label} {t.demoBody2b}{' '}
          <span className="nowrap">
            <a href={`tel:${crisisLine.callHref}`} className="prose-link">{crisisLine.call}</a>{' '}
            {crisisLine.callNote},
          </span>{' '}
          {t.demoBody2c}{' '}
          <a href={`sms:${crisisLine.text}`} className="prose-link">{crisisLine.text}</a>.
        </p>
      </div>
    );
  }

  const errorList = (Object.keys(errors) as (keyof Errors)[]).filter((k) => errors[k]);
  const fieldLabel: Record<keyof Errors, string> = { name: t.nameLabel, email: t.emailLabel, message: t.messageLabel };

  return (
    <form onSubmit={onSubmit} noValidate aria-describedby="form-intro">
      {errorList.length > 0 && (
        <div ref={summaryRef} tabIndex={-1} className="error-summary">
          <Alert variant="error" heading={t.summary(errorList.length)} headingLevel={3}>
            <p>{t.summaryIntro}</p>
            <ul>
              {errorList.map((k) => (
                <li key={k}>
                  <a
                    href={`#${k}`}
                    onClick={(e) => {
                      // Jumping to an id scrolls but does not reliably focus
                      // the field, so do it by hand.
                      e.preventDefault();
                      document.getElementById(k)?.focus();
                    }}
                  >
                    {fieldLabel[k]}: {errors[k]}
                  </a>
                </li>
              ))}
            </ul>
          </Alert>
        </div>
      )}

      {/* Said before someone types out a housing-crisis message, not after. */}
      <p id="form-intro" style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 20 }}>
        {t.intro1} <strong>{t.intro2}</strong> {t.intro3}{' '}
        <a href={`tel:${siteConfig.phoneHref}`} className="prose-link">{siteConfig.phone}</a>.
      </p>

      <div style={{ display: 'grid', gap: 18 }}>
        <div>
          <label className="field-label" htmlFor="name">{t.nameLabel}</label>
          <input
            className="field" id="name" name="name" type="text" autoComplete="name"
            aria-required="true" aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          {errors.name && <p id="name-error" className="field-error"><span className="sr-only">{t.errorPrefix} </span>{errors.name}</p>}
        </div>

        <div>
          <label className="field-label" htmlFor="email">{t.emailLabel}</label>
          <input
            className="field" id="email" name="email" type="email" autoComplete="email"
            aria-required="true" aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && <p id="email-error" className="field-error"><span className="sr-only">{t.errorPrefix} </span>{errors.email}</p>}
        </div>

        <div>
          <label className="field-label" htmlFor="phone">{t.phoneLabel}</label>
          <input className="field" id="phone" name="phone" type="tel" autoComplete="tel" />
        </div>

        <fieldset className="field-group">
          <legend className="field-label">{t.contactMethod}</legend>
          {t.methods.map((m, i) => (
            <div key={m} className="field-choice">
              <input type="radio" id={`method-${i}`} name="method" value={m} defaultChecked={i === 2} />
              <label htmlFor={`method-${i}`}>{m}</label>
            </div>
          ))}
        </fieldset>

        <div>
          <label className="field-label" htmlFor="topic">{t.topicLabel}</label>
          <select className="field" id="topic" name="topic" defaultValue={t.topics[0]}>
            {t.topics.map((topic) => (
              <option key={topic} value={topic}>{topic}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="field-label" htmlFor="message">{t.messageLabel}</label>
          <textarea
            className="field" id="message" name="message" rows={5}
            aria-required="true" aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error message-hint' : 'message-hint'}
          />
          <p id="message-hint" className="field-hint">{t.messageHint}</p>
          {errors.message && <p id="message-error" className="field-error"><span className="sr-only">{t.errorPrefix} </span>{errors.message}</p>}
        </div>

        <button type="submit" className="btn-primary btn-block-phone" style={{ justifySelf: 'start' }}>
          {t.send} <Send size={16} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
