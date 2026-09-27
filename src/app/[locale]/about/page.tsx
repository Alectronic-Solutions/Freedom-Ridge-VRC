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
    heroLabel: 'About us',
    heroTitle: 'Veteran-led, community-funded, built to serve',
    heroIntro: (founded: number) =>
      `Since ${founded}, we have helped more than 18,000 veterans and families find benefits, homes, careers, and care in the Sacramento region.`,
    home: 'Home',
    about: 'About',
    missionLabel: 'Our mission',
    missionHeading: 'No veteran should have to fight the system alone',
    story1:
      'Freedom Ridge began in a single donated office with two volunteer service officers and a simple promise: if a veteran walks through the door, we help. Today our team of navigators, clinicians, and peer specialists carries that same promise across four connected programs so no one falls through the cracks between them.',
    story2:
      'We are an independent nonprofit, funded by grants and neighbors who believe those who served deserve a community that shows up for them in return.',
    byTheNumbers: 'By the numbers',
    transparencyNote: 'We publish our board roster, spending breakdown, and audit practice in full.',
    transparencyLink: 'See financials and governance',
    teamLabel: 'Our team',
    teamHeading: 'People who have walked the path',
  },
  es: {
    title: 'Nosotros',
    description:
      'Freedom Ridge Veterans Resource Center es una organización sin fines de lucro 501(c)(3) dirigida por veteranos que atiende la región de Sacramento desde 2009. Conozca nuestra misión, valores y equipo.',
    heroLabel: 'Nosotros',
    heroTitle: 'Dirigidos por veteranos, financiados por la comunidad, hechos para servir',
    heroIntro: (founded: number) =>
      `Desde ${founded}, hemos ayudado a más de 18,000 veteranos y familias a encontrar beneficios, vivienda, carreras y atención en la región de Sacramento.`,
    home: 'Inicio',
    about: 'Nosotros',
    missionLabel: 'Nuestra misión',
    missionHeading: 'Ningún veterano debería enfrentar el sistema solo',
    story1:
      'Freedom Ridge comenzó en una sola oficina donada con dos oficiales de servicio voluntarios y una promesa sencilla: si un veterano cruza la puerta, lo ayudamos. Hoy, nuestro equipo de navegadores, clínicos y especialistas en apoyo entre pares mantiene esa misma promesa a través de cuatro programas conectados para que nadie quede sin atención entre ellos.',
    story2:
      'Somos una organización independiente sin fines de lucro, financiada por subvenciones y vecinos que creen que quienes sirvieron merecen una comunidad que también los respalde.',
    byTheNumbers: 'En números',
    transparencyNote: 'Publicamos completa la lista de nuestra junta, el desglose de gastos y nuestra práctica de auditoría.',
    transparencyLink: 'Vea las finanzas y la gobernanza',
    teamLabel: 'Nuestro equipo',
    teamHeading: 'Personas que han recorrido el mismo camino',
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
        label={t.heroLabel}
        title={t.heroTitle}
        intro={t.heroIntro(siteConfig.founded)}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.about, href: `/${locale}/about/` }]}
        image="/images/about-hero-flag.webp"
        imagePosition="center 95%"
      />

      {/* Mission / story */}
      <section aria-labelledby="mission-heading" className="section" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ display: 'grid', gap: 'clamp(28px, 4vw, 40px)', gridTemplateColumns: '1.4fr 1fr' }} className="about-cols section-inner">
          <div>
            <p className="section-label">{t.missionLabel}</p>
            <h2 id="mission-heading" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', fontWeight: 800, marginBottom: 16 }}>
              {t.missionHeading}
            </h2>
            <p style={{ fontSize: 17, color: 'var(--text-muted)', marginBottom: 16 }}>
              {siteConfig.mission}
            </p>
            <p style={{ fontSize: 16, color: 'var(--text-muted)', marginBottom: 16 }}>
              {t.story1}
            </p>
            <p style={{ fontSize: 16, color: 'var(--text-muted)', margin: 0 }}>
              {t.story2}
            </p>
          </div>

          <aside>
            <div className="card" style={{ padding: 'clamp(20px, 5vw, 26px) clamp(18px, 5vw, 24px)' }}>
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
            <p className="section-label">{t.teamLabel}</p>
            <h2 id="team-heading" style={{ fontSize: 'clamp(1.7rem, 3.5vw, 2.4rem)', fontWeight: 800, margin: 0 }}>
              {t.teamHeading}
            </h2>
          </div>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 22, gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))' }}>
            {siteConfig.team.map((m) => (
              <li key={m.name} className="card fade-section" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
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
                  <span
                    aria-hidden="true"
                    style={{
                      position: 'absolute', bottom: 0, left: 0, right: 0, height: 4,
                      background: 'linear-gradient(90deg, var(--flag-red) 0 50%, var(--flag-navy) 50% 100%)',
                    }}
                  />
                </div>
                <div style={{ padding: '18px 20px 22px' }}>
                  <p style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 2px', fontFamily: 'var(--font-heading)' }}>{m.name}</p>
                  <p style={{ fontSize: 14, color: 'var(--accent-500)', margin: '0 0 10px', fontWeight: 600 }}>{m.role}</p>
                  <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: 0, lineHeight: 1.6 }}>{m.bio}</p>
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
