'use client';

import { useEffect, useRef, useState } from 'react';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { useLocale } from '@/components/ui/LocaleProvider';

const copy = {
  en: {
    question: 'Was this page helpful?',
    yes: 'Yes',
    no: 'No',
    thanks: 'Thank you for your feedback.',
    demo: 'This is a demo site, so your answer was not sent anywhere.',
  },
  es: {
    question: '¿Le fue útil esta página?',
    yes: 'Sí',
    no: 'No',
    thanks: 'Gracias por sus comentarios.',
    demo: 'Este es un sitio de demostración, así que su respuesta no se envió.',
  },
} as const;

/**
 * "Was this page helpful?" (VA.gov pattern). Demo only: like the contact form,
 * nothing is sent, and the thank-you says so. The buttons are replaced by the
 * message, so focus moves to it instead of being dropped to <body>.
 */
export default function PageFeedback() {
  const locale = useLocale();
  const t = copy[locale];
  const [answered, setAnswered] = useState(false);
  const thanksRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (answered) thanksRef.current?.focus();
  }, [answered]);

  if (answered) {
    return (
      <p ref={thanksRef} tabIndex={-1} role="status" className="page-feedback-thanks">
        <strong>{t.thanks}</strong> {t.demo}
      </p>
    );
  }

  return (
    <div className="page-feedback" role="group" aria-labelledby="page-feedback-q">
      <span id="page-feedback-q" className="page-feedback-q">{t.question}</span>
      <button type="button" className="btn-secondary page-feedback-btn" onClick={() => setAnswered(true)}>
        <ThumbsUp size={16} aria-hidden="true" /> {t.yes}
      </button>
      <button type="button" className="btn-secondary page-feedback-btn" onClick={() => setAnswered(true)}>
        <ThumbsDown size={16} aria-hidden="true" /> {t.no}
      </button>
    </div>
  );
}
