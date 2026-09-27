import Link from 'next/link';
import { FileText, Home, Briefcase, HeartPulse, ClipboardCheck, FileDown, ArrowRight } from 'lucide-react';
import { localizedHref, type Locale } from '@/lib/i18n';

const copy = {
  en: {
    heading: 'What do you need help with?',
    tasks: [
      { icon: FileText, title: 'File or appeal a VA claim', body: 'Free help from accredited service officers.', href: '/services/benefits-claims/' },
      { icon: Home, title: 'Find housing', body: 'Emergency beds, rent help, and eviction prevention.', href: '/services/housing/' },
      { icon: Briefcase, title: 'Get a job', body: 'Resume help, training, and hiring events.', href: '/services/employment/' },
      { icon: HeartPulse, title: 'Talk to someone', body: 'Confidential counseling and veteran peer groups.', href: '/services/mental-health/' },
      { icon: ClipboardCheck, title: 'See if you qualify', body: 'Who we serve and what to bring to your first visit.', href: '/eligibility/' },
      { icon: FileDown, title: 'Get a form', body: 'Intake and records forms, on screen or to print.', href: '/forms/' },
    ],
  },
  es: {
    heading: '¿Con qué necesita ayuda?',
    tasks: [
      { icon: FileText, title: 'Presentar o apelar un reclamo del VA', body: 'Ayuda gratuita de oficiales de servicio acreditados.', href: '/services/benefits-claims/' },
      { icon: Home, title: 'Encontrar vivienda', body: 'Camas de emergencia, ayuda con la renta y prevención de desalojos.', href: '/services/housing/' },
      { icon: Briefcase, title: 'Conseguir empleo', body: 'Ayuda con su currículum, capacitación y ferias de empleo.', href: '/services/employment/' },
      { icon: HeartPulse, title: 'Hablar con alguien', body: 'Consejería confidencial y grupos de apoyo entre veteranos.', href: '/services/mental-health/' },
      { icon: ClipboardCheck, title: 'Ver si califica', body: 'A quién atendemos y qué traer a su primera visita.', href: '/eligibility/' },
      { icon: FileDown, title: 'Obtener un formulario', body: 'Formularios de admisión y expedientes, en pantalla o para imprimir.', href: '/forms/' },
    ],
  },
} as const;

/**
 * Top tasks, straight under the hero. VA.gov's homepage leads with what people
 * came to do, not with the organization's story, and so does this one: six
 * large targets, each a single link whose whole card is clickable.
 */
export default function TopTasks({ locale }: { locale: Locale }) {
  const t = copy[locale];
  return (
    <section aria-labelledby="tasks-heading" className="section-tight top-tasks">
      <div className="section-inner">
        <h2 id="tasks-heading" className="top-tasks-heading">{t.heading}</h2>
        <ul className="top-tasks-grid">
          {t.tasks.map(({ icon: Icon, title, body, href }) => (
            <li key={href}>
              <Link href={localizedHref(locale, href)} className="top-task">
                <Icon size={28} aria-hidden="true" className="top-task-icon" />
                <span className="top-task-text">
                  <span className="top-task-title">{title}</span>
                  <span className="top-task-body">{body}</span>
                </span>
                <ArrowRight size={20} aria-hidden="true" className="top-task-arrow" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
