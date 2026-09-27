import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { CTASection } from '@/components/sections/Sections';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { ArrowRight, ShieldCheck, Users, FileText } from 'lucide-react';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Financials and Governance',
    description:
      'Freedom Ridge Veterans Resource Center publishes its board roster, annual spending breakdown, audit practice, and public meeting schedule.',
    heroLabel: 'Transparency',
    heroTitle: 'Look at the books',
    heroIntro: 'We ask people to fund free services on trust. The least we can do is show exactly where the money goes and who decides.',
    home: 'Home',
    about: 'About',
    transparency: 'Transparency',
    moneyLabel: 'The money',
    moneyHeading: 'How the last fiscal year broke down',
    revenue: 'Total revenue',
    expenses: 'Total expenses',
    spendingHeading: 'Every dollar spent',
    programHeading: 'Inside program spending',
    ofSpending: 'of total spending',
    ofProgram: 'of program spending',
    boardLabel: 'Governance',
    boardHeading: 'Board of directors',
    boardIntro: 'The board sets policy, approves the budget, and meets quarterly in public session. Agendas are posted before each meeting and approved minutes after.',
    meetingsNote: 'Board meeting agendas and approved minutes',
    meetingsLink: 'are published on the notices page',
    docsHeading: 'Documents and filings',
    docsBody:
      'On a live site this section would link the audited financial statements, the IRS Form 990, and the annual report as downloadable PDFs. This is a demonstration site, so those filings do not exist.',
    fictionNote: 'All figures, board members, and financial details on this page are fictional demonstration content.',
    questions: 'Questions about our finances or governance?',
    contact: 'Contact us',
  },
  es: {
    title: 'Finanzas y Gobernanza',
    description:
      'Freedom Ridge Veterans Resource Center publica la lista de su junta directiva, el desglose anual de gastos, su práctica de auditoría y el calendario de reuniones públicas.',
    heroLabel: 'Transparencia',
    heroTitle: 'Revise las cuentas',
    heroIntro: 'Pedimos a la gente que financie servicios gratuitos por confianza. Lo mínimo que podemos hacer es mostrar con exactitud a dónde va el dinero y quién decide.',
    home: 'Inicio',
    about: 'Nosotros',
    transparency: 'Transparencia',
    moneyLabel: 'El dinero',
    moneyHeading: 'Cómo se distribuyó el último año fiscal',
    revenue: 'Ingresos totales',
    expenses: 'Gastos totales',
    spendingHeading: 'Cada dólar gastado',
    programHeading: 'Dentro del gasto en programas',
    ofSpending: 'del gasto total',
    ofProgram: 'del gasto en programas',
    boardLabel: 'Gobernanza',
    boardHeading: 'Junta directiva',
    boardIntro: 'La junta establece las políticas, aprueba el presupuesto y se reúne cada trimestre en sesión pública. Las agendas se publican antes de cada reunión y las minutas aprobadas después.',
    meetingsNote: 'Las agendas y minutas aprobadas de la junta',
    meetingsLink: 'se publican en la página de avisos',
    docsHeading: 'Documentos y declaraciones',
    docsBody:
      'En un sitio real, esta sección enlazaría los estados financieros auditados, el Formulario 990 del IRS y el informe anual como archivos PDF. Este es un sitio de demostración, así que esas declaraciones no existen.',
    fictionNote: 'Todas las cifras, miembros de la junta y detalles financieros de esta página son contenido ficticio de demostración.',
    questions: '¿Tiene preguntas sobre nuestras finanzas o gobernanza?',
    contact: 'Contáctenos',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${locale}/transparency/`, languages: { en: '/en/transparency/', es: '/es/transparency/', 'x-default': '/en/transparency/' } },
  };
}

/** A labelled proportion bar. Percent is in the text too, never colour alone. */
function ShareBar({ label, percent, note }: { label: string; percent: number; note: string }) {
  return (
    <li className="share-row">
      <div className="share-head">
        <span className="share-label">{label}</span>
        <span className="share-value">{percent}%</span>
      </div>
      <div className="share-track">
        <div className="share-fill" style={{ width: `${percent}%` }} />
      </div>
      <span className="sr-only">{`${percent}% ${note}`}</span>
    </li>
  );
}

export default async function TransparencyPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];
  const { financials } = siteConfig;

  return (
    <PageShell locale={locale} source="src/app/[locale]/transparency/page.tsx">
      <PageHero
        locale={locale}
        label={t.heroLabel}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[
          { label: t.home, href: `/${locale}/` },
          { label: t.about, href: `/${locale}/about/` },
          { label: t.transparency, href: `/${locale}/transparency/` },
        ]}
        image="/images/forms-hero-documents.jpg"
        imagePosition="center 40%"
      />

      {/* Money */}
      <section aria-labelledby="money-heading" className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner">
          <div style={{ maxWidth: 640, marginBottom: 28 }}>
            <p className="section-label">{t.moneyLabel}</p>
            <h2 id="money-heading" style={{ fontSize: 'clamp(1.6rem, 3.2vw, 2.2rem)', fontWeight: 800, margin: 0 }}>
              {t.moneyHeading}
            </h2>
          </div>

          <dl style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))', margin: '0 0 32px' }}>
            <div className="card" style={{ padding: '20px 22px' }}>
              <dt style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 4 }}>{t.revenue}</dt>
              <dd style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(26px, 5vw, 32px)', fontWeight: 800, color: 'var(--accent-500)', margin: 0 }}>
                {financials.revenue}
              </dd>
            </div>
            <div className="card" style={{ padding: '20px 22px' }}>
              <dt style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 4 }}>{t.expenses}</dt>
              <dd style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(26px, 5vw, 32px)', fontWeight: 800, color: 'var(--accent-500)', margin: 0 }}>
                {financials.expenses}
              </dd>
            </div>
          </dl>

          <div style={{ display: 'grid', gap: 'clamp(24px, 4vw, 40px)', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))' }}>
            <div>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 16 }}>{t.spendingHeading}</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {financials.breakdown.map((b) => (
                  <ShareBar key={b.label} label={b.label} percent={b.percent} note={t.ofSpending} />
                ))}
              </ul>
            </div>
            <div>
              <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 16 }}>{t.programHeading}</h3>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                {financials.programSplit.map((b) => (
                  <ShareBar key={b.label} label={b.label} percent={b.percent} note={t.ofProgram} />
                ))}
              </ul>
            </div>
          </div>

          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 24, display: 'flex', gap: 9 }}>
            <ShieldCheck size={17} aria-hidden="true" style={{ color: 'var(--accent-500)', flexShrink: 0, marginTop: 2 }} />
            <span>{financials.auditNote}</span>
          </p>
        </div>
      </section>

      {/* Board */}
      <section aria-labelledby="board-heading" className="section-tight" style={{ background: 'var(--bg-secondary)' }}>
        <div className="section-inner">
          <div style={{ maxWidth: 640, marginBottom: 24 }}>
            <p className="section-label">{t.boardLabel}</p>
            <h2 id="board-heading" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, margin: '0 0 12px' }}>
              {t.boardHeading}
            </h2>
            <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>{t.boardIntro}</p>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 14, gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))' }}>
            {siteConfig.board.map((m) => (
              <li key={m.name} className="card fade-section" style={{ padding: '18px 20px', display: 'flex', gap: 12 }}>
                <Users size={18} aria-hidden="true" style={{ color: 'var(--accent-500)', flexShrink: 0, marginTop: 3 }} />
                <div style={{ minWidth: 0 }}>
                  <p style={{ fontSize: 16, fontWeight: 700, margin: '0 0 2px', fontFamily: 'var(--font-heading)' }}>{m.name}</p>
                  <p style={{ fontSize: 14, fontWeight: 700, color: 'var(--accent-500)', margin: '0 0 4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {m.role}
                  </p>
                  <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: 0 }}>{m.affiliation}</p>
                </div>
              </li>
            ))}
          </ul>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 22, marginBottom: 0 }}>
            {t.meetingsNote}{' '}
            <Link href={localizedHref(locale, '/notices/')} className="prose-link">{t.meetingsLink}</Link>.
          </p>
        </div>
      </section>

      {/* Documents */}
      <section aria-labelledby="docs-heading" className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <div className="card" style={{ padding: 'clamp(22px, 5vw, 30px)' }}>
            <h2 id="docs-heading" style={{ fontSize: 'clamp(1.2rem, 2.4vw, 1.5rem)', fontWeight: 800, margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: 10 }}>
              <FileText size={20} aria-hidden="true" style={{ color: 'var(--accent-500)', flexShrink: 0 }} />
              {t.docsHeading}
            </h2>
            <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 16 }}>{t.docsBody}</p>
            <p style={{ fontSize: 14, color: 'var(--text-faint)', marginBottom: 20 }}>{t.fictionNote}</p>
            <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: 0 }}>
              {t.questions}{' '}
              <Link href={localizedHref(locale, '/contact/')} className="prose-link" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                {t.contact} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </p>
          </div>
        </div>
      </section>

      <CTASection locale={locale} />
    </PageShell>
  );
}
