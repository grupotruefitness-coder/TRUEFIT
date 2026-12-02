/* ==========================================================================
   TRUE FITNESS — app.js (Lógica mejorada de ejercicios, video y animaciones)
   ========================================================================== */

const STORAGE_KEYS = {
  USERS: "tf_v13_users",
  SESSION: "tf_v13_session",
  SOUND: "tf_v13_sound"
};

const CONTACTO_SOPORTE = {
  direccion: "Papantla, Veracruz, México",
  telefonos: ["+52 784 127 4097", "+52 784 137 4520"],
  whatsappPrincipal: "527841274097",
  whatsappSecundario: "527841374520",
  correo: "grupotruefitness@gmail.com"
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

const CATALOGO_RUTINAS = [
  {
    id: "definicion",
    titulo: "Definición Muscular",
    categoria: "Fuerza",
    duracion: "45 Min.",
    calorias: 260,
    imagen: "pesas2.jpeg",
    video: "video_1.mp4",
    ritmo: "Ritmo 2-1-2",
    guiaInicio: "Comienza con 1 serie de activación ligera y enfócate en controlar cada fase sin impulso.",
    tips: [
      "✅ Mantén postura estable y hombros lejos de las orejas.",
      "✅ Exhala en el esfuerzo y controla el descenso."
    ],
    ejercicios: [
      { nombre: "Curl de bíceps en banco inclinado", series: "3x12", motion: "curl_biceps", cue: "Flexiona codos suavemente y baja sin balancear el torso." },
      { nombre: "Flexión / Empuje de pecho controlado", series: "3x12", motion: "flexion_pecho", cue: "Mantén core firme y empuja desde el pectoral." },
      { nombre: "Sentadilla en copa con pausa", series: "3x12", motion: "sentadilla", cue: "Baja cadera atrás y sube firme por toda la planta." },
      { nombre: "Bisagra de cadera / Peso muerto ligero", series: "3x12", motion: "potencia_cadera", cue: "Lleva la cadera atrás manteniendo espalda neutra." },
      { nombre: "Caminadora / Paso rítmico de cierre", series: "10 min", motion: "caminadora", cue: "Braceo natural y paso constante sobre la banda." }
    ]
  },
  {
    id: "cardio-potencia",
    titulo: "Cardio y Potencia",
    categoria: "Cardio",
    duracion: "35 Min.",
    calorias: 320,
    imagen: "pesas3.jpg",
    video: "video_1.mp4",
    ritmo: "Intervalos 35s / 20s",
    guiaInicio: "Arranca en caminadora a paso cómodo para elevar pulsaciones de forma progresiva.",
    tips: [
      "✅ Respira a un ritmo que te permita sostener la técnica.",
      "✅ Alterna bloques dinámicos con recuperaciones activas."
    ],
    ejercicios: [
      { nombre: "Caminadora / Paso continuo activo", series: "35s", motion: "caminadora", cue: "Mantén torso erguido y zancada ágil sobre la caminadora." },
      { nombre: "Sentadilla dinámica sin impacto", series: "35s", motion: "sentadilla", cue: "Desciende controlado y extiéndete con fluidez." },
      { nombre: "Empuje de pecho y core", series: "35s", motion: "flexion_pecho", cue: "Evita que caiga la cadera durante el empuje." },
      { nombre: "Bisagra explosiva controlada", series: "35s", motion: "potencia_cadera", cue: "Activa glúteos al extender la cadera." },
      { nombre: "Crunch abdominal controlado", series: "35s", motion: "abdomen", cue: "Contrae abdomen sin tirar del cuello." }
    ]
  },
  {
    id: "funcional-total",
    titulo: "Funcional Total",
    categoria: "Funcional",
    duracion: "40 Min.",
    calorias: 240,
    imagen: "pesas4.jpeg",
    video: "video_1.mp4",
    ritmo: "Fluido 3-0-1",
    guiaInicio: "Ideal para movilidad, coordinación y fuerza funcional en todo el cuerpo.",
    tips: [
      "✅ Prioriza el rango cómodo y sin dolor articular.",
      "✅ Descansa 30–45 segundos entre series."
    ],
    ejercicios: [
      { nombre: "Sentadilla a caja / Silla", series: "3x12", motion: "sentadilla", cue: "Toca suave y sube alineando rodillas con puntas." },
      { nombre: "Curl alterno de brazos", series: "3x12", motion: "curl_biceps", cue: "Codos pegados al costado sin balanceo." },
      { nombre: "Elevación y control abdominal", series: "3x15", motion: "abdomen", cue: "Expulsa el aire al contraer el centro." },
      { nombre: "Caminadora / Caminata de recuperación", series: "8 min", motion: "caminadora", cue: "Relaja hombros y mantén ritmo estable." }
    ]
  }
];

const EJERCICIOS_POR_FOCO = {
  "Para abdomen": [
    { nombre: "Crunch abdominal controlado", series: "3x15", motion: "abdomen", cue: "Eleva escápulas con control abdominal." },
    { nombre: "Elevación alterna de piernas", series: "3x12", motion: "abdomen", cue: "Mantén zona lumbar pegada al piso." },
    { nombre: "Caminadora / Paso respiratorio", series: "5 min", motion: "caminadora", cue: "Respira profundo y estabiliza el core." }
  ],
  "Tren superior": [
    { nombre: "Curl de bíceps en banco", series: "3x12", motion: "curl_biceps", cue: "Sube firme y baja en 2 tiempos." },
    { nombre: "Flexión / Empuje de pecho", series: "3x12", motion: "flexion_pecho", cue: "Codos a ~45° y tronco firme." },
    { nombre: "Curl de antebrazo y hombro", series: "3x12", motion: "curl_biceps", cue: "Movimiento limpio sin tirones." }
  ],
  "Pierna y glúteo": [
    { nombre: "Sentadilla profunda controlada", series: "3x12", motion: "sentadilla", cue: "Peso repartido en todo el pie." },
    { nombre: "Bisagra de cadera con carga", series: "3x12", motion: "potencia_cadera", cue: "Siente el estiramiento femoral sin encorvar." },
    { nombre: "Caminadora / Inclinación moderada", series: "8 min", motion: "caminadora", cue: "Impulsa desde glúteo y pantorrilla." }
  ],
  "Cardio": [
    { nombre: "Caminadora / Paso rítmico", series: "12 min", motion: "caminadora", cue: "Ritmo constante y braceo fluido." },
    { nombre: "Sentadilla rítmica de bajo impacto", series: "3x15", motion: "sentadilla", cue: "Fluidez y respiración continua." },
    { nombre: "Caminadora / Enfriamiento", series: "5 min", motion: "caminadora", cue: "Baja intensidad gradualmente." }
  ]
};

const ALTERNATIVAS_ARTICULARES = {
  rodilla: [
    { nombre: "Caminadora / Caminata suave sin inclinación", series: "10 min", motion: "caminadora", cue: "Paso corto y suave para proteger rodillas." },
    { nombre: "Sentadilla corta a silla alta", series: "3x10", motion: "sentadilla", cue: "Rango cómodo sin forzar la rodilla." },
    { nombre: "Curl de brazos sentado", series: "3x12", motion: "curl_biceps", cue: "Trabajo de tren superior sin carga en pierna." }
  ],
  espalda: [
    { nombre: "Caminadora / Paso erguido", series: "10 min", motion: "caminadora", cue: "Postura alta y core activado suavemente." },
    { nombre: "Curl de bíceps con apoyo", series: "3x12", motion: "curl_biceps", cue: "Evita arquear o balancear la espalda." },
    { nombre: "Flexión inclinada (manos elevadas)", series: "3x10", motion: "flexion_pecho", cue: "Menor tensión lumbar al empujar." }
  ],
  muneca: [
    { nombre: "Caminadora / Paso activo", series: "10 min", motion: "caminadora", cue: "Sin apoyo de peso sobre muñecas." },
    { nombre: "Sentadilla libre controlada", series: "3x12", motion: "sentadilla", cue: "Cero presión en muñecas." },
    { nombre: "Bisagra de cadera controlada", series: "3x12", motion: "potencia_cadera", cue: "Sostén neutro sin forzar muñecas." }
  ]
};

const MOTION_META = {
  caminadora: { label: "Caminadora / Paso", cue: "Mantén el torso erguido, braceo natural y pasos constantes sobre la banda." },
  curl_biceps: { label: "Curl / Brazo", cue: "Flexiona los codos suavemente y desciende sin balancear el torso." },
  flexion_pecho: { label: "Flexión / Empuje", cue: "Empuja desde el pecho manteniendo el abdomen firme." },
  potencia_cadera: { label: "Bisagra / Potencia", cue: "Lleva la cadera atrás con espalda neutra y sube firme." },
  sentadilla: { label: "Sentadilla", cue: "Baja la cadera alineando rodillas y sube con control." },
  abdomen: { label: "Abdomen", cue: "Contrae el centro abdominal exhalando suavemente." },
  descanso: { label: "Descanso", cue: "Respira profundo, hidrátate y recupera el ritmo." }
};

const INSIGNIAS_DEF = [
  { id: "primer_paso", emoji: "🌱", titulo: "Primer Paso", desc: "Completa 1 entreno" },
  { id: "constancia_3", emoji: "🔥", titulo: "En Racha", desc: "3 días de racha" },
  { id: "hidratado", emoji: "💧", titulo: "Bien Hidratado", desc: "8 vasos de agua" },
  { id: "porciones_ok", emoji: "🥗", titulo: "Porciones Al Día", desc: "Registra 3 comidas" },
  { id: "foco_pro", emoji: "🎯", titulo: "Versátil", desc: "Prueba varios focos" },
  { id: "plan_activo", emoji: "💎", titulo: "Comprometido", desc: "Elige un plan" }
];

let currentUser = null;
let filtroCategoriaActual = "Todos";
let focoEntrenoActual = "Recomendado";
let cuidadoArticularActual = "ninguna";
let movimientoManualActual = "caminadora";
let velocidadAnimacionActual = 1;
let videoUnavailable = false;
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
    avatarTipo: payload.sexo === "masculino" ? "silueta_masculina" : "silueta_femenina",
    avatarFoto: "",
    membresia: "Básica",
    xp: 0,
    racha: 0,
    ultimoDiaEntreno: null,
    vibraHoy: "✨ Con toda",
    retoCumplidoFecha: null,
    focosProbados: ["Recomendado"],
    insignias: [],
    pesoInicial: peso,
    imcInicial: imc,
    historialPeso: [{ fecha: hoy, peso, imc }],
    rutinaActivaId: "definicion",
    rutinasPersonalizadas: [],
    ejerciciosCompletadosIds: [],
    historialSesiones: [],
    comidasGuardadas: [
      { nombre: "2 huevos con verduras", porciones: 1, tipo: "Desayuno" },
      { nombre: "Pechuga de pollo y arroz", porciones: 1.5, tipo: "Comida" },
      { nombre: "Atún con ensalada", porciones: 1, tipo: "Cena" }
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
  if (!Array.isArray(user.focosProbados)) user.focosProbados = ["Recomendado"];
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
  if (currentUser.focosProbados.length >= 3) desbloquearInsignia("foco_pro");
  if (currentUser.membresia !== "Básica") desbloquearInsignia("plan_activo");
}

function getNivelInfo(xp) {
  if (xp >= 300) return { nombre: "Avanzado", pct: 100, siguiente: "Máximo nivel" };
  if (xp >= 120) return { nombre: "Intermedio", pct: Math.min(95, Math.round(((xp - 120) / 180) * 100)), siguiente: "300 XP para Avanzado" };
  return { nombre: "Principiante", pct: Math.max(8, Math.min(95, Math.round((xp / 120) * 100))), siguiente: "120 XP para Intermedio" };
}

function getTodasLasRutinas() {
  return [...CATALOGO_RUTINAS, ...(currentUser?.rutinasPersonalizadas || [])];
}

function getRutinaActiva() {
  const todas = getTodasLasRutinas();
  return todas.find((r) => r.id === currentUser?.rutinaActivaId) || CATALOGO_RUTINAS[0];
}

function inferirMotionDesdeTexto(nombre, series = "") {
  const lower = `${nombre} ${series}`.toLowerCase();
  if (lower.includes("camin") || lower.includes("trote") || lower.includes("paso") || lower.includes("cardio") || lower.includes("min")) return "caminadora";
  if (lower.includes("sentadilla") || lower.includes("pierna") || lower.includes("gluteo") || lower.includes("glúteo")) return "sentadilla";
  if (lower.includes("pecho") || lower.includes("flexion") || lower.includes("flexión") || lower.includes("empuje")) return "flexion_pecho";
  if (lower.includes("abdomen") || lower.includes("crunch") || lower.includes("core")) return "abdomen";
  if (lower.includes("bisagra") || lower.includes("peso muerto") || lower.includes("cadera")) return "potencia_cadera";
  if (lower.includes("descanso") || lower.includes("pausa")) return "descanso";
  return "curl_biceps";
}

function getEjerciciosMostrados(rutina) {
  let base = [...(rutina.ejercicios || [])];
  if (cuidadoArticularActual !== "ninguna" && ALTERNATIVAS_ARTICULARES[cuidadoArticularActual]) {
    base = [...ALTERNATIVAS_ARTICULARES[cuidadoArticularActual]];
  } else if (focoEntrenoActual !== "Recomendado" && EJERCICIOS_POR_FOCO[focoEntrenoActual]) {
    base = [...EJERCICIOS_POR_FOCO[focoEntrenoActual]];
  }
  if (filtroCategoriaActual !== "Todos" && focoEntrenoActual === "Recomendado" && cuidadoArticularActual === "ninguna") {
    const filtrados = base.filter((e) => {
      const m = e.motion || inferirMotionDesdeTexto(e.nombre, e.series);
      if (filtroCategoriaActual === "Cardio") return m === "caminadora" || e.series.includes("min") || e.series.includes("s");
      if (filtroCategoriaActual === "Funcional") return m === "sentadilla" || m === "abdomen" || m === "potencia_cadera";
      return m === "curl_biceps" || m === "flexion_pecho" || m === "potencia_cadera";
    });
    if (filtrados.length > 0) base = filtrados;
  }
  return base.map((ej, i) => {
    const motion = ej.motion || inferirMotionDesdeTexto(ej.nombre, ej.series);
    return {
      ...ej,
      id: ej.id || `${rutina.id}_${i}_${ej.nombre.slice(0, 8)}`,
      motion,
      cue: ej.cue || MOTION_META[motion]?.cue || "Ejecuta con técnica limpia y controlada."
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
          <input type="text" id="nr-titulo" maxlength="40" placeholder="Ej. Caminadora y Brazos" required>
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
          <input type="text" id="nr-ej1" maxlength="50" placeholder="Ej. Caminadora a ritmo constante" required>
        </div>
        <div class="modal-field">
          <label for="nr-motion">Movimiento animado</label>
          <select id="nr-motion">
            <option value="caminadora">🏃 Caminadora / Paso</option>
            <option value="curl_biceps">💪 Curl / Brazo</option>
            <option value="flexion_pecho">⚡ Flexión / Empuje</option>
            <option value="potencia_cadera">🏋️ Bisagra / Potencia</option>
            <option value="sentadilla">🦵 Sentadilla</option>
            <option value="abdomen">🎯 Abdomen</option>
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
      const motionVal = document.getElementById("nr-motion").value;
      const nueva = {
        id: "custom_" + Date.now(),
        titulo: tituloVal,
        categoria: catVal,
        duracion: "35 Min.",
        calorias: 250,
        imagen: "pesas.jpeg",
        video: "video_1.mp4",
        ritmo: "Ritmo 2-1-2",
        guiaInicio: "Rutina personalizada lista para iniciar con control.",
        tips: ["✅ Calienta 3 minutos antes de subir intensidad.", "✅ Mantén respiración constante."],
        ejercicios: [
          { nombre: ej1Val, series: "3x12", motion: motionVal, cue: MOTION_META[motionVal]?.cue || "Ejecuta con control." }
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
        <button type="button" class="preset-avatar-card" onclick="seleccionarSiluetaAvatar('femenino'); cerrarModal();">
          ${buildSilhouetteSVG("femenino")}
          <span>Silueta Femenina</span>
        </button>
        <button type="button" class="preset-avatar-card" onclick="seleccionarSiluetaAvatar('masculino'); cerrarModal();">
          ${buildSilhouetteSVG("masculino")}
          <span>Silueta Masculina</span>
        </button>
      </div>
      <label class="btn-primary btn-full" for="perfil-galeria-directa" style="cursor:pointer;">🖼️ Subir foto desde galería</label>
    `;
  }

  backdrop.classList.remove("hidden");
}

function cerrarModal() {
  const backdrop = document.getElementById("app-modal");
  if (backdrop) backdrop.classList.add("hidden");
}

function buildSilhouetteSVG(sexo) {
  if (sexo === "masculino") {
    return `<svg viewBox="0 0 80 80" class="avatar-silhouette-svg" aria-hidden="true">
      <circle cx="40" cy="25" r="12" fill="#ffd9b8" stroke="#222036" stroke-width="2.4"/>
      <path d="M27 23 Q30 11 45 12 Q53 13 53 22 Q43 19 34 23 Z" fill="#2c2a4a" stroke="#222036" stroke-width="2"/>
      <path d="M18 68 Q22 44 40 44 Q58 44 62 68 Z" fill="#3a7bd5" stroke="#222036" stroke-width="2.4"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 80 80" class="avatar-silhouette-svg" aria-hidden="true">
    <path d="M25 26 Q25 11 40 11 Q55 11 55 26 L57 44 L23 44 Z" fill="#e45757" stroke="#222036" stroke-width="2.2"/>
    <circle cx="40" cy="26" r="11.5" fill="#ffd9b8" stroke="#222036" stroke-width="2.4"/>
    <path d="M28 24 Q31 13 44 14 Q51 15 51 23 Q42 20 34 24 Z" fill="#e45757" stroke="#222036" stroke-width="2"/>
    <path d="M20 68 Q24 46 40 46 Q56 46 60 68 Z" fill="#4b93bf" stroke="#222036" stroke-width="2.4"/>
  </svg>`;
}

function seleccionarSiluetaAvatar(sexo) {
  if (!currentUser) return;
  currentUser.sexo = sexo;
  currentUser.avatarTipo = sexo === "masculino" ? "silueta_masculina" : "silueta_femenina";
  currentUser.avatarFoto = "";
  saveCurrentUser();
  renderPerfil();
  aplicarMovimientoAnimacion(movimientoManualActual);
  showToast(sexo === "masculino" ? "Silueta masculina activa" : "Silueta femenina activa");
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
   VIDEO + RESPALDO AUTOMÁTICO Y ANIMACIONES VARIABLES DEL ENTRENADOR
   ========================================================================== */
function syncVideoShowcase(rutina) {
  const videoEl = document.getElementById("routine-showcase-video");
  const videoSrc = document.getElementById("routine-video-source");
  const fallbackStage = document.getElementById("video-fallback-stage");
  const fallbackImg = document.getElementById("video-fallback-img");
  const fallbackText = document.getElementById("video-fallback-text");
  const videoBadge = document.getElementById("routine-video-badge");

  if (videoBadge) videoBadge.textContent = `🎬 ${rutina.titulo}`;
  if (fallbackImg) fallbackImg.src = rutina.imagen || "pesas2.jpeg";
  if (fallbackText) {
    const actual = getEjerciciosMostrados(rutina)[bloqueGuiadoIndex] || getEjerciciosMostrados(rutina)[0];
    fallbackText.textContent = `Guía activa: ${actual ? actual.nombre : rutina.titulo}`;
  }

  if (!videoEl || !videoSrc) return;
  const targetVideo = rutina.video || "video_1.mp4";
  if (videoSrc.getAttribute("src") !== targetVideo) {
    videoUnavailable = false;
    videoSrc.setAttribute("src", targetVideo);
    videoEl.classList.remove("is-missing");
    fallbackStage?.classList.remove("is-visible");
    videoEl.load();
    videoEl.play().catch(() => {});
  } else if (videoUnavailable) {
    videoEl.classList.add("is-missing");
    fallbackStage?.classList.add("is-visible");
  }
}

function bindVideoErrorFallback() {
  const videoEl = document.getElementById("routine-showcase-video");
  const videoSrc = document.getElementById("routine-video-source");
  const fallbackStage = document.getElementById("video-fallback-stage");
  if (!videoEl) return;

  const activateFallback = () => {
    videoUnavailable = true;
    videoEl.classList.add("is-missing");
    fallbackStage?.classList.add("is-visible");
  };

  videoEl.addEventListener("error", activateFallback);
  videoSrc?.addEventListener("error", activateFallback);
  setTimeout(() => {
    if (videoEl.readyState === 0) {
      activateFallback();
    }
  }, 1500);
}

function aplicarMovimientoAnimacion(motionKey) {
  const key = MOTION_META[motionKey] ? motionKey : "caminadora";
  movimientoManualActual = key;

  const figRoot = document.getElementById("fig-root");
  const treadmill = document.getElementById("fig-treadmill");
  const caption = document.getElementById("coach-anim-caption");
  const cueEl = document.getElementById("coach-pista-tecnica");

  if (figRoot) {
    const sexoCls = currentUser?.sexo === "masculino" ? "sexo-masculino" : "sexo-femenino";
    figRoot.className = `anim-${key} ${sexoCls}`;
  }
  if (treadmill) {
    treadmill.style.opacity = key === "caminadora" ? "1" : "0";
  }

  document.querySelectorAll(".motion-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.motion === key);
  });

  const meta = MOTION_META[key] || MOTION_META.caminadora;
  if (caption) caption.textContent = meta.label;
  if (cueEl && !timerRunning) cueEl.textContent = meta.cue;
}

function probarMovimientoEspecifico(motionKey) {
  aplicarMovimientoAnimacion(motionKey);
  const meta = MOTION_META[motionKey];
  if (meta) {
    const ejActual = document.getElementById("coach-ejercicio-actual");
    if (ejActual && !timerRunning) ejActual.textContent = meta.label;
    playTone(520, 0.08);
    showToast(`Movimiento: ${meta.label}`);
  }
}

function cambiarVelocidadAnimacion(speed) {
  velocidadAnimacionActual = Number(speed) || 1;
  document.documentElement.style.setProperty("--anim-speed", String(velocidadAnimacionActual));
  document.querySelectorAll(".speed-chip").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.speed) === velocidadAnimacionActual);
  });
  showToast(`Ritmo de animación: ${velocidadAnimacionActual}x`);
}

function syncCoachWithActiveRoutine() {
  const rutina = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rutina);
  if (bloqueGuiadoIndex >= ejercicios.length) bloqueGuiadoIndex = 0;
  const actual = ejercicios[bloqueGuiadoIndex] || { nombre: "Paso rítmico en caminadora", series: "35s", motion: "caminadora", cue: MOTION_META.caminadora.cue };

  const parsedSeries = parseInt((actual.series || "").split("x")[0], 10);
  totalSeriesBloque = Number.isFinite(parsedSeries) && parsedSeries > 0 ? Math.min(5, parsedSeries) : 3;
  if (serieActual > totalSeriesBloque) serieActual = 1;

  const tag = document.getElementById("coach-etiqueta-foco");
  const seriePill = document.getElementById("coach-serie-indicador");
  const ejTitle = document.getElementById("coach-ejercicio-actual");
  const cueEl = document.getElementById("coach-pista-tecnica");
  const progEl = document.getElementById("coach-session-progress");
  const fallbackText = document.getElementById("video-fallback-text");

  if (tag) tag.textContent = cuidadoArticularActual !== "ninguna" ? `Cuidado: ${cuidadoArticularActual}` : (focoEntrenoActual !== "Recomendado" ? focoEntrenoActual : rutina.titulo);
  if (seriePill) seriePill.textContent = `Serie ${serieActual}/${totalSeriesBloque}`;
  if (ejTitle) ejTitle.textContent = actual.nombre;
  if (cueEl) cueEl.textContent = actual.cue || MOTION_META[actual.motion]?.cue || "";
  if (fallbackText) fallbackText.textContent = `Guía activa: ${actual.nombre}`;
  if (progEl) {
    const pct = Math.max(12, Math.min(100, Math.round(((bloqueGuiadoIndex + 1) / Math.max(1, ejercicios.length)) * 100)));
    progEl.style.width = `${pct}%`;
  }

  aplicarMovimientoAnimacion(actual.motion);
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
  if (faseLabel) faseLabel.textContent = "🔥 En movimiento";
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
  timerSeconds = 35;
  syncCoachWithActiveRoutine();
  if (!automatico) showToast("Siguiente bloque listo");
}

function resetEntrenoGuiado() {
  clearInterval(timerInterval);
  timerRunning = false;
  bloqueGuiadoIndex = 0;
  serieActual = 1;
  timerSeconds = 35;
  const faseLabel = document.getElementById("coach-fase-label");
  if (faseLabel) faseLabel.textContent = "✨ Listo para iniciar";
  actualizarBotonEntrenarEstado();
  syncCoachWithActiveRoutine();
  showToast("Cronómetro reiniciado");
}

function entrenarEjercicioDesdeFila(index) {
  const rutina = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rutina);
  if (!ejercicios[index]) return;
  bloqueGuiadoIndex = index;
  serieActual = 1;
  timerSeconds = 35;
  syncCoachWithActiveRoutine();
  if (!timerRunning) toggleEntrenoGuiado();
  document.getElementById("live-coach-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
}

/* ==========================================================================
   RUTINAS, CUIDADO ARTICULAR Y SESIÓN
   ========================================================================== */
function filtrarCategoria(cat) {
  filtroCategoriaActual = cat;
  bloqueGuiadoIndex = 0;
  serieActual = 1;
  document.querySelectorAll(".cat-pill").forEach((p) => p.classList.toggle("active", p.dataset.cat === cat));
  renderEntrenos();
}

function cambiarFocoEntreno(foco) {
  focoEntrenoActual = foco;
  cuidadoArticularActual = "ninguna";
  const sel = document.getElementById("select-molestia-articular");
  if (sel) sel.value = "ninguna";
  document.querySelectorAll(".focus-pill").forEach((p) => p.classList.toggle("active", p.dataset.foco === foco));
  if (currentUser && !currentUser.focosProbados.includes(foco)) {
    currentUser.focosProbados.push(foco);
    evaluarInsigniasAutomaticas();
    saveCurrentUser();
  }
  bloqueGuiadoIndex = 0;
  serieActual = 1;
  renderEntrenos();
  showToast(`Foco: ${foco}`);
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

function iniciarRutinaRapida() {
  cambiarPantalla("entrenos");
  if (!timerRunning) toggleEntrenoGuiado();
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

  const alertTitle = document.getElementById("standard-alert-title");
  const alertDesc = document.getElementById("standard-alert-desc");
  if (alertTitle) alertTitle.textContent = `🛡️ Estándar Activo • ${currentUser.objetivo}`;
  if (alertDesc) {
    alertDesc.textContent = cuidadoArticularActual !== "ninguna"
      ? `Modo seguro activado para cuidar ${cuidadoArticularActual}.`
      : `Rutina "${rutina.titulo}" (${rutina.duracion}) adaptada a tu nivel actual.`;
  }

  const grid = document.getElementById("catalogo-rutinas-grid");
  if (grid) {
    grid.innerHTML = todas.slice(0, 3).map((r) => `
      <div class="plan-card ${r.id === rutina.id ? "active-plan" : ""}" onclick="seleccionarRutina('${r.id}')">
        <div class="plan-thumb-wrap">
          <img src="${r.imagen}" alt="${r.titulo}" class="plan-thumb" onerror="this.src='pesas.jpeg'">
        </div>
        <h4>${r.titulo}</h4>
        <span>${r.duracion} • ${r.categoria}</span>
        <button type="button" class="btn-chip">${r.id === rutina.id ? "Activa" : "Elegir"}</button>
      </div>
    `).join("");
  }

  syncVideoShowcase(rutina);

  const guideTitle = document.getElementById("starter-guide-title");
  const guideTempo = document.getElementById("starter-guide-tempo");
  const guideDesc = document.getElementById("starter-guide-desc");
  const tipsList = document.getElementById("starter-tips-list");
  if (guideTitle) guideTitle.textContent = `Cómo empezar: ${rutina.titulo}`;
  if (guideTempo) guideTempo.textContent = rutina.ritmo || "Ritmo 2-1-2";
  if (guideDesc) guideDesc.textContent = rutina.guiaInicio || "Inicia con movimientos controlados y buena respiración.";
  if (tipsList) {
    tipsList.innerHTML = (rutina.tips || ["✅ Mantén postura firme.", "✅ Hidrátate entre bloques."]).map((t) => `<li>${t}</li>`).join("");
  }

  document.getElementById("rutina-categoria-tag").textContent = rutina.categoria;
  document.getElementById("plan-activo-titulo").textContent = rutina.titulo;
  document.getElementById("plan-activo-meta").textContent = `${rutina.duracion} • ~${rutina.calorias} kcal`;

  const ejercicios = getEjerciciosMostrados(rutina);
  const hechosCount = ejercicios.filter((e) => currentUser.ejerciciosCompletadosIds.includes(e.id)).length;
  const pillCounter = document.getElementById("contador-ejercicios-pill");
  if (pillCounter) pillCounter.textContent = `${hechosCount}/${ejercicios.length} hechos`;

  const lista = document.getElementById("lista-ejercicios");
  if (lista) {
    lista.innerHTML = ejercicios.map((ej, idx) => {
      const done = currentUser.ejerciciosCompletadosIds.includes(ej.id);
      const isCurrent = idx === bloqueGuiadoIndex;
      return `
        <li class="${done ? "ex-done" : ""}" style="${isCurrent ? "border: 1.5px solid rgba(119, 73, 166, 0.45);" : ""}">
          <button type="button" class="ex-check-btn" onclick="toggleEjercicioCompletado('${ej.id}')">
            <span>${done ? "✅" : "⬜"} <b>${ej.nombre}</b></span>
            <span class="series-subbadge">${ej.series}</span>
          </button>
          <button type="button" class="btn-chip" onclick="entrenarEjercicioDesdeFila(${idx})">▶ Entrenar</button>
        </li>
      `;
    }).join("");
  }

  syncCoachWithActiveRoutine();
}

/* ==========================================================================
   NUTRICIÓN Y PORCIONES
   ========================================================================== */
function estimarPorcionTexto(texto, porciones) {
  const mult = Math.max(0.5, Number(porciones) || 1);
  const clean = (texto || "").toLowerCase();
  const match = ALIMENTOS_PORCION_REF.find((item) => item.clave.some((k) => clean.includes(k))) || ALIMENTOS_PORCION_REF[ALIMENTOS_PORCION_REF.length - 1];
  return {
    referencia: match.nombre,
    kcal: Math.round(match.kcal * mult),
    prot: Math.round(match.prot * mult),
    carb: Math.round(match.carb * mult),
    gras: Math.round(match.gras * mult)
  };
}

function actualizarVistaPreviaPorcion() {
  const txt = document.getElementById("input-alimento-texto")?.value || "";
  const porc = document.getElementById("input-porciones")?.value || 1;
  const est = estimarPorcionTexto(txt, porc);
  const box = document.getElementById("portion-preview-values");
  if (box) box.textContent = `${est.kcal} kcal • ${est.prot}g Prot • ${est.carb}g Carb • ${est.gras}g Gras`;
}

function agregarComidaDesdeForm(e) {
  e.preventDefault();
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);

  const tipo = document.getElementById("select-tipo-comida").value;
  const porciones = Number(document.getElementById("input-porciones").value) || 1;
  const descripcion = document.getElementById("input-alimento-texto").value.trim();
  if (!descripcion) return;

  const est = estimarPorcionTexto(descripcion, porciones);
  currentUser.registroDiario.comidas.push({
    id: "meal_" + Date.now(),
    tipo,
    nombre: descripcion,
    porciones,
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
  actualizarVistaPreviaPorcion();
  renderNutricion();
  renderInicio();
  renderPerfil();
  showToast(`Agregado: ${descripcion} (${est.kcal} kcal)`);
}

function guardarComidaComoFavorita() {
  if (!currentUser) return;
  const tipo = document.getElementById("select-tipo-comida").value;
  const porciones = Number(document.getElementById("input-porciones").value) || 1;
  const descripcion = document.getElementById("input-alimento-texto").value.trim();
  if (!descripcion) {
    showToast("Escribe primero el alimento");
    return;
  }
  currentUser.comidasGuardadas.unshift({ nombre: descripcion, porciones, tipo });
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
  document.getElementById("input-porciones").value = fav.porciones || 1;
  document.getElementById("input-alimento-texto").value = fav.nombre;
  actualizarVistaPreviaPorcion();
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

  const badge = document.getElementById("cal-opinion-badge");
  const tit = document.getElementById("kcal-opinion-titulo");
  const txt = document.getElementById("kcal-opinion-texto");
  const sug = document.getElementById("nutri-sugerencia-alimentos");

  if (comidas.length === 0) {
    badge.textContent = "Sin registro hoy";
    tit.textContent = "Sin comidas registradas hoy";
    txt.textContent = "Agrega tus porciones abajo para calcular tu día.";
    sug.textContent = "💡 Qué te falta hoy: Registra tu primera comida para analizar energía y proteína.";
  } else {
    badge.textContent = totalKcal > metaKcal ? "Por encima de referencia" : "En seguimiento";
    tit.textContent = `${totalKcal} kcal estimadas hoy`;
    txt.textContent = `Proteína: ${totalProt}g / ~${metaProt}g • Carbos: ${totalCarb}g • Grasas: ${totalGras}g`;
    if (totalProt < metaProt * 0.6) {
      sug.textContent = "💡 Qué te falta hoy: Suma una porción de proteína (pollo, huevo, atún o frijoles).";
    } else if (reg.vasosAgua < 6) {
      sug.textContent = "💡 Qué te falta hoy: Completa más vasos de agua y verduras frescas.";
    } else {
      sug.textContent = "💡 Vas por buen camino: mantén porciones moderadas y buena hidratación.";
    }
  }

  const favCount = document.getElementById("saved-meals-count");
  const favBox = document.getElementById("lista-comidas-guardadas");
  if (favCount) favCount.textContent = `${currentUser.comidasGuardadas.length}`;
  if (favBox) {
    favBox.innerHTML = currentUser.comidasGuardadas.map((f, i) => `
      <button type="button" class="saved-meal-chip" onclick="usarComidaGuardada(${i})">⭐ ${f.nombre} (${f.porciones}p)</button>
    `).join("");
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
    arc.style.background = `conic-gradient(#7749a6 ${pctRing * 3.6}deg, rgba(149, 128, 212, 0.16) 0deg)`;
  }

  const ul = document.getElementById("lista-comidas");
  if (ul) {
    ul.innerHTML = comidas.length
      ? comidas.map((c) => `
          <li>
            <div>
              <b>${c.nombre}</b>
              <span class="meal-submeta">${c.tipo} • ${c.porciones} porción(es) • ${c.prot}g P / ${c.carb}g C / ${c.gras}g G</span>
            </div>
            <div>
              <b>${c.kcal} kcal</b>
              <button type="button" class="btn-del" onclick="eliminarComidaRegistro('${c.id}')">✕</button>
            </div>
          </li>
        `).join("")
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
      avatarBox.innerHTML = buildSilhouetteSVG(currentUser.sexo);
    }
  }

  document.getElementById("btn-sil-fem")?.classList.toggle("active", currentUser.sexo === "femenino" && currentUser.avatarTipo !== "foto");
  document.getElementById("btn-sil-masc")?.classList.toggle("active", currentUser.sexo === "masculino" && currentUser.avatarTipo !== "foto");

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
    vy: 0.25 + (i % 4) * 0.12,
    color: i % 2 === 0 ? "rgba(75, 147, 191, 0.22)" : "rgba(119, 73, 166, 0.2)"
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
  bindVideoErrorFallback();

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
    const series = document.getElementById("input-series").value.trim() || "3x12";
    if (!nombre) return;
    const rutina = getRutinaActiva();
    const motion = inferirMotionDesdeTexto(nombre, series);

    rutina.ejercicios.push({ nombre, series, motion, cue: MOTION_META[motion]?.cue || "Ejecuta con control." });
    bloqueGuiadoIndex = rutina.ejercicios.length - 1;
    serieActual = 1;
    saveCurrentUser();
    document.getElementById("input-nombre").value = "";
    document.getElementById("input-series").value = "";
    renderEntrenos();
    showToast(`Ejercicio agregado (${MOTION_META[motion]?.label || motion})`);
  });

  document.getElementById("form-comida-porciones")?.addEventListener("submit", agregarComidaDesdeForm);
  document.getElementById("input-alimento-texto")?.addEventListener("input", actualizarVistaPreviaPorcion);
  document.getElementById("input-porciones")?.addEventListener("input", actualizarVistaPreviaPorcion);
  document.getElementById("form-soporte-contacto")?.addEventListener("submit", enviarSoportePorCorreo);
}

document.addEventListener("DOMContentLoaded", () => {
  syncSoundButton();
  bindEvents();
  iniciarCarruselInicio();
  iniciarParticulasFondo();
  actualizarVistaPreviaPorcion();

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