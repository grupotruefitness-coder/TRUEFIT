/* ==========================================================================
   TRUE FITNESS — app.js (Supabase PostgreSQL + IndexedDB + Membresías + Sonidos)
   ========================================================================== */

const STORAGE_KEYS = {
  USERS: "tf_v18_users",
  SESSION: "tf_v18_session",
  SOUND: "tf_v18_sound",
  SOUND_PREFS: "tf_v18_sound_prefs",
  SUPABASE_CFG: "tf_v18_supabase_config"
};

const DB_CONFIG = {
  name: "TrueFitnessDB",
  version: 1,
  storeUsers: "usuarios",
  storeProgressPhotos: "fotos_progreso"
};

const SUPABASE_TABLE_USERS = "tf_usuarios";

const NIVEL_PLAN = {
  "Básica": 1,
  "Medio": 2,
  "Premium": 3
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

const SECCIONES_EJERCICIOS = ["Activación y Base", "Bloque Principal", "Cierre y Control"];

const CATALOGO_RUTINAS = [
  {
    id: "definicion",
    titulo: "Definición Muscular",
    categoria: "Fuerza",
    proposito: "Tono limpio y control muscular progresivo",
    duracion: "45 Min.",
    calorias: 260,
    imagen: "definicionmuscular.jpeg",
    video: "video_1.mp4",
    ritmo: "Control y tono",
    guiaInicio: "Enfocada en técnica limpia, control excéntrico y tono muscular sin prisa.",
    ejercicios: [
      {
        id: "def_1",
        nombre: "Movilidad escapular y press suave",
        repsBase: "12-15 reps",
        segundosTrabajo: 30,
        segundosDescanso: 15,
        seccion: "Activación y Base",
        icon: "🌀",
        videoEjercicio: "",
        cue: "Activa hombros y pecho con recorrido corto y fluido."
      },
      {
        id: "def_2",
        nombre: "Remo o jalón controlado al pecho",
        repsBase: "10-12 reps",
        segundosTrabajo: 40,
        segundosDescanso: 20,
        seccion: "Bloque Principal",
        icon: "🏋️",
        videoEjercicio: "",
        cue: "Junta escápulas al final y regresa en 2-3 segundos."
      },
      {
        id: "def_3",
        nombre: "Sentadilla en copa o prensa",
        repsBase: "10-12 reps",
        segundosTrabajo: 40,
        segundosDescanso: 20,
        seccion: "Bloque Principal",
        icon: "🦵",
        videoEjercicio: "",
        cue: "Baja estable hasta un rango cómodo y sube firme."
      },
      {
        id: "def_4",
        nombre: "Elevación de cadera isométrica",
        repsBase: "12-15 reps",
        segundosTrabajo: 30,
        segundosDescanso: 15,
        seccion: "Cierre y Control",
        icon: "🧘",
        videoEjercicio: "",
        cue: "Sostén 1 segundo arriba y controla la bajada."
      }
    ]
  },
  {
    id: "fuerza",
    titulo: "Fuerza y Potencia",
    categoria: "Fuerza",
    proposito: "Firmeza, empuje sólido y estabilidad articular",
    duracion: "40 Min.",
    calorias: 290,
    imagen: "fuerzapotencia.jpeg",
    video: "video_2.mp4",
    ritmo: "Fuerza progresiva",
    guiaInicio: "Diseñada para construir fuerza base con series firmes y descansos completos.",
    ejercicios: [
      {
        id: "fue_1",
        nombre: "Plancha frontal y activación de core",
        repsBase: "20-30 seg",
        segundosTrabajo: 30,
        segundosDescanso: 15,
        seccion: "Activación y Base",
        icon: "🛡️",
        videoEjercicio: "",
        cue: "Mantén abdomen firme y cadera alineada sin hundir."
      },
      {
        id: "fue_2",
        nombre: "Press de empuje / Flexión firme",
        repsBase: "8-10 reps",
        segundosTrabajo: 40,
        segundosDescanso: 25,
        seccion: "Bloque Principal",
        icon: "💪",
        videoEjercicio: "",
        cue: "Aplica fuerza estable al subir y cuida la muñeca."
      },
      {
        id: "fue_3",
        nombre: "Peso muerto rumano o desplante estable",
        repsBase: "8-10 reps",
        segundosTrabajo: 40,
        segundosDescanso: 25,
        seccion: "Bloque Principal",
        icon: "⚡",
        videoEjercicio: "",
        cue: "Espalda neutra y cadera atrás con control total."
      },
      {
        id: "fue_4",
        nombre: "Respiración y descarga de tensión",
        repsBase: "4-6 ciclos",
        segundosTrabajo: 25,
        segundosDescanso: 15,
        seccion: "Cierre y Control",
        icon: "🌿",
        videoEjercicio: "",
        cue: "Baja pulsaciones con exhalaciones largas."
      }
    ]
  },
  {
    id: "fullbody",
    titulo: "Fullbody",
    categoria: "Cardio",
    proposito: "Resistencia general, ritmo continuo y gasto calórico",
    duracion: "35 Min.",
    calorias: 320,
    imagen: "fullbody.jpeg",
    video: "video_3.mp4",
    ritmo: "Cuerpo completo",
    guiaInicio: "Combina movimientos de cuerpo entero y ritmo aeróbico adaptado a tu nivel.",
    ejercicios: [
      {
        id: "ful_1",
        nombre: "Paso rítmico y braceo coordinado",
        repsBase: "30 seg",
        segundosTrabajo: 30,
        segundosDescanso: 15,
        seccion: "Activación y Base",
        icon: "🚶",
        videoEjercicio: "",
        cue: "Aumenta el ritmo poco a poco y coordina brazos."
      },
      {
        id: "ful_2",
        nombre: "Sentadilla con empuje de brazos",
        repsBase: "12 reps",
        segundosTrabajo: 40,
        segundosDescanso: 20,
        seccion: "Bloque Principal",
        icon: "🔥",
        videoEjercicio: "",
        cue: "Conecta pierna y torso en un movimiento continuo."
      },
      {
        id: "ful_3",
        nombre: "Escaladores o caminadora a ritmo vivo",
        repsBase: "35 seg",
        segundosTrabajo: 35,
        segundosDescanso: 20,
        seccion: "Bloque Principal",
        icon: "🏃",
        videoEjercicio: "",
        cue: "Mantén respiración controlada sin perder postura."
      },
      {
        id: "ful_4",
        nombre: "Caminata suave y estiramiento final",
        repsBase: "30 seg",
        segundosTrabajo: 30,
        segundosDescanso: 15,
        seccion: "Cierre y Control",
        icon: "✨",
        videoEjercicio: "",
        cue: "Acompaña la vuelta a la calma de forma suave."
      }
    ]
  }
];

const ALTERNATIVAS_ARTICULARES = {
  rodilla: [
    { id: "art_rod_1", nombre: "Trabajo de torso y hombros sentado", repsBase: "12 reps", segundosTrabajo: 35, segundosDescanso: 20, seccion: "Bloque Principal", icon: "💪", videoEjercicio: "", cue: "Sin impacto ni carga en las rodillas." },
    { id: "art_rod_2", nombre: "Caminadora plana a paso cómodo", repsBase: "30 seg", segundosTrabajo: 30, segundosDescanso: 20, seccion: "Cierre y Control", icon: "🚶", videoEjercicio: "", cue: "Sin inclinación y con zancada corta." }
  ],
  espalda: [
    { id: "art_esp_1", nombre: "Press o curl con apoyo estable", repsBase: "12 reps", segundosTrabajo: 35, segundosDescanso: 20, seccion: "Bloque Principal", icon: "🧘", videoEjercicio: "", cue: "Mantén postura erguida sin forzar la zona lumbar." },
    { id: "art_esp_2", nombre: "Paso suave con postura neutra", repsBase: "30 seg", segundosTrabajo: 30, segundosDescanso: 20, seccion: "Cierre y Control", icon: "🌿", cue: "Evita inclinarte hacia adelante." }
  ],
  muneca: [
    { id: "art_mun_1", nombre: "Sentadilla libre sin apoyo en manos", repsBase: "12 reps", segundosTrabajo: 35, segundosDescanso: 20, seccion: "Bloque Principal", icon: "🦵", videoEjercicio: "", cue: "Cero presión en las muñecas." },
    { id: "art_mun_2", nombre: "Caminata constante con manos libres", repsBase: "30 seg", segundosTrabajo: 30, segundosDescanso: 20, seccion: "Cierre y Control", icon: "🏃", cue: "Relaja antebrazos y muñecas." }
  ]
};

const INSIGNIAS_DEF = [
  { id: "primer_paso", emoji: "🌱", titulo: "Primer Paso", desc: "Completa un entreno" },
  { id: "constancia_3", emoji: "🔥", titulo: "En Racha", desc: "Tres días de racha" },
  { id: "hidratado", emoji: "💧", titulo: "Bien Hidratado", desc: "Ocho vasos de agua" },
  { id: "porciones_ok", emoji: "🥗", titulo: "Porciones Al Día", desc: "Registra tres comidas" },
  { id: "foco_pro", emoji: "🎯", titulo: "Constante", desc: "Confirma una rutina" },
  { id: "plan_activo", emoji: "💎", titulo: "Comprometido", desc: "Elige un plan" }
];

let currentUser = null;
let dbInstance = null;
let supabaseClient = null;
let supabaseConnected = false;
let cameraMediaStream = null;
let stepSensorActive = false;
let lastStepPeak = 0;

let cuidadoArticularActual = "ninguna";
let estiloHoyRutina = "Equilibrada";
let descansoExtraSegundos = 0;
let notaEnfoqueMedio = "Mantener técnica limpia y respiración constante";
let soundEnabled = localStorage.getItem(STORAGE_KEYS.SOUND) !== "false";

let soundPrefs = (() => {
  try {
    return Object.assign(
      { estilo: "energico", volumen: 0.08, avisarDescanso: true, avisarCambioRutina: true },
      JSON.parse(localStorage.getItem(STORAGE_KEYS.SOUND_PREFS) || "{}")
    );
  } catch (_) {
    return { estilo: "energico", volumen: 0.08, avisarDescanso: true, avisarCambioRutina: true };
  }
})();

let timerInterval = null;
let timerSeconds = 30;
let timerTotalBloque = 30;
let timerRunning = false;
let esFaseDescanso = false;
let rutinaConfirmadaEnVentana = false;
let ejercicioActualIdx = 0;
let sensacionSeleccionada = "Fluido";
let bienvenidaTimer = null;
let gifSlideInterval = null;
let bgCanvasFrame = null;

/* ==========================================================================
   ANIMACIÓN DE FONDO MORADO (SOLO VISUAL, SIN TEXTO)
   ========================================================================== */
function iniciarAnimacionFondoMorado() {
  if (bgCanvasFrame) cancelAnimationFrame(bgCanvasFrame);
  const canvas = document.getElementById("canvas-movil");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const particulas = Array.from({ length: 18 }, (_, i) => ({
    x: (i * 53) % 420,
    y: (i * 89) % 760,
    r: 3 + (i % 5) * 1.4,
    vy: 0.35 + (i % 4) * 0.18,
    phase: i * 0.7
  }));

  let t = 0;

  function resize() {
    const parent = canvas.parentElement;
    if (!parent) return;
    canvas.width = parent.clientWidth || 420;
    canvas.height = parent.clientHeight || window.innerHeight;
  }

  resize();
  window.addEventListener("resize", resize);

  function frame() {
    t += 0.022;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Ondas moradas suaves
    for (let w = 0; w < 2; w++) {
      ctx.beginPath();
      const baseY = canvas.height * (0.28 + w * 0.42);
      for (let x = 0; x <= canvas.width; x += 12) {
        const y = baseY + Math.sin(x * 0.018 + t + w * 1.8) * 24 + Math.cos(x * 0.009 - t * 0.7) * 12;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = w === 0 ? "rgba(139, 92, 246, 0.22)" : "rgba(192, 132, 252, 0.24)";
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }

    // Destellos morados ascendentes
    for (const p of particulas) {
      p.y -= p.vy;
      p.x += Math.sin(t + p.phase) * 0.45;
      if (p.y < -15) {
        p.y = canvas.height + 15;
        p.x = Math.random() * canvas.width;
      }

      const grad = ctx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, p.r * 2.4);
      grad.addColorStop(0, "rgba(147, 51, 234, 0.42)");
      grad.addColorStop(1, "rgba(147, 51, 234, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 2.4, 0, Math.PI * 2);
      ctx.fill();
    }

    bgCanvasFrame = requestAnimationFrame(frame);
  }

  frame();
}

/* ==========================================================================
   SEGURIDAD DE CONTRASEÑAS Y MEMBRESÍAS
   ========================================================================== */
function getPlanActualUsuario() {
  const plan = currentUser?.membresia;
  return NIVEL_PLAN[plan] ? plan : "Básica";
}

function tienePermisoPlan(planMinimo = "Básica") {
  return (NIVEL_PLAN[getPlanActualUsuario()] || 1) >= (NIVEL_PLAN[planMinimo] || 1);
}

function solicitarCambioDePlan(planSugerido, motivo = "") {
  if (motivo) showToast(`${motivo} (Plan sugerido: ${planSugerido})`);
  cambiarPantalla("membresias");
  renderMembresias();
}

function hashFallbackSimple(texto) {
  let h = 2166136261;
  for (let i = 0; i < texto.length; i++) {
    h ^= texto.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return "fb_" + (h >>> 0).toString(16);
}

async function hashearPassword(passwordPlano) {
  const limpio = String(passwordPlano || "");
  if (!limpio) return "";
  if (limpio.startsWith("sha256_") || limpio.startsWith("fb_")) return limpio;

  try {
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      const data = new TextEncoder().encode(limpio);
      const digest = await window.crypto.subtle.digest("SHA-256", data);
      const hex = Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
      return "sha256_" + hex;
    }
  } catch (_) {}

  return hashFallbackSimple(limpio);
}

async function verificarPasswordUsuario(user, passwordIngresado) {
  if (!user || !user.password) return true;
  const ingresado = String(passwordIngresado || "");
  if (user.password.startsWith("sha256_") || user.password.startsWith("fb_")) {
    const hashIngresado = await hashearPassword(ingresado);
    return user.password === hashIngresado;
  }
  return user.password === ingresado;
}

function limpiarRecursosActivosAlSalir() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  timerRunning = false;

  if (stepSensorActive) {
    stepSensorActive = false;
    window.removeEventListener("devicemotion", handleMotionStep);
    const btnSensor = document.getElementById("btn-sensor-pasos");
    if (btnSensor && currentUser?.membresia === "Premium") {
      btnSensor.textContent = "📱 Activar Auto";
    }
  }

  detenerCamaraProgreso();
}

/* ==========================================================================
   BASE DE DATOS: IndexedDB LOCAL + SUPABASE POSTGRESQL
   ========================================================================== */
function abrirBaseDeDatos() {
  return new Promise((resolve) => {
    if (dbInstance) return resolve(dbInstance);
    if (!("indexedDB" in window)) return resolve(null);

    const req = indexedDB.open(DB_CONFIG.name, DB_CONFIG.version);
    req.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(DB_CONFIG.storeUsers)) {
        db.createObjectStore(DB_CONFIG.storeUsers, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(DB_CONFIG.storeProgressPhotos)) {
        const photoStore = db.createObjectStore(DB_CONFIG.storeProgressPhotos, { keyPath: "id" });
        photoStore.createIndex("userId", "userId", { unique: false });
      }
    };
    req.onsuccess = () => {
      dbInstance = req.result;
      resolve(dbInstance);
    };
    req.onerror = () => resolve(null);
  });
}

async function guardarUsuarioIndexedDB(user) {
  try {
    const db = await abrirBaseDeDatos();
    if (!db || !user) return;
    await new Promise((resolve) => {
      const tx = db.transaction(DB_CONFIG.storeUsers, "readwrite");
      tx.objectStore(DB_CONFIG.storeUsers).put(user);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch (_) {}
}

async function obtenerTodosUsuariosIndexedDB() {
  try {
    const db = await abrirBaseDeDatos();
    if (!db) return [];
    return await new Promise((resolve) => {
      const tx = db.transaction(DB_CONFIG.storeUsers, "readonly");
      const req = tx.objectStore(DB_CONFIG.storeUsers).getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  } catch (_) {
    return [];
  }
}

async function obtenerUsuarioPorIdIndexedDB(userId) {
  try {
    const db = await abrirBaseDeDatos();
    if (!db || !userId) return null;
    return await new Promise((resolve) => {
      const tx = db.transaction(DB_CONFIG.storeUsers, "readonly");
      const req = tx.objectStore(DB_CONFIG.storeUsers).get(userId);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch (_) {
    return null;
  }
}

async function guardarFotoProgresoEnDB(userId, dataUrl, fecha) {
  const db = await abrirBaseDeDatos();
  if (!db) return;
  return new Promise((resolve) => {
    const tx = db.transaction(DB_CONFIG.storeProgressPhotos, "readwrite");
    tx.objectStore(DB_CONFIG.storeProgressPhotos).put({
      id: "photo_" + Date.now(),
      userId,
      fecha,
      imageData: dataUrl
    });
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => resolve(false);
  });
}

async function obtenerFotosProgresoDeDB(userId) {
  const db = await abrirBaseDeDatos();
  if (!db || !userId) return [];
  return new Promise((resolve) => {
    const tx = db.transaction(DB_CONFIG.storeProgressPhotos, "readonly");
    const idx = tx.objectStore(DB_CONFIG.storeProgressPhotos).index("userId");
    const req = idx.getAll(userId);
    req.onsuccess = () => {
      const items = (req.result || []).sort((a, b) => b.id.localeCompare(a.id));
      resolve(items);
    };
    req.onerror = () => resolve([]);
  });
}

async function eliminarFotoProgresoDeDB(photoId) {
  const db = await abrirBaseDeDatos();
  if (!db || !photoId) return;
  return new Promise((resolve) => {
    const tx = db.transaction(DB_CONFIG.storeProgressPhotos, "readwrite");
    tx.objectStore(DB_CONFIG.storeProgressPhotos).delete(photoId);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => resolve(false);
  });
}

function getConfigSupabaseActiva() {
  const fileCfg = window.TRUE_FITNESS_SUPABASE_CONFIG;
  const hasFileCfg = fileCfg
    && fileCfg.url
    && fileCfg.anonKey
    && !String(fileCfg.url).includes("TU_")
    && !String(fileCfg.url).includes("PEGA_AQUI")
    && !String(fileCfg.anonKey).startsWith("TU_")
    && !String(fileCfg.anonKey).startsWith("PEGA_AQUI");

  if (hasFileCfg) return fileCfg;

  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SUPABASE_CFG);
    if (!raw) return null;
    const localCfg = JSON.parse(raw);
    if (localCfg && localCfg.url && localCfg.anonKey) return localCfg;
  } catch (_) {}
  return null;
}

function initSupabaseSiConfigurado() {
  try {
    const cfg = getConfigSupabaseActiva();
    if (!cfg || !window.supabase || typeof window.supabase.createClient !== "function") {
      supabaseClient = null;
      supabaseConnected = false;
      actualizarEtiquetaSupabase();
      return;
    }

    supabaseClient = window.supabase.createClient(String(cfg.url).trim(), String(cfg.anonKey).trim());
    supabaseConnected = true;
    actualizarEtiquetaSupabase();
    if (currentUser) sincronizarUsuarioConSupabase(currentUser);
  } catch (_) {
    supabaseClient = null;
    supabaseConnected = false;
    actualizarEtiquetaSupabase();
  }
}

async function sincronizarUsuarioConSupabase(user) {
  if (!supabaseConnected || !supabaseClient || !user) return;
  try {
    await supabaseClient
      .from(SUPABASE_TABLE_USERS)
      .upsert(
        {
          id: user.id,
          email: user.email,
          datos: user,
          updated_at: new Date().toISOString()
        },
        { onConflict: "id" }
      );
  } catch (_) {}
}

async function buscarUsuarioEnSupabasePorEmail(email) {
  if (!supabaseConnected || !supabaseClient || !email) return null;
  try {
    const { data, error } = await supabaseClient
      .from(SUPABASE_TABLE_USERS)
      .select("datos")
      .eq("email", email.trim().toLowerCase())
      .limit(1);
    if (error || !data || !data.length) return null;
    return data[0].datos || null;
  } catch (_) {
    return null;
  }
}

function actualizarEtiquetaSupabase() {
  const lbl = document.getElementById("supabase-status-label");
  if (lbl) lbl.textContent = supabaseConnected ? "Supabase ✓" : "IndexedDB";
  const tag = document.getElementById("header-plan-tag");
  if (tag && currentUser) {
    tag.textContent = `✨ Plan ${currentUser.membresia} • ${supabaseConnected ? "Supabase" : "IndexedDB"}`;
  }
}

/* ==========================================================================
   UTILIDADES, SONIDOS Y ESTADO DEL USUARIO
   ========================================================================== */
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

function guardarPreferenciasSonido(nuevasPrefs) {
  soundPrefs = Object.assign({}, soundPrefs, nuevasPrefs);
  localStorage.setItem(STORAGE_KEYS.SOUND_PREFS, JSON.stringify(soundPrefs));
}

function reproducirEfectoApp(evento = "inicio") {
  if (!soundEnabled) return;
  if (evento === "descanso" && !soundPrefs.avisarDescanso) return;
  if (evento === "rutina" && !soundPrefs.avisarCambioRutina) return;

  const presets = {
    suave:    { inicio: [520, 0.14], descanso: [390, 0.18], ejercicio: [580, 0.14], rutina: [540, 0.16], fin: [660, 0.25], tick: [460, 0.06] },
    energico: { inicio: [680, 0.13], descanso: [440, 0.18], ejercicio: [820, 0.14], rutina: [740, 0.16], fin: [960, 0.26], tick: [600, 0.07] },
    campana:  { inicio: [784, 0.20], descanso: [523, 0.22], ejercicio: [880, 0.20], rutina: [659, 0.22], fin: [1046, 0.30], tick: [700, 0.08] }
  };

  const estiloSet = presets[soundPrefs.estilo] || presets.energico;
  const [freq, dur] = estiloSet[evento] || estiloSet.inicio;

  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const vol = Math.max(0.01, Math.min(0.25, Number(soundPrefs.volumen) || 0.08));

    osc.type = soundPrefs.estilo === "campana" ? "triangle" : "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (evento === "fin") {
      osc.frequency.setValueAtTime(freq * 1.25, ctx.currentTime + dur * 0.45);
    }

    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch (_) {}
}

function playTone(freq = 580, duration = 0.12) {
  if (!soundEnabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const vol = Math.max(0.01, Math.min(0.22, Number(soundPrefs.volumen) || 0.07));
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, ctx.currentTime);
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
  showToast._t = setTimeout(() => el.classList.remove("show"), 2600);
}

function toggleSonidoApp() {
  soundEnabled = !soundEnabled;
  localStorage.setItem(STORAGE_KEYS.SOUND, String(soundEnabled));
  syncSoundButton();
  if (soundEnabled) reproducirEfectoApp("inicio");
  showToast(soundEnabled ? "Sonido activado" : "Sonido silenciado");
}

function syncSoundButton() {
  const btn = document.getElementById("btn-sonido-toggle");
  if (btn) btn.textContent = soundEnabled ? "🔊" : "🔇";
}

function abrirModalConfigSonidos() {
  const backdrop = document.getElementById("app-modal");
  const titulo = document.getElementById("modal-titulo");
  const cuerpo = document.getElementById("modal-cuerpo");
  if (!backdrop || !titulo || !cuerpo) return;

  titulo.textContent = "Sonidos del Marcador y Rutinas";
  cuerpo.innerHTML = `
    <div class="modal-field">
      <label for="cfg-sonido-estilo">Estilo de tono</label>
      <select id="cfg-sonido-estilo">
        <option value="suave" ${soundPrefs.estilo === "suave" ? "selected" : ""}>🌿 Suave</option>
        <option value="energico" ${soundPrefs.estilo === "energico" ? "selected" : ""}>⚡ Enérgico</option>
        <option value="campana" ${soundPrefs.estilo === "campana" ? "selected" : ""}>🔔 Campana</option>
      </select>
    </div>
    <div class="modal-field">
      <label for="cfg-sonido-vol">Volumen (${Math.round((soundPrefs.volumen || 0.08) * 400)}%)</label>
      <input type="range" id="cfg-sonido-vol" min="0.02" max="0.22" step="0.02" value="${soundPrefs.volumen || 0.08}">
    </div>
    <label class="safety-check-row">
      <input type="checkbox" id="cfg-sonido-descanso" ${soundPrefs.avisarDescanso ? "checked" : ""}>
      <span>Sonar al iniciar o terminar descansos</span>
    </label>
    <label class="safety-check-row">
      <input type="checkbox" id="cfg-sonido-rutina" ${soundPrefs.avisarCambioRutina ? "checked" : ""}>
      <span>Sonar al cambiar o seleccionar una rutina</span>
    </label>
    <div class="meal-form-actions">
      <button type="button" class="btn-ghost-sm" onclick="probarSonidoActual()">🔊 Probar tono</button>
      <button type="button" class="btn-primary" onclick="guardarModalSonidos()">Guardar sonidos</button>
    </div>
  `;
  backdrop.classList.remove("hidden");
}

function probarSonidoActual() {
  const estiloTmp = document.getElementById("cfg-sonido-estilo")?.value || soundPrefs.estilo;
  const volTmp = Number(document.getElementById("cfg-sonido-vol")?.value || soundPrefs.volumen);
  const prev = { ...soundPrefs };
  soundPrefs.estilo = estiloTmp;
  soundPrefs.volumen = volTmp;
  soundEnabled = true;
  syncSoundButton();
  reproducirEfectoApp("ejercicio");
  soundPrefs = prev;
}

function guardarModalSonidos() {
  guardarPreferenciasSonido({
    estilo: document.getElementById("cfg-sonido-estilo")?.value || "energico",
    volumen: Number(document.getElementById("cfg-sonido-vol")?.value || 0.08),
    avisarDescanso: Boolean(document.getElementById("cfg-sonido-descanso")?.checked),
    avisarCambioRutina: Boolean(document.getElementById("cfg-sonido-rutina")?.checked)
  });
  cerrarModal();
  reproducirEfectoApp("inicio");
  showToast("Preferencias de sonido guardadas");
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
    metaPasos: 7000,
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
      pasos: 0,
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
      pasos: 0,
      diasSemana: user.registroDiario?.diasSemana || [false, false, false, false, false],
      vasosAgua: 0,
      comidas: [],
      macrosExtra: { carb: 0, gras: 0 }
    };
  }
  if (!user.metaPasos) user.metaPasos = 7000;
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
  guardarUsuarioIndexedDB(currentUser);
  sincronizarUsuarioConSupabase(currentUser);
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
  if (xp >= 300) return { nombre: "Avanzado", pct: 100, siguiente: "Máximo nivel", series: 4, extraSeg: 10 };
  if (xp >= 120) return { nombre: "Intermedio", pct: Math.min(95, Math.round(((xp - 120) / 180) * 100)), siguiente: "300 XP para Avanzado", series: 3, extraSeg: 5 };
  return { nombre: "Principiante", pct: Math.max(8, Math.min(95, Math.round((xp / 120) * 100))), siguiente: "120 XP para Intermedio", series: 2, extraSeg: 0 };
}

function getTodasLasRutinas() {
  return [...CATALOGO_RUTINAS, ...(currentUser?.rutinasPersonalizadas || [])];
}

function getRutinaActiva() {
  const todas = getTodasLasRutinas();
  return todas.find((r) => r.id === currentUser?.rutinaActivaId) || CATALOGO_RUTINAS[0];
}

function adaptarEjercicioCondicionFisica(ej, index = 0) {
  const nivel = getNivelInfo(currentUser?.xp || 0);
  let factorEstilo = 0;
  if (estiloHoyRutina === "Intensa") factorEstilo = 5;
  if (estiloHoyRutina === "Suave / Guiada") factorEstilo = -5;

  const segundosTrabajo = Math.max(15, (ej.segundosTrabajo || 35) + nivel.extraSeg + factorEstilo);
  const segundosDescanso = Math.max(5, (ej.segundosDescanso || 15) + descansoExtraSegundos);
  const seccion = SECCIONES_EJERCICIOS.includes(ej.seccion) ? ej.seccion : SECCIONES_EJERCICIOS[index % SECCIONES_EJERCICIOS.length];

  return {
    ...ej,
    id: ej.id || `ej_${index}_${ej.nombre.slice(0, 8)}`,
    seccion,
    series: `${nivel.series} series`,
    reps: ej.repsBase || "10-12 reps",
    segundosTrabajo,
    segundosDescanso,
    icon: ej.icon || "🏋️",
    videoEjercicio: ej.videoEjercicio || "",
    cue: ej.cue || "Ejecuta con técnica limpia y controlada."
  };
}

function getEjerciciosMostrados(rutina) {
  let base = [...(rutina.ejercicios || [])];
  if (cuidadoArticularActual !== "ninguna" && ALTERNATIVAS_ARTICULARES[cuidadoArticularActual]) {
    base = [...ALTERNATIVAS_ARTICULARES[cuidadoArticularActual], ...base.slice(1)];
  }
  return base.map((ej, idx) => adaptarEjercicioCondicionFisica(ej, idx));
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
   VENTANA PREVIA DE RUTINA + CRONÓMETRO CON DESCANSOS + EDICIÓN
   ========================================================================== */
function abrirVentanaRutinaYEmpezar() {
  const rutina = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rutina);
  const nivel = getNivelInfo(currentUser?.xp || 0);
  const backdrop = document.getElementById("app-modal");
  const titulo = document.getElementById("modal-titulo");
  const cuerpo = document.getElementById("modal-cuerpo");
  if (!backdrop || !titulo || !cuerpo) return;

  titulo.textContent = `${rutina.titulo} • ${nivel.nombre}`;
  cuerpo.innerHTML = `
    <p style="font-size:0.76rem; color:var(--text-body); line-height:1.45;">
      <b>Propósito:</b> ${rutina.proposito || rutina.guiaInicio}<br>
      <b>Condición física:</b> ${nivel.nombre} (${nivel.series} series por ejercicio). Revisa la lista dividida y confirma para iniciar el contador.
    </p>
    <div style="max-height:240px; overflow:auto; display:flex; flex-direction:column; gap:0.45rem;">
      ${SECCIONES_EJERCICIOS.map((sec) => {
        const items = ejercicios.filter((e) => e.seccion === sec);
        if (!items.length) return "";
        return `
          <div style="background:rgba(255,255,255,0.75); border-radius:12px; padding:0.5rem 0.65rem; border:1px solid var(--border-purple);">
            <div style="font-size:0.72rem; font-weight:800; color:var(--purple-main); margin-bottom:0.25rem;">${sec}</div>
            ${items.map((item) => `
              <div style="display:flex; justify-content:space-between; font-size:0.74rem; padding:0.16rem 0; gap:0.4rem;">
                <span>${item.icon} <b>${item.nombre}</b></span>
                <span style="color:var(--text-muted); white-space:nowrap;">${item.series} • ${item.reps} • Desc. ${item.segundosDescanso}s</span>
              </div>
            `).join("")}
          </div>
        `;
      }).join("")}
    </div>
    <button type="button" class="btn-primary btn-full" onclick="confirmarRutinaEIniciarContador()">
      ✓ Aceptar ejercicios y empezar contador
    </button>
  `;
  backdrop.classList.remove("hidden");
}

function confirmarRutinaEIniciarContador() {
  const rutina = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rutina);
  if (currentUser) {
    desbloquearInsignia("foco_pro");
    saveCurrentUser();
  }
  cerrarModal();
  cambiarPantalla("entrenos");

  rutinaConfirmadaEnVentana = true;
  ejercicioActualIdx = 0;
  esFaseDescanso = false;
  const primero = ejercicios[0];
  timerTotalBloque = primero ? primero.segundosTrabajo : 30;
  timerSeconds = timerTotalBloque;

  renderEntrenos();
  iniciarIntervaloContador();
  showToast(`Contador iniciado: ${rutina.titulo}`);
}

function abrirModalEnfoqueMedioSeguro() {
  if (!tienePermisoPlan("Medio")) {
    solicitarCambioDePlan("Medio", "El enfoque y descanso configurable está disponible desde el plan Medio");
    return;
  }
  abrirModalEnfoqueMedio();
}

function abrirCrearRutinaSeguro() {
  if (!tienePermisoPlan("Medio")) {
    solicitarCambioDePlan("Medio", "Crear rutinas personalizadas está disponible desde el plan Medio");
    return;
  }
  abrirModal("crear-rutina");
}

function abrirEditarRutinaSeguro() {
  if (!tienePermisoPlan("Medio")) {
    solicitarCambioDePlan("Medio", "Editar rutinas está disponible desde el plan Medio");
    return;
  }
  abrirModalEditarRutinaActual();
}

function abrirEditarEjercicioSeguro(ejId) {
  if (!tienePermisoPlan("Medio")) {
    solicitarCambioDePlan("Medio", "Editar ejercicios está disponible desde el plan Medio");
    return;
  }
  abrirModalEditarEjercicio(ejId);
}

function abrirModalEnfoqueMedio() {
  const backdrop = document.getElementById("app-modal");
  const titulo = document.getElementById("modal-titulo");
  const cuerpo = document.getElementById("modal-cuerpo");
  if (!backdrop || !titulo || !cuerpo) return;

  titulo.textContent = "Enfoque de Sesión (Plan Medio)";
  cuerpo.innerHTML = `
    <div class="modal-field">
      <label for="medio-estilo">Ritmo de entrenamiento</label>
      <select id="medio-estilo">
        <option value="Suave / Guiada" ${estiloHoyRutina === "Suave / Guiada" ? "selected" : ""}>Suave / Guiada</option>
        <option value="Equilibrada" ${estiloHoyRutina === "Equilibrada" ? "selected" : ""}>Equilibrada</option>
        <option value="Intensa" ${estiloHoyRutina === "Intensa" ? "selected" : ""}>Intensa</option>
      </select>
    </div>
    <div class="modal-field">
      <label for="medio-descanso">Segundos extra de descanso</label>
      <select id="medio-descanso">
        <option value="0" ${descansoExtraSegundos === 0 ? "selected" : ""}>+0s (Estándar)</option>
        <option value="10" ${descansoExtraSegundos === 10 ? "selected" : ""}>+10s</option>
        <option value="20" ${descansoExtraSegundos === 20 ? "selected" : ""}>+20s</option>
      </select>
    </div>
    <div class="modal-field">
      <label for="medio-nota">Nota de enfoque del día</label>
      <input type="text" id="medio-nota" maxlength="80" value="${notaEnfoqueMedio}">
    </div>
    <button type="button" class="btn-primary btn-full" onclick="guardarEnfoqueMedio()">Guardar enfoque</button>
  `;
  backdrop.classList.remove("hidden");
}

function guardarEnfoqueMedio() {
  estiloHoyRutina = document.getElementById("medio-estilo")?.value || "Equilibrada";
  descansoExtraSegundos = Number(document.getElementById("medio-descanso")?.value || 0);
  notaEnfoqueMedio = (document.getElementById("medio-nota")?.value || "").trim() || notaEnfoqueMedio;
  cerrarModal();
  renderEntrenos();
  showToast("Enfoque actualizado");
}

function asegurarRutinaEditableEnUsuario() {
  if (!currentUser) return null;
  const activa = getRutinaActiva();
  const esPersonalizada = currentUser.rutinasPersonalizadas.some((r) => r.id === activa.id);
  if (esPersonalizada) {
    return currentUser.rutinasPersonalizadas.find((r) => r.id === activa.id);
  }

  const copiaEditable = {
    ...activa,
    ejercicios: (activa.ejercicios || []).map((e, i) => ({ ...e, id: e.id || `${activa.id}_ej_${i}` }))
  };
  const existenteIdx = currentUser.rutinasPersonalizadas.findIndex((r) => r.id === copiaEditable.id);
  if (existenteIdx >= 0) {
    return currentUser.rutinasPersonalizadas[existenteIdx];
  }
  currentUser.rutinasPersonalizadas.push(copiaEditable);
  return copiaEditable;
}

function abrirModalEditarRutinaActual() {
  if (!currentUser) return;
  const rut = getRutinaActiva();
  const backdrop = document.getElementById("app-modal");
  const titulo = document.getElementById("modal-titulo");
  const cuerpo = document.getElementById("modal-cuerpo");
  if (!backdrop || !titulo || !cuerpo) return;

  titulo.textContent = "Editar Rutina";
  cuerpo.innerHTML = `
    <form id="form-editar-rutina" class="auth-form">
      <div class="modal-field">
        <label for="er-titulo">Nombre de la rutina</label>
        <input type="text" id="er-titulo" maxlength="45" value="${rut.titulo}" required>
      </div>
      <div class="modal-field">
        <label for="er-proposito">Propósito</label>
        <input type="text" id="er-proposito" maxlength="75" value="${rut.proposito || rut.guiaInicio || ""}" required>
      </div>
      <div class="auth-grid-2">
        <div class="modal-field">
          <label for="er-duracion">Duración</label>
          <input type="text" id="er-duracion" maxlength="20" value="${rut.duracion || "40 Min."}" required>
        </div>
        <div class="modal-field">
          <label for="er-kcal">Kcal estimadas</label>
          <input type="number" id="er-kcal" min="30" max="1500" value="${rut.calorias || 250}" required>
        </div>
      </div>
      <button type="submit" class="btn-primary btn-full">Guardar cambios de rutina</button>
    </form>
  `;
  backdrop.classList.remove("hidden");

  document.getElementById("form-editar-rutina").addEventListener("submit", (e) => {
    e.preventDefault();
    const editable = asegurarRutinaEditableEnUsuario();
    if (!editable) return;
    editable.titulo = document.getElementById("er-titulo").value.trim() || editable.titulo;
    editable.proposito = document.getElementById("er-proposito").value.trim() || editable.proposito;
    editable.guiaInicio = editable.proposito;
    editable.duracion = document.getElementById("er-duracion").value.trim() || editable.duracion;
    editable.calorias = Number(document.getElementById("er-kcal").value) || editable.calorias;
    currentUser.rutinaActivaId = editable.id;

    saveCurrentUser();
    cerrarModal();
    reproducirEfectoApp("rutina");
    renderEntrenos();
    renderInicio();
    showToast("Rutina editada y guardada");
  });
}

function abrirModalEditarEjercicio(ejId) {
  if (!currentUser) return;
  const rut = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rut);
  const ej = ejercicios.find((item) => item.id === ejId);
  if (!ej) return;

  const backdrop = document.getElementById("app-modal");
  const titulo = document.getElementById("modal-titulo");
  const cuerpo = document.getElementById("modal-cuerpo");
  if (!backdrop || !titulo || !cuerpo) return;

  titulo.textContent = "Editar Ejercicio";
  cuerpo.innerHTML = `
    <form id="form-editar-ejercicio" class="auth-form">
      <div class="modal-field">
        <label for="ee-nombre">Nombre del ejercicio</label>
        <input type="text" id="ee-nombre" maxlength="60" value="${ej.nombre}" required>
      </div>
      <div class="auth-grid-2">
        <div class="modal-field">
          <label for="ee-reps">Repeticiones / Tiempo</label>
          <input type="text" id="ee-reps" maxlength="30" value="${ej.repsBase || ej.reps || "10-12 reps"}" required>
        </div>
        <div class="modal-field">
          <label for="ee-seccion">División</label>
          <select id="ee-seccion">
            ${SECCIONES_EJERCICIOS.map((s) => `<option value="${s}" ${ej.seccion === s ? "selected" : ""}>${s}</option>`).join("")}
          </select>
        </div>
      </div>
      <div class="auth-grid-2">
        <div class="modal-field">
          <label for="ee-trabajo">Trabajo (seg)</label>
          <input type="number" id="ee-trabajo" min="10" max="300" value="${ej.segundosTrabajo || 35}" required>
        </div>
        <div class="modal-field">
          <label for="ee-descanso">Descanso (seg)</label>
          <input type="number" id="ee-descanso" min="5" max="180" value="${ej.segundosDescanso || 15}" required>
        </div>
      </div>
      <div class="modal-field">
        <label for="ee-cue">Indicaciones / Técnica</label>
        <input type="text" id="ee-cue" maxlength="100" value="${ej.cue || ""}">
      </div>
      <div class="modal-field">
        <label for="ee-video">Video o animación del ejercicio (archivo o URL opcional)</label>
        <input type="text" id="ee-video" maxlength="160" placeholder="Ej. sentadilla.mp4" value="${ej.videoEjercicio || ""}">
      </div>
      <div class="meal-form-actions">
        <button type="button" class="btn-ghost-sm" onclick="eliminarEjercicioDeRutina('${ej.id}')">🗑️ Eliminar</button>
        <button type="submit" class="btn-primary">Guardar ejercicio</button>
      </div>
    </form>
  `;
  backdrop.classList.remove("hidden");

  document.getElementById("form-editar-ejercicio").addEventListener("submit", (e) => {
    e.preventDefault();
    const editable = asegurarRutinaEditableEnUsuario();
    if (!editable) return;

    const target = editable.ejercicios.find((x) => x.id === ejId);
    if (!target) return;

    target.nombre = document.getElementById("ee-nombre").value.trim() || target.nombre;
    target.repsBase = document.getElementById("ee-reps").value.trim() || target.repsBase;
    target.seccion = document.getElementById("ee-seccion").value;
    target.segundosTrabajo = Number(document.getElementById("ee-trabajo").value) || 35;
    target.segundosDescanso = Number(document.getElementById("ee-descanso").value) || 15;
    target.cue = document.getElementById("ee-cue").value.trim();
    target.videoEjercicio = document.getElementById("ee-video").value.trim();

    currentUser.rutinaActivaId = editable.id;
    saveCurrentUser();
    cerrarModal();
    reproducirEfectoApp("ejercicio");
    renderEntrenos();
    showToast("Ejercicio actualizado");
  });
}

function eliminarEjercicioDeRutina(ejId) {
  if (!currentUser) return;
  const editable = asegurarRutinaEditableEnUsuario();
  if (!editable) return;
  if (editable.ejercicios.length <= 1) {
    showToast("La rutina debe tener al menos un ejercicio");
    return;
  }
  const ok = window.confirm("¿Seguro que deseas eliminar este ejercicio de la rutina?");
  if (!ok) return;

  editable.ejercicios = editable.ejercicios.filter((x) => x.id !== ejId);
  currentUser.rutinaActivaId = editable.id;
  ejercicioActualIdx = 0;
  saveCurrentUser();
  cerrarModal();
  renderEntrenos();
  showToast("Ejercicio eliminado de la rutina");
}

function actualizarMediaEjercicioUnico(ej) {
  const videoSlot = document.getElementById("routine-slot-video");
  const placeholder = document.getElementById("routine-slot-placeholder");
  const iconEl = document.getElementById("exercise-slot-icon");
  const titleEl = document.getElementById("routine-slot-title");
  const subEl = document.getElementById("routine-slot-sub");
  const estadoEl = document.getElementById("slot-estado-video");

  if (esFaseDescanso) {
    if (videoSlot) {
      videoSlot.pause();
      videoSlot.removeAttribute("src");
      videoSlot.classList.remove("has-src");
    }
    if (placeholder) placeholder.classList.remove("hidden");
    if (iconEl) iconEl.textContent = "🛋️";
    if (titleEl) titleEl.textContent = "Tiempo de recuperación y descanso";
    if (subEl) subEl.textContent = `Respira y prepárate para: ${ej?.nombre || "siguiente ejercicio"}.`;
    if (estadoEl) estadoEl.textContent = "Descanso activo";
    return;
  }

  if (iconEl) iconEl.textContent = ej?.icon || "🎬";
  if (titleEl) titleEl.textContent = `${ej?.nombre || "Ejercicio"} (${ej?.reps || ""})`;
  if (subEl) subEl.textContent = ej?.videoEjercicio
    ? `Reproduciendo clip de ${ej.nombre}.`
    : `Espacio único reservado para el video o animación de "${ej?.nombre || "este ejercicio"}".`;
  if (estadoEl) estadoEl.textContent = ej?.videoEjercicio ? "Video asignado" : "Listo para video/animación";

  if (ej?.videoEjercicio && videoSlot) {
    videoSlot.src = ej.videoEjercicio;
    videoSlot.classList.add("has-src");
    videoSlot.play().catch(() => {});
    if (placeholder) placeholder.classList.add("hidden");
  } else {
    if (videoSlot) {
      videoSlot.pause();
      videoSlot.removeAttribute("src");
      videoSlot.classList.remove("has-src");
    }
    if (placeholder) placeholder.classList.remove("hidden");
  }
}

function syncCoachWithActiveRoutine() {
  const rutina = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rutina);
  if (ejercicioActualIdx >= ejercicios.length) ejercicioActualIdx = 0;
  const actual = ejercicios[ejercicioActualIdx] || {
    nombre: "Ejercicio activo",
    reps: "10-12 reps",
    series: "2 series",
    seccion: "Bloque Principal",
    segundosTrabajo: 30,
    segundosDescanso: 15,
    cue: "Mantén postura firme."
  };

  const tag = document.getElementById("coach-etiqueta-foco");
  const seriePill = document.getElementById("coach-serie-indicador");
  const ejTitle = document.getElementById("coach-ejercicio-actual");
  const cueEl = document.getElementById("coach-pista-tecnica");
  const faseLabel = document.getElementById("coach-fase-label");
  const progEl = document.getElementById("coach-session-progress");

  if (tag) tag.textContent = `${actual.seccion} • ${rutina.titulo}`;
  if (seriePill) seriePill.textContent = `Ejercicio ${ejercicioActualIdx + 1}/${Math.max(1, ejercicios.length)}`;

  if (!rutinaConfirmadaEnVentana) {
    if (faseLabel) faseLabel.textContent = "📋 Revisa y acepta en 'Empezar rutina'";
    if (ejTitle) ejTitle.textContent = actual.nombre;
    if (cueEl) cueEl.textContent = `${actual.series} • ${actual.reps} — ${actual.cue}`;
  } else if (esFaseDescanso) {
    if (faseLabel) faseLabel.textContent = "🛋️ Descanso — Prepárate para el siguiente";
    if (ejTitle) ejTitle.textContent = `Descanso antes de: ${actual.nombre}`;
    if (cueEl) cueEl.textContent = `Recuperación activa • Siguiente: ${actual.reps} (${actual.series})`;
  } else {
    if (faseLabel) faseLabel.textContent = timerRunning ? "🔥 En ejecución" : "⏸ En pausa";
    if (ejTitle) ejTitle.textContent = actual.nombre;
    if (cueEl) cueEl.textContent = `${actual.series} • ${actual.reps} — ${actual.cue}`;
  }

  if (progEl) {
    const pct = Math.max(10, Math.min(100, Math.round(((ejercicioActualIdx + 1) / Math.max(1, ejercicios.length)) * 100)));
    progEl.style.width = `${pct}%`;
  }

  actualizarMediaEjercicioUnico(actual);
  actualizarDisplayTimer();
  actualizarBotonEntrenarEstado();
}

function actualizarDisplayTimer() {
  const el = document.getElementById("timer-display");
  const det = document.getElementById("coach-restante-detalle");
  const totalRef = Math.max(1, timerTotalBloque || 30);
  const transcurrido = Math.max(0, totalRef - timerSeconds);
  const pct = Math.min(100, Math.round((transcurrido / totalRef) * 100));

  if (el) {
    const mins = String(Math.floor(Math.max(0, timerSeconds) / 60)).padStart(2, "0");
    const secs = String(Math.max(0, timerSeconds) % 60).padStart(2, "0");
    el.textContent = `${mins}:${secs}`;
  }
  if (det) {
    const estadoTxt = !rutinaConfirmadaEnVentana
      ? "Pendiente de confirmar rutina"
      : (esFaseDescanso ? "En descanso" : (timerRunning ? "Corriendo" : "Pausado"));
    det.textContent = `Faltan ${Math.max(0, timerSeconds)}s • Avance del bloque: ${pct}% • ${estadoTxt}`;
  }
}

function actualizarBotonEntrenarEstado() {
  const btn = document.getElementById("btn-coach-play");
  const label = document.getElementById("btn-coach-play-label");
  if (!btn || !label) return;
  btn.classList.toggle("is-running", timerRunning);
  label.textContent = timerRunning ? "⏸ Pausar" : "▶ Reanudar";
}

function iniciarIntervaloContador() {
  clearInterval(timerInterval);
  timerRunning = true;
  actualizarBotonEntrenarEstado();
  reproducirEfectoApp("inicio");

  timerInterval = setInterval(() => {
    timerSeconds -= 1;
    actualizarDisplayTimer();
    if (timerSeconds <= 0) {
      avanzarAlTerminarBloque();
    }
  }, 1000);
}

function avanzarAlTerminarBloque() {
  const rutina = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rutina);
  const actual = ejercicios[ejercicioActualIdx] || { segundosTrabajo: 30, segundosDescanso: 15 };

  if (!esFaseDescanso) {
    esFaseDescanso = true;
    timerTotalBloque = actual.segundosDescanso || 15;
    timerSeconds = timerTotalBloque;
    reproducirEfectoApp("descanso");
    showToast(`Descanso: ${timerSeconds}s`);
  } else {
    esFaseDescanso = false;
    ejercicioActualIdx = (ejercicioActualIdx + 1) % Math.max(1, ejercicios.length);
    const siguiente = ejercicios[ejercicioActualIdx] || { segundosTrabajo: 30 };
    timerTotalBloque = siguiente.segundosTrabajo || 30;
    timerSeconds = timerTotalBloque;
    reproducirEfectoApp("ejercicio");
    showToast(`Siguiente ejercicio: ${siguiente.nombre}`);
  }
  syncCoachWithActiveRoutine();
}

function alternarPausaContador() {
  if (!rutinaConfirmadaEnVentana) {
    abrirVentanaRutinaYEmpezar();
    return;
  }
  if (timerRunning) {
    clearInterval(timerInterval);
    timerRunning = false;
    actualizarBotonEntrenarEstado();
    syncCoachWithActiveRoutine();
    showToast("Contador pausado");
  } else {
    iniciarIntervaloContador();
    syncCoachWithActiveRoutine();
    showToast("Contador reanudado");
  }
}

function iniciarDescansoManual() {
  if (!rutinaConfirmadaEnVentana) {
    abrirVentanaRutinaYEmpezar();
    return;
  }
  const rutina = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rutina);
  const actual = ejercicios[ejercicioActualIdx] || { segundosDescanso: 15 };
  esFaseDescanso = true;
  timerTotalBloque = actual.segundosDescanso || 15;
  timerSeconds = timerTotalBloque;
  reproducirEfectoApp("descanso");
  syncCoachWithActiveRoutine();
  if (!timerRunning) iniciarIntervaloContador();
  showToast(`Descanso iniciado (${timerSeconds}s)`);
}

function avanzarBloqueGuiado() {
  if (!rutinaConfirmadaEnVentana) {
    abrirVentanaRutinaYEmpezar();
    return;
  }
  const rutina = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rutina);
  esFaseDescanso = false;
  ejercicioActualIdx = (ejercicioActualIdx + 1) % Math.max(1, ejercicios.length);
  const sig = ejercicios[ejercicioActualIdx] || { segundosTrabajo: 30 };
  timerTotalBloque = sig.segundosTrabajo || 30;
  timerSeconds = timerTotalBloque;
  reproducirEfectoApp("ejercicio");
  syncCoachWithActiveRoutine();
  showToast(`Ejercicio: ${sig.nombre}`);
}

function resetEntrenoGuiado() {
  clearInterval(timerInterval);
  timerRunning = false;
  esFaseDescanso = false;
  ejercicioActualIdx = 0;
  const rutina = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rutina);
  timerTotalBloque = ejercicios[0]?.segundosTrabajo || 30;
  timerSeconds = timerTotalBloque;
  syncCoachWithActiveRoutine();
  showToast("Contador reiniciado");
}

function entrenarEjercicioDesdeFila(ejId) {
  const rutina = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rutina);
  const idx = ejercicios.findIndex((e) => e.id === ejId);
  if (idx < 0) return;
  rutinaConfirmadaEnVentana = true;
  esFaseDescanso = false;
  ejercicioActualIdx = idx;
  timerTotalBloque = ejercicios[idx].segundosTrabajo || 30;
  timerSeconds = timerTotalBloque;
  syncCoachWithActiveRoutine();
  iniciarIntervaloContador();
  document.getElementById("live-coach-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
}

function cambiarCuidadoArticular(molestia) {
  cuidadoArticularActual = molestia || "ninguna";
  ejercicioActualIdx = 0;
  esFaseDescanso = false;
  renderEntrenos();
  showToast(cuidadoArticularActual === "ninguna" ? "Cuidado articular: sin molestias" : `Cuidado articular: ${cuidadoArticularActual}`);
}

function seleccionarRutina(id) {
  if (!currentUser) return;
  currentUser.rutinaActivaId = id;
  clearInterval(timerInterval);
  timerRunning = false;
  rutinaConfirmadaEnVentana = false;
  esFaseDescanso = false;
  ejercicioActualIdx = 0;
  const rut = getRutinaActiva();
  const ejs = getEjerciciosMostrados(rut);
  timerTotalBloque = ejs[0]?.segundosTrabajo || 30;
  timerSeconds = timerTotalBloque;
  saveCurrentUser();
  reproducirEfectoApp("rutina");
  renderEntrenos();
  renderInicio();
  showToast(`Rutina seleccionada: ${rut.titulo}`);
}

function toggleEjercicioCompletado(ejId) {
  if (!currentUser) return;
  const idx = currentUser.ejerciciosCompletadosIds.indexOf(ejId);
  if (idx >= 0) {
    currentUser.ejerciciosCompletadosIds.splice(idx, 1);
  } else {
    currentUser.ejerciciosCompletadosIds.push(ejId);
    currentUser.xp += 10;
    reproducirEfectoApp("ejercicio");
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
  reproducirEfectoApp("fin");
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

  const alertTitle = document.getElementById("standard-alert-title");
  const alertDesc = document.getElementById("standard-alert-desc");
  if (alertTitle) alertTitle.textContent = `🛡️ Condición Física: ${nivel.nombre} • ${rutina.titulo}`;
  if (alertDesc) {
    alertDesc.textContent = `Propósito: ${rutina.proposito || rutina.guiaInicio} (${nivel.series} series por ejercicio).`;
  }

  const propEl = document.getElementById("rutina-proposito-actual");
  if (propEl) propEl.textContent = rutina.proposito || rutina.titulo;

  const medioResEl = document.getElementById("medio-enfoque-resumen");
  if (medioResEl) medioResEl.textContent = `${estiloHoyRutina} • +${descansoExtraSegundos}s descanso`;

  const grid = document.getElementById("catalogo-rutinas-grid");
  if (grid) {
    grid.innerHTML = todas.map((r) => `
      <div class="plan-card ${r.id === rutina.id ? "active-plan" : ""}" onclick="seleccionarRutina('${r.id}')">
        <div class="plan-thumb-wrap">
          <img src="${r.imagen}" alt="${r.titulo}" class="plan-thumb">
        </div>
        <h4>${r.titulo}</h4>
        <span>${r.proposito || r.categoria}</span>
        <button type="button" class="btn-chip">${r.id === rutina.id ? "Elegida" : "Seleccionar"}</button>
      </div>
    `).join("");
  }

  document.getElementById("rutina-categoria-tag").textContent = rutina.categoria;
  document.getElementById("plan-activo-titulo").textContent = `División de ${rutina.titulo}`;
  document.getElementById("plan-activo-meta").textContent = `Nivel ${nivel.nombre} • ${nivel.series} series por ejercicio`;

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
              const isCurrent = ejercicios[ejercicioActualIdx]?.id === ej.id;
              return `
                <li class="${done ? "ex-done" : ""}" style="${isCurrent ? "border-color: rgba(124, 58, 237, 0.55);" : ""}">
                  <button type="button" class="ex-check-btn" onclick="toggleEjercicioCompletado('${ej.id}')">
                    <span>${done ? "✅" : "⬜"} ${ej.icon} <b>${ej.nombre}</b></span>
                    <span class="series-subbadge">${ej.series} • ${ej.reps} • Desc ${ej.segundosDescanso}s</span>
                  </button>
                  <div class="phone-mini-btns">
                    <button type="button" class="btn-chip" onclick="abrirEditarEjercicioSeguro('${ej.id}')" title="Editar">✏️</button>
                    <button type="button" class="btn-chip" onclick="entrenarEjercicioDesdeFila('${ej.id}')" title="Iniciar">▶</button>
                  </div>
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
   SEGUIDOR DE PASOS AUTOMÁTICO (SOLO PREMIUM + PERMISO)
   ========================================================================== */
function sumarPasos(cantidad) {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  currentUser.registroDiario.pasos = Math.max(0, (currentUser.registroDiario.pasos || 0) + Number(cantidad || 0));
  saveCurrentUser();
  renderPasos();
  showToast(`+${cantidad} pasos registrados`);
}

function cambiarMetaPasos() {
  if (!currentUser) return;
  const metas = [5000, 7000, 10000];
  const idx = metas.indexOf(currentUser.metaPasos || 7000);
  currentUser.metaPasos = metas[(idx + 1) % metas.length];
  saveCurrentUser();
  renderPasos();
  showToast(`Meta de pasos: ${currentUser.metaPasos.toLocaleString()}`);
}

function handleMotionStep(event) {
  if (!stepSensorActive || !currentUser || currentUser.membresia !== "Premium") return;
  const acc = event.accelerationIncludingGravity;
  if (!acc) return;
  const mag = Math.sqrt((acc.x || 0) ** 2 + (acc.y || 0) ** 2 + (acc.z || 0) ** 2);
  const now = Date.now();
  if (mag > 12.6 && now - lastStepPeak > 360) {
    lastStepPeak = now;
    ensureDailyFreshness(currentUser);
    currentUser.registroDiario.pasos = (currentUser.registroDiario.pasos || 0) + 1;
    saveCurrentUser();
    renderPasos();
  }
}

async function alternarSensorPasos() {
  const btn = document.getElementById("btn-sensor-pasos");
  if (!currentUser) return;

  if (!tienePermisoPlan("Premium")) {
    solicitarCambioDePlan("Premium", "El conteo automático por sensor es exclusivo del plan Premium");
    return;
  }

  if (stepSensorActive) {
    stepSensorActive = false;
    window.removeEventListener("devicemotion", handleMotionStep);
    if (btn) btn.textContent = "💎 Auto Premium";
    renderPasos();
    showToast("Sensor automático pausado");
    return;
  }

  if (!("DeviceMotionEvent" in window)) {
    renderPasos();
    showToast("Tu dispositivo o navegador no permite acceso a sensores de movimiento.");
    return;
  }

  try {
    if (typeof DeviceMotionEvent.requestPermission === "function") {
      const perm = await DeviceMotionEvent.requestPermission();
      if (perm !== "granted") {
        renderPasos();
        showToast("Permiso de sensor no concedido por el dispositivo.");
        return;
      }
    }
    stepSensorActive = true;
    window.addEventListener("devicemotion", handleMotionStep);
    if (btn) btn.textContent = "🟢 Auto Activo";
    renderPasos();
    showToast("Conteo automático de pasos activo (Premium)");
  } catch (_) {
    renderPasos();
    showToast("El dispositivo no permitió activar el sensor automático.");
  }
}

function renderPasos() {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  const pasos = currentUser.registroDiario.pasos || 0;
  const meta = currentUser.metaPasos || 7000;
  const km = (pasos * 0.00075).toFixed(2);
  const kcalPaso = Math.round(pasos * 0.04);
  const pct = Math.min(100, Math.round((pasos / meta) * 100));

  const numEl = document.getElementById("pasos-hoy-num");
  const pillEl = document.getElementById("pasos-meta-pill");
  const distEl = document.getElementById("pasos-distancia-txt");
  const barEl = document.getElementById("barra-pasos");
  const btnEl = document.getElementById("btn-sensor-pasos");
  const avisoEl = document.getElementById("pasos-modo-aviso");

  if (numEl) numEl.textContent = pasos.toLocaleString();
  if (pillEl) pillEl.textContent = `${pasos.toLocaleString()} / ${meta.toLocaleString()} (${pct}%)`;
  if (distEl) distEl.textContent = `${pct}% completado • ${km} km • ~${kcalPaso} kcal`;
  if (barEl) barEl.style.width = `${pct}%`;

  if (!tienePermisoPlan("Premium")) {
    if (btnEl) btnEl.textContent = "💎 Auto Premium";
    if (avisoEl) avisoEl.textContent = `Completado: ${pct}% (${pasos.toLocaleString()} de ${meta.toLocaleString()}). Selecciona el botón para cambiar a plan Premium y usar auto-conteo.`;
  } else {
    if (btnEl) btnEl.textContent = stepSensorActive ? "🟢 Auto Activo" : "📱 Activar Auto";
    if (avisoEl) avisoEl.textContent = stepSensorActive
      ? `Completado: ${pct}% • Conteo automático activo según permiso del dispositivo.`
      : `Completado: ${pct}% • Plan Premium listo para activar sensor si el dispositivo lo permite.`;
  }
}

/* ==========================================================================
   NUTRICIÓN POR MEDIDAS RAZONABLES, CALORÍAS Y AVISOS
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

  const hayDatos = (currentUser.registroDiario.comidas || []).length > 0
    || (currentUser.registroDiario.vasosAgua || 0) > 0
    || (currentUser.registroDiario.macrosExtra?.carb || 0) > 0
    || (currentUser.registroDiario.macrosExtra?.gras || 0) > 0;

  if (!hayDatos) {
    showToast("No hay registros de nutrición para limpiar hoy");
    return;
  }

  const ok = window.confirm("¿Seguro que deseas borrar las comidas, vasos de agua y macros registrados hoy?");
  if (!ok) return;

  currentUser.registroDiario.comidas = [];
  currentUser.registroDiario.vasosAgua = 0;
  currentUser.registroDiario.macrosExtra = { carb: 0, gras: 0 };
  saveCurrentUser();
  renderNutricion();
  renderInicio();
  renderPerfil();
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
    txt.textContent = "Agrega tus porciones abajo para calcular tu día.";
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
    arc.style.background = `conic-gradient(#7c3aed ${pctRing * 3.6}deg, rgba(124, 58, 237, 0.16) 0deg)`;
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
   INICIO, PERFIL, MEMBRESÍAS Y SOPORTE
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

  actualizarEtiquetaSupabase();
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

  renderPasos();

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
  renderFotosProgresoPremium();
  actualizarEtiquetaSupabase();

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
  const planActual = getPlanActualUsuario();
  const nivelActual = NIVEL_PLAN[planActual] || 1;

  document.querySelectorAll(".member-card").forEach((card) => {
    const tier = card.dataset.planTier;
    const isCurrent = tier === planActual;
    const nivelCard = NIVEL_PLAN[tier] || 1;

    card.classList.toggle("active-tier", isCurrent);
    const btn = card.querySelector("button");
    if (!btn) return;

    if (isCurrent) {
      btn.textContent = "Plan Activo ✓";
    } else if (nivelCard > nivelActual) {
      btn.textContent = `Subir a ${tier} →`;
    } else {
      btn.textContent = `Cambiar a ${tier}`;
    }
  });
}

function elegirMembresia(plan, precio) {
  if (!currentUser) return;
  const planValido = NIVEL_PLAN[plan] ? plan : "Básica";
  currentUser.membresia = planValido;

  if (planValido !== "Premium") {
    stepSensorActive = false;
    window.removeEventListener("devicemotion", handleMotionStep);
    detenerCamaraProgreso();
  }
  if (planValido === "Básica") {
    estiloHoyRutina = "Equilibrada";
    descansoExtraSegundos = 0;
  }

  evaluarInsigniasAutomaticas();
  saveCurrentUser();
  renderMembresias();
  renderInicio();
  renderEntrenos();
  renderPerfil();
  reproducirEfectoApp("rutina");
  showToast(`Membresía ${planValido} (${precio}) activa`);
}

function esUsuarioPremium() {
  return tienePermisoPlan("Premium");
}

async function iniciarCamaraProgresoPremium() {
  if (!currentUser) return;
  if (!esUsuarioPremium()) {
    solicitarCambioDePlan("Premium", "La cámara de progreso es exclusiva del plan Premium");
    return;
  }

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast("Tu navegador no soporta acceso directo a la cámara");
    return;
  }

  try {
    detenerCamaraProgreso();
    cameraMediaStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user" },
      audio: false
    });
    const videoEl = document.getElementById("camera-stream-video");
    const wrapEl = document.getElementById("camera-preview-wrap");
    const capBtn = document.getElementById("btn-capturar-foto-progreso");
    const closeBtn = document.getElementById("btn-cerrar-camara-progreso");

    if (videoEl) videoEl.srcObject = cameraMediaStream;
    if (wrapEl) wrapEl.classList.remove("hidden");
    if (capBtn) capBtn.disabled = false;
    if (closeBtn) closeBtn.classList.remove("hidden");
    showToast("Cámara lista");
  } catch (_) {
    showToast("Permiso de cámara denegado o cámara no disponible");
  }
}

async function capturarFotoProgresoPremium() {
  if (!esUsuarioPremium()) {
    solicitarCambioDePlan("Premium", "Solo disponible en plan Premium");
    return;
  }
  const videoEl = document.getElementById("camera-stream-video");
  const canvasEl = document.getElementById("camera-capture-canvas");
  if (!videoEl || !canvasEl || !cameraMediaStream) return;

  const maxW = 480;
  const srcW = videoEl.videoWidth || 480;
  const srcH = videoEl.videoHeight || 360;
  const scale = Math.min(1, maxW / srcW);

  canvasEl.width = Math.round(srcW * scale);
  canvasEl.height = Math.round(srcH * scale);
  const ctx = canvasEl.getContext("2d");
  ctx.drawImage(videoEl, 0, 0, canvasEl.width, canvasEl.height);

  const dataUrl = canvasEl.toDataURL("image/jpeg", 0.72);
  await guardarFotoProgresoEnDB(currentUser.id, dataUrl, getTodayKey());
  detenerCamaraProgreso();
  await renderFotosProgresoPremium();
  showToast("📸 Foto de progreso guardada");
}

function detenerCamaraProgreso() {
  if (cameraMediaStream) {
    cameraMediaStream.getTracks().forEach((t) => t.stop());
    cameraMediaStream = null;
  }
  const wrapEl = document.getElementById("camera-preview-wrap");
  const capBtn = document.getElementById("btn-capturar-foto-progreso");
  const closeBtn = document.getElementById("btn-cerrar-camara-progreso");
  if (wrapEl) wrapEl.classList.add("hidden");
  if (capBtn) capBtn.disabled = true;
  if (closeBtn) closeBtn.classList.add("hidden");
}

async function borrarFotoProgreso(photoId) {
  await eliminarFotoProgresoDeDB(photoId);
  await renderFotosProgresoPremium();
  showToast("Foto eliminada");
}

function verFotoProgresoGrande(fecha, src) {
  const backdrop = document.getElementById("app-modal");
  const titulo = document.getElementById("modal-titulo");
  const cuerpo = document.getElementById("modal-cuerpo");
  if (!backdrop || !titulo || !cuerpo) return;
  titulo.textContent = `Progreso • ${fecha}`;
  cuerpo.innerHTML = `<img src="${src}" alt="Progreso ${fecha}" style="width:100%; border-radius:14px; display:block;">`;
  backdrop.classList.remove("hidden");
}

async function renderFotosProgresoPremium() {
  const badgeEl = document.getElementById("premium-photo-badge");
  const descEl = document.getElementById("premium-photo-desc");
  const openBtn = document.getElementById("btn-abrir-camara-progreso");
  const gridEl = document.getElementById("galeria-fotos-progreso");
  if (!currentUser || !gridEl) return;

  const esPrem = esUsuarioPremium();
  if (badgeEl) badgeEl.textContent = esPrem ? "💎 Premium Activo" : "🔒 Solo Premium";
  if (descEl) {
    descEl.textContent = esPrem
      ? "Toma una foto cada tanto para comparar tu evolución visual."
      : "Cambia a membresía Premium para habilitar la cámara y guardar tus fotos de progreso.";
  }
  if (openBtn) {
    openBtn.textContent = esPrem ? "📷 Abrir Cámara" : "💎 Desbloquear Premium";
  }

  const fotos = await obtenerFotosProgresoDeDB(currentUser.id);
  gridEl.innerHTML = fotos.slice(0, 6).map((f) => `
    <div class="progress-photo-thumb">
      <button type="button" class="photo-del-mini" onclick="borrarFotoProgreso('${f.id}')" title="Borrar">✕</button>
      <img src="${f.imageData}" alt="Progreso ${f.fecha}" onclick="verFotoProgresoGrande('${f.fecha}', this.src)">
      <span>${f.fecha}</span>
    </div>
  `).join("");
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
      <button type="button" class="action-row" onclick="cerrarModal(); abrirModalConfigSonidos();">🎵 Sonidos del Marcador</button>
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
          <label for="nr-proposito">Propósito de la rutina</label>
          <input type="text" id="nr-proposito" maxlength="60" placeholder="Ej. Resistencia y control" required>
        </div>
        <div class="modal-field">
          <label for="nr-ej1">Ejercicio principal</label>
          <input type="text" id="nr-ej1" maxlength="50" placeholder="Ej. Caminadora o press suave" required>
        </div>
        <div class="modal-field">
          <label for="nr-sec">División</label>
          <select id="nr-sec">
            <option value="Activación y Base">Activación y Base</option>
            <option value="Bloque Principal">Bloque Principal</option>
            <option value="Cierre y Control">Cierre y Control</option>
          </select>
        </div>
        <button type="submit" class="btn-primary btn-full">Guardar y activar rutina</button>
      </form>
    `;
    document.getElementById("form-nueva-rutina").addEventListener("submit", (e) => {
      e.preventDefault();
      if (!currentUser) return;
      const tituloVal = document.getElementById("nr-titulo").value.trim();
      const propVal = document.getElementById("nr-proposito").value.trim();
      const ej1Val = document.getElementById("nr-ej1").value.trim();
      const secVal = document.getElementById("nr-sec").value;
      const nueva = {
        id: "custom_" + Date.now(),
        titulo: tituloVal,
        categoria: "Personalizada",
        proposito: propVal,
        duracion: "35 Min.",
        calorias: 250,
        imagen: "definicionmuscular.jpeg",
        video: "video_1.mp4",
        ritmo: "Ritmo adaptable",
        guiaInicio: propVal,
        ejercicios: [
          { id: "c_1_" + Date.now(), nombre: ej1Val, repsBase: "12 reps", segundosTrabajo: 35, segundosDescanso: 15, seccion: secVal, icon: "⭐", videoEjercicio: "", cue: "Ejecuta con control y respiración cómoda." }
        ]
      };
      currentUser.rutinasPersonalizadas.push(nueva);
      currentUser.rutinaActivaId = nueva.id;
      rutinaConfirmadaEnVentana = false;
      ejercicioActualIdx = 0;
      saveCurrentUser();
      cerrarModal();
      reproducirEfectoApp("rutina");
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
      if (!currentUser) return;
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
    titulo.textContent = "Avatar o Foto de Galería";
    cuerpo.innerHTML = `
      <div class="avatar-picker-grid">
        <button type="button" class="avatar-choice-btn" onclick="seleccionarAvatarUnico(); cerrarModal();">🏃 Avatar Único</button>
        <label class="avatar-choice-btn gallery-label" for="modal-galeria-file">🖼️ Elegir de Galería</label>
        <input type="file" id="modal-galeria-file" accept="image/*" class="hidden-file-input" onchange="subirFotoGaleriaDesdeInput(event); cerrarModal();">
      </div>
    `;
  } else if (tipo === "supabase-config") {
    const cfg = getConfigSupabaseActiva() || { url: "", anonKey: "" };
    titulo.textContent = "Base de Datos Supabase";
    cuerpo.innerHTML = `
      <p style="font-size:0.76rem; color:var(--text-body); line-height:1.45;">
        Configura la URL y clave pública de tu proyecto Supabase para sincronizar usuarios y progreso en la tabla <b>tf_usuarios</b>.
      </p>
      <form id="form-supabase-cfg" class="auth-form">
        <div class="modal-field">
          <label for="sb-url">Project URL</label>
          <input type="url" id="sb-url" value="${cfg.url || ""}" placeholder="https://tu-proyecto.supabase.co" required>
        </div>
        <div class="modal-field">
          <label for="sb-key">Publishable / Anon Key</label>
          <input type="text" id="sb-key" value="${cfg.anonKey || ""}" placeholder="sb_publishable_..." required>
        </div>
        <button type="submit" class="btn-primary btn-full">Guardar y conectar</button>
      </form>
    `;
    document.getElementById("form-supabase-cfg").addEventListener("submit", (e) => {
      e.preventDefault();
      const url = document.getElementById("sb-url").value.trim();
      const anonKey = document.getElementById("sb-key").value.trim();
      localStorage.setItem(STORAGE_KEYS.SUPABASE_CFG, JSON.stringify({ url, anonKey }));
      initSupabaseSiConfigurado();
      cerrarModal();
      showToast(supabaseConnected ? "Conectado a Supabase ✓" : "Configuración guardada");
    });
  }

  backdrop.classList.remove("hidden");
}

function cerrarModal() {
  document.getElementById("app-modal")?.classList.add("hidden");
}

function buildSimpleAvatarSVG() {
  return `
    <svg viewBox="0 0 80 80" width="64" height="64" aria-hidden="true">
      <circle cx="40" cy="40" r="38" fill="#efe9fa" stroke="#7c3aed" stroke-width="2.5"/>
      <circle cx="40" cy="28" r="12" fill="#7c3aed"/>
      <path d="M18 66 C20 50, 60 50, 62 66" fill="#a855f7"/>
    </svg>
  `;
}

function seleccionarAvatarUnico() {
  if (!currentUser) return;
  currentUser.avatarTipo = "unico";
  currentUser.avatarFoto = "";
  saveCurrentUser();
  renderPerfil();
  showToast("Avatar único activado");
}

function subirFotoGaleriaDesdeInput(event) {
  const file = event.target?.files?.[0];
  if (!file || !currentUser) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const maxDim = 240;
      const scale = Math.min(1, maxDim / Math.max(img.width || 240, img.height || 240));
      canvas.width = Math.round((img.width || 240) * scale);
      canvas.height = Math.round((img.height || 240) * scale);
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      currentUser.avatarTipo = "foto";
      currentUser.avatarFoto = canvas.toDataURL("image/jpeg", 0.78);
      saveCurrentUser();
      renderPerfil();
      showToast("Foto de perfil actualizada");
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
  event.target.value = "";
}

function copiarCorreoSoporte() {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(CONTACTO_SOPORTE.correo).catch(() => {});
  }
  showToast(`Correo copiado: ${CONTACTO_SOPORTE.correo}`);
}

function enviarSoportePorWhatsApp() {
  const nombre = document.getElementById("soporte-nombre")?.value.trim() || "Atleta";
  const email = document.getElementById("soporte-email")?.value.trim() || "";
  const msg = document.getElementById("soporte-mensaje")?.value.trim() || "Hola, necesito ayuda con True Fitness.";
  const texto = encodeURIComponent(`Hola True Fitness, soy ${nombre} (${email}). ${msg}`);
  window.open(`https://wa.me/${CONTACTO_SOPORTE.whatsappPrincipal}?text=${texto}`, "_blank", "noopener,noreferrer");
}

function iniciarCarruselShowcase() {
  clearInterval(gifSlideInterval);
  const slides = document.querySelectorAll(".gif-slide");
  if (!slides.length) return;
  let idx = 0;
  gifSlideInterval = setInterval(() => {
    slides[idx].classList.remove("is-active");
    idx = (idx + 1) % slides.length;
    slides[idx].classList.add("is-active");
  }, 2600);
}

function mostrarBienvenidaPorHora(nombreUsuario = "Atleta") {
  const overlay = document.getElementById("welcome-time-overlay");
  if (!overlay) return;
  const info = getInfoHoraDia();
  document.getElementById("welcome-celestial-icon").textContent = info.icono;
  document.getElementById("welcome-time-pill").textContent = info.pill;
  document.getElementById("welcome-greeting-title").textContent = `${info.saludo}, ${nombreUsuario}!`;
  document.getElementById("welcome-greeting-sub").textContent = info.sub;

  const bar = document.getElementById("welcome-progress-bar");
  if (bar) {
    bar.style.transition = "none";
    bar.style.width = "0%";
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        bar.style.transition = "width 2.2s linear";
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

function cambiarModoAuth(modo) {
  const isReg = modo === "registro";
  document.getElementById("tab-registro")?.classList.toggle("active", isReg);
  document.getElementById("tab-login")?.classList.toggle("active", !isReg);
  document.getElementById("form-registro")?.classList.toggle("hidden", !isReg);
  document.getElementById("form-login")?.classList.toggle("hidden", isReg);
}

function mostrarPantallaAuth() {
  document.getElementById("auth-screen")?.classList.remove("hidden");
}

function ocultarPantallaAuth() {
  document.getElementById("auth-screen")?.classList.add("hidden");
}

function cerrarSesionUsuario() {
  limpiarRecursosActivosAlSalir();
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  currentUser = null;
  mostrarPantallaAuth();
  showToast("Sesión cerrada");
}

function renderAll() {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  renderInicio();
  renderEntrenos();
  renderNutricion();
  renderPerfil();
  renderMembresias();
}

function bindEvents() {
  document.getElementById("form-registro")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("reg-email").value.trim().toLowerCase();
    const users = readUsers();
    if (users.some((u) => u.email === email)) {
      showToast("Ya existe una cuenta con ese correo. Inicia sesión.");
      cambiarModoAuth("login");
      document.getElementById("login-email").value = email;
      return;
    }

    const passwordHash = await hashearPassword(document.getElementById("reg-pass").value);
    const nuevo = createDefaultUserData({
      nombre: document.getElementById("reg-nombre").value,
      email,
      password: passwordHash,
      sexo: document.getElementById("reg-sexo").value,
      edad: document.getElementById("reg-edad").value,
      peso: document.getElementById("reg-peso").value,
      altura: document.getElementById("reg-altura").value,
      objetivo: document.getElementById("reg-objetivo").value
    });

    users.push(nuevo);
    writeUsers(users);
    await guardarUsuarioIndexedDB(nuevo);
    await sincronizarUsuarioConSupabase(nuevo);

    currentUser = nuevo;
    localStorage.setItem(STORAGE_KEYS.SESSION, currentUser.id);
    ocultarPantallaAuth();
    renderAll();
    mostrarBienvenidaPorHora(currentUser.nombre);
    showToast(`¡Bienvenido, ${currentUser.nombre}!`);
  });

  document.getElementById("form-login")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const pass = document.getElementById("login-pass").value;

    const localUsers = readUsers();
    const dbUsers = await obtenerTodosUsuariosIndexedDB();
    let found = localUsers.find((u) => u.email === email) || dbUsers.find((u) => u.email === email);

    if (!found && supabaseConnected) {
      const remoteUser = await buscarUsuarioEnSupabasePorEmail(email);
      if (remoteUser) {
        found = remoteUser;
        await guardarUsuarioIndexedDB(found);
        const merged = [...localUsers.filter((x) => x.id !== found.id), found];
        writeUsers(merged);
      }
    }

    if (!found) {
      showToast("No encontramos ese correo. Crea una cuenta primero.");
      return;
    }

    const passwordOk = await verificarPasswordUsuario(found, pass);
    if (!passwordOk) {
      showToast("Contraseña incorrecta.");
      return;
    }

    // Actualiza a hash si venía de una cuenta antigua sin hash
    if (found.password && !found.password.startsWith("sha256_") && !found.password.startsWith("fb_")) {
      found.password = await hashearPassword(found.password);
    }

    currentUser = found;
    ensureDailyFreshness(currentUser);
    localStorage.setItem(STORAGE_KEYS.SESSION, currentUser.id);
    saveCurrentUser();
    ocultarPantallaAuth();
    renderAll();
    mostrarBienvenidaPorHora(currentUser.nombre);
    showToast(`¡Hola de nuevo, ${currentUser.nombre}!`);
  });

  document.getElementById("form-ejercicio")?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!currentUser) return;
    if (!tienePermisoPlan("Medio")) {
      solicitarCambioDePlan("Medio", "Añadir ejercicios a rutinas está disponible desde el plan Medio");
      return;
    }

    const input = document.getElementById("input-nombre");
    const seccion = document.getElementById("input-seccion")?.value || "Bloque Principal";
    const nombreEj = input.value.trim();
    if (!nombreEj) return;

    const editable = asegurarRutinaEditableEnUsuario();
    if (!editable) return;

    editable.ejercicios.push({
      id: "ej_" + Date.now(),
      nombre: nombreEj,
      repsBase: "10-12 reps",
      segundosTrabajo: 35,
      segundosDescanso: 15,
      seccion,
      icon: "🏋️",
      videoEjercicio: "",
      cue: "Ejecuta con técnica controlada."
    });
    currentUser.rutinaActivaId = editable.id;
    input.value = "";
    saveCurrentUser();
    reproducirEfectoApp("ejercicio");
    renderEntrenos();
    showToast("Ejercicio agregado a la rutina");
  });

  document.getElementById("form-comida-porciones")?.addEventListener("submit", agregarComidaDesdeForm);
  document.getElementById("input-alimento-texto")?.addEventListener("input", actualizarVistaPreviaComida);
  document.getElementById("input-porciones")?.addEventListener("input", actualizarVistaPreviaComida);
  document.getElementById("input-calorias-manual")?.addEventListener("input", actualizarVistaPreviaComida);

  document.getElementById("form-soporte-contacto")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("soporte-nombre").value.trim();
    const email = document.getElementById("soporte-email").value.trim();
    const mensaje = document.getElementById("soporte-mensaje").value.trim();
    const subject = encodeURIComponent(`Soporte True Fitness - ${nombre}`);
    const body = encodeURIComponent(`Nombre: ${nombre}\nEmail: ${email}\n\nMensaje:\n${mensaje}`);
    window.location.href = `mailto:${CONTACTO_SOPORTE.correo}?subject=${subject}&body=${body}`;
    showToast("Abriendo tu aplicación de correo...");
  });

  document.getElementById("app-modal")?.addEventListener("click", (e) => {
    if (e.target.id === "app-modal") cerrarModal();
  });
}

async function initApp() {
  syncSoundButton();
  initSupabaseSiConfigurado();
  iniciarAnimacionFondoMorado();
  bindEvents();
  iniciarCarruselShowcase();
  actualizarVistaPreviaComida();

  const sessionId = localStorage.getItem(STORAGE_KEYS.SESSION);
  if (sessionId) {
    const dbUser = await obtenerUsuarioPorIdIndexedDB(sessionId);
    const lsUser = readUsers().find((u) => u.id === sessionId);
    currentUser = dbUser || lsUser || null;
  }

  setTimeout(() => {
    const splash = document.getElementById("splash-screen");
    if (splash) {
      splash.style.opacity = "0";
      splash.style.pointerEvents = "none";
      setTimeout(() => splash.classList.add("hidden"), 350);
    }

    if (currentUser) {
      ensureDailyFreshness(currentUser);
      ocultarPantallaAuth();
      renderAll();
      mostrarBienvenidaPorHora(currentUser.nombre);
    } else {
      mostrarPantallaAuth();
    }
  }, 900);
}

document.addEventListener("DOMContentLoaded", initApp);