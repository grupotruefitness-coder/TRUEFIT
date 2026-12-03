/* ==========================================================================
   TRUE FITNESS — app.js (Imágenes de rutinas, video con desvanecido, check-in,
   secciones de ejercicios y nutrición por medidas/calorías + avisos)
   ========================================================================== */

const STORAGE_KEYS = {
  USERS: "tf_v17_users",
  SESSION: "tf_v17_session",
  SOUND: "tf_v17_sound"
};

const CONTACTO_SOPORTE = {
  direccion: "Papantla, Veracruz, México",
  telefonos: ["+52 784 127 4097", "+52 784 137 4520"],
  whatsappPrincipal: "527841274097",
  whatsappSecundario: "527841374520",
  correo: "grupotruefitness@gmail.com"
};

const UNIDADES_MEDIDA = {
  porciones: { label: "porciones", factor: 1, maxRazonable: 12 },
  gramos:    { label: "g",         factor: 0.01, maxRazonable: 1200 },
  ml:        { label: "ml",        factor: 0.004, maxRazonable: 1500 },
  piezas:    { label: "piezas",    factor: 0.65, maxRazonable: 15 }
};

const ALIMENTOS_PORCION_REF = [
  { nombre: "Pechuga de pollo", kcal: 165, prot: 31, carb: 0, gras: 3.6, clave: ["pollo", "pechuga"] },
  { nombre: "Carne de res magra", kcal: 190, prot: 27, carb: 0, gras: 8, clave: ["res", "carne", "bistec"] },
  { nombre: "Pescado / Atún", kcal: 130, prot: 26, carb: 0, gras: 2.5, clave: ["pescado", "atun", "atún", "salmon", "salmón", "tilapia"] },
  { nombre: "Huevo", kcal: 75, prot: 6.5, carb: 0.6, gras: 5, clave: ["huevo", "huevos", "clara"] },
  { nombre: "Frijoles", kcal: 120, prot: 8, carb: 21, gras: 0.5, clave: ["frijol", "frijoles", "lenteja", "lentejas"] },
  { nombre: "Avena", kcal: 150, prot: 5, carb: 27, gras: 3, clave: ["avena"] },
  { nombre: "Arroz", kcal: 130, prot: 2.7, carb: 28, gras: 0.3, clave: ["arroz"] },
  { nombre: "Verduras", kcal: 35, prot: 2, carb: 7, gras: 0.3, clave: ["verdura", "verduras", "ensalada", "brocoli", "brócoli", "espinaca", "nopales"] },
  { nombre: "Aguacate", kcal: 120, prot: 1.5, carb: 6, gras: 10.5, clave: ["aguacate"] },
  { nombre: "Comida mixta (porción)", kcal: 150, prot: 8, carb: 16, gras: 5, clave: [] }
];

const SECCIONES_EJERCICIOS = ["Tren Superior", "Pierna y Glúteo", "Core y Cardio"];

const CATALOGO_RUTINAS = [
  {
    id: "definicion",
    titulo: "Definición Muscular",
    categoria: "Fuerza",
    duracion: "45 Min.",
    calorias: 260,
    imagen: "definicionmuscular.jpeg",
    video: "definicionmuscular.mp4",
    ritmo: "Control y tono",
    guiaInicio: "Enfocada en técnica limpia, control del movimiento y constancia progresiva.",
    ejercicios: [
      { nombre: "Press en máquina / Empuje controlado", series: "3x12", seccion: "Tren Superior", cue: "Empuja firme y baja sin golpear el peso." },
      { nombre: "Remo o curl de brazos", series: "3x12", seccion: "Tren Superior", cue: "Mantén hombros estables y sube con control." },
      { nombre: "Sentadilla en prensa o copa", series: "3x12", seccion: "Pierna y Glúteo", cue: "Baja hasta un rango cómodo y sube firme." },
      { nombre: "Elevación de cadera / Glúteo", series: "3x12", seccion: "Pierna y Glúteo", cue: "Pausa breve arriba sin arquear la espalda." },
      { nombre: "Caminadora / Paso rítmico", series: "8 min", seccion: "Core y Cardio", cue: "Ritmo constante y respiración relajada." }
    ]
  },
  {
    id: "fullbody",
    titulo: "Fullbody",
    categoria: "Cardio",
    duracion: "35 Min.",
    calorias: 320,
    imagen: "fullbody.jpeg",
    video: "fullbody.mp4",
    ritmo: "Cuerpo completo",
    guiaInicio: "Combina grupos musculares y ritmo continuo para activar todo el cuerpo.",
    ejercicios: [
      { nombre: "Sentadilla dinámica", series: "3x12", seccion: "Pierna y Glúteo", cue: "Mantén el tronco erguido y el paso fluido." },
      { nombre: "Empuje y jalón ligero", series: "3x12", seccion: "Tren Superior", cue: "Alterna el esfuerzo con respiración constante." },
      { nombre: "Plancha o abdomen controlado", series: "3x25s", seccion: "Core y Cardio", cue: "Activa el centro sin contener el aire." },
      { nombre: "Intervalo en caminadora", series: "10 min", seccion: "Core y Cardio", cue: "Ajusta la velocidad a tu energía de hoy." }
    ]
  },
  {
    id: "fuerza",
    titulo: "Fuerza y Potencia",
    categoria: "Fuerza",
    duracion: "40 Min.",
    calorias: 290,
    imagen: "fuerzapotencia.jpeg",
    video: "fuerzapotencia.mp4",
    ritmo: "Fuerza progresiva",
    guiaInicio: "Ideal para ganar firmeza y potencia respetando descansos y tu nivel actual.",
    ejercicios: [
      { nombre: "Empuje de tren superior", series: "3x10", seccion: "Tren Superior", cue: "Sube con firmeza y baja con control." },
      { nombre: "Sentadilla o desplante estable", series: "3x10", seccion: "Pierna y Glúteo", cue: "Apoya toda la planta y cuida la alineación." },
      { nombre: "Trabajo de core estable", series: "3x12", seccion: "Core y Cardio", cue: "Mantén la zona media firme y controlada." }
    ]
  }
];

const ALTERNATIVAS_ARTICULARES = {
  rodilla: [
    { nombre: "Caminadora suave sin inclinación", series: "3x5 min", seccion: "Core y Cardio", cue: "Paso corto y cómodo sin impacto." },
    { nombre: "Curl y empuje de brazos", series: "3x12", seccion: "Tren Superior", cue: "Trabajo de torso sin cargar las rodillas." }
  ],
  espalda: [
    { nombre: "Caminadora con postura erguida", series: "3x5 min", seccion: "Core y Cardio", cue: "Mantén el pecho alto y sin forzar la zona lumbar." },
    { nombre: "Trabajo de brazos sentado", series: "3x12", seccion: "Tren Superior", cue: "Apoyo estable y movimiento suave." }
  ],
  muneca: [
    { nombre: "Sentadilla libre sin apoyo en manos", series: "3x12", seccion: "Pierna y Glúteo", cue: "Sin presión sobre las muñecas." },
    { nombre: "Caminadora a paso constante", series: "3x5 min", seccion: "Core y Cardio", cue: "Relaja manos y antebrazos." }
  ]
};

const INSIGNIAS_DEF = [
  { id: "primer_paso", emoji: "🌱", titulo: "Primer Paso", desc: "Completa 1 entreno" },
  { id: "constancia_3", emoji: "🔥", titulo: "En Racha", desc: "3 días de racha" },
  { id: "hidratado", emoji: "💧", titulo: "Bien Hidratado", desc: "8 vasos de agua" },
  { id: "porciones_ok", emoji: "🥗", titulo: "Porciones Al Día", desc: "Registra 3 comidas" },
  { id: "foco_pro", emoji: "🎯", titulo: "Constante", desc: "Adapta tu rutina" },
  { id: "plan_activo", emoji: "💎", titulo: "Comprometido", desc: "Elige un plan" }
];

let currentUser = null;
let cuidadoArticularActual = "ninguna";
let modoVisualRutina = "video";
let estadoHoySentimiento = "Con energía";
let estiloHoyRutina = "Equilibrada";
let soundEnabled = localStorage.getItem(STORAGE_KEYS.SOUND) !== "false";

let timerInterval = null;
let timerSeconds = 35;
let timerRunning = false;
let bloqueGuiadoIndex = 0;
let serieActual = 1;
let totalSeriesBloque = 3;
let sensacionSeleccionada = "Fluido";
let bienvenidaTimer = null;
let gifSlideInterval = null;

function readUsers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || "[]");
  } catch (_) {
    return [];
  }
}

function writeUsers(list) {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(list));
}

function getTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function calcularIMC(peso, altura) {
  if (!peso || !altura || altura <= 0) return 0;
  return Number((peso / (altura * altura)).toFixed(1));
}

function getInfoHoraDia() {
  const h = new Date().getHours();
  if (h >= 5 && h < 12) return { icono: "☀️", saludo: "¡Buenos días", pill: "🌅 Mañana Activa", sub: "Buen momento para entrenar y desayunar con energía." };
  if (h >= 12 && h < 19) return { icono: "🌤️", saludo: "¡Buenas tardes", pill: "☀️ Tarde de Enfoque", sub: "Mantén tu ritmo, hidratación y porciones equilibradas." };
  return { icono: "🌙", saludo: "¡Buenas noches", pill: "✨ Cierre del Día", sub: "Revisa tu balance de hoy y prepara tu descanso." };
}

function playTone(freq = 580, duration = 0.12) {
  if (!soundEnabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (_) {}
}

function showToast(msg) {
  const el = document.getElementById("toast-msg");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2500);
}

function toggleSonidoApp() {
  soundEnabled = !soundEnabled;
  localStorage.setItem(STORAGE_KEYS.SOUND, String(soundEnabled));
  const btn = document.getElementById("btn-sonido-toggle");
  if (btn) btn.textContent = soundEnabled ? "🔊" : "🔇";
  showToast(soundEnabled ? "Sonido activado" : "Sonido silenciado");
}

function syncSoundButton() {
  const btn = document.getElementById("btn-sonido-toggle");
  if (btn) btn.textContent = soundEnabled ? "🔊" : "🔇";
}

function createDefaultUserData(payload) {
  const peso = Number(payload.peso) || 65;
  const altura = Number(payload.altura) || 1.68;
  const imc = calcularIMC(peso, altura);
  const hoy = getTodayKey();

  return {
    id: "usr_" + Date.now(),
    nombre: (payload.nombre || "Atleta").trim(),
    email: (payload.email || "").trim().toLowerCase(),
    password: payload.password || "",
    sexo: payload.sexo === "masculino" ? "masculino" : "femenino",
    edad: Number(payload.edad) || 25,
    peso,
    altura,
    objetivo: payload.objetivo || "Condición y Salud",
    avatarTipo: "unico",
    avatarFoto: "",
    membresia: "Básica",
    xp: 0,
    racha: 0,
    ultimoDiaEntreno: null,
    vibraHoy: "✨ Con toda",
    retoCumplidoFecha: null,
    insignias: [],
    pesoInicial: peso,
    imcInicial: imc,
    historialPeso: [{ fecha: hoy, peso, imc }],
    rutinaActivaId: "definicion",
    rutinasPersonalizadas: [],
    ejerciciosCompletadosIds: [],
    historialSesiones: [],
    comidasGuardadas: [
      { nombre: "2 huevos con verduras", cantidad: 1, unidad: "porciones", tipo: "Desayuno" },
      { nombre: "Pechuga de pollo y arroz", cantidad: 180, unidad: "gramos", tipo: "Comida" },
      { nombre: "Atún con ensalada", cantidad: 1, unidad: "porciones", tipo: "Cena" }
    ],
    registroDiario: {
      fecha: hoy,
      caloriasQuemadas: 0,
      diasSemana: [false, false, false, false, false],
      vasosAgua: 0,
      comidas: [],
      macrosExtra: { carb: 0, gras: 0 }
    }
  };
}

function ensureDailyFreshness(user) {
  const hoy = getTodayKey();
  if (!user.registroDiario || user.registroDiario.fecha !== hoy) {
    user.registroDiario = {
      fecha: hoy,
      caloriasQuemadas: 0,
      diasSemana: user.registroDiario?.diasSemana || [false, false, false, false, false],
      vasosAgua: 0,
      comidas: [],
      macrosExtra: { carb: 0, gras: 0 }
    };
  }
  if (!Array.isArray(user.comidasGuardadas)) user.comidasGuardadas = [];
  if (!Array.isArray(user.insignias)) user.insignias = [];
}

function saveCurrentUser() {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  const users = readUsers();
  const idx = users.findIndex((u) => u.id === currentUser.id);
  if (idx >= 0) users[idx] = currentUser;
  else users.push(currentUser);
  writeUsers(users);
}

function desbloquearInsignia(id) {
  if (!currentUser || currentUser.insignias.includes(id)) return false;
  currentUser.insignias.push(id);
  const def = INSIGNIAS_DEF.find((b) => b.id === id);
  if (def) {
    playTone(740, 0.16);
    showToast(`🏅 Insignia desbloqueada: ${def.titulo}`);
  }
  return true;
}

function evaluarInsigniasAutomaticas() {
  if (!currentUser) return;
  if (currentUser.historialSesiones.length >= 1) desbloquearInsignia("primer_paso");
  if (currentUser.racha >= 3) desbloquearInsignia("constancia_3");
  if (currentUser.registroDiario.vasosAgua >= 8) desbloquearInsignia("hidratado");
  if (currentUser.registroDiario.comidas.length >= 3) desbloquearInsignia("porciones_ok");
  if (currentUser.membresia !== "Básica") desbloquearInsignia("plan_activo");
}

function getNivelInfo(xp) {
  if (xp >= 300) return { nombre: "Avanzado", pct: 100, siguiente: "Máximo nivel", seriesBase: 4, segundosBase: 40 };
  if (xp >= 120) return { nombre: "Intermedio", pct: Math.min(95, Math.round(((xp - 120) / 180) * 100)), siguiente: "300 XP para Avanzado", seriesBase: 3, segundosBase: 38 };
  return { nombre: "Principiante", pct: Math.max(8, Math.min(95, Math.round((xp / 120) * 100))), siguiente: "120 XP para Intermedio", seriesBase: 2, segundosBase: 30 };
}

function calcularSeriesAdaptadas() {
  const nivel = getNivelInfo(currentUser?.xp || 0);
  let series = nivel.seriesBase;
  if (estadoHoySentimiento === "Con cansancio" || estiloHoyRutina === "Suave / Guiada") {
    series = Math.max(2, series - 1);
  } else if (estadoHoySentimiento === "Con energía" && estiloHoyRutina === "Intensa") {
    series = Math.min(5, series + 1);
  }
  return series;
}

function calcularSegundosAdaptados() {
  const nivel = getNivelInfo(currentUser?.xp || 0);
  let seg = nivel.segundosBase;
  if (estiloHoyRutina === "Suave / Guiada" || estadoHoySentimiento === "Con cansancio") seg = 25;
  if (estiloHoyRutina === "Intensa" && estadoHoySentimiento !== "Con cansancio") seg = 45;
  return seg;
}

function getTodasLasRutinas() {
  return [...CATALOGO_RUTINAS, ...(currentUser?.rutinasPersonalizadas || [])];
}

function getRutinaActiva() {
  const todas = getTodasLasRutinas();
  return todas.find((r) => r.id === currentUser?.rutinaActivaId) || CATALOGO_RUTINAS[0];
}

function getEjerciciosMostrados(rutina) {
  let base = [...(rutina.ejercicios || [])];
  if (cuidadoArticularActual !== "ninguna" && ALTERNATIVAS_ARTICULARES[cuidadoArticularActual]) {
    base = [...ALTERNATIVAS_ARTICULARES[cuidadoArticularActual]];
  }
  const seriesAdj = calcularSeriesAdaptadas();

  return base.map((ej, i) => {
    const seccion = SECCIONES_EJERCICIOS.includes(ej.seccion) ? ej.seccion : "Tren Superior";
    const seriesFormateada = ej.series && ej.series.includes("x")
      ? `${seriesAdj}x${ej.series.split("x")[1]}`
      : (ej.series || `${seriesAdj}x12`);
    return {
      ...ej,
      id: ej.id || `${rutina.id}_${i}_${ej.nombre.slice(0, 8)}`,
      seccion,
      series: seriesFormateada,
      cue: ej.cue || "Ejecuta con técnica limpia y controlada."
    };
  });
}

function cambiarPantalla(nombrePantalla) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  const target = document.getElementById(`screen-${nombrePantalla}`);
  if (target) target.classList.add("active");

  document.querySelectorAll(".nav-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.target === nombrePantalla);
  });

  if (nombrePantalla === "entrenos") renderEntrenos();
  if (nombrePantalla === "nutricion") renderNutricion();
  if (nombrePantalla === "perfil") renderPerfil();
  if (nombrePantalla === "membresias") renderMembresias();
}

/* ==========================================================================
   VENTANA EMERGENTE ANTES DE ENTRENAR (CÓMO TE SIENTES Y CÓMO QUIERES HOY)
   ========================================================================== */
function abrirCheckinAntesDeEntrenar() {
  const backdrop = document.getElementById("app-modal");
  const titulo = document.getElementById("modal-titulo");
  const cuerpo = document.getElementById("modal-cuerpo");
  if (!backdrop || !titulo || !cuerpo) return;

  const nivel = getNivelInfo(currentUser?.xp || 0);
  titulo.textContent = "Antes de empezar hoy";
  cuerpo.innerHTML = `
    <p style="font-size:0.74rem; color:var(--text-body); line-height:1.4;">
      Tu nivel actual es <b>${nivel.nombre}</b>. Cuéntanos cómo te sientes hoy para ajustar tus series y tiempos:
    </p>
    <div class="modal-field">
      <label for="checkin-sentimiento">¿Cómo te sientes hoy?</label>
      <select id="checkin-sentimiento">
        <option value="Con energía" ${estadoHoySentimiento === "Con energía" ? "selected" : ""}>⚡ Con energía</option>
        <option value="Normal / Estable" ${estadoHoySentimiento === "Normal / Estable" ? "selected" : ""}>🌸 Normal / Estable</option>
        <option value="Con cansancio" ${estadoHoySentimiento === "Con cansancio" ? "selected" : ""}>🌿 Con cansancio</option>
      </select>
    </div>
    <div class="modal-field">
      <label for="checkin-estilo">¿Cómo quieres tu rutina hoy?</label>
      <select id="checkin-estilo">
        <option value="Suave / Guiada" ${estiloHoyRutina === "Suave / Guiada" ? "selected" : ""}>🕊️ Suave / Guiada (más pausa)</option>
        <option value="Equilibrada" ${estiloHoyRutina === "Equilibrada" ? "selected" : ""}>⚖️ Equilibrada</option>
        <option value="Intensa" ${estiloHoyRutina === "Intensa" ? "selected" : ""}>🔥 Intensa (más ritmo)</option>
      </select>
    </div>
    <button type="button" class="btn-primary btn-full" onclick="confirmarCheckinYAplicar()">
      Aplicar y comenzar rutina →
    </button>
  `;
  backdrop.classList.remove("hidden");
}

function confirmarCheckinYAplicar() {
  const sentEl = document.getElementById("checkin-sentimiento");
  const estEl = document.getElementById("checkin-estilo");
  if (sentEl) estadoHoySentimiento = sentEl.value;
  if (estEl) estiloHoyRutina = estEl.value;

  if (currentUser) {
    desbloquearInsignia("foco_pro");
    saveCurrentUser();
  }

  cerrarModal();
  cambiarPantalla("entrenos");
  bloqueGuiadoIndex = 0;
  serieActual = 1;
  timerSeconds = calcularSegundosAdaptados();
  renderEntrenos();
  if (!timerRunning) toggleEntrenoGuiado();
  showToast(`Rutina ajustada: ${estadoHoySentimiento} • ${estiloHoyRutina}`);
}

function abrirModal(tipo) {
  const backdrop = document.getElementById("app-modal");
  const titulo = document.getElementById("modal-titulo");
  const cuerpo = document.getElementById("modal-cuerpo");
  if (!backdrop || !titulo || !cuerpo) return;

  if (tipo === "menu") {
    titulo.textContent = "Menú True Fitness";
    cuerpo.innerHTML = `
      <button type="button" class="action-row" onclick="cerrarModal(); cambiarPantalla('inicio');">🏠 Inicio</button>
      <button type="button" class="action-row" onclick="cerrarModal(); cambiarPantalla('entrenos');">🏋️ Entrenamientos</button>
      <button type="button" class="action-row" onclick="cerrarModal(); cambiarPantalla('nutricion');">🍽️ Nutrición y Porciones</button>
      <button type="button" class="action-row" onclick="cerrarModal(); cambiarPantalla('perfil');">👤 Perfil y Progreso</button>
      <button type="button" class="action-row" onclick="cerrarModal(); cambiarPantalla('membresias');">💎 Planes y Membresías</button>
      <button type="button" class="action-row" onclick="cerrarModal(); cambiarPantalla('soporte');">💬 Soporte y Contacto</button>
    `;
  } else if (tipo === "crear-rutina") {
    titulo.textContent = "Nueva Rutina Personalizada";
    cuerpo.innerHTML = `
      <form id="form-nueva-rutina" class="auth-form">
        <div class="modal-field">
          <label for="nr-titulo">Nombre de la rutina</label>
          <input type="text" id="nr-titulo" maxlength="40" placeholder="Ej. Tono y Cardio" required>
        </div>
        <div class="modal-field">
          <label for="nr-cat">Categoría</label>
          <select id="nr-cat">
            <option value="Fuerza">Fuerza</option>
            <option value="Cardio">Cardio</option>
            <option value="Funcional">Funcional</option>
          </select>
        </div>
        <div class="modal-field">
          <label for="nr-ej1">Ejercicio principal</label>
          <input type="text" id="nr-ej1" maxlength="50" placeholder="Ej. Caminadora o press suave" required>
        </div>
        <div class="modal-field">
          <label for="nr-sec">Sección</label>
          <select id="nr-sec">
            <option value="Tren Superior">Tren Superior</option>
            <option value="Pierna y Glúteo">Pierna y Glúteo</option>
            <option value="Core y Cardio">Core y Cardio</option>
          </select>
        </div>
        <button type="submit" class="btn-primary btn-full">Guardar y activar rutina</button>
      </form>
    `;
    document.getElementById("form-nueva-rutina").addEventListener("submit", (e) => {
      e.preventDefault();
      if (!currentUser) return;
      const tituloVal = document.getElementById("nr-titulo").value.trim();
      const catVal = document.getElementById("nr-cat").value;
      const ej1Val = document.getElementById("nr-ej1").value.trim();
      const secVal = document.getElementById("nr-sec").value;
      const nueva = {
        id: "custom_" + Date.now(),
        titulo: tituloVal,
        categoria: catVal,
        duracion: "35 Min.",
        calorias: 250,
        imagen: "fullbody.jpeg",
        video: "fullbody.mp4",
        ritmo: "Ritmo adaptable",
        guiaInicio: "Rutina personalizada lista para empezar.",
        ejercicios: [
          { nombre: ej1Val, series: "3x12", seccion: secVal, cue: "Ejecuta con control y respiración cómoda." }
        ]
      };
      currentUser.rutinasPersonalizadas.push(nueva);
      currentUser.rutinaActivaId = nueva.id;
      bloqueGuiadoIndex = 0;
      serieActual = 1;
      saveCurrentUser();
      cerrarModal();
      renderEntrenos();
      showToast("Rutina personalizada creada");
    });
  } else if (tipo === "editar-perfil") {
    titulo.textContent = "Editar Perfil y Medidas";
    cuerpo.innerHTML = `
      <form id="form-editar-perfil" class="auth-form">
        <div class="modal-field">
          <label for="ep-nombre">Nombre</label>
          <input type="text" id="ep-nombre" maxlength="50" value="${currentUser.nombre}" required>
        </div>
        <div class="auth-grid-2">
          <div class="modal-field">
            <label for="ep-sexo">Sexo</label>
            <select id="ep-sexo">
              <option value="femenino" ${currentUser.sexo === "femenino" ? "selected" : ""}>Mujer</option>
              <option value="masculino" ${currentUser.sexo === "masculino" ? "selected" : ""}>Hombre</option>
            </select>
          </div>
          <div class="modal-field">
            <label for="ep-edad">Edad</label>
            <input type="number" id="ep-edad" min="13" max="100" value="${currentUser.edad}" required>
          </div>
        </div>
        <div class="auth-grid-2">
          <div class="modal-field">
            <label for="ep-peso">Peso (kg)</label>
            <input type="number" id="ep-peso" step="0.1" min="35" max="260" value="${currentUser.peso}" required>
          </div>
          <div class="modal-field">
            <label for="ep-altura">Altura (m)</label>
            <input type="number" id="ep-altura" step="0.01" min="1.20" max="2.35" value="${currentUser.altura}" required>
          </div>
        </div>
        <div class="modal-field">
          <label for="ep-objetivo">Objetivo</label>
          <select id="ep-objetivo">
            <option value="Pérdida de Grasa" ${currentUser.objetivo === "Pérdida de Grasa" ? "selected" : ""}>Pérdida de Grasa</option>
            <option value="Definición Muscular" ${currentUser.objetivo === "Definición Muscular" ? "selected" : ""}>Definición Muscular</option>
            <option value="Fuerza y Potencia" ${currentUser.objetivo === "Fuerza y Potencia" ? "selected" : ""}>Fuerza y Potencia</option>
            <option value="Condición y Salud" ${currentUser.objetivo === "Condición y Salud" ? "selected" : ""}>Condición y Salud</option>
          </select>
        </div>
        <button type="submit" class="btn-primary btn-full">Guardar cambios</button>
      </form>
    `;
    document.getElementById("form-editar-perfil").addEventListener("submit", (e) => {
      e.preventDefault();
      currentUser.nombre = document.getElementById("ep-nombre").value.trim() || currentUser.nombre;
      currentUser.sexo = document.getElementById("ep-sexo").value;
      currentUser.edad = Number(document.getElementById("ep-edad").value) || currentUser.edad;
      currentUser.peso = Number(document.getElementById("ep-peso").value) || currentUser.peso;
      currentUser.altura = Number(document.getElementById("ep-altura").value) || currentUser.altura;
      currentUser.objetivo = document.getElementById("ep-objetivo").value;
      const imc = calcularIMC(currentUser.peso, currentUser.altura);
      currentUser.historialPeso.push({ fecha: getTodayKey(), peso: currentUser.peso, imc });
      saveCurrentUser();
      cerrarModal();
      renderAll();
      showToast("Perfil actualizado");
    });
  } else if (tipo === "avatar-picker") {
    titulo.textContent = "Elegir Avatar";
    cuerpo.innerHTML = `
      <div class="preset-avatars-grid">
        <button type="button" class="preset-avatar-card" onclick="seleccionarAvatarUnico(); cerrarModal();">
          ${buildSimpleAvatarSVG()}
          <span>Avatar Único</span>
        </button>
        <label class="preset-avatar-card" for="perfil-galeria-directa">
          <span style="font-size:1.6rem;">🖼️</span>
          <span>Subir Foto</span>
        </label>
      </div>
    `;
  }

  backdrop.classList.remove("hidden");
}

function cerrarModal() {
  const backdrop = document.getElementById("app-modal");
  if (backdrop) backdrop.classList.add("hidden");
}

function buildSimpleAvatarSVG() {
  return `<svg viewBox="0 0 80 80" class="avatar-silhouette-svg" aria-hidden="true">
    <circle cx="40" cy="26" r="12" fill="#ffd9b8" stroke="#262238" stroke-width="2.4"/>
    <circle cx="44" cy="25" r="1.6" fill="#262238"/>
    <path d="M22 68 Q26 44 40 44 Q54 44 58 68 Z" fill="#529bc7" stroke="#262238" stroke-width="2.4"/>
  </svg>`;
}

function seleccionarAvatarUnico() {
  if (!currentUser) return;
  currentUser.avatarTipo = "unico";
  currentUser.avatarFoto = "";
  saveCurrentUser();
  renderPerfil();
  showToast("Avatar único activo");
}

function subirFotoGaleriaDesdeInput(event) {
  const file = event.target.files?.[0];
  if (!file || !currentUser) return;
  const reader = new FileReader();
  reader.onload = () => {
    currentUser.avatarTipo = "foto";
    currentUser.avatarFoto = String(reader.result || "");
    saveCurrentUser();
    cerrarModal();
    renderPerfil();
    showToast("Foto de perfil actualizada");
  };
  reader.readAsDataURL(file);
}

/* ==========================================================================
   VIDEO CON DESVANECIDO Y MOVIMIENTO ESTÉTICO
   ========================================================================== */
function syncRoutineVideoStage(rutina) {
  const stage = document.getElementById("video-fade-stage");
  const videoEl = document.getElementById("routine-video-player");
  const photoEl = document.getElementById("routine-aesthetic-photo");
  const badge = document.getElementById("routine-video-badge");
  const toggleBtn = document.getElementById("btn-toggle-video-mode");

  if (!stage) return;
  stage.classList.add("is-fading");

  setTimeout(() => {
    if (videoEl) {
      videoEl.poster = rutina.imagen || "definicionmuscular.jpeg";
      if (rutina.video && videoEl.getAttribute("src") !== rutina.video) {
        videoEl.setAttribute("src", rutina.video);
        videoEl.load();
        videoEl.play().catch(() => {});
      }
    }
    if (photoEl) {
      photoEl.src = rutina.imagen || "definicionmuscular.jpeg";
      photoEl.alt = rutina.titulo;
    }

    stage.classList.remove("mode-video", "mode-photo");
    stage.classList.add(modoVisualRutina === "video" ? "mode-video" : "mode-photo");

    if (badge) {
      badge.textContent = modoVisualRutina === "video"
        ? `🎬 DESVANECIDO • ${rutina.titulo.toUpperCase()}`
        : `✨ VISTA ESTÉTICA • ${rutina.titulo.toUpperCase()}`;
    }
    if (toggleBtn) {
      toggleBtn.textContent = modoVisualRutina === "video" ? "✨ Modo estético" : "🎬 Ver video";
    }
    stage.classList.remove("is-fading");
  }, 180);
}

function alternarModoVisualRutina() {
  modoVisualRutina = modoVisualRutina === "video" ? "photo" : "video";
  syncRoutineVideoStage(getRutinaActiva());
  showToast(modoVisualRutina === "video" ? "Video con desvanecido activo" : "Vista estética suave activa");
}

/* ==========================================================================
   CRONÓMETRO Y SECCIONES DE EJERCICIOS
   ========================================================================== */
function syncCoachWithActiveRoutine() {
  const rutina = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rutina);
  if (bloqueGuiadoIndex >= ejercicios.length) bloqueGuiadoIndex = 0;
  const actual = ejercicios[bloqueGuiadoIndex] || { nombre: "Ejercicio activo", series: "3x12", seccion: "Tren Superior", cue: "Mantén postura firme." };

  const parsedSeries = parseInt((actual.series || "").split("x")[0], 10);
  totalSeriesBloque = Number.isFinite(parsedSeries) && parsedSeries > 0 ? Math.min(5, parsedSeries) : calcularSeriesAdaptadas();
  if (serieActual > totalSeriesBloque) serieActual = 1;

  const tag = document.getElementById("coach-etiqueta-foco");
  const seriePill = document.getElementById("coach-serie-indicador");
  const ejTitle = document.getElementById("coach-ejercicio-actual");
  const cueEl = document.getElementById("coach-pista-tecnica");
  const progEl = document.getElementById("coach-session-progress");

  if (tag) tag.textContent = cuidadoArticularActual !== "ninguna" ? `Cuidado: ${cuidadoArticularActual}` : `${rutina.titulo} • ${actual.seccion}`;
  if (seriePill) seriePill.textContent = `Serie ${serieActual}/${totalSeriesBloque}`;
  if (ejTitle) ejTitle.textContent = actual.nombre;
  if (cueEl) cueEl.textContent = actual.cue;
  if (progEl) {
    const pct = Math.max(15, Math.min(100, Math.round(((bloqueGuiadoIndex + 1) / Math.max(1, ejercicios.length)) * 100)));
    progEl.style.width = `${pct}%`;
  }
  actualizarDisplayTimer();
}

function actualizarDisplayTimer() {
  const el = document.getElementById("timer-display");
  if (!el) return;
  const mins = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
  const secs = String(timerSeconds % 60).padStart(2, "0");
  el.textContent = `${mins}:${secs}`;
}

function actualizarBotonEntrenarEstado() {
  const btn = document.getElementById("btn-coach-play");
  const label = document.getElementById("btn-coach-play-label");
  if (!btn || !label) return;
  btn.classList.toggle("is-running", timerRunning);
  label.textContent = timerRunning ? "⏸ Pausar" : "▶ Entrenar";
}

function toggleEntrenoGuiado() {
  const faseLabel = document.getElementById("coach-fase-label");
  if (timerRunning) {
    clearInterval(timerInterval);
    timerRunning = false;
    if (faseLabel) faseLabel.textContent = "⏸ En pausa";
    actualizarBotonEntrenarEstado();
    showToast("Cronómetro en pausa");
    return;
  }

  timerRunning = true;
  if (faseLabel) faseLabel.textContent = `🔥 Activo • ${estiloHoyRutina}`;
  actualizarBotonEntrenarEstado();
  playTone(640, 0.1);

  timerInterval = setInterval(() => {
    timerSeconds -= 1;
    actualizarDisplayTimer();
    if (timerSeconds <= 0) {
      playTone(820, 0.14);
      avanzarBloqueGuiado(true);
    }
  }, 1000);
}

function avanzarBloqueGuiado(automatico = false) {
  const rutina = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rutina);
  if (serieActual < totalSeriesBloque) {
    serieActual += 1;
  } else {
    serieActual = 1;
    bloqueGuiadoIndex = (bloqueGuiadoIndex + 1) % Math.max(1, ejercicios.length);
  }
  timerSeconds = calcularSegundosAdaptados();
  syncCoachWithActiveRoutine();
  if (!automatico) showToast("Siguiente bloque listo");
}

function resetEntrenoGuiado() {
  clearInterval(timerInterval);
  timerRunning = false;
  bloqueGuiadoIndex = 0;
  serieActual = 1;
  timerSeconds = calcularSegundosAdaptados();
  const faseLabel = document.getElementById("coach-fase-label");
  if (faseLabel) faseLabel.textContent = "✨ Listo para iniciar";
  actualizarBotonEntrenarEstado();
  syncCoachWithActiveRoutine();
  showToast("Cronómetro reiniciado");
}

function entrenarEjercicioDesdeFila(ejId) {
  const rutina = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rutina);
  const idx = ejercicios.findIndex((e) => e.id === ejId);
  if (idx < 0) return;
  bloqueGuiadoIndex = idx;
  serieActual = 1;
  timerSeconds = calcularSegundosAdaptados();
  syncCoachWithActiveRoutine();
  if (!timerRunning) toggleEntrenoGuiado();
  document.getElementById("live-coach-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
}

function cambiarCuidadoArticular(molestia) {
  cuidadoArticularActual = molestia || "ninguna";
  bloqueGuiadoIndex = 0;
  serieActual = 1;
  renderEntrenos();
  showToast(cuidadoArticularActual === "ninguna" ? "Cuidado articular: sin molestias" : `Cuidado articular activo: ${cuidadoArticularActual}`);
}

function seleccionarRutina(id) {
  if (!currentUser) return;
  currentUser.rutinaActivaId = id;
  bloqueGuiadoIndex = 0;
  serieActual = 1;
  saveCurrentUser();
  renderEntrenos();
  renderInicio();
  showToast("Rutina seleccionada");
}

function toggleEjercicioCompletado(ejId) {
  if (!currentUser) return;
  const idx = currentUser.ejerciciosCompletadosIds.indexOf(ejId);
  if (idx >= 0) {
    currentUser.ejerciciosCompletadosIds.splice(idx, 1);
  } else {
    currentUser.ejerciciosCompletadosIds.push(ejId);
    currentUser.xp += 10;
    playTone(620, 0.08);
  }
  saveCurrentUser();
  renderEntrenos();
  renderPerfil();
}

function completarSesionReal() {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  const rutina = getRutinaActiva();
  const kcalGanadas = rutina.calorias || 250;
  const hoy = getTodayKey();

  currentUser.registroDiario.caloriasQuemadas += kcalGanadas;
  const diaIdx = currentUser.registroDiario.diasSemana.findIndex((d) => !d);
  if (diaIdx >= 0) currentUser.registroDiario.diasSemana[diaIdx] = true;
  else currentUser.registroDiario.diasSemana = [true, false, false, false, false];

  if (currentUser.ultimoDiaEntreno !== hoy) {
    currentUser.racha = (currentUser.racha || 0) + 1;
    currentUser.ultimoDiaEntreno = hoy;
  }

  currentUser.xp += 50;
  currentUser.historialSesiones.unshift({
    fecha: hoy,
    titulo: rutina.titulo,
    calorias: kcalGanadas,
    sensacion: sensacionSeleccionada
  });

  evaluarInsigniasAutomaticas();
  saveCurrentUser();
  renderAll();

  const celeb = document.getElementById("achievement-celebration");
  const sub = document.getElementById("celebration-sub");
  if (sub) sub.textContent = `+50 XP • +${kcalGanadas} kcal • Racha: ${currentUser.racha} días`;
  if (celeb) celeb.classList.remove("hidden");
  playTone(780, 0.2);
}

function seleccionarSensacion(feeling) {
  sensacionSeleccionada = feeling;
  document.querySelectorAll(".feeling-chip").forEach((c) => c.classList.toggle("active", c.dataset.feeling === feeling));
}

function cerrarCelebracion() {
  if (currentUser && currentUser.historialSesiones.length > 0) {
    currentUser.historialSesiones[0].sensacion = sensacionSeleccionada;
    saveCurrentUser();
  }
  document.getElementById("achievement-celebration")?.classList.add("hidden");
  renderPerfil();
}

function renderEntrenos() {
  if (!currentUser) return;
  const rutina = getRutinaActiva();
  const todas = getTodasLasRutinas();
  const nivel = getNivelInfo(currentUser.xp || 0);

  const hoyResumen = document.getElementById("hoy-estado-resumen");
  if (hoyResumen) hoyResumen.textContent = `${estadoHoySentimiento} • ${estiloHoyRutina}`;

  const alertTitle = document.getElementById("standard-alert-title");
  const alertDesc = document.getElementById("standard-alert-desc");
  if (alertTitle) alertTitle.textContent = `🛡️ Nivel ${nivel.nombre} • ${currentUser.objetivo}`;
  if (alertDesc) {
    alertDesc.textContent = cuidadoArticularActual !== "ninguna"
      ? `Adaptado para cuidar ${cuidadoArticularActual} con ritmo ${estiloHoyRutina.toLowerCase()}.`
      : `Ajustado a "${estadoHoySentimiento}" y modalidad "${estiloHoyRutina}".`;
  }

  const grid = document.getElementById("catalogo-rutinas-grid");
  if (grid) {
    grid.innerHTML = todas.slice(0, 3).map((r) => `
      <div class="plan-card ${r.id === rutina.id ? "active-plan" : ""}" onclick="seleccionarRutina('${r.id}')">
        <div class="plan-thumb-wrap">
          <img src="${r.imagen}" alt="${r.titulo}" class="plan-thumb">
        </div>
        <h4>${r.titulo}</h4>
        <span>${r.duracion} • ${r.categoria}</span>
        <button type="button" class="btn-chip">${r.id === rutina.id ? "Activa" : "Elegir"}</button>
      </div>
    `).join("");
  }

  syncRoutineVideoStage(rutina);

  const guideTitle = document.getElementById("starter-guide-title");
  const guideTempo = document.getElementById("starter-guide-tempo");
  const guideDesc = document.getElementById("starter-guide-desc");
  if (guideTitle) guideTitle.textContent = rutina.titulo;
  if (guideTempo) guideTempo.textContent = rutina.ritmo || "Ritmo adaptable";
  if (guideDesc) guideDesc.textContent = rutina.guiaInicio || "";

  document.getElementById("rutina-categoria-tag").textContent = rutina.categoria;
  document.getElementById("plan-activo-titulo").textContent = "Ejercicios por Sección";
  document.getElementById("plan-activo-meta").textContent = `${rutina.titulo} • ${rutina.duracion}`;

  const ejercicios = getEjerciciosMostrados(rutina);
  const hechosCount = ejercicios.filter((e) => currentUser.ejerciciosCompletadosIds.includes(e.id)).length;
  const pillCounter = document.getElementById("contador-ejercicios-pill");
  if (pillCounter) pillCounter.textContent = `${hechosCount}/${ejercicios.length} hechos`;

  const secCont = document.getElementById("secciones-ejercicios-contenedor");
  if (secCont) {
    secCont.innerHTML = SECCIONES_EJERCICIOS.map((secNombre) => {
      const items = ejercicios.filter((e) => e.seccion === secNombre);
      if (!items.length) return "";
      return `
        <div class="exercise-section-group">
          <div class="exercise-section-title">
            <span>${secNombre}</span>
            <span>${items.length}</span>
          </div>
          <ul class="exercise-list">
            ${items.map((ej) => {
              const done = currentUser.ejerciciosCompletadosIds.includes(ej.id);
              const isCurrent = ejercicios[bloqueGuiadoIndex]?.id === ej.id;
              return `
                <li class="${done ? "ex-done" : ""}" style="${isCurrent ? "border-color: rgba(125, 82, 176, 0.5);" : ""}">
                  <button type="button" class="ex-check-btn" onclick="toggleEjercicioCompletado('${ej.id}')">
                    <span>${done ? "✅" : "⬜"} <b>${ej.nombre}</b></span>
                    <span class="series-subbadge">${ej.series}</span>
                  </button>
                  <button type="button" class="btn-chip" onclick="entrenarEjercicioDesdeFila('${ej.id}')">▶</button>
                </li>
              `;
            }).join("")}
          </ul>
        </div>
      `;
    }).join("");
  }

  syncCoachWithActiveRoutine();
}

/* ==========================================================================
   NUTRICIÓN POR MEDIDAS RAZONABLES, CALORÍAS Y AVISOS DE SEGURIDAD/CONDICIÓN
   ========================================================================== */
function estimarNutrientesPorNombre(texto, porcionesEquivalentes) {
  const mult = Math.max(0.2, Number(porcionesEquivalentes) || 1);
  const clean = String(texto || "").toLowerCase();
  const match = ALIMENTOS_PORCION_REF.find((item) => item.clave.some((k) => clean.includes(k))) || ALIMENTOS_PORCION_REF[ALIMENTOS_PORCION_REF.length - 1];
  return {
    referencia: match.nombre,
    kcal: Math.round(match.kcal * mult),
    prot: Math.round(match.prot * mult),
    carb: Math.round(match.carb * mult),
    gras: Math.round(match.gras * mult)
  };
}

function calcularEstimadoComidaDetallado(nombre, cantidadRaw, unidadKey = "porciones", caloriasManualRaw = "") {
  const cleanName = String(nombre || "").trim() || "Comida variada";
  const unidad = UNIDADES_MEDIDA[unidadKey] || UNIDADES_MEDIDA.porciones;
  const cantidad = Math.max(0.5, Number(cantidadRaw) || 1);
  const porcionesEquivalentes = Number((cantidad * unidad.factor).toFixed(2)) || 0.5;

  const base = estimarNutrientesPorNombre(cleanName, porcionesEquivalentes);
  const manualKcal = Number(caloriasManualRaw);
  const tieneKcalManual = Number.isFinite(manualKcal) && manualKcal > 0;

  let kcal = base.kcal;
  let prot = base.prot;
  let carb = base.carb;
  let gras = base.gras;

  if (tieneKcalManual) {
    kcal = Math.round(manualKcal);
    if (base.kcal > 0) {
      const ratio = kcal / base.kcal;
      prot = Math.max(0, Math.round(base.prot * ratio));
      carb = Math.max(0, Math.round(base.carb * ratio));
      gras = Math.max(0, Math.round(base.gras * ratio));
    }
  }

  const avisos = [];
  if (cantidad > unidad.maxRazonable || kcal > 1800) {
    avisos.push(`⚠️ Medida alta (${cantidad} ${unidad.label} / ${kcal} kcal): revisa que sea una cantidad razonable para una toma.`);
  }
  if (prot < 12 && kcal >= 220) {
    avisos.push(`🥩 Poca proteína en este registro (${prot}g): considera sumar huevo, pollo, pescado, atún o frijoles.`);
  }
  if (carb < 10 && kcal >= 250) {
    avisos.push(`🌾 Carbohidratos bajos (${carb}g): si entrenarás hoy, un poco de avena, arroz o fruta aporta energía.`);
  }

  return {
    nombre: cleanName,
    cantidad,
    unidad: unidadKey,
    unidadLabel: unidad.label,
    porciones: porcionesEquivalentes,
    kcal,
    prot,
    carb,
    gras,
    tieneKcalManual,
    avisos
  };
}

function actualizarVistaPreviaComida() {
  const nombre = document.getElementById("input-alimento-texto")?.value || "";
  const cantidad = document.getElementById("input-porciones")?.value || 1;
  const unidad = document.getElementById("select-unidad-medida")?.value || "porciones";
  const kcalManual = document.getElementById("input-calorias-manual")?.value || "";

  const est = calcularEstimadoComidaDetallado(nombre, cantidad, unidad, kcalManual);
  const previewEl = document.getElementById("portion-preview-values");
  const alertEl = document.getElementById("meal-smart-alert");

  if (previewEl) {
    previewEl.textContent = `${est.kcal} kcal • ${est.prot}g Prot • ${est.carb}g Carb • ${est.gras}g Gras (${est.cantidad} ${est.unidadLabel})`;
  }

  if (alertEl) {
    if (nombre.trim() && est.avisos.length > 0) {
      alertEl.textContent = est.avisos.join(" ");
      alertEl.classList.remove("hidden");
    } else {
      alertEl.textContent = "";
      alertEl.classList.add("hidden");
    }
  }
}

function agregarComidaDesdeForm(e) {
  e.preventDefault();
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);

  const tipo = document.getElementById("select-tipo-comida").value;
  const cantidad = Number(document.getElementById("input-porciones").value) || 1;
  const unidad = document.getElementById("select-unidad-medida").value;
  const descripcion = document.getElementById("input-alimento-texto").value.trim();
  const kcalManual = document.getElementById("input-calorias-manual").value;
  if (!descripcion) return;

  const est = calcularEstimadoComidaDetallado(descripcion, cantidad, unidad, kcalManual);

  currentUser.registroDiario.comidas.push({
    id: "meal_" + Date.now(),
    tipo,
    nombre: descripcion,
    cantidad: est.cantidad,
    unidad: est.unidad,
    unidadLabel: est.unidadLabel,
    porciones: est.porciones,
    kcal: est.kcal,
    prot: est.prot,
    carb: est.carb,
    gras: est.gras
  });
  currentUser.xp += 10;

  evaluarInsigniasAutomaticas();
  saveCurrentUser();

  document.getElementById("input-alimento-texto").value = "";
  document.getElementById("input-porciones").value = "1";
  document.getElementById("input-calorias-manual").value = "";
  actualizarVistaPreviaComida();
  renderNutricion();
  renderInicio();
  renderPerfil();

  if (est.avisos.length > 0) {
    showToast(est.avisos[0]);
  } else {
    showToast(`Agregado: ${descripcion} (${est.kcal} kcal)`);
  }
}

function guardarComidaComoFavorita() {
  if (!currentUser) return;
  const tipo = document.getElementById("select-tipo-comida").value;
  const cantidad = Number(document.getElementById("input-porciones").value) || 1;
  const unidad = document.getElementById("select-unidad-medida").value;
  const descripcion = document.getElementById("input-alimento-texto").value.trim();
  if (!descripcion) {
    showToast("Escribe primero el alimento");
    return;
  }
  currentUser.comidasGuardadas.unshift({ nombre: descripcion, cantidad, unidad, tipo });
  currentUser.comidasGuardadas = currentUser.comidasGuardadas.slice(0, 8);
  saveCurrentUser();
  renderNutricion();
  showToast("⭐ Guardada en favoritos");
}

function usarComidaGuardada(index) {
  if (!currentUser) return;
  const fav = currentUser.comidasGuardadas[index];
  if (!fav) return;
  document.getElementById("select-tipo-comida").value = fav.tipo || "Comida";
  document.getElementById("input-porciones").value = fav.cantidad || fav.porciones || 1;
  document.getElementById("select-unidad-medida").value = fav.unidad || "porciones";
  document.getElementById("input-alimento-texto").value = fav.nombre;
  actualizarVistaPreviaComida();
  showToast("Cargada en el formulario");
}

function eliminarComidaRegistro(mealId) {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  currentUser.registroDiario.comidas = currentUser.registroDiario.comidas.filter((c) => c.id !== mealId);
  saveCurrentUser();
  renderNutricion();
  showToast("Comida eliminada");
}

function limpiarRegistroDiaNutricion() {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  currentUser.registroDiario.comidas = [];
  currentUser.registroDiario.vasosAgua = 0;
  currentUser.registroDiario.macrosExtra = { carb: 0, gras: 0 };
  saveCurrentUser();
  renderNutricion();
  showToast("Registro del día limpiado");
}

function registrarRapidoProteina(nombre, prot, kcal) {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  currentUser.registroDiario.comidas.push({
    id: "meal_" + Date.now(),
    tipo: "Snack",
    nombre,
    cantidad: 1,
    unidad: "porciones",
    unidadLabel: "porciones",
    porciones: 1,
    kcal,
    prot,
    carb: 2,
    gras: 3
  });
  evaluarInsigniasAutomaticas();
  saveCurrentUser();
  renderNutricion();
  showToast("+25g proteína registrada");
}

function sumarMacro(tipoMacro, gramos) {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  currentUser.registroDiario.macrosExtra[tipoMacro] = (currentUser.registroDiario.macrosExtra[tipoMacro] || 0) + gramos;
  saveCurrentUser();
  renderNutricion();
  showToast(`+${gramos}g ${tipoMacro === "carb" ? "carbos" : "grasas"}`);
}

function setVasosAgua(n) {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  currentUser.registroDiario.vasosAgua = currentUser.registroDiario.vasosAgua === n ? n - 1 : n;
  evaluarInsigniasAutomaticas();
  saveCurrentUser();
  renderNutricion();
  renderInicio();
  renderPerfil();
}

function renderNutricion() {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  const reg = currentUser.registroDiario;
  const comidas = reg.comidas || [];

  const totalKcal = comidas.reduce((acc, c) => acc + (c.kcal || 0), 0);
  const totalProt = comidas.reduce((acc, c) => acc + (c.prot || 0), 0);
  const totalCarb = comidas.reduce((acc, c) => acc + (c.carb || 0), 0) + (reg.macrosExtra?.carb || 0);
  const totalGras = comidas.reduce((acc, c) => acc + (c.gras || 0), 0) + (reg.macrosExtra?.gras || 0);
  const metaProt = Math.max(70, Math.round((currentUser.peso || 65) * 1.4));
  const metaKcal = 2000;
  const imc = calcularIMC(currentUser.peso, currentUser.altura);

  // Recomendación según condiciones y perfil
  const condEl = document.getElementById("nutri-condition-advice-text");
  const notasCond = [];
  if (imc > 0 && imc < 18.5) {
    notasCond.push("IMC bajo: prioriza comidas completas y consulta orientación profesional antes de restringir porciones.");
  } else if (imc >= 30) {
    notasCond.push("Enfoque gradual: prioriza proteína, verduras y porciones moderadas sin cambios extremos.");
  } else {
    notasCond.push(`Objetivo ${currentUser.objetivo}: distribuye ~${metaProt}g de proteína diaria y mantén buena hidratación.`);
  }
  if (cuidadoArticularActual !== "ninguna") {
    notasCond.push(`Cuidado articular (${cuidadoArticularActual}): acompaña tu recuperación con descanso y agua.`);
  }
  if (condEl) condEl.textContent = notasCond.join(" ");

  const badge = document.getElementById("cal-opinion-badge");
  const tit = document.getElementById("kcal-opinion-titulo");
  const txt = document.getElementById("kcal-opinion-texto");
  const sug = document.getElementById("nutri-sugerencia-alimentos");

  if (comidas.length === 0) {
    badge.textContent = "Sin registro hoy";
    tit.textContent = "Sin comidas registradas hoy";
    txt.textContent = "Agrega tus comidas abajo para calcular tu día.";
    sug.textContent = `💡 Aviso del día: Aún no registras comidas. Meta orientativa de proteína: ~${metaProt}g.`;
  } else {
    badge.textContent = totalKcal > metaKcal ? "Por encima de referencia" : "En seguimiento";
    tit.textContent = `${totalKcal} kcal estimadas hoy`;
    txt.textContent = `Proteína: ${totalProt}g / ~${metaProt}g • Carbos: ${totalCarb}g • Grasas: ${totalGras}g`;
    if (totalProt < Math.round(metaProt * 0.5)) {
      sug.textContent = `🥩 Te falta proteína hoy: llevas ${totalProt}g de ~${metaProt}g. Suma huevo, pollo, atún o frijoles.`;
    } else if (totalCarb < 80) {
      sug.textContent = `🌾 Energía baja en carbohidratos (${totalCarb}g): revisa si necesitas avena, arroz, leguminosas o fruta.`;
    } else if (reg.vasosAgua < 6) {
      sug.textContent = "💧 Recuerda tomar agua a lo largo del día para acompañar tu digestión y entrenos.";
    } else {
      sug.textContent = "✅ Buen balance hoy: mantén porciones moderadas y constancia.";
    }
  }

  const favCount = document.getElementById("saved-meals-count");
  const favBox = document.getElementById("lista-comidas-guardadas");
  if (favCount) favCount.textContent = `${currentUser.comidasGuardadas.length}`;
  if (favBox) {
    favBox.innerHTML = currentUser.comidasGuardadas.map((f, i) => {
      const cant = f.cantidad || f.porciones || 1;
      const uLabel = UNIDADES_MEDIDA[f.unidad]?.label || "porciones";
      return `<button type="button" class="saved-meal-chip" onclick="usarComidaGuardada(${i})">⭐ ${f.nombre} (${cant} ${uLabel})</button>`;
    }).join("");
  }

  const momentos = ["Desayuno", "Comida", "Cena", "Snack"];
  const bucketsEl = document.getElementById("meal-buckets-grid");
  if (bucketsEl) {
    bucketsEl.innerHTML = momentos.map((m) => {
      const sum = comidas.filter((c) => c.tipo === m).reduce((a, b) => a + (b.kcal || 0), 0);
      return `<div class="meal-bucket-box"><span>${m}</span><strong>${sum} kcal</strong></div>`;
    }).join("");
  }

  document.getElementById("meta-proteina-label").textContent = `Meta Prot: ~${metaProt}g`;
  document.getElementById("macro-prot").textContent = `${totalProt}g`;
  document.getElementById("macro-carb").textContent = `${totalCarb}g`;
  document.getElementById("macro-gras").textContent = `${totalGras}g`;
  document.getElementById("bar-prot").style.width = `${Math.min(100, Math.round((totalProt / metaProt) * 100))}%`;
  document.getElementById("bar-carb").style.width = `${Math.min(100, Math.round((totalCarb / 220) * 100))}%`;
  document.getElementById("bar-gras").style.width = `${Math.min(100, Math.round((totalGras / 70) * 100))}%`;

  const vasos = reg.vasosAgua || 0;
  document.getElementById("agua-actual").textContent = String(vasos);
  document.getElementById("agua-litros").textContent = (vasos * 0.25).toFixed(2);
  const cupsGrid = document.getElementById("water-cups-grid");
  if (cupsGrid) {
    cupsGrid.innerHTML = Array.from({ length: 8 }, (_, i) => {
      const num = i + 1;
      return `<button type="button" class="water-cup-btn ${vasos >= num ? "filled" : ""}" onclick="setVasosAgua(${num})" title="Vaso ${num}">💧</button>`;
    }).join("");
  }

  document.getElementById("calorias-actuales").textContent = String(totalKcal);
  document.getElementById("calorias-meta").textContent = String(metaKcal);
  document.getElementById("cal-status-pill").textContent = comidas.length ? `${comidas.length} registro(s) hoy` : "Sin registro hoy";

  const pctRing = Math.min(100, Math.round((totalKcal / metaKcal) * 100));
  const arc = document.getElementById("calorie-arc");
  if (arc) {
    arc.style.background = `conic-gradient(#7d52b0 ${pctRing * 3.6}deg, rgba(157, 137, 220, 0.16) 0deg)`;
  }

  const ul = document.getElementById("lista-comidas");
  if (ul) {
    ul.innerHTML = comidas.length
      ? comidas.map((c) => {
          const cantTxt = c.cantidad ? `${c.cantidad} ${c.unidadLabel || "porciones"}` : `${c.porciones} porción(es)`;
          return `
            <li>
              <div>
                <b>${c.nombre}</b>
                <span class="meal-submeta">${c.tipo} • ${cantTxt} • ${c.prot}g P / ${c.carb}g C / ${c.gras}g G</span>
              </div>
              <div>
                <b>${c.kcal} kcal</b>
                <button type="button" class="btn-del" onclick="eliminarComidaRegistro('${c.id}')">✕</button>
              </div>
            </li>
          `;
        }).join("")
      : `<li style="justify-content:center; color:var(--text-muted);">Aún no has registrado comidas hoy.</li>`;
  }
}

/* ==========================================================================
   INICIO, PERFIL Y MEMBRESÍAS
   ========================================================================== */
function seleccionarVibra(vibra) {
  if (!currentUser) return;
  currentUser.vibraHoy = vibra;
  document.querySelectorAll(".vibe-chip").forEach((c) => c.classList.toggle("active", c.dataset.vibe === vibra));
  saveCurrentUser();
  showToast(`Energía de hoy: ${vibra}`);
}

function completarRetoDiario() {
  if (!currentUser) return;
  const hoy = getTodayKey();
  if (currentUser.retoCumplidoFecha === hoy) {
    showToast("Ya completaste el micro-reto de hoy");
    return;
  }
  currentUser.retoCumplidoFecha = hoy;
  currentUser.xp += 15;
  saveCurrentUser();
  renderInicio();
  renderPerfil();
  playTone(700, 0.12);
  showToast("🎯 Micro-reto cumplido (+15 XP)");
}

function renderInicio() {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  const horaInfo = getInfoHoraDia();
  const nivel = getNivelInfo(currentUser.xp || 0);
  const rutina = getRutinaActiva();

  document.getElementById("header-plan-tag").textContent = `✨ Plan ${currentUser.membresia}`;
  document.getElementById("inicio-nivel-kicker").textContent = `🌱 Nivel: ${nivel.nombre}`;
  document.getElementById("saludo-tiempo-icono").textContent = horaInfo.icono;
  document.getElementById("saludo-tiempo-texto").textContent = horaInfo.saludo;
  document.getElementById("user-name-display").textContent = currentUser.nombre;
  document.getElementById("racha-dias").textContent = String(currentUser.racha || 0);
  document.getElementById("inicio-objetivo-chip").textContent = `🎯 Objetivo: ${currentUser.objetivo}`;
  document.getElementById("hero-rutina-preview").textContent = `${rutina.titulo} • ${rutina.duracion}`;

  document.querySelectorAll(".vibe-chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.vibe === (currentUser.vibraHoy || "✨ Con toda"));
  });

  const hoy = getTodayKey();
  const retoBtn = document.getElementById("btn-completar-reto");
  if (retoBtn) {
    const cumplido = currentUser.retoCumplidoFecha === hoy;
    retoBtn.textContent = cumplido ? "✅ Reto cumplido hoy" : "Marcar cumplido";
    retoBtn.disabled = cumplido;
  }

  const diasArr = currentUser.registroDiario.diasSemana || [false, false, false, false, false];
  const diasHechos = diasArr.filter(Boolean).length;
  const readiness = Math.min(100, 35 + (currentUser.racha || 0) * 8 + (currentUser.registroDiario.vasosAgua || 0) * 4);

  document.getElementById("readiness-score-pill").textContent = `⚡ Listo: ${readiness}/100`;
  document.getElementById("recovery-status-text").textContent = `${nivel.nombre} • ${currentUser.vibraHoy || "✨ Con toda"}`;
  document.getElementById("post-workout-tip").textContent = `${Math.max(250, (currentUser.registroDiario.vasosAgua || 0) * 250)} ml agua • recuperación`;
  document.getElementById("inicio-calorias").textContent = String(currentUser.registroDiario.caloriasQuemadas || 0);
  document.getElementById("dias-completados").textContent = String(diasHechos);
  document.getElementById("barra-dias").style.width = `${Math.min(100, Math.round((diasHechos / 5) * 100))}%`;

  const dots = document.getElementById("week-dots");
  if (dots) {
    const labels = ["D1", "D2", "D3", "D4", "D5"];
    dots.innerHTML = diasArr.map((ok, i) => `<span class="week-dot-pill ${ok ? "done" : ""}">${labels[i]}</span>`).join("");
  }
}

function renderPerfil() {
  if (!currentUser) return;
  const imc = calcularIMC(currentUser.peso, currentUser.altura);
  const nivel = getNivelInfo(currentUser.xp || 0);

  const avatarBox = document.getElementById("perfil-avatar-box");
  if (avatarBox) {
    if (currentUser.avatarTipo === "foto" && currentUser.avatarFoto) {
      avatarBox.innerHTML = `<img src="${currentUser.avatarFoto}" alt="Avatar">`;
    } else {
      avatarBox.innerHTML = buildSimpleAvatarSVG();
    }
  }

  document.getElementById("btn-avatar-unico")?.classList.toggle("active", currentUser.avatarTipo !== "foto");

  document.getElementById("perfil-nombre").textContent = currentUser.nombre;
  document.getElementById("perfil-nivel").textContent = `Nivel: ${nivel.nombre}`;
  document.getElementById("eval-xp-pill").textContent = `${currentUser.xp || 0} XP`;
  document.getElementById("eval-mensaje").textContent = `${nivel.siguiente} • Objetivo: ${currentUser.objetivo}`;
  document.getElementById("barra-nivel").style.width = `${nivel.pct}%`;

  document.getElementById("eval-inicial-texto").textContent = `${currentUser.pesoInicial || currentUser.peso} kg • IMC ${currentUser.imcInicial || imc}`;
  document.getElementById("eval-actual-texto").textContent = `${currentUser.peso} kg • IMC ${imc}`;

  document.getElementById("stat-sexo").textContent = currentUser.sexo === "masculino" ? "Hombre" : "Mujer";
  document.getElementById("stat-peso").textContent = `${currentUser.peso} kg`;
  document.getElementById("stat-altura").textContent = `${currentUser.altura} m`;
  document.getElementById("stat-imc").textContent = String(imc);
  document.getElementById("perfil-membresia-actual").textContent = currentUser.membresia;

  const badgesGrid = document.getElementById("badges-grid");
  document.getElementById("badges-count").textContent = `${currentUser.insignias.length} / ${INSIGNIAS_DEF.length}`;
  if (badgesGrid) {
    badgesGrid.innerHTML = INSIGNIAS_DEF.map((b) => {
      const unlocked = currentUser.insignias.includes(b.id);
      return `
        <div class="badge-item ${unlocked ? "unlocked" : ""}">
          <span class="badge-emoji">${b.emoji}</span>
          <span class="badge-title">${b.titulo}</span>
          <span class="badge-desc">${b.desc}</span>
        </div>
      `;
    }).join("");
  }

  const histPesoEl = document.getElementById("historial-peso-imc");
  if (histPesoEl) {
    const listaP = (currentUser.historialPeso || []).slice(-4).reverse();
    histPesoEl.innerHTML = listaP.map((item) => `
      <div class="history-row">
        <span>${item.fecha} • <b>${item.peso} kg</b></span>
        <span class="history-imc-pill">IMC ${item.imc}</span>
      </div>
    `).join("");
  }

  const histSesEl = document.getElementById("historial-sesiones");
  const totalSesEl = document.getElementById("total-sesiones-hist");
  if (totalSesEl) totalSesEl.textContent = `${currentUser.historialSesiones.length}`;
  if (histSesEl) {
    const listaS = (currentUser.historialSesiones || []).slice(0, 5);
    histSesEl.innerHTML = listaS.length
      ? listaS.map((s) => `
          <div class="history-row">
            <span><b>${s.titulo}</b> (${s.fecha})</span>
            <span class="history-imc-pill">+${s.calorias} kcal • ${s.sensacion || "Fluido"}</span>
          </div>
        `).join("")
      : `<div class="history-row"><span>Aún no has completado sesiones.</span></div>`;
  }
}

function renderMembresias() {
  if (!currentUser) return;
  document.querySelectorAll(".member-card").forEach((card) => {
    const active = card.dataset.planTier === currentUser.membresia;
    card.classList.toggle("active-tier", active);
    const btn = card.querySelector("button");
    if (btn) btn.textContent = active ? "Plan Activo ✓" : "Elegir Plan";
  });
}

function elegirMembresia(plan, precio) {
  if (!currentUser) return;
  currentUser.membresia = plan;
  evaluarInsigniasAutomaticas();
  saveCurrentUser();
  renderMembresias();
  renderInicio();
  renderPerfil();
  playTone(680, 0.14);
  showToast(`Membresía ${plan} (${precio}) activa`);
}

/* ==========================================================================
   SOPORTE Y CONTACTO
   ========================================================================== */
function copiarCorreoSoporte() {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(CONTACTO_SOPORTE.correo).then(() => {
      showToast(`Correo copiado: ${CONTACTO_SOPORTE.correo}`);
    }).catch(() => {
      showToast(CONTACTO_SOPORTE.correo);
    });
  } else {
    showToast(CONTACTO_SOPORTE.correo);
  }
}

function construirMensajeSoporte() {
  const nombre = (document.getElementById("soporte-nombre")?.value || currentUser?.nombre || "Atleta").trim();
  const email = (document.getElementById("soporte-email")?.value || currentUser?.email || "").trim();
  const mensaje = (document.getElementById("soporte-mensaje")?.value || "").trim();
  return { nombre, email, mensaje };
}

function enviarSoportePorCorreo(e) {
  if (e) e.preventDefault();
  const { nombre, email, mensaje } = construirMensajeSoporte();
  if (!mensaje) {
    showToast("Escribe tu mensaje antes de enviar");
    return;
  }
  const subject = encodeURIComponent(`Soporte True Fitness - ${nombre}`);
  const body = encodeURIComponent(`Nombre: ${nombre}\nCorreo: ${email}\nUbicación: ${CONTACTO_SOPORTE.direccion}\n\nMensaje:\n${mensaje}`);
  window.location.href = `mailto:${CONTACTO_SOPORTE.correo}?subject=${subject}&body=${body}`;
  showToast(`Abriendo correo para ${CONTACTO_SOPORTE.correo}`);
}

function enviarSoportePorWhatsApp() {
  const { nombre, email, mensaje } = construirMensajeSoporte();
  const texto = `Hola equipo True Fitness (${CONTACTO_SOPORTE.direccion}), soy ${nombre}${email ? ` (${email})` : ""}. ${mensaje || "Necesito ayuda con mi cuenta o rutina."}`;
  const url = `https://wa.me/${CONTACTO_SOPORTE.whatsappPrincipal}?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  showToast("Abriendo WhatsApp de soporte (+52 784 127 4097)");
}

/* ==========================================================================
   AUTENTICACIÓN Y ARRANQUE
   ========================================================================== */
function cambiarModoAuth(modo) {
  const isReg = modo === "registro";
  document.getElementById("tab-registro").classList.toggle("active", isReg);
  document.getElementById("tab-login").classList.toggle("active", !isReg);
  document.getElementById("form-registro").classList.toggle("hidden", !isReg);
  document.getElementById("form-login").classList.toggle("hidden", isReg);
}

function mostrarAuthScreen() {
  document.getElementById("auth-screen")?.classList.remove("hidden");
}

function ocultarAuthScreen() {
  document.getElementById("auth-screen")?.classList.add("hidden");
}

function cerrarSesionUsuario() {
  clearInterval(timerInterval);
  timerRunning = false;
  actualizarBotonEntrenarEstado();
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  currentUser = null;
  mostrarAuthScreen();
  showToast("Sesión cerrada");
}

function mostrarBienvenidaHora() {
  if (!currentUser) return;
  const overlay = document.getElementById("welcome-time-overlay");
  if (!overlay) return;
  const info = getInfoHoraDia();
  document.getElementById("welcome-celestial-icon").textContent = info.icono;
  document.getElementById("welcome-time-pill").textContent = info.pill;
  document.getElementById("welcome-greeting-title").textContent = `${info.saludo}, ${currentUser.nombre}!`;
  document.getElementById("welcome-greeting-sub").textContent = info.sub;

  const bar = document.getElementById("welcome-progress-bar");
  if (bar) {
    bar.style.width = "0%";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        bar.style.width = "100%";
      });
    });
  }

  overlay.classList.remove("hidden");
  clearTimeout(bienvenidaTimer);
  bienvenidaTimer = setTimeout(() => cerrarBienvenidaHora(), 2300);
}

function cerrarBienvenidaHora() {
  clearTimeout(bienvenidaTimer);
  document.getElementById("welcome-time-overlay")?.classList.add("hidden");
}

function iniciarCarruselInicio() {
  clearInterval(gifSlideInterval);
  const slides = document.querySelectorAll(".gif-slide");
  if (!slides.length) return;
  let idx = 0;
  gifSlideInterval = setInterval(() => {
    slides[idx].classList.remove("is-active");
    idx = (idx + 1) % slides.length;
    slides[idx].classList.add("is-active");
  }, 2800);
}

function iniciarParticulasFondo() {
  const canvas = document.getElementById("canvas-movil");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const resize = () => {
    canvas.width = canvas.offsetWidth || 390;
    canvas.height = canvas.offsetHeight || 780;
  };
  resize();
  window.addEventListener("resize", resize);

  const dots = Array.from({ length: 14 }, (_, i) => ({
    x: (i * 53) % 360 + 15,
    y: (i * 89) % 700 + 20,
    r: (i % 3) + 2,
    vy: 0.22 + (i % 4) * 0.1,
    color: i % 2 === 0 ? "rgba(82, 155, 199, 0.2)" : "rgba(125, 82, 176, 0.18)"
  }));

  function step() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    dots.forEach((d) => {
      d.y -= d.vy;
      if (d.y < -10) d.y = canvas.height + 10;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
      ctx.fillStyle = d.color;
      ctx.fill();
    });
    requestAnimationFrame(step);
  }
  step();
}

function renderAll() {
  renderInicio();
  renderEntrenos();
  renderNutricion();
  renderPerfil();
  renderMembresias();
}

function bindEvents() {
  document.getElementById("form-registro")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("reg-email").value.trim().toLowerCase();
    const users = readUsers();
    if (users.some((u) => u.email === email)) {
      showToast("Ese correo ya está registrado. Inicia sesión.");
      cambiarModoAuth("login");
      return;
    }
    const newUser = createDefaultUserData({
      nombre: document.getElementById("reg-nombre").value,
      email,
      password: document.getElementById("reg-pass").value,
      sexo: document.getElementById("reg-sexo").value,
      edad: document.getElementById("reg-edad").value,
      peso: document.getElementById("reg-peso").value,
      altura: document.getElementById("reg-altura").value,
      objetivo: document.getElementById("reg-objetivo").value
    });
    users.push(newUser);
    writeUsers(users);
    localStorage.setItem(STORAGE_KEYS.SESSION, newUser.id);
    currentUser = newUser;
    ocultarAuthScreen();
    renderAll();
    mostrarBienvenidaHora();
    showToast(`¡Bienvenido, ${currentUser.nombre}!`);
  });

  document.getElementById("form-login")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const pass = document.getElementById("login-pass").value;
    const found = readUsers().find((u) => u.email === email && u.password === pass);
    if (!found) {
      showToast("Correo o contraseña incorrectos");
      return;
    }
    ensureDailyFreshness(found);
    localStorage.setItem(STORAGE_KEYS.SESSION, found.id);
    currentUser = found;
    ocultarAuthScreen();
    renderAll();
    mostrarBienvenidaHora();
    showToast(`Hola de nuevo, ${currentUser.nombre}`);
  });

  document.getElementById("form-ejercicio")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!currentUser) return;
    const nombre = document.getElementById("input-nombre").value.trim();
    const seccion = document.getElementById("input-seccion").value;
    if (!nombre) return;
    const rutina = getRutinaActiva();

    rutina.ejercicios.push({
      nombre,
      series: `${calcularSeriesAdaptadas()}x12`,
      seccion,
      cue: "Ejecuta con técnica limpia y controlada."
    });
    bloqueGuiadoIndex = rutina.ejercicios.length - 1;
    serieActual = 1;
    saveCurrentUser();
    document.getElementById("input-nombre").value = "";
    renderEntrenos();
    showToast(`Agregado a ${seccion}`);
  });

  document.getElementById("form-comida-porciones")?.addEventListener("submit", agregarComidaDesdeForm);
  document.getElementById("input-alimento-texto")?.addEventListener("input", actualizarVistaPreviaComida);
  document.getElementById("input-porciones")?.addEventListener("input", actualizarVistaPreviaComida);
  document.getElementById("input-calorias-manual")?.addEventListener("input", actualizarVistaPreviaComida);
  document.getElementById("form-soporte-contacto")?.addEventListener("submit", enviarSoportePorCorreo);
}

document.addEventListener("DOMContentLoaded", () => {
  syncSoundButton();
  bindEvents();
  iniciarCarruselInicio();
  iniciarParticulasFondo();
  actualizarVistaPreviaComida();

  const sessionId = localStorage.getItem(STORAGE_KEYS.SESSION);
  const users = readUsers();
  if (sessionId) {
    currentUser = users.find((u) => u.id === sessionId) || null;
  }

  setTimeout(() => {
    document.getElementById("splash-screen")?.classList.add("hidden");
    if (currentUser) {
      ensureDailyFreshness(currentUser);
      ocultarAuthScreen();
      renderAll();
      mostrarBienvenidaHora();
    } else {
      mostrarAuthScreen();
    }
  }, 650);
});