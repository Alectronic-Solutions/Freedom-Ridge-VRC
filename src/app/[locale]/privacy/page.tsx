import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import Prose from '@/components/sections/Prose';
import { getSiteConfig, type Locale } from '@/lib/i18n';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Privacy Policy',
    description:
      'How Freedom Ridge Veterans Resource Center collects, uses, and protects your information. Your trust and confidentiality come first.',
    heroLabel: 'Privacy',
    heroTitle: 'Privacy policy',
    heroIntro: 'Your story is yours. This policy explains what we collect, why, and how we protect it.',
    home: 'Home',
    privacy: 'Privacy',
    lastUpdated: 'Last updated: July 2026.',
    demoNote: ' This is a demonstration website. The policy below illustrates the kind of privacy commitment a real veterans resource center would publish.',
    collectHeading: 'Information we collect',
    collectBody:
      'When you contact us through this site, we collect only the information you choose to provide, such as your name, email, phone number, and the details of your request. We do not sell or rent your personal information to anyone.',
    useHeading: 'How we use your information',
    uses: [
      'To respond to your request and coordinate the services you ask for.',
      'To follow up on your progress and check in on your wellbeing.',
      'To improve our programs in aggregate, using de-identified information.',
    ],
    confidentialityHeading: 'Confidentiality',
    confidentialityBody:
      'Information you share with our benefits, housing, employment, and counseling teams is kept confidential and shared only as needed to deliver services, with your consent, or as required by law.',
    cookiesHeading: 'Cookies and analytics',
    cookiesBody:
      'This site uses minimal storage in your browser to remember your theme and language preferences and whether you have dismissed the crisis line banner. It does not use tracking cookies to build a profile of you.',
    choicesHeading: 'Your choices',
    choicesBody:
      'You may request access to, correction of, or deletion of the personal information you have shared with us at any time by contacting us using the details below.',
    contactHeading: 'Contact',
    phone: 'Phone:',
    email: 'Email:',
    mail: 'Mail:',
  },
  es: {
    title: 'Política de Privacidad',
    description:
      'Cómo Freedom Ridge Veterans Resource Center recopila, usa y protege su información. Su confianza y confidencialidad son lo primero.',
    heroLabel: 'Privacidad',
    heroTitle: 'Política de privacidad',
    heroIntro: 'Su historia le pertenece. Esta política explica qué recopilamos, por qué, y cómo lo protegemos.',
    home: 'Inicio',
    privacy: 'Privacidad',
    lastUpdated: 'Última actualización: julio de 2026.',
    demoNote: ' Este es un sitio web de demostración. La política a continuación ilustra el tipo de compromiso de privacidad que un centro de recursos para veteranos real publicaría.',
    collectHeading: 'Información que recopilamos',
    collectBody:
      'Cuando nos contacta a través de este sitio, recopilamos únicamente la información que usted decide proporcionar, como su nombre, correo electrónico, número de teléfono y los detalles de su solicitud. No vendemos ni alquilamos su información personal a nadie.',
    useHeading: 'Cómo usamos su información',
    uses: [
      'Para responder a su solicitud y coordinar los servicios que pide.',
      'Para dar seguimiento a su progreso y verificar su bienestar.',
      'Para mejorar nuestros programas de forma agregada, usando información sin identificar.',
    ],
    confidentialityHeading: 'Confidencialidad',
    confidentialityBody:
      'La información que comparte con nuestros equipos de beneficios, vivienda, empleo y consejería se mantiene confidencial y se comparte solo según sea necesario para brindar los servicios, con su consentimiento, o según lo exija la ley.',
    cookiesHeading: 'Cookies y análisis',
    cookiesBody:
      'Este sitio utiliza almacenamiento mínimo en su navegador para recordar sus preferencias de tema e idioma y si ha cerrado el aviso de la línea de crisis. No utiliza cookies de rastreo para crear un perfil de usted.',
    choicesHeading: 'Sus opciones',
    choicesBody:
      'Puede solicitar acceso, corrección o eliminación de la información personal que ha compartido con nosotros en cualquier momento, contactándonos con los datos a continuación.',
    contactHeading: 'Contacto',
    phone: 'Teléfono:',
    email: 'Correo electrónico:',
    mail: 'Correo postal:',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${locale}/privacy/`, languages: { en: '/en/privacy/', es: '/es/privacy/', 'x-default': '/en/privacy/' } },
  };
}

export default async function PrivacyPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];

  return (
    <PageShell>
      <PageHero
        label={t.heroLabel}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.privacy, href: `/${locale}/privacy/` }]}
        image="/images/legal-hero-flag.webp"
      />
      <Prose>
        <p><strong>{t.lastUpdated}</strong>{t.demoNote}</p>

        <h2>{t.collectHeading}</h2>
        <p>{t.collectBody}</p>

        <h2>{t.useHeading}</h2>
        <ul>
          {t.uses.map((u) => (
            <li key={u}>{u}</li>
          ))}
        </ul>

        <h2>{t.confidentialityHeading}</h2>
        <p>{t.confidentialityBody}</p>

        <h2>{t.cookiesHeading}</h2>
        <p>{t.cookiesBody}</p>

        <h2>{t.choicesHeading}</h2>
        <p>{t.choicesBody}</p>

        <h2>{t.contactHeading}</h2>
        <ul>
          <li>{t.phone} <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a></li>
          <li>{t.email} <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
          <li>{t.mail} {siteConfig.address.full}</li>
        </ul>
      </Prose>
    </PageShell>
  );
}
