import type { Locale } from './i18n';
import type { PdfBlock } from './pdf/pdf';

/**
 * What each notice, agenda and set of minutes says, by the id of the notice in siteConfig, in both
 * languages. Nothing here names a date: `documents.ts` adds the one worked out for the page, so a
 * document and the page that links to it can never disagree.
 */
type NoticeText = { subtitle: string; time?: string; place?: string; blocks: PdfBlock[] };

const heading = (text: string): PdfBlock => ({ kind: 'heading', text });
const text = (value: string): PdfBlock => ({ kind: 'text', text: value });
const list = (...items: string[]): PdfBlock => ({ kind: 'list', items });
const steps = (...items: string[]): PdfBlock => ({ kind: 'list', items, numbered: true });

const ROOM = { en: 'Community Room A, 1450 Sample Address Drive, Sacramento', es: 'Sala Comunitaria A, 1450 Sample Address Drive, Sacramento' };

export const noticeText: Record<string, Record<Locale, NoticeText>> = {
  'board-agenda': {
    en: {
      subtitle: 'Regular quarterly meeting, open to the public',
      time: '5:30 PM to 7:00 PM',
      place: ROOM.en,
      blocks: [
        heading('Agenda'),
        steps(
          'Call to order and roll call of directors',
          'Approval of the minutes of the last quarterly meeting',
          'Budget review and financial summary for the quarter',
          'Housing partnerships, including work with HUD-VASH',
          'Reports from Benefits and Claims, Employment, and Mental Health and Wellness',
          'Public comment, three minutes for each speaker',
          'Old business and new business',
          'Adjournment',
        ),
        heading('Taking part'),
        text('Anyone may attend. Sign up at the door to speak. The room has step-free access. For an interpreter, captions or this agenda in another format, call (916) 555-0142 at least five business days before the meeting.'),
      ],
    },
    es: {
      subtitle: 'Reunión trimestral ordinaria, abierta al público',
      time: '5:30 p. m. a 7:00 p. m.',
      place: ROOM.es,
      blocks: [
        heading('Agenda'),
        steps(
          'Apertura y lista de asistencia de la junta directiva',
          'Aprobación de las minutas de la última reunión trimestral',
          'Revisión del presupuesto y resumen financiero del trimestre',
          'Alianzas de vivienda, incluido el trabajo con HUD-VASH',
          'Informes de Beneficios y Reclamos, Empleo, y Salud Mental y Bienestar',
          'Comentarios del público, tres minutos por persona',
          'Asuntos pendientes y asuntos nuevos',
          'Clausura',
        ),
        heading('Cómo participar'),
        text('Cualquier persona puede asistir. Anótese en la entrada para hablar. La sala tiene acceso sin escalones. Si necesita un intérprete, subtítulos o esta agenda en otro formato, llame al (916) 555-0142 al menos cinco días hábiles antes de la reunión.'),
      ],
    },
  },
  'board-minutes': {
    en: {
      subtitle: 'Regular quarterly meeting',
      time: '5:30 PM to 6:52 PM',
      place: ROOM.en,
      blocks: [
        heading('Attendance'),
        text('Enough directors were present to vote. The minutes of the last quarterly meeting were approved as written.'),
        heading('Budget review'),
        text('The treasurer went through income and spending for the quarter. Spending was within the budget. The report was accepted by a unanimous vote.'),
        heading('Program reports'),
        list(
          'Benefits and Claims asked for a second evening of appointments each month. The board agreed.',
          'Housing and Homelessness reported on two landlords who joined the partner list.',
          'Employment and Training described the next hiring event and asked directors to invite employers.',
        ),
        heading('Public comment'),
        text('Two people spoke. One asked for more Saturday appointments, and one thanked the front desk. Staff will report back on Saturday hours.'),
        heading('Adjournment'),
        text('With no further business, the meeting was adjourned at 6:52 PM.'),
      ],
    },
    es: {
      subtitle: 'Reunión trimestral ordinaria',
      time: '5:30 p. m. a 6:52 p. m.',
      place: ROOM.es,
      blocks: [
        heading('Asistencia'),
        text('Hubo suficientes directores presentes para votar. Las minutas de la última reunión trimestral se aprobaron sin cambios.'),
        heading('Revisión del presupuesto'),
        text('La tesorería repasó los ingresos y gastos del trimestre. Los gastos estuvieron dentro del presupuesto. El informe se aceptó por unanimidad.'),
        heading('Informes de programas'),
        list(
          'Beneficios y Reclamos pidió una segunda noche de citas cada mes. La junta estuvo de acuerdo.',
          'Vivienda y Personas sin Hogar informó sobre dos propietarios que se sumaron a la lista de aliados.',
          'Empleo y Capacitación describió la próxima feria de contratación y pidió a los directores que inviten a empleadores.',
        ),
        heading('Comentarios del público'),
        text('Hablaron dos personas. Una pidió más citas los sábados y otra agradeció al personal de recepción. El personal informará sobre el horario de los sábados.'),
        heading('Clausura'),
        text('Sin más asuntos que tratar, la reunión terminó a las 6:52 p. m.'),
      ],
    },
  },
  'advisory-minutes': {
    en: {
      subtitle: 'Regular quarterly meeting',
      time: '5:30 PM to 6:48 PM',
      place: ROOM.en,
      blocks: [
        heading('Attendance'),
        text('Seven of nine members were present, with two staff members. There were enough members to vote.'),
        heading('Employment partnership pilot'),
        text('Staff described how the pilot works with three regional employers and what veterans said about it. The board discussed adding two more employers.'),
        heading('Volunteers'),
        text('The board reviewed the need for mentors, event help and office help, and agreed to recruit before the next Stand Down event.'),
        heading('Outreach calendar'),
        text('The next quarter includes tables at two community events and an information session at the regional VA clinic.'),
        heading('Who does what next'),
        list(
          'Staff will write a proposal for more employer partners and bring it to the next meeting.',
          'The volunteer coordinator will finish the recruiting materials this month.',
          'Staff will send the outreach calendar to every member by the end of the month.',
        ),
        heading('Adjournment'),
        text('The meeting was adjourned at 6:48 PM.'),
      ],
    },
    es: {
      subtitle: 'Reunión trimestral ordinaria',
      time: '5:30 p. m. a 6:48 p. m.',
      place: ROOM.es,
      blocks: [
        heading('Asistencia'),
        text('Asistieron siete de nueve miembros, con dos personas del personal. Hubo suficientes miembros para votar.'),
        heading('Proyecto piloto de alianzas de empleo'),
        text('El personal describió cómo funciona el piloto con tres empleadores de la región y qué opinaron los veteranos. La junta habló de sumar dos empleadores más.'),
        heading('Voluntariado'),
        text('La junta revisó la necesidad de mentores, apoyo en eventos y ayuda en la oficina, y acordó buscar voluntarios antes del próximo evento Stand Down.'),
        heading('Calendario de actividades'),
        text('El próximo trimestre incluye mesas en dos eventos comunitarios y una sesión informativa en la clínica regional del VA.'),
        heading('Próximos pasos'),
        list(
          'El personal redactará una propuesta para sumar empleadores y la llevará a la próxima reunión.',
          'La coordinación de voluntariado terminará los materiales este mes.',
          'El personal enviará el calendario a todos los miembros antes de fin de mes.',
        ),
        heading('Clausura'),
        text('La reunión terminó a las 6:48 p. m.'),
      ],
    },
  },
  nondiscrimination: {
    en: {
      subtitle: 'Reviewed and issued again every year',
      blocks: [
        text('Freedom Ridge Veterans Resource Center does not discriminate on the basis of race, color, national origin, sex, age, disability, religion or type of discharge in who it admits, who it serves or how it treats people.'),
        text('This covers every program we offer: benefits and claims, housing, employment, and mental health and wellness.'),
        heading('How to file a complaint'),
        text('If you believe we treated you unfairly for any of these reasons, write to us. Include your name, how to reach you, what happened and the date.'),
        list('Mail: 1450 Sample Address Drive, Suite 200, Sacramento, CA 95814', 'Email: connect@freedomridgevrc.example', 'In person: the front desk, during office hours'),
        heading('Help at no cost'),
        text('We provide interpreters, sign language, large print and other formats free of charge. Please ask at least five business days ahead when you can.'),
      ],
    },
    es: {
      subtitle: 'Se revisa y se publica de nuevo cada año',
      blocks: [
        text('Freedom Ridge Veterans Resource Center no discrimina por motivos de raza, color, origen nacional, sexo, edad, discapacidad, religión o tipo de baja militar al decidir a quién admite, a quién atiende o cómo trata a las personas.'),
        text('Esto abarca todos nuestros programas: beneficios y reclamos, vivienda, empleo, y salud mental y bienestar.'),
        heading('Cómo presentar una queja'),
        text('Si cree que recibió un trato injusto por alguno de estos motivos, escríbanos. Incluya su nombre, cómo comunicarnos con usted, qué ocurrió y la fecha.'),
        list('Correo: 1450 Sample Address Drive, Suite 200, Sacramento, CA 95814', 'Correo electrónico: connect@freedomridgevrc.example', 'En persona: en la recepción, durante el horario de oficina'),
        heading('Ayuda sin costo'),
        text('Ofrecemos intérpretes, lengua de señas, letra grande y otros formatos sin costo. Si puede, pídalos con al menos cinco días hábiles de anticipación.'),
      ],
    },
  },
  'extended-hours': {
    en: {
      subtitle: 'For new and returning clients',
      blocks: [
        heading('Saturday hours'),
        text('Saturday intake runs from 9:00 AM to 1:00 PM, by appointment. Weekday hours stay the same.'),
        heading('How to get an appointment'),
        text('Call (916) 555-0142 or email connect@freedomridgevrc.example at least 48 hours ahead. Places are limited.'),
        heading('What to bring'),
        list('A government photo ID', 'Your DD-214 or other discharge papers, if you have them', 'Any letters from the VA about your claim or benefits'),
        text('If you are missing a document, come anyway. We can help you ask for a copy.'),
      ],
    },
    es: {
      subtitle: 'Para clientes nuevos y actuales',
      blocks: [
        heading('Horario de los sábados'),
        text('La admisión de los sábados es de 9:00 a. m. a 1:00 p. m., con cita. El horario entre semana no cambia.'),
        heading('Cómo pedir una cita'),
        text('Llame al (916) 555-0142 o escriba a connect@freedomridgevrc.example con al menos 48 horas de anticipación. Los lugares son limitados.'),
        heading('Qué traer'),
        list('Una identificación oficial con foto', 'Su DD-214 u otros documentos de baja, si los tiene', 'Cualquier carta del VA sobre su reclamo o sus beneficios'),
        text('Si le falta un documento, venga de todos modos. Podemos ayudarle a pedir una copia.'),
      ],
    },
  },
};
