import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import { CTASection } from '@/components/sections/Sections';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { jsonLd } from '@/lib/jsonLd';
import { formatEventDate, eventDateParts } from '@/lib/format';
import { Clock, MapPin, ArrowRight } from 'lucide-react';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Events, Clinics, and Job Fairs',
    description:
      'Upcoming events at Freedom Ridge Veterans Resource Center: job fairs, VA benefits and claims clinics, wellness days, and housing workshops. All free and open to veterans.',
    heroLabel: 'Events',
    heroTitle: 'Show up. Connect. Move forward.',
    heroIntro: 'Our events are free and open to veterans and families. No registration required unless noted, and walk-ins are always welcome.',
    home: 'Home',
    events: 'Events',
    dateTimeSr: 'Date and time: ',
    locationSr: 'Location: ',
    newsletter: 'Want these in your inbox? Ask about our monthly newsletter when you reach out.',
    contactUs: 'Contact us',
    noticesNote: 'Looking for board meeting agendas or public notices instead?',
    noticesLink: 'View public notices and meeting agendas',
  },
  es: {
    title: 'Eventos, Clínicas y Ferias de Empleo',
    description:
      'Próximos eventos en Freedom Ridge Veterans Resource Center: ferias de empleo, clínicas de beneficios y reclamos del VA, días de bienestar y talleres de vivienda. Todos gratuitos y abiertos a veteranos.',
    heroLabel: 'Eventos',
    heroTitle: 'Venga. Conéctese. Avance.',
    heroIntro: 'Nuestros eventos son gratuitos y abiertos a veteranos y familias. No se requiere inscripción salvo que se indique, y siempre se aceptan visitas sin cita.',
    home: 'Inicio',
    events: 'Eventos',
    dateTimeSr: 'Fecha y hora: ',
    locationSr: 'Ubicación: ',
    newsletter: '¿Quiere recibir esto en su correo? Pregunte por nuestro boletín mensual cuando se comunique con nosotros.',
    contactUs: 'Contáctenos',
    noticesNote: '¿Busca agendas de reuniones de la junta directiva o avisos públicos?',
    noticesLink: 'Vea los avisos públicos y agendas de reuniones',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${locale}/events/`, languages: { en: '/en/events/', es: '/es/events/', 'x-default': '/en/events/' } },
  };
}

export default async function EventsPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];

  const eventsJsonLd = {
    '@context': 'https://schema.org',
    '@graph': siteConfig.events.map((e) => ({
      '@type': 'Event',
      name: e.title,
      startDate: e.date,
      description: e.description,
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      location: { '@type': 'Place', name: e.location, address: 'Sacramento, CA' },
      organizer: { '@type': 'NGO', name: siteConfig.name, url: siteConfig.url },
      isAccessibleForFree: true,
    })),
  };

  return (
    <PageShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(eventsJsonLd) }} />
      <PageHero
        label={t.heroLabel}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.events, href: `/${locale}/events/` }]}
        image="/images/events-hero-parade.webp"
      />

      <section className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 18 }}>
          {siteConfig.events.map((e) => {
            const { month, day } = eventDateParts(e.date, locale);
            return (
              <article key={e.title} className="card fade-section" style={{ padding: 'clamp(18px, 4.5vw, 26px)', display: 'flex', gap: 'clamp(14px, 4vw, 22px)', flexWrap: 'wrap' }}>
                <div
                  aria-hidden="true"
                  style={{ flexShrink: 0, width: 'clamp(62px, 17vw, 76px)', textAlign: 'center', border: '1px solid var(--border-mid)', borderRadius: 12, padding: '12px 6px', height: 'fit-content' }}
                >
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-500)', letterSpacing: '0.08em' }}>{month}</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(24px, 5.5vw, 30px)', fontWeight: 800, color: 'var(--text-primary)' }}>{day}</div>
                </div>
                {/* minWidth:0, not 220: at 320px the card's inner box IS 220px, so a
                    220px floor left the text column with zero slack to shrink. */}
                <div style={{ flex: '1 1 200px', minWidth: 0 }}>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-500)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{e.category}</span>
                  <h2 style={{ fontSize: 'clamp(18px, 4vw, 21px)', fontWeight: 800, margin: '4px 0 10px' }}>{e.title}</h2>
                  <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 14 }}>{e.description}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 20px', fontSize: 14, color: 'var(--text-secondary)' }}>
                    <span style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                      <Clock size={15} aria-hidden="true" style={{ color: 'var(--accent-500)', flexShrink: 0, marginTop: 5 }} />
                      <span className="sr-only">{t.dateTimeSr}</span>
                      {formatEventDate(e.date, locale)}, {e.time}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                      <MapPin size={15} aria-hidden="true" style={{ color: 'var(--accent-500)', flexShrink: 0, marginTop: 5 }} />
                      <span className="sr-only">{t.locationSr}</span>
                      {e.location}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div style={{ maxWidth: 900, margin: '36px auto 0', textAlign: 'center' }}>
          <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 16 }}>
            {t.newsletter}
          </p>
          <Link href={localizedHref(locale, '/contact/')} className="btn-primary">
            {t.contactUs} <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <p style={{ fontSize: 14, color: 'var(--text-faint)', marginTop: 20 }}>
            {t.noticesNote} <Link href={localizedHref(locale, '/notices/')} className="prose-link">{t.noticesLink}</Link>.
          </p>
        </div>
      </section>

      <CTASection locale={locale} />
    </PageShell>
  );
}
