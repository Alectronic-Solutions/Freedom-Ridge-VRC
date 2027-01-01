import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { localizedHref, type Locale } from '@/lib/i18n';

const copy = {
  en: {
    heading: 'What do you need help with?',
    tasks: [
      { title: 'File or appeal a VA claim', body: 'Free help from accredited service officers.', href: '/services/benefits-claims/' },
      { title: 'Find housing', body: 'Emergency beds, rent help, and eviction prevention.', href: '/services/housing/' },
      { title: 'Get a job', body: 'Resume help, training, and hiring events.', href: '/services/employment/' },
      { title: 'Talk to someone', body: 'Confidential counseling and veteran peer groups.', href: '/services/mental-health/' },
      { title: 'See if you qualify', body: 'Who we serve and what to bring to your first visit.', href: '/eligibility/' },
      { title: 'Get a form', body: 'Intake and records forms, on screen or to print.', href: '/forms/' },
    ],
  },
  es: {
    heading: '¿Con qué necesita ayuda?',
    tasks: [
      { title: 'Presentar o apelar un reclamo del VA', body: 'Ayuda gratuita de oficiales de servicio acreditados.', href: '/services/benefits-claims/' },
      { title: 'Encontrar vivienda', body: 'Camas de emergencia, ayuda con la renta y prevención de desalojos.', href: '/services/housing/' },
      { title: 'Conseguir empleo', body: 'Ayuda con su currículum, capacitación y ferias de empleo.', href: '/services/employment/' },
      { title: 'Hablar con alguien', body: 'Consejería confidencial y grupos de apoyo entre veteranos.', href: '/services/mental-health/' },
      { title: 'Ver si califica', body: 'A quién atendemos y qué traer a su primera visita.', href: '/eligibility/' },
      { title: 'Obtener un formulario', body: 'Formularios de admisión y expedientes, en pantalla o para imprimir.', href: '/forms/' },
    ],
  },
} as const;

/**
 * Top tasks, straight under the hero. VA.gov's homepage leads with what people
 * came to do, not with the organization's story, and so does this one: six
 * large targets, each a single link whose whole row is clickable.
 */
export default function TopTasks({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section aria-labelledby="tasks-heading" className="section top-tasks">
      <div className="section-inner top-tasks-cols">
        <h2 id="tasks-heading" className="band-heading">{t.heading}</h2>
        <ul className="top-tasks-list">
          {t.tasks.map(({ title, body, href }) => (
            <li key={href} className="entry">
              <Link href={localizedHref(locale, href)} className="top-task">
                <span>
                  <span className="top-task-title">{title}</span>
                  <span className="top-task-body">{body}</span>
                </span>
                <ArrowRight size={26} aria-hidden="true" className="top-task-arrow" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
