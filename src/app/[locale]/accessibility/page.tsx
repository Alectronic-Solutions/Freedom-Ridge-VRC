import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import PostalAddress from '@/components/ui/PostalAddress';
import Prose from '@/components/sections/Prose';
import OnThisPage from '@/components/ui/OnThisPage';
import { getSiteConfig, localizedHref, type Locale } from '@/lib/i18n';
import { acrEvaluated } from '@/lib/acr';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Accessibility Statement',
    description:
      'How the Freedom Ridge Veterans Resource Center website meets WCAG 2.2 AA, Section 508, and the ADA, how we test it, what we still need to fix, and how to report a problem.',
    heroLabel: 'Accessibility',
    heroTitle: 'Accessibility statement',
    heroIntro: 'Every veteran should be able to use this website, including people who use a screen reader, a keyboard, magnification, or voice control.',
    home: 'Home',
    accessibility: 'Accessibility',
    commitmentHeading: 'Our commitment',
    commitmentBody: (name: string) =>
      `${name} wants this website to work for everyone. We build it to a published standard, test it on every change, and fix problems people tell us about.`,
    standardsHeading: 'Standards we follow',
    standardsIntro: 'We build this website to the Web Content Accessibility Guidelines (WCAG) 2.2, Level AA. Meeting WCAG 2.2 AA also meets:',
    standards: [
      'Section 508 of the Rehabilitation Act, which federal agencies follow and which uses WCAG 2.0 AA.',
      'The Americans with Disabilities Act (ADA) Title II rule for state and local government websites, which uses WCAG 2.1 AA.',
    ],
    statusHeading: 'Conformance status',
    statusBody:
      'This website partially conforms to WCAG 2.2 Level AA. The web pages themselves conform. The downloadable PDF files do not yet, as explained under Known limitations below.',
    reportLink: 'Read the full Accessibility Conformance Report (VPAT)',
    testingHeading: 'How we test',
    testing: [
      'Automated testing with axe-core on every page, in English and Spanish, in the light and dark themes, at phone and desktop widths. It runs before every deploy, and a failure stops the site from publishing.',
      'Automated checks that every page has one main heading and never scrolls sideways at 320 pixels wide.',
      'Manual checks with the keyboard only, at 200 and 400 percent zoom, with increased text spacing, in Windows High Contrast mode, and with reduced motion turned on.',
      'Screen reader testing with NVDA, JAWS, VoiceOver, and TalkBack is scheduled. We will post the results here.',
    ],
    lastReviewed: (d: string) => `Last full review: ${d}.`,
    measuresHeading: 'What we have built in',
    measures: [
      'A "Skip to main content" link, landmarks, and headings in a logical order on every page.',
      'Everything works with a keyboard, with a clear focus ring you can always see.',
      'Text contrast that meets WCAG AA in both the light and dark themes.',
      'Text descriptions for meaningful images. Decorative images are hidden from screen readers.',
      'Forms with visible labels, and errors explained in words, next to the field and in a summary at the top.',
      'A web version of every downloadable form.',
      'Nothing on the page moves on its own without a pause button, and the site respects the "reduce motion" setting.',
      'Pages that reflow to one column on a small screen and support zoom up to 400 percent.',
      'Support for Windows High Contrast mode.',
      'Every page in English and Spanish, and free interpreters in other languages.',
      'No time limits, no pop-ups, and no accessibility "overlay" widget. We fix the site itself instead.',
    ],
    limitationsHeading: 'Known limitations',
    limitationsIntro: 'These are the problems we know about, and what to do in the meantime:',
    limitations: [
      {
        issue: 'Downloadable PDF forms and notices are not tagged, so a screen reader cannot read their structure well.',
        workaround: 'Every form has a web version you can fill in and print. For any notice or document, call us and we will send it in a format that works for you.',
        link: { label: 'Go to forms', href: '/forms/' },
      },
      {
        issue: 'The map on our contact page comes from OpenStreetMap, which we do not control.',
        workaround: 'Our full address and hours are written out as text next to the map.',
        link: { label: 'Go to contact', href: '/contact/' },
      },
      {
        issue: 'The Veterans Crisis Line chat is an outside service and is in English only.',
        workaround: 'Call 988 and press\u00A01 to reach a responder, or text\u00A0838255.',
        link: null,
      },
    ],
    compatHeading: 'Browsers and assistive technology',
    compatBody:
      'This website works with current versions of Chrome, Edge, Firefox, and Safari, and is built to work with screen readers such as NVDA, JAWS, VoiceOver, and TalkBack, and with voice control and screen magnifiers.',
    reportHeading: 'Report a problem or ask for another format',
    reportBody:
      'If something on this site does not work for you, or you need information in another format such as large print, please tell us. We reply within two business days.',
    phone: 'Phone:',
    email: 'Email:',
    mail: 'Mail:',
    formLink: 'Or use our contact form',
    complaintBody: 'If you are not satisfied with our response, you can file a formal complaint.',
    complaintLink: 'How to file a complaint',
    closing: 'This is a demo website for a fictional organization. The statement describes the website as built.',
  },
  es: {
    title: 'Declaración de Accesibilidad',
    description:
      'Cómo el sitio web de Freedom Ridge Veterans Resource Center cumple WCAG 2.2 AA, la Sección 508 y la ADA, cómo lo probamos, qué falta corregir y cómo reportar un problema.',
    heroLabel: 'Accesibilidad',
    heroTitle: 'Declaración de accesibilidad',
    heroIntro: 'Todo veterano debe poder usar este sitio web, incluidas las personas que usan un lector de pantalla, el teclado, ampliación o control por voz.',
    home: 'Inicio',
    accessibility: 'Accesibilidad',
    commitmentHeading: 'Nuestro compromiso',
    commitmentBody: (name: string) =>
      `${name} quiere que este sitio web funcione para todos. Lo construimos según una norma publicada, lo probamos con cada cambio y corregimos los problemas que nos reportan.`,
    standardsHeading: 'Normas que seguimos',
    standardsIntro: 'Construimos este sitio web según las Pautas de Accesibilidad para el Contenido Web (WCAG) 2.2, nivel AA. Cumplir WCAG 2.2 AA también cumple:',
    standards: [
      'La Sección 508 de la Ley de Rehabilitación, que siguen las agencias federales y que usa WCAG 2.0 AA.',
      'La regla del Título II de la Ley de Estadounidenses con Discapacidades (ADA) para sitios web de gobiernos estatales y locales, que usa WCAG 2.1 AA.',
    ],
    statusHeading: 'Estado de conformidad',
    statusBody:
      'Este sitio web cumple parcialmente con WCAG 2.2 nivel AA. Las páginas web cumplen. Los archivos PDF descargables todavía no, como se explica abajo en Limitaciones conocidas.',
    reportLink: 'Lea el informe completo de conformidad de accesibilidad (VPAT)',
    testingHeading: 'Cómo lo probamos',
    testing: [
      'Pruebas automáticas con axe-core en cada página, en inglés y en español, en los temas claro y oscuro, en anchos de teléfono y de computadora. Se ejecutan antes de cada publicación, y si fallan, el sitio no se publica.',
      'Revisiones automáticas de que cada página tiene un solo encabezado principal y nunca se desplaza hacia los lados a 320 píxeles de ancho.',
      'Revisiones manuales solo con el teclado, con zoom al 200 y al 400 por ciento, con más espacio entre el texto, en el modo de alto contraste de Windows y con la reducción de movimiento activada.',
      'Las pruebas con los lectores de pantalla NVDA, JAWS, VoiceOver y TalkBack están programadas. Publicaremos los resultados aquí.',
    ],
    lastReviewed: (d: string) => `Última revisión completa: ${d}.`,
    measuresHeading: 'Lo que ya incluye el sitio',
    measures: [
      'Un enlace para "saltar al contenido principal", regiones y encabezados en orden lógico en cada página.',
      'Todo funciona con el teclado, con un anillo de foco claro que siempre se ve.',
      'Contraste del texto que cumple WCAG AA en los temas claro y oscuro.',
      'Descripciones en texto para las imágenes con significado. Las imágenes decorativas se ocultan a los lectores de pantalla.',
      'Formularios con etiquetas visibles y errores explicados con palabras, junto al campo y en un resumen al inicio.',
      'Una versión web de cada formulario descargable.',
      'Nada en la página se mueve por sí solo sin un botón de pausa, y el sitio respeta la opción de "reducir movimiento".',
      'Páginas que se reorganizan en una columna en pantallas pequeñas y admiten zoom de hasta el 400 por ciento.',
      'Compatibilidad con el modo de alto contraste de Windows.',
      'Cada página en inglés y en español, e intérpretes gratuitos en otros idiomas.',
      'Sin límites de tiempo, sin ventanas emergentes y sin widgets de "superposición" de accesibilidad. Corregimos el sitio en sí.',
    ],
    limitationsHeading: 'Limitaciones conocidas',
    limitationsIntro: 'Estos son los problemas que conocemos y qué hacer mientras tanto:',
    limitations: [
      {
        issue: 'Los formularios y avisos en PDF no están etiquetados, así que un lector de pantalla no puede leer bien su estructura.',
        workaround: 'Cada formulario tiene una versión web que puede llenar e imprimir. Para cualquier aviso o documento, llámenos y se lo enviamos en un formato que le funcione.',
        link: { label: 'Ir a formularios', href: '/forms/' },
      },
      {
        issue: 'El mapa de nuestra página de contacto viene de OpenStreetMap, que no controlamos.',
        workaround: 'Nuestra dirección completa y nuestro horario están escritos como texto junto al mapa.',
        link: { label: 'Ir a contacto', href: '/contact/' },
      },
      {
        issue: 'El chat de la Línea de Crisis para Veteranos es un servicio externo y solo está en inglés.',
        workaround: 'Llame al 988 y oprima\u00A01 para hablar con alguien, o envíe un texto al\u00A0838255.',
        link: null,
      },
    ],
    compatHeading: 'Navegadores y tecnología de asistencia',
    compatBody:
      'Este sitio web funciona con las versiones actuales de Chrome, Edge, Firefox y Safari, y está hecho para funcionar con lectores de pantalla como NVDA, JAWS, VoiceOver y TalkBack, con control por voz y con ampliadores de pantalla.',
    reportHeading: 'Reporte un problema o pida otro formato',
    reportBody:
      'Si algo de este sitio no le funciona, o necesita información en otro formato como letra grande, avísenos. Respondemos dentro de dos días hábiles.',
    phone: 'Teléfono:',
    email: 'Correo electrónico:',
    mail: 'Correo postal:',
    formLink: 'O use nuestro formulario de contacto',
    complaintBody: 'Si no está satisfecho con nuestra respuesta, puede presentar una queja formal.',
    complaintLink: 'Cómo presentar una queja',
    closing: 'Este es un sitio web de demostración para una organización ficticia. La declaración describe el sitio web tal como está construido.',
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale } = (await params) as { locale: Locale };
  const t = copy[locale];
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: `/${locale}/accessibility/`, languages: { en: '/en/accessibility/', es: '/es/accessibility/', 'x-default': '/en/accessibility/' } },
  };
}

export default async function AccessibilityPage({ params }: { params: Promise<Params> }) {
  const { locale } = (await params) as { locale: Locale };
  const siteConfig = getSiteConfig(locale);
  const t = copy[locale];

  return (
    <PageShell locale={locale} source="src/app/[locale]/accessibility/page.tsx" usesConfig={false}>
      <PageHero
        locale={locale}
        label={t.heroLabel}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.accessibility, href: `/${locale}/accessibility/` }]}
        image="/images/legal-hero-flag.webp"
      />
      <Prose>
        <OnThisPage
          locale={locale}
          items={[
            { id: 'commitment', label: t.commitmentHeading },
            { id: 'standards', label: t.standardsHeading },
            { id: 'status', label: t.statusHeading },
            { id: 'testing', label: t.testingHeading },
            { id: 'measures', label: t.measuresHeading },
            { id: 'limitations', label: t.limitationsHeading },
            { id: 'compat', label: t.compatHeading },
            { id: 'report', label: t.reportHeading },
          ]}
        />

        <h2 id="commitment">{t.commitmentHeading}</h2>
        <p>{t.commitmentBody(siteConfig.name)}</p>

        <h2 id="standards">{t.standardsHeading}</h2>
        <p>{t.standardsIntro}</p>
        <ul>
          {t.standards.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>

        <h2 id="status">{t.statusHeading}</h2>
        <p>{t.statusBody}</p>
        <p>
          <Link href={localizedHref(locale, '/accessibility/conformance-report/')}>{t.reportLink}</Link>
        </p>

        <h2 id="testing">{t.testingHeading}</h2>
        <ul>
          {t.testing.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p>
          <strong>{t.lastReviewed(acrEvaluated[locale])}</strong>
        </p>

        <h2 id="measures">{t.measuresHeading}</h2>
        <ul>
          {t.measures.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>

        <h2 id="limitations">{t.limitationsHeading}</h2>
        <p>{t.limitationsIntro}</p>
        <ul>
          {t.limitations.map((l) => (
            <li key={l.issue}>
              <strong>{l.issue}</strong> {l.workaround}{' '}
              {l.link && <Link href={localizedHref(locale, l.link.href)}>{l.link.label}</Link>}
            </li>
          ))}
        </ul>

        <h2 id="compat">{t.compatHeading}</h2>
        <p>{t.compatBody}</p>

        <h2 id="report">{t.reportHeading}</h2>
        <p>{t.reportBody}</p>
        <ul>
          <li>{t.phone} <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a></li>
          <li>{t.email} <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
          <li>{t.mail} <PostalAddress address={siteConfig.address} inline /></li>
          <li><Link href={localizedHref(locale, '/contact/')}>{t.formLink}</Link></li>
        </ul>
        <p>
          {t.complaintBody} <Link href={localizedHref(locale, '/nondiscrimination/')}>{t.complaintLink}</Link>.
        </p>
        <p>{t.closing}</p>
      </Prose>
    </PageShell>
  );
}
