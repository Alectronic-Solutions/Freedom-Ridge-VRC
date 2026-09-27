import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import EventsList from '@/components/sections/EventsList';
import NewsletterSignup from '@/components/sections/NewsletterSignup';
import { CTASection } from '@/components/sections/Sections';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { jsonLd } from '@/lib/jsonLd';
import { upcomingEvents, pastEvents } from '@/lib/content';
import { formatEventDate } from '@/lib/format';

type Params = { locale: string };

/** Upcoming occurrences shown on the page. Six events x a few months each. */
const UPCOMING_LIMIT = 12;

const copy = {
  en: {
    title: 'Events, Clinics, and Job Fairs',
    description:
      'Upcoming events at Freedom Ridge Veterans Resource Center: job fairs, VA benefits and claims clinics, wellness days, and housing workshops. All free and open to veterans.',
    heroLabel: 'Events',
    heroTitle: 'Show up. Connect. Move forward.',
    heroIntro: 'Our events are free and open to veterans and families. Most repeat every month, so if you miss one the next is never far off.',
    home: 'Home',
    events: 'Events',
    upcomingHeading: 'Coming up',
    pastHeading: 'Recently held',
    pastIntro: 'Missed one? Every event below repeats. The next date is in the list above.',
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
    heroIntro: 'Nuestros eventos son gratuitos y abiertos a veteranos y familias. Casi todos se repiten cada mes, así que si pierde uno el siguiente nunca está lejos.',
    home: 'Inicio',
    events: 'Eventos',
    upcomingHeading: 'Próximamente',
    pastHeading: 'Realizados recientemente',
    pastIntro: '¿Se perdió uno? Todos los eventos de abajo se repiten. La próxima fecha está en la lista de arriba.',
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

  const upcoming = upcomingEvents(locale, UPCOMING_LIMIT);
  const past = pastEvents(locale, 4);

  // Only future occurrences go in the schema. Google drops Event entries whose
  // startDate has passed, and advertising a held event is exactly the problem
  // the schedule system exists to prevent.
  const eventsJsonLd = {
    '@context': 'https://schema.org',
    '@graph': upcoming.map((e) => ({
      '@type': 'Event',
      name: e.title,
      startDate: e.date,
      description: e.description,
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      eventStatus: 'https://schema.org/EventScheduled',
      location: {
        '@type': 'Place',
        name: e.location,
        address: {
          '@type': 'PostalAddress',
          addressLocality: siteConfig.address.city,
          addressRegion: siteConfig.address.region,
          addressCountry: 'US',
        },
      },
      organizer: { '@type': 'NGO', name: siteConfig.name, url: siteConfig.url },
      isAccessibleForFree: true,
    })),
  };

  return (
    <PageShell locale={locale} source="src/app/[locale]/events/page.tsx">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(eventsJsonLd) }} />
      <PageHero
        locale={locale}
        label={t.heroLabel}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.events, href: `/${locale}/events/` }]}
        image="/images/events-hero-parade.webp"
      />

      <section aria-labelledby="upcoming-heading" className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h2 id="upcoming-heading" style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, marginBottom: 20 }}>
            {t.upcomingHeading}
          </h2>
          <EventsList events={upcoming} locale={locale} />
        </div>
      </section>

      {past.length > 0 && (
        <section aria-labelledby="past-heading" className="section-tight" style={{ background: 'var(--bg-secondary)' }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <h2 id="past-heading" style={{ fontSize: 'clamp(1.3rem, 2.5vw, 1.7rem)', fontWeight: 800, marginBottom: 8 }}>
              {t.pastHeading}
            </h2>
            <p style={{ fontSize: 15, color: 'var(--text-muted)', marginBottom: 20 }}>{t.pastIntro}</p>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))' }}>
              {past.map((e) => (
                <li
                  key={`${e.id}-${e.date}`}
                  className="card"
                  style={{ padding: '16px 18px' }}
                >
                  <p style={{ fontSize: 14, color: 'var(--text-muted)', margin: '0 0 4px' }}>
                    {formatEventDate(e.date, locale)}
                  </p>
                  <p style={{ fontSize: 15, fontWeight: 700, color: 'var(--text-secondary)', margin: 0, fontFamily: 'var(--font-heading)' }}>
                    {e.title}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ maxWidth: 720, margin: '0 auto' }}>
          <NewsletterSignup locale={locale} />
          <p style={{ fontSize: 14, color: 'var(--text-faint)', marginTop: 20, textAlign: 'center' }}>
            {t.noticesNote} <Link href={localizedHref(locale, '/notices/')} className="prose-link">{t.noticesLink}</Link>.
          </p>
        </div>
      </section>

      <CTASection locale={locale} />
    </PageShell>
  );
}
