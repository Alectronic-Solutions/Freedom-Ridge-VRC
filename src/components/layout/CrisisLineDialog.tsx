'use client';

import { useEffect, useRef } from 'react';
import { Phone, MessageSquare, MessagesSquare, Ear, X, ExternalLink } from 'lucide-react';
import { getSiteConfig } from '@/lib/i18n';
import { useLocale } from '@/components/ui/LocaleProvider';

const copy = {
  en: {
    button: 'Talk to the Veterans Crisis Line now',
    buttonShort: 'Veterans Crisis Line',
    heading: 'Talk to the Veterans Crisis Line now',
    intro:
      'If you are a veteran in crisis or worried about one, connect with caring, qualified responders. Free and confidential, 24 hours a day, 7 days a week. You do not have to be enrolled in VA benefits or health care.',
    call: 'Call',
    thenPress: 'then press 1',
    text: 'Text',
    chat: 'Start a confidential chat',
    newTab: '(opens in a new tab)',
    tty: 'If you have hearing loss, call TTY:',
    emergency: 'If you are in immediate danger, call 911 or go to the nearest emergency room.',
    more: 'Get more resources at VeteransCrisisLine.net',
    close: 'Close',
  },
  es: {
    button: 'Hable ahora con la Línea de Crisis para Veteranos',
    buttonShort: 'Línea de Crisis para Veteranos',
    heading: 'Hable ahora con la Línea de Crisis para Veteranos',
    intro:
      'Si usted es un veterano en crisis o le preocupa uno, comuníquese con personal capacitado que le puede ayudar. Gratis y confidencial, las 24 horas del día, los 7 días de la semana. No necesita estar inscrito en los beneficios ni en la atención médica del VA.',
    call: 'Llame al',
    thenPress: 'y oprima 1',
    text: 'Envíe un texto al',
    chat: 'Inicie un chat confidencial (en inglés)',
    newTab: '(se abre en una pestaña nueva)',
    tty: 'Si tiene pérdida de audición, llame a la línea TTY:',
    emergency: 'Si está en peligro inmediato, llame al 911 o vaya a la sala de emergencias más cercana.',
    more: 'Más recursos en VeteransCrisisLine.net (en inglés)',
    close: 'Cerrar',
  },
} as const;

/**
 * VA.gov's crisis line pattern: a red button that is always in the header
 * (never dismissible) and opens a dialog listing every way to connect.
 *
 * Native <dialog> + showModal() gives the focus trap, Escape to close, and an
 * inert background for free. Focus goes back to the button on close, which
 * not every browser does on its own yet.
 *
 * Every number here is a REAL public resource (see CLAUDE.md). The TTY line is
 * the one VA.gov publishes; check changes against va.gov and
 * veteranscrisisline.net, in both languages.
 */
export default function CrisisLineDialog() {
  const locale = useLocale();
  const t = copy[locale];
  const { crisisLine } = getSiteConfig(locale);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => buttonRef.current?.focus();
    // A click on the backdrop lands on the <dialog> element itself.
    const onClick = (e: MouseEvent) => {
      if (e.target === dialog) dialog.close();
    };
    dialog.addEventListener('close', onClose);
    dialog.addEventListener('click', onClick);
    return () => {
      dialog.removeEventListener('close', onClose);
      dialog.removeEventListener('click', onClick);
    };
  }, []);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="crisis-button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
      >
        <Phone size={15} aria-hidden="true" />
        <span className="crisis-button-long">{t.button}</span>
        <span className="crisis-button-short">{t.buttonShort}</span>
      </button>

      <dialog ref={dialogRef} className="crisis-dialog" aria-labelledby="crisis-dialog-heading">
        <div className="crisis-dialog-inner">
          <div className="crisis-dialog-head">
            <h2 id="crisis-dialog-heading">{t.heading}</h2>
            <button type="button" className="crisis-dialog-close" onClick={() => dialogRef.current?.close()} aria-label={t.close}>
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <p className="crisis-dialog-intro">{t.intro}</p>
          <ul className="crisis-dialog-list">
            <li>
              <Phone size={20} aria-hidden="true" />
              <a href={`tel:${crisisLine.callHref}`}>
                {t.call} <span className="nowrap"><strong>{crisisLine.call}</strong> {t.thenPress}</span>
              </a>
            </li>
            <li>
              <MessageSquare size={20} aria-hidden="true" />
              <a href={`sms:${crisisLine.text}`}>
                {t.text} <strong>{crisisLine.text}</strong>
              </a>
            </li>
            <li>
              <MessagesSquare size={20} aria-hidden="true" />
              <a href={crisisLine.chatUrl} target="_blank" rel="noopener noreferrer">
                {t.chat} <span className="sr-only">{t.newTab}</span>
              </a>
            </li>
            <li>
              <Ear size={20} aria-hidden="true" />
              <span>
                {t.tty}{' '}
                <a href={`tel:${crisisLine.ttyHref}`}>
                  <strong>{crisisLine.tty}</strong>
                </a>
              </span>
            </li>
          </ul>
          <p className="crisis-dialog-emergency">{t.emergency}</p>
          <p className="crisis-dialog-more">
            <a href={crisisLine.siteUrl} target="_blank" rel="noopener noreferrer" className="prose-link">
              {t.more} <ExternalLink size={14} aria-hidden="true" />
              <span className="sr-only"> {t.newTab}</span>
            </a>
          </p>
        </div>
      </dialog>
    </>
  );
}
