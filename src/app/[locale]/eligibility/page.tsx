import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import FAQ from '@/components/sections/FAQ';
import { CTASection } from '@/components/sections/Sections';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { jsonLd } from '@/lib/jsonLd';
import OnThisPage from '@/components/ui/OnThisPage';
import StepList from '@/components/ui/StepList';
import { Check, FileText, ArrowRight } from 'lucide-react';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Who We Serve and Eligibility',
    description:
      'Find out who qualifies for free help at Freedom Ridge Veterans Resource Center, what to bring to your first visit, and how to get started. No wrong door.',
    heroLabel: 'Eligibility',
    heroTitle: 'If you served, or love someone who did, you belong here',
    heroIntro: 'We keep the door wide open on purpose. Most services are available regardless of discharge status, and family members are welcome too.',
    home: 'Home',
    eligibility: 'Eligibility',
    whoWeServeLabel: 'Who we serve',
    whoWeServeHeading: 'You do not have to prove you are worthy of help',
    whoWeServe: [
      'Veterans of every era and branch of service',
      'Active-duty service members and those transitioning out',
      'National Guard and Reserve members',
      'Military spouses, dependents, and survivors',
      'Caregivers of veterans',
      'Veterans regardless of discharge status (we can help you understand or upgrade a discharge)',
    ],
    notSure: 'Not sure if you qualify for a specific VA benefit? That is exactly what our accredited service officers are for.',
    reachOut: 'Reach out',
    andFigure: 'and we will figure it out together.',
    firstVisitLabel: 'Your first visit',
    firstVisitHeading: 'What to bring',
    firstVisitIntro: 'Bring what you have. If you are missing something, come anyway. We can help you gather the rest.',
    whatToBring: [
      { item: 'DD-214', note: 'Your discharge paperwork, if you have it. If not, we can help you request it.' },
      { item: 'Photo ID', note: "A driver's license, state ID, or military ID." },
      { item: 'VA correspondence', note: 'Any recent letters or decisions from the VA, if your visit is benefits-related.' },
      { item: 'A list of your goals', note: 'Even a rough idea of what you need helps your navigator build a plan.' },
    ],
    costHeading: 'What this costs you',
    costStats: [
      { stat: '$0', label: 'Every service is free of charge' },
      { stat: 'Same week', label: 'Intake with no waitlist to start' },
      { stat: 'No wrong door', label: 'We connect you even if it is not our program' },
    ],
    startIntake: 'Start your intake',
    stepsLabel: 'Getting started',
    stepsHeading: 'How to get started',
    faqHeading: 'Common questions',
    faqLabel: 'Good to know',
  },
  es: {
    title: 'A Quién Atendemos y Elegibilidad',
    description:
      'Descubra quién califica para ayuda gratuita en Freedom Ridge Veterans Resource Center, qué traer a su primera visita y cómo comenzar. Sin puerta equivocada.',
    heroLabel: 'Elegibilidad',
    heroTitle: 'Si usted sirvió, o ama a alguien que lo hizo, aquí tiene un lugar',
    heroIntro: 'Mantenemos la puerta bien abierta a propósito. La mayoría de los servicios están disponibles sin importar el tipo de baja, y los familiares también son bienvenidos.',
    home: 'Inicio',
    eligibility: 'Elegibilidad',
    whoWeServeLabel: 'A quién atendemos',
    whoWeServeHeading: 'No tiene que demostrar que merece ayuda',
    whoWeServe: [
      'Veteranos de toda época y rama del servicio',
      'Militares en servicio activo y quienes están en transición',
      'Miembros de la Guardia Nacional y la Reserva',
      'Cónyuges militares, dependientes y sobrevivientes',
      'Cuidadores de veteranos',
      'Veteranos sin importar el tipo de baja (podemos ayudarle a entender o mejorar una baja)',
    ],
    notSure: '¿No está seguro si califica para un beneficio específico del VA? Para eso están nuestros oficiales de servicio acreditados.',
    reachOut: 'Comuníquese',
    andFigure: 'y lo resolveremos juntos.',
    firstVisitLabel: 'Su primera visita',
    firstVisitHeading: 'Qué traer',
    firstVisitIntro: 'Traiga lo que tenga. Si le falta algo, venga de todos modos. Podemos ayudarle a reunir el resto.',
    whatToBring: [
      { item: 'DD-214', note: 'Sus documentos de baja, si los tiene. Si no, podemos ayudarle a solicitarlos.' },
      { item: 'Identificación con foto', note: 'Licencia de conducir, identificación estatal, o identificación militar.' },
      { item: 'Correspondencia del VA', note: 'Cualquier carta o decisión reciente del VA, si su visita está relacionada con beneficios.' },
      { item: 'Una lista de sus metas', note: 'Incluso una idea general de lo que necesita ayuda a su navegador a construir un plan.' },
    ],
    costHeading: 'Lo que esto le cuesta',
    costStats: [
      { stat: '$0', label: 'Todos los servicios son gratuitos' },
      { stat: 'Misma semana', label: 'Admisión sin lista de espera para comenzar' },
      { stat: 'Sin puerta equivocada', label: 'Lo conectamos aunque no sea nuestro programa' },
    ],
    startIntake: 'Comience su admisión',
    stepsLabel: 'Para comenzar',
    stepsHeading: 'Cómo comenzar',
    faqHeading: 'Preguntas comunes',
    faqLabel: 'Bueno saberlo',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${locale}/eligibility/`, languages: { en: '/en/eligibility/', es: '/es/eligibility/', 'x-default': '/en/eligibility/' } },
  };
}

export default async function EligibilityPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: siteConfig.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <PageShell locale={locale} source="src/app/[locale]/eligibility/page.tsx">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqJsonLd) }} />
      <PageHero
        locale={locale}
        label={t.heroLabel}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.eligibility, href: `/${locale}/eligibility/` }]}
        image="/images/eligibility-writing.webp"
      />

      <section aria-labelledby="who-heading" className="section" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner">
          <OnThisPage
            locale={locale}
            items={[
              { id: 'who-heading', label: t.whoWeServeHeading },
              { id: 'bring-heading', label: t.firstVisitHeading },
              { id: 'start-heading', label: t.stepsHeading },
              { id: 'faq-heading', label: t.faqHeading },
            ]}
          />
        </div>
        <div style={{ display: 'grid', gap: 'clamp(28px, 4vw, 40px)', gridTemplateColumns: '1fr 1fr' }} className="about-cols section-inner">
          <div>
            <p className="section-label">{t.whoWeServeLabel}</p>
            <h2 id="who-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 800, marginBottom: 16 }}>
              {t.whoWeServeHeading}
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {t.whoWeServe.map((w) => (
                <li key={w} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <span aria-hidden="true" style={{ flexShrink: 0, width: 24, height: 24, borderRadius: 999, background: 'rgba(178,34,52,0.15)', color: 'var(--accent-500)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 1 }}>
                    <Check size={15} />
                  </span>
                  <span style={{ fontSize: 16, color: 'var(--text-secondary)' }}>{w}</span>
                </li>
              ))}
            </ul>
            <div className="card" style={{ padding: '20px 22px', marginTop: 28 }}>
              <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>
                {t.notSure}{' '}
                <Link href={localizedHref(locale, '/contact/')} className="prose-link">{t.reachOut}</Link> {t.andFigure}
              </p>
            </div>
          </div>

          <div>
            <p className="section-label">{t.firstVisitLabel}</p>
            <h2 id="bring-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 800, marginBottom: 16 }}>
              {t.firstVisitHeading}
            </h2>
            <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 20 }}>
              {t.firstVisitIntro}
            </p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {t.whatToBring.map((b) => (
                <li key={b.item} className="card" style={{ padding: '16px 18px', display: 'flex', gap: 12 }}>
                  <FileText size={20} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--accent-500)', marginTop: 2 }} />
                  <div>
                    <p style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 2px', fontFamily: 'var(--font-heading)' }}>{b.item}</p>
                    <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: 0 }}>{b.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="start-heading" className="section-tight" style={{ background: 'var(--bg-primary)', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="section-inner-narrow">
          <p className="section-label">{t.stepsLabel}</p>
          <h2 id="start-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', fontWeight: 800, marginBottom: 24 }}>
            {t.stepsHeading}
          </h2>
          <StepList steps={siteConfig.process.map((p) => ({ title: p.title, body: p.description }))} />
        </div>
      </section>

      <section aria-labelledby="cost-heading" style={{ padding: 'clamp(16px, 3vw, 24px) var(--gutter) clamp(48px, 7vw, 64px)', background: 'var(--bg-secondary)' }}>
        <h2 id="cost-heading" className="sr-only">{t.costHeading}</h2>
        <div className="section-inner" style={{ paddingTop: 'clamp(28px, 5vw, 40px)', display: 'grid', gap: 20, gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))' }}>
          {t.costStats.map((c) => (
            <div key={c.label} className="card fade-section" style={{ padding: 'clamp(20px, 5vw, 24px) clamp(18px, 5vw, 22px)' }}>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(24px, 5.5vw, 30px)', fontWeight: 800, color: 'var(--accent-500)', margin: '0 0 6px' }}>
                {c.stat}
              </p>
              <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>{c.label}</p>
            </div>
          ))}
        </div>
        <div className="section-inner" style={{ marginTop: 32, textAlign: 'center' }}>
          <Link href={localizedHref(locale, '/contact/')} className="btn-primary">
            {t.startIntake} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <FAQ locale={locale} heading={t.faqHeading} label={t.faqLabel} />
      <CTASection locale={locale} />
    </PageShell>
  );
}
