"use strict";
/* ==========================================================================
   NUTRICEL · script.js (compartido por todas las páginas)
   ==========================================================================

   1. CONFIGURACIÓN ÚNICA
   --------------------------------------------------------------------------
   Todos los datos del consultorio se escriben SOLO en esta sección.
   Las páginas los leen desde acá, así que no hace falta tocar el HTML
   para actualizarlos. Todo lo marcado con "EJEMPLO" es un dato de muestra
   que tenés que reemplazar por el real antes de publicar.
   ========================================================================== */

// Número de WhatsApp con código de país, SIN "+", espacios ni guiones.
// Argentina (celular): 54 + 9 + código de área sin 0 + número sin 15.
// Ej.: 3764 50-6894  →  "5493764506894"
const WHATSAPP_NUMBER = "5493764506894";
// Cómo se muestra el número en la web.
const WHATSAPP_DISPLAY = "3764 50-6894";

const CLINIC = {
  nombre: "Nutricel",
  profesional: "Dra. Ana Gabriela Gonzalez",
  especialidad: "Medicina Orthomolecular",
  matricula: "MO3515",
  direccion: "Vicente Casares 1175",
  zona: "Posadas, Misiones",

  // Días y horarios de atención. Días: 0 = domingo, 1 = lunes … 6 = sábado.
  // Cada bloque es una franja: el calendario de turnos solo habilita esos días
  // y las franjas "Mañana" / "Tarde" salen de estos horarios.
  horarios: [
    { dias: [1, 2, 3, 4, 5], desde: "08:00", hasta: "12:00" },
    { dias: [1, 2, 3, 4, 5], desde: "14:00", hasta: "19:00" }
  ],

  // Modalidades de atención: "presencial" (en el consultorio) y/o "domicilio".
  modalidad: ["presencial", "domicilio"],

  // Texto libre ("Consultar") o una lista, por ejemplo:
  // obrasSociales: ["Obra social A", "Prepaga B", "Particular"],
  obrasSociales: "Consultar",

  precio: "Consultar",
  instagram: "nutricel__", // Usuario sin "@". Vacío "" = no se muestra.
  email: ""                // Opcional. Vacío "" = no se muestra.
};

// Mostrar la matrícula (inicio, pie, privacidad y datos para Google).
const SHOW_MATRICULA = true;

// Fechas sin atención (feriados, vacaciones), formato "AAAA-MM-DD".
const DIAS_NO_DISPONIBLES = ["2026-12-25", "2027-01-01"]; // EJEMPLO

// Cuántos días hacia adelante muestra el calendario de turnos.
const DIAS_PARA_RESERVAR = 21;

// Agenda online (opcional): link de Google Calendar (página de reservas),
// Calendly o Cal.com. Si queda vacío "", no se muestra nada en turnos.html.
const BOOKING_URL = "";

// Mapa incrustado (opcional) para contacto.html. En Google Maps:
// Compartir → Insertar un mapa → copiá SOLO la URL del atributo src="...".
// Si queda vacío "", no se muestra el mapa (el link a Google Maps sigue).
const MAP_EMBED_URL = "";

// Servicios. "icono" puede ser: iv (suero), clipboard, home, heart, calendar,
// refresh, leaf. "modalidad": ["presencial"], ["domicilio"] o ambas.
// "duracion" y "precio" son opcionales: si no están, no se muestran.
const SERVICES = [
  {
    id: "consulta-medica",
    nombre: "Consulta médica",
    descripcion: "Una consulta con la Dra. Gonzalez para conocer tu historia, tus necesidades y definir un plan para vos.",
    modalidad: ["presencial"],
    icono: "clipboard"
  },
  {
    id: "sueroterapia",
    nombre: "Sueroterapia",
    descripcion: "Aplicación de sueros por vía endovenosa, según la evaluación y la indicación de la doctora.",
    modalidad: ["presencial"],
    icono: "iv"
  },
  {
    id: "consulta-domiciliaria",
    nombre: "Consulta domiciliaria",
    descripcion: "La doctora te atiende en tu casa. Coordinamos zona, día y horario por WhatsApp.",
    modalidad: ["domicilio"],
    icono: "home"
  }
];

// Quién te atiende (sección de inicio).
const ABOUT = {
  presentacion:
    "La Dra. Ana Gabriela Gonzalez está al frente de Nutricel y atiende personalmente a cada paciente. " +
    "Su enfoque es la Medicina Orthomolecular, con tiempo para escucharte y un plan adaptado a vos.",
  formacion: [ // EJEMPLO: completá con la formación real
    "Título de grado · Universidad Ejemplo",
    "Especialización · Institución Ejemplo"
  ]
};

// La sección "Formación" queda oculta hasta cargar los datos reales en
// ABOUT.formacion. Después cambiá esto a true.
const SHOW_FORMACION = false;

// Fotos (opcional). Subí las imágenes a la carpeta img/ y escribí la ruta,
// por ejemplo "img/consultorio.jpg". Vacío "" = en la portada se muestra el
// ícono de Nutricel y en "Quién te atiende" un diseño neutro.
const IMAGES = {
  portada: "img/portada-sueroterapia.jpg", // foto de la portada
  profesional: "img/dra-ana-gabriela-gonzalez.jpg" // foto de la Dra. (sección "Quién te atiende")
};

// Preguntas frecuentes. Podés usar {obrasSociales}, {horarios}, {modalidad},
// {precio}, {direccionCompleta} o {nombre} y se completan solos.
const FAQ = [
  {
    q: "¿Qué es la Medicina Orthomolecular?",
    a: "Es un enfoque que trabaja con nutrientes, como vitaminas y minerales, según las necesidades de " +
       "cada persona. Se considera un complemento y no reemplaza los tratamientos indicados por tu médico."
  },
  {
    q: "¿Cómo es la primera consulta?",
    a: "Charlamos sobre tu historia, tus hábitos y lo que te gustaría trabajar. A partir de eso, la " +
       "Dra. Gonzalez te propone un plan pensado para vos."
  },
  {
    q: "¿Qué tengo que llevar?",
    a: "Tu DNI y, si tenés, la credencial de tu obra social o prepaga. Si usás alguna medicación o tenés " +
       "estudios recientes, traelos a la consulta. No hace falta preparar nada especial."
  },
  {
    q: "¿Atienden por obra social o prepaga?",
    a: "Obras sociales y prepagas: {obrasSociales}. Escribinos por WhatsApp y te confirmamos si tu cobertura aplica."
  },
  {
    q: "¿Cómo cancelo o reprogramo un turno?", // EJEMPLO: confirmá la anticipación real
    a: "Avisanos por WhatsApp con al menos 24 horas de anticipación y te ofrecemos otro día y horario."
  },
  {
    q: "¿Atienden a domicilio?",
    a: "Sí. Elegí Consulta domiciliaria al pedir tu turno y coordinamos zona, día y horario por WhatsApp."
  },
  {
    q: "¿Tengo que hacerme estudios antes?",
    a: "No es obligatorio. Si tenés análisis recientes, traelos a la consulta; si hace falta alguno, lo " +
       "vemos juntos. Por favor, no envíes estudios ni datos de salud por este sitio."
  }
];

// Testimonios: desactivados por defecto. Antes de activarlos, revisá la
// normativa vigente sobre publicidad de servicios de salud y contá con el
// consentimiento escrito de cada paciente.
const SHOW_TESTIMONIALS = false;
const TESTIMONIALS = []; // Formato: { texto: "...", autor: "Nombre" }

// Fondo animado muy sutil detrás de la portada (true / false).
const SHOW_BG_ANIMATION = true;

// Franja de aviso visible en todas las páginas.
const EMERGENCY_NOTICE = "Este sitio no es para urgencias. Si es una emergencia, llamá al 107 o al 911.";

// Aclaración que aparece en el pie de todas las páginas.
const DISCLAIMER = "La información de este sitio es orientativa y no reemplaza la consulta médica.";

/* ==========================================================================
   FIN DE LA CONFIGURACIÓN. De acá para abajo no hace falta editar nada.
   ========================================================================== */


/* 2. UTILIDADES ----------------------------------------------------------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

const DAY_NAMES = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const DAY_SCHEMA = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTH_ABBR = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const MODALIDAD_LABEL = { presencial: "Presencial", domicilio: "A domicilio" };

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function listToText(items) {
  if (items.length <= 1) return items.join("");
  return items.slice(0, -1).join(", ") + " y " + items[items.length - 1];
}

function formatHour(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  return m ? `${h}:${String(m).padStart(2, "0")}` : String(h);
}

function daysToText(dias) {
  const mondayFirst = (d) => (d + 6) % 7;
  const sorted = [...dias].sort((a, b) => mondayFirst(a) - mondayFirst(b));
  const consecutive = sorted.every((d, i) => i === 0 || mondayFirst(d) === mondayFirst(sorted[i - 1]) + 1);
  if (sorted.length >= 3 && consecutive) {
    return `${capitalize(DAY_NAMES[sorted[0]])} a ${DAY_NAMES[sorted[sorted.length - 1]]}`;
  }
  return capitalize(listToText(sorted.map((d) => DAY_NAMES[d])));
}

/* "Lunes a viernes de 8 a 12 h y de 14 a 19 h": agrupa los bloques que
   comparten los mismos días para no repetirlos. */
function horariosText(bloques) {
  const grupos = [];
  bloques.forEach((b) => {
    const key = [...b.dias].sort().join(",");
    let g = grupos.find((x) => x.key === key);
    if (!g) grupos.push((g = { key, dias: b.dias, rangos: [] }));
    g.rangos.push(`de ${formatHour(b.desde)} a ${formatHour(b.hasta)} h`);
  });
  return grupos.map((g) => `${daysToText(g.dias)} ${listToText(g.rangos)}`).join(" · ");
}

/* Franjas para el formulario de turnos, a partir de los horarios. */
function franjasFromHorarios() {
  const vistas = new Map();
  CLINIC.horarios.forEach((b) => {
    const key = `${b.desde}-${b.hasta}`;
    if (vistas.has(key)) return;
    const manana = Number(b.desde.split(":")[0]) < 13;
    vistas.set(key, {
      value: `${manana ? "manana" : "tarde"}-${b.desde.replace(":", "")}`,
      label: manana ? "Mañana" : "Tarde",
      rango: `${formatHour(b.desde)} a ${formatHour(b.hasta)} h`,
      icono: manana ? "sun" : "sunset"
    });
  });
  return [...vistas.values()];
}

function modalidadesText(list) {
  return capitalize(listToText(list.map((m) => MODALIDAD_LABEL[m].toLowerCase())));
}

function serviceModalities(service) {
  return service.modalidad.filter((m) => CLINIC.modalidad.includes(m));
}

function toISO(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function fromISO(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function formatLongDate(d) {
  return d.toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" });
}

function waLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}` + (text ? `?text=${encodeURIComponent(text)}` : "");
}

/* Datos derivados de la configuración (se calculan una sola vez). */
const DATA = {
  nombre: CLINIC.nombre,
  profesional: CLINIC.profesional,
  matricula: CLINIC.matricula,
  especialidad: CLINIC.especialidad,
  direccion: CLINIC.direccion,
  zona: CLINIC.zona,
  direccionCompleta: [CLINIC.direccion, CLINIC.zona].filter(Boolean).join(", "),
  horarios: horariosText(CLINIC.horarios),
  modalidad: modalidadesText(CLINIC.modalidad),
  obrasSociales: Array.isArray(CLINIC.obrasSociales)
    ? listToText(CLINIC.obrasSociales)
    : CLINIC.obrasSociales,
  precio: CLINIC.precio,
  instagram: CLINIC.instagram ? "@" + CLINIC.instagram : "",
  email: CLINIC.email,
  whatsapp: WHATSAPP_DISPLAY || "+" + WHATSAPP_NUMBER,
  anio: String(new Date().getFullYear())
};

const LINKS = {
  whatsapp: waLink(`Hola, quería hacer una consulta a ${CLINIC.nombre}.`),
  instagram: CLINIC.instagram ? `https://www.instagram.com/${CLINIC.instagram}/` : "",
  email: CLINIC.email ? `mailto:${CLINIC.email}` : "",
  maps: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(DATA.direccionCompleta)}`,
  booking: BOOKING_URL
};

/* Reemplaza {clave} por el dato correspondiente. */
function fill(template) {
  return String(template).replace(/\{(\w+)\}/g, (match, key) => (key in DATA ? DATA[key] : match));
}


/* 3. ÍCONOS SVG PROPIOS -------------------------------------------------- */
const ICONS = {
  iv: '<circle cx="12" cy="3.6" r="1.1"/><path d="M8.5 5h7a1.5 1.5 0 0 1 1.5 1.5v6.5a3.5 3.5 0 0 1-3.5 3.5h-3A3.5 3.5 0 0 1 7 13V6.5A1.5 1.5 0 0 1 8.5 5z"/><path d="M7 11h10M12 16.5V19"/><path d="M12 20.2c.8 1 1.2 1.6 1.2 2a1.2 1.2 0 0 1-2.4 0c0-.4.4-1 1.2-2z"/>',
  leaf: '<path d="M5 19c0-8.3 5.7-14 14-14 0 8.3-5.7 14-14 14z"/><path d="M5 19l7.5-7.5"/>',
  clipboard: '<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 3h6v3.2H9z"/><path d="M9 11.5h6M9 15.5h4"/>',
  refresh: '<path d="M19.5 11A7.5 7.5 0 0 0 6.2 6.8L4.5 8.5"/><path d="M4.5 4.5v4h4"/><path d="M4.5 13a7.5 7.5 0 0 0 13.3 4.2l1.7-1.7"/><path d="M19.5 19.5v-4h-4"/>',
  activity: '<path d="M3 12h4l2.5-6 5 12 2.5-6h4"/>',
  apple: '<path d="M12 7.5c-1.6-1.2-5.5-1.5-6.6 2.2-1 3.4 1.2 8.6 3.8 9.6 1 .4 1.8-.2 2.8-.2s1.8.6 2.8.2c2.6-1 4.8-6.2 3.8-9.6-1.1-3.7-5-3.4-6.6-2.2z"/><path d="M12 7.5c0-2 1-3.5 3-4"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  "calendar-check": '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="m9 15 2 2 4-4"/>',
  whatsapp: '<path d="M4 20.5l1.3-4A8.3 8.3 0 1 1 8.2 19.4z"/><path d="M9 8.8c0 3.3 2.9 6.2 6.2 6.2l.9-1.6-1.9-1-1 .8a4 4 0 0 1-2.4-2.4l.8-1-1-1.9z"/>',
  chat: '<path d="M4 20.5l1.3-4A8.3 8.3 0 1 1 8.2 19.4z"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><path d="M17 7h.01"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
  pin: '<path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  shield: '<path d="M12 3 19 6v5.2c0 4.4-2.9 8.1-7 9.8-4.1-1.7-7-5.4-7-9.8V6z"/><path d="m9 12 2 2 4-4"/>',
  card: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h4"/>',
  devices: '<rect x="2.5" y="5" width="13" height="9.5" rx="1.8"/><path d="M6 18h5.5M9 14.5V18"/><rect x="17.5" y="8" width="4.5" height="11" rx="1.2"/>',
  home: '<path d="M4 11 12 4.5l8 6.5"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
  door: '<path d="M6 20.5V4.5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v16"/><path d="M3.5 20.5h17"/><path d="M14.5 12.5h.01"/>',
  alert: '<path d="M10.3 4.2 2.8 17.5A2 2 0 0 0 4.5 20.5h15a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4M12 17h.01"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  external: '<path d="M14 4h6v6M20 4l-8.5 8.5"/><path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c0-4.1 3.4-6.8 7.5-6.8s7.5 2.7 7.5 6.8"/>',
  graduation: '<path d="M2.5 9 12 4.5 21.5 9 12 13.5z"/><path d="M6.5 11v4.8c3.1 2.2 7.9 2.2 11 0V11"/><path d="M21.5 9v5"/>',
  lock: '<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
  sunset: '<path d="M7 16a5 5 0 0 1 10 0"/><path d="M3 20h18M12 4v4M4.9 8.9l1.4 1.4M17.7 10.3l1.4-1.4M2.5 16h2M19.5 16h2"/>',
  dots: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01"/>'
};

function icon(name, extraClass = "") {
  const body = ICONS[name] || ICONS.leaf;
  return `<svg class="icon ${extraClass}" viewBox="0 0 24 24" fill="none" stroke="currentColor" ` +
    `stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}


/* 4. PIEZAS COMUNES (aviso, menú, pie, datos) ---------------------------- */
function renderEmergency() {
  $$("[data-emergency]").forEach((el) => {
    el.innerHTML = `<div class="container emergency-inner">${icon("alert")}<p>${esc(EMERGENCY_NOTICE)}</p></div>`;
  });
}

function bindData() {
  $$("[data-clinic]").forEach((el) => { el.textContent = DATA[el.dataset.clinic] ?? ""; });
  $$("[data-href]").forEach((el) => {
    const href = LINKS[el.dataset.href];
    if (href) el.setAttribute("href", href);
    else el.hidden = true;
  });
  $$("[data-icon]").forEach((el) => { el.innerHTML = icon(el.dataset.icon); });
  $$("[data-brand]").forEach((el) => { el.innerHTML = brandMarkup(); });
  // Bloques que dependen de datos todavía no cargados (matrícula, formación).
  const show = {
    matricula: SHOW_MATRICULA && !!CLINIC.matricula,
    formacion: SHOW_FORMACION && ABOUT.formacion.length > 0,
    email: !!CLINIC.email
  };
  $$("[data-requires]").forEach((el) => { if (!show[el.dataset.requires]) el.remove(); });
}

/* Logo (ícono + logotipo) para el encabezado y el pie. */
const LOGO_ALT = `${CLINIC.nombre}, ${CLINIC.especialidad}`;
function brandMarkup() {
  return `<img class="brand-icon" src="img/logo-icono.svg" alt="" width="44" height="44">` +
    `<img class="brand-logo" src="img/logo-nutricel.svg" alt="${esc(LOGO_ALT)}" width="166" height="44">`;
}

function renderFooter() {
  const footer = $("[data-footer]");
  if (!footer) return;
  const contactLinks = [
    { href: LINKS.whatsapp, icon: "whatsapp", label: "WhatsApp", ext: true },
    { href: LINKS.instagram, icon: "instagram", label: DATA.instagram, ext: true },
    { href: LINKS.email, icon: "mail", label: CLINIC.email, ext: false }
  ].filter((l) => l.href);

  footer.innerHTML = `
    <div class="container footer-grid">
      <div class="footer-brand">
        <a class="brand" href="index.html">${brandMarkup()}</a>
        <p class="footer-pro"><strong>${esc(CLINIC.profesional)}</strong><br>
          ${esc(CLINIC.especialidad)}${SHOW_MATRICULA && CLINIC.matricula ? ` · Matrícula ${esc(CLINIC.matricula)}` : ""}</p>
        <p class="footer-muted">${esc(DATA.direccionCompleta)}<br>${esc(DATA.horarios)}</p>
      </div>
      <nav class="footer-nav" aria-label="Pie de página">
        <h2 class="footer-title">Navegación</h2>
        <ul>
          <li><a href="index.html">Inicio</a></li>
          <li><a href="servicios.html">Servicios</a></li>
          <li><a href="turnos.html">Sacar turno</a></li>
          <li><a href="contacto.html">Contacto</a></li>
          <li><a href="privacidad.html">Privacidad</a></li>
        </ul>
      </nav>
      <div class="footer-contact">
        <h2 class="footer-title">Contacto</h2>
        <ul>
          ${contactLinks.map((l) => `<li><a href="${esc(l.href)}"${l.ext ? ' target="_blank" rel="noopener"' : ""}>${icon(l.icon)}<span>${esc(l.label)}</span>${l.ext ? '<span class="sr-only"> (se abre en una pestaña nueva)</span>' : ""}</a></li>`).join("")}
        </ul>
      </div>
    </div>
    <div class="container footer-bottom">
      <p>${esc(DISCLAIMER)}</p>
      <p>© ${esc(DATA.anio)} ${esc(CLINIC.nombre)}. Sitio informativo para coordinar turnos.</p>
    </div>`;
}

function initNav() {
  const toggle = $(".nav-toggle");
  const nav = $("#site-nav");
  const page = location.pathname.split("/").pop() || "index.html";

  $$(".site-nav a, .footer-nav a").forEach((a) => {
    if (a.getAttribute("href") === page) a.setAttribute("aria-current", "page");
  });

  if (!toggle || !nav) return;
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 860px)").addEventListener("change", (e) => { if (e.matches) setOpen(false); });
}

function renderPhotos() {
  const alts = {
    portada: `${CLINIC.profesional} preparando un suero en ${CLINIC.nombre}`,
    profesional: `${CLINIC.profesional} en su consultorio`
  };
  $$("[data-photo]").forEach((el) => {
    const key = el.dataset.photo;
    const src = IMAGES[key];
    if (src) {
      // La portada es lo primero que se ve: se carga sin demora y con prioridad alta.
      const carga = key === "portada" ? 'fetchpriority="high"' : 'loading="lazy"';
      el.innerHTML = `<img src="${esc(src)}" alt="${esc(alts[key] || "")}" ${carga} decoding="async">`;
    } else {
      el.classList.add("is-placeholder");
      el.innerHTML = `<div class="photo-placeholder" aria-hidden="true">
          <span class="blob blob-1"></span><span class="blob blob-2"></span>
          ${key === "portada"
            ? '<img class="placeholder-logo" src="img/logo-icono.svg" alt="">'
            : icon("user")}
        </div>`;
    }
  });
}


/* 5. SECCIONES DE CONTENIDO ---------------------------------------------- */
function renderTrust() {
  $$("[data-trust]").forEach((el) => {
    const items = [
      SHOW_MATRICULA && CLINIC.matricula ? { icon: "shield", label: "Matrícula", value: DATA.matricula } : null,
      { icon: "devices", label: "Modalidad", value: DATA.modalidad },
      { icon: "card", label: "Obras sociales y prepagas", value: DATA.obrasSociales },
      { icon: "clock", label: "Horarios", value: DATA.horarios }
    ].filter(Boolean);
    el.style.setProperty("--trust-cols", items.length);
    el.innerHTML = items.map((it) => `
      <li class="trust-item">
        <span class="trust-icon">${icon(it.icon)}</span>
        <span class="trust-text"><span class="trust-label">${esc(it.label)}</span>
        <span class="trust-value">${esc(it.value)}</span></span>
      </li>`).join("");
  });
}

function renderServices() {
  $$("[data-services]").forEach((el) => {
    const limit = Number(el.dataset.limit) || SERVICES.length;
    const h = el.dataset.heading || "h3";
    el.innerHTML = SERVICES.slice(0, limit).map((s) => `
      <article class="card service-card reveal">
        <span class="card-icon">${icon(s.icono)}</span>
        <${h} class="card-title">${esc(s.nombre)}</${h}>
        <p>${esc(s.descripcion)}</p>
        <ul class="meta">
          ${s.duracion ? `<li>${icon("clock")}<span><span class="sr-only">Duración: </span>${esc(s.duracion)}</span></li>` : ""}
          <li>${icon("devices")}<span><span class="sr-only">Modalidad: </span>${esc(modalidadesText(serviceModalities(s)))}</span></li>
          ${s.precio ? `<li>${icon("card")}<span><span class="sr-only">Valor: </span>${esc(s.precio)}</span></li>` : ""}
        </ul>
        <a class="btn btn-primary btn-block" href="turnos.html?servicio=${encodeURIComponent(s.id)}">
          Sacar turno<span class="sr-only"> para ${esc(s.nombre)}</span>${icon("arrow")}
        </a>
      </article>`).join("");
  });
}

function renderFaq() {
  $$("[data-faq]").forEach((el, listIndex) => {
    const h = el.dataset.heading || "h3";
    el.innerHTML = FAQ.map((item, i) => {
      const id = `faq-${listIndex}-${i}`;
      return `
        <div class="faq-item">
          <${h} class="faq-q">
            <button type="button" id="${id}-btn" aria-expanded="false" aria-controls="${id}-panel">
              <span>${esc(fill(item.q))}</span>${icon("chevron", "faq-chevron")}
            </button>
          </${h}>
          <div class="faq-a" id="${id}-panel" role="region" aria-labelledby="${id}-btn" hidden>
            <p>${esc(fill(item.a))}</p>
          </div>
        </div>`;
    }).join("");
    el.addEventListener("click", (e) => {
      const btn = e.target.closest(".faq-q button");
      if (!btn) return;
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      document.getElementById(btn.getAttribute("aria-controls")).hidden = open;
    });
  });
}

function renderAbout() {
  const text = $("[data-about-text]");
  if (text) text.textContent = ABOUT.presentacion;
  const list = $("[data-about-formacion]"); // se quita si SHOW_FORMACION = false
  if (list) list.innerHTML = ABOUT.formacion.map((f) => `<li>${icon("graduation")}<span>${esc(f)}</span></li>`).join("");
}

function renderTestimonials() {
  const section = $("[data-testimonials-section]");
  if (!section) return;
  if (!SHOW_TESTIMONIALS || !TESTIMONIALS.length) { section.remove(); return; }
  $("[data-testimonials]", section).innerHTML = TESTIMONIALS.map((t) => `
    <figure class="card testimonial reveal">
      <blockquote><p>${esc(t.texto)}</p></blockquote>
      <figcaption>${esc(t.autor)}</figcaption>
    </figure>`).join("");
  section.hidden = false;
}

function renderContactCards() {
  const el = $("[data-contact-cards]");
  if (!el) return;
  const cards = [
    { href: LINKS.whatsapp, icon: "whatsapp", title: "WhatsApp", text: DATA.whatsapp, cta: "Escribinos", ext: true },
    { href: LINKS.instagram, icon: "instagram", title: "Instagram", text: DATA.instagram, cta: "Ver perfil", ext: true },
    { href: LINKS.email, icon: "mail", title: "Email", text: CLINIC.email, cta: "Enviar email", ext: false }
  ].filter((c) => c.href);
  el.innerHTML = cards.map((c) => `
    <a class="card contact-card reveal" href="${esc(c.href)}"${c.ext ? ' target="_blank" rel="noopener"' : ""}>
      <span class="card-icon">${icon(c.icon)}</span>
      <span class="contact-text">
        <span class="card-title">${esc(c.title)}</span>
        <span class="contact-value">${esc(c.text)}</span>
      </span>
      <span class="contact-cta">${esc(c.cta)}${icon(c.ext ? "external" : "arrow")}${c.ext ? '<span class="sr-only"> (se abre en una pestaña nueva)</span>' : ""}</span>
    </a>`).join("");
}

function renderMap() {
  const box = $("[data-map]");
  if (!box) return;
  if (!MAP_EMBED_URL) { box.remove(); return; }
  box.innerHTML = `<iframe src="${esc(MAP_EMBED_URL)}" title="Mapa con la ubicación de ${esc(CLINIC.nombre)}"
    loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
  box.hidden = false;
}

function renderBookingEmbed() {
  const section = $("[data-booking-embed]");
  if (!section) return;
  if (!BOOKING_URL) { section.remove(); return; }
  $("[data-booking-frame]", section).innerHTML =
    `<iframe src="${esc(BOOKING_URL)}" title="Agenda online de ${esc(CLINIC.nombre)}" loading="lazy"></iframe>`;
  section.hidden = false;
}


/* 6. TURNOS: formulario paso a paso --------------------------------------
   Los datos solo viven en memoria mientras la página está abierta: no se
   guardan en localStorage, cookies ni servidores. Se envían únicamente
   cuando la persona toca el botón de WhatsApp.                             */
function initBooking() {
  const form = $("#booking-form");
  if (!form) return;

  const steps = $$(".wizard-step", form);
  const total = steps.length;
  const prevBtn = $("[data-prev]", form);
  const nextBtn = $("[data-next]", form);
  const bar = $(".progress-bar", form);
  const stepNum = $("[data-step-current]", form);
  const stepName = $("[data-step-name]", form);
  const stepItems = $$(".wizard-steps li", form);
  const errorSummary = $("[data-error-summary]", form);
  const sendBtn = $("#wa-send", form);
  const FRANJAS = franjasFromHorarios();
  const barrioWrap = $("[data-barrio-wrap]", form);
  let current = 0;

  const radioValue = (name) => (form.querySelector(`input[name="${name}"]:checked`) || {}).value || "";
  const getService = () => SERVICES.find((s) => s.id === radioValue("servicio"));

  /* Paso 1: servicios */
  $("[data-service-options]", form).innerHTML = SERVICES.map((s) => `
    <label class="option">
      <input type="radio" name="servicio" value="${esc(s.id)}">
      <span class="option-body">
        <span class="option-icon">${icon(s.icono)}</span>
        <span class="option-text">
          <span class="option-title">${esc(s.nombre)}</span>
          <span class="option-sub">${s.duracion ? `${esc(s.duracion)} · ` : ""}${esc(modalidadesText(serviceModalities(s)))}</span>
        </span>
        <span class="option-check">${icon("check")}</span>
      </span>
    </label>`).join("");

  /* Paso 2: modalidad (según el servicio elegido) */
  const modBox = $("[data-modalidad-options]", form);
  const modNote = $("[data-modalidad-note]", form);
  function renderModalidades() {
    const service = getService();
    const mods = service ? serviceModalities(service) : CLINIC.modalidad;
    const previous = radioValue("modalidad");
    modBox.innerHTML = mods.map((m) => `
      <label class="option">
        <input type="radio" name="modalidad" value="${m}">
        <span class="option-body">
          <span class="option-icon">${icon(m === "domicilio" ? "home" : "pin")}</span>
          <span class="option-text">
            <span class="option-title">${m === "domicilio" ? MODALIDAD_LABEL[m] : "En el consultorio"}</span>
            <span class="option-sub">${m === "domicilio"
              ? "La doctora te atiende en tu casa. Coordinamos zona, día y horario por WhatsApp."
              : esc(DATA.direccionCompleta)}</span>
          </span>
          <span class="option-check">${icon("check")}</span>
        </span>
      </label>`).join("");
    const toCheck = mods.length === 1 ? mods[0] : (mods.includes(previous) ? previous : "");
    if (toCheck) form.querySelector(`input[name="modalidad"][value="${toCheck}"]`).checked = true;
    modNote.hidden = mods.length !== 1;
    if (mods.length === 1) {
      modNote.textContent = mods[0] === "domicilio"
        ? "Este servicio es a domicilio."
        : "Este servicio se realiza en el consultorio.";
    }
    syncBarrio();
  }

  /* "Barrio o zona": solo se pide (y es obligatorio) si la atención es a domicilio. */
  function syncBarrio() {
    const domicilio = radioValue("modalidad") === "domicilio";
    barrioWrap.hidden = !domicilio;
    if (!domicilio) { field("barrio").value = ""; clearError("barrio"); }
  }

  /* Paso 3: franjas horarias (salen de CLINIC.horarios) */
  $("[data-franja-options]", form).innerHTML = FRANJAS.map((f) => `
    <label class="option">
      <input type="radio" name="franja" value="${f.value}">
      <span class="option-body">
        <span class="option-icon">${icon(f.icono)}</span>
        <span class="option-text"><span class="option-title">${f.label}</span>
        <span class="option-sub">${esc(f.rango)}</span></span>
        <span class="option-check">${icon("check")}</span>
      </span>
    </label>`).join("");

  /* Paso 3: calendario que respeta los días de atención */
  const calBox = $("[data-calendar]", form);
  const dateOut = $("[data-date-chosen]", form);
  (function buildCalendar() {
    const openDays = new Set(CLINIC.horarios.flatMap((h) => h.dias));
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    start.setDate(start.getDate() + 1); // desde mañana
    const end = new Date(start);
    end.setDate(end.getDate() + DIAS_PARA_RESERVAR - 1);
    const gridStart = new Date(start);
    gridStart.setDate(gridStart.getDate() - ((gridStart.getDay() + 6) % 7)); // lunes de esa semana

    let cells = "";
    for (const d = new Date(gridStart); d <= end; d.setDate(d.getDate() + 1)) {
      if (d < start) { cells += '<span class="cal-cell cal-empty" aria-hidden="true"></span>'; continue; }
      const iso = toISO(d);
      const ok = openDays.has(d.getDay()) && !DIAS_NO_DISPONIBLES.includes(iso);
      const showMonth = d.getDate() === 1 || d.getTime() === start.getTime();
      cells += `
        <label class="cal-cell${ok ? "" : " is-disabled"}">
          <input type="radio" name="fecha" value="${iso}"${ok ? "" : " disabled"}
            aria-label="${esc(formatLongDate(d))}${ok ? "" : " (sin atención)"}">
          <span class="cal-day" aria-hidden="true">${d.getDate()}</span>
          ${showMonth ? `<span class="cal-month" aria-hidden="true">${MONTH_ABBR[d.getMonth()]}</span>` : ""}
        </label>`;
    }
    calBox.innerHTML =
      `<div class="cal-head" aria-hidden="true">${["Lu", "Ma", "Mi", "Ju", "Vi", "Sá", "Do"].map((d) => `<span>${d}</span>`).join("")}</div>` +
      `<div class="cal-grid">${cells}</div>`;
  })();

  form.addEventListener("change", (e) => {
    const name = e.target.name;
    if (name === "servicio") renderModalidades();
    if (name === "modalidad") syncBarrio();
    if (name === "fecha") dateOut.textContent = `Elegiste: ${formatLongDate(fromISO(e.target.value))}.`;
    clearError(name);
  });
  form.addEventListener("input", (e) => { if (e.target.name) clearError(e.target.name); });

  /* Validación */
  function field(name) { return form.elements[name]; }
  const value = (name) => (field(name).value || "").trim();

  const validators = [
    () => (radioValue("servicio") ? [] : [["servicio", "Elegí un servicio para continuar."]]),
    () => (radioValue("modalidad") ? [] : [["modalidad", "Elegí si preferís atenderte en el consultorio o a domicilio."]]),
    () => {
      const errs = [];
      if (!radioValue("fecha")) errs.push(["fecha", "Elegí un día del calendario."]);
      if (!radioValue("franja")) errs.push(["franja", "Elegí una franja horaria."]);
      return errs;
    },
    () => {
      const errs = [];
      if (radioValue("modalidad") === "domicilio" && value("barrio").length < 3) {
        errs.push(["barrio", "Escribí tu barrio o zona para coordinar la visita."]);
      }
      const nombre = value("nombre");
      if (nombre.split(/\s+/).filter((w) => w.length > 1).length < 2) {
        errs.push(["nombre", "Escribí tu nombre y apellido."]);
      }
      const tel = value("telefono").replace(/\D/g, "");
      if (tel.length < 8 || tel.length > 15) {
        errs.push(["telefono", "Escribí un teléfono válido, con código de área (solo números)."]);
      }
      const email = value("email");
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        errs.push(["email", "Revisá el email (por ejemplo, nombre@correo.com) o dejalo vacío."]);
      }
      if (!radioValue("primera")) errs.push(["primera", "Contanos si es tu primera consulta."]);
      return errs;
    },
    () => (field("consentimiento").checked ? [] : [["consentimiento", "Para enviar el pedido necesitamos tu consentimiento."]])
  ];

  function clearError(name) {
    const msg = $(`#err-${name}`, form);
    if (msg) { msg.hidden = true; msg.textContent = ""; }
    $$(`[name="${name}"]`, form).forEach((i) => i.removeAttribute("aria-invalid"));
  }

  function showErrors(errs) {
    const step = steps[current];
    $$(".field-error", step).forEach((m) => { m.hidden = true; m.textContent = ""; });
    $$("[aria-invalid]", step).forEach((i) => i.removeAttribute("aria-invalid"));
    errorSummary.textContent = errs.length
      ? (errs.length === 1 ? "Hay 1 dato para revisar." : `Hay ${errs.length} datos para revisar.`)
      : "";
    errs.forEach(([name, text]) => {
      const msg = $(`#err-${name}`, form);
      if (msg) { msg.textContent = text; msg.hidden = false; }
      $$(`[name="${name}"]`, form).forEach((i) => i.setAttribute("aria-invalid", "true"));
    });
    if (errs.length) {
      const [name] = errs[0];
      const target = form.querySelector(`[name="${name}"]:checked:not(:disabled)`) || form.querySelector(`[name="${name}"]:not(:disabled)`);
      if (target) target.focus();
    }
    return errs.length === 0;
  }

  /* Navegación entre pasos */
  function goTo(index, { focus = true } = {}) {
    current = Math.max(0, Math.min(total - 1, index));
    steps.forEach((s, i) => { s.hidden = i !== current; });
    const pct = ((current + 1) / total) * 100;
    bar.style.width = `${pct}%`;
    stepNum.textContent = String(current + 1);
    stepName.textContent = steps[current].dataset.name;
    stepItems.forEach((li, i) => {
      li.classList.toggle("is-done", i < current);
      li.classList.toggle("is-current", i === current);
    });
    prevBtn.hidden = current === 0;
    nextBtn.hidden = current === total - 1;
    errorSummary.textContent = "";
    if (current === total - 1) buildSummary();
    if (focus) {
      const heading = $("h2", steps[current]);
      heading.focus({ preventScroll: true });
      form.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth", block: "start" });
    }
  }

  nextBtn.addEventListener("click", () => {
    if (showErrors(validators[current]())) goTo(current + 1);
  });
  prevBtn.addEventListener("click", () => goTo(current - 1));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (current < total - 1) nextBtn.click();
  });

  /* Resumen y mensaje de WhatsApp */
  function collect() {
    const franja = FRANJAS.find((f) => f.value === radioValue("franja"));
    const modalidad = radioValue("modalidad");
    return [
      ["Servicio", (getService() || {}).nombre],
      ["Modalidad", modalidad === "presencial" ? "En el consultorio" : MODALIDAD_LABEL[modalidad]],
      ["Barrio o zona", modalidad === "domicilio" ? value("barrio") : ""],
      ["Fecha preferida", radioValue("fecha") ? capitalize(formatLongDate(fromISO(radioValue("fecha")))) : ""],
      ["Franja preferida", franja ? `${franja.label} (${franja.rango})` : ""],
      ["Nombre", value("nombre")],
      ["Teléfono", value("telefono")],
      ["Email", value("email")],
      ["Primera consulta", radioValue("primera") === "si" ? "Sí" : "No"]
    ].filter(([, v]) => v);
  }

  function buildSummary() {
    const rows = collect();
    $("[data-summary]", form).innerHTML = rows
      .map(([k, v]) => `<div class="summary-row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
    const message =
      `Hola, quiero solicitar un turno en ${CLINIC.nombre}.\n\n` +
      rows.map(([k, v]) => `• ${k}: ${v}`).join("\n") +
      "\n\nEntiendo que el día y el horario son una preferencia y que el turno queda confirmado cuando me respondan. ¡Gracias!";
    sendBtn.href = waLink(message);
  }

  sendBtn.addEventListener("click", (e) => {
    if (!showErrors(validators[total - 1]())) { e.preventDefault(); return; }
    buildSummary();
    $("[data-sent]", form).hidden = false;
  });
  field("consentimiento").addEventListener("change", () => clearError("consentimiento"));

  /* Servicio preseleccionado desde servicios.html (?servicio=...) */
  const pre = new URLSearchParams(location.search).get("servicio");
  const preInput = pre && form.querySelector(`input[name="servicio"][value="${CSS.escape(pre)}"]`);
  renderModalidades();
  if (preInput) {
    preInput.checked = true;
    renderModalidades();
    goTo(1, { focus: false });
  } else {
    goTo(0, { focus: false });
  }
}


/* 7. ANIMACIONES ---------------------------------------------------------- */
function initReveal() {
  const items = $$(".reveal");
  if (!items.length || reducedMotion.matches || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.remove("is-hidden");
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  items.forEach((el) => {
    // Solo se ocultan los elementos que todavía no están en pantalla.
    if (el.getBoundingClientRect().top > window.innerHeight * 0.92) {
      el.classList.add("is-hidden");
      io.observe(el);
    }
  });
}

/* Fondo de burbujas muy sutil en la portada. Máximo 12 formas, opacidad
   entre 0.10 y 0.20. Se pausa con la pestaña oculta o fuera de pantalla y
   no se anima si la persona pidió reducir el movimiento.                  */
function initHeroCanvas() {
  const canvas = $(".hero-canvas");
  if (!canvas) return;
  if (!SHOW_BG_ANIMATION) { canvas.remove(); return; }
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const COUNT = 10;
  let w = 0, h = 0, bubbles = [], rafId = null, onScreen = true;

  const makeBubble = () => {
    const base = Math.max(320, Math.min(w, 1100));
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      r: base * (0.025 + Math.random() * 0.06),
      a: 0.10 + Math.random() * 0.10,
      vx: (Math.random() - 0.5) * 0.12,
      vy: -(0.04 + Math.random() * 0.12),
      phase: Math.random() * Math.PI * 2
    };
  };

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width; h = rect.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!bubbles.length) bubbles = Array.from({ length: COUNT }, makeBubble);
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const b of bubbles) {
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(69, 187, 195, ${b.a.toFixed(3)})`; // turquesa #45BBC3
      ctx.fill();
    }
  }

  function tick() {
    for (const b of bubbles) {
      b.phase += 0.004;
      b.x += b.vx + Math.sin(b.phase) * 0.08;
      b.y += b.vy;
      if (b.y + b.r < 0) { b.y = h + b.r; b.x = Math.random() * w; }
      if (b.x - b.r > w) b.x = -b.r;
      if (b.x + b.r < 0) b.x = w + b.r;
    }
    draw();
    rafId = requestAnimationFrame(tick);
  }

  const start = () => {
    if (rafId || reducedMotion.matches || document.hidden || !onScreen) return;
    rafId = requestAnimationFrame(tick);
  };
  const stop = () => { if (rafId) cancelAnimationFrame(rafId); rafId = null; };

  resize();
  window.addEventListener("resize", () => { resize(); });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  reducedMotion.addEventListener("change", () => (reducedMotion.matches ? stop() : start()));
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      onScreen ? start() : stop();
    }).observe(canvas);
  }
  start();
}


/* 8. DATOS ESTRUCTURADOS (JSON-LD) a partir de CLINIC --------------------- */
function injectJsonLd() {
  const base = new URL(".", location.href).href;
  const data = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: CLINIC.nombre,
    description: `${CLINIC.especialidad} · ${CLINIC.profesional}`,
    url: base,
    image: new URL("og-image.png", base).href,
    logo: new URL("img/logo-icono.svg", base).href,
    telephone: "+" + WHATSAPP_NUMBER,
    address: {
      "@type": "PostalAddress",
      streetAddress: CLINIC.direccion,
      addressLocality: CLINIC.zona,
      addressCountry: "AR"
    },
    openingHoursSpecification: CLINIC.horarios.map((hr) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: hr.dias.map((d) => DAY_SCHEMA[d]),
      opens: hr.desde,
      closes: hr.hasta
    })),
    employee: {
      "@type": "Person",
      name: CLINIC.profesional,
      jobTitle: CLINIC.especialidad,
      ...(SHOW_MATRICULA && CLINIC.matricula ? { identifier: CLINIC.matricula } : {})
    },
    availableService: SERVICES.map((s) => ({ "@type": "MedicalProcedure", name: s.nombre, description: s.descripcion }))
  };
  if (CLINIC.email) data.email = CLINIC.email;
  if (LINKS.instagram) data.sameAs = [LINKS.instagram];
  const script = document.createElement("script");
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}


/* 9. INICIO ---------------------------------------------------------------- */
renderEmergency();
bindData();
renderFooter();
initNav();
renderPhotos();
renderTrust();
renderServices();
renderFaq();
renderAbout();
renderTestimonials();
renderContactCards();
renderMap();
renderBookingEmbed();
initBooking();
injectJsonLd();
initReveal();
initHeroCanvas();
