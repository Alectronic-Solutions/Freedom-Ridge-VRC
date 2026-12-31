'use client';

import { type ComponentType, useEffect, useState } from 'react';
import { BASE_PATH } from '@/lib/asset';
import { useLocale } from '@/components/ui/LocaleProvider';
import type { DemoChatProps } from './DemoChat';

/**
 * The AI chat, fetched after the window load event so it never slows the first
 * paint. It is a sample assistant for a fictional organization, so the note
 * inside it says so and gives the real Crisis Line. The crisis answer itself is
 * a fixed reply from the server, never written by the AI.
 */
const theme: DemoChatProps['theme'] = {
  '--chat-main': '#1B2A48',
  '--chat-on-main': '#F4EFE3',
  '--chat-paper': '#F4EFE3',
  '--chat-card': '#FFFFFF',
  '--chat-ink': '#1B2A48',
  '--chat-line': '#7D7563',
  '--chat-font': 'var(--font-body), Arial, sans-serif',
  '--chat-head-font': 'var(--font-heading), Georgia, serif',
  '--chat-radius': '6px',
};

const copy = {
  en: {
    note: 'An AI assistant for a sample organization. It can be wrong. In a crisis, call 988 and press 1, or text 838255.',
    greeting: 'Hello. I can explain the services, who qualifies, what to bring, and the events. What do you need help with?',
    starters: ['How do I start a VA claim?', 'I might lose my apartment', 'What do I bring to my first visit?'],
    words: {
      region: 'Chat',
      launcher: 'Ask a question',
      title: 'Ask Freedom Ridge',
      close: 'Close chat',
      log: 'Conversation',
      you: 'You: ',
      assistant: 'Assistant: ',
      waiting: 'Answering...',
      label: 'Your question',
      placeholder: 'Type your question',
      send: 'Send',
      failed: 'I could not answer just now. Please try again in a moment.',
      offline: 'The chat could not connect. Check your connection and try again.',
    },
    pages: {
      '/services': 'Services', '/services/benefits-claims': 'Benefits and claims', '/services/housing': 'Housing', '/services/employment': 'Employment',
      '/services/mental-health': 'Mental health', '/eligibility': 'Who we serve', '/resources': 'Resource directory', '/forms': 'Forms', '/events': 'Events',
      '/contact': 'Contact', '/volunteer': 'Volunteer', '/donate': 'Donate', '/language-assistance': 'Language help',
    },
  },
  es: {
    note: 'Un asistente de IA para una organización de muestra. Puede equivocarse. En una crisis, llame al 988 y oprima 1, o envíe un texto al 838255.',
    greeting: 'Hola. Puedo explicarle los servicios, quién califica, qué traer y los eventos. ¿Con qué necesita ayuda?',
    starters: ['¿Cómo empiezo un reclamo del VA?', 'Podría perder mi apartamento', '¿Qué traigo a mi primera visita?'],
    words: {
      region: 'Chat',
      launcher: 'Haga una pregunta',
      title: 'Pregunte a Freedom Ridge',
      close: 'Cerrar el chat',
      log: 'Conversación',
      you: 'Usted: ',
      assistant: 'Asistente: ',
      waiting: 'Respondiendo...',
      label: 'Su pregunta',
      placeholder: 'Escriba su pregunta',
      send: 'Enviar',
      failed: 'No pude responder en este momento. Inténtelo de nuevo en un momento.',
      offline: 'El chat no pudo conectarse. Revise su conexión e inténtelo de nuevo.',
    },
    pages: {
      '/services': 'Servicios', '/services/benefits-claims': 'Beneficios y reclamos', '/services/housing': 'Vivienda', '/services/employment': 'Empleo',
      '/services/mental-health': 'Salud mental', '/eligibility': 'A quién atendemos', '/resources': 'Directorio de recursos', '/forms': 'Formularios', '/events': 'Eventos',
      '/contact': 'Contacto', '/volunteer': 'Voluntariado', '/donate': 'Donar', '/language-assistance': 'Ayuda con el idioma',
    },
  },
};

export default function ChatLoader() {
  const locale = useLocale();
  const [Chat, setChat] = useState<ComponentType<DemoChatProps> | null>(null);
  useEffect(() => {
    let gone = false;
    const start = () => {
      void import('./DemoChat').then((m) => {
        if (!gone) setChat(() => m.DemoChat);
      });
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => {
      gone = true;
      window.removeEventListener('load', start);
    };
  }, []);
  return Chat ? <Chat key={locale} site="freedom-ridge" base={`${BASE_PATH}/${locale}`} theme={theme} {...copy[locale]} /> : null;
}
