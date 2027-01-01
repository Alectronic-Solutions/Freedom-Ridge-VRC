import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { ValuesGrid, CTASection } from '@/components/sections/Sections';
import Link from 'next/link';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { asset } from '@/lib/asset';

type Params = { locale: string };

const copy = {
  en: {
    title: 'About Us',
    description:
      'Freedom Ridge Veterans Resource Center is a veteran-led 501(c)(3) nonprofit serving the Sacramento region since 2009. Meet our mission, values, and team.',
    heroTitle: (founded: number) => `Run by veterans in Sacramento since ${founded}`,
    heroIntro: 'An independent nonprofit, paid for by grants and donations. We work with the VA, but we are not part of it.',
    home: 'Home',
    about: 'About',
    missionHeading: 'How we started',
    nowHeading: 'What we do now',
    story1:
      'Freedom Ridge began in one donated office with two volunteer service officers and one rule: if a veteran walks in, we help. The rule has not changed. The office has.',
    story2:
      'Navigators, counselors, and peer specialists now run four programs on one floor, so your housing navigator can walk your claim question down the hall instead of giving you another phone number.',
    byTheNumbers: 'At a glance',
    transparencyNote: 'We publish our board roster, spending breakdown, and audit practice in full.',
    transparencyLink: 'See financials and governance',
    teamHeading: 'The staff',
  },
  es: {
    title: 'Nosotros',
    description:
      'Freedom Ridge Veterans Resource Center es una organización sin fines de lucro 501(c)(3) dirigida por veteranos que atiende la región de Sacramento desde 2009. Conozca nuestra misión, valores y equipo.',
    heroTitle: (founded: number) => `Dirigidos por veteranos en Sacramento desde ${founded}`,
    heroIntro: 'Una organización independiente sin fines de lucro, financiada con subvenciones y donaciones. Trabajamos con el VA, pero no somos parte de él.',
    home: 'Inicio',
    about: 'Nosotros',
    missionHeading: 'Cómo empezamos',
    nowHeading: 'Qué hacemos hoy',
    story1:
      'Freedom Ridge comenzó en una oficina donada con dos oficiales de servicio voluntarios y una regla: si un veterano entra, lo ayudamos. La regla no ha cambiado. La oficina sí.',
    story2:
      'Navegadores, consejeros y especialistas de apoyo entre pares llevan hoy cuatro programas en un mismo piso, así que su navegador de vivienda puede llevar su pregunta sobre un reclamo al final del pasillo en lugar de darle otro número de teléfono.',
    byTheNumbers: 'En pocas palabras',
    transparencyNote: 'Publicamos completa la lista de nuestra junta, el desglose de gastos y nuestra práctica de auditoría.',
    transparencyLink: 'Vea las finanzas y la gobernanza',
    teamHeading: 'El equipo',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${locale}/about/`, languages: { en: '/en/about/', es: '/es/about/', 'x-default': '/en/about/' } },
  };
}

export default async function AboutPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];

  return (
    <PageShell locale={locale} source="src/app/[locale]/about/page.tsx">
      <PageHero
        locale={locale}
        title={t.heroTitle(siteConfig.founded)}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.about, href: `/${locale}/about/` }]}
        image="/images/about-hero-flag.webp"
        imagePosition="center 95%"
      />

      {/* Mission / story */}
      <section aria-labelledby="mission-heading" className="section" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ display: 'grid', gap: 'clamp(28px, 4vw, 40px)', gridTemplateColumns: '1.4fr 1fr' }} className="about-cols section-inner">
          <div>
            <h2 id="mission-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', fontWeight: 800, marginBottom: 16 }}>
              {t.missionHeading}
            </h2>
            <p style={{ fontSize: 18, lineHeight: 1.65, color: 'var(--text-secondary)', margin: 0, maxWidth: '36em' }}>{t.story1}</p>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', fontWeight: 800, margin: '40px 0 16px' }}>{t.nowHeading}</h2>
            <p style={{ fontSize: 18, lineHeight: 1.65, color: 'var(--text-secondary)', margin: '0 0 16px', maxWidth: '36em' }}>{siteConfig.mission}</p>
            <p style={{ fontSize: 18, lineHeight: 1.65, color: 'var(--text-secondary)', margin: 0, maxWidth: '36em' }}>{t.story2}</p>
          </div>

          <aside>
            <div className="panel" style={{ padding: 'clamp(20px, 5vw, 26px) clamp(18px, 5vw, 24px)' }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, marginBottom: 18 }}>{t.byTheNumbers}</h2>
              <dl style={{ display: 'grid', gap: 18, margin: 0 }}>
                {siteConfig.stats.map((s) => (
                  <div key={s.label}>
                    <dt style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(22px, 5vw, 26px)', fontWeight: 800, color: 'var(--accent-500)' }}>{s.value}</dt>
                    <dd style={{ fontSize: 14, color: 'var(--text-muted)', margin: 0 }}>{s.label}</dd>
                  </div>
                ))}
              </dl>
              <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: '20px 0 0', paddingTop: 16, borderTop: '1px solid var(--border-subtle)' }}>
                {t.transparencyNote}{' '}
                <Link href={localizedHref(locale, '/transparency/')} className="prose-link">{t.transparencyLink}</Link>.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <ValuesGrid locale={locale} />

      {/* Team */}
      <section aria-labelledby="team-heading" className="section" style={{ background: 'var(--bg-secondary)' }}>
        <div className="section-inner">
          <div style={{ marginBottom: 36, maxWidth: 620 }}>
            <h2 id="team-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.4rem)', fontWeight: 800, margin: 0 }}>
              {t.teamHeading}
            </h2>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid' }} className="people">
            {siteConfig.team.map((m) => (
              <li key={m.name} className="person">
                <div style={{ position: 'relative', aspectRatio: '1 / 1', overflow: 'hidden', background: 'var(--flag-navy)' }}>
                  {/* Already a small hand-sized webp (8-28 KB) and this is a
                      static export, so next/image would add nothing. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(m.photo)}
                    alt=""
                    width={480}
                    height={480}
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div style={{ paddingTop: 14 }}>
                  <p style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 2px', fontFamily: 'var(--font-heading)' }}>{m.name}</p>
                  <p style={{ fontSize: 15, color: 'var(--accent-500)', margin: '0 0 10px', fontWeight: 600 }}>{m.role}</p>
                  <p style={{ fontSize: 16, color: 'var(--text-muted)', margin: 0, lineHeight: 1.6 }}>{m.bio}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection locale={locale} />
    </PageShell>
  );
}
