import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import Prose from '@/components/sections/Prose';
import OnThisPage from '@/components/ui/OnThisPage';
import { getSiteConfig, type Locale } from '@/lib/i18n';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Terms of Use',
    description: 'The terms that govern use of the Freedom Ridge Veterans Resource Center website.',
    heroLabel: 'Terms',
    heroTitle: 'Terms of use',
    heroIntro: 'The basics of using this website. Plain language, no fine-print traps.',
    home: 'Home',
    terms: 'Terms',
    demoNote: ' This is a demonstration website created for portfolio purposes.',
    acceptanceHeading: 'Acceptance of terms',
    acceptanceBody: 'By using this website, you agree to these terms. If you do not agree, please do not use the site.',
    infoHeading: 'Informational purpose',
    infoBody:
      'Content on this site is provided for general informational purposes and does not constitute legal, medical, financial, or benefits advice. For advice about your specific situation, please contact our team directly or a qualified professional.',
    emergencyHeading: 'No emergency service',
    emergencyBody:
      'This website is not monitored around the clock and is not a substitute for emergency services. If you are in crisis, call the Veterans Crisis Line at 988 and press\u00A01, text\u00A0838255, or dial 911.',
    linksHeading: 'External links',
    linksBody:
      'We link to third-party resources we believe are trustworthy, but we do not control and are not responsible for their content or availability.',
    changesHeading: 'Changes',
    changesBody: 'We may update these terms from time to time. Continued use of the site after changes means you accept the updated terms.',
    contactHeading: 'Contact',
    phone: 'Phone:',
    email: 'Email:',
  },
  es: {
    title: 'Términos de Uso',
    description: 'Los términos que rigen el uso del sitio web de Freedom Ridge Veterans Resource Center.',
    heroLabel: 'Términos',
    heroTitle: 'Términos de uso',
    heroIntro: 'Lo esencial para usar este sitio web. Lenguaje claro, sin trampas en la letra pequeña.',
    home: 'Inicio',
    terms: 'Términos',
    demoNote: ' Este es un sitio web de demostración creado con fines de portafolio.',
    acceptanceHeading: 'Aceptación de los términos',
    acceptanceBody: 'Al usar este sitio web, usted acepta estos términos. Si no está de acuerdo, por favor no use el sitio.',
    infoHeading: 'Propósito informativo',
    infoBody:
      'El contenido de este sitio se proporciona con fines informativos generales y no constituye asesoría legal, médica, financiera, o de beneficios. Para asesoría sobre su situación específica, comuníquese directamente con nuestro equipo o con un profesional calificado.',
    emergencyHeading: 'No es un servicio de emergencia',
    emergencyBody:
      'Este sitio web no se monitorea las 24 horas y no sustituye a los servicios de emergencia. Si está en crisis, llame a la Línea de Crisis para Veteranos al 988 y oprima\u00A01, envíe un mensaje de texto al\u00A0838255, o marque al 911.',
    linksHeading: 'Enlaces externos',
    linksBody:
      'Enlazamos recursos de terceros que consideramos confiables, pero no controlamos ni somos responsables de su contenido o disponibilidad.',
    changesHeading: 'Cambios',
    changesBody: 'Podemos actualizar estos términos de vez en cuando. El uso continuo del sitio después de los cambios significa que acepta los términos actualizados.',
    contactHeading: 'Contacto',
    phone: 'Teléfono:',
    email: 'Correo electrónico:',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${locale}/terms/`, languages: { en: '/en/terms/', es: '/es/terms/', 'x-default': '/en/terms/' } },
  };
}

export default async function TermsPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];

  return (
    <PageShell locale={locale} source="src/app/[locale]/terms/page.tsx" usesConfig={false}>
      <PageHero
        locale={locale}
        label={t.heroLabel}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.terms, href: `/${locale}/terms/` }]}
        image="/images/legal-hero-flag.webp"
      />
      <Prose>
        <p>{t.demoNote.trim()}</p>
        <OnThisPage
          locale={locale}
          items={[
            { id: 'acceptance', label: t.acceptanceHeading },
            { id: 'info', label: t.infoHeading },
            { id: 'emergency', label: t.emergencyHeading },
            { id: 'links', label: t.linksHeading },
            { id: 'changes', label: t.changesHeading },
            { id: 'contact', label: t.contactHeading },
          ]}
        />

        <h2 id="acceptance">{t.acceptanceHeading}</h2>
        <p>{t.acceptanceBody}</p>

        <h2 id="info">{t.infoHeading}</h2>
        <p>{t.infoBody}</p>

        <h2 id="emergency">{t.emergencyHeading}</h2>
        <p>{t.emergencyBody}</p>

        <h2 id="links">{t.linksHeading}</h2>
        <p>{t.linksBody}</p>

        <h2 id="changes">{t.changesHeading}</h2>
        <p>{t.changesBody}</p>

        <h2 id="contact">{t.contactHeading}</h2>
        <ul>
          <li>{t.phone} <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a></li>
          <li>{t.email} <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
        </ul>
      </Prose>
    </PageShell>
  );
}
