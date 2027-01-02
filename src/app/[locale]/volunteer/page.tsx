import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { FileText } from 'lucide-react';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Volunteer',
    description:
      'Volunteer with Freedom Ridge Veterans Resource Center in Sacramento: peer mentoring, front desk, event crew, career coaching, driving, and pro bono professional work.',
    heroTitle: 'Volunteer with us',
    heroIntro: 'Some roles ask for four hours a month, some for a single afternoon. You will work alongside the veterans we serve.',
    home: 'Home',
    getInvolved: 'Get Involved',
    volunteer: 'Volunteer',
    rolesHeading: 'Where we need people',
    veteranOnly: 'Veterans only',
    commitment: 'Time',
    applyHeading: 'Apply',
    stepsHeading: 'How it works',
    steps: [
      { n: '1', title: 'Send the application', text: 'Fill out the volunteer application on screen and print it, or just call us and we will go through it together.' },
      { n: '2', title: 'Talk it through', text: 'A short conversation about your time, your skills, and the kind of work you would like.' },
      { n: '3', title: 'Screening and training', text: 'A background check for roles working directly with veterans, plus role-specific training.' },
      { n: '4', title: 'Start your first shift', text: 'You are paired with an experienced volunteer for the first one. Nobody starts alone.' },
    ],
    apply: 'Get the volunteer application',
    questions: 'Ask a question first',
    screeningNote:
      'Roles working directly with veterans require a background check, which we pay for. A criminal record is not automatically disqualifying, and we will tell you plainly if a role is not going to work.',
  },
  es: {
    title: 'Voluntariado',
    description:
      'Sea voluntario en Freedom Ridge Veterans Resource Center en Sacramento: mentoría entre pares, recepción, equipo de eventos, asesoría de carrera, transporte y trabajo profesional pro bono.',
    heroTitle: 'Sea voluntario con nosotros',
    heroIntro: 'Algunos puestos piden cuatro horas al mes, otros una sola tarde. Trabajará junto a los veteranos a quienes servimos.',
    home: 'Inicio',
    getInvolved: 'Participa',
    volunteer: 'Voluntariado',
    rolesHeading: 'Dónde necesitamos gente',
    veteranOnly: 'Solo veteranos',
    commitment: 'Tiempo',
    applyHeading: 'Solicitar',
    stepsHeading: 'Cómo funciona',
    steps: [
      { n: '1', title: 'Envíe la solicitud', text: 'Llene la solicitud de voluntariado en pantalla e imprímala, o simplemente llámenos y la revisamos juntos.' },
      { n: '2', title: 'Conversemos', text: 'Una charla breve sobre su tiempo, sus habilidades y el tipo de trabajo que le gustaría.' },
      { n: '3', title: 'Verificación y capacitación', text: 'Una verificación de antecedentes para los roles que trabajan directamente con veteranos, más capacitación según el rol.' },
      { n: '4', title: 'Su primer turno', text: 'Lo emparejamos con un voluntario con experiencia para el primero. Nadie empieza solo.' },
    ],
    apply: 'Obtener la solicitud de voluntariado',
    questions: 'Hacer una pregunta primero',
    screeningNote:
      'Los roles que trabajan directamente con veteranos requieren una verificación de antecedentes, que pagamos nosotros. Un antecedente penal no descalifica automáticamente, y le diremos con claridad si un rol no va a funcionar.',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${locale}/volunteer/`, languages: { en: '/en/volunteer/', es: '/es/volunteer/', 'x-default': '/en/volunteer/' } },
  };
}

export default async function VolunteerPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];
  const application = siteConfig.forms.find((f) => f.fileUrl.includes('volunteer-application'));

  return (
    <PageShell locale={locale} source="src/app/[locale]/volunteer/page.tsx">
      <PageHero
        locale={locale}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[
          { label: t.home, href: `/${locale}/` },
          { label: t.getInvolved, href: `/${locale}/get-involved/` },
          { label: t.volunteer, href: `/${locale}/volunteer/` },
        ]}
        image="/images/get-involved-hero-soldiers.webp"
        imagePosition="center 30%"
      />

      {/* Roles */}
      <section aria-labelledby="roles-heading" className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner">
          <div style={{ maxWidth: 620, marginBottom: 28 }}>
            <h2 id="roles-heading" style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)', fontWeight: 800, margin: 0 }}>
              {t.rolesHeading}
            </h2>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }} className="auto-grid">
            {siteConfig.volunteerRoles.map((r) => (
              <li key={r.title} className="entry" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
                  {/* minWidth: 0 so the title can shrink beside the nowrap tag
                      instead of pushing the row past the card. */}
                  <h3 style={{ fontSize: 'clamp(1.2rem, 1.9vw, 1.4rem)', lineHeight: 1.2, fontWeight: 700, margin: 0, minWidth: 0 }}>{r.title}</h3>
                  {r.veteranOnly && (
                    <span className="role-tag">{t.veteranOnly}</span>
                  )}
                </div>
                <p style={{ fontSize: 16, color: 'var(--text-muted)', margin: 0, flex: 1 }}>{r.text}</p>
                <p style={{ fontSize: 15, color: 'var(--text-secondary)', margin: 0 }}>
                  <span><strong style={{ fontWeight: 600 }}>{t.commitment}:</strong> {r.commitment}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section aria-labelledby="steps-heading" className="section-tight" style={{ background: 'var(--bg-secondary)' }}>
        <div className="section-inner">
          <div style={{ maxWidth: 620, marginBottom: 28 }}>
            <h2 id="steps-heading" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, margin: 0 }}>
              {t.stepsHeading}
            </h2>
          </div>
          <ol style={{ listStyle: 'none', padding: 0, margin: 0 }} className="process-row">
            {t.steps.map((s) => (
              <li key={s.n} className="entry process-step">
                <span className="process-badge" aria-hidden="true">{s.n}</span>
                <h3 className="process-step-title">{s.title}</h3>
                <p className="process-step-body">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Apply */}
      <section aria-labelledby="apply-heading" className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner split">
          <h2 id="apply-heading" className="split-heading">{t.applyHeading}</h2>
          <div>
            <div className="btn-row" style={{ marginBottom: 18 }}>
              {application && (
                <Link href={localizedHref(locale, `/forms/${application.slug}/`)} className="btn-primary">
                  <FileText size={17} aria-hidden="true" /> {t.apply}
                </Link>
              )}
              <Link href={localizedHref(locale, '/contact/')} className="btn-secondary">
                {t.questions}
              </Link>
            </div>
            <p style={{ fontSize: 16, color: 'var(--text-muted)', margin: 0, maxWidth: '38em' }}>{t.screeningNote}</p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
