import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import BringList from '@/components/sections/BringList';
import FAQ from '@/components/sections/FAQ';
import { CTASection } from '@/components/sections/Sections';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { jsonLd } from '@/lib/jsonLd';
import OnThisPage from '@/components/ui/OnThisPage';
import StepList from '@/components/ui/StepList';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Who We Serve and Eligibility',
    description:
      'Find out who qualifies for free help at Freedom Ridge Veterans Resource Center, what to bring to your first visit, and how to get started.',
    heroTitle: 'Who we help',
    heroIntro: 'Veterans, service members, Guard and Reserve, and their families. Most of our services do not depend on your discharge status.',
    home: 'Home',
    eligibility: 'Eligibility',
    whoWeServeHeading: 'Who qualifies',
    whoWeServe: [
      'Veterans of every era and branch of service',
      'Active-duty service members and those transitioning out',
      'National Guard and Reserve members',
      'Military spouses, dependents, and survivors',
      'Caregivers of veterans',
      'Veterans regardless of discharge status (we can help you understand or upgrade a discharge)',
    ],
    notSure: 'Not sure whether you qualify for a VA benefit? An accredited service officer can check for you.',
    reachOut: 'Send us a message',
    andFigure: 'or ask at the front desk.',
    firstVisitHeading: 'What to bring',
    firstVisitIntro: 'Bring what you have. If you are missing something, come anyway. We can help you gather the rest.',
    whatToBring: [
      { item: 'DD-214', note: 'Your discharge paperwork, if you have it. If not, we can help you request it.' },
      { item: 'Photo ID', note: "A driver's license, state ID, or military ID." },
      { item: 'VA correspondence', note: 'Any recent letters or decisions from the VA, if your visit is benefits-related.' },
      { item: 'A list of your goals', note: 'Even a rough idea of what you need helps your navigator build a plan.' },
    ],
    startIntake: 'Start your intake',
    stepsHeading: 'How to get started',
    faqHeading: 'Common questions',
  },
  es: {
    title: 'A Quién Atendemos y Elegibilidad',
    description:
      'Descubra quién califica para ayuda gratuita en Freedom Ridge Veterans Resource Center, qué traer a su primera visita y cómo comenzar.',
    heroTitle: 'A quién ayudamos',
    heroIntro: 'Veteranos, militares en servicio, la Guardia y la Reserva, y sus familias. La mayoría de nuestros servicios no depende de su tipo de baja.',
    home: 'Inicio',
    eligibility: 'Elegibilidad',
    whoWeServeHeading: 'Quién califica',
    whoWeServe: [
      'Veteranos de toda época y rama del servicio',
      'Militares en servicio activo y quienes están en transición',
      'Miembros de la Guardia Nacional y la Reserva',
      'Cónyuges militares, dependientes y sobrevivientes',
      'Cuidadores de veteranos',
      'Veteranos sin importar el tipo de baja (podemos ayudarle a entender o mejorar una baja)',
    ],
    notSure: '¿No sabe si califica para un beneficio del VA? Un oficial de servicio acreditado puede revisarlo por usted.',
    reachOut: 'Envíenos un mensaje',
    andFigure: 'o pregunte en la recepción.',
    firstVisitHeading: 'Qué traer',
    firstVisitIntro: 'Traiga lo que tenga. Si le falta algo, venga de todos modos. Podemos ayudarle a reunir el resto.',
    whatToBring: [
      { item: 'DD-214', note: 'Sus documentos de baja, si los tiene. Si no, podemos ayudarle a solicitarlos.' },
      { item: 'Identificación con foto', note: 'Licencia de conducir, identificación estatal, o identificación militar.' },
      { item: 'Correspondencia del VA', note: 'Cualquier carta o decisión reciente del VA, si su visita está relacionada con beneficios.' },
      { item: 'Una lista de sus metas', note: 'Incluso una idea general de lo que necesita ayuda a su navegador a construir un plan.' },
    ],
    startIntake: 'Comience su admisión',
    stepsHeading: 'Cómo comenzar',
    faqHeading: 'Preguntas comunes',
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
            <h2 id="who-heading" style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.7rem)', lineHeight: 1.1, fontWeight: 800, marginBottom: 16 }}>
              {t.whoWeServeHeading}
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {t.whoWeServe.map((w) => (
                <li key={w} className="mark-item">
                  <span aria-hidden="true" className="chevron-bullet" />
                  {w}
                </li>
              ))}
            </ul>
            <div className="entry" style={{ marginTop: 28 }}>
              <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>
                {t.notSure}{' '}
                <Link href={localizedHref(locale, '/contact/')} className="prose-link">{t.reachOut}</Link> {t.andFigure}
              </p>
            </div>
          </div>

          <div>
            <h2 id="bring-heading" style={{ fontSize: 'clamp(1.8rem, 3.6vw, 2.7rem)', lineHeight: 1.1, fontWeight: 800, marginBottom: 16 }}>
              {t.firstVisitHeading}
            </h2>
            <p style={{ fontSize: 17, color: 'var(--text-muted)', marginBottom: 20 }}>
              {t.firstVisitIntro}
            </p>
            <BringList locale={locale} items={t.whatToBring} />
          </div>
        </div>
      </section>

      <section aria-labelledby="start-heading" className="section-tight" style={{ background: 'var(--bg-secondary)' }}>
        <div className="section-inner split">
          <h2 id="start-heading" className="split-heading">{t.stepsHeading}</h2>
          <div>
            <StepList steps={siteConfig.process.map((p) => ({ title: p.title, body: p.description }))} />
            <Link href={localizedHref(locale, '/contact/')} className="btn-primary btn-block-phone" style={{ marginTop: 28 }}>
              {t.startIntake}
            </Link>
          </div>
        </div>
      </section>

      <FAQ locale={locale} heading={t.faqHeading} />
      <CTASection locale={locale} />
    </PageShell>
  );
}
