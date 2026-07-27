import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/sections/PageHero';
import Prose from '@/components/sections/Prose';
import { getSiteConfig, type Locale } from '@/lib/i18n';

type Params = { locale: string };

const copy = {
  en: {
    title: 'Accessibility Statement',
    description:
      'Freedom Ridge Veterans Resource Center is committed to WCAG 2.1 AA accessibility for all veterans. Read our conformance commitment and how to report a barrier.',
    heroLabel: 'Accessibility',
    heroTitle: 'Accessibility statement',
    heroIntro: 'Access is part of respect. We are committed to making this website usable by every veteran, including those who use assistive technology.',
    home: 'Home',
    accessibility: 'Accessibility',
    lastUpdated: 'Last updated: July 2026.',
    commitmentHeading: 'Our commitment',
    commitmentBody: (name: string) =>
      `${name} is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards.`,
    conformanceHeading: 'Conformance status',
    conformanceBody:
      'This website is designed to conform to the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA. These guidelines explain how to make web content more accessible for people with a wide range of disabilities, including visual, auditory, physical, speech, cognitive, and neurological disabilities.',
    measuresHeading: 'Measures we take',
    measures: [
      'Semantic HTML landmarks and a logical heading structure on every page.',
      'A visible skip-to-content link for keyboard users.',
      'Full keyboard operability, with a clearly visible focus indicator on all interactive elements.',
      'Color contrast that meets or exceeds WCAG AA ratios in both light and dark themes.',
      'Text alternatives for meaningful images and icons; decorative graphics are hidden from screen readers.',
      'Form fields with clear labels, helpful hints, and error messages that do not rely on color alone.',
      'Respect for the "reduce motion" setting, which calms or disables animation.',
      'Responsive layouts that reflow to a single column and support zoom up to 200 percent.',
      'A Spanish-language version of every page, with a language switcher in the site header.',
    ],
    compatHeading: 'Compatibility',
    compatBody:
      'This site is designed to work with recent versions of major browsers (Chrome, Edge, Firefox, and Safari) and with common assistive technologies, including screen readers such as NVDA, JAWS, and VoiceOver.',
    limitationsHeading: 'Known limitations',
    limitationsBody:
      'Despite our best efforts, some content may not yet be fully accessible. We review the site regularly and welcome your feedback so we can prioritize fixes.',
    reportHeading: 'Report a barrier or request help',
    reportBody:
      'If you encounter an accessibility barrier, or need information from this site in an alternative format, please tell us. We aim to respond within two business days.',
    phone: 'Phone:',
    email: 'Email:',
    mail: 'Mail:',
    closing:
      'This statement reflects our commitment to accessibility as a demonstration site and will be reviewed and updated as the site evolves.',
  },
  es: {
    title: 'Declaración de Accesibilidad',
    description:
      'Freedom Ridge Veterans Resource Center está comprometido con la accesibilidad WCAG 2.1 AA para todos los veteranos. Lea nuestro compromiso de conformidad y cómo reportar una barrera.',
    heroLabel: 'Accesibilidad',
    heroTitle: 'Declaración de accesibilidad',
    heroIntro: 'El acceso es parte del respeto. Estamos comprometidos a que este sitio web sea utilizable por todo veterano, incluidos quienes usan tecnología de asistencia.',
    home: 'Inicio',
    accessibility: 'Accesibilidad',
    lastUpdated: 'Última actualización: julio de 2026.',
    commitmentHeading: 'Nuestro compromiso',
    commitmentBody: (name: string) =>
      `${name} está comprometido a garantizar la accesibilidad digital para personas con discapacidades. Mejoramos continuamente la experiencia de usuario para todos y aplicamos los estándares de accesibilidad pertinentes.`,
    conformanceHeading: 'Estado de conformidad',
    conformanceBody:
      'Este sitio web está diseñado para cumplir con las Pautas de Accesibilidad para el Contenido Web (WCAG) 2.1, Nivel AA. Estas pautas explican cómo hacer que el contenido web sea más accesible para personas con una amplia gama de discapacidades, incluidas visuales, auditivas, físicas, del habla, cognitivas y neurológicas.',
    measuresHeading: 'Medidas que tomamos',
    measures: [
      'Puntos de referencia semánticos en HTML y una estructura de encabezados lógica en cada página.',
      'Un enlace visible de "saltar al contenido" para usuarios de teclado.',
      'Total operabilidad por teclado, con un indicador de enfoque claramente visible en todos los elementos interactivos.',
      'Contraste de color que cumple o supera las proporciones WCAG AA en los temas claro y oscuro.',
      'Textos alternativos para imágenes e íconos con significado; los gráficos decorativos se ocultan de los lectores de pantalla.',
      'Campos de formulario con etiquetas claras, sugerencias útiles y mensajes de error que no dependen únicamente del color.',
      'Respeto por la configuración de "reducir movimiento", que calma o desactiva las animaciones.',
      'Diseños responsivos que se reorganizan en una sola columna y admiten zoom de hasta el 200 por ciento.',
      'Una versión en español de cada página, con un selector de idioma en el encabezado del sitio.',
    ],
    compatHeading: 'Compatibilidad',
    compatBody:
      'Este sitio está diseñado para funcionar con versiones recientes de los principales navegadores (Chrome, Edge, Firefox y Safari) y con tecnologías de asistencia comunes, incluidos lectores de pantalla como NVDA, JAWS y VoiceOver.',
    limitationsHeading: 'Limitaciones conocidas',
    limitationsBody:
      'A pesar de nuestros mejores esfuerzos, es posible que parte del contenido aún no sea completamente accesible. Revisamos el sitio regularmente y agradecemos sus comentarios para priorizar las correcciones.',
    reportHeading: 'Reporte una barrera o solicite ayuda',
    reportBody:
      'Si encuentra una barrera de accesibilidad, o necesita información de este sitio en un formato alternativo, avísenos. Nuestro objetivo es responder dentro de dos días hábiles.',
    phone: 'Teléfono:',
    email: 'Correo electrónico:',
    mail: 'Correo postal:',
    closing:
      'Esta declaración refleja nuestro compromiso con la accesibilidad como sitio de demostración y será revisada y actualizada conforme el sitio evolucione.',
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
    <PageShell>
      <PageHero
        label={t.heroLabel}
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumb={[{ label: t.home, href: `/${locale}/` }, { label: t.accessibility, href: `/${locale}/accessibility/` }]}
        image="/images/legal-hero-flag.webp"
      />
      <Prose>
        <p><strong>{t.lastUpdated}</strong></p>

        <h2>{t.commitmentHeading}</h2>
        <p>{t.commitmentBody(siteConfig.name)}</p>

        <h2>{t.conformanceHeading}</h2>
        <p>{t.conformanceBody}</p>

        <h2>{t.measuresHeading}</h2>
        <ul>
          {t.measures.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>

        <h2>{t.compatHeading}</h2>
        <p>{t.compatBody}</p>

        <h2>{t.limitationsHeading}</h2>
        <p>{t.limitationsBody}</p>

        <h2>{t.reportHeading}</h2>
        <p>{t.reportBody}</p>
        <ul>
          <li>{t.phone} <a href={`tel:${siteConfig.phoneHref}`}>{siteConfig.phone}</a></li>
          <li>{t.email} <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
          <li>{t.mail} {siteConfig.address.full}</li>
        </ul>
        <p>{t.closing}</p>
      </Prose>
    </PageShell>
  );
}
