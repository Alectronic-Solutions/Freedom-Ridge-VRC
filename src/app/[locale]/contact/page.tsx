import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import ContactForm from '@/components/sections/ContactForm';
import StepList from '@/components/ui/StepList';
import { getSiteConfig, type Locale } from '@/lib/i18n';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Contact Us',
    description:
      'Get in touch with Freedom Ridge Veterans Resource Center in Sacramento. Call, email, or send a message. Free, confidential, same-week intake with no waitlist.',
    heroLabel: 'Contact',
    heroTitle: 'Reach out. We are ready to help.',
    heroIntro: 'Call, email, walk in, or send the form below. Intake is free and confidential, and there is no waitlist just to get started.',
    home: 'Home',
    contact: 'Contact',
    waysToReach: 'Ways to reach us',
    callUs: 'Call us',
    emailUs: 'Email us',
    visitUs: 'Visit us',
    hours: 'Hours',
    sendMessage: 'Send us a message',
    mapTitle: (name: string) => `Map showing ${name} in the Sacramento area`,
    nextHeading: 'What happens next',
    next: [
      { title: 'We reply within one business day', body: 'A navigator calls or emails you back, the way you asked us to.' },
      { title: 'A short intake conversation', body: 'About 20 minutes, by phone or in person. We ask about your service, your household, and what you need.' },
      { title: 'Your first appointment', body: 'Usually the same week. Bring your DD-214 and a photo ID if you have them. If you do not, come anyway.' },
    ],
  },
  es: {
    title: 'Contáctenos',
    description:
      'Comuníquese con Freedom Ridge Veterans Resource Center en Sacramento. Llame, envíe un correo electrónico o un mensaje. Admisión gratuita, confidencial, en la misma semana y sin lista de espera.',
    heroLabel: 'Contacto',
    heroTitle: 'Comuníquese. Estamos listos para ayudar.',
    heroIntro: 'Llame, envíe un correo electrónico, visítenos, o envíe el formulario a continuación. La admisión es gratuita y confidencial, y no hay lista de espera solo para comenzar.',
    home: 'Inicio',
    contact: 'Contacto',
    waysToReach: 'Formas de contactarnos',
    callUs: 'Llámenos',
    emailUs: 'Escríbanos',
    visitUs: 'Visítenos',
    hours: 'Horario',
    sendMessage: 'Envíenos un mensaje',
    mapTitle: (name: string) => `Mapa que muestra a ${name} en el área de Sacramento`,
    nextHeading: 'Qué pasa después',
    next: [
      { title: 'Le respondemos en un día hábil', body: 'Un navegador le llama o le escribe, de la forma que usted nos pidió.' },
      { title: 'Una breve conversación de admisión', body: 'Unos 20 minutos, por teléfono o en persona. Le preguntamos sobre su servicio, su hogar y lo que necesita.' },
      { title: 'Su primera cita', body: 'Por lo general, la misma semana. Traiga su DD-214 y una identificación con foto si los tiene. Si no, venga de todos modos.' },
    ],
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${locale}/contact/`, languages: { en: '/en/contact/', es: '/es/contact/', 'x-default': '/en/contact/' } },
  };
}

export default async function ContactPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];

  return (
    <PageShell locale={locale} source="src/app/[locale]/contact/page.tsx">
      <PageHero
        locale={locale}
        label={t.heroLabel}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.contact, href: `/${locale}/contact/` }]}
        image="/images/contact-hero-radio.webp"
        imagePosition="center 40%"
      />

      <section className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div style={{ display: 'grid', gap: 'clamp(30px, 4vw, 44px)', gridTemplateColumns: '1fr 1fr' }} className="contact-cols section-inner">
          {/* Details */}
          <div>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, marginBottom: 22 }}>{t.waysToReach}</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 18 }}>
              <li style={{ display: 'flex', gap: 14, minWidth: 0 }}>
                <Phone size={22} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--accent-500)', marginTop: 2 }} />
                <div>
                  <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: '0 0 2px' }}>{t.callUs}</p>
                  <a href={`tel:${siteConfig.phoneHref}`} style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)', textDecoration: 'none', fontFamily: 'var(--font-heading)', display: 'inline-block', padding: '3px 0' }}>
                    {siteConfig.phone}
                  </a>
                </div>
              </li>
              <li style={{ display: 'flex', gap: 14, minWidth: 0 }}>
                <Mail size={22} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--accent-500)', marginTop: 2 }} />
                <div>
                  <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: '0 0 2px' }}>{t.emailUs}</p>
                  <a href={`mailto:${siteConfig.email}`} style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)', textDecoration: 'none', fontFamily: 'var(--font-heading)', display: 'inline-block', padding: '3px 0' }}>
                    {siteConfig.email}
                  </a>
                </div>
              </li>
              <li style={{ display: 'flex', gap: 14, minWidth: 0 }}>
                <MapPin size={22} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--accent-500)', marginTop: 2 }} />
                <div>
                  <p style={{ fontSize: 15, color: 'var(--text-muted)', margin: '0 0 2px' }}>{t.visitUs}</p>
                  <address style={{ fontSize: 16, color: 'var(--text-secondary)', fontStyle: 'normal', lineHeight: 1.5 }}>
                    {siteConfig.address.street}<br />
                    {siteConfig.address.city}, {siteConfig.address.region} {siteConfig.address.postalCode}
                  </address>
                </div>
              </li>
            </ul>

            {/* Hours */}
            <div className="card" style={{ padding: '22px 22px', marginTop: 26 }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 14, display: 'flex', alignItems: 'center', gap: 8 }}>
                <Clock size={18} aria-hidden="true" style={{ color: 'var(--accent-500)' }} /> {t.hours}
              </h3>
              <dl style={{ margin: 0, display: 'grid', gap: 8 }}>
                {siteConfig.hours.map((h) => (
                  <div key={h.day} style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 15 }}>
                    {/* flexShrink: 0 so the day name is never squeezed narrow
                        enough to break; the time is what should wrap. */}
                    <dt style={{ color: 'var(--text-muted)', flexShrink: 0 }}>{h.day}</dt>
                    <dd style={{ color: 'var(--text-secondary)', margin: 0, fontWeight: 600, textAlign: 'right' }}>{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Map: OpenStreetMap embed, zoomed out around Sacramento (no API key/script needed) */}
            <div
              className="card"
              style={{ marginTop: 20, borderRadius: 16, overflow: 'hidden' }}
            >
              {/* Third-party frame: no referrer leaks the visiting page, and the
                  sandbox keeps it from navigating the top-level window. */}
              <iframe
                title={t.mapTitle(siteConfig.name)}
                src="https://www.openstreetmap.org/export/embed.html?bbox=-121.62%2C38.50%2C-121.37%2C38.66&layer=mapnik&marker=38.5816%2C-121.4944"
                loading="lazy"
                referrerPolicy="no-referrer"
                sandbox="allow-scripts allow-same-origin allow-popups"
                style={{ width: '100%', aspectRatio: '16 / 10', maxHeight: 260, border: 0, display: 'block' }}
              />
              <p style={{ margin: '8px 0 0', padding: '0 16px 12px', fontSize: 14, color: 'var(--text-muted)' }}>
                {siteConfig.address.full}
              </p>
            </div>
          </div>

          {/* Form */}
          <div>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 800, marginBottom: 22 }}>{t.sendMessage}</h2>
            <ContactForm locale={locale} />

            <h2 style={{ fontSize: 'clamp(1.4rem, 2.6vw, 1.7rem)', fontWeight: 800, margin: '40px 0 20px' }}>{t.nextHeading}</h2>
            <StepList steps={t.next.map((n) => ({ title: n.title, body: n.body }))} />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
