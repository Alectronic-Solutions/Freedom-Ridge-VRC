import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import PostalAddress from '@/components/ui/PostalAddress';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Nondiscrimination Notice',
    description: 'Freedom Ridge Veterans Resource Center does not discriminate. Read our nondiscrimination policy and how to file a complaint.',
    heroLabel: 'Required notice',
    heroTitle: 'Nondiscrimination notice',
    heroIntro: 'Everyone who comes to us is treated fairly and with respect.',
    home: 'Home',
    policyHeading: 'Our policy',
    policy: (name: string) =>
      `${name} does not discriminate on the basis of race, color, national origin, sex, age, disability, religion, or veteran discharge status in who we serve, how people get into our programs, or how they are treated.`,
    scope:
      'This applies to every program we offer, including benefits and claims help, housing, employment services, and mental health support.',
    aidsHeading: 'Help communicating with us',
    aids: 'We provide free aids and services so everyone can communicate with us, including:',
    aidsList: [
      'Qualified sign language interpreters',
      'Written information in other formats, such as large print or accessible electronic formats',
      'Qualified interpreters for people whose first language is not English',
      'Information written in other languages',
    ],
    aidsAsk: 'To ask for any of these, call us. If you can, ask five business days ahead.',
    languageHelp: 'See language help',
    complaintHeading: 'How to file a complaint',
    complaint:
      'If you believe we failed to provide these services or discriminated against you in another way, you can file a complaint. Tell us your name and how to reach you, what happened, and when it happened. You can file:',
    byMail: 'By mail:',
    byEmail: 'By email:',
    inPerson: 'In person at our front desk during office hours.',
    byPhone: 'By phone:',
    noRetaliation: 'We will not retaliate against anyone for filing a complaint or taking part in a review.',
    pdfNote: 'This notice is reviewed and reissued each year.',
  },
  es: {
    title: 'Aviso de No Discriminación',
    description: 'Freedom Ridge Veterans Resource Center no discrimina. Lea nuestra política de no discriminación y cómo presentar una queja.',
    heroLabel: 'Aviso obligatorio',
    heroTitle: 'Aviso de no discriminación',
    heroIntro: 'Todas las personas que acuden a nosotros reciben un trato justo y respetuoso.',
    home: 'Inicio',
    policyHeading: 'Nuestra política',
    policy: (name: string) =>
      `${name} no discrimina por motivos de raza, color, origen nacional, sexo, edad, discapacidad, religión o tipo de baja militar en a quién atendemos, en cómo las personas entran a nuestros programas ni en cómo se les trata.`,
    scope:
      'Esto aplica a todos nuestros programas, incluida la ayuda con beneficios y reclamos, vivienda, servicios de empleo y apoyo de salud mental.',
    aidsHeading: 'Ayuda para comunicarse con nosotros',
    aids: 'Ofrecemos ayudas y servicios gratuitos para que todos puedan comunicarse con nosotros, entre ellos:',
    aidsList: [
      'Intérpretes calificados de lengua de señas',
      'Información escrita en otros formatos, como letra grande o formatos electrónicos accesibles',
      'Intérpretes calificados para personas cuyo primer idioma no es el inglés',
      'Información escrita en otros idiomas',
    ],
    aidsAsk: 'Para pedir cualquiera de estos servicios, llámenos. Si puede, pídalo con cinco días hábiles de anticipación.',
    languageHelp: 'Vea la ayuda con el idioma',
    complaintHeading: 'Cómo presentar una queja',
    complaint:
      'Si cree que no le ofrecimos estos servicios o que le discriminamos de otra forma, puede presentar una queja. Díganos su nombre y cómo contactarle, qué pasó y cuándo pasó. Puede presentarla:',
    byMail: 'Por correo postal:',
    byEmail: 'Por correo electrónico:',
    inPerson: 'En persona en nuestra recepción, en horario de oficina.',
    byPhone: 'Por teléfono:',
    noRetaliation: 'No tomaremos represalias contra nadie por presentar una queja o participar en una revisión.',
    pdfNote: 'Este aviso se revisa y se vuelve a publicar cada año.',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: {
      canonical: `/${locale}/nondiscrimination/`,
      languages: { en: '/en/nondiscrimination/', es: '/es/nondiscrimination/', 'x-default': '/en/nondiscrimination/' },
    },
  };
}

export default async function NondiscriminationPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  const siteConfig = getSiteConfig(locale);

  return (
    <PageShell locale={locale} source="src/app/[locale]/nondiscrimination/page.tsx">
      <PageHero
        locale={locale}
        label={t.heroLabel}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.title, href: `/${locale}/nondiscrimination/` }]}
      />
      <section className="section-tight" style={{ background: 'var(--bg-primary)' }}>
        <div className="section-inner-narrow prose-body">
          <h2>{t.policyHeading}</h2>
          <p>{t.policy(siteConfig.name)}</p>
          <p>{t.scope}</p>

          <h2>{t.aidsHeading}</h2>
          <p>{t.aids}</p>
          <ul>
            {t.aidsList.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
          <p>
            {t.aidsAsk} <Link href={localizedHref(locale, '/language-assistance/')}>{t.languageHelp}</Link>.
          </p>

          <h2>{t.complaintHeading}</h2>
          <p>{t.complaint}</p>
          <ul>
            <li>
              {t.byMail} <PostalAddress address={siteConfig.address} inline />
            </li>
            <li>
              {t.byEmail} <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
            </li>
            <li>
              {t.byPhone} <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a>
            </li>
            <li>{t.inPerson}</li>
          </ul>
          <p>{t.noRetaliation}</p>
          <p>{t.pdfNote}</p>
        </div>
      </section>
    </PageShell>
  );
}
