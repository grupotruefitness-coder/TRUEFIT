/* ==========================================================================
   TRUE FITNESS — app.js (Completo + FAQ + Videos Completos + Historial Comidas)
   ========================================================================== */

const STORAGE_KEYS = {
  USERS: "tf_v22_users",
  SESSION: "tf_v22_session",
  SOUND: "tf_v22_sound",
  SOUND_PREFS: "tf_v22_sound_prefs",
  SUPABASE_CFG: "tf_v22_supabase_config",
  OFFLINE_RUTINAS: "tf_v22_offline_rutinas",
  PENDING_SYNC: "tf_v22_pending_sync"
};

const OFFLINE_CACHE_NAME = "truefitness-media-v1";

const DB_CONFIG = {
  name: "TrueFitnessDB",
  version: 2,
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

const PREGUNTAS_FRECUENTES = [
  {
    id: "faq_cuenta",
    pregunta: "¿Cómo se guardan mi cuenta y mis datos?",
    respuesta: "Se guardan localmente en tu dispositivo (localStorage e IndexedDB) y se respaldan en la nube si hay conexión. También puedes descargar un respaldo .json desde Perfil o el botón de ajustes (🎛️)."
  },
  {
    id: "faq_videos",
    pregunta: "¿Por qué los videos salen enmarcados sin recortarse?",
    respuesta: "El reproductor ajusta cada video completo a cuadro (horizontal o vertical) con 'object-fit: contain' en silencio para que veas todo el movimiento sin cortes."
  },
  {
    id: "faq_nutricion",
    pregunta: "¿Cómo funciona el historial diario de comidas?",
    respuesta: "Cada vez que agregas una comida en Desayuno, Comida, Cena o Snack se actualiza tu resumen del día y tu historial por fecha, indicando qué momentos registraste y cuáles faltaron. Puedes tocar un día del historial para ver su detalle o cargarlo."
  },
  {
    id: "faq_rutinas_offline",
    pregunta: "¿Puedo entrenar y ver rutinas sin internet?",
    respuesta: "Sí. En Entrenos puedes tocar 'Descargar rutina' o 'Todas' para guardar los archivos y videos en caché y usarlos sin conexión."
  },
  {
    id: "faq_planes",
    pregunta: "¿Qué diferencia hay entre Plan Básico, Plan Medio y Plan Premium?",
    respuesta: "Plan Básico incluye rutinas base, cronómetro con voz, nutrición, agua y respaldo. Plan Medio añade crear/editar rutinas y ajustar enfoque/descanso. Plan Premium añade conteo automático de pasos por sensor y fotos de progreso con cámara."
  }
];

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
const MOMENTOS_COMIDA = ["Desayuno", "Comida", "Cena", "Snack"];

const CATALOGO_RUTINAS = [
  {
    id: "definicion",
    titulo: "Definición Muscular",
    categoria: "Fuerza",
    proposito: "Tono limpio y control muscular progresivo",
    duracion: "45 Min.",
    calorias: 260,
    imagen: "definicionmuscular.jpeg",
    video: "def_1.mp4",
    ritmo: "Control y tono",
    guiaInicio: "Enfocada en técnica limpia, control excéntrico y tono muscular sin prisa.",
    ejercicios: [
      { id: "def_1", nombre: "Movilidad escapular y press suave", repsBase: "12-15 reps", segundosTrabajo: 30, segundosDescanso: 15, seccion: "Activación y Base", icon: "🌀", videoEjercicio: "def_1.mp4", cue: "Activa hombros y pecho con recorrido corto y fluido." },
      { id: "def_2", nombre: "Remo o jalón controlado al pecho", repsBase: "10-12 reps", segundosTrabajo: 40, segundosDescanso: 20, seccion: "Bloque Principal", icon: "🏋️", videoEjercicio: "def_2.mp4", cue: "Junta escápulas al final y regresa en 2-3 segundos." },
      { id: "def_3", nombre: "Sentadilla en copa o prensa", repsBase: "10-12 reps", segundosTrabajo: 40, segundosDescanso: 20, seccion: "Bloque Principal", icon: "🦵", videoEjercicio: "def_3.mp4", cue: "Baja estable hasta un rango cómodo y sube firme." },
      { id: "def_4", nombre: "Elevación de cadera isométrica", repsBase: "12-15 reps", segundosTrabajo: 30, segundosDescanso: 15, seccion: "Cierre y Control", icon: "🧘", videoEjercicio: "def_4.mp4", cue: "Sostén 1 segundo arriba y controla la bajada." }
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
    video: "fue_1.mp4",
    ritmo: "Fuerza progresiva",
    guiaInicio: "Diseñada para construir fuerza base con series firmes y descansos completos.",
    ejercicios: [
      { id: "fue_1", nombre: "Plancha frontal y activación de core", repsBase: "20-30 seg", segundosTrabajo: 30, segundosDescanso: 15, seccion: "Activación y Base", icon: "🛡️", videoEjercicio: "fue_1.mp4", cue: "Mantén abdomen firme y cadera alineada sin hundir." },
      { id: "fue_2", nombre: "Press de empuje / Flexión firme", repsBase: "8-10 reps", segundosTrabajo: 40, segundosDescanso: 25, seccion: "Bloque Principal", icon: "💪", videoEjercicio: "fue_2.mp4", cue: "Aplica fuerza estable al subir y cuida la muñeca." },
      { id: "fue_3", nombre: "Peso muerto rumano o desplante estable", repsBase: "8-10 reps", segundosTrabajo: 40, segundosDescanso: 25, seccion: "Bloque Principal", icon: "⚡", videoEjercicio: "fue_3.mp4", cue: "Espalda neutra y cadera atrás con control total." },
      { id: "fue_4", nombre: "Respiración y descarga de tensión", repsBase: "4-6 ciclos", segundosTrabajo: 25, segundosDescanso: 15, seccion: "Cierre y Control", icon: "🌿", videoEjercicio: "fue_4.mp4", cue: "Baja pulsaciones con exhalaciones largas." }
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
    video: "ful_1.mp4",
    ritmo: "Cuerpo completo",
    guiaInicio: "Combina movimientos de cuerpo entero y ritmo aeróbico adaptado a tu nivel.",
    ejercicios: [
      { id: "ful_1", nombre: "Paso rítmico y braceo coordinado", repsBase: "30 seg", segundosTrabajo: 30, segundosDescanso: 15, seccion: "Activación y Base", icon: "🚶", videoEjercicio: "ful_1.mp4", cue: "Aumenta el ritmo poco a poco y coordina brazos." },
      { id: "ful_2", nombre: "Sentadilla con empuje de brazos", repsBase: "12 reps", segundosTrabajo: 40, segundosDescanso: 20, seccion: "Bloque Principal", icon: "🔥", videoEjercicio: "ful_2.mp4", cue: "Conecta pierna y torso en un movimiento continuo." },
      { id: "ful_3", nombre: "Escaladores o caminadora a ritmo vivo", repsBase: "35 seg", segundosTrabajo: 35, segundosDescanso: 20, seccion: "Bloque Principal", icon: "🏃", videoEjercicio: "ful_3.mp4", cue: "Mantén respiración controlada sin perder postura." },
      { id: "ful_4", nombre: "Caminata suave y estiramiento final", repsBase: "30 seg", segundosTrabajo: 30, segundosDescanso: 15, seccion: "Cierre y Control", icon: "✨", videoEjercicio: "ful_4.mp4", cue: "Acompaña la vuelta a la calma de forma suave." }
    ]
  }
];

const ALTERNATIVAS_ARTICULARES = {
  rodilla: [
    { id: "art_rod_1", nombre: "Trabajo de torso y hombros sentado", repsBase: "12 reps", segundosTrabajo: 35, segundosDescanso: 20, seccion: "Bloque Principal", icon: "💪", videoEjercicio: "cuidado_articular.mp4", cue: "Sin impacto ni carga en las rodillas." },
    { id: "art_rod_2", nombre: "Caminadora plana a paso cómodo", repsBase: "30 seg", segundosTrabajo: 30, segundosDescanso: 20, seccion: "Cierre y Control", icon: "🚶", videoEjercicio: "cuidado_articular.mp4", cue: "Sin inclinación y con zancada corta." }
  ],
  espalda: [
    { id: "art_esp_1", nombre: "Press o curl con apoyo estable", repsBase: "12 reps", segundosTrabajo: 35, segundosDescanso: 20, seccion: "Bloque Principal", icon: "🧘", videoEjercicio: "cuidado_articular.mp4", cue: "Mantén postura erguida sin forzar la zona lumbar." },
    { id: "art_esp_2", nombre: "Paso suave con postura neutra", repsBase: "30 seg", segundosTrabajo: 30, segundosDescanso: 20, seccion: "Cierre y Control", icon: "🌿", videoEjercicio: "cuidado_articular.mp4", cue: "Evita inclinarte hacia adelante." }
  ],
  muneca: [
    { id: "art_mun_1", nombre: "Sentadilla libre sin apoyo en manos", repsBase: "12 reps", segundosTrabajo: 35, segundosDescanso: 20, seccion: "Bloque Principal", icon: "🦵", videoEjercicio: "cuidado_articular.mp4", cue: "Cero presión en las muñecas." },
    { id: "art_mun_2", nombre: "Caminata constante con manos libres", repsBase: "30 seg", segundosTrabajo: 30, segundosDescanso: 20, seccion: "Cierre y Control", icon: "🏃", videoEjercicio: "cuidado_articular.mp4", cue: "Relaja antebrazos y muñecas." }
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
let isAppOnline = typeof navigator !== "undefined" ? navigator.onLine !== false : true;
let cameraMediaStream = null;
let stepSensorActive = false;
let lastStepPeak = 0;
let wakeLockSentinel = null;

let cuidadoArticularActual = "ninguna";
let estiloHoyRutina = "Equilibrada";
let descansoExtraSegundos = 0;
let notaEnfoqueMedio = "Mantener técnica limpia y respiración constante";
let soundEnabled = localStorage.getItem(STORAGE_KEYS.SOUND) !== "false";

let soundPrefs = (() => {
  try {
    return Object.assign(
      {
        estilo: "energico",
        volumen: 0.09,
        vozActiva: true,
        avisarDescanso: true,
        avisarCambioRutina: true
      },
      JSON.parse(localStorage.getItem(STORAGE_KEYS.SOUND_PREFS) || "{}")
    );
  } catch (_) {
    return {
      estilo: "energico",
      volumen: 0.09,
      vozActiva: true,
      avisarDescanso: true,
      avisarCambioRutina: true
    };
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
let sharedAudioCtx = null;
let activeVideoBlobUrl = null;
let openFaqIds = new Set(["faq_nutricion"]);

/* ==========================================================================
   MODO OFFLINE / ONLINE, DESCARGA DE RUTINAS Y SERVICE WORKER (APK READY)
   ========================================================================== */
function getRutinasDescargadasMap() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.OFFLINE_RUTINAS) || "{}");
  } catch (_) {
    return {};
  }
}

function setRutinasDescargadasMap(map) {
  localStorage.setItem(STORAGE_KEYS.OFFLINE_RUTINAS, JSON.stringify(map || {}));
}

function estaRutinaDescargada(rutinaId) {
  const map = getRutinasDescargadasMap();
  return Boolean(map[rutinaId]);
}

function marcarPendienteSync(userId) {
  if (!userId) return;
  try {
    const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.PENDING_SYNC) || "[]");
    if (!list.includes(userId)) {
      list.push(userId);
      localStorage.setItem(STORAGE_KEYS.PENDING_SYNC, JSON.stringify(list));
    }
  } catch (_) {}
}

async function procesarColaSincronizacionOffline() {
  if (!isAppOnline || !supabaseConnected || !supabaseClient) return;
  try {
    const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.PENDING_SYNC) || "[]");
    if (!list.length) return;
    const users = readUsers();
    for (const uid of list) {
      const u = users.find((x) => x.id === uid) || (await obtenerUsuarioPorIdIndexedDB(uid));
      if (u) await sincronizarUsuarioConSupabase(u, true);
    }
    localStorage.removeItem(STORAGE_KEYS.PENDING_SYNC);
    showToast("☁️ Progreso offline sincronizado");
  } catch (_) {}
}

function actualizarIndicadorRed() {
  isAppOnline = navigator.onLine !== false;
  const pill = document.getElementById("tf-network-pill");
  if (pill) {
    pill.textContent = isAppOnline ? "🟢 Online" : "📴 Offline";
    pill.classList.toggle("is-offline", !isAppOnline);
  }
  actualizarEtiquetaSupabase();
}

function registrarServiceWorkerOffline() {
  if (!("serviceWorker" in navigator)) return;
  const isHttp = location.protocol === "http:" || location.protocol === "https:";
  if (!isHttp) return;
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

async function descargarRutinaOffline(rutinaId) {
  const todas = getTodasLasRutinas();
  const rutina = todas.find((r) => r.id === rutinaId);
  if (!rutina) return;

  const archivos = new Set();
  if (rutina.imagen) archivos.add(rutina.imagen);
  if (rutina.video) archivos.add(rutina.video);
  (rutina.ejercicios || []).forEach((e) => {
    if (e.videoEjercicio) archivos.add(e.videoEjercicio);
  });
  Object.values(ALTERNATIVAS_ARTICULARES).flat().forEach((a) => {
    if (a.videoEjercicio) archivos.add(a.videoEjercicio);
  });

  showToast(`⏳ Descargando "${rutina.titulo}" para usar sin internet...`);

  let guardados = 0;
  try {
    if ("caches" in window) {
      const cache = await caches.open(OFFLINE_CACHE_NAME);
      for (const ruta of archivos) {
        try {
          const resp = await fetch(ruta, { cache: "no-cache" });
          if (resp && resp.ok) {
            await cache.put(ruta, resp.clone());
            guardados += 1;
          }
        } catch (_) {}
      }
    }
  } catch (_) {}

  const map = getRutinasDescargadasMap();
  map[rutina.id] = {
    id: rutina.id,
    titulo: rutina.titulo,
    fecha: getTodayKey(),
    archivos: Array.from(archivos),
    cacheCount: guardados,
    snapshot: rutina
  };
  setRutinasDescargadasMap(map);

  vibrarHaptico([40, 30, 60]);
  reproducirEfectoApp("inicio");
  renderEntrenos();
  showToast(`📥 "${rutina.titulo}" lista offline (${guardados}/${archivos.size} archivos)`);
}

async function descargarTodasLasRutinasOffline() {
  const todas = getTodasLasRutinas();
  for (const r of todas) {
    await descargarRutinaOffline(r.id);
  }
  showToast("📥 Todas las rutinas quedaron disponibles sin internet");
}

async function eliminarDescargaOffline(rutinaId) {
  const map = getRutinasDescargadasMap();
  const info = map[rutinaId];
  if (!info) return;
  delete map[rutinaId];
  setRutinasDescargadasMap(map);

  try {
    if ("caches" in window && Array.isArray(info.archivos)) {
      const cache = await caches.open(OFFLINE_CACHE_NAME);
      for (const a of info.archivos) {
        await cache.delete(a);
      }
    }
  } catch (_) {}

  renderEntrenos();
  showToast("Descarga offline eliminada");
}

async function obtenerFuenteVideoOfflineSiExiste(srcRuta) {
  if (!srcRuta) return "";
  try {
    if ("caches" in window) {
      const cache = await caches.open(OFFLINE_CACHE_NAME);
      const cached = await cache.match(srcRuta);
      if (cached) {
        const blob = await cached.blob();
        if (activeVideoBlobUrl) URL.revokeObjectURL(activeVideoBlobUrl);
        activeVideoBlobUrl = URL.createObjectURL(blob);
        return activeVideoBlobUrl;
      }
    }
  } catch (_) {}
  return srcRuta;
}

/* ==========================================================================
   INNOVACIÓN MÓVIL: KEEP-AWAKE, HÁPTICA Y RESPALDO PORTABLE
   ========================================================================== */
async function activarPantallaSiempreEncendida(activar) {
  try {
    if (!("wakeLock" in navigator)) return;
    if (activar && !wakeLockSentinel) {
      wakeLockSentinel = await navigator.wakeLock.request("screen");
      wakeLockSentinel.addEventListener("release", () => {
        wakeLockSentinel = null;
      });
    } else if (!activar && wakeLockSentinel) {
      await wakeLockSentinel.release();
      wakeLockSentinel = null;
    }
  } catch (_) {}
}

function vibrarHaptico(patron = 45) {
  try {
    if (navigator.vibrate) navigator.vibrate(patron);
  } catch (_) {}
}

function exportarRespaldoUsuarioJSON() {
  if (!currentUser) return;
  const payload = {
    app: "TrueFitness",
    version: "apk-offline-1",
    exportadoEl: new Date().toISOString(),
    usuario: currentUser,
    rutinasOffline: getRutinasDescargadasMap()
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `TrueFitness_Respaldo_${currentUser.nombre.replace(/\s+/g, "_")}_${getTodayKey()}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast("💾 Respaldo descargado en tu dispositivo");
}

/* ==========================================================================
   COMPATIBILIDAD MÓVIL (iOS & ANDROID) Y ENCUADRE DE VIDEOS
   ========================================================================== */
function detectarPlataformaMovil() {
  const ua = navigator.userAgent || "";
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/i.test(ua);
  document.documentElement.classList.toggle("tf-ios", isIOS);
  document.documentElement.classList.toggle("tf-android", isAndroid);
  document.documentElement.classList.toggle("tf-mobile", isIOS || isAndroid);
}

function prepararReproductorVideoMovil(videoEl) {
  if (!videoEl) return;
  silenciarVideoElemento(videoEl);
  videoEl.setAttribute("muted", "");
  videoEl.setAttribute("playsinline", "");
  videoEl.setAttribute("webkit-playsinline", "");
  videoEl.setAttribute("preload", "metadata");
  videoEl.playsInline = true;
  videoEl.loop = true;

  if (!videoEl.dataset.listenersAttached) {
    videoEl.dataset.listenersAttached = "1";
    videoEl.addEventListener("loadedmetadata", () => {
      silenciarVideoElemento(videoEl);
    });
    videoEl.addEventListener("error", () => {
      const placeholder = document.getElementById("routine-slot-placeholder");
      const estadoEl = document.getElementById("slot-estado-video");
      const subEl = document.getElementById("routine-slot-sub");
      videoEl.classList.remove("has-src");
      if (placeholder) placeholder.classList.remove("hidden");
      if (estadoEl) estadoEl.textContent = isAppOnline ? "Video no disponible" : "Descarga la rutina para ver offline";
      if (subEl) subEl.textContent = isAppOnline
        ? "Verifica que el archivo .mp4 esté en la carpeta del proyecto."
        : "Sin internet: usa 'Descargar rutina' cuando tengas red para guardar los videos.";
    });
  }
}

function desbloquearAudioEnPrimerToque() {
  const unlock = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx && !sharedAudioCtx) {
        sharedAudioCtx = new AudioCtx();
      }
      if (sharedAudioCtx && sharedAudioCtx.state === "suspended") {
        sharedAudioCtx.resume().catch(() => {});
      }
      if ("speechSynthesis" in window) {
        window.speechSynthesis.getVoices();
      }
    } catch (_) {}
    window.removeEventListener("touchstart", unlock);
    window.removeEventListener("click", unlock);
  };
  window.addEventListener("touchstart", unlock, { passive: true });
  window.addEventListener("click", unlock, { passive: true });
}

/* ==========================================================================
   ANIMACIÓN DE FONDO MORADO
   ========================================================================== */
function iniciarAnimacionFondoMorado() {
  if (bgCanvasFrame) cancelAnimationFrame(bgCanvasFrame);
  const canvas = document.getElementById("canvas-movil");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const particulas = Array.from({ length: 20 }, (_, i) => ({
    x: (i * 47) % 420,
    y: (i * 83) % 760,
    r: 3.5 + (i % 5) * 1.5,
    vy: 0.38 + (i % 4) * 0.2,
    phase: i * 0.72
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
    t += 0.024;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let w = 0; w < 2; w++) {
      ctx.beginPath();
      const baseY = canvas.height * (0.28 + w * 0.42);
      for (let x = 0; x <= canvas.width; x += 12) {
        const y = baseY + Math.sin(x * 0.018 + t + w * 1.8) * 26 + Math.cos(x * 0.009 - t * 0.7) * 12;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = w === 0 ? "rgba(139, 92, 246, 0.24)" : "rgba(192, 132, 252, 0.26)";
      ctx.lineWidth = 2.3;
      ctx.stroke();
    }

    for (const p of particulas) {
      p.y -= p.vy;
      p.x += Math.sin(t + p.phase) * 0.5;
      if (p.y < -15) {
        p.y = canvas.height + 15;
        p.x = Math.random() * canvas.width;
      }

      const grad = ctx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, p.r * 2.5);
      grad.addColorStop(0, "rgba(147, 51, 234, 0.45)");
      grad.addColorStop(1, "rgba(147, 51, 234, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }

    bgCanvasFrame = requestAnimationFrame(frame);
  }

  frame();
}

/* ==========================================================================
   SISTEMA DE VOZ DEL ENTRENADOR + SONIDOS VARIADOS
   ========================================================================== */
function hablarEntrenador(frase, interrumpir = true) {
  if (!soundEnabled || soundPrefs.vozActiva === false) return;
  if (!("speechSynthesis" in window) || !frase) return;

  try {
    if (interrumpir) {
      window.speechSynthesis.cancel();
    }
    const utter = new SpeechSynthesisUtterance(String(frase));
    utter.lang = "es-MX";
    utter.rate = 1.02;
    utter.pitch = 1.05;
    utter.volume = 1.0;

    const voces = window.speechSynthesis.getVoices();
    const vozEs = voces.find((v) => v.lang && v.lang.toLowerCase().startsWith("es"));
    if (vozEs) utter.voice = vozEs;

    window.speechSynthesis.speak(utter);
  } catch (_) {}
}

function getTipoOndaSonido() {
  if (soundPrefs.estilo === "suave") return "sine";
  if (soundPrefs.estilo === "campana") return "triangle";
  if (soundPrefs.estilo === "pulso") return "sawtooth";
  return "triangle";
}

function getEscalaBaseSonido() {
  if (soundPrefs.estilo === "suave") return 0.85;
  if (soundPrefs.estilo === "campana") return 1.12;
  if (soundPrefs.estilo === "pulso") return 1.05;
  return 1.0;
}

function reproducirSecuenciaNotas(notas = []) {
  if (!soundEnabled || !notas.length) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
    if (sharedAudioCtx.state === "suspended") sharedAudioCtx.resume().catch(() => {});

    const ctx = sharedAudioCtx;
    const volBase = Math.max(0.01, Math.min(0.24, Number(soundPrefs.volumen) || 0.09));
    const onda = getTipoOndaSonido();
    const mult = getEscalaBaseSonido();

    let cursor = ctx.currentTime + 0.01;
    notas.forEach((n) => {
      const dur = Math.max(0.05, Number(n.dur) || 0.12);
      const pausa = Math.max(0, Number(n.gap) || 0.02);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = n.wave || onda;
      osc.frequency.setValueAtTime((n.freq || 520) * mult, cursor);
      if (n.endFreq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(80, n.endFreq * mult), cursor + dur);
      }

      const pico = volBase * (n.gainMult || 1);
      gain.gain.setValueAtTime(0.001, cursor);
      gain.gain.linearRampToValueAtTime(pico, cursor + Math.min(0.02, dur * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.001, cursor + dur);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(cursor);
      osc.stop(cursor + dur + 0.01);

      cursor += dur + pausa;
    });
  } catch (_) {}
}

function reproducirEfectoApp(evento = "inicio") {
  if (!soundEnabled) return;
  if (evento === "descanso" && !soundPrefs.avisarDescanso) return;
  if (evento === "rutina" && !soundPrefs.avisarCambioRutina) return;

  const secuencias = {
    inicio: [
      { freq: 523.25, dur: 0.09, gap: 0.02, gainMult: 0.9 },
      { freq: 659.25, dur: 0.11, gap: 0.02, gainMult: 1.0 },
      { freq: 783.99, dur: 0.15, gap: 0, gainMult: 1.1 }
    ],
    ejercicio: [
      { freq: 587.33, dur: 0.08, gap: 0.02, gainMult: 0.95 },
      { freq: 880.00, dur: 0.14, gap: 0, gainMult: 1.1 }
    ],
    descanso: [
      { freq: 587.33, endFreq: 493.88, dur: 0.16, gap: 0.03, wave: "sine", gainMult: 0.95 },
      { freq: 440.00, endFreq: 392.00, dur: 0.20, gap: 0, wave: "sine", gainMult: 0.9 }
    ],
    rutina: [
      { freq: 440.00, dur: 0.08, gap: 0.02, gainMult: 0.85 },
      { freq: 554.37, dur: 0.08, gap: 0.02, gainMult: 0.95 },
      { freq: 659.25, dur: 0.14, gap: 0, gainMult: 1.05 }
    ],
    fin: [
      { freq: 523.25, dur: 0.10, gap: 0.02, gainMult: 0.95 },
      { freq: 659.25, dur: 0.10, gap: 0.02, gainMult: 1.0 },
      { freq: 783.99, dur: 0.12, gap: 0.02, gainMult: 1.05 },
      { freq: 1046.50, dur: 0.24, gap: 0, gainMult: 1.15 }
    ],
    comida: [
      { freq: 659.25, dur: 0.08, gap: 0.02, wave: "sine", gainMult: 0.85 },
      { freq: 783.99, dur: 0.12, gap: 0, wave: "sine", gainMult: 0.95 }
    ],
    agua: [
      { freq: 420.00, endFreq: 760.00, dur: 0.12, gap: 0, wave: "sine", gainMult: 0.9 }
    ],
    mensaje: [
      { freq: 587.33, dur: 0.08, gap: 0.02, wave: "triangle", gainMult: 0.9 },
      { freq: 783.99, dur: 0.08, gap: 0.02, wave: "triangle", gainMult: 0.95 },
      { freq: 987.77, dur: 0.14, gap: 0, wave: "triangle", gainMult: 1.05 }
    ],
    foto: [
      { freq: 920.00, dur: 0.06, gap: 0.03, wave: "triangle", gainMult: 0.95 },
      { freq: 690.00, dur: 0.09, gap: 0, wave: "sine", gainMult: 0.85 }
    ],
    tick: [
      { freq: 740.00, dur: 0.05, gap: 0, wave: "sine", gainMult: 0.65 }
    ]
  };

  reproducirSecuenciaNotas(secuencias[evento] || secuencias.inicio);
}

function playTone(freq = 580, duration = 0.12) {
  reproducirSecuenciaNotas([{ freq, dur: duration, gap: 0, gainMult: 0.9 }]);
}

function abrirModalConfigSonidos() {
  const backdrop = document.getElementById("app-modal");
  const titulo = document.getElementById("modal-titulo");
  const cuerpo = document.getElementById("modal-cuerpo");
  if (!backdrop || !titulo || !cuerpo) return;

  titulo.textContent = "Voz, Sonidos y Respaldo";
  cuerpo.innerHTML = `
    <label class="safety-check-row">
      <input type="checkbox" id="cfg-voz-activa" ${soundPrefs.vozActiva !== false ? "checked" : ""}>
      <span>🎙️ Guía por voz ("¿Listo?", "Faltan tantos segundos", "Inicia tu descanso")</span>
    </label>
    <div class="modal-field">
      <label for="cfg-sonido-estilo">Estilo de efectos de sonido</label>
      <select id="cfg-sonido-estilo">
        <option value="suave" ${soundPrefs.estilo === "suave" ? "selected" : ""}>🌿 Suave (ondas puras)</option>
        <option value="energico" ${soundPrefs.estilo === "energico" ? "selected" : ""}>⚡ Enérgico (acordes dinámicos)</option>
        <option value="campana" ${soundPrefs.estilo === "campana" ? "selected" : ""}>🔔 Campana (timbre claro)</option>
        <option value="pulso" ${soundPrefs.estilo === "pulso" ? "selected" : ""}>🎛️ Pulso (ritmo marcado)</option>
      </select>
    </div>
    <div class="modal-field">
      <label for="cfg-sonido-vol">Volumen efectos (${Math.round((soundPrefs.volumen || 0.09) * 400)}%)</label>
      <input type="range" id="cfg-sonido-vol" min="0.02" max="0.24" step="0.02" value="${soundPrefs.volumen || 0.09}">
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
      <button type="button" class="btn-ghost-sm" onclick="probarVoz('listo')">🎙️ ¿Listo?</button>
      <button type="button" class="btn-ghost-sm" onclick="probarVoz('descanso')">🛋️ Descanso</button>
      <button type="button" class="btn-ghost-sm" onclick="exportarRespaldoUsuarioJSON()">💾 Respaldo</button>
    </div>
    <button type="button" class="btn-primary btn-full" onclick="guardarModalSonidos()">Guardar preferencias</button>
  `;
  backdrop.classList.remove("hidden");
}

function probarVoz(tipo) {
  soundEnabled = true;
  syncSoundButton();
  if (tipo === "listo") {
    reproducirEfectoApp("inicio");
    hablarEntrenador("¿Listo? Faltan 10 segundos. Inicia tu rutina.");
  } else if (tipo === "descanso") {
    reproducirEfectoApp("descanso");
    hablarEntrenador("Inicia tu descanso de 15 segundos.");
  } else {
    reproducirEfectoApp("fin");
    hablarEntrenador("Rutina completada. ¡Excelente trabajo!");
  }
}

function guardarModalSonidos() {
  guardarPreferenciasSonido({
    vozActiva: Boolean(document.getElementById("cfg-voz-activa")?.checked),
    estilo: document.getElementById("cfg-sonido-estilo")?.value || "energico",
    volumen: Number(document.getElementById("cfg-sonido-vol")?.value || 0.09),
    avisarDescanso: Boolean(document.getElementById("cfg-sonido-descanso")?.checked),
    avisarCambioRutina: Boolean(document.getElementById("cfg-sonido-rutina")?.checked)
  });
  cerrarModal();
  reproducirEfectoApp("inicio");
  hablarEntrenador("Preferencias guardadas.");
  showToast("Preferencias guardadas");
}

/* ==========================================================================
   SEGURIDAD DE CUENTAS REALES, CONTRASEÑAS Y MEMBRESÍAS
   ========================================================================== */
function esEmailValido(email) {
  const clean = String(email || "").trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(clean);
}

function esCuentaUsuarioValida(user) {
  if (!user || typeof user !== "object") return false;
  if (!user.id || !esEmailValido(user.email)) return false;
  if (!user.nombre || String(user.nombre).trim().length < 2) return false;
  if (!user.password || String(user.password).trim().length < 4) return false;
  return true;
}

function formatearNombrePlanHeader(planRaw) {
  if (planRaw === "Medio") return "Plan Medio";
  if (planRaw === "Premium") return "Plan Premium";
  return "Plan Básico";
}

function sincronizarTextoPlanesArriba() {
  const planActual = getPlanActualUsuario();
  const tag = document.getElementById("header-plan-tag");
  if (tag) tag.textContent = formatearNombrePlanHeader(planActual);

  document.querySelectorAll(".top-plan-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.plan === planActual);
  });
}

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
  const ingresado = String(passwordIngresado || "");
  if (!user || !user.password || !ingresado.trim()) return false;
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
  activarPantallaSiempreEncendida(false);
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }

  const videoSlot = document.getElementById("routine-slot-video");
  if (videoSlot) {
    videoSlot.pause();
    videoSlot.removeAttribute("src");
    videoSlot.classList.remove("has-src");
  }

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

async function guardarFotoProgresoEnDB(userId, dataUrl, fecha, metaExtra = {}) {
  const db = await abrirBaseDeDatos();
  if (!db) return null;
  const photoId = "photo_" + Date.now();
  const hora = getHoraActualTexto();
  const record = {
    id: photoId,
    userId,
    fecha,
    hora,
    peso: metaExtra.peso ?? null,
    imc: metaExtra.imc ?? null,
    imageData: dataUrl
  };

  return new Promise((resolve) => {
    const tx = db.transaction(DB_CONFIG.storeProgressPhotos, "readwrite");
    tx.objectStore(DB_CONFIG.storeProgressPhotos).put(record);
    tx.oncomplete = () => resolve(record);
    tx.onerror = () => resolve(null);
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

async function sincronizarUsuarioConSupabase(user, silencioso = false) {
  if (!user) return;
  if (!isAppOnline || !supabaseConnected || !supabaseClient) {
    marcarPendienteSync(user.id);
    return;
  }
  try {
    const { error } = await supabaseClient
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
    if (error && !silencioso) marcarPendienteSync(user.id);
  } catch (_) {
    marcarPendienteSync(user.id);
  }
}

async function buscarUsuarioEnSupabasePorEmail(email) {
  if (!isAppOnline || !supabaseConnected || !supabaseClient || !email) return null;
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
  if (lbl) lbl.textContent = isAppOnline ? (supabaseConnected ? "Online • Sync ✓" : "Online • Guardado ✓") : "Offline • Guardado ✓";
  sincronizarTextoPlanesArriba();
}

/* ==========================================================================
   UTILIDADES Y ESTADO DEL USUARIO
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

function getHoraActualTexto() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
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
  if (soundEnabled) {
    reproducirEfectoApp("inicio");
    hablarEntrenador("Voz y sonidos activados.");
  } else if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  showToast(soundEnabled ? "Voz y sonido activados" : "Voz y sonido silenciados");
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
    avatarTipo: "simple",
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
    historialPeso: [{ fecha: hoy, hora: getHoraActualTexto(), peso, imc }],
    rutinaActivaId: "definicion",
    rutinasPersonalizadas: [],
    ejerciciosCompletadosIds: [],
    historialSesiones: [],
    historialNutricionDias: [],
    historialMensajes: [],
    fotosProgresoMeta: [],
    comidasGuardadas: [],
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

function sincronizarHistorialDiaNutricion(user) {
  if (!user) return;
  ensureDailyFreshness(user);
  if (!Array.isArray(user.historialNutricionDias)) {
    user.historialNutricionDias = [];
  }

  const reg = user.registroDiario;
  const comidas = Array.isArray(reg.comidas) ? reg.comidas : [];
  const totalKcal = comidas.reduce((a, c) => a + (c.kcal || 0), 0);
  const totalProt = comidas.reduce((a, c) => a + (c.prot || 0), 0);
  const totalCarb = comidas.reduce((a, c) => a + (c.carb || 0), 0) + (reg.macrosExtra?.carb || 0);
  const totalGras = comidas.reduce((a, c) => a + (c.gras || 0), 0) + (reg.macrosExtra?.gras || 0);

  const momentosRegistrados = MOMENTOS_COMIDA.filter((m) =>
    comidas.some((c) => c.tipo === m)
  );
  const momentosFaltantes = MOMENTOS_COMIDA.filter((m) =>
    !momentosRegistrados.includes(m)
  );

  const desgloseMomentos = MOMENTOS_COMIDA.map((m) => {
    const itemsM = comidas.filter((c) => c.tipo === m);
    return {
      tipo: m,
      cantidad: itemsM.length,
      kcal: itemsM.reduce((s, x) => s + (x.kcal || 0), 0),
      nombres: itemsM.map((x) => x.nombre)
    };
  });

  const resumenDia = {
    fecha: reg.fecha,
    totalComidas: comidas.length,
    kcal: totalKcal,
    prot: totalProt,
    carb: totalCarb,
    gras: totalGras,
    vasosAgua: reg.vasosAgua || 0,
    momentosRegistrados,
    momentosFaltantes,
    desgloseMomentos,
    items: comidas.map((c) => ({
      tipo: c.tipo,
      nombre: c.nombre,
      kcal: c.kcal || 0,
      prot: c.prot || 0,
      carb: c.carb || 0,
      gras: c.gras || 0,
      cantidad: c.cantidad || 1,
      unidad: c.unidad || "porciones",
      unidadLabel: c.unidadLabel || "porciones",
      porciones: c.porciones || 1,
      hora: c.hora || ""
    }))
  };

  if (comidas.length === 0 && (reg.vasosAgua || 0) === 0 && totalCarb === 0 && totalGras === 0) {
    user.historialNutricionDias = user.historialNutricionDias.filter((d) => d.fecha !== reg.fecha);
    return;
  }

  const idx = user.historialNutricionDias.findIndex((d) => d.fecha === reg.fecha);
  if (idx >= 0) {
    user.historialNutricionDias[idx] = resumenDia;
  } else {
    user.historialNutricionDias.unshift(resumenDia);
  }
  user.historialNutricionDias.sort((a, b) => b.fecha.localeCompare(a.fecha));
  user.historialNutricionDias = user.historialNutricionDias.slice(0, 30);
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
  if (!Array.isArray(user.historialNutricionDias)) user.historialNutricionDias = [];
  if (!Array.isArray(user.historialMensajes)) user.historialMensajes = [];
  if (!Array.isArray(user.fotosProgresoMeta)) user.fotosProgresoMeta = [];
}

function saveCurrentUser() {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  sincronizarHistorialDiaNutricion(currentUser);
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
  if (nombrePantalla === "soporte") {
    renderFAQ();
    renderHistorialMensajes();
  }
}

/* ==========================================================================
   VENTANA PREVIA DE RUTINA + CRONÓMETRO CON VOZ + EDICIÓN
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
      <b>Condición física:</b> ${nivel.nombre} (${nivel.series} series por ejercicio). Revisa la lista dividida y confirma para iniciar el contador con guía de voz.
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
  hablarEntrenador(`¿Listo? Revisa los ejercicios de ${rutina.titulo}.`);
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
  hablarEntrenador(`¿Listo? Iniciamos con ${primero ? primero.nombre : "el primer ejercicio"}. Faltan ${timerSeconds} segundos.`);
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
        <label for="ee-video">Video del ejercicio (archivo .mp4 sin sonido)</label>
        <input type="text" id="ee-video" maxlength="160" placeholder="Ej. def_1.mp4" value="${ej.videoEjercicio || ""}">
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

function silenciarVideoElemento(videoEl) {
  if (!videoEl) return;
  videoEl.muted = true;
  videoEl.defaultMuted = true;
  videoEl.volume = 0;
}

async function actualizarMediaEjercicioUnico(ej) {
  const videoSlot = document.getElementById("routine-slot-video");
  const placeholder = document.getElementById("routine-slot-placeholder");
  const iconEl = document.getElementById("exercise-slot-icon");
  const titleEl = document.getElementById("routine-slot-title");
  const subEl = document.getElementById("routine-slot-sub");
  const estadoEl = document.getElementById("slot-estado-video");

  prepararReproductorVideoMovil(videoSlot);

  if (esFaseDescanso) {
    if (videoSlot) {
      videoSlot.pause();
      videoSlot.removeAttribute("src");
      videoSlot.load();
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
    ? `Vista completa sin recortes: ${ej.nombre}`
    : `Espacio reservado para "${ej?.nombre || "este ejercicio"}".`;
  if (estadoEl) estadoEl.textContent = ej?.videoEjercicio ? "Cuadro completo activo" : "Sin video asignado";

  if (ej?.videoEjercicio && videoSlot) {
    prepararReproductorVideoMovil(videoSlot);
    const fuenteFinal = await obtenerFuenteVideoOfflineSiExiste(ej.videoEjercicio);
    if (videoSlot.dataset.logicalSrc !== ej.videoEjercicio) {
      videoSlot.dataset.logicalSrc = ej.videoEjercicio;
      videoSlot.src = fuenteFinal;
      videoSlot.load();
    }
    videoSlot.classList.add("has-src");
    videoSlot.play().catch(() => {});
    if (placeholder) placeholder.classList.add("hidden");
  } else {
    if (videoSlot) {
      videoSlot.pause();
      videoSlot.removeAttribute("src");
      videoSlot.dataset.logicalSrc = "";
      videoSlot.load();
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

function anunciarSegundosVoz(segundosRestantes) {
  if (segundosRestantes === 15) {
    hablarEntrenador("Faltan 15 segundos.", false);
  } else if (segundosRestantes === 10) {
    hablarEntrenador("Faltan 10 segundos.", false);
  } else if (segundosRestantes === 5) {
    hablarEntrenador("Faltan 5 segundos.", false);
  } else if (segundosRestantes <= 3 && segundosRestantes >= 1) {
    reproducirEfectoApp("tick");
    vibrarHaptico(25);
    hablarEntrenador(String(segundosRestantes), false);
  }
}

function iniciarIntervaloContador() {
  clearInterval(timerInterval);
  timerRunning = true;
  activarPantallaSiempreEncendida(true);
  vibrarHaptico([40, 30, 50]);
  actualizarBotonEntrenarEstado();
  reproducirEfectoApp("inicio");

  timerInterval = setInterval(() => {
    timerSeconds -= 1;
    actualizarDisplayTimer();
    if (timerSeconds > 0) {
      anunciarSegundosVoz(timerSeconds);
    } else {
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
    vibrarHaptico([80, 40, 80]);
    reproducirEfectoApp("descanso");
    hablarEntrenador(`Inicia tu descanso de ${timerSeconds} segundos.`);
    showToast(`Descanso: ${timerSeconds}s`);
  } else {
    esFaseDescanso = false;
    const esUltimo = ejercicioActualIdx >= ejercicios.length - 1;
    if (esUltimo) {
      clearInterval(timerInterval);
      timerRunning = false;
      activarPantallaSiempreEncendida(false);
      ejercicioActualIdx = 0;
      timerTotalBloque = ejercicios[0]?.segundosTrabajo || 30;
      timerSeconds = timerTotalBloque;
      vibrarHaptico([100, 50, 100, 50, 140]);
      reproducirEfectoApp("fin");
      hablarEntrenador("Rutina completada. ¡Excelente trabajo! Presiona finalizar entrenamiento para guardar tus puntos.");
      showToast("🎉 Rutina completada");
    } else {
      ejercicioActualIdx += 1;
      const siguiente = ejercicios[ejercicioActualIdx] || { segundosTrabajo: 30 };
      timerTotalBloque = siguiente.segundosTrabajo || 30;
      timerSeconds = timerTotalBloque;
      vibrarHaptico([50, 30, 70]);
      reproducirEfectoApp("ejercicio");
      hablarEntrenador(`¿Listo? Siguiente ejercicio: ${siguiente.nombre}. Faltan ${timerSeconds} segundos.`);
      showToast(`Siguiente ejercicio: ${siguiente.nombre}`);
    }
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
    activarPantallaSiempreEncendida(false);
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    actualizarBotonEntrenarEstado();
    syncCoachWithActiveRoutine();
    showToast("Contador pausado");
  } else {
    iniciarIntervaloContador();
    syncCoachWithActiveRoutine();
    hablarEntrenador(`Continuamos. Faltan ${timerSeconds} segundos.`);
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
  vibrarHaptico(60);
  reproducirEfectoApp("descanso");
  hablarEntrenador(`Inicia tu descanso de ${timerSeconds} segundos.`);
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
  vibrarHaptico(40);
  reproducirEfectoApp("ejercicio");
  hablarEntrenador(`¿Listo? ${sig.nombre}. Faltan ${timerSeconds} segundos.`);
  syncCoachWithActiveRoutine();
  showToast(`Ejercicio: ${sig.nombre}`);
}

function resetEntrenoGuiado() {
  clearInterval(timerInterval);
  timerRunning = false;
  activarPantallaSiempreEncendida(false);
  esFaseDescanso = false;
  ejercicioActualIdx = 0;
  const rutina = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rutina);
  timerTotalBloque = ejercicios[0]?.segundosTrabajo || 30;
  timerSeconds = timerTotalBloque;
  syncCoachWithActiveRoutine();
  hablarEntrenador("Contador reiniciado.");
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
  hablarEntrenador(`¿Listo? Iniciamos ${ejercicios[idx].nombre}. Faltan ${timerSeconds} segundos.`);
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
  activarPantallaSiempreEncendida(false);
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
    vibrarHaptico(35);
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
    hora: getHoraActualTexto(),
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
  vibrarHaptico([90, 40, 120]);
  reproducirEfectoApp("fin");
  hablarEntrenador("Rutina completada. ¡Excelente trabajo!");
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

function renderBarraOfflineEnEntrenos(rutina) {
  const screen = document.getElementById("screen-entrenos");
  if (!screen) return;

  let bar = document.getElementById("tf-offline-routines-bar");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "tf-offline-routines-bar";
    bar.className = "tf-offline-bar";
    screen.insertBefore(bar, screen.firstChild);
  }

  const descargada = estaRutinaDescargada(rutina.id);
  const totalDescargadas = Object.keys(getRutinasDescargadasMap()).length;

  bar.innerHTML = `
    <div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;">
      <span id="tf-network-pill" class="tf-net-badge ${isAppOnline ? "" : "is-offline"}">${isAppOnline ? "🟢 Online" : "📴 Offline"}</span>
      <span style="font-size:0.72rem; font-weight:700; color:var(--text-body);">
        ${descargada ? "✅ Rutina guardada sin internet" : `Offline: ${totalDescargadas} rutina(s)`}
      </span>
    </div>
    <div style="display:flex; align-items:center; gap:0.35rem;">
      ${descargada
        ? `<button type="button" class="btn-chip" onclick="eliminarDescargaOffline('${rutina.id}')">🗑️ Quitar offline</button>`
        : `<button type="button" class="btn-chip" onclick="descargarRutinaOffline('${rutina.id}')">📥 Descargar rutina</button>`
      }
      <button type="button" class="btn-chip" onclick="descargarTodasLasRutinasOffline()" title="Descargar todas las rutinas y videos">📦 Todas</button>
    </div>
  `;
}

function renderEntrenos() {
  if (!currentUser) return;
  const rutina = getRutinaActiva();
  const todas = getTodasLasRutinas();
  const nivel = getNivelInfo(currentUser.xp || 0);

  renderBarraOfflineEnEntrenos(rutina);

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
    grid.innerHTML = todas.map((r) => {
      const offlineOk = estaRutinaDescargada(r.id);
      return `
        <div class="plan-card ${r.id === rutina.id ? "active-plan" : ""}" onclick="seleccionarRutina('${r.id}')">
          <img src="${r.imagen}" alt="${r.titulo}" class="plan-thumb">
          <h4>${r.titulo} ${offlineOk ? "📥" : ""}</h4>
          <span>${r.proposito || r.categoria}</span>
          <button type="button" class="btn-chip">${r.id === rutina.id ? "Elegida" : "Seleccionar"}</button>
        </div>
      `;
    }).join("");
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
   NUTRICIÓN E HISTORIAL DIARIO POR MOMENTO DEL DÍA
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

function registrarEnFrecuentesSiAplica(nombre, cantidad, unidad, tipo) {
  if (!currentUser) return;
  const clave = nombre.trim().toLowerCase();
  const existente = currentUser.comidasGuardadas.find(
    (f) => f.nombre.trim().toLowerCase() === clave
  );
  if (existente) {
    existente.veces = (existente.veces || 1) + 1;
    existente.cantidad = cantidad;
    existente.unidad = unidad;
    existente.tipo = tipo;
  } else {
    let repeticionesHistoricas = 0;
    (currentUser.historialNutricionDias || []).forEach((d) => {
      if ((d.items || []).some((it) => it.nombre.trim().toLowerCase() === clave)) {
        repeticionesHistoricas += 1;
      }
    });
    if (repeticionesHistoricas >= 1) {
      currentUser.comidasGuardadas.unshift({
        nombre: nombre.trim(),
        cantidad,
        unidad,
        tipo,
        veces: repeticionesHistoricas + 1
      });
      currentUser.comidasGuardadas = currentUser.comidasGuardadas.slice(0, 8);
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
    hora: getHoraActualTexto(),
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

  registrarEnFrecuentesSiAplica(descripcion, est.cantidad, est.unidad, tipo);
  evaluarInsigniasAutomaticas();
  saveCurrentUser();
  reproducirEfectoApp("comida");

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
    showToast(`Guardado en ${tipo}: ${descripcion} (${est.kcal} kcal)`);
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
  const idx = currentUser.comidasGuardadas.findIndex(
    (f) => f.nombre.trim().toLowerCase() === descripcion.toLowerCase()
  );
  if (idx >= 0) {
    currentUser.comidasGuardadas[idx] = { nombre: descripcion, cantidad, unidad, tipo, veces: (currentUser.comidasGuardadas[idx].veces || 1) + 1 };
  } else {
    currentUser.comidasGuardadas.unshift({ nombre: descripcion, cantidad, unidad, tipo, veces: 1 });
  }
  currentUser.comidasGuardadas = currentUser.comidasGuardadas.slice(0, 8);
  saveCurrentUser();
  renderNutricion();
  showToast("⭐ Guardada en comidas frecuentes");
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
    hora: getHoraActualTexto(),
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
  registrarEnFrecuentesSiAplica(nombre, 1, "porciones", "Snack");
  evaluarInsigniasAutomaticas();
  saveCurrentUser();
  reproducirEfectoApp("comida");
  renderNutricion();
  showToast("+25g proteína registrada");
}

function sumarMacro(tipoMacro, gramos) {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  currentUser.registroDiario.macrosExtra[tipoMacro] = (currentUser.registroDiario.macrosExtra[tipoMacro] || 0) + gramos;
  saveCurrentUser();
  reproducirEfectoApp("comida");
  renderNutricion();
  showToast(`+${gramos}g ${tipoMacro === "carb" ? "carbos" : "grasas"}`);
}

function setVasosAgua(n) {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  currentUser.registroDiario.vasosAgua = currentUser.registroDiario.vasosAgua === n ? n - 1 : n;
  evaluarInsigniasAutomaticas();
  saveCurrentUser();
  reproducirEfectoApp("agua");
  renderNutricion();
  renderInicio();
  renderPerfil();
}

function verDetalleDiaNutricion(fechaKey) {
  if (!currentUser) return;
  const dia = (currentUser.historialNutricionDias || []).find((d) => d.fecha === fechaKey);
  if (!dia) return;

  const backdrop = document.getElementById("app-modal");
  const titulo = document.getElementById("modal-titulo");
  const cuerpo = document.getElementById("modal-cuerpo");
  if (!backdrop || !titulo || !cuerpo) return;

  titulo.textContent = `Comidas del ${dia.fecha}`;
  const bloquesHtml = MOMENTOS_COMIDA.map((m) => {
    const itemsM = (dia.items || []).filter((it) => it.tipo === m);
    if (!itemsM.length) {
      return `<div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:0.5rem 0.65rem;">
        <strong style="font-size:0.74rem; color:var(--text-muted);">${m}:</strong>
        <span style="font-size:0.72rem; color:var(--text-muted);"> Sin registro este día</span>
      </div>`;
    }
    const subKcal = itemsM.reduce((s, x) => s + (x.kcal || 0), 0);
    return `<div style="background:#faf5ff; border:1px solid var(--border-purple); border-radius:12px; padding:0.55rem 0.65rem;">
      <div style="display:flex; justify-content:space-between; font-size:0.75rem; font-weight:800; color:var(--purple-dark); margin-bottom:0.2rem;">
        <span>${m}</span>
        <span>${subKcal} kcal</span>
      </div>
      ${itemsM.map((it) => `<div style="font-size:0.73rem; color:var(--text-body);">• ${it.nombre} (${it.cantidad || 1} ${it.unidadLabel || "porciones"}) — ${it.kcal} kcal</div>`).join("")}
    </div>`;
  }).join("");

  cuerpo.innerHTML = `
    <p style="font-size:0.75rem; color:var(--text-muted);">
      Total: <b>${dia.kcal} kcal</b> • ${dia.prot}g Prot • ${dia.carb}g Carb • ${dia.gras}g Gras • ${dia.vasosAgua} vaso(s) agua
    </p>
    <div style="display:flex; flex-direction:column; gap:0.45rem; max-height:260px; overflow:auto;">
      ${bloquesHtml}
    </div>
  `;
  backdrop.classList.remove("hidden");
}

function renderHistorialComidasPorDia() {
  const cont = document.getElementById("historial-comidas-por-dia");
  const countEl = document.getElementById("nutri-history-days-count");
  if (!currentUser || !cont) return;

  sincronizarHistorialDiaNutricion(currentUser);
  const dias = currentUser.historialNutricionDias || [];
  if (countEl) countEl.textContent = `${dias.length} ${dias.length === 1 ? "día" : "días"}`;

  if (!dias.length) {
    cont.innerHTML = `<div class="history-row"><span>Aún no hay historial diario de comidas guardado.</span></div>`;
    return;
  }

  cont.innerHTML = dias.slice(0, 10).map((d) => {
    const desglose = d.desgloseMomentos || MOMENTOS_COMIDA.map((m) => {
      const itemsM = (d.items || []).filter((c) => c.tipo === m);
      return {
        tipo: m,
        cantidad: itemsM.length,
        kcal: itemsM.reduce((s, x) => s + (x.kcal || 0), 0)
      };
    });

    const resumenMomentos = desglose
      .filter((x) => x.cantidad > 0)
      .map((x) => `${x.tipo} (${x.cantidad}: ${x.kcal} kcal)`)
      .join(" • ");

    const faltTxt = d.momentosFaltantes && d.momentosFaltantes.length
      ? `Sin registrar: ${d.momentosFaltantes.join(", ")}`
      : "Todos los momentos cubiertos";

    return `
      <div class="history-row" style="flex-direction:column; align-items:flex-start; gap:0.25rem; cursor:pointer;" onclick="verDetalleDiaNutricion('${d.fecha}')">
        <div style="display:flex; justify-content:space-between; width:100%; gap:0.4rem;">
          <b>${d.fecha}</b>
          <span class="history-imc-pill">${d.kcal} kcal • ${d.totalComidas} comida(s)</span>
        </div>
        <span style="font-size:0.71rem; color:var(--text-body);">${resumenMomentos || "Sin comidas registradas"} • ${d.vasosAgua} vaso(s) agua</span>
        <span style="font-size:0.69rem; color:var(--text-muted);">${faltTxt} • Toca para ver detalle</span>
      </div>
    `;
  }).join("");
}

function renderNutricion() {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  sincronizarHistorialDiaNutricion(currentUser);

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

  const badge = document.getElementById("cal-status-pill");
  const tit = document.getElementById("kcal-opinion-titulo");
  const txt = document.getElementById("kcal-opinion-texto");
  const sug = document.getElementById("nutri-sugerencia-alimentos");

  const sinCena = !comidas.some((c) => c.tipo === "Cena");
  const sinSnack = !comidas.some((c) => c.tipo === "Snack");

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
    } else if (new Date().getHours() >= 19 && sinCena) {
      sug.textContent = "🌙 Hoy no has registrado cena; si tienes hambre ligera, elige algo equilibrado o descansa si ya cubriste tu energía.";
    } else if (sinSnack && totalKcal < 1300) {
      sug.textContent = "🥨 Sin snacks registrados hoy; si necesitas energía entre comidas, suma fruta, yogur natural o frutos secos en porción.";
    } else {
      sug.textContent = "✅ Buen balance hoy: mantén porciones moderadas y constancia.";
    }
  }

  const favCount = document.getElementById("saved-meals-count");
  const favBox = document.getElementById("lista-comidas-guardadas");
  if (favCount) favCount.textContent = `${currentUser.comidasGuardadas.length} guardadas`;
  if (favBox) {
    if (currentUser.comidasGuardadas.length === 0) {
      favBox.innerHTML = `<span class="macro-hint">Aún en ceros. Aparecerán aquí conforme guardes o repitas tus comidas.</span>`;
    } else {
      favBox.innerHTML = currentUser.comidasGuardadas.map((f, i) => {
        const cant = f.cantidad || f.porciones || 1;
        const uLabel = UNIDADES_MEDIDA[f.unidad]?.label || "porciones";
        return `<button type="button" class="saved-meal-chip" onclick="usarComidaGuardada(${i})">⭐ ${f.nombre} (${cant} ${uLabel})</button>`;
      }).join("");
    }
  }

  const bucketsEl = document.getElementById("meal-buckets-grid");
  if (bucketsEl) {
    bucketsEl.innerHTML = MOMENTOS_COMIDA.map((m) => {
      const itemsM = comidas.filter((c) => c.tipo === m);
      const sum = itemsM.reduce((a, b) => a + (b.kcal || 0), 0);
      const estado = itemsM.length ? `${sum} kcal` : "Sin registro";
      return `<div class="meal-bucket-box"><span>${m}</span><strong>${estado}</strong></div>`;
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
          const horaTxt = c.hora ? ` • ${c.hora}` : "";
          return `
            <li>
              <div>
                <b>${c.nombre}</b>
                <span class="meal-submeta">${c.tipo}${horaTxt} • ${cantTxt} • ${c.prot}g P / ${c.carb}g C / ${c.gras}g G</span>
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

  renderHistorialComidasPorDia();
}

/* ==========================================================================
   AYUDA RÁPIDA (FAQ) E HISTORIAL DE MENSAJES ENVIADOS (SOPORTE)
   ========================================================================== */
function toggleFaqItem(faqId) {
  if (openFaqIds.has(faqId)) openFaqIds.delete(faqId);
  else openFaqIds.add(faqId);
  renderFAQ();
}

function renderFAQ() {
  const cont = document.getElementById("faq-acordeon-lista");
  if (!cont) return;

  cont.innerHTML = PREGUNTAS_FRECUENTES.map((item) => {
    const isOpen = openFaqIds.has(item.id);
    return `
      <div class="faq-item ${isOpen ? "open" : ""}">
        <button type="button" class="faq-trigger" onclick="toggleFaqItem('${item.id}')">
          <span>${item.pregunta}</span>
          <span class="faq-arrow">▾</span>
        </button>
        <div class="faq-answer">${item.respuesta}</div>
      </div>
    `;
  }).join("");
}

function registrarMensajeEnviado(canal, destinatario, nombreRemitente, mensajeTexto) {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  currentUser.historialMensajes.unshift({
    id: "msg_" + Date.now(),
    fecha: getTodayKey(),
    hora: getHoraActualTexto(),
    canal,
    destinatario,
    remitente: nombreRemitente || currentUser.nombre,
    resumen: String(mensajeTexto || "").trim().slice(0, 140)
  });
  currentUser.historialMensajes = currentUser.historialMensajes.slice(0, 25);
  saveCurrentUser();
  reproducirEfectoApp("mensaje");
  renderHistorialMensajes();
}

function renderHistorialMensajes() {
  const cont = document.getElementById("historial-mensajes-soporte");
  if (!cont) return;
  const lista = currentUser?.historialMensajes || [];
  if (!lista.length) {
    cont.innerHTML = `<div class="history-row"><span>Aún no has enviado mensajes desde soporte.</span></div>`;
    return;
  }

  cont.innerHTML = lista.slice(0, 8).map((m) => `
    <div class="history-row" style="flex-direction:column; align-items:flex-start; gap:0.2rem;">
      <div style="display:flex; justify-content:space-between; width:100%; gap:0.4rem;">
        <b>${m.canal} • ${m.fecha} ${m.hora || ""}</b>
        <span class="history-imc-pill">${m.destinatario}</span>
      </div>
      <span style="font-size:0.74rem; color:var(--text-body);">${m.resumen}</span>
    </div>
  `).join("");
}

function limpiarHistorialMensajes() {
  if (!currentUser || !(currentUser.historialMensajes || []).length) {
    showToast("No hay historial de mensajes para limpiar");
    return;
  }
  const ok = window.confirm("¿Seguro que deseas borrar el historial de mensajes enviados?");
  if (!ok) return;
  currentUser.historialMensajes = [];
  saveCurrentUser();
  renderHistorialMensajes();
  showToast("Historial de mensajes limpiado");
}

/* ==========================================================================
   INICIO, PERFIL SIMPLE, FOTOS DE PROGRESO, MEMBRESÍAS Y SOPORTE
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

  document.getElementById("readiness-score-pill").textContent = `⚡ Preparación: ${readiness}%`;
  document.getElementById("calorias-quemadas").textContent = `${currentUser.registroDiario.caloriasQuemadas || 0} kcal`;
  document.getElementById("dias-entreno").textContent = `${diasHechos} / 5 días`;

  const pct = Math.round((diasHechos / 5) * 100);
  document.getElementById("barra-progreso-semanal").style.width = `${pct}%`;
  document.getElementById("texto-progreso-semanal").textContent = `${pct}% completado esta semana`;
  document.getElementById("inicio-agua-badge").textContent = `💧 ${currentUser.registroDiario.vasosAgua || 0}/8 vasos hoy`;
}

function getInicialesNombre(nombre) {
  const partes = String(nombre || "TF").trim().split(/\s+/).filter(Boolean);
  if (partes.length >= 2) return (partes[0][0] + partes[1][0]).toUpperCase();
  return (partes[0] || "TF").slice(0, 2).toUpperCase();
}

function getAvatarSimpleSVG(nombre = "TF", estilo = "simple") {
  const iniciales = getInicialesNombre(nombre);
  const bg = estilo === "claro" ? "#f5f3ff" : "#ede9fe";
  const anillo = estilo === "claro" ? "#8b5cf6" : "#7c3aed";

  return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
    <rect width="120" height="120" fill="${bg}"/>
    <circle cx="60" cy="60" r="46" fill="#ffffff" stroke="${anillo}" stroke-width="3"/>
    <text x="60" y="68" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="30" font-weight="800" fill="#4c1d95">${iniciales}</text>
  </svg>`;
}

function renderAvatarUsuario(container, user) {
  if (!container || !user) return;
  if (user.avatarTipo === "foto" && user.avatarFoto) {
    container.innerHTML = `<img src="${user.avatarFoto}" alt="Foto de ${user.nombre}">`;
  } else {
    container.innerHTML = getAvatarSimpleSVG(user.nombre, user.avatarTipo || "simple");
  }
}

/* ==========================================================================
   FOTOS DE PROGRESO (SOLO PREMIUM + PERMISO DE CÁMARA)
   ========================================================================== */
async function iniciarCamaraProgreso() {
  if (!currentUser) return;
  if (!tienePermisoPlan("Premium")) {
    solicitarCambioDePlan("Premium", "Las fotos de progreso con cámara son exclusivas del plan Premium");
    return;
  }

  const wrap = document.getElementById("camera-live-wrap");
  const video = document.getElementById("progress-camera-video");
  if (!wrap || !video) return;

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast("Este dispositivo o navegador no permite acceso a cámara.");
    return;
  }

  try {
    detenerCamaraProgreso();
    cameraMediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.muted = true;
    video.srcObject = cameraMediaStream;
    wrap.classList.remove("hidden");
    showToast("Cámara activa (Plan Premium)");
  } catch (_) {
    detenerCamaraProgreso();
    showToast("Permiso de cámara denegado o no disponible en el dispositivo.");
  }
}

function detenerCamaraProgreso() {
  if (cameraMediaStream) {
    cameraMediaStream.getTracks().forEach((t) => t.stop());
    cameraMediaStream = null;
  }
  const wrap = document.getElementById("camera-live-wrap");
  const video = document.getElementById("progress-camera-video");
  if (video) video.srcObject = null;
  if (wrap) wrap.classList.add("hidden");
}

async function capturarFotoProgreso() {
  if (!currentUser || !tienePermisoPlan("Premium")) return;
  const video = document.getElementById("progress-camera-video");
  if (!video || !video.videoWidth) {
    showToast("Espera a que la cámara muestre imagen");
    return;
  }

  const canvas = document.createElement("canvas");
  canvas.width = 360;
  canvas.height = Math.round((video.videoHeight / video.videoWidth) * 360) || 480;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const dataUrl = canvas.toDataURL("image/jpeg", 0.78);

  const hoy = getTodayKey();
  const imcActual = calcularIMC(currentUser.peso, currentUser.altura);
  const saved = await guardarFotoProgresoEnDB(currentUser.id, dataUrl, hoy, {
    peso: currentUser.peso,
    imc: imcActual
  });

  if (saved) {
    ensureDailyFreshness(currentUser);
    currentUser.fotosProgresoMeta.unshift({
      id: saved.id,
      fecha: saved.fecha,
      hora: saved.hora,
      peso: saved.peso,
      imc: saved.imc
    });
    currentUser.fotosProgresoMeta = currentUser.fotosProgresoMeta.slice(0, 30);
    saveCurrentUser();
    reproducirEfectoApp("foto");
    detenerCamaraProgreso();
    await renderGaleriaFotosProgreso();
    showToast("📸 Foto de progreso guardada en IndexedDB");
  } else {
    showToast("No se pudo guardar la foto en IndexedDB");
  }
}

async function borrarFotoProgreso(photoId) {
  const ok = window.confirm("¿Seguro que deseas eliminar esta foto de progreso?");
  if (!ok) return;
  await eliminarFotoProgresoDeDB(photoId);
  if (currentUser && Array.isArray(currentUser.fotosProgresoMeta)) {
    currentUser.fotosProgresoMeta = currentUser.fotosProgresoMeta.filter((m) => m.id !== photoId);
    saveCurrentUser();
  }
  await renderGaleriaFotosProgreso();
  showToast("Foto eliminada");
}

async function renderGaleriaFotosProgreso() {
  const grid = document.getElementById("galeria-fotos-progreso");
  const hint = document.getElementById("fotos-progreso-hint");
  const btnCam = document.getElementById("btn-abrir-camara-progreso");
  if (!currentUser || !grid) return;

  if (!tienePermisoPlan("Premium")) {
    if (btnCam) btnCam.textContent = "💎 Solo Premium";
    if (hint) hint.textContent = "Función exclusiva del Plan Premium (requiere permiso de cámara del dispositivo).";
    grid.innerHTML = `<div class="history-row" style="grid-column:1/-1;"><span>Activa el Plan Premium para tomar y guardar tus fotos de progreso.</span></div>`;
    return;
  }

  if (btnCam) btnCam.textContent = "📷 Abrir cámara";
  const fotos = await obtenerFotosProgresoDeDB(currentUser.id);
  const metas = currentUser.fotosProgresoMeta || [];
  if (hint) hint.textContent = `Guardadas localmente en IndexedDB: ${fotos.length} foto(s) • Registros: ${Math.max(fotos.length, metas.length)}.`;

  if (!fotos.length) {
    grid.innerHTML = `<div class="history-row" style="grid-column:1/-1;"><span>Aún no has tomado fotos de progreso.</span></div>`;
    return;
  }

  grid.innerHTML = fotos.map((f) => {
    const detallePeso = f.peso ? ` • ${f.peso}kg` : "";
    return `
      <div class="progress-photo-item">
        <img src="${f.imageData}" alt="Progreso ${f.fecha}">
        <div class="progress-photo-meta">
          <span>${f.fecha}${f.hora ? ` ${f.hora}` : ""}${detallePeso}</span>
          <button type="button" class="btn-del" onclick="borrarFotoProgreso('${f.id}')">✕</button>
        </div>
      </div>
    `;
  }).join("");
}

function renderPerfil() {
  if (!currentUser) return;
  const nivel = getNivelInfo(currentUser.xp || 0);
  const imc = calcularIMC(currentUser.peso, currentUser.altura);

  renderAvatarUsuario(document.getElementById("avatar-contenedor"), currentUser);
  document.getElementById("perfil-nombre").textContent = currentUser.nombre;
  document.getElementById("perfil-objetivo").textContent = `Objetivo: ${currentUser.objetivo}`;
  document.getElementById("perfil-membresia-badge").textContent = formatearNombrePlanHeader(currentUser.membresia);

  document.getElementById("nivel-titulo").textContent = `Nivel ${nivel.nombre}`;
  document.getElementById("xp-total-badge").textContent = `${currentUser.xp || 0} XP`;
  document.getElementById("barra-xp").style.width = `${nivel.pct}%`;
  document.getElementById("xp-siguiente-texto").textContent = nivel.siguiente;

  const badgesList = document.getElementById("lista-insignias");
  const badgesCount = document.getElementById("badges-count-label");
  if (badgesCount) badgesCount.textContent = `${currentUser.insignias.length} / ${INSIGNIAS_DEF.length}`;
  if (badgesList) {
    badgesList.innerHTML = INSIGNIAS_DEF.map((b) => {
      const unlocked = currentUser.insignias.includes(b.id);
      return `
        <div class="badge-item ${unlocked ? "unlocked" : ""}">
          <div class="badge-emoji">${unlocked ? b.emoji : "🔒"}</div>
          <strong>${b.titulo}</strong>
          <small>${b.desc}</small>
        </div>
      `;
    }).join("");
  }

  document.getElementById("perfil-peso").textContent = `${currentUser.peso} kg`;
  document.getElementById("perfil-altura").textContent = `${currentUser.altura} m`;
  document.getElementById("perfil-imc").textContent = imc > 0 ? String(imc) : "—";

  const progRes = document.getElementById("progreso-corporal-resumen");
  if (progRes) {
    const pesoIni = currentUser.pesoInicial ?? currentUser.peso;
    const diffPeso = Number(((currentUser.peso || 0) - pesoIni).toFixed(1));
    const signo = diffPeso > 0 ? "+" : "";
    const imcIni = currentUser.imcInicial ?? imc;
    progRes.innerHTML = `
      <span>Peso inicial: ${pesoIni} kg (${signo}${diffPeso} kg)</span>
      <span>IMC inicial: ${imcIni || "—"}</span>
    `;
  }

  renderGaleriaFotosProgreso();

  const histPeso = document.getElementById("historial-peso-lista");
  if (histPeso) {
    histPeso.innerHTML = (currentUser.historialPeso || []).slice(0, 6).map((h) => `
      <div class="history-row">
        <span><b>${h.peso} kg</b> • ${h.fecha}${h.hora ? ` ${h.hora}` : ""}</span>
        <span class="history-imc-pill">IMC ${h.imc}</span>
      </div>
    `).join("");
  }

  const histSes = document.getElementById("historial-sesiones-lista");
  if (histSes) {
    histSes.innerHTML = (currentUser.historialSesiones || []).length
      ? currentUser.historialSesiones.slice(0, 6).map((s) => `
          <div class="history-row">
            <div>
              <b>${s.titulo}</b>
              <span class="meal-submeta">${s.fecha}${s.hora ? ` ${s.hora}` : ""} • Sensación: ${s.sensacion}</span>
            </div>
            <span class="history-imc-pill">+${s.calorias} kcal</span>
          </div>
        `).join("")
      : `<div class="history-row"><span>Aún no has completado sesiones.</span></div>`;
  }
}

function seleccionarMembresia(plan) {
  if (!currentUser || !NIVEL_PLAN[plan]) return;
  currentUser.membresia = plan;
  if (plan !== "Premium" && stepSensorActive) {
    stepSensorActive = false;
    window.removeEventListener("devicemotion", handleMotionStep);
  }
  if (plan !== "Premium") {
    detenerCamaraProgreso();
  }
  evaluarInsigniasAutomaticas();
  saveCurrentUser();
  sincronizarTextoPlanesArriba();
  renderMembresias();
  renderInicio();
  renderEntrenos();
  renderPerfil();
  showToast(`Membresía activa: ${formatearNombrePlanHeader(plan)}`);
}

function renderMembresias() {
  if (!currentUser) return;
  const planActual = getPlanActualUsuario();
  sincronizarTextoPlanesArriba();
  document.getElementById("plan-actual-pill").textContent = formatearNombrePlanHeader(planActual);

  const mapBtns = {
    "Básica": "btn-plan-basica",
    "Medio": "btn-plan-medio",
    "Premium": "btn-plan-premium"
  };

  Object.entries(mapBtns).forEach(([plan, btnId]) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    const isCurrent = planActual === plan;
    btn.textContent = isCurrent ? "Plan actual" : `Elegir ${plan}`;
    btn.className = isCurrent ? "btn-secondary btn-full" : "btn-primary btn-full";
  });
}

function enviarMensajeSoporte(e) {
  e.preventDefault();
  const nombre = document.getElementById("sup-nombre").value.trim();
  const mensaje = document.getElementById("sup-mensaje").value.trim();
  if (!nombre || !mensaje) return;

  registrarMensajeEnviado("Correo", CONTACTO_SOPORTE.correo, nombre, mensaje);
  const subject = encodeURIComponent(`Soporte True Fitness - ${nombre}`);
  const body = encodeURIComponent(`Nombre: ${nombre}\nUbicación: ${CONTACTO_SOPORTE.direccion}\n\nMensaje:\n${mensaje}`);
  window.location.href = `mailto:${CONTACTO_SOPORTE.correo}?subject=${subject}&body=${body}`;
  showToast("Abriendo correo y guardando mensaje en tu historial");
}

function enviarSoporteWhatsApp() {
  const nombre = (document.getElementById("sup-nombre")?.value || currentUser?.nombre || "Usuario").trim();
  const mensaje = (document.getElementById("sup-mensaje")?.value || "Hola, necesito ayuda con mi rutina en True Fitness.").trim();
  registrarMensajeEnviado("WhatsApp", "+52 784 127 4097", nombre, mensaje);
  const texto = encodeURIComponent(`Hola True Fitness, soy ${nombre}. ${mensaje}`);
  window.open(`https://wa.me/${CONTACTO_SOPORTE.whatsappPrincipal}?text=${texto}`, "_blank", "noopener");
}

/* ==========================================================================
   MODALES DE PERFIL Y CREACIÓN DE RUTINA
   ========================================================================== */
function abrirModal(tipo) {
  if (!currentUser) return;
  const backdrop = document.getElementById("app-modal");
  const titulo = document.getElementById("modal-titulo");
  const cuerpo = document.getElementById("modal-cuerpo");
  if (!backdrop || !titulo || !cuerpo) return;

  if (tipo === "avatar") {
    titulo.textContent = "Foto o Iniciales de Perfil";
    cuerpo.innerHTML = `
      <div class="avatar-options-grid">
        <button type="button" class="avatar-option-btn ${currentUser.avatarTipo === "simple" ? "selected" : ""}" onclick="elegirAvatarSimple('simple')">
          <div class="avatar-option-preview">${getAvatarSimpleSVG(currentUser.nombre, "simple")}</div>
          <strong>Iniciales</strong>
        </button>
        <button type="button" class="avatar-option-btn ${currentUser.avatarTipo === "claro" ? "selected" : ""}" onclick="elegirAvatarSimple('claro')">
          <div class="avatar-option-preview">${getAvatarSimpleSVG(currentUser.nombre, "claro")}</div>
          <strong>Iniciales Claro</strong>
        </button>
      </div>
      <div class="modal-field">
        <label for="input-avatar-foto">O sube una foto desde tu dispositivo</label>
        <input type="file" id="input-avatar-foto" accept="image/*" onchange="subirFotoAvatar(event)">
      </div>
    `;
  } else if (tipo === "peso") {
    titulo.textContent = "Registrar Nuevo Peso";
    cuerpo.innerHTML = `
      <form id="form-nuevo-peso" class="auth-form">
        <div class="modal-field">
          <label for="np-peso">Peso actual (kg)</label>
          <input type="number" id="np-peso" step="0.1" min="30" max="250" value="${currentUser.peso}" required>
        </div>
        <button type="submit" class="btn-primary btn-full">Guardar peso</button>
      </form>
    `;
    setTimeout(() => {
      document.getElementById("form-nuevo-peso")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const nuevoPeso = Number(document.getElementById("np-peso").value);
        if (!nuevoPeso || nuevoPeso < 30) return;
        const imc = calcularIMC(nuevoPeso, currentUser.altura);
        currentUser.peso = nuevoPeso;
        currentUser.historialPeso.unshift({ fecha: getTodayKey(), hora: getHoraActualTexto(), peso: nuevoPeso, imc });
        currentUser.xp += 15;
        saveCurrentUser();
        cerrarModal();
        renderPerfil();
        renderNutricion();
        showToast("Peso actualizado");
      });
    }, 10);
  } else if (tipo === "editar-perfil") {
    titulo.textContent = "Editar Datos de Perfil";
    cuerpo.innerHTML = `
      <form id="form-editar-perfil" class="auth-form">
        <div class="modal-field">
          <label for="ep-nombre">Nombre</label>
          <input type="text" id="ep-nombre" value="${currentUser.nombre}" required>
        </div>
        <div class="auth-grid-2">
          <div class="modal-field">
            <label for="ep-edad">Edad</label>
            <input type="number" id="ep-edad" min="12" max="100" value="${currentUser.edad}" required>
          </div>
          <div class="modal-field">
            <label for="ep-altura">Estatura (m)</label>
            <input type="number" id="ep-altura" step="0.01" min="1.20" max="2.30" value="${currentUser.altura}" required>
          </div>
        </div>
        <div class="modal-field">
          <label for="ep-objetivo">Objetivo</label>
          <select id="ep-objetivo">
            <option value="Pérdida de Grasa (IMC mayor o igual a 18.5)" ${currentUser.objetivo.includes("Pérdida") ? "selected" : ""}>Pérdida de Grasa</option>
            <option value="Tonificación y Fuerza" ${currentUser.objetivo.includes("Tonificación") ? "selected" : ""}>Tonificación y Fuerza</option>
            <option value="Ganancia Muscular" ${currentUser.objetivo.includes("Ganancia") ? "selected" : ""}>Ganancia Muscular</option>
            <option value="Condición y Salud" ${currentUser.objetivo.includes("Condición") ? "selected" : ""}>Condición y Salud</option>
          </select>
        </div>
        <button type="submit" class="btn-primary btn-full">Guardar cambios</button>
      </form>
    `;
    setTimeout(() => {
      document.getElementById("form-editar-perfil")?.addEventListener("submit", (e) => {
        e.preventDefault();
        currentUser.nombre = document.getElementById("ep-nombre").value.trim() || currentUser.nombre;
        currentUser.edad = Number(document.getElementById("ep-edad").value) || currentUser.edad;
        currentUser.altura = Number(document.getElementById("ep-altura").value) || currentUser.altura;
        currentUser.objetivo = document.getElementById("ep-objetivo").value;
        saveCurrentUser();
        cerrarModal();
        renderAll();
        showToast("Perfil actualizado");
      });
    }, 10);
  } else if (tipo === "crear-rutina") {
    titulo.textContent = "Nueva Rutina Personalizada (Plan Medio)";
    cuerpo.innerHTML = `
      <form id="form-crear-rutina" class="auth-form">
        <div class="modal-field">
          <label for="cr-titulo">Nombre de la rutina</label>
          <input type="text" id="cr-titulo" placeholder="Ej. Torso y Core" required>
        </div>
        <div class="modal-field">
          <label for="cr-proposito">Propósito</label>
          <input type="text" id="cr-proposito" placeholder="Ej. Fuerza controlada y postura" required>
        </div>
        <div class="modal-field">
          <label for="cr-ej1">Ejercicio principal</label>
          <input type="text" id="cr-ej1" placeholder="Ej. Remo con mancuerna" required>
        </div>
        <div class="modal-field">
          <label for="cr-video">Archivo de video (.mp4 sin sonido, opcional)</label>
          <input type="text" id="cr-video" placeholder="Ej. def_1.mp4">
        </div>
        <button type="submit" class="btn-primary btn-full">Crear rutina</button>
      </form>
    `;
    setTimeout(() => {
      document.getElementById("form-crear-rutina")?.addEventListener("submit", (e) => {
        e.preventDefault();
        const rutTitulo = document.getElementById("cr-titulo").value.trim();
        const rutProp = document.getElementById("cr-proposito").value.trim();
        const ej1 = document.getElementById("cr-ej1").value.trim();
        const videoFile = document.getElementById("cr-video").value.trim();
        if (!rutTitulo || !ej1) return;

        const nuevaId = "custom_" + Date.now();
        currentUser.rutinasPersonalizadas.push({
          id: nuevaId,
          titulo: rutTitulo,
          categoria: "Personalizada",
          proposito: rutProp || "Rutina personalizada",
          duracion: "35 Min.",
          calorias: 240,
          imagen: "fullbody.jpeg",
          video: videoFile || "ful_1.mp4",
          ritmo: "Personalizado",
          guiaInicio: rutProp || "Rutina creada por ti.",
          ejercicios: [
            { id: `${nuevaId}_1`, nombre: ej1, repsBase: "10-12 reps", segundosTrabajo: 40, segundosDescanso: 20, seccion: "Bloque Principal", icon: "⭐", videoEjercicio: videoFile, cue: "Ejecución controlada." },
            { id: `${nuevaId}_2`, nombre: "Respiración y movilidad final", repsBase: "30 seg", segundosTrabajo: 30, segundosDescanso: 15, seccion: "Cierre y Control", icon: "🌿", videoEjercicio: "", cue: "Vuelve a la calma." }
          ]
        });
        currentUser.rutinaActivaId = nuevaId;
        saveCurrentUser();
        cerrarModal();
        reproducirEfectoApp("rutina");
        renderEntrenos();
        renderInicio();
        showToast("Rutina creada");
      });
    }, 10);
  }

  backdrop.classList.remove("hidden");
}

function elegirAvatarSimple(estilo) {
  if (!currentUser) return;
  currentUser.avatarTipo = estilo;
  currentUser.avatarFoto = "";
  saveCurrentUser();
  renderPerfil();
  cerrarModal();
  showToast("Avatar actualizado");
}

function subirFotoAvatar(event) {
  const file = event.target.files?.[0];
  if (!file || !currentUser) return;
  const reader = new FileReader();
  reader.onload = () => {
    currentUser.avatarTipo = "foto";
    currentUser.avatarFoto = String(reader.result || "");
    saveCurrentUser();
    renderPerfil();
    cerrarModal();
    showToast("Foto de perfil actualizada");
  };
  reader.readAsDataURL(file);
}

function cerrarModal() {
  document.getElementById("app-modal")?.classList.add("hidden");
}

function cerrarModalSiBackdrop(e) {
  if (e.target.id === "app-modal") cerrarModal();
}

/* ==========================================================================
   BIENVENIDA, CARRUSEL Y AUTENTICACIÓN (CUENTAS REALES)
   ========================================================================== */
function mostrarBienvenidaUsuario(user) {
  const overlay = document.getElementById("welcome-overlay");
  if (!overlay || !user) return;
  const info = getInfoHoraDia();
  document.getElementById("welcome-time-icon").textContent = info.icono;
  document.getElementById("welcome-time-pill").textContent = info.pill;
  document.getElementById("welcome-greeting-text").textContent = `${info.saludo}, ${user.nombre}`;
  document.getElementById("welcome-sub-text").textContent = info.sub;
  document.getElementById("welcome-stats-pill").textContent = `Racha: ${user.racha || 0} días • ${formatearNombrePlanHeader(user.membresia)}`;
  overlay.classList.remove("hidden");
  clearTimeout(bienvenidaTimer);
  bienvenidaTimer = setTimeout(cerrarBienvenida, 2600);
}

function cerrarBienvenida() {
  clearTimeout(bienvenidaTimer);
  document.getElementById("welcome-overlay")?.classList.add("hidden");
}

function iniciarCarruselInicio() {
  clearInterval(gifSlideInterval);
  const slides = document.querySelectorAll("#gif-stage .gif-slide");
  const cap = document.getElementById("gif-caption");
  if (!slides.length) return;
  const captions = [
    "Definición Muscular • 45 min",
    "Fuerza y Potencia • 40 min",
    "Fullbody • 35 min"
  ];
  let idx = 0;
  gifSlideInterval = setInterval(() => {
    slides[idx].classList.remove("active");
    idx = (idx + 1) % slides.length;
    slides[idx].classList.add("active");
    if (cap) cap.textContent = captions[idx] || "";
  }, 3200);
}

function renderAll() {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  sincronizarHistorialDiaNutricion(currentUser);
  sincronizarTextoPlanesArriba();
  renderInicio();
  renderEntrenos();
  renderNutricion();
  renderPerfil();
  renderMembresias();
  renderFAQ();
  renderHistorialMensajes();
}

async function enterApp(user, mostrarSaludo = true) {
  if (!esCuentaUsuarioValida(user)) {
    showToast("Selecciona o crea una cuenta válida para continuar");
    return;
  }

  currentUser = user;
  ensureDailyFreshness(currentUser);
  sincronizarHistorialDiaNutricion(currentUser);
  localStorage.setItem(STORAGE_KEYS.SESSION, currentUser.id);
  writeUsers(readUsers().filter(esCuentaUsuarioValida));
  saveCurrentUser();

  document.getElementById("auth-screen").classList.remove("active");
  document.getElementById("main-app").classList.remove("hidden");
  cambiarPantalla("inicio");
  renderAll();
  iniciarCarruselInicio();
  iniciarAnimacionFondoMorado();
  if (mostrarSaludo) mostrarBienvenidaUsuario(currentUser);
}

function cerrarSesion() {
  limpiarRecursosActivosAlSalir();
  if (currentUser) saveCurrentUser();
  currentUser = null;
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  document.getElementById("main-app").classList.add("hidden");
  document.getElementById("auth-screen").classList.add("active");
  showToast("Sesión cerrada");
}

function initAuthForms() {
  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".auth-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const isLogin = tab.dataset.tab === "login";
      document.getElementById("login-form").classList.toggle("hidden", !isLogin);
      document.getElementById("register-form").classList.toggle("hidden", isLogin);
    });
  });

  document.getElementById("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("login-email").value.trim().toLowerCase();
    const pass = document.getElementById("login-password").value;

    if (!esEmailValido(email)) {
      showToast("Ingresa un correo electrónico válido");
      return;
    }
    if (!pass || !pass.trim()) {
      showToast("Ingresa tu contraseña");
      return;
    }

    const users = readUsers().filter(esCuentaUsuarioValida);
    const idbUsers = (await obtenerTodosUsuariosIndexedDB()).filter(esCuentaUsuarioValida);
    let found = users.find((u) => u.email === email) || idbUsers.find((u) => u.email === email);

    if (!found && supabaseConnected) {
      const remoteUser = await buscarUsuarioEnSupabasePorEmail(email);
      if (esCuentaUsuarioValida(remoteUser)) {
        found = remoteUser;
        await guardarUsuarioIndexedDB(found);
      }
    }

    if (!found || !esCuentaUsuarioValida(found)) {
      showToast("No existe una cuenta registrada con ese correo. Crea una cuenta primero.");
      return;
    }

    const passwordValida = await verificarPasswordUsuario(found, pass);
    if (!passwordValida) {
      showToast("Contraseña incorrecta para esta cuenta");
      return;
    }

    if (!found.password.startsWith("sha256_") && !found.password.startsWith("fb_")) {
      found.password = await hashearPassword(pass);
    }

    await enterApp(found, true);
  });

  document.getElementById("register-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const nombre = document.getElementById("reg-nombre").value.trim();
    const sexo = document.getElementById("reg-sexo").value;
    const email = document.getElementById("reg-email").value.trim().toLowerCase();
    const pass = document.getElementById("reg-password").value;
    const edad = Number(document.getElementById("reg-edad").value);
    const peso = Number(document.getElementById("reg-peso").value);
    const altura = Number(document.getElementById("reg-altura").value);
    const objetivo = document.getElementById("reg-objetivo").value;

    if (nombre.length < 2) {
      showToast("Escribe tu nombre (mínimo 2 caracteres)");
      return;
    }
    if (!esEmailValido(email)) {
      showToast("Ingresa un correo electrónico válido");
      return;
    }
    if (!pass || pass.length < 6) {
      showToast("Crea una contraseña de al menos 6 caracteres");
      return;
    }

    const users = readUsers().filter(esCuentaUsuarioValida);
    const idbUsers = (await obtenerTodosUsuariosIndexedDB()).filter(esCuentaUsuarioValida);
    const yaExiste = users.some((u) => u.email === email) || idbUsers.some((u) => u.email === email);
    if (yaExiste) {
      showToast("Ese correo ya tiene una cuenta registrada. Inicia sesión.");
      return;
    }

    const passwordHasheada = await hashearPassword(pass);
    const newUser = createDefaultUserData({
      nombre,
      sexo,
      email,
      password: passwordHasheada,
      edad,
      peso,
      altura,
      objetivo
    });

    users.push(newUser);
    writeUsers(users);
    await guardarUsuarioIndexedDB(newUser);
    await enterApp(newUser, true);
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  detectarPlataformaMovil();
  desbloquearAudioEnPrimerToque();
  registrarServiceWorkerOffline();
  actualizarIndicadorRed();

  window.addEventListener("online", () => {
    actualizarIndicadorRed();
    procesarColaSincronizacionOffline();
    showToast("🟢 Conexión restaurada");
  });
  window.addEventListener("offline", () => {
    actualizarIndicadorRed();
    showToast("📴 Sin conexión: usando modo offline");
  });

  window.addEventListener("pagehide", limpiarRecursosActivosAlSalir);
  window.addEventListener("beforeunload", limpiarRecursosActivosAlSalir);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && !timerRunning) {
      activarPantallaSiempreEncendida(false);
    }
  });

  syncSoundButton();
  initAuthForms();
  actualizarVistaPreviaComida();
  renderFAQ();
  await abrirBaseDeDatos();
  initSupabaseSiConfigurado();
  await procesarColaSincronizacionOffline();

  const validUsers = readUsers().filter(esCuentaUsuarioValida);
  writeUsers(validUsers);

  const sessionId = localStorage.getItem(STORAGE_KEYS.SESSION);
  if (sessionId) {
    const activeUser = validUsers.find((u) => u.id === sessionId)
      || (await obtenerUsuarioPorIdIndexedDB(sessionId));
    if (esCuentaUsuarioValida(activeUser)) {
      await enterApp(activeUser, false);
    } else {
      localStorage.removeItem(STORAGE_KEYS.SESSION);
    }
  }
});