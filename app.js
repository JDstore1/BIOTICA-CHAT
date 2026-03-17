/* ============================================================
   BIÓTICA CONSULTORES — Lógica del Chatbot IA
   Modo: DEMO (funciona sin API Key, sin internet)
   Versión 1.0 — Hackathon 2026
============================================================ */

/* ══════════════════════════════════════════════════════════
   BASE DE CONOCIMIENTO — Servicios de Biótica Consultores
══════════════════════════════════════════════════════════ */
const SERVICIOS = [
  {
    nombre: "Gestión ambiental",
    responsable: "Ingeniero ambiental",
    emoji: "🌿",
    palabrasClave: [
      "ambiental","impacto ambiental","estudio ambiental","licencia ambiental",
      "eia","pma","plan de manejo","diagnóstico ambiental","corporación autónoma",
      "car","anla","permiso ambiental","evaluación ambiental","gestión"
    ]
  },
  {
    nombre: "Ordenamiento y planificación",
    responsable: "Planificador territorial",
    emoji: "🗺️",
    palabrasClave: [
      "ordenamiento","planificación","territorial","pot","pbot","eot",
      "uso del suelo","zonificación","plan de uso","municipio","territorio",
      "planeación","ordenación"
    ]
  },
  {
    nombre: "Biodiversidad y restauración",
    responsable: "Biólogo / Ingeniero forestal",
    emoji: "🦋",
    palabrasClave: [
      "biodiversidad","restauración","flora","fauna","inventario","ecosistema",
      "especie","hábitat","vegetación","avifauna","mamífero","reptil","anfibio",
      "botánica","ecología","cobertura vegetal","restaurar","rehabilitación"
    ]
  },
  {
    nombre: "Manejo forestal",
    responsable: "Ingeniero forestal",
    emoji: "🌲",
    palabrasClave: [
      "forestal","bosque","madera","aprovechamiento","silvicultura","tala",
      "reforestación","plantación","árbol","arboles","dendrología","dasometría",
      "manejo forestal","plan forestal","inventario forestal",
      // Emergencias forestales
      "incendio","fuego","llamas","ardiendo","quemando","se quema","quema",
      "incendio forestal","incendio bosque","incendio arboles","arboles quemados",
      "arboles ardiendo","vegetal quemado","perdida arboles","daño forestal"
    ]
  },
  {
    nombre: "Ecoturismo",
    responsable: "Consultor ecoturístico",
    emoji: "🏕️",
    palabrasClave: [
      "ecoturismo","turismo","sendero","ruta turística","avistamiento","reserva",
      "senderismo","interpretación","guía","turista","naturaleza","agroturismo",
      "turismo rural","turismo ambiental","mirador"
    ]
  },
  {
    nombre: "Innovación y sostenibilidad",
    responsable: "Especialista en sostenibilidad",
    emoji: "💡",
    palabrasClave: [
      "innovación","sostenibilidad","sostenible","huella de carbono","carbono",
      "estrategia ambiental","responsabilidad","rse","verde","eficiencia energética",
      "energía renovable","economía circular","residuos","reciclaje","compensación"
    ]
  },
  {
    nombre: "SIG",
    responsable: "Especialista SIG",
    emoji: "📍",
    palabrasClave: [
      "sig","gis","cartografía","mapa","georreferencia","geoespacial","shapefile",
      "arcgis","qgis","coordenadas","levantamiento","topografía","digital","cobertura",
      "capa","spatial","mapeo","sistema de información geográfica","dron","vuelo"
    ]
  }
];

const PALABRAS_URGENCIA = {

  // ══════════════════════════════════════════════════════
  // 🔴 URGENCIA ALTA — 80 casos detectados
  // ══════════════════════════════════════════════════════
  alta: [
    // Incendios
    "incendio","incendios","fuego","llamas","ardiendo","quemando",
    "se quema","se estan quemando","quema","quemado","quemada",
    "incendio forestal","incendio bosque","incendio arboles",
    "arboles ardiendo","arboles quemados","arboles quemandose",
    "vegetal quemado","predio en llamas","finca en llamas",
    // Inundaciones y deslizamientos
    "inundacion","inundaciones","inundado","inundada","desbordamiento",
    "desbordo","creciente","crecida del rio","rio desbordado",
    "derrumbe","derrumbes","deslizamiento","deslizamientos",
    "avalancha","alud","erosion severa","erosion grave",
    "hundimiento","colapso del suelo",
    // Contaminación grave
    "contaminacion","contaminado","contaminada","derrame","derrames",
    "vertimiento","vertimientos","derrame quimico","derrame toxico",
    "agua contaminada","rio contaminado","fuente contaminada",
    "envenenamiento","envenenado","intoxicacion","toxico","veneno",
    "residuos peligrosos","quimico derramado","plaguicida derramado",
    // Tala ilegal y daño
    "tala ilegal","tala clandestina","deforestacion ilegal",
    "robo de madera","extraccion ilegal","destruccion del bosque",
    "estan talando","talaron","deforestaron",
    // Muerte de vegetación
    "arboles muertos","arboles muriendo","se estan muriendo",
    "murieron los arboles","muerte masiva","plaga severa",
    "plaga critica","infestacion grave","perdida total","daño total",
    // Urgencia de tiempo
    "urgente","urgentemente","urgencia","con urgencia",
    "inmediato","inmediatamente","de inmediato","lo antes posible",
    "cuanto antes","ahora mismo","ya","hoy","hoy mismo",
    "esta noche","en este momento","ahorita","ahora",
    "rapido","rapidamente","sin demora","no puede esperar",
    "no aguanta","critico","estado critico","situacion critica",
    // Plazos legales
    "licitacion","licitaciones","plazo vence","plazo vencido",
    "vencimiento","fecha limite","fecha vence","se vence hoy",
    "plazo hoy","entrega hoy","presentar hoy","audiencia hoy",
    "multa","sancion","cierre","clausura","demanda","tutela",
    "resolucion sancionatoria","medida cautelar","orden judicial",
    "expediente urgente","tramite urgente","permiso vencido",
    // Emergencia declarada
    "emergencia","emergencia ambiental","emergencia ecologica",
    "desastre","desastre natural","desastre ambiental","catastrofe",
    "calamidad","crisis ambiental","alerta","alerta roja",
    "alerta ambiental","zona de desastre","zona afectada"
  ],

  // ══════════════════════════════════════════════════════
  // 🟡 URGENCIA MEDIA — 50 casos detectados
  // ══════════════════════════════════════════════════════
  media: [
    // Tiempo moderado
    "pronto","muy pronto","en breve","brevemente",
    "esta semana","en la semana","dentro de la semana",
    "proximos dias","en los proximos dias","en pocos dias",
    "esta quincena","en la quincena","en 15 dias",
    "este mes","en el mes","dentro del mes",
    "proximamente","en corto plazo","a corto plazo",
    "en corto","en poco tiempo","en unos dias",
    "dias","unos dias","algunos dias","pocos dias",
    // Plazos próximos
    "plazo proximo","plazo esta semana","plazo este mes",
    "presentar esta semana","entregar esta semana",
    "reunion esta semana","cita esta semana",
    "tramite proximo","gestion proxima","visita proxima",
    "inicio proximo","empezamos pronto","arrancamos pronto",
    // Proyectos en inicio
    "vamos a iniciar","estamos por iniciar","por comenzar",
    "en proceso","en curso","en marcha","en progreso",
    "ya comenzamos","ya iniciamos","estamos iniciando",
    "en ejecucion","ejecutando","trabajando en eso",
    "hay que avanzar","necesitamos avanzar","queremos avanzar",
    // Señales deterioro moderado
    "esta empeorando","va empeorando","sigue danado",
    "sigue contaminado","continua afectado","persiste el problema",
    "daño moderado","afectacion media","problema creciente",
    "hay que atender","hay que revisar","hay que intervenir"
  ],

  // ══════════════════════════════════════════════════════
  // 🟢 URGENCIA BAJA — detectada por palabras explícitas
  // Si no hay palabras de alta ni media = también es Baja
  // ══════════════════════════════════════════════════════
  baja: [
    // Consultas informativas
    "informacion","informacion general","quisiera saber",
    "me gustaria saber","quiero saber","quisiera conocer",
    "quiero conocer","me interesa","estoy interesado","interesada",
    "consulta","tengo una consulta","quiero consultar",
    "pregunta","tengo una pregunta","quiero preguntar",
    "cotizacion","quisiera cotizar","cuanto cuesta","cuanto vale",
    "que servicios","que ofrecen","como funciona",
    // Planificación futura
    "a futuro","en el futuro","para el año","para el proximo año",
    "proximo año","el año que viene","año entrante",
    "a largo plazo","en largo plazo","a mediano plazo",
    "estamos planeando","estamos planificando","pensamos hacer",
    "tenemos pensado","tenemos planeado","queremos hacer",
    "cuando podamos","cuando tengamos","si es posible",
    "en algun momento","eventualmente","posiblemente",
    "no hay afan","sin afan","sin urgencia","cuando puedan",
    "a su tiempo","cuando tengan disponibilidad",
    // Proyectos en evaluación
    "estamos evaluando","estamos considerando","estamos analizando",
    "estamos explorando","estamos investigando","estamos estudiando",
    "quiero explorar","quiero evaluar","idea de proyecto",
    "proyecto futuro","proyecto en mente","nueva iniciativa",
    // Asesoría general
    "asesoria","asesoramiento","orientacion","guia",
    "acompañamiento","apoyo","soporte tecnico",
    "capacitacion","taller","formacion","charla","conferencia",
    // Seguimiento y mantenimiento
    "seguimiento","monitoreo","monitorear","verificacion",
    "verificar","revision","revisar","chequeo","mantenimiento",
    "mantener","conservacion rutinaria","actualizar","renovar",
    // Sin fecha
    "tramitar","gestionar","solicitar permiso",
    "cuando sea posible","cuando haya tiempo","sin fecha definida"
  ]
};

const DEMOS = [
  "Necesito un estudio de impacto ambiental urgente para una licitación pública en zona rural. Tenemos plazo hoy mismo para presentar ante la Corporación Autónoma.",
  "Quisiera diseñar rutas ecoturísticas en nuestra reserva privada con senderos interpretativos y avistamiento de aves. Tenemos plazo esta semana.",
  "Requerimos cartografía digital y análisis SIG para un proyecto en la región. Próximamente presentamos ante la autoridad ambiental.",
  "Necesitamos un inventario completo de flora y fauna para un proyecto de restauración ecológica en un área de bosque degradado. Hay urgencia por los permisos.",
  "Solicito asistencia técnica para elaborar un plan de manejo forestal sostenible y aprovechamiento maderable en un predio de 500 hectáreas.",
  "Necesitamos apoyo para el proceso de ordenamiento territorial de nuestro municipio, incluyendo revisión del POT y uso del suelo.",
  "¿Pueden hacer consultoría de diseño arquitectónico y construcción de edificios en Bucaramanga?"
];

/* ══════════════════════════════════════════════════════════
   MOTOR DE CLASIFICACIÓN INTELIGENTE (sin API)
══════════════════════════════════════════════════════════ */
function clasificarSolicitud(texto) {
  const t = texto.toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, ""); // quitar tildes para comparar

  // 1. Detectar urgencia — Alta > Media > Baja
  let urgencia = "Baja";
  let kwDetectadas = [];

  // Primero verificar ALTA (máxima prioridad)
  PALABRAS_URGENCIA.alta.forEach(w => {
    const wNorm = w.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (t.includes(wNorm)) { urgencia = "Alta"; kwDetectadas.push(w); }
  });

  // Si no es Alta, verificar MEDIA
  if (urgencia !== "Alta") {
    PALABRAS_URGENCIA.media.forEach(w => {
      const wNorm = w.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (t.includes(wNorm)) { urgencia = "Media"; kwDetectadas.push(w); }
    });
  }

  // Si no es Alta ni Media, verificar palabras explícitas de BAJA
  // (si no hay ninguna coincidencia tampoco, queda en Baja por defecto)
  if (urgencia === "Baja") {
    PALABRAS_URGENCIA.baja.forEach(w => {
      const wNorm = w.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (t.includes(wNorm)) { kwDetectadas.push(w); }
    });
  }

  // 2. Detectar servicio por puntuación
  let mejorServicio = null;
  let mejorPuntaje  = 0;

  SERVICIOS.forEach(svc => {
    let puntaje = 0;
    svc.palabrasClave.forEach(kw => {
      const kwNorm = kw.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (t.includes(kwNorm)) {
        puntaje += kw.length > 8 ? 3 : 1; // frases largas pesan más
        kwDetectadas.push(kw);
      }
    });
    if (puntaje > mejorPuntaje) {
      mejorPuntaje  = puntaje;
      mejorServicio = svc;
    }
  });

  kwDetectadas = [...new Set(kwDetectadas)].slice(0, 6);

  // 3. Construir respuesta
  if (!mejorServicio || mejorPuntaje === 0) {
    return {
      servicio_detectado: "No disponible",
      descripcion_servicio: "Servicio fuera del portafolio de Biótica Consultores",
      urgencia: urgencia,
      es_valido: false,
      mensaje_validacion: "El servicio solicitado no forma parte de nuestro portafolio actual.",
      responsable_asignado: "",
      respuesta_cliente: "Gracias por comunicarte con Biótica Consultores. Lamentablemente, el servicio que describes no se encuentra disponible en nuestro portafolio actual. Te invitamos a conocer nuestras áreas de especialidad: gestión ambiental, biodiversidad, SIG, ecoturismo, manejo forestal, ordenamiento territorial e innovación. ¿Podemos ayudarte en alguna de estas áreas?",
      palabras_clave_detectadas: kwDetectadas
    };
  }

  const urgTextos = {
    Alta:  "con carácter de <strong>EMERGENCIA — PRIORIDAD MÁXIMA 🚨</strong>. Tu caso será atendido de forma inmediata. Por favor mantente disponible en tu teléfono.",
    Media: "con <strong>prioridad media</strong>. Nuestro equipo se pondrá en contacto contigo esta semana.",
    Baja:  "y será asignado al siguiente turno disponible de nuestro equipo especializado."
  };

  return {
    servicio_detectado: mejorServicio.nombre,
    descripcion_servicio: `Solicitud de ${mejorServicio.nombre.toLowerCase()} recibida y procesada`,
    urgencia: urgencia,
    es_valido: true,
    mensaje_validacion: "Servicio disponible en el portafolio de Biótica Consultores.",
    responsable_asignado: mejorServicio.responsable,
    respuesta_cliente: `¡Gracias por contactar a <strong>Biótica Consultores</strong>! Hemos recibido tu solicitud de <strong>${mejorServicio.nombre}</strong> ${urgTextos[urgencia]} Tu caso será atendido por un(a) <strong>${mejorServicio.responsable}</strong> especializado(a). Pronto recibirás confirmación de seguimiento. 🌿`,
    palabras_clave_detectadas: kwDetectadas
  };
}

/* ══════════════════════════════════════════════════════════
   ESTADO GLOBAL
══════════════════════════════════════════════════════════ */
let contadorCasos = 0;
let listaCasos    = [];
let ultimoJSON    = null;
let estadisticas  = {
  total: 0, validas: 0, alta: 0, tiempos: [],
  servicios: {}, urgencia: { Alta:0, Media:0, Baja:0 }, responsables: {}
};

/* ══════════════════════════════════════════════════════════
   NAVEGACIÓN
══════════════════════════════════════════════════════════ */
function switchView(vista, btn) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('view-' + vista).classList.add('active');
  btn.classList.add('active');
}

/* ══════════════════════════════════════════════════════════
   CHAT
══════════════════════════════════════════════════════════ */
function manejarTecla(e) {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    enviarMensaje();
  }
}

function autoRedimensionar(el) {
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, 110) + 'px';
}

function enviarDemo(i) {
  const campo = document.getElementById('campoTexto');
  campo.value = DEMOS[i];
  autoRedimensionar(campo);
  enviarMensaje();
}

async function enviarMensaje() {
  const campo = document.getElementById('campoTexto');
  const texto = campo.value.trim();
  if (!texto) return;

  campo.value = '';
  autoRedimensionar(campo);
  document.getElementById('btnEnviar').disabled = true;

  agregarMensaje('user', texto);
  mostrarTyping();

  const t0 = Date.now();
  await esperar(600 + Math.random() * 800); // simula tiempo de procesamiento

  const resultado = clasificarSolicitud(texto);
  const elapsed   = ((Date.now() - t0) / 1000).toFixed(1);

  quitarTyping();
  mostrarRespuestaBot(resultado, elapsed);
  actualizarEstadisticas(resultado, parseFloat(elapsed));

  document.getElementById('json-output').textContent = JSON.stringify(resultado, null, 2);
  ultimoJSON = resultado;

  document.getElementById('btnEnviar').disabled = false;
}

function agregarMensaje(rol, contenido, extra = null) {
  const area = document.getElementById('mensajesArea');
  const div  = document.createElement('div');
  div.className = 'msg ' + rol;

  const ahora = new Date().toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });
  let html = `<div class="bubble">${contenido}</div>`;

  if (extra?.tags) {
    html += '<div class="tag-row">' +
      extra.tags.map(t => `<span class="tag ${t.color}">${t.label}</span>`).join('') +
      '</div>';
  }
  if (extra?.json) {
    html += `<pre class="json-preview">${JSON.stringify(extra.json, null, 2)}</pre>`;
  }

  html += `<span class="msg-time">${ahora}</span>`;
  div.innerHTML = html;
  area.appendChild(div);
  area.scrollTop = area.scrollHeight;
}

function mostrarRespuestaBot(r, elapsed) {
  const colorUrgencia = r.urgencia === 'Alta' ? 'red' : r.urgencia === 'Media' ? 'amber' : 'green';
  const tags = [];

  if (r.es_valido && r.servicio_detectado !== 'No disponible') {
    tags.push({ label: '📋 ' + r.servicio_detectado, color: 'green' });
  }
  tags.push({ label: '⚡ Urgencia: ' + r.urgencia, color: colorUrgencia });
  if (r.responsable_asignado) {
    tags.push({ label: '👤 ' + r.responsable_asignado, color: 'teal' });
  }
  if (!r.es_valido) {
    tags.push({ label: '✗ Servicio no disponible', color: 'red' });
  }
  tags.push({ label: '⏱ ' + elapsed + 's', color: 'gray' });

  agregarMensaje('bot', r.respuesta_cliente, { tags, json: r });
}

function mostrarTyping() {
  const area = document.getElementById('mensajesArea');
  const div  = document.createElement('div');
  div.className = 'msg bot';
  div.id = 'typing-ind';
  div.innerHTML = `<div class="typing-bubble">
    <div class="tdot"></div>
    <div class="tdot"></div>
    <div class="tdot"></div>
  </div>`;
  area.appendChild(div);
  area.scrollTop = area.scrollHeight;
}

function quitarTyping() {
  const el = document.getElementById('typing-ind');
  if (el) el.remove();
}

function clearChat() {
  const area = document.getElementById('mensajesArea');
  area.innerHTML = `
    <div class="welcome-card">
      <div class="welcome-icon">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="18" stroke="#22c55e" stroke-width="1.5"/>
          <path d="M11 23c3-7 9-12 19-8" stroke="#22c55e" stroke-width="1.5" stroke-linecap="round"/>
          <circle cx="20" cy="14" r="3.5" fill="#22c55e"/>
        </svg>
      </div>
      <h3>Bienvenido a Biótica Consultores</h3>
      <p>Soy tu asistente inteligente especializado en consultoría ambiental. Cuéntame tu necesidad y la clasificaré automáticamente, verificaré disponibilidad y asignaré al profesional correcto.</p>
      <div class="services-grid">
        <div class="svc-item">🌿 <span>Gestión ambiental</span></div>
        <div class="svc-item">🗺️ <span>Ordenamiento</span></div>
        <div class="svc-item">🦋 <span>Biodiversidad</span></div>
        <div class="svc-item">🌲 <span>Manejo forestal</span></div>
        <div class="svc-item">🏕️ <span>Ecoturismo</span></div>
        <div class="svc-item">📍 <span>SIG</span></div>
        <div class="svc-item">💡 <span>Innovación</span></div>
      </div>
    </div>`;
  mostrarToast('Chat limpiado', 'ok');
}

/* ══════════════════════════════════════════════════════════
   ESTADÍSTICAS Y DASHBOARD
══════════════════════════════════════════════════════════ */
function actualizarEstadisticas(r, elapsed) {
  estadisticas.total++;
  if (r.es_valido) estadisticas.validas++;
  if (r.urgencia === 'Alta') estadisticas.alta++;
  if (r.urgencia) estadisticas.urgencia[r.urgencia]++;
  if (r.servicio_detectado && r.es_valido) {
    estadisticas.servicios[r.servicio_detectado] = (estadisticas.servicios[r.servicio_detectado] || 0) + 1;
  }
  if (r.responsable_asignado) {
    estadisticas.responsables[r.responsable_asignado] = (estadisticas.responsables[r.responsable_asignado] || 0) + 1;
  }
  if (elapsed) estadisticas.tiempos.push(elapsed);

  const prom = estadisticas.tiempos.length
    ? (estadisticas.tiempos.reduce((a,b) => a+b, 0) / estadisticas.tiempos.length).toFixed(1)
    : '—';
  const tasa = estadisticas.total > 0
    ? Math.round((estadisticas.validas / estadisticas.total) * 100)
    : 0;

  document.getElementById('m-total').textContent   = estadisticas.total;
  document.getElementById('m-validas').textContent = estadisticas.validas;
  document.getElementById('m-tasa').textContent    = tasa + '% tasa de aceptación';
  document.getElementById('m-alta').textContent    = estadisticas.alta;
  document.getElementById('m-tiempo').textContent  = prom === '—' ? '—' : prom + 's';
  document.getElementById('badge-casos').textContent = estadisticas.total;

  renderBarras('grafica-servicios', estadisticas.servicios, '#22c55e');
  renderBarras('grafica-responsables', estadisticas.responsables, '#0d9488');
  renderDonut();
  agregarFilaCaso(r);
}

function renderBarras(id, datos, color) {
  const el = document.getElementById(id);
  const entradas = Object.entries(datos).filter(([,v]) => v > 0).sort((a,b) => b[1]-a[1]);
  if (!entradas.length) {
    el.innerHTML = '<div class="empty-chart"><p>Sin datos aún</p></div>';
    return;
  }
  const max = Math.max(...entradas.map(([,v]) => v));
  el.innerHTML = entradas.map(([k, v]) => {
    const pct = Math.round((v / max) * 100);
    return `<div class="bar-row">
      <span class="bar-label" title="${k}">${k}</span>
      <div class="bar-track">
        <div class="bar-fill" style="width:${pct}%;background:${color}"></div>
      </div>
      <span class="bar-num">${v}</span>
    </div>`;
  }).join('');
}

function renderDonut() {
  const CIRC = 2 * Math.PI * 55; // ≈ 345.6
  const { Alta, Media, Baja } = estadisticas.urgencia;
  const total = Alta + Media + Baja;

  document.getElementById('donut-total').textContent = total;
  document.getElementById('leg-alta').textContent  = Alta;
  document.getElementById('leg-media').textContent = Media;
  document.getElementById('leg-baja').textContent  = Baja;

  if (!total) return;

  const altaLen  = (Alta  / total) * CIRC;
  const mediaLen = (Media / total) * CIRC;
  const bajaLen  = (Baja  / total) * CIRC;

  const dAlta  = document.getElementById('d-alta');
  const dMedia = document.getElementById('d-media');
  const dBaja  = document.getElementById('d-baja');

  dAlta.setAttribute('stroke-dasharray',  `${altaLen} ${CIRC}`);
  dAlta.setAttribute('stroke-dashoffset', '0');

  dMedia.setAttribute('stroke-dasharray',  `${mediaLen} ${CIRC}`);
  dMedia.setAttribute('stroke-dashoffset', String(-altaLen));

  dBaja.setAttribute('stroke-dasharray',  `${bajaLen} ${CIRC}`);
  dBaja.setAttribute('stroke-dashoffset', String(-(altaLen + mediaLen)));
}

function resetearMetricas() {
  estadisticas = {
    total:0, validas:0, alta:0, tiempos:[],
    servicios:{}, urgencia:{Alta:0,Media:0,Baja:0}, responsables:{}
  };
  ['m-total','m-validas','m-alta'].forEach(id => document.getElementById(id).textContent = '0');
  document.getElementById('m-tiempo').textContent = '—';
  document.getElementById('m-tasa').textContent   = '—% tasa';
  document.getElementById('donut-total').textContent = '0';
  ['leg-alta','leg-media','leg-baja'].forEach(id => document.getElementById(id).textContent = '0');
  ['d-alta','d-media','d-baja'].forEach(id => {
    const el = document.getElementById(id);
    el.setAttribute('stroke-dasharray','0 346');
    el.setAttribute('stroke-dashoffset','0');
  });
  document.getElementById('grafica-servicios').innerHTML    = '<div class="empty-chart"><p>Envía solicitudes para ver datos</p></div>';
  document.getElementById('grafica-responsables').innerHTML = '<div class="empty-chart"><p>Sin asignaciones aún</p></div>';
  document.getElementById('badge-casos').textContent = '0';
  mostrarToast('Métricas reseteadas', 'ok');
}

/* ══════════════════════════════════════════════════════════
   TABLA DE CASOS
══════════════════════════════════════════════════════════ */
function agregarFilaCaso(r) {
  contadorCasos++;
  const ahora = new Date().toLocaleTimeString('es-CO', { hour:'2-digit', minute:'2-digit' });
  listaCasos.unshift({ ...r, id: contadorCasos, hora: ahora });

  const body = document.getElementById('tabla-body');
  const filaVacia = body.querySelector('td[colspan]');
  if (filaVacia) filaVacia.closest('tr').remove();

  const urgClass = (r.urgencia || '').toLowerCase();
  const keywords = (r.palabras_clave_detectadas || []).slice(0,5)
    .map(k => `<span class="kw">${k}</span>`).join('');
  const validoHtml = r.es_valido
    ? '<span class="valid-si">✓ Sí</span>'
    : '<span class="valid-no">✗ No</span>';

  const tr = document.createElement('tr');
  tr.innerHTML = `
    <td style="font-family:var(--mono);color:var(--txt3)">#${contadorCasos}</td>
    <td style="color:var(--txt);font-weight:500">${r.servicio_detectado || '—'}</td>
    <td><span class="urg-badge ${urgClass}">${r.urgencia || '—'}</span></td>
    <td>${r.responsable_asignado || '—'}</td>
    <td>${validoHtml}</td>
    <td><div class="kw-cell">${keywords || '<span style="color:var(--txt3)">—</span>'}</div></td>
    <td style="font-family:var(--mono);color:var(--txt3)">${ahora}</td>`;
  body.insertBefore(tr, body.firstChild);
}

/* ══════════════════════════════════════════════════════════
   EXPORTACIÓN
══════════════════════════════════════════════════════════ */
function exportarCSV() {
  if (!listaCasos.length) { mostrarToast('No hay casos para exportar', 'err'); return; }
  const cabeceras = ['#','Servicio','Urgencia','Responsable','Valido','Palabras clave','Hora'];
  const filas = listaCasos.map(c => [
    c.id,
    c.servicio_detectado || '',
    c.urgencia || '',
    c.responsable_asignado || '',
    c.es_valido ? 'Si' : 'No',
    (c.palabras_clave_detectadas || []).join(' | '),
    c.hora
  ]);
  const csv = [cabeceras, ...filas].map(f => f.map(v => `"${v}"`).join(',')).join('\n');
  descargarArchivo('casos_biotica_' + Date.now() + '.csv', csv, 'text/csv');
  mostrarToast('CSV exportado correctamente', 'ok');
}

function exportarChat() {
  const msgs = document.querySelectorAll('.msg');
  let txt = 'BIÓTICA CONSULTORES — Exportación de conversación\n';
  txt += new Date().toLocaleString('es-CO') + '\n' + '='.repeat(50) + '\n\n';
  msgs.forEach(m => {
    const rol = m.classList.contains('user') ? 'CLIENTE' : 'ASISTENTE IA';
    const burbuja = m.querySelector('.bubble');
    if (burbuja) {
      const textoLimpio = burbuja.innerHTML.replace(/<strong>/g,'').replace(/<\/strong>/g,'').replace(/<[^>]+>/g,'');
      txt += `[${rol}]\n${textoLimpio}\n\n`;
    }
  });
  descargarArchivo('chat_biotica_' + Date.now() + '.txt', txt, 'text/plain');
  mostrarToast('Chat exportado', 'ok');
}

function copiarJSON() {
  if (!ultimoJSON) { mostrarToast('Sin respuesta JSON disponible', 'err'); return; }
  navigator.clipboard.writeText(JSON.stringify(ultimoJSON, null, 2)).then(() => {
    const btn = document.getElementById('btnCopiar');
    btn.textContent = '✓ Copiado!';
    btn.classList.add('ok');
    setTimeout(() => { btn.textContent = 'Copiar JSON'; btn.classList.remove('ok'); }, 2200);
    mostrarToast('JSON copiado al portapapeles', 'ok');
  });
}

function descargarArchivo(nombre, contenido, tipo) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([contenido], { type: tipo }));
  a.download = nombre;
  a.click();
}

/* ══════════════════════════════════════════════════════════
   TOAST
══════════════════════════════════════════════════════════ */
function mostrarToast(msg, tipo = 'ok') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast show ' + tipo;
  setTimeout(() => t.classList.remove('show'), 3000);
}

/* ══════════════════════════════════════════════════════════
   UTILIDADES
══════════════════════════════════════════════════════════ */
const esperar = ms => new Promise(r => setTimeout(r, ms));
