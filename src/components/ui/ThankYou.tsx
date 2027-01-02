'use client';

import { type ReactNode, useEffect, useId, useRef } from 'react';

/* The thank-you window that opens once a form has passed its checks. The same one is on every demo.
   Nothing is ever sent, and the window says so. Colours come from the .thanks block in the site's CSS. */
const words = {
  en: {
    title: 'Thank you',
    lead: 'If you like this demo, contact Alec.',
    note: 'This is a sample site, so nothing you typed was sent or saved.',
    text: 'Text Alec at (209) 920-7285',
    email: 'Email hello@alectronicsolutions.com',
    close: 'Close',
  },
  es: {
    title: 'Gracias',
    lead: 'Si le gusta esta demostración, comuníquese con Alec.',
    note: 'Este es un sitio de muestra, así que nada de lo que escribió se envió ni se guardó.',
    text: 'Envíe un texto a Alec al (209) 920-7285',
    email: 'Escriba a hello@alectronicsolutions.com',
    close: 'Cerrar',
  },
};

type Props = { open: boolean; onClose: () => void; lang?: keyof typeof words; children?: ReactNode };

export default function ThankYou({ open, onClose, lang = 'en', children }: Props) {
  const box = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const id = useId();
  const t = words[lang];

  // A real modal: the browser keeps the focus inside, closes it on Escape and gives the focus back after.
  useEffect(() => {
    if (!open || !box.current || box.current.open) return;
    box.current.showModal();
    title.current?.focus();
  }, [open]);

  // A click on the dimmed page closes it too. Escape and the Close button do the same job for a keyboard.
  useEffect(() => {
    const el = box.current;
    const outside = (e: MouseEvent) => e.target === el && el?.close();
    el?.addEventListener('click', outside);
    return () => el?.removeEventListener('click', outside);
  }, []);

  return (
    <dialog ref={box} className="thanks" aria-labelledby={id} aria-describedby={`${id}-text`} onClose={onClose}>
      <div className="thanks-in">
        <div className="thanks-top">
          <h2 ref={title} id={id} tabIndex={-1}>
            {t.title}
          </h2>
          <button type="button" className="thanks-close" onClick={() => box.current?.close()}>
            {t.close}
          </button>
        </div>
        <div id={`${id}-text`}>
          <p className="thanks-lead">{t.lead}</p>
          <p className="thanks-note">{t.note}</p>
          {children}
        </div>
        <p className="thanks-acts">
          <a className="thanks-main" href="sms:+12099207285">
            {t.text}
          </a>
          <a href="mailto:hello@alectronicsolutions.com">{t.email}</a>
        </p>
      </div>
    </dialog>
  );
}
