import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { CTASection } from '@/components/sections/Sections';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { ArrowRight, FileText, Clock, ShieldCheck } from 'lucide-react';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Volunteer',
    description:
      'Volunteer with Freedom Ridge Veterans Resource Center in Sacramento: peer mentoring, front desk, event crew, career coaching, driving, and pro bono professional work.',
    heroLabel: 'Volunteer',
    heroTitle: 'Bring what you have. We will find where it fits.',
    heroIntro: 'Some roles ask for four hours a month, some ask for an afternoon. All of them put you in the same room as the veterans we serve.',
    home: 'Home',
    getInvolved: 'Get Involved',
    volunteer: 'Volunteer',
    rolesLabel: 'Open roles',
    rolesHeading: 'Where we need people',
    veteranOnly: 'Veterans only',
    commitment: 'Commitment',
    stepsLabel: 'Getting started',
    stepsHeading: 'How it works',
    steps: [
      { n: '01', title: 'Send the application', text: 'Fill out the volunteer application on screen and print it, or just call us and we will go through it together.' },
      { n: '02', title: 'Talk it through', text: 'A short conversation about your time, your skills, and what you actually want out of this.' },
      { n: '03', title: 'Screening and training', text: 'A background check for roles working directly with veterans, plus role-specific training.' },
      { n: '04', title: 'Start your first shift', text: 'You are paired with an experienced volunteer for the first one. Nobody starts alone.' },
    ],
    apply: 'Get the volunteer application',
    questions: 'Questions first? Talk to us',
    screeningNote:
      'Roles working directly with veterans require a background check, which we pay for. A criminal record is not automatically disqualifying, and we will tell you plainly if a role is not going to work.',
  },
  es: {
    title: 'Voluntariado',
    description:
      'Sea voluntario en Freedom Ridge Veterans Resource Center en Sacramento: mentoría entre pares, recepción, equipo de eventos, asesoría de carrera, transporte y trabajo profesional pro bono.',
    heroLabel: 'Voluntariado',
    heroTitle: 'Traiga lo que tenga. Nosotros encontramos dónde encaja.',
    heroIntro: 'Algunos roles piden cuatro horas al mes, otros piden una tarde. Todos lo ponen en la misma sala que los veteranos a quienes servimos.',
    home: 'Inicio',
    getInvolved: 'Participa',
    volunteer: 'Voluntariado',
    rolesLabel: 'Roles disponibles',
    rolesHeading: 'Dónde necesitamos gente',
    veteranOnly: 'Solo veteranos',
    commitment: 'Compromiso',
    stepsLabel: 'Para comenzar',
    stepsHeading: 'Cómo funciona',
    steps: [
      { n: '01', title: 'Envíe la solicitud', text: 'Llene la solicitud de voluntariado en pantalla e imprímala, o simplemente llámenos y la revisamos juntos.' },
      { n: '02', title: 'Conversemos', text: 'Una charla breve sobre su tiempo, sus habilidades y lo que realmente quiere obtener de esto.' },
      { n: '03', title: 'Verificación y capacitación', text: 'Una verificación de antecedentes para los roles que trabajan directamente con veteranos, más capacitación según el rol.' },
      { n: '04', title: 'Su primer turno', text: 'Lo emparejamos con un voluntario con experiencia para el primero. Nadie empieza solo.' },
    ],
    apply: 'Obtener la solicitud de voluntariado',
    questions: '¿Tiene preguntas primero? Hable con nosotros',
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
        label={t.heroLabel}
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
            <p className="section-label">{t.rolesLabel}</p>
            <h2 id="roles-heading" style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)', fontWeight: 800, margin: 0 }}>
              {t.rolesHeading}
            </h2>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }} className="auto-grid">
            {siteConfig.volunteerRoles.map((r) => (
              <li key={r.title} className="card fade-section" style={{ padding: 'clamp(20px, 4vw, 24px)', display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
                  {/* minWidth: 0 so the title can shrink beside the nowrap tag
                      instead of pushing the row past the card. */}
                  <h3 style={{ fontSize: 17, fontWeight: 700, margin: 0, minWidth: 0 }}>{r.title}</h3>
                  {r.veteranOnly && (
                    <span className="role-tag">{t.veteranOnly}</span>
                  )}
                </div>
                <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: 0, flex: 1 }}>{r.text}</p>
                <p style={{ fontSize: 14, color: 'var(--text-faint)', margin: 0, display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                  <Clock size={14} aria-hidden="true" style={{ color: 'var(--accent-500)', flexShrink: 0, marginTop: 3 }} />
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
            <p className="section-label">{t.stepsLabel}</p>
            <h2 id="steps-heading" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, margin: 0 }}>
              {t.stepsHeading}
            </h2>
          </div>
          <ol style={{ listStyle: 'none', padding: 0, margin: 0 }} className="process-row">
            {t.steps.map((s) => (
              <li key={s.n} className="card fade-section process-step" style={{ padding: 'clamp(20px, 5vw, 26px) clamp(18px, 5vw, 24px)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <span className="process-badge" aria-hidden="true">{s.n}</span>
                <h3 style={{ fontSize: 17, fontWeight: 700, margin: '0 0 8px' }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: 0 }}>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Apply */}
      <section className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <div className="card" style={{ padding: 'clamp(22px, 5vw, 32px)' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 18 }}>
              {application && (
                <Link href={localizedHref(locale, `/forms/${application.slug}/`)} className="btn-primary">
                  <FileText size={17} aria-hidden="true" /> {t.apply}
                </Link>
              )}
              <Link href={localizedHref(locale, '/contact/')} className="btn-secondary">
                {t.questions} <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
            <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: 0, display: 'flex', gap: 9 }}>
              <ShieldCheck size={17} aria-hidden="true" style={{ color: 'var(--accent-500)', flexShrink: 0, marginTop: 2 }} />
              <span>{t.screeningNote}</span>
            </p>
          </div>
        </div>
      </section>

      <CTASection locale={locale} />
    </PageShell>
  );
}
