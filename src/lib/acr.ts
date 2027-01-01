/**
 * Accessibility Conformance Report data (VPAT 2.5 WCAG edition layout).
 *
 * One row per WCAG 2.2 Level A and AA success criterion. 4.1.1 Parsing is
 * left out because WCAG 2.2 removed it. Every status here has to match what
 * the site actually does; `tests/a11y.spec.ts` checks the automatable ones
 * on every page, and anything marked "partial" must also appear under Known
 * limitations on the accessibility statement.
 *
 * Remarks are written for a reviewer, in plain language, in both languages.
 */
export type AcrStatus = 'supports' | 'partial' | 'no' | 'na';

export type AcrRow = {
  id: string;
  level: 'A' | 'AA';
  name: { en: string; es: string };
  status: AcrStatus;
  remarks: { en: string; es: string };
};

export const acrEvaluated = { en: 'September 2026', es: 'septiembre de 2026' };

export const acrStatusLabel: Record<AcrStatus, { en: string; es: string }> = {
  supports: { en: 'Supports', es: 'Compatible' },
  partial: { en: 'Partially Supports', es: 'Parcialmente compatible' },
  no: { en: 'Does Not Support', es: 'No compatible' },
  na: { en: 'Not Applicable', es: 'No aplica' },
};

export const acrRows: AcrRow[] = [
  // ── Level A ──────────────────────────────────────────────
  {
    id: '1.1.1', level: 'A', status: 'supports',
    name: { en: 'Non-text Content', es: 'Contenido no textual' },
    remarks: {
      en: 'Meaningful images have text alternatives. Decorative photos and icons are hidden from assistive technology.',
      es: 'Las imágenes con significado tienen texto alternativo. Las fotos decorativas y los íconos se ocultan a la tecnología de asistencia.',
    },
  },
  {
    id: '1.2.1', level: 'A', status: 'supports',
    name: { en: 'Audio-only and Video-only (Prerecorded)', es: 'Solo audio y solo video (grabado)' },
    remarks: {
      en: 'The site has no audio. The only video is a silent, decorative film of a waving flag at the top of the homepage. It carries no information and is hidden from screen readers.',
      es: 'El sitio no tiene audio. El único video es una película muda y decorativa de una bandera ondeando al inicio de la página principal. No contiene información y está oculta para los lectores de pantalla.',
    },
  },
  {
    id: '1.2.2', level: 'A', status: 'na',
    name: { en: 'Captions (Prerecorded)', es: 'Subtítulos (grabado)' },
    remarks: { en: 'No prerecorded audio content.', es: 'No hay contenido de audio grabado.' },
  },
  {
    id: '1.2.3', level: 'A', status: 'na',
    name: { en: 'Audio Description or Media Alternative (Prerecorded)', es: 'Audiodescripción o medio alternativo (grabado)' },
    remarks: { en: 'No prerecorded video with information in it.', es: 'No hay video grabado que contenga información.' },
  },
  {
    id: '1.3.1', level: 'A', status: 'partial',
    name: { en: 'Info and Relationships', es: 'Información y relaciones' },
    remarks: {
      en: 'Web pages use real headings, lists, tables, landmarks, and labelled form groups. The downloadable PDFs are not tagged, so their structure is not available to screen readers. Every form has an accessible web version, and any document is available in another format on request.',
      es: 'Las páginas web usan encabezados, listas, tablas, regiones y grupos de formulario con etiquetas reales. Los PDF descargables no están etiquetados, así que su estructura no está disponible para los lectores de pantalla. Cada formulario tiene una versión web accesible, y cualquier documento está disponible en otro formato si lo pide.',
    },
  },
  {
    id: '1.3.2', level: 'A', status: 'supports',
    name: { en: 'Meaningful Sequence', es: 'Secuencia significativa' },
    remarks: { en: 'Reading order in the code matches the visual order.', es: 'El orden de lectura en el código coincide con el orden visual.' },
  },
  {
    id: '1.3.3', level: 'A', status: 'supports',
    name: { en: 'Sensory Characteristics', es: 'Características sensoriales' },
    remarks: { en: 'Instructions never rely on shape, color, size, or position alone.', es: 'Las instrucciones nunca dependen solo de la forma, el color, el tamaño o la posición.' },
  },
  {
    id: '1.4.1', level: 'A', status: 'supports',
    name: { en: 'Use of Color', es: 'Uso del color' },
    remarks: {
      en: 'Links in text are underlined. Errors use text and an icon. Selected filters and the current page use a shape or underline as well as color.',
      es: 'Los enlaces dentro del texto están subrayados. Los errores usan texto y un ícono. Los filtros seleccionados y la página actual usan una forma o subrayado además del color.',
    },
  },
  {
    id: '1.4.2', level: 'A', status: 'na',
    name: { en: 'Audio Control', es: 'Control del audio' },
    remarks: { en: 'Nothing plays sound automatically.', es: 'Nada reproduce sonido automáticamente.' },
  },
  {
    id: '2.1.1', level: 'A', status: 'supports',
    name: { en: 'Keyboard', es: 'Teclado' },
    remarks: {
      en: 'Every link, menu, dialog, filter, chat control, and form field works with the keyboard alone.',
      es: 'Cada enlace, menú, cuadro de diálogo, filtro, control del chat y campo de formulario funciona solo con el teclado.',
    },
  },
  {
    id: '2.1.2', level: 'A', status: 'supports',
    name: { en: 'No Keyboard Trap', es: 'Sin trampas para el foco del teclado' },
    remarks: {
      en: 'Menus and the Crisis Line dialog close with Escape and return focus to the control that opened them.',
      es: 'Los menús y el cuadro de diálogo de la Línea de Crisis se cierran con Escape y devuelven el foco al control que los abrió.',
    },
  },
  {
    id: '2.1.4', level: 'A', status: 'na',
    name: { en: 'Character Key Shortcuts', es: 'Atajos del teclado con caracteres' },
    remarks: { en: 'The site defines no single-key shortcuts.', es: 'El sitio no define atajos de una sola tecla.' },
  },
  {
    id: '2.2.1', level: 'A', status: 'na',
    name: { en: 'Timing Adjustable', es: 'Tiempo ajustable' },
    remarks: { en: 'No time limits anywhere on the site.', es: 'No hay límites de tiempo en ninguna parte del sitio.' },
  },
  {
    id: '2.2.2', level: 'A', status: 'supports',
    name: { en: 'Pause, Stop, Hide', es: 'Poner en pausa, detener, ocultar' },
    remarks: {
      en: 'Three pictures move on their own: the flag film at the top of the homepage, the ridge at night further down it, and the flag near the end of most pages. Each has a "Pause motion" button beside it that stops all of them on every page. None moves when the device is set to reduce motion.',
      es: 'Tres imágenes se mueven por sí solas: la película de la bandera al inicio de la página principal, la montaña de noche más abajo y la bandera cerca del final de la mayoría de las páginas. Cada una tiene al lado un botón "Pausar movimiento" que detiene todas en todas las páginas. Ninguna se mueve si el dispositivo está configurado para reducir el movimiento.',
    },
  },
  {
    id: '2.3.1', level: 'A', status: 'supports',
    name: { en: 'Three Flashes or Below Threshold', es: 'Umbral de tres destellos o menos' },
    remarks: { en: 'Nothing flashes.', es: 'Nada destella.' },
  },
  {
    id: '2.4.1', level: 'A', status: 'supports',
    name: { en: 'Bypass Blocks', es: 'Evitar bloques' },
    remarks: { en: 'A skip link is the first item on every page, and every page uses landmarks.', es: 'Un enlace para saltar al contenido es lo primero en cada página, y cada página usa regiones.' },
  },
  {
    id: '2.4.2', level: 'A', status: 'supports',
    name: { en: 'Page Titled', es: 'Titulado de páginas' },
    remarks: { en: 'Every page has a unique, descriptive title in its own language.', es: 'Cada página tiene un título único y descriptivo en su propio idioma.' },
  },
  {
    id: '2.4.3', level: 'A', status: 'supports',
    name: { en: 'Focus Order', es: 'Orden del foco' },
    remarks: { en: 'Focus moves in reading order. Dialogs, error summaries, and thank-you messages take focus when they appear.', es: 'El foco se mueve en orden de lectura. Los cuadros de diálogo, los resúmenes de errores y los mensajes de agradecimiento reciben el foco al aparecer.' },
  },
  {
    id: '2.4.4', level: 'A', status: 'supports',
    name: { en: 'Link Purpose (In Context)', es: 'Propósito de los enlaces (en contexto)' },
    remarks: { en: 'Link text says where it goes. Download links state the file type and size.', es: 'El texto de cada enlace dice a dónde lleva. Los enlaces de descarga indican el tipo y el tamaño del archivo.' },
  },
  {
    id: '2.5.1', level: 'A', status: 'supports',
    name: { en: 'Pointer Gestures', es: 'Gestos del puntero' },
    remarks: { en: 'Nothing needs a multi-finger or path gesture.', es: 'Nada requiere gestos con varios dedos o trazos.' },
  },
  {
    id: '2.5.2', level: 'A', status: 'supports',
    name: { en: 'Pointer Cancellation', es: 'Cancelación del puntero' },
    remarks: { en: 'Controls act on release, using standard buttons and links.', es: 'Los controles actúan al soltar, con botones y enlaces estándar.' },
  },
  {
    id: '2.5.3', level: 'A', status: 'supports',
    name: { en: 'Label in Name', es: 'Etiqueta en el nombre' },
    remarks: { en: 'Where a control has a hidden label, it starts with or contains the visible text.', es: 'Cuando un control tiene una etiqueta oculta, esta empieza con el texto visible o lo contiene.' },
  },
  {
    id: '2.5.4', level: 'A', status: 'na',
    name: { en: 'Motion Actuation', es: 'Activación mediante movimiento' },
    remarks: { en: 'Nothing responds to shaking or tilting the device.', es: 'Nada responde a sacudir o inclinar el dispositivo.' },
  },
  {
    id: '3.1.1', level: 'A', status: 'supports',
    name: { en: 'Language of Page', es: 'Idioma de la página' },
    remarks: { en: 'English pages declare lang="en" and Spanish pages declare lang="es" in the delivered HTML.', es: 'Las páginas en inglés declaran lang="en" y las páginas en español declaran lang="es" en el HTML que se entrega.' },
  },
  {
    id: '3.2.1', level: 'A', status: 'supports',
    name: { en: 'On Focus', es: 'Al recibir el foco' },
    remarks: { en: 'Focusing a control never changes the page or opens anything.', es: 'Enfocar un control nunca cambia la página ni abre nada.' },
  },
  {
    id: '3.2.2', level: 'A', status: 'supports',
    name: { en: 'On Input', es: 'Al recibir entradas' },
    remarks: { en: 'Choosing an option never submits a form or moves you to another page.', es: 'Elegir una opción nunca envía un formulario ni le lleva a otra página.' },
  },
  {
    id: '3.2.6', level: 'A', status: 'supports',
    name: { en: 'Consistent Help', es: 'Ayuda consistente' },
    remarks: {
      en: 'The Crisis Line button, phone number, and "Need help?" block appear in the same place on every page.',
      es: 'El botón de la Línea de Crisis, el número de teléfono y el bloque "¿Necesita ayuda?" aparecen en el mismo lugar en cada página.',
    },
  },
  {
    id: '3.3.1', level: 'A', status: 'supports',
    name: { en: 'Error Identification', es: 'Identificación de errores' },
    remarks: {
      en: 'Errors are described in text next to the field and in a summary at the top of the form that links to each field.',
      es: 'Los errores se describen con texto junto al campo y en un resumen al inicio del formulario con enlaces a cada campo.',
    },
  },
  {
    id: '3.3.2', level: 'A', status: 'supports',
    name: { en: 'Labels or Instructions', es: 'Etiquetas o instrucciones' },
    remarks: { en: 'Every field has a visible label. Required fields say "required" in the label.', es: 'Cada campo tiene una etiqueta visible. Los campos obligatorios dicen "obligatorio" en la etiqueta.' },
  },
  {
    id: '3.3.7', level: 'A', status: 'na',
    name: { en: 'Redundant Entry', es: 'Entrada redundante' },
    remarks: { en: 'No form asks for the same information twice in one process.', es: 'Ningún formulario pide la misma información dos veces en un mismo proceso.' },
  },
  {
    id: '4.1.2', level: 'A', status: 'supports',
    name: { en: 'Name, Role, Value', es: 'Nombre, función, valor' },
    remarks: {
      en: 'Custom controls use native elements with states exposed (aria-expanded on menus and FAQ questions, aria-pressed on filters, aria-current on the current page).',
      es: 'Los controles personalizados usan elementos nativos con sus estados expuestos (aria-expanded en menús y preguntas frecuentes, aria-pressed en filtros, aria-current en la página actual).',
    },
  },

  // ── Level AA ─────────────────────────────────────────────
  {
    id: '1.2.4', level: 'AA', status: 'na',
    name: { en: 'Captions (Live)', es: 'Subtítulos (en directo)' },
    remarks: { en: 'No live audio or video.', es: 'No hay audio ni video en directo.' },
  },
  {
    id: '1.2.5', level: 'AA', status: 'na',
    name: { en: 'Audio Description (Prerecorded)', es: 'Audiodescripción (grabado)' },
    remarks: { en: 'No prerecorded video with information in it.', es: 'No hay video grabado que contenga información.' },
  },
  {
    id: '1.3.4', level: 'AA', status: 'supports',
    name: { en: 'Orientation', es: 'Orientación' },
    remarks: { en: 'Works in portrait and landscape.', es: 'Funciona en vertical y en horizontal.' },
  },
  {
    id: '1.3.5', level: 'AA', status: 'supports',
    name: { en: 'Identify Input Purpose', es: 'Identificar el propósito de la entrada' },
    remarks: { en: 'Fields for name, email, phone, and address carry autocomplete values.', es: 'Los campos de nombre, correo, teléfono y dirección tienen valores de autocompletar.' },
  },
  {
    id: '1.4.3', level: 'AA', status: 'supports',
    name: { en: 'Contrast (Minimum)', es: 'Contraste (mínimo)' },
    remarks: {
      en: 'Text meets 4.5:1 (3:1 for large text) in both the light and dark themes, checked automatically on every page. Text over photos sits on a solid-color scrim.',
      es: 'El texto cumple 4.5:1 (3:1 para texto grande) en los temas claro y oscuro, revisado automáticamente en cada página. El texto sobre fotos va sobre una capa de color sólido.',
    },
  },
  {
    id: '1.4.4', level: 'AA', status: 'supports',
    name: { en: 'Resize Text', es: 'Cambio de tamaño del texto' },
    remarks: { en: 'Text can be zoomed to 200 percent without loss of content.', es: 'El texto se puede ampliar al 200 por ciento sin perder contenido.' },
  },
  {
    id: '1.4.5', level: 'AA', status: 'supports',
    name: { en: 'Images of Text', es: 'Imágenes de texto' },
    remarks: { en: 'All text is real text. The logo is the only exception, which WCAG allows.', es: 'Todo el texto es texto real. El logotipo es la única excepción, que WCAG permite.' },
  },
  {
    id: '1.4.10', level: 'AA', status: 'supports',
    name: { en: 'Reflow', es: 'Reajuste del contenido' },
    remarks: {
      en: 'Every page fits a 320 pixel wide screen with no sideways scrolling, checked automatically. Wide tables scroll inside their own labelled region.',
      es: 'Cada página cabe en una pantalla de 320 píxeles de ancho sin desplazamiento lateral, revisado automáticamente. Las tablas anchas se desplazan dentro de su propia región con etiqueta.',
    },
  },
  {
    id: '1.4.11', level: 'AA', status: 'supports',
    name: { en: 'Non-text Contrast', es: 'Contraste no textual' },
    remarks: { en: 'Field borders, focus rings, and icons that carry meaning meet 3:1.', es: 'Los bordes de los campos, los anillos de foco y los íconos con significado cumplen 3:1.' },
  },
  {
    id: '1.4.12', level: 'AA', status: 'supports',
    name: { en: 'Text Spacing', es: 'Espaciado del texto' },
    remarks: { en: 'No text is clipped when line, letter, word, and paragraph spacing are increased.', es: 'Ningún texto se corta al aumentar el espacio entre líneas, letras, palabras y párrafos.' },
  },
  {
    id: '1.4.13', level: 'AA', status: 'supports',
    name: { en: 'Content on Hover or Focus', es: 'Contenido con hover o foco' },
    remarks: { en: 'Menus open on click, not hover, and stay open until closed.', es: 'Los menús se abren con un clic, no al pasar el cursor, y siguen abiertos hasta que se cierran.' },
  },
  {
    id: '2.4.5', level: 'AA', status: 'supports',
    name: { en: 'Multiple Ways', es: 'Múltiples vías' },
    remarks: { en: 'Main menu, site search, footer links, and breadcrumbs.', es: 'Menú principal, búsqueda en el sitio, enlaces del pie de página y ruta de navegación.' },
  },
  {
    id: '2.4.6', level: 'AA', status: 'supports',
    name: { en: 'Headings and Labels', es: 'Encabezados y etiquetas' },
    remarks: { en: 'One h1 per page and headings in order, checked automatically.', es: 'Un h1 por página y encabezados en orden, revisado automáticamente.' },
  },
  {
    id: '2.4.7', level: 'AA', status: 'supports',
    name: { en: 'Focus Visible', es: 'Foco visible' },
    remarks: { en: 'A 3 pixel focus ring on every interactive element, in both themes and in High Contrast mode.', es: 'Un anillo de foco de 3 píxeles en cada elemento interactivo, en ambos temas y en modo de alto contraste.' },
  },
  {
    id: '2.4.11', level: 'AA', status: 'supports',
    name: { en: 'Focus Not Obscured (Minimum)', es: 'Foco no oculto (mínimo)' },
    remarks: { en: 'Scroll padding keeps a focused item clear of the sticky header.', es: 'Un margen de desplazamiento mantiene el elemento enfocado fuera del encabezado fijo.' },
  },
  {
    id: '2.5.7', level: 'AA', status: 'na',
    name: { en: 'Dragging Movements', es: 'Movimientos de arrastre' },
    remarks: { en: 'Nothing needs dragging.', es: 'Nada requiere arrastrar.' },
  },
  {
    id: '2.5.8', level: 'AA', status: 'supports',
    name: { en: 'Target Size (Minimum)', es: 'Tamaño del objetivo (mínimo)' },
    remarks: { en: 'Controls are at least 24 by 24 pixels. Most are 42 pixels or more.', es: 'Los controles miden al menos 24 por 24 píxeles. La mayoría mide 42 píxeles o más.' },
  },
  {
    id: '3.1.2', level: 'AA', status: 'supports',
    name: { en: 'Language of Parts', es: 'Idioma de las partes' },
    remarks: { en: 'The language switch and the language-help lines are marked with their own language.', es: 'El selector de idioma y los mensajes de ayuda con el idioma están marcados con su propio idioma.' },
  },
  {
    id: '3.2.3', level: 'AA', status: 'supports',
    name: { en: 'Consistent Navigation', es: 'Navegación consistente' },
    remarks: { en: 'The header, menus, and footer are the same on every page.', es: 'El encabezado, los menús y el pie de página son iguales en cada página.' },
  },
  {
    id: '3.2.4', level: 'AA', status: 'supports',
    name: { en: 'Consistent Identification', es: 'Identificación consistente' },
    remarks: { en: 'The same controls have the same names everywhere.', es: 'Los mismos controles tienen los mismos nombres en todas partes.' },
  },
  {
    id: '3.3.3', level: 'AA', status: 'supports',
    name: { en: 'Error Suggestion', es: 'Sugerencias ante errores' },
    remarks: { en: 'Error messages say how to fix the problem.', es: 'Los mensajes de error dicen cómo corregir el problema.' },
  },
  {
    id: '3.3.4', level: 'AA', status: 'na',
    name: { en: 'Error Prevention (Legal, Financial, Data)', es: 'Prevención de errores (legales, financieros, datos)' },
    remarks: { en: 'No form on this demo site creates a legal or financial commitment or changes stored data.', es: 'Ningún formulario de este sitio de demostración crea un compromiso legal o financiero ni cambia datos guardados.' },
  },
  {
    id: '3.3.8', level: 'AA', status: 'na',
    name: { en: 'Accessible Authentication (Minimum)', es: 'Autenticación accesible (mínima)' },
    remarks: { en: 'There is no sign-in.', es: 'No hay inicio de sesión.' },
  },
  {
    id: '4.1.3', level: 'AA', status: 'supports',
    name: { en: 'Status Messages', es: 'Mensajes de estado' },
    remarks: {
      en: 'Search result counts, form confirmations, and feedback messages are announced without moving focus where focus does not need to move.',
      es: 'El número de resultados de búsqueda, las confirmaciones de formularios y los mensajes de comentarios se anuncian sin mover el foco cuando no hace falta moverlo.',
    },
  },
];
