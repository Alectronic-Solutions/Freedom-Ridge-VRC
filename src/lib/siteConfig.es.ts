// ============================================================
// CONTENIDO DE DEMOSTRACIÓN FICTICIO
// Freedom Ridge Veterans Resource Center es una organización sin fines de
// lucro 501(c)(3) inventada con fines de demostración. Todos los nombres,
// direcciones, números de teléfono, personal y estadísticas son ficticios.
//
// EXCEPCIÓN: La Línea de Crisis para Veteranos (988, oprima 1 / mensaje de
// texto al 838255) es un recurso público real y debe permanecer exacta.
//
// Este archivo es la contraparte en español de siteConfig.ts y está tipado
// como SiteConfig, por lo que TypeScript exige que tenga exactamente la
// misma forma. Ver src/lib/i18n.ts.
// ============================================================
import type { SiteConfig } from './siteConfig';

export const siteConfigEs: SiteConfig = {
  name: 'Freedom Ridge Veterans Resource Center',
  shortName: 'Freedom Ridge VRC',
  tagline: 'Todo veterano merece un camino hacia adelante',
  mission:
    'Freedom Ridge Veterans Resource Center ayuda a veteranos, militares en servicio y familias militares a gestionar beneficios, conseguir una vivienda estable, desarrollar una carrera y acceder a atención de salud mental. Un solo equipo, en cada paso, sin puerta equivocada.',
  description:
    'Freedom Ridge Veterans Resource Center es una organización sin fines de lucro que atiende a veteranos y familias militares en la región de Sacramento con ayuda gratuita en beneficios y reclamos del VA, vivienda, empleo y salud mental. Sin costo, sin lista de espera para la admisión, sin puerta equivocada.',

  url: 'https://alectronic-solutions.github.io/Freedom-Ridge-VRC',

  email: 'connect@freedomridgevrc.org',
  phone: '(916) 555-0142',
  phoneHref: '+19165550142',
  address: {
    street: '1450 Liberty Commons Drive, Suite 200',
    city: 'Sacramento',
    region: 'CA',
    postalCode: '95814',
    full: '1450 Liberty Commons Drive, Suite 200, Sacramento, CA 95814',
  },
  hours: [
    { day: 'Lunes a jueves', time: '8:00 a. m. a 6:00 p. m.' },
    { day: 'Viernes', time: '8:00 a. m. a 4:00 p. m.' },
    { day: 'Sábado', time: '9:00 a. m. a 1:00 p. m. (con cita previa)' },
    { day: 'Domingo', time: 'Cerrado' },
  ],
  ein: '87-0000000',
  founded: 2009,
  serviceArea:
    'Atendemos a veteranos en Sacramento, Elk Grove, Roseville, Folsom, Rancho Cordova, Citrus Heights y en toda el área metropolitana de Sacramento.',

  crisisLine: {
    label: 'Línea de Crisis para Veteranos',
    call: '988',
    callNote: 'y oprima 1',
    callHref: '988',
    text: '838255',
    chatUrl: 'https://www.veteranscrisisline.net/get-help-now/chat/',
  },

  nav: [
    { label: 'Servicios', href: '/services/' },
    { label: 'Elegibilidad', href: '/eligibility/' },
    { label: 'Recursos', href: '/resources/' },
    { label: 'Eventos', href: '/events/' },
    { label: 'Nosotros', href: '/about/' },
    { label: 'Participa', href: '/get-involved/' },
    { label: 'Contacto', href: '/contact/' },
  ],

  heroPhrases: ['beneficios.', 'una vivienda.', 'una carrera.', 'atención duradera.', 'una comunidad.'],

  services: [
    {
      slug: 'benefits-claims',
      icon: 'FileText',
      title: 'Ayuda con Beneficios y Reclamos',
      short: 'Ayuda gratuita y acreditada para presentar y apelar reclamos del VA.',
      description:
        'Nuestros oficiales de servicio acreditados le ayudan a entender lo que ha ganado y a presentarlo correctamente desde la primera vez, desde compensación por discapacidad hasta pensión, educación y beneficios de sobrevivientes.',
      detail:
        'Presentar un reclamo del VA puede sentirse como un laberinto. Nuestro equipo lo acompaña en cada formulario, plazo y apelación para que nada quede sin reclamar.',
      offerings: [
        'Reclamos e incrementos de compensación por discapacidad del VA',
        'Apelaciones y Revisiones de Nivel Superior',
        'Pensión y Ayuda y Asistencia',
        'Beneficios educativos y orientación sobre el GI Bill',
        'Beneficios de sobrevivientes y dependientes (DIC)',
        'Solicitud de expedientes y recopilación de evidencia',
      ],
      outcomes: [
        { stat: '3,900+', label: 'reclamos presentados desde 2009' },
        { stat: '92%', label: 'tasa de aprobación en el primer intento' },
        { stat: '$0', label: 'costo para cada veterano' },
      ],
      subPrograms: [
        {
          name: 'Compensación por Discapacidad',
          description: 'Nuevos reclamos, incrementos y Revisiones de Nivel Superior para condiciones relacionadas con el servicio.',
        },
        {
          name: 'Pensión y Ayuda y Asistencia',
          description: 'Pensión basada en ingresos para veteranos de tiempos de guerra, más Ayuda y Asistencia para quienes necesitan asistencia diaria.',
        },
        {
          name: 'Educación y GI Bill',
          description: 'Beneficios del Capítulo 33/35, Rehabilitación Vocacional y orientación para la inscripción escolar.',
        },
        {
          name: 'Compensación por Dependencia e Indemnización (DIC)',
          description: 'Beneficios de sobrevivientes y dependientes para familias de veteranos fallecidos por una condición relacionada con el servicio.',
        },
      ],
    },
    {
      slug: 'housing',
      icon: 'Home',
      title: 'Vivienda y Personas sin Hogar',
      short: 'Reubicación rápida, ayuda con la renta y alcance a personas sin hogar.',
      description:
        'Ningún veterano debería dormir en la calle. Ofrecemos colocación de emergencia, reubicación rápida, asistencia con la renta y el depósito, y gestión de casos para ayudarle a mantener una vivienda estable.',
      detail:
        'Ya sea que enfrente un desalojo o ya esté sin techo, nuestros navegadores de vivienda actúan con rapidez y lo acompañan hasta que esté estable.',
      offerings: [
        'Colocación en vivienda de emergencia y transicional',
        'Reubicación rápida y asistencia para la mudanza',
        'Asistencia con renta, depósito y servicios públicos',
        'Alcance a personas sin hogar y contacto en la calle',
        'Referencias y coordinación con HUD-VASH y SSVF',
        'Mediación con propietarios y prevención de desalojos',
      ],
      outcomes: [
        { stat: '640+', label: 'veteranos alojados cada año' },
        { stat: '24 hrs', label: 'tiempo promedio de respuesta de emergencia' },
        { stat: '88%', label: 'siguen alojados después de 12 meses' },
      ],
      subPrograms: [
        {
          name: 'HUD-VASH',
          description: 'Vivienda de Apoyo para Veteranos de HUD: un vale de renta combinado con gestión de casos continua.',
        },
        {
          name: 'Reubicación Rápida SSVF',
          description: 'Servicios de Apoyo para Familias de Veteranos: asistencia rápida para la mudanza de veteranos que salen o están en riesgo de quedar sin hogar.',
        },
        {
          name: 'Refugio de Emergencia',
          description: 'Colocación en la misma semana en camas de refugio de emergencia mientras se construye un plan de vivienda a largo plazo.',
        },
        {
          name: 'Vivienda Transicional',
          description: 'Vivienda estructurada y por tiempo limitado con gestión de casos en el camino hacia un contrato de arrendamiento permanente.',
        },
      ],
    },
    {
      slug: 'employment',
      icon: 'Briefcase',
      title: 'Empleo y Capacitación',
      short: 'Asesoría profesional, capacitación en habilidades y ferias de empleo.',
      description:
        'Su servicio desarrolló habilidades que los empleadores necesitan. Le ayudamos a traducirlas en una carrera civil mediante asesoría, credenciales y conexiones directas con empleadores listos para contratar veteranos.',
      detail:
        'Desde el currículum hasta la oferta de trabajo, nuestro equipo de carreras y nuestros empleadores aliados le ayudan a conseguir un empleo que le convenga, no cualquier empleo.',
      offerings: [
        'Asesoría profesional personalizada y elaboración de currículum',
        'Preparación para entrevistas y entrevistas simuladas',
        'Capacitación en habilidades y certificaciones de la industria',
        'Colocación en aprendizajes y capacitación en el trabajo',
        'Ferias de empleo mensuales',
        'Orientación en pequeños negocios y emprendimiento',
      ],
      outcomes: [
        { stat: '1,200+', label: 'veteranos colocados en empleos' },
        { stat: '80+', label: 'empleadores aliados listos para veteranos' },
        { stat: '$54k', label: 'salario inicial promedio' },
      ],
      subPrograms: [
        {
          name: 'Asesoría Profesional',
          description: 'Asesoría individual para traducir la experiencia militar en un currículum y plan de carrera civil.',
        },
        {
          name: 'Capacitación en Habilidades y Certificaciones',
          description: 'Capacitación financiada hacia credenciales reconocidas por la industria en oficios y campos de alta demanda.',
        },
        {
          name: 'Aprendizajes',
          description: 'Colocaciones remuneradas de capacitación en el trabajo con empleadores aliados listos para veteranos.',
        },
        {
          name: 'Ferias de Empleo',
          description: 'Ferias de empleo mensuales que conectan directamente a los veteranos con empleadores locales.',
        },
      ],
    },
    {
      slug: 'mental-health',
      icon: 'HeartPulse',
      title: 'Salud Mental y Bienestar',
      short: 'Consejería, apoyo entre pares y conexión en momentos de crisis.',
      description:
        'Sanar es una fortaleza. Ofrecemos consejería confidencial, grupos de apoyo entre pares dirigidos por veteranos y conexiones cálidas con atención de crisis cuando la necesite.',
      detail:
        'No tiene que cargar con esto solo. Nuestros clínicos licenciados y especialistas en apoyo entre pares lo reciben donde usted esté.',
      offerings: [
        'Consejería individual y familiar confidencial',
        'Apoyo para TEPT, TCE y daño moral',
        'Grupos de apoyo entre pares dirigidos por veteranos',
        'Recuperación de uso de sustancias y referencias',
        'Enlace directo con la Línea de Crisis para Veteranos',
        'Programas de bienestar, atención plena y ejercicio adaptativo',
      ],
      outcomes: [
        { stat: '5,100+', label: 'sesiones de consejería al año' },
        { stat: '30+', label: 'grupos de apoyo dirigidos por pares' },
        { stat: '100%', label: 'confidencial y sin juicios' },
      ],
    },
  ],

  stats: [
    { value: '18,000+', label: 'Veteranos atendidos desde 2009' },
    { value: '$26M', label: 'En beneficios obtenidos para veteranos' },
    { value: '640+', label: 'Veteranos alojados cada año' },
    { value: '1,200+', label: 'Carreras lanzadas' },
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
      description: 'Coordinamos beneficios, vivienda, carrera y servicios de atención bajo un mismo techo, sin puerta equivocada.',
    },
    {
      step: '04',
      title: 'Avance',
      description: 'Lo acompañamos con seguimiento y controles hasta que esté estable y prosperando.',
    },
  ],

  testimonials: [
    {
      name: 'Ramona D.',
      role: 'Veterana del Ejército de EE. UU.',
      text: 'Encontraron beneficios que ni sabía que me correspondían y presentaron mi reclamo en una semana. Por fin me sentí escuchada.',
    },
    {
      name: 'Marcus H.',
      role: 'Veterano del Cuerpo de Marines de EE. UU.',
      text: 'Estaba a dos días de perder mi apartamento. Mi navegador de vivienda tenía un plan esa misma tarde. Sigo en mi hogar.',
    },
    {
      name: 'Trevor P.',
      role: 'Veterano de la Marina de EE. UU.',
      text: 'El equipo de carreras me ayudó a convertir mi experiencia en logística en un empleo real. Nuevo salario, nuevo comienzo.',
    },
    {
      name: 'Alicia G.',
      role: 'Veterana de la Fuerza Aérea de EE. UU.',
      text: 'El grupo de pares me dio personas que entienden. Por primera vez en años no me sentí sola.',
    },
  ],

  events: [
    {
      date: '2026-08-12',
      title: 'Feria Regional de Empleo para Veteranos',
      time: '10:00 a. m. a 2:00 p. m.',
      location: 'Salón Comunitario Freedom Ridge, Sacramento',
      category: 'Empleo',
      description: 'Conozca a más de 40 empleadores listos para contratar veteranos, con entrevistas en el momento. Traiga su currículum, o elabórelo con nosotros ahí mismo.',
    },
    {
      date: '2026-08-20',
      title: 'Clínica de Beneficios y Reclamos del VA',
      time: '9:00 a. m. a 12:00 p. m.',
      location: 'Freedom Ridge VRC, Suite 200',
      category: 'Beneficios',
      description: 'Reúnase con un oficial de servicio acreditado para iniciar o fortalecer su reclamo del VA. Se aceptan visitas sin cita.',
    },
    {
      date: '2026-09-05',
      title: 'Día de Bienestar Familiar y Recursos',
      time: '11:00 a. m. a 3:00 p. m.',
      location: 'Parque Liberty Commons, Sacramento',
      category: 'Bienestar',
      description: 'Un día gratuito para veteranos y familias: información sobre consejería, ejercicio adaptativo, comida y comunidad.',
    },
    {
      date: '2026-09-18',
      title: 'Taller de Estabilidad de Vivienda',
      time: '2:00 p. m. a 4:00 p. m.',
      location: 'Freedom Ridge VRC, Suite 200',
      category: 'Vivienda',
      description: 'Conozca sus derechos como inquilino, cómo funciona la reubicación rápida y cómo prevenir un desalojo antes de que ocurra.',
    },
  ],

  faqs: [
    {
      question: '¿Cuánto cuestan sus servicios?',
      answer:
        'Nada. Todos los servicios de Freedom Ridge Veterans Resource Center se ofrecen de forma gratuita a veteranos, militares en servicio y familiares elegibles. Nos financiamos con donaciones comunitarias y subvenciones.',
    },
    {
      question: '¿Necesito un tipo de baja específico para recibir ayuda?',
      answer:
        'Muchos de nuestros servicios están disponibles sin importar el tipo de baja, y podemos ayudarle a entender o mejorar una baja que esté limitando sus beneficios. Si tiene dudas, comuníquese y lo resolveremos juntos.',
    },
    {
      question: '¿Son parte del VA?',
      answer:
        'No. Somos una organización sin fines de lucro 501(c)(3) independiente. Trabajamos junto al VA y contamos con oficiales de servicio acreditados por el VA, pero somos dirigidos por veteranos y financiados por la comunidad, no una oficina gubernamental.',
    },
    {
      question: '¿Los familiares y cuidadores también pueden recibir ayuda?',
      answer:
        'Sí. Cónyuges, dependientes, sobrevivientes y cuidadores son bienvenidos. Muchos beneficios, consejería y programas de apoyo se extienden a las familias militares.',
    },
    {
      question: '¿Qué tan rápido me pueden atender?',
      answer:
        'La admisión es en la misma semana y a menudo el mismo día. Las necesidades de vivienda de emergencia y de crisis se atienden de inmediato. No hay lista de espera solo para comenzar.',
    },
    {
      question: '¿Qué debo llevar a mi primera visita?',
      answer:
        'Si los tiene, traiga su DD-214, cualquier correspondencia del VA y una identificación con foto. Si no los tiene, venga de todos modos. Podemos ayudarle a solicitar los expedientes que necesite.',
    },
  ],

  team: [
    { name: 'Denise Whitfield', role: 'Directora Ejecutiva, veterana del Ejército de EE. UU.', initials: 'DW', photo: '/images/team/denise-whitfield.webp' },
    { name: 'Carlos Marrero', role: 'Director de Beneficios, Oficial Acreditado por el VA', initials: 'CM', photo: '/images/team/carlos-marrero.webp' },
    { name: 'Janet Okoye', role: 'Directora de Servicios de Vivienda', initials: 'JO', photo: '/images/team/janet-okoye.webp' },
    { name: 'Sam Reyes', role: 'Director de Programas de Empleo', initials: 'SR', photo: '/images/team/sam-reyes.webp' },
    { name: 'Dra. Priya Anand', role: 'Directora Clínica, Psicóloga Licenciada', initials: 'PA', photo: '/images/team/priya-anand.webp' },
    { name: 'Wayne Foster', role: 'Especialista Principal de Apoyo entre Pares, veterano de la Marina de EE. UU.', initials: 'WF', photo: '/images/team/wayne-foster.webp' },
    { name: 'Karen Sullivan', role: 'Directora de Alianzas Comunitarias', initials: 'KS', photo: '/images/team/karen-sullivan.webp' },
    { name: 'Mei Tanaka', role: 'Gerente de Subvenciones y Desarrollo', initials: 'MT', photo: '/images/team/mei-tanaka.webp' },
  ],

  values: [
    { icon: 'ShieldCheck', title: 'Sin puerta equivocada', text: 'Como sea que nos contacte, le ayudamos. Si no es nuestro programa, lo acompañamos al que le corresponde.' },
    { icon: 'Users', title: 'Dirigido por veteranos', text: 'La mayoría de nuestro equipo ha vestido el uniforme. Lideramos con experiencia vivida y respeto mutuo.' },
    { icon: 'Lock', title: 'Confidencial', text: 'Su historia permanece privada. Protegemos su confianza con el mismo cuidado que su información.' },
    { icon: 'Handshake', title: 'Atención integral', text: 'Los beneficios, la vivienda, el trabajo y la salud están conectados. Atendemos a la persona completa, no un solo formulario.' },
  ],

  resources: [
    {
      category: 'Crisis y ayuda inmediata',
      items: [
        { name: 'Línea de Crisis para Veteranos', desc: 'Marque 988 y oprima 1, o envíe un mensaje de texto al 838255. Gratuita, confidencial, las 24 horas.', url: 'https://www.veteranscrisisline.net/' },
        { name: 'Línea de Vida 988 para el Suicidio y la Crisis', desc: 'Llame o envíe un mensaje de texto al 988 si atraviesa una crisis emocional.', url: 'https://988lifeline.org/' },
        { name: 'Centro Nacional de Llamadas para Veteranos sin Hogar', desc: 'Llame al 1-877-424-3838, apoyo las 24 horas para veteranos en riesgo de quedar sin hogar.', url: 'https://www.va.gov/homeless/nationalcallcenter.asp' },
      ],
    },
    {
      category: 'Beneficios y reclamos',
      items: [
        { name: 'VA.gov', desc: 'Portal oficial de beneficios del Departamento de Asuntos de Veteranos de EE. UU.', url: 'https://www.va.gov/' },
        { name: 'Compensación por Discapacidad del VA', desc: 'Conozca y solicite beneficios por discapacidad.', url: 'https://www.va.gov/disability/' },
        { name: 'eBenefits y My HealtheVet', desc: 'Administre sus beneficios del VA y expedientes de salud en línea.', url: 'https://www.myhealth.va.gov/' },
      ],
    },
    {
      category: 'Vivienda',
      items: [
        { name: 'Programa HUD-VASH', desc: 'Vales de vivienda combinados con gestión de casos del VA.', url: 'https://www.va.gov/homeless/hud-vash.asp' },
        { name: 'SSVF (Servicios de Apoyo para Familias de Veteranos)', desc: 'Reubicación rápida y prevención de personas sin hogar.', url: 'https://www.va.gov/homeless/ssvf/' },
      ],
    },
    {
      category: 'Empleo y educación',
      items: [
        { name: 'Educación del VA y GI Bill', desc: 'Beneficios educativos, incluido el GI Bill Post-9/11.', url: 'https://www.va.gov/education/' },
        { name: 'Preparación y Empleo para Veteranos del VA', desc: 'Apoyo profesional y capacitación para veteranos con discapacidades relacionadas con el servicio.', url: 'https://www.va.gov/careers-employment/vocational-rehabilitation/' },
        { name: 'Directorio Nacional de Recursos', desc: 'Un directorio con opciones de búsqueda de recursos verificados para veteranos y militares.', url: 'https://nrd.gov/' },
      ],
    },
    {
      category: 'Salud mental',
      items: [
        { name: 'Salud Mental del VA', desc: 'Servicios de salud mental y cómo acceder a ellos a través del VA.', url: 'https://www.mentalhealth.va.gov/' },
        { name: 'Centros Vet (Consejería de Reincorporación)', desc: 'Consejería comunitaria para veteranos de combate y sus familias.', url: 'https://www.va.gov/find-locations/?facilityType=vet_center' },
      ],
    },
  ],

  ways: [
    { icon: 'HeartHandshake', title: 'Donar', text: 'Su donación financia ayuda gratuita en beneficios, vivienda de emergencia y consejería. Cada dólar se queda en la comunidad local.' },
    { icon: 'Clock', title: 'Ser voluntario', text: 'Sea mentor de un veterano, apoye en un evento o aporte una habilidad profesional. Tenemos un rol que se ajusta a su tiempo.' },
    { icon: 'Building2', title: 'Ser aliado o contratar', text: 'Empleadores, propietarios y negocios: únanse a nuestra red y abran puertas para quienes sirvieron.' },
  ],

  notices: [
    {
      title: 'Agenda de la Reunión de la Junta Directiva, Tercer Trimestre de 2026',
      date: '2026-08-12',
      category: 'agenda' as const,
      summary: 'Reunión pública trimestral de la junta directiva que abarca la revisión del presupuesto del año fiscal 2026, una nueva alianza de vivienda y el período de comentarios de la comunidad.',
      fileUrl: '/documents/notices/2026-08-board-meeting-agenda.pdf',
    },
    {
      title: 'Minutas de la Reunión de la Junta Asesora Comunitaria, Junio de 2026',
      date: '2026-06-18',
      category: 'agenda' as const,
      summary: 'Minutas aprobadas de la reunión de junio de la Junta Asesora Comunitaria, incluidas actualizaciones sobre el proyecto piloto de alianzas de empleo.',
      fileUrl: '/documents/notices/2026-06-advisory-board-minutes.pdf',
    },
    {
      title: 'Aviso Público Anual de No Discriminación',
      date: '2026-01-05',
      category: 'notice' as const,
      summary: 'Freedom Ridge VRC no discrimina por motivos de raza, color, origen nacional, sexo, edad o discapacidad en sus programas y servicios.',
      fileUrl: '/documents/notices/2026-nondiscrimination-notice.pdf',
    },
    {
      title: 'Aviso Público: Extensión del Horario de Admisión los Sábados',
      date: '2026-05-01',
      category: 'notice' as const,
      summary: 'A partir de mayo de 2026, la admisión sin cita está disponible los sábados de 9:00 a. m. a 1:00 p. m. con cita previa.',
      fileUrl: '/documents/notices/2026-05-extended-hours-notice.pdf',
    },
    {
      title: 'Agenda de la Reunión de la Junta Directiva, Cuarto Trimestre de 2026',
      date: '2026-11-10',
      category: 'agenda' as const,
      summary: 'Próxima reunión trimestral de la junta directiva; la agenda incluye el informe de auditoría anual y el presupuesto del programa 2027.',
      fileUrl: '/documents/notices/2026-11-board-meeting-agenda.pdf',
    },
  ],

  forms: [
    {
      name: 'Formulario de Admisión de Nuevo Cliente',
      description: 'Comience aquí para cualquier servicio: beneficios, vivienda, empleo o apoyo de salud mental.',
      fileUrl: '/documents/forms/new-client-intake-form.pdf',
      fileType: 'PDF',
    },
    {
      name: 'Autorización de Divulgación de Información',
      description: 'Autoriza a nuestro equipo a solicitar o compartir expedientes en su nombre con el VA u otros proveedores.',
      fileUrl: '/documents/forms/release-of-information-form.pdf',
      fileType: 'PDF',
    },
    {
      name: 'Solicitud de Voluntariado',
      description: 'Postúlese para ser mentor de un veterano, apoyar en un evento o respaldar nuestros programas como voluntario.',
      fileUrl: '/documents/forms/volunteer-application-form.pdf',
      fileType: 'PDF',
    },
    {
      name: 'Formulario de Compromiso de Donación',
      description: 'Haga un compromiso único o recurrente para apoyar los servicios gratuitos para veteranos.',
      fileUrl: '/documents/forms/donation-pledge-form.pdf',
      fileType: 'PDF',
    },
    {
      name: 'Formulario de Interés en Alianza para Propietarios y Empleadores',
      description: 'Para propietarios y empleadores que deseen abrir puertas a veteranos en vivienda o contratación.',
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
