// ============================================================
// CONTENIDO DE DEMOSTRACIÓN FICTICIO
// Freedom Ridge Veterans Resource Center es una organización sin fines de
// lucro 501(c)(3) inventada con fines de demostración. Todos los nombres,
// direcciones, números de teléfono, personal, estadísticas, miembros de la
// junta y finanzas son ficticios.
//
// EXCEPCIÓN: La Línea de Crisis para Veteranos (988, oprima 1 / mensaje de
// texto al 838255) es un recurso público real y debe permanecer exacta.
//
// Este archivo es la contraparte en español de siteConfig.ts y está tipado
// como SiteConfig, por lo que TypeScript exige que tenga exactamente la
// misma forma. Ver src/lib/i18n.ts.
//
// FECHAS: no se guarda ninguna fecha literal. Los eventos, avisos y noticias
// llevan una regla `schedule` de src/lib/schedule.ts que se resuelve contra la
// fecha de compilación. Las reglas deben coincidir con las de siteConfig.ts.
// ============================================================
import type { SiteConfig } from './siteConfig';

export const siteConfigEs: SiteConfig = {
  name: 'Freedom Ridge Veterans Resource Center',
  shortName: 'Freedom Ridge VRC',
  tagline: 'Todo veterano merece un camino hacia adelante',
  mission:
    'Ayudamos a veteranos, militares en servicio y familias militares a obtener sus beneficios del VA, encontrar un lugar estable donde vivir, conseguir trabajo y recibir atención de salud mental. Todo es gratis, y un solo equipo le ayuda con cada parte.',
  description:
    'Freedom Ridge Veterans Resource Center es una organización sin fines de lucro que atiende a veteranos y familias militares en la región de Sacramento con ayuda gratuita en beneficios y reclamos del VA, vivienda, empleo y salud mental. Sin costo, sin lista de espera para la admisión, sin puerta equivocada.',

  url: 'https://alectronic-solutions.github.io/Freedom-Ridge-VRC',

  email: 'connect@freedomridgevrc.org',
  phone: '(916) 555-0142',
  phoneHref: '+19165550142',
  address: {
    street: '1450 Sample Address Drive, Suite 200',
    city: 'Sacramento',
    region: 'CA',
    postalCode: '95814',
    full: '1450 Sample Address Drive, Suite 200, Sacramento, CA 95814',
  },
  geo: { latitude: 38.5816, longitude: -121.4944 },
  hours: [
    { day: 'Lunes a jueves', time: '8:00\u00A0a.\u00A0m. a 6:00\u00A0p.\u00A0m.' },
    { day: 'Viernes', time: '8:00\u00A0a.\u00A0m. a 4:00\u00A0p.\u00A0m.' },
    { day: 'Sábado', time: '9:00\u00A0a.\u00A0m. a 1:00\u00A0p.\u00A0m. (con cita)' },
    { day: 'Domingo', time: 'Cerrado' },
  ],
  ein: '87-0000000',
  founded: 2009,
  serviceArea:
    'Atendemos a veteranos en Sacramento, Elk Grove, Roseville, Folsom, Rancho Cordova, Citrus Heights y en toda la región del área metropolitana de Sacramento.',

  crisisLine: {
    label: 'Línea de Crisis para Veteranos',
    call: '988',
    callNote: 'y\u00A0oprima\u00A01',
    callHref: '988',
    text: '838255',
    chatUrl: 'https://www.veteranscrisisline.net/get-help-now/chat/',
    tty: '800-799-4889',
    ttyHref: '+18007994889',
    siteUrl: 'https://www.veteranscrisisline.net/',
  },

  navGroups: [
    {
      label: 'Servicios',
      items: [
        { label: 'Todos los servicios', href: '/services/' },
        { label: 'Beneficios y reclamos', href: '/services/benefits-claims/' },
        { label: 'Vivienda', href: '/services/housing/' },
        { label: 'Empleo', href: '/services/employment/' },
        { label: 'Salud mental', href: '/services/mental-health/' },
      ],
    },
    {
      label: 'Obtener ayuda',
      items: [
        { label: 'A quién atendemos', href: '/eligibility/' },
        { label: 'Directorio de recursos', href: '/resources/' },
        { label: 'Formularios', href: '/forms/' },
        { label: 'Ayuda con el idioma', href: '/language-assistance/' },
        { label: 'Contáctenos', href: '/contact/' },
      ],
    },
    {
      label: 'Noticias y eventos',
      items: [
        { label: 'Eventos', href: '/events/' },
        { label: 'Noticias e historias', href: '/news/' },
        { label: 'Avisos públicos', href: '/notices/' },
      ],
    },
    {
      label: 'Nosotros',
      items: [
        { label: 'Quiénes somos', href: '/about/' },
        { label: 'Nuestros aliados', href: '/partners/' },
        { label: 'Finanzas', href: '/transparency/' },
        { label: 'Accesibilidad', href: '/accessibility/' },
      ],
    },
    {
      label: 'Participe',
      items: [
        { label: 'Formas de ayudar', href: '/get-involved/' },
        { label: 'Donar', href: '/donate/' },
        { label: 'Voluntariado', href: '/volunteer/' },
        { label: 'Sea nuestro aliado', href: '/partners/' },
      ],
    },
  ],

  // Las reglas deben coincidir con las de siteConfig.ts.
  closures: [
    { id: 'new-year', name: 'Año Nuevo', schedule: { kind: 'annual', month: 1, day: 1 }, observed: true },
    { id: 'mlk', name: 'Día de Martin Luther King Jr.', schedule: { kind: 'monthly', nth: 3, weekday: 1, interval: 12, anchorMonth: 0 } },
    { id: 'presidents', name: 'Día de los Presidentes', schedule: { kind: 'monthly', nth: 3, weekday: 1, interval: 12, anchorMonth: 1 } },
    { id: 'memorial', name: 'Día de los Caídos (Memorial Day)', schedule: { kind: 'monthly', nth: -1, weekday: 1, interval: 12, anchorMonth: 4 } },
    { id: 'juneteenth', name: 'Juneteenth', schedule: { kind: 'annual', month: 6, day: 19 }, observed: true },
    { id: 'independence', name: 'Día de la Independencia', schedule: { kind: 'annual', month: 7, day: 4 }, observed: true },
    { id: 'labor', name: 'Día del Trabajo', schedule: { kind: 'monthly', nth: 1, weekday: 1, interval: 12, anchorMonth: 8 } },
    { id: 'veterans', name: 'Día de los Veteranos', schedule: { kind: 'annual', month: 11, day: 11 }, observed: true },
    { id: 'thanksgiving', name: 'Día de Acción de Gracias', schedule: { kind: 'monthly', nth: 4, weekday: 4, interval: 12, anchorMonth: 10 } },
    { id: 'christmas', name: 'Navidad', schedule: { kind: 'annual', month: 12, day: 25 }, observed: true },
  ],

  services: [
    {
      slug: 'benefits-claims',
      icon: 'FileText',
      title: 'Ayuda con Beneficios y Reclamos',
      short: 'Ayuda gratuita y acreditada para presentar y apelar reclamos del VA.',
      description:
        'Nuestros oficiales de servicio acreditados le ayudan a saber qué beneficios del VA puede recibir y a presentar su reclamo correctamente desde la primera vez. Eso incluye pagos por discapacidad, pensión, educación y beneficios para sobrevivientes.',
      detail:
        'Los reclamos del VA tienen muchos formularios y plazos. Los revisamos uno por uno con usted, para que reciba todo lo que se ha ganado.',
      offerings: [
        'Reclamos y aumentos de compensación por discapacidad del VA',
        'Apelaciones y Revisiones de Nivel Superior',
        'Pensión y Ayuda y Asistencia (Aid and Attendance)',
        'Beneficios educativos y orientación sobre el GI Bill',
        'Beneficios para sobrevivientes y dependientes (DIC)',
        'Solicitudes de expedientes y recopilación de evidencia',
      ],
      outcomes: [
        { stat: '3,900+', label: 'reclamos presentados desde 2009' },
        { stat: '92%', label: 'tasa de aprobación en el primer intento' },
        { stat: '$0', label: 'de costo para cada veterano' },
      ],
      subPrograms: [
        {
          name: 'Compensación por Discapacidad',
          description: 'Reclamos nuevos, aumentos y Revisiones de Nivel Superior por condiciones relacionadas al servicio.',
        },
        {
          name: 'Pensión y Aid & Attendance',
          description: 'Pensión basada en ingresos para veteranos de guerra, más Aid & Attendance para quienes necesitan ayuda diaria.',
        },
        {
          name: 'Educación y GI Bill',
          description: 'Beneficios del Capítulo 33/35, Rehabilitación Vocacional y orientación para inscribirse en la escuela.',
        },
        {
          name: 'Compensación por Dependencia e Indemnización (DIC)',
          description: 'Beneficios para sobrevivientes y dependientes de veteranos que fallecieron por una condición relacionada al servicio.',
        },
      ],
    },
    {
      slug: 'housing',
      icon: 'Home',
      title: 'Vivienda y Falta de Vivienda',
      short: 'Reubicación rápida, ayuda con la renta y alcance a personas sin hogar.',
      description:
        'Si está por perder su vivienda o no tiene dónde dormir esta noche, llámenos. Buscamos camas de emergencia, ayudamos con la renta y el depósito, y lo acompañamos hasta que tenga un lugar estable donde vivir.',
      detail:
        '¿Enfrenta un desalojo o ya vive en la calle? Nuestros navegadores de vivienda actúan rápido y siguen trabajando con usted hasta que esté establecido.',
      offerings: [
        'Colocación en vivienda de emergencia y de transición',
        'Reubicación rápida y asistencia para la mudanza',
        'Asistencia con renta, depósito y servicios públicos',
        'Alcance comunitario a personas sin hogar',
        'Referencias y coordinación con HUD-VASH y SSVF',
        'Mediación con propietarios y prevención de desalojos',
      ],
      outcomes: [
        { stat: '640+', label: 'veteranos con vivienda cada año' },
        { stat: '24 hrs', label: 'de respuesta promedio en emergencias' },
        { stat: '88%', label: 'siguen con vivienda a los 12 meses' },
      ],
      subPrograms: [
        {
          name: 'HUD-VASH',
          description: 'Vivienda de Apoyo del HUD y Asuntos de Veteranos: un vale de renta junto con manejo continuo del caso.',
        },
        {
          name: 'Reubicación Rápida SSVF',
          description: 'Servicios de Apoyo para Familias de Veteranos: ayuda rápida para mudarse, dirigida a veteranos en riesgo de perder su vivienda.',
        },
        {
          name: 'Refugio de Emergencia',
          description: 'Colocación en la misma semana en camas de refugio mientras se construye un plan de vivienda a largo plazo.',
        },
        {
          name: 'Vivienda de Transición',
          description: 'Vivienda estructurada y por tiempo limitado, con manejo de caso, en camino a un contrato permanente.',
        },
      ],
    },
    {
      slug: 'employment',
      icon: 'Briefcase',
      title: 'Empleo y Capacitación',
      short: 'Asesoría de carrera, capacitación en habilidades y ferias de empleo.',
      description:
        'Los empleadores necesitan las habilidades que aprendió en el servicio militar. Le ayudamos a ponerlas en su currículum, a obtener capacitación y certificados, y a conocer empleadores que quieren contratar veteranos.',
      detail:
        'Desde su primer currículum hasta la oferta de trabajo, nuestro equipo de carreras le ayuda a encontrar un trabajo que le quede bien, no cualquier trabajo.',
      offerings: [
        'Asesoría de carrera individual y elaboración de currículum',
        'Preparación para entrevistas y entrevistas de práctica',
        'Capacitación en habilidades y certificaciones de la industria',
        'Colocación en aprendizajes y capacitación en el trabajo',
        'Ferias de empleo mensuales',
        'Orientación para pequeños negocios y emprendimiento',
      ],
      outcomes: [
        { stat: '1,200+', label: 'veteranos colocados en empleos' },
        { stat: '80+', label: 'empleadores aliados listos para veteranos' },
        { stat: '$54k', label: 'salario inicial promedio' },
      ],
      subPrograms: [
        {
          name: 'Asesoría de Carrera',
          description: 'Asesoría individual para traducir la experiencia militar en un currículum y un plan de carrera civil.',
        },
        {
          name: 'Capacitación y Certificaciones',
          description: 'Capacitación financiada hacia credenciales reconocidas en oficios y campos de alta demanda.',
        },
        {
          name: 'Aprendizajes',
          description: 'Colocaciones pagadas de capacitación en el trabajo con empleadores aliados listos para veteranos.',
        },
        {
          name: 'Ferias de Empleo',
          description: 'Ferias mensuales que conectan a los veteranos directamente con empleadores locales.',
        },
      ],
    },
    {
      slug: 'mental-health',
      icon: 'HeartPulse',
      title: 'Salud Mental y Bienestar',
      short: 'Consejería, apoyo entre pares y conexión con servicios de crisis.',
      description:
        'Pedir ayuda requiere fortaleza. Ofrecemos consejería privada, grupos de apoyo dirigidos por otros veteranos y una conexión directa con atención de crisis cuando la necesite.',
      detail:
        'No tiene que cargar con esto solo. Nuestros consejeros licenciados y especialistas veteranos de apoyo entre pares lo reciben donde usted esté.',
      offerings: [
        'Consejería individual y familiar confidencial',
        'Apoyo para TEPT, lesión cerebral traumática y daño moral',
        'Grupos de apoyo entre pares dirigidos por veteranos',
        'Recuperación por uso de sustancias y referencias',
        'Conexión directa con la Línea de Crisis para Veteranos',
        'Programas de bienestar, atención plena y ejercicio adaptativo',
      ],
      outcomes: [
        { stat: '5,100+', label: 'sesiones de consejería al año' },
        { stat: '30+', label: 'grupos de apoyo dirigidos por pares' },
        { stat: '100%', label: 'confidencial y sin juzgar' },
      ],
      subPrograms: [
        {
          name: 'Consejería Individual',
          description: 'Sesiones confidenciales uno a uno con clínicos licenciados que entienden la cultura militar.',
        },
        {
          name: 'Grupos de Apoyo entre Pares',
          description: 'Grupos dirigidos por veteranos para TEPT, duelo, recuperación por uso de sustancias y mujeres veteranas.',
        },
        {
          name: 'Consejería Familiar y de Pareja',
          description: 'Apoyo para las personas que sirven junto a un veterano en casa.',
        },
        {
          name: 'Bienestar Adaptativo',
          description: 'Atención plena, ejercicio adaptativo y sesiones con caballos junto a aliados comunitarios.',
        },
      ],
    },
  ],

  stats: [
    { value: '18,000+', label: 'Veteranos atendidos desde 2009' },
    { value: '$26M', label: 'En beneficios obtenidos para veteranos' },
    { value: '640+', label: 'Veteranos con vivienda cada año' },
    { value: '1,200+', label: 'Carreras iniciadas' },
  ],

  process: [
    {
      step: '01',
      title: 'Comuníquese',
      description: 'Llame, visítenos o envíe un mensaje. La admisión es gratuita y no hay lista de espera para comenzar.',
    },
    {
      step: '02',
      title: 'Conozca a su navegador',
      description: 'Un navegador dedicado escucha su situación y construye un plan en torno a sus metas.',
    },
    {
      step: '03',
      title: 'Conéctese',
      description: 'Le conectamos con beneficios, vivienda, empleo y atención, todo en un mismo lugar.',
    },
    {
      step: '04',
      title: 'Avance',
      description: 'Le damos seguimiento y seguimos ayudando hasta que su situación sea estable.',
    },
  ],

  // `branch` es una clave explícita, no algo que BranchBadge deduzca del texto
  // de `role`: ninguna expresión regular en inglés reconoce "Ejército" ni
  // "Fuerza Aérea", así que deducirlo del texto degradaba tres de cada cuatro
  // insignias en español al emblema genérico.
  testimonials: [
    {
      name: 'Ramona D.',
      branch: 'army',
      role: 'Veterana del Ejército de EE. UU.',
      text: 'Encontraron beneficios que ni sabía que me correspondían y presentaron mi reclamo en una semana. Por fin me sentí escuchada.',
    },
    {
      name: 'Marcus H.',
      branch: 'usmc',
      role: 'Veterano del Cuerpo de Marines de EE. UU.',
      text: 'Estaba a dos días de perder mi apartamento. Mi navegador de vivienda tenía un plan esa misma tarde. Sigo en mi hogar.',
    },
    {
      name: 'Trevor P.',
      branch: 'navy',
      role: 'Veterano de la Marina de EE. UU.',
      text: 'El equipo de carreras me ayudó a convertir mi experiencia en logística en un empleo real. Nuevo salario, nuevo comienzo.',
    },
    {
      name: 'Alicia G.',
      branch: 'usaf',
      role: 'Veterana de la Fuerza Aérea de EE. UU.',
      text: 'El grupo de pares me dio personas que entienden. Por primera vez en años no me sentí sola.',
    },
    {
      name: 'Dana W.',
      branch: 'uscg',
      role: 'Veterana de la Guardia Costera de EE. UU.',
      text: 'Entré por ayuda con un solo formulario y salí con una consejera, un reclamo y un plan. Nadie me pasó de una oficina a otra.',
    },
    {
      name: 'Curtis L.',
      branch: 'guard',
      role: 'Veterano de la Guardia Nacional de California',
      text: 'Mi esposa vino conmigo y la trataron como parte de la misión. Eso importó más de lo que esperaba.',
    },
  ],

  // Las reglas de recurrencia deben ser idénticas a las de siteConfig.ts.
  events: [
    {
      id: 'job-fair',
      // Segundo miércoles de cada mes.
      schedule: { kind: 'monthly', nth: 2, weekday: 3 },
      title: 'Feria Regional de Empleo para Veteranos',
      time: '10:00\u00A0a.\u00A0m. a 2:00\u00A0p.\u00A0m.',
      location: 'Salón Comunitario Freedom Ridge, Sacramento',
      category: 'Empleo',
      registration: 'walk-in',
      description: 'Conozca a más de 40 empleadores listos para contratar veteranos, con entrevistas en el momento. Traiga su currículum, o elabórelo con nosotros ahí mismo.',
    },
    {
      id: 'benefits-clinic',
      // Tercer jueves de cada mes.
      schedule: { kind: 'monthly', nth: 3, weekday: 4 },
      title: 'Clínica de Beneficios y Reclamos del VA',
      time: '9:00\u00A0a.\u00A0m. a 12:00\u00A0p.\u00A0m.',
      location: 'Freedom Ridge VRC, Suite 200',
      category: 'Beneficios',
      registration: 'walk-in',
      description: 'Reúnase con un oficial de servicio acreditado para iniciar o fortalecer su reclamo del VA. Se aceptan visitas sin cita.',
    },
    {
      id: 'family-wellness',
      // Primer sábado de cada tercer mes, anclado a marzo.
      schedule: { kind: 'monthly', nth: 1, weekday: 6, interval: 3, anchorMonth: 2 },
      title: 'Día de Bienestar Familiar y Recursos',
      time: '11:00\u00A0a.\u00A0m. a 3:00\u00A0p.\u00A0m.',
      location: 'Parque Liberty Commons, Sacramento',
      category: 'Bienestar',
      registration: 'walk-in',
      description: 'Un día gratuito para veteranos y familias: información sobre consejería, ejercicio adaptativo, comida y comunidad.',
    },
    {
      id: 'housing-workshop',
      // Último viernes de cada mes.
      schedule: { kind: 'monthly', nth: -1, weekday: 5 },
      title: 'Taller de Estabilidad de Vivienda',
      time: '2:00\u00A0p.\u00A0m. a 4:00\u00A0p.\u00A0m.',
      location: 'Freedom Ridge VRC, Suite 200',
      category: 'Vivienda',
      registration: 'rsvp',
      description: 'Conozca sus derechos como inquilino, cómo funciona la reubicación rápida y cómo prevenir un desalojo antes de que ocurra.',
    },
    {
      id: 'peer-breakfast',
      // Primer martes de cada mes.
      schedule: { kind: 'monthly', nth: 1, weekday: 2 },
      title: 'Desayuno entre Pares: Café y Conexiones',
      time: '8:00\u00A0a.\u00A0m. a 9:30\u00A0a.\u00A0m.',
      location: 'Freedom Ridge VRC, Suite 200',
      category: 'Bienestar',
      registration: 'walk-in',
      description: 'Un desayuno informal dirigido por veteranos. Sin agenda y sin lista de asistencia, solo café y personas que entienden.',
    },
    {
      id: 'women-veterans-circle',
      // Cuarto jueves de cada mes.
      schedule: { kind: 'monthly', nth: 4, weekday: 4 },
      title: 'Círculo de Mujeres Veteranas',
      time: '6:00\u00A0p.\u00A0m. a 7:30\u00A0p.\u00A0m.',
      location: 'Freedom Ridge VRC, Suite 200',
      category: 'Bienestar',
      registration: 'rsvp',
      description: 'Un círculo de apoyo entre pares para mujeres veteranas, dirigido por mujeres veteranas. Hay cuidado de niños con aviso previo.',
    },
  ],

  news: [
    {
      slug: 'a-new-lease-marcus-road-home',
      schedule: { kind: 'relative', daysAgo: 6 },
      category: 'Vivienda',
      title: 'Un nuevo contrato y un nuevo comienzo: un veterano de regreso a casa',
      excerpt:
        'A dos días de un aviso de desalojo, un veterano del Cuerpo de Marines entró a nuestra recepción. Seis semanas después tenía llaves, un plan de pagos y un propietario dispuesto a respaldarlo.',
      author: 'Janet Okoye, Directora de Servicios de Vivienda',
      readMinutes: 4,
      image: '/images/housing-hero-tents.webp',
      body: [
        'Marcus llegó un jueves por la tarde con un aviso de tres días doblado en el bolsillo de su chaqueta. Había estado al corriente con la renta durante cuatro años. Después un cambio de horario en el trabajo le recortó las horas, y dos meses más tarde las cuentas dejaron de cuadrar.',
        'Nuestra navegadora de vivienda hizo dos cosas esa misma tarde. Llamó a la administradora de la propiedad para pedir una pausa mientras se armaba un plan, e incorporó a Marcus a la fila de asistencia de emergencia de la misma semana. Ninguno de los dos pasos le exigió demostrar que merecía ayuda, y ninguno esperó a tener un expediente completo.',
        'En seis semanas, la renta atrasada quedó cubierta con nuestro fondo de asistencia, sus horas se restablecieron con ayuda de un asesor de carrera que habló con su empleador, y la administradora aceptó continuar la relación en lugar de empezar de nuevo con otro inquilino. Esa última parte importa más de lo que la gente cree: un propietario tratado como aliado suele contestar el teléfono la próxima vez.',
        'Marcus sigue en el mismo apartamento. Se comunica con su navegadora una vez al mes, que es lo habitual para todos los que pasan por reubicación rápida. Mantener una vivienda no es un solo evento, es un año de pequeñas correcciones de rumbo después de que pasa la crisis.',
      ],
    },
    {
      slug: 'employer-partners-hiring-network',
      schedule: { kind: 'relative', daysAgo: 19 },
      category: 'Empleo',
      title: 'Doce nuevos empleadores aliados se suman a la red de contratación',
      excerpt:
        'Nuestra red de empleadores superó los 80 aliados este trimestre, sumando oficios, logística y salud, todos entrevistando veteranos en la feria de empleo mensual.',
      author: 'Sam Reyes, Director de Programas de Empleo',
      readMinutes: 3,
      image: '/images/employment-hero-training.webp',
      body: [
        'Doce empleadores se unieron a la red de contratación de Freedom Ridge este trimestre, superando el total de ochenta. Los nuevos aliados se concentran en oficios especializados, operaciones de almacén y logística, y sistemas regionales de salud, que en conjunto representan la mayoría de las vacantes que nuestro equipo de carreras ve cubiertas en menos de treinta días.',
        'Ser aliado es un compromiso, no la colocación de un logotipo. Los aliados aceptan entrevistar a candidatos veteranos calificados en la feria de empleo mensual, dar retroalimentación directa a nuestros asesores cuando un candidato no es seleccionado, y traducir sus propias descripciones de puesto fuera de la jerga interna para que un militar en transición pueda saber si califica.',
        'Ese ciclo de retroalimentación es la parte que los empleadores subestiman. Cuando un gerente de contratación le dice a un asesor exactamente por qué un candidato se quedó atrás, los siguientes cinco candidatos llegan mejor preparados. En un año, eso ha movido nuestra tasa de colocación a treinta días más que cualquier taller de currículum.',
        'Si su empresa contrata en la región de Sacramento, el formulario de interés en alianza toma unos cinco minutos y no tiene costo.',
      ],
    },
    {
      slug: 'claim-taking-longer-than-expected',
      schedule: { kind: 'relative', daysAgo: 34 },
      category: 'Beneficios',
      title: '¿Su reclamo tarda más de lo esperado? Esto es lo que puede hacer',
      excerpt:
        'Esperar una decisión es la parte más difícil de un reclamo del VA. Nuestros oficiales acreditados explican qué hace avanzar un expediente y qué lo detiene en silencio.',
      author: 'Carlos Marrero, Director de Beneficios',
      readMinutes: 5,
      image: '/images/benefits-claims-hero-paperwork.webp',
      body: [
        'La pregunta más común en nuestra clínica de beneficios es alguna versión de "¿por qué está tardando tanto?". La respuesta honesta es que la mayoría de las demoras se deben a la evidencia y no al lugar en la fila, y la evidencia es la parte que usted y su oficial de servicio todavía pueden influir después de presentar el reclamo.',
        'Tres cosas detienen un expediente de forma constante. Expedientes médicos privados faltantes, porque el VA los solicita pero no los persigue indefinidamente. Una cita de examen a la que no se asiste, que puede cerrar un reclamo por completo. Y un nexo que se da por implícito en lugar de declararse, cuando el expediente muestra una condición pero nada la conecta con el servicio.',
        'Tres cosas ayudan de forma constante. Entregar usted mismo los expedientes privados en lugar de esperar una autorización. Llevar un registro de síntomas con fechas, porque quien revisa puede leer un registro mucho más rápido que un montón de notas de consulta. Y responder la correspondencia del VA dentro del plazo indicado, incluso cuando la respuesta sea "todavía estoy reuniendo eso".',
        'Si su reclamo lleva pendiente más tiempo que el promedio actual para su tipo, lleve la correspondencia a una clínica. Un oficial acreditado puede leer el estado del expediente, decirle cuál de los puntos anteriores aplica, y presentar una Revisión de Nivel Superior si la decisión llegó equivocada. Nada de esto tiene costo, y usted nunca paga un porcentaje de una compensación a nadie en Freedom Ridge.',
      ],
    },
    {
      slug: 'peer-support-expands-four-nights',
      schedule: { kind: 'relative', daysAgo: 52 },
      category: 'Salud Mental',
      title: 'Los grupos de apoyo entre pares se amplían a cuatro noches por semana',
      excerpt:
        'La demanda superó el espacio. Los grupos dirigidos por veteranos ahora se reúnen de lunes a jueves, con un círculo para mujeres veteranas y un grupo nuevo para cuidadores.',
      author: 'Wayne Foster, Especialista Principal de Apoyo entre Pares',
      readMinutes: 3,
      image: '/images/mental-health-hero-therapy.webp',
      body: [
        'Durante casi todo el año pasado nuestros grupos se reunían dos veces por semana y la sala estaba llena. La gente se sentaba en el radiador. Ese es un buen problema y también uno real, porque un grupo que se siente apretado deja de sentirse seguro, y un grupo que no se siente seguro deja de funcionar.',
        'Los grupos ahora se reúnen de lunes a jueves. Lunes y miércoles siguen siendo grupos abiertos, es decir que cualquiera puede llegar sin avisarnos antes. El martes es el grupo de cuidadores, que es nuevo, y que existe porque la persona que lleva a un veterano a sus citas también está cargando algo. El jueves es el círculo de mujeres veteranas.',
        'Cada grupo lo dirige un veterano, no un clínico. Nuestro equipo clínico está al final del pasillo y disponible, y un líder de pares acompañará a alguien hasta esa puerta cuando sea lo correcto, pero la sala misma pertenece a personas que han estado donde usted está sentado.',
        'No hay requisito de admisión ni costo. Solo preséntese, o llame antes si prefiere que alguien lo reciba en la puerta la primera vez.',
      ],
    },
    {
      slug: 'where-every-dollar-went',
      schedule: { kind: 'relative', daysAgo: 74 },
      category: 'Organización',
      title: 'A dónde fue cada dólar el año pasado',
      excerpt:
        'Nuestro informe anual y el Formulario 990 se publican completos. La versión corta: 84 centavos de cada dólar fueron directamente a programas para veteranos.',
      author: 'Mei Tanaka, Gerente de Subvenciones y Desarrollo',
      readMinutes: 4,
      image: '/images/about-hero-flag.webp',
      body: [
        'Cada año publicamos el informe anual completo y el Formulario 990, en lugar de un resumen con las partes incómodas eliminadas. Ambos están enlazados desde la página de transparencia, y ambos merecen más atención que este artículo.',
        'La cifra principal: 84 centavos de cada dólar fueron directamente a programas para veteranos. Nueve centavos fueron a recaudación de fondos, que es lo que genera el financiamiento de programas del año siguiente, y siete centavos a administración, que es lo que mantiene las puertas abiertas y la auditoría limpia.',
        'El gasto en programas se repartió más o menos como se esperaría según la demanda que vemos. La asistencia de vivienda fue la partida más grande, seguida por el personal de beneficios y reclamos, luego los servicios de salud mental, y después los programas de empleo. La vivienda es cara porque la renta es cara, y porque mantener a alguien en su hogar durante un año cuesta mucho menos que reubicarlo dos veces.',
        'Nos audita anualmente una firma contable independiente, y nuestra junta revisa el presupuesto cada trimestre en sesión pública. Las agendas y las minutas aprobadas se publican en la página de avisos antes y después de cada reunión.',
      ],
    },
  ],

  faqs: [
    {
      question: '¿Cuánto cuestan sus servicios?',
      answer:
        'Nada. Todos los servicios de Freedom Ridge Veterans Resource Center se ofrecen de forma gratuita a veteranos, militares en servicio y familiares elegibles. Nos financiamos con donaciones comunitarias y subvenciones.',
    },
    {
      question: '¿Necesito un tipo específico de baja para recibir ayuda?',
      answer:
        'Muchos de nuestros servicios están disponibles sin importar el tipo de baja, y podemos ayudarle a entender o mejorar una baja que esté limitando sus beneficios. Ante la duda, comuníquese y lo resolvemos juntos.',
    },
    {
      question: '¿Forman parte del VA?',
      answer:
        'No. Somos una organización independiente sin fines de lucro 501(c)(3). Trabajamos junto al VA y contamos con oficiales de servicio acreditados por el VA, pero somos dirigidos por veteranos y financiados por la comunidad, no una oficina del gobierno.',
    },
    {
      question: '¿Los familiares y cuidadores también pueden recibir ayuda?',
      answer:
        'Sí. Cónyuges, dependientes, sobrevivientes y cuidadores son bienvenidos. Muchos beneficios, servicios de consejería y programas de apoyo se extienden a las familias militares.',
    },
    {
      question: '¿Qué tan rápido me pueden atender?',
      answer:
        'La admisión es en la misma semana y con frecuencia el mismo día. Las necesidades de vivienda de emergencia y de crisis se atienden de inmediato. No hay lista de espera solo para comenzar.',
    },
    {
      question: '¿Qué debo traer a mi primera visita?',
      answer:
        'Si los tiene, traiga su DD-214, cualquier correspondencia del VA y una identificación con foto. Si no los tiene, venga de todos modos. Podemos ayudarle a solicitar los expedientes que necesite.',
    },
  ],

  team: [
    {
      name: 'Denise Whitfield',
      role: 'Directora Ejecutiva, veterana del Ejército de EE. UU.',
      initials: 'DW',
      photo: '/images/team/denise-whitfield.webp',
      bio: 'Veintidós años en el Ejército, los últimos ocho dirigiendo programas familiares de instalación. Denise asumió la dirección de Freedom Ridge en 2016 y todavía reserva dos horas de admisión por semana en su calendario, porque no confía en un liderazgo que nunca se sienta en la recepción.',
    },
    {
      name: 'Carlos Marrero',
      role: 'Director de Beneficios, Oficial Acreditado por el VA',
      initials: 'CM',
      photo: '/images/team/carlos-marrero.webp',
      bio: 'Oficial de servicio acreditado por el VA desde 2011, ha presentado personalmente más de 1,400 reclamos. Carlos capacita a cada oficial nuevo con la misma regla: lea el expediente completo antes de tocar un formulario.',
    },
    {
      name: 'Janet Okoye',
      role: 'Directora de Servicios de Vivienda',
      initials: 'JO',
      photo: '/images/team/janet-okoye.webp',
      bio: 'Llegó del trabajo de continuidad de cuidado del condado con una lista de contactos de propietarios que todavía usa. Janet construyó nuestro programa de reubicación rápida sobre una idea: la forma más rápida de dar vivienda a alguien es ser la llamada más fácil para un administrador de propiedades.',
    },
    {
      name: 'Sam Reyes',
      role: 'Director de Programas de Empleo',
      initials: 'SR',
      photo: '/images/team/sam-reyes.webp',
      bio: 'Ex reclutador corporativo que se cansó de ver a veteranos calificados descartados por filtros de palabras clave. Sam dirige la red de empleadores y la feria de empleo mensual, y comenta con los aliados cada candidato que descartan.',
    },
    {
      name: 'Dra. Priya Anand',
      role: 'Directora Clínica, Psicóloga Licenciada',
      initials: 'PA',
      photo: '/images/team/priya-anand.webp',
      bio: 'Psicóloga licenciada especializada en TEPT y daño moral, con una década en un centro médico del VA antes de unirse a nosotros. Priya supervisa al equipo clínico y mantiene actualizado el protocolo de conexión directa con la Línea de Crisis para Veteranos.',
    },
    {
      name: 'Wayne Foster',
      role: 'Especialista Principal de Apoyo entre Pares, veterano de la Marina de EE. UU.',
      initials: 'WF',
      photo: '/images/team/wayne-foster.webp',
      bio: 'Doce años en la Marina, y cuatro años sobrio cuando empezó a ser voluntario aquí. Wayne ahora capacita a cada líder de pares que certificamos y dirige el grupo abierto de los lunes al que él mismo llegó como participante.',
    },
    {
      name: 'Karen Sullivan',
      role: 'Directora de Alianzas Comunitarias',
      initials: 'KS',
      photo: '/images/team/karen-sullivan.webp',
      bio: 'Construye las alianzas con propietarios, empleadores y organizaciones cívicas sobre las que funcionan los programas. El reto permanente de Karen a cualquier aliado es que nombre una barrera que controla y la elimine este trimestre.',
    },
    {
      name: 'Mei Tanaka',
      role: 'Gerente de Subvenciones y Desarrollo',
      initials: 'MT',
      photo: '/images/team/mei-tanaka.webp',
      bio: 'Escribe las solicitudes de subvención y publica el informe anual. Mei es la razón por la que nuestro Formulario 990 se publica la misma semana en que se presenta y no la primavera siguiente.',
    },
  ],

  board: [
    { name: 'Gloria Vance', role: 'Presidenta de la Junta', affiliation: 'Veterana del Ejército de EE. UU., administradora del condado jubilada' },
    { name: 'Ellis Booker', role: 'Vicepresidente', affiliation: 'Veterano del Cuerpo de Marines de EE. UU., ejecutivo de construcción' },
    { name: 'Nadia Farrell', role: 'Tesorera', affiliation: 'Contadora pública certificada' },
    { name: 'Terrence Mabry', role: 'Secretario', affiliation: 'Veterano de la Marina de EE. UU., abogado' },
    { name: 'Hannah Ruiz', role: 'Directora', affiliation: 'Enfermera practicante, sistema regional de salud' },
    { name: 'Paul Okonjo', role: 'Director', affiliation: 'Veterano de la Fuerza Aérea de EE. UU., director de logística' },
    { name: 'Sylvia Brandt', role: 'Directora', affiliation: 'Defensora de vivienda comunitaria' },
  ],

  financials: {
    revenue: '$4.8M',
    expenses: '$4.5M',
    breakdown: [
      { label: 'Programas y servicios para veteranos', percent: 84 },
      { label: 'Recaudación de fondos', percent: 9 },
      { label: 'Administración', percent: 7 },
    ],
    programSplit: [
      { label: 'Vivienda y falta de vivienda', percent: 38 },
      { label: 'Beneficios y reclamos', percent: 26 },
      { label: 'Salud mental y bienestar', percent: 21 },
      { label: 'Empleo y capacitación', percent: 15 },
    ],
    auditNote:
      'Auditados anualmente por una firma contable independiente. La junta revisa el presupuesto cada trimestre en sesión pública.',
  },

  values: [
    { icon: 'ShieldCheck', title: 'Sin puerta equivocada', text: 'Como sea que nos contacte, ayudamos. Si no es nuestro programa, lo acompañamos al que sí corresponde.' },
    { icon: 'Users', title: 'Dirigidos por veteranos', text: 'La mayoría de nuestro equipo vistió el uniforme. Guiamos con experiencia vivida y respeto mutuo.' },
    { icon: 'Lock', title: 'Confidencial', text: 'Su historia se queda en privado. Cuidamos su confianza con el mismo esmero que su información.' },
    { icon: 'Handshake', title: 'Atención integral', text: 'Beneficios, vivienda, trabajo y salud están conectados. Atendemos a la persona completa, no a un formulario.' },
  ],

  resources: [
    {
      category: 'Crisis y ayuda inmediata',
      items: [
        { name: 'Línea de Crisis para Veteranos', desc: 'Marque 988 y oprima 1, o envíe un mensaje de texto al 838255. Gratuito, confidencial, 24/7.', url: 'https://www.veteranscrisisline.net/' },
        { name: 'Línea 988 de Suicidio y Crisis', desc: 'Llame o envíe un mensaje al 988 si alguien está en angustia emocional.', url: 'https://988lifeline.org/' },
        { name: 'Centro Nacional para Veteranos sin Hogar', desc: 'Llame al 1-877-424-3838, apoyo 24/7 para veteranos en riesgo de perder su vivienda.', url: 'https://www.va.gov/homeless/nationalcallcenter.asp' },
      ],
    },
    {
      category: 'Beneficios y reclamos',
      items: [
        { name: 'VA.gov', desc: 'Portal oficial de beneficios del Departamento de Asuntos de Veteranos de EE. UU.', url: 'https://www.va.gov/' },
        { name: 'Compensación por Discapacidad del VA', desc: 'Conozca y solicite beneficios por discapacidad.', url: 'https://www.va.gov/disability/' },
        { name: 'eBenefits y My HealtheVet', desc: 'Administre sus beneficios y expedientes de salud del VA en línea.', url: 'https://www.myhealth.va.gov/' },
        { name: 'Expedientes Militares y DD-214', desc: 'Solicite expedientes de servicio militar y reemplazos de documentos de baja.', url: 'https://www.archives.gov/veterans/military-service-records' },
      ],
    },
    {
      category: 'Vivienda',
      items: [
        { name: 'Programa HUD-VASH', desc: 'Vales de vivienda combinados con manejo de casos del VA.', url: 'https://www.va.gov/homeless/hud-vash.asp' },
        { name: 'SSVF (Servicios de Apoyo para Familias de Veteranos)', desc: 'Reubicación rápida y prevención de la falta de vivienda.', url: 'https://www.va.gov/homeless/ssvf/' },
        { name: 'Programa de Préstamos de Vivienda del VA', desc: 'Préstamos respaldados por el VA, refinanciamiento y ayuda para evitar una ejecución hipotecaria.', url: 'https://www.va.gov/housing-assistance/home-loans/' },
      ],
    },
    {
      category: 'Empleo y educación',
      items: [
        { name: 'Educación del VA y GI Bill', desc: 'Beneficios educativos, incluido el GI Bill posterior al 11 de septiembre.', url: 'https://www.va.gov/education/' },
        { name: 'Preparación y Empleo para Veteranos del VA', desc: 'Apoyo de carrera y capacitación para veteranos con discapacidades relacionadas al servicio.', url: 'https://www.va.gov/careers-employment/vocational-rehabilitation/' },
        { name: 'Directorio Nacional de Recursos', desc: 'Un directorio con buscador de recursos verificados para veteranos y militares.', url: 'https://nrd.gov/' },
        { name: 'Servicios para Veteranos de CalVet', desc: 'Beneficios estatales de California, incluidas exenciones de impuestos prediales y de cuotas universitarias.', url: 'https://www.calvet.ca.gov/' },
      ],
    },
    {
      category: 'Salud mental',
      items: [
        { name: 'Salud Mental del VA', desc: 'Servicios de salud mental y cómo acceder a ellos a través del VA.', url: 'https://www.mentalhealth.va.gov/' },
        { name: 'Vet Centers (Consejería de Readaptación)', desc: 'Consejería comunitaria para veteranos de combate y sus familias.', url: 'https://www.va.gov/find-locations/?facilityType=vet_center' },
        { name: 'Make the Connection', desc: 'Historias de veteranos y recursos para desafíos de salud mental.', url: 'https://www.maketheconnection.net/' },
      ],
    },
    {
      category: 'Familias y cuidadores',
      items: [
        { name: 'Programa de Apoyo a Cuidadores del VA', desc: 'Capacitación, descanso y estipendios para cuidadores familiares de veteranos.', url: 'https://www.caregiver.va.gov/' },
        { name: 'Military OneSource', desc: 'Apoyo confidencial y recursos para militares y sus familias.', url: 'https://www.militaryonesource.mil/' },
      ],
    },
  ],

  ways: [
    { icon: 'HeartHandshake', title: 'Donar', text: 'Su donación financia ayuda gratuita con beneficios, vivienda de emergencia y consejería. Cada dólar se queda en la comunidad.', href: '/donate/' },
    { icon: 'Clock', title: 'Ser voluntario', text: 'Sea mentor de un veterano, apoye en un evento o aporte una habilidad profesional. Tenemos un rol que se ajusta a su tiempo.', href: '/volunteer/' },
    { icon: 'Building2', title: 'Ser aliado o contratar', text: 'Empleadores, propietarios y negocios: únanse a nuestra red y abran puertas para quienes sirvieron.', href: '/partners/' },
  ],

  givingWays: [
    { icon: 'HeartHandshake', title: 'Donación única o mensual', text: 'Las donaciones mensuales son las más útiles que recibimos. Nos permiten comprometer asistencia de renta antes de una crisis, no después.' },
    { icon: 'Building2', title: 'Donación equivalente del empleador', text: 'Muchos empleadores igualan las donaciones dólar por dólar. Pregunte a su equipo de recursos humanos y envíenos el formulario.' },
    { icon: 'FileText', title: 'Fondos asesorados por donantes y acciones', text: 'Las donaciones de acciones apreciadas o una subvención de un fondo asesorado pueden tener ventajas fiscales sobre el efectivo. Nuestro equipo puede ayudar.' },
    { icon: 'ShieldCheck', title: 'Donaciones testamentarias', text: 'Nombrar a Freedom Ridge en un testamento o designación de beneficiario financia servicios para la próxima generación de veteranos.' },
    { icon: 'Handshake', title: 'Donaciones en especie', text: 'Kits de mudanza, tarjetas de regalo para gasolina y comida, y artículos nuevos para el hogar van directamente a veteranos que salen de la falta de vivienda.' },
    { icon: 'Users', title: 'Organice una colecta', text: 'Centros de trabajo, congregaciones y grupos estudiantiles organizan colectas para nosotros todo el año. Le enviamos la lista.' },
  ],

  volunteerRoles: [
    {
      title: 'Mentor entre pares',
      commitment: '4 horas al mes, mínimo 6 meses',
      text: 'Veteranos guiando a veteranos a través de un reclamo, una búsqueda de empleo o el primer año en una vivienda nueva. Se brinda capacitación.',
      veteranOnly: true,
    },
    {
      title: 'Recepción y bienvenida de admisión',
      commitment: 'Un turno de 4 horas por semana',
      text: 'La primera cara que alguien ve. Dará la bienvenida a las visitas, ayudará con el papeleo y llevará a cada persona con el navegador correcto.',
      veteranOnly: false,
    },
    {
      title: 'Equipo de eventos',
      commitment: 'Ocasional, evento por evento',
      text: 'Montaje, registro y desmontaje en ferias de empleo, días de bienestar y eventos comunitarios. La forma más fácil de empezar.',
      veteranOnly: false,
    },
    {
      title: 'Asesor de carrera y currículum',
      commitment: '2 a 4 horas al mes',
      text: 'Gerentes de contratación, reclutadores y profesionales de recursos humanos: realicen entrevistas de práctica y revisen currículums con veteranos que buscan empleo.',
      veteranOnly: false,
    },
    {
      title: 'Conductor de transporte',
      commitment: 'Flexible, programado con anticipación',
      text: 'Lleve a veteranos a citas del VA, entrevistas y visitas de vivienda. Se requiere licencia vigente y buen historial.',
      veteranOnly: false,
    },
    {
      title: 'Profesional pro bono',
      commitment: 'Por caso',
      text: 'Abogados, contadores, profesionales de tecnología y clínicos licenciados que puedan tomar un caso o un proyecto sin costo.',
      veteranOnly: false,
    },
  ],

  partnerTypes: [
    {
      icon: 'Briefcase',
      title: 'Empleadores',
      text: 'Entrevisten a candidatos veteranos en nuestra feria de empleo mensual, y den retroalimentación honesta a nuestros asesores cuando un candidato no sea seleccionado.',
      asks: [
        'Comprometerse a entrevistar candidatos veteranos calificados',
        'Enviar un reclutador a la feria de empleo mensual',
        'Traducir las descripciones de puesto fuera de la jerga interna',
      ],
    },
    {
      icon: 'Home',
      title: 'Propietarios y administradores de propiedades',
      text: 'Dar vivienda a un veterano por medio de nuestro programa significa depósitos garantizados, un administrador de casos siempre disponible y mediación antes de que los problemas se conviertan en desalojos.',
      asks: [
        'Reservar una unidad para un veterano referido cuando se desocupe',
        'Llamar a nuestro navegador antes de entregar un aviso',
        'Considerar solicitantes que tengan un vale de vivienda',
      ],
    },
    {
      icon: 'Handshake',
      title: 'Aliados comunitarios y religiosos',
      text: 'Congregaciones, clubes de servicio y grupos vecinales organizan colectas, apoyan eventos y refieren a veteranos que nunca llamarían primero a una organización.',
      asks: [
        'Organizar una colecta de kits de mudanza o suministros',
        'Compartir nuestra información de crisis y admisión con sus miembros',
        'Patrocinar un día de bienestar o una feria de empleo',
      ],
    },
    {
      icon: 'HeartPulse',
      title: 'Proveedores clínicos y de servicios',
      text: 'Clínicas, oficinas de asistencia legal y agencias del condado que aceptan referencias directas y también nos envían las suyas.',
      asks: [
        'Aceptar referencias con un punto de contacto designado',
        'Participar en la conferencia trimestral de casos de entrada coordinada',
        'Ofrecer capacidad a tarifa reducida o pro bono donde sea posible',
      ],
    },
  ],

  partners: [
    { name: 'Ridgeline Logistics', type: 'employer' },
    { name: 'Capitol Valley Health', type: 'employer' },
    { name: 'Sutter Gate Manufacturing', type: 'employer' },
    { name: 'Delta Line Electric', type: 'employer' },
    { name: 'American River Builders', type: 'employer' },
    { name: 'Northgate Transit Group', type: 'employer' },
    { name: 'Liberty Commons Residential', type: 'housing' },
    { name: 'Oakfield Property Partners', type: 'housing' },
    { name: 'Cordova Family Housing', type: 'housing' },
    { name: 'Elk Grove Rental Collective', type: 'housing' },
    { name: 'Sacramento Veterans Legal Aid', type: 'community' },
    { name: 'Grace Chapel Outreach', type: 'community' },
    { name: 'Foothill Rotary Club', type: 'community' },
    { name: 'Central Valley Food Alliance', type: 'community' },
  ],

  // Los marcadores {q}, {y} y {month} se rellenan con la fecha resuelta, así el
  // orden de las palabras se adapta a la gramática del español.
  notices: [
    {
      id: 'board-agenda',
      title: 'Agenda de la Reunión de la Junta Directiva, {q}º Trimestre de {y}',
      schedule: { kind: 'monthly', nth: 2, weekday: 3, interval: 3, anchorMonth: 1 },
      when: 'next',
      category: 'agenda',
      summary: 'Reunión pública trimestral de la junta directiva que abarca la revisión del presupuesto, actualizaciones de programas y el período de comentarios de la comunidad.',
      fileUrl: '/documents/notices/2026-08-board-meeting-agenda.pdf',
    },
    {
      id: 'board-minutes',
      title: 'Minutas de la Reunión de la Junta Directiva, {month} de {y}',
      schedule: { kind: 'monthly', nth: 2, weekday: 3, interval: 3, anchorMonth: 1 },
      when: 'latest',
      category: 'agenda',
      summary: 'Minutas aprobadas de la reunión trimestral más reciente de la junta directiva, incluida la revisión del presupuesto y los informes de programas.',
      fileUrl: '/documents/notices/2026-11-board-meeting-agenda.pdf',
    },
    {
      id: 'advisory-minutes',
      title: 'Minutas de la Junta Asesora Comunitaria, {month} de {y}',
      schedule: { kind: 'monthly', nth: 3, weekday: 4, interval: 3, anchorMonth: 2 },
      when: 'latest',
      category: 'agenda',
      summary: 'Minutas aprobadas de la Junta Asesora Comunitaria, incluidas las actualizaciones sobre el proyecto piloto de alianzas de empleo.',
      fileUrl: '/documents/notices/2026-06-advisory-board-minutes.pdf',
    },
    {
      id: 'nondiscrimination',
      title: 'Aviso Público Anual de No Discriminación',
      schedule: { kind: 'annual', month: 1, day: 5 },
      when: 'latest',
      category: 'notice',
      summary: 'Freedom Ridge VRC no discrimina por motivos de raza, color, origen nacional, sexo, edad o discapacidad en sus programas y servicios.',
      fileUrl: '/documents/notices/2026-nondiscrimination-notice.pdf',
    },
    {
      id: 'extended-hours',
      title: 'Aviso Público: Extensión del Horario de Admisión los Sábados',
      schedule: { kind: 'annual', month: 5, day: 1 },
      when: 'latest',
      category: 'notice',
      summary: 'La admisión sin cita está disponible los sábados de 9:00\u00A0a.\u00A0m. a 1:00\u00A0p.\u00A0m. con cita previa.',
      fileUrl: '/documents/notices/2026-05-extended-hours-notice.pdf',
    },
  ],

  forms: [
    {
      name: 'Formulario de Admisión de Nuevo Cliente',
      description: 'Comience aquí para cualquier servicio: beneficios, vivienda, empleo o apoyo de salud mental.',
      slug: 'new-client-intake',
      fileUrl: '/documents/forms/new-client-intake-form.pdf',
      fileType: 'PDF',
    },
    {
      name: 'Autorización de Divulgación de Información',
      description: 'Autoriza a nuestro equipo a solicitar o compartir expedientes en su nombre con el VA u otros proveedores.',
      slug: 'release-of-information',
      fileUrl: '/documents/forms/release-of-information-form.pdf',
      fileType: 'PDF',
    },
    {
      name: 'Solicitud de Voluntariado',
      description: 'Postúlese para ser mentor de un veterano, apoyar en un evento o respaldar nuestros programas como voluntario.',
      slug: 'volunteer-application',
      fileUrl: '/documents/forms/volunteer-application-form.pdf',
      fileType: 'PDF',
    },
    {
      name: 'Formulario de Compromiso de Donación',
      description: 'Haga un compromiso único o recurrente para apoyar los servicios gratuitos para veteranos.',
      slug: 'donation-pledge',
      fileUrl: '/documents/forms/donation-pledge-form.pdf',
      fileType: 'PDF',
    },
    {
      name: 'Formulario de Interés en Alianza para Propietarios y Empleadores',
      description: 'Para propietarios y empleadores que deseen abrir puertas a veteranos en vivienda o contratación.',
      slug: 'partnership-interest',
      fileUrl: '/documents/forms/partnership-interest-form.pdf',
      fileType: 'PDF',
    },
  ],

  social: {
    facebook: 'https://facebook.com/freedomridgevrc',
    instagram: 'https://instagram.com/freedomridgevrc',
    linkedin: 'https://linkedin.com/company/freedomridgevrc',
  },
};
