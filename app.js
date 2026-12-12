/* ==========================================================================
   TRUE FITNESS — app.js (Voz IA Natural + Cámara/Galería + Anti-Trampa)
   ========================================================================== */

const STORAGE_KEYS = {
  USERS: "tf_v23_users",
  SESSION: "tf_v23_session",
  SOUND: "tf_v23_sound",
  SOUND_PREFS: "tf_v23_sound_prefs",
  SUPABASE_CFG: "tf_v23_supabase_config",
  OFFLINE_RUTINAS: "tf_v23_offline_rutinas",
  PENDING_SYNC: "tf_v23_pending_sync"
};

const OFFLINE_CACHE_NAME = "truefitness-media-v2";

const DB_CONFIG = {
  name: "TrueFitnessDB",
  version: 2,
  storeUsers: "usuarios",
  storeProgressPhotos: "fotos_progreso"
};

const SUPABASE_TABLE_USERS = "tf_usuarios";

const NIVEL_PLAN = { "Básica": 1, "Medio": 2, "Premium": 3 };
const PRECIOS_PLAN = {
  "Básica": { precioTxt: "Gratis", monto: 0, etiqueta: "Plan Básico" },
  "Medio": { precioTxt: "$149 / mes", monto: 149, etiqueta: "Plan Medio" },
  "Premium": { precioTxt: "$249 / mes", monto: 249, etiqueta: "Plan Premium" }
};

const CONTACTO_SOPORTE = {
  direccion: "Papantla, Veracruz, México",
  lat: 20.4486,
  lng: -97.3247,
  whatsappPrincipal: "527841274097",
  correo: "grupotruefitness@gmail.com"
};

const PREGUNTAS_FRECUENTES = [
  {
    id: "faq_voz",
    pregunta: "¿Cómo activo la voz tipo IA del entrenador?",
    respuesta: "Asegúrate de tener el botón 🔊 activo arriba y toca 'Empezar rutina' o 🎙️ > 'Probar voz IA'. La app selecciona automáticamente la voz neuronal en español más natural disponible en tu dispositivo."
  },
  {
    id: "faq_camara",
    pregunta: "¿Cómo subo o tomo mis fotos de progreso?",
    respuesta: "En Perfil > Fotos de progreso puedes abrir la cámara en vivo con '📷 Cámara' o usar '📁 Subir / Foto' para capturar con la cámara nativa de tu teléfono o elegir una foto de tu galería."
  },
  {
    id: "faq_antitrampa",
    pregunta: "¿Cómo se validan mis pasos, calorías y XP?",
    respuesta: "Los pasos se cuentan únicamente mediante el sensor real de movimiento al caminar. Las calorías se calculan automáticamente según el alimento y porción real (máx. 6 registros/día), y los entrenamientos requieren tiempo real de ejecución para otorgar XP."
  },
  {
    id: "faq_rutinas_offline",
    pregunta: "¿Puedo entrenar sin internet?",
    respuesta: "Sí. En Entrenos toca 'Descargar rutina' o 'Todas' para guardar los archivos y videos en caché y entrenar sin conexión."
  }
];

const UNIDADES_MEDIDA = {
  porciones: { label: "porciones", factor: 1, maxRazonable: 6 },
  gramos:    { label: "g",         factor: 0.01, maxRazonable: 800 },
  ml:        { label: "ml",        factor: 0.004, maxRazonable: 1000 },
  piezas:    { label: "piezas",    factor: 0.65, maxRazonable: 10 }
};

const ALIMENTOS_PORCION_REF = [
  { nombre: "Pechuga de pollo", kcal: 165, prot: 31, carb: 0, gras: 3.6, clave: ["pollo", "pechuga"] },
  { nombre: "Carne de res magra", kcal: 190, prot: 27, carb: 0, gras: 8, clave: ["res", "carne", "bistec"] },
  { nombre: "Pescado / Atún", kcal: 130, prot: 26, carb: 0, gras: 2.5, clave: ["pescado", "atun", "atún", "salmon", "salmón", "tilapia"] },
  { nombre: "Huevo", kcal: 75, prot: 6.5, carb: 0.6, gras: 5, clave: ["huevo", "huevos", "clara"] },
  { nombre: "Frijoles / Lentejas", kcal: 120, prot: 8, carb: 21, gras: 0.5, clave: ["frijol", "frijoles", "lenteja", "lentejas"] },
  { nombre: "Avena", kcal: 150, prot: 5, carb: 27, gras: 3, clave: ["avena"] },
  { nombre: "Arroz", kcal: 130, prot: 2.7, carb: 28, gras: 0.3, clave: ["arroz"] },
  { nombre: "Tortilla / Pan", kcal: 70, prot: 2, carb: 14, gras: 0.8, clave: ["tortilla", "tortillas", "pan", "tostada"] },
  { nombre: "Fruta", kcal: 85, prot: 1, carb: 21, gras: 0.3, clave: ["manzana", "platano", "plátano", "fruta", "papaya", "naranja", "fresa"] },
  { nombre: "Verduras", kcal: 35, prot: 2, carb: 7, gras: 0.3, clave: ["verdura", "verduras", "ensalada", "brocoli", "brócoli", "espinaca", "nopales"] },
  { nombre: "Aguacate", kcal: 120, prot: 1.5, carb: 6, gras: 10.5, clave: ["aguacate"] },
  { nombre: "Yogur / Leche", kcal: 110, prot: 8, carb: 11, gras: 3, clave: ["yogur", "yogurt", "leche", "queso"] },
  { nombre: "Comida mixta (porción)", kcal: 180, prot: 10, carb: 20, gras: 6, clave: [] }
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
    guiaInicio: "Enfocada en técnica limpia, control excéntrico y tono muscular sin prisa.",
    ejercicios: [
      { id: "def_1", nombre: "Movilidad escapular y press suave", repsBase: "12-15 reps", segundosTrabajo: 30, segundosDescanso: 15, seccion: "Activación y Base", icon: "🌀", videoEjercicio: "def_1.mp4", cue: "Activa hombros y pecho con recorrido corto y fluido." },
      { id: "def_2", nombre: "Remo o jalón controlado al pecho", repsBase: "10-12 reps", segundosTrabajo: 40, segundosDescanso: 20, seccion: "Bloque Principal", icon: "🏋️", videoEjercicio: "def_2.mp4", cue: "Junta escápulas al final y regresa en tres segundos." },
      { id: "def_3", nombre: "Sentadilla en copa o prensa", repsBase: "10-12 reps", segundosTrabajo: 40, segundosDescanso: 20, seccion: "Bloque Principal", icon: "🦵", videoEjercicio: "def_3.mp4", cue: "Baja estable hasta un rango cómodo y sube firme." },
      { id: "def_4", nombre: "Elevación de cadera isométrica", repsBase: "12-15 reps", segundosTrabajo: 30, segundosDescanso: 15, seccion: "Cierre y Control", icon: "🧘", videoEjercicio: "def_4.mp4", cue: "Sostén un segundo arriba y controla la bajada." }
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
    guiaInicio: "Diseñada para construir fuerza base con series firmes y descansos completos.",
    ejercicios: [
      { id: "fue_1", nombre: "Plancha frontal y activación de core", repsBase: "20-30 seg", segundosTrabajo: 30, segundosDescanso: 15, seccion: "Activación y Base", icon: "🛡️", videoEjercicio: "fue_1.mp4", cue: "Mantén abdomen firme y cadera alineada sin hundir." },
      { id: "fue_2", nombre: "Press de empuje o flexión firme", repsBase: "8-10 reps", segundosTrabajo: 40, segundosDescanso: 25, seccion: "Bloque Principal", icon: "💪", videoEjercicio: "fue_2.mp4", cue: "Aplica fuerza estable al subir y cuida la muñeca." },
      { id: "fue_3", nombre: "Peso muerto rumano o desplante", repsBase: "8-10 reps", segundosTrabajo: 40, segundosDescanso: 25, seccion: "Bloque Principal", icon: "⚡", videoEjercicio: "fue_3.mp4", cue: "Espalda neutra y cadera atrás con control total." },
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
    guiaInicio: "Combina movimientos de cuerpo entero y ritmo aeróbico adaptado a tu nivel.",
    ejercicios: [
      { id: "ful_1", nombre: "Paso rítmico y braceo coordinado", repsBase: "30 seg", segundosTrabajo: 30, segundosDescanso: 15, seccion: "Activación y Base", icon: "🚶", videoEjercicio: "ful_1.mp4", cue: "Aumenta el ritmo poco a poco y coordina brazos." },
      { id: "ful_2", nombre: "Sentadilla con empuje de brazos", repsBase: "12 reps", segundosTrabajo: 40, segundosDescanso: 20, seccion: "Bloque Principal", icon: "🔥", videoEjercicio: "ful_2.mp4", cue: "Conecta pierna y torso en un movimiento continuo." },
      { id: "ful_3", nombre: "Escaladores a ritmo vivo", repsBase: "35 seg", segundosTrabajo: 35, segundosDescanso: 20, seccion: "Bloque Principal", icon: "🏃", videoEjercicio: "ful_3.mp4", cue: "Mantén respiración controlada sin perder postura." },
      { id: "ful_4", nombre: "Caminata suave y estiramiento", repsBase: "30 seg", segundosTrabajo: 30, segundosDescanso: 15, seccion: "Cierre y Control", icon: "✨", videoEjercicio: "ful_4.mp4", cue: "Acompaña la vuelta a la calma de forma suave." }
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
  { id: "primer_paso", emoji: "🌱", titulo: "Primer Paso", desc: "Completa un entreno real" },
  { id: "constancia_3", emoji: "🔥", titulo: "En Racha", desc: "Tres días de racha" },
  { id: "hidratado", emoji: "💧", titulo: "Bien Hidratado", desc: "Ocho vasos de agua" },
  { id: "porciones_ok", emoji: "🥗", titulo: "Porciones Al Día", desc: "Registra tres comidas" },
  { id: "foco_pro", emoji: "🎯", titulo: "Constante", desc: "Inicia una rutina guiada" },
  { id: "plan_activo", emoji: "💎", titulo: "Comprometido", desc: "Activa un plan" }
];

let currentUser = null;
let dbInstance = null;
let supabaseClient = null;
let supabaseConnected = false;
let isAppOnline = typeof navigator !== "undefined" ? navigator.onLine !== false : true;
let cameraMediaStream = null;
let cameraFacingMode = "user";
let stepSensorActive = false;
let lastStepPeak = 0;
let stepAccelBaseline = 9.81;
let wakeLockSentinel = null;
let cachedVoices = [];
let soporteMapInstance = null;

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
        volumen: 0.12,
        vozActiva: true,
        vozURI: "",
        vozTono: 1.03,
        vozVelocidad: 1.02,
        avisarDescanso: true,
        avisarCambioRutina: true,
        notificacionesActivas: true
      },
      JSON.parse(localStorage.getItem(STORAGE_KEYS.SOUND_PREFS) || "{}")
    );
  } catch (_) {
    return {
      estilo: "energico",
      volumen: 0.12,
      vozActiva: true,
      vozURI: "",
      vozTono: 1.03,
      vozVelocidad: 1.02,
      avisarDescanso: true,
      avisarCambioRutina: true,
      notificacionesActivas: true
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
let bloquesCompletadosEnSesion = new Set();
let segundosRealesEntrenadosSesion = 0;
let rutinaYaPremiadaEnSesion = false;
let sensacionSeleccionada = "Fluido";
let bienvenidaTimer = null;
let notifBannerTimer = null;
let gifSlideInterval = null;
let bgCanvasFrame = null;
let sharedAudioCtx = null;
let activeVideoBlobUrl = null;
let openFaqIds = new Set(["faq_voz"]);

/* ==========================================================================
   MAPA EN SECCIÓN DE SOPORTE / COMENTARIOS
   ========================================================================== */
function iniciarMapaSoporte() {
  const box = document.getElementById("soporte-mapa-box");
  if (!box || typeof L === "undefined") return;

  try {
    if (soporteMapInstance) {
      soporteMapInstance.remove();
      soporteMapInstance = null;
    }

    soporteMapInstance = L.map("soporte-mapa-box", {
      center: [CONTACTO_SOPORTE.lat, CONTACTO_SOPORTE.lng],
      zoom: 14,
      zoomControl: true
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap",
      maxZoom: 18
    }).addTo(soporteMapInstance);

    L.marker([CONTACTO_SOPORTE.lat, CONTACTO_SOPORTE.lng])
      .addTo(soporteMapInstance)
      .bindPopup(`<b>True Fitness</b><br>${CONTACTO_SOPORTE.direccion}`)
      .openPopup();

    setTimeout(() => soporteMapInstance?.invalidateSize(), 180);
  } catch (_) {}
}

/* ==========================================================================
   NOTIFICACIONES PERSONALIZADAS
   ========================================================================== */
function ocultarNotificacionBanner() {
  clearTimeout(notifBannerTimer);
  document.getElementById("custom-notif-banner")?.classList.add("hidden");
}

async function enviarNotificacionPersonalizada(titulo, mensaje, icono = "✨", hablarVoz = false) {
  if (soundPrefs.notificacionesActivas === false) {
    showToast(`${icono} ${titulo}`);
    return;
  }

  const banner = document.getElementById("custom-notif-banner");
  const iconEl = document.getElementById("custom-notif-icon");
  const titleEl = document.getElementById("custom-notif-title");
  const textEl = document.getElementById("custom-notif-text");

  if (banner && iconEl && titleEl && textEl) {
    iconEl.textContent = icono;
    titleEl.textContent = titulo;
    textEl.textContent = mensaje;
    banner.classList.remove("hidden");
    clearTimeout(notifBannerTimer);
    notifBannerTimer = setTimeout(() => banner.classList.add("hidden"), 4400);
  }

  showToast(`${icono} ${titulo}`);
  reproducirEfectoApp("mensaje");

  if (hablarVoz) {
    hablarEntrenador(`${titulo}. ${mensaje}`, false);
  }

  try {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification(titulo, { body: mensaje, icon: "Logo.jpeg" });
    }
  } catch (_) {}
}

async function solicitarPermisoNotificaciones() {
  if (!("Notification" in window)) {
    showToast("Este dispositivo usa avisos internos de True Fitness.");
    return "unsupported";
  }
  if (Notification.permission === "granted") {
    await enviarNotificacionPersonalizada(
      "Notificaciones activas",
      "Te avisaremos cuando logres una insignia, completes tu rutina o alcances tu meta de pasos.",
      "🔔"
    );
    return "granted";
  }
  try {
    const res = await Notification.requestPermission();
    if (res === "granted") {
      await enviarNotificacionPersonalizada("¡Permiso concedido!", "Notificaciones activas en tu dispositivo.", "🔔");
    } else {
      showToast("Permiso no concedido; seguirás viendo los avisos en la app.");
    }
    return res;
  } catch (_) {
    return "denied";
  }
}

/* ==========================================================================
   MODO OFFLINE / ONLINE Y DESCARGA DE RUTINAS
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
  return Boolean(getRutinasDescargadasMap()[rutinaId]);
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
  } catch (_) {}
}

function actualizarIndicadorRed() {
  isAppOnline = typeof navigator !== "undefined" ? navigator.onLine !== false : true;
  const pill = document.getElementById("tf-network-pill");
  if (pill) {
    pill.textContent = isAppOnline ? "🟢 Con internet" : "📴 Sin internet";
    pill.classList.toggle("is-offline", !isAppOnline);
  }
  actualizarEtiquetaSupabase();
}

async function verificarConexionManual() {
  actualizarIndicadorRed();
  showToast(isAppOnline ? "🟢 Conexión a internet activa" : "📴 Sin internet (modo local activo)");
}

function registrarServiceWorkerOffline() {
  if (!("serviceWorker" in navigator)) return;
  if (location.protocol === "http:" || location.protocol === "https:") {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

async function descargarRutinaOffline(rutinaId) {
  const rutina = getTodasLasRutinas().find((r) => r.id === rutinaId);
  if (!rutina) return;

  const archivos = new Set();
  if (rutina.imagen) archivos.add(rutina.imagen);
  if (rutina.video) archivos.add(rutina.video);
  (rutina.ejercicios || []).forEach((e) => {
    if (e.videoEjercicio) archivos.add(e.videoEjercicio);
  });

  showToast(`⏳ Descargando "${rutina.titulo}"...`);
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
    cacheCount: guardados
  };
  setRutinasDescargadasMap(map);
  renderEntrenos();
  showToast(`📥 "${rutina.titulo}" guardada offline`);
}

async function descargarTodasLasRutinasOffline() {
  for (const r of getTodasLasRutinas()) {
    await descargarRutinaOffline(r.id);
  }
  showToast("📥 Todas las rutinas listas sin internet");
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
      for (const a of info.archivos) await cache.delete(a);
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
   KEEP-AWAKE, HÁPTICA Y RESPALDO JSON
   ========================================================================== */
async function activarPantallaSiempreEncendida(activar) {
  try {
    if (!("wakeLock" in navigator)) return;
    if (activar && !wakeLockSentinel) {
      wakeLockSentinel = await navigator.wakeLock.request("screen");
      wakeLockSentinel.addEventListener("release", () => { wakeLockSentinel = null; });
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
    exportadoEl: new Date().toISOString(),
    usuario: currentUser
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
  showToast("💾 Respaldo descargado");
}

function prepararReproductorVideoMovil(videoEl) {
  if (!videoEl) return;
  videoEl.muted = true;
  videoEl.defaultMuted = true;
  videoEl.volume = 0;
  videoEl.playsInline = true;
  videoEl.loop = true;

  if (!videoEl.dataset.listenersAttached) {
    videoEl.dataset.listenersAttached = "1";
    videoEl.addEventListener("error", () => {
      const placeholder = document.getElementById("routine-slot-placeholder");
      const estadoEl = document.getElementById("slot-estado-video");
      videoEl.classList.remove("has-src");
      if (placeholder) placeholder.classList.remove("hidden");
      if (estadoEl) estadoEl.textContent = "Sigue la guía de voz del Coach IA";
    });
  }
}

/* ==========================================================================
   MOTOR DE VOZ DEL ENTRENADOR ESTILO IA (META AI / NEURAL TTS)
   ========================================================================== */
function cargarVocesDisponibles() {
  try {
    if ("speechSynthesis" in window) {
      const list = window.speechSynthesis.getVoices() || [];
      if (list.length) cachedVoices = list;
    }
  } catch (_) {}
}

function getVocesEspanolOrdenadas() {
  const todas = cachedVoices.length
    ? cachedVoices
    : ("speechSynthesis" in window ? window.speechSynthesis.getVoices() || [] : []);

  const esVoices = todas.filter((v) => /^es/i.test(v.lang || ""));
  if (!esVoices.length) return todas;

  // Prioriza voces neuronales/naturales (estilo Meta AI: Dalia, Jorge, Google, Paulina, Mónica)
  const rankVoz = (v) => {
    const n = `${v.name || ""} ${v.voiceURI || ""}`.toLowerCase();
    let score = 0;
    if (/natural|neural|online|wavenet|premium|enhanced/i.test(n)) score += 50;
    if (/dalia|jorge|paulina|monica|mónica|helena|sabina|google/i.test(n)) score += 30;
    if (/es[-_]mx/i.test(v.lang || "")) score += 20;
    else if (/es[-_]us|es[-_]419|es[-_]es/i.test(v.lang || "")) score += 10;
    return score;
  };

  return [...esVoices].sort((a, b) => rankVoz(b) - rankVoz(a));
}

function seleccionarMejorVozIA() {
  const ordenadas = getVocesEspanolOrdenadas();
  if (!ordenadas.length) return null;
  if (soundPrefs.vozURI) {
    const elegida = ordenadas.find((v) => v.voiceURI === soundPrefs.vozURI);
    if (elegida) return elegida;
  }
  return ordenadas[0];
}

function desbloquearAudioEnPrimerToque() {
  if ("speechSynthesis" in window && typeof window.speechSynthesis.addEventListener === "function") {
    window.speechSynthesis.addEventListener("voiceschanged", cargarVocesDisponibles);
  }
  cargarVocesDisponibles();

  const unlock = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx && !sharedAudioCtx) sharedAudioCtx = new AudioCtx();
      if (sharedAudioCtx && sharedAudioCtx.state === "suspended") {
        sharedAudioCtx.resume().catch(() => {});
      }
      if ("speechSynthesis" in window) {
        cargarVocesDisponibles();
        if (window.speechSynthesis.paused) window.speechSynthesis.resume();
      }
    } catch (_) {}
  };

  window.addEventListener("touchstart", unlock, { passive: true });
  window.addEventListener("click", unlock, { passive: true });
}

function getCapacitorTTSPlugin() {
  try {
    if (
      window.Capacitor &&
      typeof window.Capacitor.isNativePlatform === "function" &&
      window.Capacitor.isNativePlatform() &&
      window.Capacitor.Plugins &&
      window.Capacitor.Plugins.TextToSpeech
    ) {
      return window.Capacitor.Plugins.TextToSpeech;
    }
  } catch (_) {}
  return null;
}

function actualizarSubtituloCoachIA(texto) {
  const el = document.getElementById("coach-voz-subtitulo");
  if (el && texto) el.textContent = `🎙️ Coach IA: "${texto}"`;
}

function hablarEntrenador(frase, interrumpir = true) {
  const texto = String(frase || "").trim();
  if (!texto) return;

  actualizarSubtituloCoachIA(texto);

  if (!soundEnabled || soundPrefs.vozActiva === false) return;

  const rateVal = Math.max(0.8, Math.min(1.25, Number(soundPrefs.vozVelocidad) || 1.02));
  const pitchVal = Math.max(0.85, Math.min(1.2, Number(soundPrefs.vozTono) || 1.03));

  const capTTS = getCapacitorTTSPlugin();
  if (capTTS && typeof capTTS.speak === "function") {
    (async () => {
      try {
        if (interrumpir && typeof capTTS.stop === "function") {
          await capTTS.stop().catch(() => {});
        }
        await capTTS.speak({
          text: texto,
          lang: "es-MX",
          rate: rateVal,
          pitch: pitchVal,
          volume: 1.0,
          category: "playback"
        });
      } catch (_) {
        hablarConWebSpeech(texto, interrumpir, rateVal, pitchVal);
      }
    })();
    return;
  }

  hablarConWebSpeech(texto, interrumpir, rateVal, pitchVal);
}

function hablarConWebSpeech(texto, interrumpir = true, rateVal = 1.02, pitchVal = 1.03) {
  if (!("speechSynthesis" in window)) {
    reproducirEfectoApp("tick");
    return;
  }

  try {
    const synth = window.speechSynthesis;
    cargarVocesDisponibles();

    if (interrumpir && (synth.speaking || synth.pending)) {
      synth.cancel();
    }
    if (synth.paused) {
      synth.resume();
    }

    const utter = new SpeechSynthesisUtterance(texto);
    const vozIA = seleccionarMejorVozIA();
    utter.lang = vozIA?.lang || "es-MX";
    if (vozIA) utter.voice = vozIA;
    utter.rate = rateVal;
    utter.pitch = pitchVal;
    utter.volume = 1.0;

    utter.onerror = () => {
      reproducirEfectoApp("tick");
    };

    synth.speak(utter);
  } catch (_) {
    reproducirEfectoApp("tick");
  }
}

/* ==========================================================================
   EFECTOS DE SONIDO WEB AUDIO
   ========================================================================== */
function getTipoOndaSonido() {
  if (soundPrefs.estilo === "suave") return "sine";
  if (soundPrefs.estilo === "campana") return "triangle";
  if (soundPrefs.estilo === "pulso") return "sawtooth";
  return "triangle";
}

function reproducirSecuenciaNotas(notas = []) {
  if (!soundEnabled || !notas.length) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
    if (sharedAudioCtx.state === "suspended") sharedAudioCtx.resume().catch(() => {});

    const ctx = sharedAudioCtx;
    const volBase = Math.max(0.02, Math.min(0.26, Number(soundPrefs.volumen) || 0.12));
    const onda = getTipoOndaSonido();

    let cursor = ctx.currentTime + 0.01;
    notas.forEach((n) => {
      const dur = Math.max(0.05, Number(n.dur) || 0.12);
      const pausa = Math.max(0, Number(n.gap) || 0.02);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = n.wave || onda;
      osc.frequency.setValueAtTime(n.freq || 520, cursor);
      if (n.endFreq) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(80, n.endFreq), cursor + dur);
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
      { freq: 659.25, dur: 0.14, gap: 0, gainMult: 1.05 }
    ],
    fin: [
      { freq: 523.25, dur: 0.10, gap: 0.02, gainMult: 0.95 },
      { freq: 783.99, dur: 0.12, gap: 0.02, gainMult: 1.05 },
      { freq: 1046.50, dur: 0.24, gap: 0, gainMult: 1.15 }
    ],
    comida: [
      { freq: 659.25, dur: 0.08, gap: 0.02, wave: "sine", gainMult: 0.85 },
      { freq: 783.99, dur: 0.12, gap: 0, wave: "sine", gainMult: 0.95 }
    ],
    agua: [{ freq: 420.00, endFreq: 760.00, dur: 0.12, gap: 0, wave: "sine", gainMult: 0.9 }],
    mensaje: [
      { freq: 587.33, dur: 0.08, gap: 0.02, gainMult: 0.9 },
      { freq: 987.77, dur: 0.14, gap: 0, gainMult: 1.05 }
    ],
    foto: [
      { freq: 920.00, dur: 0.06, gap: 0.03, gainMult: 0.95 },
      { freq: 690.00, dur: 0.09, gap: 0, wave: "sine", gainMult: 0.85 }
    ],
    tick: [{ freq: 740.00, dur: 0.05, gap: 0, wave: "sine", gainMult: 0.65 }]
  };

  reproducirSecuenciaNotas(secuencias[evento] || secuencias.inicio);
}

function abrirModalConfigSonidos() {
  const backdrop = document.getElementById("app-modal");
  const titulo = document.getElementById("modal-titulo");
  const cuerpo = document.getElementById("modal-cuerpo");
  if (!backdrop || !titulo || !cuerpo) return;

  cargarVocesDisponibles();
  const vocesEs = getVocesEspanolOrdenadas();
  const vozActual = seleccionarMejorVozIA();

  titulo.textContent = "Coach IA por Voz y Sonido";
  cuerpo.innerHTML = `
    <label class="safety-check-row">
      <input type="checkbox" id="cfg-voz-activa" ${soundPrefs.vozActiva !== false ? "checked" : ""}>
      <span>🎙️ Guía por voz IA del entrenador</span>
    </label>
    <div class="modal-field">
      <label for="cfg-voz-ia">Voz del entrenador (estilo IA natural)</label>
      <select id="cfg-voz-ia">
        <option value="">✨ Automática (Mejor voz neuronal disponible)</option>
        ${vocesEs.map((v) => `
          <option value="${v.voiceURI}" ${(soundPrefs.vozURI === v.voiceURI || (!soundPrefs.vozURI && vozActual?.voiceURI === v.voiceURI)) ? "selected" : ""}>
            ${v.name} (${v.lang})
          </option>
        `).join("")}
      </select>
    </div>
    <div class="auth-grid-2">
      <div class="modal-field">
        <label for="cfg-voz-vel">Ritmo de voz (${soundPrefs.vozVelocidad || 1.02}x)</label>
        <input type="range" id="cfg-voz-vel" min="0.85" max="1.2" step="0.03" value="${soundPrefs.vozVelocidad || 1.02}">
      </div>
      <div class="modal-field">
        <label for="cfg-voz-tono">Calidez / Tono (${soundPrefs.vozTono || 1.03})</label>
        <input type="range" id="cfg-voz-tono" min="0.9" max="1.15" step="0.02" value="${soundPrefs.vozTono || 1.03}">
      </div>
    </div>
    <label class="safety-check-row">
      <input type="checkbox" id="cfg-notif-activa" ${soundPrefs.notificacionesActivas !== false ? "checked" : ""}>
      <span>🔔 Notificaciones personalizadas</span>
    </label>
    <div class="modal-field">
      <label for="cfg-sonido-estilo">Estilo de efectos de sonido</label>
      <select id="cfg-sonido-estilo">
        <option value="suave" ${soundPrefs.estilo === "suave" ? "selected" : ""}>🌿 Suave</option>
        <option value="energico" ${soundPrefs.estilo === "energico" ? "selected" : ""}>⚡ Enérgico</option>
        <option value="campana" ${soundPrefs.estilo === "campana" ? "selected" : ""}>🔔 Campana</option>
        <option value="pulso" ${soundPrefs.estilo === "pulso" ? "selected" : ""}>🎛️ Pulso</option>
      </select>
    </div>
    <div class="meal-form-actions">
      <button type="button" class="btn-ghost-sm" onclick="probarVozDesdeModal()">🎙️ Probar voz IA</button>
      <button type="button" class="btn-ghost-sm" onclick="exportarRespaldoUsuarioJSON()">💾 Respaldo</button>
    </div>
    <button type="button" class="btn-primary btn-full" onclick="guardarModalSonidos()">Guardar preferencias</button>
  `;
  backdrop.classList.remove("hidden");
}

function probarVozDesdeModal() {
  soundEnabled = true;
  localStorage.setItem(STORAGE_KEYS.SOUND, "true");
  syncSoundButton();
  soundPrefs.vozActiva = true;
  const selVoz = document.getElementById("cfg-voz-ia")?.value;
  if (selVoz !== undefined) soundPrefs.vozURI = selVoz;
  soundPrefs.vozVelocidad = Number(document.getElementById("cfg-voz-vel")?.value || 1.02);
  soundPrefs.vozTono = Number(document.getElementById("cfg-voz-tono")?.value || 1.03);

  reproducirEfectoApp("inicio");
  hablarEntrenador(`Hola ${currentUser?.nombre || "atleta"}, soy tu entrenador inteligente de True Fitness. Mantén la espalda firme y controla tu respiración, ¡vamos con todo!`);
}

function guardarModalSonidos() {
  guardarPreferenciasSonido({
    vozActiva: Boolean(document.getElementById("cfg-voz-activa")?.checked),
    vozURI: document.getElementById("cfg-voz-ia")?.value || "",
    vozVelocidad: Number(document.getElementById("cfg-voz-vel")?.value || 1.02),
    vozTono: Number(document.getElementById("cfg-voz-tono")?.value || 1.03),
    notificacionesActivas: Boolean(document.getElementById("cfg-notif-activa")?.checked),
    estilo: document.getElementById("cfg-sonido-estilo")?.value || "energico"
  });
  cerrarModal();
  reproducirEfectoApp("inicio");
  hablarEntrenador("Configuración de voz guardada.");
  showToast("Preferencias de voz guardadas");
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

  const particulas = Array.from({ length: 16 }, (_, i) => ({
    x: (i * 47) % 420,
    y: (i * 83) % 760,
    r: 3.5 + (i % 5) * 1.4,
    vy: 0.36 + (i % 4) * 0.18,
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
    t += 0.022;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const p of particulas) {
      p.y -= p.vy;
      p.x += Math.sin(t + p.phase) * 0.45;
      if (p.y < -15) {
        p.y = canvas.height + 15;
        p.x = Math.random() * canvas.width;
      }
      const grad = ctx.createRadialGradient(p.x, p.y, 0.5, p.x, p.y, p.r * 2.5);
      grad.addColorStop(0, "rgba(147, 51, 234, 0.38)");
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
   PERMISOS DEL DISPOSITIVO
   ========================================================================== */
async function obtenerEstadoPermisos() {
  const estado = {
    notificaciones: "Notification" in window ? Notification.permission : "no-soportado",
    camara: cameraMediaStream ? "granted" : "disponible",
    sensores: "DeviceMotionEvent" in window
      ? (typeof DeviceMotionEvent.requestPermission === "function" ? "requiere-permiso-ios" : "disponible")
      : "no-soportado"
  };

  try {
    if (navigator.permissions && typeof navigator.permissions.query === "function") {
      const camPerm = await navigator.permissions.query({ name: "camera" });
      if (camPerm && camPerm.state) estado.camara = camPerm.state;
    }
  } catch (_) {}

  return estado;
}

async function abrirModalPermisosDispositivo() {
  const backdrop = document.getElementById("app-modal");
  const titulo = document.getElementById("modal-titulo");
  const cuerpo = document.getElementById("modal-cuerpo");
  if (!backdrop || !titulo || !cuerpo) return;

  const p = await obtenerEstadoPermisos();
  titulo.textContent = "Permisos del Dispositivo";
  cuerpo.innerHTML = `
    <p style="font-size:0.75rem; color:var(--text-body); line-height:1.45;">
      Activa los permisos para cámara en vivo, notificaciones y sensor de movimiento para pasos reales.
    </p>
    <div style="display:flex; flex-direction:column; gap:0.55rem;">
      <div class="history-row">
        <div>
          <b>📷 Cámara (Fotos de progreso)</b>
          <span class="meal-submeta">Estado: ${p.camara}</span>
        </div>
        <button type="button" class="btn-chip" onclick="solicitarPermisoCamaraDesdeModal()">Activar</button>
      </div>
      <div class="history-row">
        <div>
          <b>🔔 Notificaciones</b>
          <span class="meal-submeta">Estado: ${p.notificaciones}</span>
        </div>
        <button type="button" class="btn-chip" onclick="solicitarPermisoNotificaciones().then(() => abrirModalPermisosDispositivo())">Activar</button>
      </div>
      <div class="history-row">
        <div>
          <b>👟 Sensor de pasos reales</b>
          <span class="meal-submeta">Estado: ${stepSensorActive ? "activo" : p.sensores}</span>
        </div>
        <button type="button" class="btn-chip" onclick="cerrarModal(); alternarSensorPasos();">Encender</button>
      </div>
    </div>
  `;
  backdrop.classList.remove("hidden");
}

async function solicitarPermisoCamaraDesdeModal() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    showToast("Usa '📁 Subir / Foto' en Perfil para tomar o elegir fotos.");
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    stream.getTracks().forEach((t) => t.stop());
    showToast("✅ Permiso de cámara concedido");
    await abrirModalPermisosDispositivo();
  } catch (err) {
    showToast(describirErrorCamara(err));
  }
}

/* ==========================================================================
   CUENTAS, CONTRASEÑAS Y PLANES CON PAGO
   ========================================================================== */
function esEmailValido(email) {
  return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(String(email || "").trim().toLowerCase());
}

function esCuentaUsuarioValida(user) {
  return Boolean(
    user &&
    typeof user === "object" &&
    user.id &&
    esEmailValido(user.email) &&
    user.nombre &&
    String(user.nombre).trim().length >= 2 &&
    user.password &&
    String(user.password).trim().length >= 4
  );
}

function formatearNombrePlanHeader(planRaw) {
  if (planRaw === "Medio") return "Plan Medio";
  if (planRaw === "Premium") return "Plan Premium";
  return "Plan Básico";
}

function getPlanActualUsuario() {
  const plan = currentUser?.membresia;
  return NIVEL_PLAN[plan] ? plan : "Básica";
}

function tienePermisoPlan(planMinimo = "Básica") {
  return (NIVEL_PLAN[getPlanActualUsuario()] || 1) >= (NIVEL_PLAN[planMinimo] || 1);
}

function sincronizarTextoPlanesArriba() {
  const planActual = getPlanActualUsuario();
  const tag = document.getElementById("header-plan-tag");
  if (tag) tag.textContent = formatearNombrePlanHeader(planActual);
  document.querySelectorAll(".top-plan-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.plan === planActual);
  });
}

function solicitarCambioDePlan(planSugerido, motivo = "") {
  if (motivo) showToast(`${motivo} (${PRECIOS_PLAN[planSugerido]?.etiqueta || planSugerido})`);
  cambiarPantalla("membresias");
  renderMembresias();
  solicitarMembresiaConPago(planSugerido);
}

function solicitarMembresiaConPago(plan) {
  if (!currentUser || !NIVEL_PLAN[plan]) return;
  if (getPlanActualUsuario() === plan) {
    showToast(`Ya tienes activo ${PRECIOS_PLAN[plan].etiqueta}`);
    return;
  }

  const info = PRECIOS_PLAN[plan];
  if (info.monto <= 0) {
    seleccionarMembresia(plan, "Gratis");
    return;
  }

  const backdrop = document.getElementById("app-modal");
  const titulo = document.getElementById("modal-titulo");
  const cuerpo = document.getElementById("modal-cuerpo");
  if (!backdrop || !titulo || !cuerpo) return;

  titulo.textContent = `Método de Pago • ${info.etiqueta}`;
  cuerpo.innerHTML = `
    <div class="pago-box-info">
      <strong>Plan seleccionado:</strong> ${info.etiqueta} (${info.precioTxt})<br>
      <span>Completa los datos para activar este plan.</span>
    </div>
    <form id="form-pago-membresia" class="auth-form">
      <div class="modal-field">
        <label for="pago-metodo">Método de pago</label>
        <select id="pago-metodo" onchange="actualizarCamposPagoModal()">
          <option value="Tarjeta" selected>💳 Tarjeta de débito / crédito</option>
          <option value="Transferencia">🏦 Transferencia / SPEI</option>
          <option value="Efectivo">💵 Pago en efectivo / ventanilla</option>
        </select>
      </div>
      <div class="modal-field">
        <label for="pago-titular">Nombre del titular</label>
        <input type="text" id="pago-titular" value="${currentUser.nombre}" required />
      </div>
      <div id="pago-campos-dinamicos">
        <div class="modal-field">
          <label for="pago-tarjeta">Número de tarjeta (16 dígitos)</label>
          <input type="text" id="pago-tarjeta" inputmode="numeric" maxlength="19" placeholder="1234 5678 9012 3456" required />
        </div>
        <div class="auth-grid-2">
          <div class="modal-field">
            <label for="pago-exp">Vigencia (MM/AA)</label>
            <input type="text" id="pago-exp" maxlength="5" placeholder="12/28" required />
          </div>
          <div class="modal-field">
            <label for="pago-cvv">CVV</label>
            <input type="password" id="pago-cvv" inputmode="numeric" maxlength="4" placeholder="123" required />
          </div>
        </div>
      </div>
      <button type="submit" class="btn-primary btn-full">✓ Confirmar pago (${info.precioTxt})</button>
    </form>
  `;
  backdrop.classList.remove("hidden");

  document.getElementById("form-pago-membresia")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const metodo = document.getElementById("pago-metodo")?.value || "Tarjeta";
    const titular = (document.getElementById("pago-titular")?.value || "").trim();
    if (titular.length < 2) {
      showToast("Escribe el nombre del titular");
      return;
    }

    if (metodo === "Tarjeta") {
      const digitos = (document.getElementById("pago-tarjeta")?.value || "").replace(/\D/g, "");
      const exp = (document.getElementById("pago-exp")?.value || "").trim();
      const cvv = (document.getElementById("pago-cvv")?.value || "").replace(/\D/g, "");
      if (digitos.length < 12 || !/^\d{2}\/\d{2}$/.test(exp) || cvv.length < 3) {
        showToast("Verifica los datos de tu tarjeta");
        return;
      }
    }

    if (metodo === "Transferencia") {
      const ref = (document.getElementById("pago-ref")?.value || "").trim();
      if (ref.length < 4) {
        showToast("Ingresa una referencia válida");
        return;
      }
    }

    cerrarModal();
    seleccionarMembresia(plan, metodo);
  });
}

function actualizarCamposPagoModal() {
  const metodo = document.getElementById("pago-metodo")?.value;
  const cont = document.getElementById("pago-campos-dinamicos");
  if (!cont) return;

  if (metodo === "Transferencia") {
    cont.innerHTML = `
      <div class="pago-box-info">CLABE True Fitness: <b>646180157000000001</b></div>
      <div class="modal-field">
        <label for="pago-ref">Folio de transferencia</label>
        <input type="text" id="pago-ref" placeholder="Ej. SPEI-88421" required />
      </div>
    `;
  } else if (metodo === "Efectivo") {
    cont.innerHTML = `
      <div class="pago-box-info">Pago en ventanilla en <b>${CONTACTO_SOPORTE.direccion}</b>.</div>
      <div class="modal-field">
        <label for="pago-folio-ef">Correo de recibo</label>
        <input type="text" id="pago-folio-ef" value="${currentUser?.email || ""}" required />
      </div>
    `;
  } else {
    cont.innerHTML = `
      <div class="modal-field">
        <label for="pago-tarjeta">Número de tarjeta</label>
        <input type="text" id="pago-tarjeta" inputmode="numeric" maxlength="19" placeholder="1234 5678 9012 3456" required />
      </div>
      <div class="auth-grid-2">
        <div class="modal-field">
          <label for="pago-exp">Vigencia (MM/AA)</label>
          <input type="text" id="pago-exp" maxlength="5" placeholder="12/28" required />
        </div>
        <div class="modal-field">
          <label for="pago-cvv">CVV</label>
          <input type="password" id="pago-cvv" inputmode="numeric" maxlength="4" placeholder="123" required />
        </div>
      </div>
    `;
  }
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
    if (window.crypto?.subtle && window.TextEncoder) {
      const data = new TextEncoder().encode(limpio);
      const digest = await window.crypto.subtle.digest("SHA-256", data);
      const hex = Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
      return "sha256_" + hex;
    }
  } catch (_) {}
  return hashFallbackSimple(limpio);
}

async function verificarPasswordUsuario(user, passwordIngresado) {
  const ingresado = String(passwordIngresado || "");
  if (!user || !user.password || !ingresado.trim()) return false;
  if (user.password.startsWith("sha256_") || user.password.startsWith("fb_")) {
    return user.password === (await hashearPassword(ingresado));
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
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  const capTTS = getCapacitorTTSPlugin();
  if (capTTS && typeof capTTS.stop === "function") capTTS.stop().catch(() => {});

  const videoSlot = document.getElementById("routine-slot-video");
  if (videoSlot) {
    videoSlot.pause();
    videoSlot.removeAttribute("src");
    videoSlot.classList.remove("has-src");
  }

  if (stepSensorActive) {
    stepSensorActive = false;
    window.removeEventListener("devicemotion", handleMotionStep);
  }

  detenerCamaraProgreso();
}

/* ==========================================================================
   BASE DE DATOS: IndexedDB LOCAL + SUPABASE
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
  const record = {
    id: "photo_" + Date.now(),
    userId,
    fecha,
    hora: getHoraActualTexto(),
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
    req.onsuccess = () => resolve((req.result || []).sort((a, b) => b.id.localeCompare(a.id)));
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
  if (fileCfg?.url && fileCfg?.anonKey && !String(fileCfg.url).includes("TU_")) return fileCfg;
  try {
    const localCfg = JSON.parse(localStorage.getItem(STORAGE_KEYS.SUPABASE_CFG) || "null");
    if (localCfg?.url && localCfg?.anonKey) return localCfg;
  } catch (_) {}
  return null;
}

function initSupabaseSiConfigurado() {
  try {
    const cfg = getConfigSupabaseActiva();
    if (!cfg || !window.supabase?.createClient) {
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
      .upsert({ id: user.id, email: user.email, datos: user, updated_at: new Date().toISOString() }, { onConflict: "id" });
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
    if (error || !data?.length) return null;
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
   UTILIDADES Y ESTADO ANTI-TRAMPA DEL USUARIO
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
  showToast._t = setTimeout(() => el.classList.remove("show"), 2800);
}

function toggleSonidoApp() {
  soundEnabled = !soundEnabled;
  localStorage.setItem(STORAGE_KEYS.SOUND, String(soundEnabled));
  syncSoundButton();
  if (soundEnabled) {
    reproducirEfectoApp("inicio");
    hablarEntrenador("Voz del entrenador activada.");
  } else {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    const capTTS = getCapacitorTTSPlugin();
    if (capTTS && typeof capTTS.stop === "function") capTTS.stop().catch(() => {});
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
    metaPasosNotificadaFecha: null,
    xp: 0,
    racha: 0,
    ultimoDiaEntreno: null,
    rutinasPremiadasFecha: {},
    ejerciciosPremiadosHoy: [],
    comidasPremiadasHoyCount: 0,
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
      comidas: []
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
      comidas: []
    };
    user.metaPasosNotificadaFecha = null;
    user.rutinasPremiadasFecha = {};
    user.ejerciciosPremiadosHoy = [];
    user.comidasPremiadasHoyCount = 0;
  }
  if (!user.rutinasPremiadasFecha || typeof user.rutinasPremiadasFecha !== "object") user.rutinasPremiadasFecha = {};
  if (!Array.isArray(user.ejerciciosPremiadosHoy)) user.ejerciciosPremiadosHoy = [];
  if (typeof user.comidasPremiadasHoyCount !== "number") user.comidasPremiadasHoyCount = 0;
  if (!user.metaPasos || Number(user.metaPasos) < 1000) user.metaPasos = 7000;
  if (!Array.isArray(user.comidasGuardadas)) user.comidasGuardadas = [];
  if (!Array.isArray(user.insignias)) user.insignias = [];
  if (!Array.isArray(user.historialNutricionDias)) user.historialNutricionDias = [];
  if (!Array.isArray(user.historialMensajes)) user.historialMensajes = [];
  if (!Array.isArray(user.fotosProgresoMeta)) user.fotosProgresoMeta = [];
}

function sincronizarHistorialDiaNutricion(user) {
  if (!user) return;
  ensureDailyFreshness(user);

  const reg = user.registroDiario;
  const comidas = Array.isArray(reg.comidas) ? reg.comidas : [];
  const totalKcal = comidas.reduce((a, c) => a + (c.kcal || 0), 0);
  const totalProt = comidas.reduce((a, c) => a + (c.prot || 0), 0);
  const totalCarb = comidas.reduce((a, c) => a + (c.carb || 0), 0);
  const totalGras = comidas.reduce((a, c) => a + (c.gras || 0), 0);

  const momentosRegistrados = MOMENTOS_COMIDA.filter((m) => comidas.some((c) => c.tipo === m));
  const momentosFaltantes = MOMENTOS_COMIDA.filter((m) => !momentosRegistrados.includes(m));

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
    items: comidas.map((c) => ({ ...c }))
  };

  if (comidas.length === 0 && (reg.vasosAgua || 0) === 0) {
    user.historialNutricionDias = user.historialNutricionDias.filter((d) => d.fecha !== reg.fecha);
    return;
  }

  const idx = user.historialNutricionDias.findIndex((d) => d.fecha === reg.fecha);
  if (idx >= 0) user.historialNutricionDias[idx] = resumenDia;
  else user.historialNutricionDias.unshift(resumenDia);

  user.historialNutricionDias.sort((a, b) => b.fecha.localeCompare(a.fecha));
  user.historialNutricionDias = user.historialNutricionDias.slice(0, 30);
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
    enviarNotificacionPersonalizada(
      `¡Nueva insignia: ${def.titulo}!`,
      `${def.emoji} Lograste "${def.desc}" en True Fitness.`,
      def.emoji,
      true
    );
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

function evaluarMetaPasosAlcanzada() {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  const pasos = currentUser.registroDiario.pasos || 0;
  const meta = currentUser.metaPasos || 7000;
  const hoy = getTodayKey();

  if (pasos >= meta && currentUser.metaPasosNotificadaFecha !== hoy) {
    currentUser.metaPasosNotificadaFecha = hoy;
    currentUser.xp += 20;
    saveCurrentUser();
    enviarNotificacionPersonalizada(
      "¡Objetivo de pasos alcanzado!",
      `Caminaste ${pasos.toLocaleString()} de ${meta.toLocaleString()} pasos hoy (+20 XP).`,
      "👟",
      true
    );
  }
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
  return getTodasLasRutinas().find((r) => r.id === currentUser?.rutinaActivaId) || CATALOGO_RUTINAS[0];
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
  document.getElementById(`screen-${nombrePantalla}`)?.classList.add("active");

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
    iniciarMapaSoporte();
  }
}

/* ==========================================================================
   RUTINAS, VOZ IA EN TIEMPO REAL Y ANTI-TRAMPA DE XP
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
      <b>Validación real:</b> El cronómetro y el Coach IA te guiarán en tiempo real. Completa los bloques para desbloquear tu recompensa diaria.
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
                <span style="color:var(--text-muted); white-space:nowrap;">${item.series} • ${item.reps}</span>
              </div>
            `).join("")}
          </div>
        `;
      }).join("")}
    </div>
    <button type="button" class="btn-primary btn-full" onclick="confirmarRutinaEIniciarContador()">
      🎙️ Iniciar rutina con Coach IA
    </button>
  `;
  backdrop.classList.remove("hidden");
  hablarEntrenador(`Preparando ${rutina.titulo}. Revisa los ejercicios y presiona iniciar.`);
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
  rutinaYaPremiadaEnSesion = false;
  bloquesCompletadosEnSesion = new Set();
  segundosRealesEntrenadosSesion = 0;
  ejercicioActualIdx = 0;
  esFaseDescanso = false;

  const primero = ejercicios[0];
  timerTotalBloque = primero ? primero.segundosTrabajo : 30;
  timerSeconds = timerTotalBloque;

  renderEntrenos();
  iniciarIntervaloContador();
  hablarEntrenador(`¡Comenzamos! Primer ejercicio: ${primero ? primero.nombre : "activación"}. ${primero?.cue || ""} Tienes ${timerSeconds} segundos.`);
  showToast(`🎙️ Coach IA iniciado: ${rutina.titulo}`);
}

function getTiempoMinimoRequeridoSesion() {
  const rutina = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rutina);
  const totalTrabajo = ejercicios.reduce((acc, e) => acc + (e.segundosTrabajo || 30), 0);
  return Math.max(30, Math.round(totalTrabajo * 0.6));
}

function esCierreDeRutinaValido() {
  if (!currentUser || !rutinaConfirmadaEnVentana) return false;
  const rutina = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rutina);
  const totalEj = Math.max(1, ejercicios.length);
  const minBloques = Math.max(1, Math.ceil(totalEj * 0.5));
  const minSegundosReales = getTiempoMinimoRequeridoSesion();

  return (
    bloquesCompletadosEnSesion.size >= minBloques &&
    segundosRealesEntrenadosSesion >= minSegundosReales
  );
}

function actualizarEstadoBotonFinalizar() {
  const btn = document.getElementById("btn-finalizar-sesion");
  const hint = document.getElementById("estado-cierre-sesion-hint");
  if (!btn || !currentUser) return;

  ensureDailyFreshness(currentUser);
  const rutina = getRutinaActiva();
  const clavePremio = `${getTodayKey()}_${rutina.id}`;
  const yaPremiadaHoy = Boolean(currentUser.rutinasPremiadasFecha?.[clavePremio]) || rutinaYaPremiadaEnSesion;
  const minSeg = getTiempoMinimoRequeridoSesion();
  const valido = esCierreDeRutinaValido();

  if (yaPremiadaHoy) {
    btn.disabled = true;
    btn.textContent = "✅ Rutina ya completada hoy";
    if (hint) hint.textContent = "🛡️ Límite diario alcanzado: ya recibiste el XP y calorías de esta rutina hoy.";
  } else if (!valido) {
    btn.disabled = true;
    btn.textContent = `🔒 Entrena (${segundosRealesEntrenadosSesion}s / ${minSeg}s)`;
    if (hint) hint.textContent = `🛡️ Anti-trampa: avanza los bloques con el cronómetro corriendo al menos ${minSeg}s reales para habilitar el premio.`;
  } else {
    btn.disabled = false;
    btn.textContent = "🏆 Finalizar entrenamiento (+50 XP)";
    if (hint) hint.textContent = "✅ Sesión verificada en tiempo real. ¡Ya puedes reclamar tus +50 XP!";
  }
}

function abrirModalEnfoqueMedioSeguro() {
  if (!tienePermisoPlan("Medio")) {
    solicitarCambioDePlan("Medio", "El enfoque configurable está disponible desde el plan Medio");
    return;
  }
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
    <button type="button" class="btn-primary btn-full" onclick="guardarEnfoqueMedio()">Guardar enfoque</button>
  `;
  backdrop.classList.remove("hidden");
}

function guardarEnfoqueMedio() {
  estiloHoyRutina = document.getElementById("medio-estilo")?.value || "Equilibrada";
  descansoExtraSegundos = Number(document.getElementById("medio-descanso")?.value || 0);
  cerrarModal();
  renderEntrenos();
  showToast("Enfoque actualizado");
}

function abrirCrearRutinaSeguro() {
  if (!tienePermisoPlan("Medio")) {
    solicitarCambioDePlan("Medio", "Crear rutinas personalizadas es desde el plan Medio");
    return;
  }
  abrirModal("crear-rutina");
}

function abrirEditarRutinaSeguro() {
  if (!tienePermisoPlan("Medio")) {
    solicitarCambioDePlan("Medio", "Editar rutinas es desde el plan Medio");
    return;
  }
  abrirModalEditarRutinaActual();
}

function abrirEditarEjercicioSeguro(ejId) {
  if (!tienePermisoPlan("Medio")) {
    solicitarCambioDePlan("Medio", "Editar ejercicios es desde el plan Medio");
    return;
  }
  abrirModalEditarEjercicio(ejId);
}

function asegurarRutinaEditableEnUsuario() {
  if (!currentUser) return null;
  const activa = getRutinaActiva();
  const esPersonalizada = currentUser.rutinasPersonalizadas.some((r) => r.id === activa.id);
  if (esPersonalizada) return currentUser.rutinasPersonalizadas.find((r) => r.id === activa.id);

  const copiaEditable = {
    ...activa,
    ejercicios: (activa.ejercicios || []).map((e, i) => ({ ...e, id: e.id || `${activa.id}_ej_${i}` }))
  };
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
      <button type="submit" class="btn-primary btn-full">Guardar cambios</button>
    </form>
  `;
  backdrop.classList.remove("hidden");

  document.getElementById("form-editar-rutina").addEventListener("submit", (e) => {
    e.preventDefault();
    const editable = asegurarRutinaEditableEnUsuario();
    if (!editable) return;
    editable.titulo = document.getElementById("er-titulo").value.trim() || editable.titulo;
    editable.proposito = document.getElementById("er-proposito").value.trim() || editable.proposito;
    currentUser.rutinaActivaId = editable.id;
    saveCurrentUser();
    cerrarModal();
    renderEntrenos();
    renderInicio();
    showToast("Rutina actualizada");
  });
}

function abrirModalEditarEjercicio(ejId) {
  if (!currentUser) return;
  const rut = getRutinaActiva();
  const ej = getEjerciciosMostrados(rut).find((item) => item.id === ejId);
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
          <label for="ee-trabajo">Trabajo (seg)</label>
          <input type="number" id="ee-trabajo" min="15" max="300" value="${ej.segundosTrabajo || 35}" required>
        </div>
        <div class="modal-field">
          <label for="ee-descanso">Descanso (seg)</label>
          <input type="number" id="ee-descanso" min="5" max="180" value="${ej.segundosDescanso || 15}" required>
        </div>
      </div>
      <div class="modal-field">
        <label for="ee-cue">Indicaciones para la voz IA</label>
        <input type="text" id="ee-cue" maxlength="100" value="${ej.cue || ""}">
      </div>
      <button type="submit" class="btn-primary btn-full">Guardar ejercicio</button>
    </form>
  `;
  backdrop.classList.remove("hidden");

  document.getElementById("form-editar-ejercicio").addEventListener("submit", (e) => {
    e.preventDefault();
    const editable = asegurarRutinaEditableEnUsuario();
    const target = editable?.ejercicios.find((x) => x.id === ejId);
    if (!target) return;
    target.nombre = document.getElementById("ee-nombre").value.trim() || target.nombre;
    target.segundosTrabajo = Math.max(15, Number(document.getElementById("ee-trabajo").value) || 35);
    target.segundosDescanso = Math.max(5, Number(document.getElementById("ee-descanso").value) || 15);
    target.cue = document.getElementById("ee-cue").value.trim();
    currentUser.rutinaActivaId = editable.id;
    saveCurrentUser();
    cerrarModal();
    renderEntrenos();
    showToast("Ejercicio actualizado");
  });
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
      videoSlot.classList.remove("has-src");
    }
    if (placeholder) placeholder.classList.remove("hidden");
    if (iconEl) iconEl.textContent = "🛋️";
    if (titleEl) titleEl.textContent = "Tiempo de recuperación";
    if (subEl) subEl.textContent = `Respira y prepárate para: ${ej?.nombre || "siguiente ejercicio"}.`;
    if (estadoEl) estadoEl.textContent = "Descanso activo";
    return;
  }

  if (iconEl) iconEl.textContent = ej?.icon || "🎬";
  if (titleEl) titleEl.textContent = `${ej?.nombre || "Ejercicio"} (${ej?.reps || ""})`;
  if (subEl) subEl.textContent = ej?.cue || "Sigue las indicaciones del Coach IA.";
  if (estadoEl) estadoEl.textContent = ej?.videoEjercicio ? "Video en cuadro completo" : "Guía por voz IA";

  if (ej?.videoEjercicio && videoSlot) {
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

  if (tag) tag.textContent = `🎙️ Coach IA • ${actual.seccion}`;
  if (seriePill) seriePill.textContent = `Ejercicio ${ejercicioActualIdx + 1}/${Math.max(1, ejercicios.length)}`;

  if (!rutinaConfirmadaEnVentana) {
    if (faseLabel) faseLabel.textContent = "📋 Presiona 'Iniciar / Reanudar' para comenzar";
    if (ejTitle) ejTitle.textContent = actual.nombre;
    if (cueEl) cueEl.textContent = `${actual.series} • ${actual.reps} — ${actual.cue}`;
  } else if (esFaseDescanso) {
    if (faseLabel) faseLabel.textContent = "🛋️ Descanso activo";
    if (ejTitle) ejTitle.textContent = `Descanso antes de: ${actual.nombre}`;
    if (cueEl) cueEl.textContent = `Inhala profundo • Siguiente: ${actual.reps}`;
  } else {
    if (faseLabel) faseLabel.textContent = timerRunning ? "🔥 En ejecución (tiempo real)" : "⏸ En pausa";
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
  actualizarEstadoBotonFinalizar();
}

function actualizarDisplayTimer() {
  const el = document.getElementById("timer-display");
  const det = document.getElementById("coach-restante-detalle");
  if (el) {
    const mins = String(Math.floor(Math.max(0, timerSeconds) / 60)).padStart(2, "0");
    const secs = String(Math.max(0, timerSeconds) % 60).padStart(2, "0");
    el.textContent = `${mins}:${secs}`;
  }
  if (det) {
    const minReq = getTiempoMinimoRequeridoSesion();
    det.textContent = `⏱️ Restante: ${Math.max(0, timerSeconds)}s • Tiempo real validado: ${segundosRealesEntrenadosSesion}s / ${minReq}s`;
  }
}

function actualizarBotonEntrenarEstado() {
  const label = document.getElementById("btn-coach-play-label");
  if (label) label.textContent = timerRunning ? "⏸ Pausar" : "▶ Iniciar / Reanudar";
}

function anunciarSegundosVoz(segundosRestantes) {
  const mitad = Math.floor(timerTotalBloque / 2);
  if (segundosRestantes === mitad && mitad > 10) {
    hablarEntrenador("Vas a la mitad, mantén buena postura y controla el movimiento.", false);
  } else if (segundosRestantes === 10) {
    hablarEntrenador("Últimos diez segundos, ¡tú puedes!", false);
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
    if (!esFaseDescanso) {
      segundosRealesEntrenadosSesion += 1;
    }
    actualizarDisplayTimer();
    actualizarEstadoBotonFinalizar();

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
  const actual = ejercicios[ejercicioActualIdx] || { id: `ej_${ejercicioActualIdx}`, segundosTrabajo: 30, segundosDescanso: 15 };

  if (!esFaseDescanso) {
    bloquesCompletadosEnSesion.add(actual.id || String(ejercicioActualIdx));
    esFaseDescanso = true;
    timerTotalBloque = actual.segundosDescanso || 15;
    timerSeconds = timerTotalBloque;
    vibrarHaptico([80, 40, 80]);
    reproducirEfectoApp("descanso");
    hablarEntrenador(`Tiempo cumplido. Toma un descanso de ${timerSeconds} segundos e hidrátate si lo necesitas.`);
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
      reproducirEfectoApp("fin");
      hablarEntrenador("¡Rutina completada! Excelente trabajo hoy. Presiona finalizar entrenamiento para guardar tu progreso.");
    } else {
      ejercicioActualIdx += 1;
      const siguiente = ejercicios[ejercicioActualIdx] || { segundosTrabajo: 30 };
      timerTotalBloque = siguiente.segundosTrabajo || 30;
      timerSeconds = timerTotalBloque;
      reproducirEfectoApp("ejercicio");
      hablarEntrenador(`Siguiente ejercicio: ${siguiente.nombre}. ${siguiente.cue || ""} Durante ${timerSeconds} segundos.`);
    }
  }
  syncCoachWithActiveRoutine();
}

function alternarPausaContador() {
  if (!rutinaConfirmadaEnVentana) {
    confirmarRutinaEIniciarContador();
    return;
  }
  if (timerRunning) {
    clearInterval(timerInterval);
    timerRunning = false;
    activarPantallaSiempreEncendida(false);
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    syncCoachWithActiveRoutine();
    showToast("Contador pausado");
  } else {
    iniciarIntervaloContador();
    syncCoachWithActiveRoutine();
    hablarEntrenador(`Reanudamos. Faltan ${timerSeconds} segundos.`);
  }
}

function iniciarDescansoManual() {
  if (!rutinaConfirmadaEnVentana) {
    confirmarRutinaEIniciarContador();
    return;
  }
  const rutina = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rutina);
  const actual = ejercicios[ejercicioActualIdx] || { segundosDescanso: 15 };
  esFaseDescanso = true;
  timerTotalBloque = actual.segundosDescanso || 15;
  timerSeconds = timerTotalBloque;
  reproducirEfectoApp("descanso");
  hablarEntrenador(`Descanso activo de ${timerSeconds} segundos.`);
  syncCoachWithActiveRoutine();
  if (!timerRunning) iniciarIntervaloContador();
}

function avanzarBloqueGuiado() {
  if (!rutinaConfirmadaEnVentana) {
    confirmarRutinaEIniciarContador();
    return;
  }
  const rutina = getRutinaActiva();
  const ejercicios = getEjerciciosMostrados(rutina);

  // Anti-trampa: solo cuenta el bloque como completado si trabajó al menos el 50% de su tiempo
  const tiempoTrabajadoEnBloque = (timerTotalBloque || 30) - Math.max(0, timerSeconds);
  const minimoBloque = Math.floor((timerTotalBloque || 30) * 0.5);
  const actual = ejercicios[ejercicioActualIdx];
  if (!esFaseDescanso && actual && tiempoTrabajadoEnBloque >= minimoBloque) {
    bloquesCompletadosEnSesion.add(actual.id || String(ejercicioActualIdx));
  }

  esFaseDescanso = false;
  ejercicioActualIdx = (ejercicioActualIdx + 1) % Math.max(1, ejercicios.length);
  const sig = ejercicios[ejercicioActualIdx] || { segundosTrabajo: 30 };
  timerTotalBloque = sig.segundosTrabajo || 30;
  timerSeconds = timerTotalBloque;
  reproducirEfectoApp("ejercicio");
  hablarEntrenador(`Pasamos a ${sig.nombre}. ${sig.cue || ""} Tienes ${timerSeconds} segundos.`);
  syncCoachWithActiveRoutine();
}

function resetEntrenoGuiado() {
  clearInterval(timerInterval);
  timerRunning = false;
  activarPantallaSiempreEncendida(false);
  esFaseDescanso = false;
  ejercicioActualIdx = 0;
  const ejercicios = getEjerciciosMostrados(getRutinaActiva());
  timerTotalBloque = ejercicios[0]?.segundosTrabajo || 30;
  timerSeconds = timerTotalBloque;
  syncCoachWithActiveRoutine();
  hablarEntrenador("Contador reiniciado.");
}

function entrenarEjercicioDesdeFila(ejId) {
  const ejercicios = getEjerciciosMostrados(getRutinaActiva());
  const idx = ejercicios.findIndex((e) => e.id === ejId);
  if (idx < 0) return;
  rutinaConfirmadaEnVentana = true;
  esFaseDescanso = false;
  ejercicioActualIdx = idx;
  timerTotalBloque = ejercicios[idx].segundosTrabajo || 30;
  timerSeconds = timerTotalBloque;
  syncCoachWithActiveRoutine();
  iniciarIntervaloContador();
  hablarEntrenador(`Iniciamos ${ejercicios[idx].nombre}. ${ejercicios[idx].cue || ""} Durante ${timerSeconds} segundos.`);
  document.getElementById("live-coach-card")?.scrollIntoView({ behavior: "smooth", block: "center" });
}

function cambiarCuidadoArticular(molestia) {
  cuidadoArticularActual = molestia || "ninguna";
  ejercicioActualIdx = 0;
  esFaseDescanso = false;
  renderEntrenos();
}

function seleccionarRutina(id) {
  if (!currentUser) return;
  currentUser.rutinaActivaId = id;
  clearInterval(timerInterval);
  timerRunning = false;
  activarPantallaSiempreEncendida(false);
  rutinaConfirmadaEnVentana = false;
  rutinaYaPremiadaEnSesion = false;
  bloquesCompletadosEnSesion = new Set();
  segundosRealesEntrenadosSesion = 0;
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
  showToast(`Rutina elegida: ${rut.titulo}`);
}

function toggleEjercicioCompletado(ejId) {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  const idx = currentUser.ejerciciosCompletadosIds.indexOf(ejId);
  if (idx >= 0) {
    currentUser.ejerciciosCompletadosIds.splice(idx, 1);
  } else {
    currentUser.ejerciciosCompletadosIds.push(ejId);
    // Anti-trampa: solo otorga +10 XP una vez por ejercicio al día (marcar/desmarcar no da XP infinito)
    if (!currentUser.ejerciciosPremiadosHoy.includes(ejId)) {
      currentUser.ejerciciosPremiadosHoy.push(ejId);
      currentUser.xp += 10;
      showToast("✅ Ejercicio completado (+10 XP)");
    }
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
  const hoy = getTodayKey();
  const clavePremio = `${hoy}_${rutina.id}`;

  if (currentUser.rutinasPremiadasFecha?.[clavePremio] || rutinaYaPremiadaEnSesion) {
    showToast("🛡️ Ya completaste esta rutina hoy. Vuelve mañana para ganar más XP.");
    return;
  }

  if (!esCierreDeRutinaValido()) {
    showToast(`🛡️ Entrena en tiempo real al menos ${getTiempoMinimoRequeridoSesion()}s y completa los bloques.`);
    return;
  }

  const kcalGanadas = rutina.calorias || 250;
  currentUser.rutinasPremiadasFecha[clavePremio] = true;
  rutinaYaPremiadaEnSesion = true;

  currentUser.registroDiario.caloriasQuemadas += kcalGanadas;
  const diaIdx = currentUser.registroDiario.diasSemana.findIndex((d) => !d);
  if (diaIdx >= 0) currentUser.registroDiario.diasSemana[diaIdx] = true;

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
  reproducirEfectoApp("fin");
  hablarEntrenador(`¡Felicidades ${currentUser.nombre}! Has completado ${rutina.titulo} y ganaste cincuenta puntos de experiencia.`);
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
      <span class="tf-net-badge ${isAppOnline ? "" : "is-offline"}">${isAppOnline ? "🟢 Con internet" : "📴 Sin internet"}</span>
      <span style="font-size:0.72rem; font-weight:700; color:var(--text-body);">
        ${descargada ? "✅ Rutina guardada offline" : `Offline: ${totalDescargadas} rutina(s)`}
      </span>
    </div>
    <div style="display:flex; align-items:center; gap:0.35rem;">
      ${descargada
        ? `<button type="button" class="btn-chip" onclick="eliminarDescargaOffline('${rutina.id}')">🗑️ Quitar offline</button>`
        : `<button type="button" class="btn-chip" onclick="descargarRutinaOffline('${rutina.id}')">📥 Descargar</button>`
      }
      <button type="button" class="btn-chip" onclick="descargarTodasLasRutinasOffline()">📦 Todas</button>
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
  if (alertDesc) alertDesc.textContent = `Propósito: ${rutina.proposito || rutina.guiaInicio} (${nivel.series} series por ejercicio).`;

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
   SEGUIDOR DE PASOS (SOLO POR SENSOR REAL — SIN BOTONES MANUALES ANTI-TRAMPA)
   ========================================================================== */
function abrirModalMetaPasos() {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  const backdrop = document.getElementById("app-modal");
  const titulo = document.getElementById("modal-titulo");
  const cuerpo = document.getElementById("modal-cuerpo");
  if (!backdrop || !titulo || !cuerpo) return;

  const metaActual = currentUser.metaPasos || 7000;
  titulo.textContent = "Objetivo Diario de Pasos";
  cuerpo.innerHTML = `
    <p style="font-size:0.75rem; color:var(--text-body);">
      Fija tu meta diaria. Los pasos se registran únicamente mediante el sensor de movimiento de tu dispositivo al caminar.
    </p>
    <div class="vibe-chips" style="margin:0.2rem 0;">
      <button type="button" class="vibe-chip ${metaActual === 5000 ? "active" : ""}" onclick="guardarMetaPasosValor(5000)">5,000</button>
      <button type="button" class="vibe-chip ${metaActual === 7000 ? "active" : ""}" onclick="guardarMetaPasosValor(7000)">7,000</button>
      <button type="button" class="vibe-chip ${metaActual === 10000 ? "active" : ""}" onclick="guardarMetaPasosValor(10000)">10,000</button>
    </div>
    <form id="form-meta-pasos" class="auth-form">
      <div class="modal-field">
        <label for="input-meta-pasos-custom">Objetivo personalizado (1,000 - 30,000)</label>
        <input type="number" id="input-meta-pasos-custom" min="1000" max="30000" step="500" value="${metaActual}" required>
      </div>
      <button type="submit" class="btn-primary btn-full">Guardar objetivo</button>
    </form>
  `;
  backdrop.classList.remove("hidden");

  document.getElementById("form-meta-pasos")?.addEventListener("submit", (e) => {
    e.preventDefault();
    guardarMetaPasosValor(Number(document.getElementById("input-meta-pasos-custom")?.value || 7000));
  });
}

function guardarMetaPasosValor(valor) {
  if (!currentUser) return;
  const limpia = Math.max(1000, Math.min(30000, Math.round(Number(valor) || 7000)));
  currentUser.metaPasos = limpia;
  if ((currentUser.registroDiario?.pasos || 0) < limpia) {
    currentUser.metaPasosNotificadaFecha = null;
  }
  saveCurrentUser();
  cerrarModal();
  evaluarMetaPasosAlcanzada();
  renderPasos();
  showToast(`🎯 Meta fijada en ${limpia.toLocaleString()} pasos`);
}

function handleMotionStep(event) {
  if (!stepSensorActive || !currentUser) return;
  const acc = event.accelerationIncludingGravity || event.acceleration;
  if (!acc) return;

  const mag = Math.sqrt((acc.x || 0) ** 2 + (acc.y || 0) ** 2 + (acc.z || 0) ** 2);
  stepAccelBaseline = stepAccelBaseline * 0.9 + mag * 0.1;
  const delta = Math.abs(mag - stepAccelBaseline);
  const now = Date.now();

  // Filtro anti-trampa: detecta cadencia humana real (entre 1.8 y 14 m/s² de pico, min 380ms entre pasos)
  if (delta > 1.8 && delta < 14.0 && now - lastStepPeak > 380) {
    lastStepPeak = now;
    ensureDailyFreshness(currentUser);
    currentUser.registroDiario.pasos = (currentUser.registroDiario.pasos || 0) + 1;
    saveCurrentUser();
    evaluarMetaPasosAlcanzada();
    renderPasos();
  }
}

async function alternarSensorPasos() {
  if (!currentUser) return;

  if (stepSensorActive) {
    stepSensorActive = false;
    window.removeEventListener("devicemotion", handleMotionStep);
    renderPasos();
    showToast("Sensor de pasos pausado");
    return;
  }

  if (!("DeviceMotionEvent" in window)) {
    showToast("Este navegador/PC no tiene acelerómetro físico; ábrelo en tu celular para contar pasos.");
    return;
  }

  try {
    if (typeof DeviceMotionEvent.requestPermission === "function") {
      const perm = await DeviceMotionEvent.requestPermission();
      if (perm !== "granted") {
        showToast("Permiso de movimiento denegado en el dispositivo.");
        return;
      }
    }
    stepSensorActive = true;
    lastStepPeak = Date.now();
    window.addEventListener("devicemotion", handleMotionStep);
    renderPasos();
    enviarNotificacionPersonalizada(
      "Podómetro real activado",
      "Camina con tu teléfono para sumar pasos automáticamente.",
      "👟"
    );
  } catch (_) {
    showToast("No se pudo activar el sensor de movimiento.");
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
  const estadoEl = document.getElementById("pasos-sensor-estado");
  const avisoEl = document.getElementById("pasos-modo-aviso");

  if (numEl) numEl.textContent = pasos.toLocaleString();
  if (pillEl) pillEl.textContent = `🎯 Meta: ${meta.toLocaleString()} (${pct}%)`;
  if (distEl) distEl.textContent = `${pct}% completado • ${km} km • ~${kcalPaso} kcal`;
  if (barEl) barEl.style.width = `${pct}%`;
  if (btnEl) btnEl.textContent = stepSensorActive ? "🟢 Sensor Activo" : "📱 Activar Sensor";
  if (estadoEl) estadoEl.textContent = stepSensorActive ? "👟 Contando pasos reales..." : "🔒 Sensor en espera";
  if (avisoEl) {
    avisoEl.textContent = stepSensorActive
      ? `🟢 Sensor encendido: camina con tu dispositivo (${pasos.toLocaleString()} / ${meta.toLocaleString()} pasos).`
      : "🛡️ Anti-trampa activo: no hay incremento manual. Enciende el sensor para registrar tus pasos caminando.";
  }
}

/* ==========================================================================
   NUTRICIÓN ANTI-TRAMPA (CÁLCULO AUTOMÁTICO Y TOPES DIARIOS REALISTAS)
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

function calcularEstimadoComidaDetallado(nombre, cantidadRaw, unidadKey = "porciones") {
  const cleanName = String(nombre || "").trim() || "Comida variada";
  const unidad = UNIDADES_MEDIDA[unidadKey] || UNIDADES_MEDIDA.porciones;
  // Limita cantidades exageradas para evitar trampa
  const cantidad = Math.max(0.5, Math.min(unidad.maxRazonable, Number(cantidadRaw) || 1));
  const porcionesEquivalentes = Number((cantidad * unidad.factor).toFixed(2)) || 0.5;
  const base = estimarNutrientesPorNombre(cleanName, porcionesEquivalentes);

  const avisos = [];
  if (Number(cantidadRaw) > unidad.maxRazonable) {
    avisos.push(`🛡️ Se ajustó al máximo permitido por toma (${unidad.maxRazonable} ${unidad.label}).`);
  }
  if (base.prot < 12 && base.kcal >= 220) {
    avisos.push(`🥩 Poca proteína (${base.prot}g): considera sumar huevo, pollo, atún o frijoles.`);
  }

  return {
    nombre: cleanName,
    cantidad,
    unidad: unidadKey,
    unidadLabel: unidad.label,
    porciones: porcionesEquivalentes,
    kcal: base.kcal,
    prot: base.prot,
    carb: base.carb,
    gras: base.gras,
    avisos
  };
}

function actualizarVistaPreviaComida() {
  const nombre = document.getElementById("input-alimento-texto")?.value || "";
  const cantidad = document.getElementById("input-porciones")?.value || 1;
  const unidad = document.getElementById("select-unidad-medida")?.value || "porciones";

  const est = calcularEstimadoComidaDetallado(nombre, cantidad, unidad);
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

  // Anti-trampa: máximo 6 registros de comida al día
  if ((currentUser.registroDiario.comidas || []).length >= 6) {
    showToast("🛡️ Límite diario de 6 registros de comida alcanzado.");
    return;
  }

  const tipo = document.getElementById("select-tipo-comida").value;
  const cantidad = Number(document.getElementById("input-porciones").value) || 1;
  const unidad = document.getElementById("select-unidad-medida").value;
  const descripcion = document.getElementById("input-alimento-texto").value.trim();
  if (descripcion.length < 3) {
    showToast("Escribe un alimento válido (mínimo 3 letras)");
    return;
  }

  const est = calcularEstimadoComidaDetallado(descripcion, cantidad, unidad);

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

  // Anti-trampa: máximo 3 comidas al día otorgan XP (+10 XP c/u = máx 30 XP/día por nutrición)
  if (currentUser.comidasPremiadasHoyCount < 3) {
    currentUser.comidasPremiadasHoyCount += 1;
    currentUser.xp += 10;
  }

  evaluarInsigniasAutomaticas();
  saveCurrentUser();
  reproducirEfectoApp("comida");

  document.getElementById("input-alimento-texto").value = "";
  document.getElementById("input-porciones").value = "1";
  actualizarVistaPreviaComida();
  renderNutricion();
  renderInicio();
  renderPerfil();

  showToast(`✅ Guardado en ${tipo}: ${descripcion} (${est.kcal} kcal)`);
}

function guardarComidaComoFavorita() {
  if (!currentUser) return;
  const tipo = document.getElementById("select-tipo-comida").value;
  const cantidad = Number(document.getElementById("input-porciones").value) || 1;
  const unidad = document.getElementById("select-unidad-medida").value;
  const descripcion = document.getElementById("input-alimento-texto").value.trim();
  if (descripcion.length < 3) {
    showToast("Escribe primero el alimento");
    return;
  }
  const idx = currentUser.comidasGuardadas.findIndex((f) => f.nombre.toLowerCase() === descripcion.toLowerCase());
  if (idx >= 0) currentUser.comidasGuardadas[idx] = { nombre: descripcion, cantidad, unidad, tipo };
  else currentUser.comidasGuardadas.unshift({ nombre: descripcion, cantidad, unidad, tipo });
  currentUser.comidasGuardadas = currentUser.comidasGuardadas.slice(0, 8);
  saveCurrentUser();
  renderNutricion();
  showToast("⭐ Guardada en comidas frecuentes");
}

function usarComidaGuardada(index) {
  const fav = currentUser?.comidasGuardadas?.[index];
  if (!fav) return;
  document.getElementById("select-tipo-comida").value = fav.tipo || "Comida";
  document.getElementById("input-porciones").value = fav.cantidad || 1;
  document.getElementById("select-unidad-medida").value = fav.unidad || "porciones";
  document.getElementById("input-alimento-texto").value = fav.nombre;
  actualizarVistaPreviaComida();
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
  if (!currentUser.registroDiario.comidas.length && !currentUser.registroDiario.vasosAgua) {
    showToast("No hay registros hoy para limpiar");
    return;
  }
  if (!window.confirm("¿Borrar las comidas y vasos de agua registrados hoy?")) return;
  currentUser.registroDiario.comidas = [];
  currentUser.registroDiario.vasosAgua = 0;
  saveCurrentUser();
  renderNutricion();
  renderInicio();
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
}

function verDetalleDiaNutricion(fechaKey) {
  const dia = (currentUser?.historialNutricionDias || []).find((d) => d.fecha === fechaKey);
  if (!dia) return;
  const backdrop = document.getElementById("app-modal");
  const titulo = document.getElementById("modal-titulo");
  const cuerpo = document.getElementById("modal-cuerpo");
  if (!backdrop || !titulo || !cuerpo) return;

  titulo.textContent = `Comidas del ${dia.fecha}`;
  cuerpo.innerHTML = `
    <p style="font-size:0.75rem; color:var(--text-muted);">
      Total: <b>${dia.kcal} kcal</b> • ${dia.prot}g Prot • ${dia.carb}g Carb • ${dia.gras}g Gras • ${dia.vasosAgua} vaso(s)
    </p>
    <div style="display:flex; flex-direction:column; gap:0.45rem; max-height:260px; overflow:auto;">
      ${MOMENTOS_COMIDA.map((m) => {
        const itemsM = (dia.items || []).filter((it) => it.tipo === m);
        if (!itemsM.length) {
          return `<div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:0.45rem 0.65rem; font-size:0.72rem; color:var(--text-muted);"><b>${m}:</b> Sin registro</div>`;
        }
        return `<div style="background:#faf5ff; border:1px solid var(--border-purple); border-radius:12px; padding:0.5rem 0.65rem;">
          <strong style="font-size:0.75rem; color:var(--purple-dark);">${m}</strong>
          ${itemsM.map((it) => `<div style="font-size:0.73rem;">• ${it.nombre} (${it.cantidad} ${it.unidadLabel}) — ${it.kcal} kcal</div>`).join("")}
        </div>`;
      }).join("")}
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

  cont.innerHTML = dias.slice(0, 10).map((d) => `
    <div class="history-row" style="flex-direction:column; align-items:flex-start; gap:0.25rem; cursor:pointer;" onclick="verDetalleDiaNutricion('${d.fecha}')">
      <div style="display:flex; justify-content:space-between; width:100%; gap:0.4rem;">
        <b>${d.fecha}</b>
        <span class="history-imc-pill">${d.kcal} kcal • ${d.totalComidas} comida(s)</span>
      </div>
      <span style="font-size:0.7rem; color:var(--text-muted);">Toca para ver desglose por horario</span>
    </div>
  `).join("");
}

function renderNutricion() {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  sincronizarHistorialDiaNutricion(currentUser);

  const reg = currentUser.registroDiario;
  const comidas = reg.comidas || [];
  const totalKcal = comidas.reduce((acc, c) => acc + (c.kcal || 0), 0);
  const totalProt = comidas.reduce((acc, c) => acc + (c.prot || 0), 0);
  const totalCarb = comidas.reduce((acc, c) => acc + (c.carb || 0), 0);
  const totalGras = comidas.reduce((acc, c) => acc + (c.gras || 0), 0);
  const metaProt = Math.max(70, Math.round((currentUser.peso || 65) * 1.4));
  const metaKcal = 2000;
  const imc = calcularIMC(currentUser.peso, currentUser.altura);

  const condEl = document.getElementById("nutri-condition-advice-text");
  if (condEl) {
    condEl.textContent = imc >= 30
      ? "Prioriza proteína magra, verduras y porciones moderadas sin cambios extremos."
      : `Objetivo ${currentUser.objetivo}: meta orientativa de ~${metaProt}g de proteína diaria.`;
  }

  const tit = document.getElementById("kcal-opinion-titulo");
  const txt = document.getElementById("kcal-opinion-texto");
  const sug = document.getElementById("nutri-sugerencia-alimentos");

  if (!comidas.length) {
    tit.textContent = "Sin comidas registradas hoy";
    txt.textContent = "Agrega tus alimentos abajo (máx. 6 registros diarios).";
    sug.textContent = `💡 Meta orientativa de proteína hoy: ~${metaProt}g.`;
  } else {
    tit.textContent = `${totalKcal} kcal calculadas hoy`;
    txt.textContent = `Proteína: ${totalProt}g / ~${metaProt}g • Carbos: ${totalCarb}g • Grasas: ${totalGras}g`;
    sug.textContent = totalProt < Math.round(metaProt * 0.5)
      ? `🥩 Llevas ${totalProt}g de proteína; suma pollo, huevo, atún o frijoles.`
      : "✅ Balance adecuado según tus registros reales de hoy.";
  }

  const favCount = document.getElementById("saved-meals-count");
  const favBox = document.getElementById("lista-comidas-guardadas");
  if (favCount) favCount.textContent = `${currentUser.comidasGuardadas.length} guardadas`;
  if (favBox) {
    favBox.innerHTML = currentUser.comidasGuardadas.length
      ? currentUser.comidasGuardadas.map((f, i) => `<button type="button" class="saved-meal-chip" onclick="usarComidaGuardada(${i})">⭐ ${f.nombre}</button>`).join("")
      : `<span class="macro-hint">Guarda tus comidas frecuentes con ⭐ Guardar.</span>`;
  }

  const bucketsEl = document.getElementById("meal-buckets-grid");
  if (bucketsEl) {
    bucketsEl.innerHTML = MOMENTOS_COMIDA.map((m) => {
      const itemsM = comidas.filter((c) => c.tipo === m);
      const sum = itemsM.reduce((a, b) => a + (b.kcal || 0), 0);
      return `<div class="meal-bucket-box"><span>${m}</span><strong>${itemsM.length ? `${sum} kcal` : "Sin registro"}</strong></div>`;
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
      return `<button type="button" class="water-cup-btn ${vasos >= num ? "filled" : ""}" onclick="setVasosAgua(${num})">💧</button>`;
    }).join("");
  }

  document.getElementById("calorias-actuales").textContent = String(totalKcal);
  document.getElementById("calorias-meta").textContent = String(metaKcal);
  document.getElementById("cal-status-pill").textContent = comidas.length ? `${comidas.length}/6 registros hoy` : "Sin registro hoy";

  const pctRing = Math.min(100, Math.round((totalKcal / metaKcal) * 100));
  const arc = document.getElementById("calorie-arc");
  if (arc) arc.style.background = `conic-gradient(#7c3aed ${pctRing * 3.6}deg, rgba(124, 58, 237, 0.16) 0deg)`;

  const ul = document.getElementById("lista-comidas");
  if (ul) {
    ul.innerHTML = comidas.length
      ? comidas.map((c) => `
          <li>
            <div>
              <b>${c.nombre}</b>
              <span class="meal-submeta">${c.tipo} • ${c.cantidad} ${c.unidadLabel} • ${c.prot}g P / ${c.carb}g C / ${c.gras}g G</span>
            </div>
            <div>
              <b>${c.kcal} kcal</b>
              <button type="button" class="btn-del" onclick="eliminarComidaRegistro('${c.id}')">✕</button>
            </div>
          </li>
        `).join("")
      : `<li style="justify-content:center; color:var(--text-muted);">Aún no has registrado comidas hoy.</li>`;
  }

  renderHistorialComidasPorDia();
}

/* ==========================================================================
   FAQ Y SOPORTE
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
  renderHistorialMensajes();
}

function renderHistorialMensajes() {
  const cont = document.getElementById("historial-mensajes-soporte");
  if (!cont) return;
  const lista = currentUser?.historialMensajes || [];
  cont.innerHTML = lista.length
    ? lista.slice(0, 8).map((m) => `
        <div class="history-row" style="flex-direction:column; align-items:flex-start; gap:0.2rem;">
          <div style="display:flex; justify-content:space-between; width:100%;">
            <b>${m.canal} • ${m.fecha} ${m.hora || ""}</b>
            <span class="history-imc-pill">${m.destinatario}</span>
          </div>
          <span style="font-size:0.74rem; color:var(--text-body);">${m.resumen}</span>
        </div>
      `).join("")
    : `<div class="history-row"><span>Aún no has enviado mensajes desde soporte.</span></div>`;
}

function limpiarHistorialMensajes() {
  if (!currentUser?.historialMensajes?.length) return;
  if (!window.confirm("¿Borrar el historial de mensajes enviados?")) return;
  currentUser.historialMensajes = [];
  saveCurrentUser();
  renderHistorialMensajes();
}

/* ==========================================================================
   INICIO, PERFIL Y FOTOS DE PROGRESO (CÁMARA EN VIVO + GALERÍA / CAPTURA NATIVA)
   ========================================================================== */
function seleccionarVibra(vibra) {
  if (!currentUser) return;
  currentUser.vibraHoy = vibra;
  document.querySelectorAll(".vibe-chip").forEach((c) => c.classList.toggle("active", c.dataset.vibe === vibra));
  saveCurrentUser();
}

function completarRetoDiario() {
  if (!currentUser) return;
  ensureDailyFreshness(currentUser);
  const hoy = getTodayKey();
  if (currentUser.retoCumplidoFecha === hoy) {
    showToast("Ya validaste el micro-reto de hoy");
    return;
  }

  // Anti-trampa: verifica que realmente haya bebido >= 4 vasos de agua o completado >= 1 ejercicio hoy
  const cumpleAgua = (currentUser.registroDiario?.vasosAgua || 0) >= 4;
  const cumpleEjercicio = (currentUser.ejerciciosPremiadosHoy || []).length >= 1;
  if (!cumpleAgua && !cumpleEjercicio) {
    showToast("🛡️ Registra al menos 4 vasos de agua o completa 1 ejercicio primero.");
    return;
  }

  currentUser.retoCumplidoFecha = hoy;
  currentUser.xp += 15;
  saveCurrentUser();
  renderInicio();
  renderPerfil();
  enviarNotificacionPersonalizada("¡Micro-reto validado!", "Sumaste +15 XP reales por tu constancia.", "🎯");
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
    retoBtn.textContent = cumplido ? "✅ Reto validado" : "✅ Validar reto";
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

function describirErrorCamara(err) {
  const name = err?.name || "";
  if (name === "NotAllowedError" || name === "PermissionDeniedError") {
    return "Permiso de cámara denegado. Usa '📁 Subir / Foto' o activa el permiso en ajustes.";
  }
  if (name === "NotFoundError" || name === "DevicesNotFoundError") {
    return "No se detectó cámara en vivo. Usa '📁 Subir / Foto' para cargar tu imagen.";
  }
  return "No se pudo abrir vista previa en vivo. Usa '📁 Subir / Foto' para capturar o subir tu foto.";
}

async function abrirStreamCamaraConFallback() {
  const intentos = [
    { video: { facingMode: { ideal: cameraFacingMode }, width: { ideal: 1280 }, height: { ideal: 720 } }, audio: false },
    { video: { facingMode: cameraFacingMode }, audio: false },
    { video: true, audio: false }
  ];
  let ultimoError = null;
  for (const constraints of intentos) {
    try {
      return await navigator.mediaDevices.getUserMedia(constraints);
    } catch (err) {
      ultimoError = err;
    }
  }
  throw ultimoError || new Error("CameraUnavailable");
}

async function iniciarCamaraProgreso() {
  if (!currentUser) return;
  const wrap = document.getElementById("camera-live-wrap");
  const video = document.getElementById("progress-camera-video");
  if (!wrap || !video) return;

  if (!navigator.mediaDevices?.getUserMedia) {
    showToast("Abriendo selector de cámara/galería del dispositivo...");
    document.getElementById("input-subir-foto-progreso")?.click();
    return;
  }

  try {
    detenerCamaraProgreso();
    cameraMediaStream = await abrirStreamCamaraConFallback();
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.muted = true;
    video.srcObject = cameraMediaStream;
    wrap.classList.remove("hidden");
    await video.play().catch(() => {});
    showToast("📷 Cámara en vivo activa");
  } catch (err) {
    detenerCamaraProgreso();
    showToast(describirErrorCamara(err));
    // Abre automáticamente el input nativo de cámara/galería como respaldo infalible
    setTimeout(() => document.getElementById("input-subir-foto-progreso")?.click(), 400);
  }
}

async function alternarCamaraFacing() {
  cameraFacingMode = cameraFacingMode === "user" ? "environment" : "user";
  await iniciarCamaraProgreso();
}

function detenerCamaraProgreso() {
  if (cameraMediaStream) {
    cameraMediaStream.getTracks().forEach((t) => t.stop());
    cameraMediaStream = null;
  }
  const wrap = document.getElementById("camera-live-wrap");
  const video = document.getElementById("progress-camera-video");
  if (video) {
    video.pause();
    video.srcObject = null;
  }
  if (wrap) wrap.classList.add("hidden");
}

function comprimirImagenDataUrl(imgElement, maxAncho = 720, calidad = 0.82) {
  const canvas = document.createElement("canvas");
  const w = imgElement.videoWidth || imgElement.naturalWidth || 480;
  const h = imgElement.videoHeight || imgElement.naturalHeight || 640;
  const scale = Math.min(1, maxAncho / w);
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext("2d");
  ctx.drawImage(imgElement, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", calidad);
}

async function guardarDataUrlEnGaleriaProgreso(dataUrl) {
  if (!currentUser || !dataUrl) return;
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
    currentUser.fotosProgresoMeta = currentUser.fotosProgresoMeta.slice(0, 40);
    saveCurrentUser();
    reproducirEfectoApp("foto");
    await renderGaleriaFotosProgreso();
    enviarNotificacionPersonalizada(
      "Foto de progreso guardada",
      `Registrada el ${saved.fecha} (${saved.peso} kg).`,
      "📸"
    );
  } else {
    showToast("No se pudo guardar la foto en el almacenamiento local.");
  }
}

async function capturarFotoProgreso() {
  if (!currentUser) return;
  const video = document.getElementById("progress-camera-video");
  if (!video || !video.videoWidth) {
    showToast("Espera un segundo a que cargue la imagen de la cámara");
    return;
  }
  const dataUrl = comprimirImagenDataUrl(video, 720, 0.82);
  detenerCamaraProgreso();
  await guardarDataUrlEnGaleriaProgreso(dataUrl);
}

function procesarArchivoFotoProgreso(event) {
  const file = event.target?.files?.[0];
  if (!file || !currentUser) return;

  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = async () => {
      const dataUrl = comprimirImagenDataUrl(img, 720, 0.82);
      await guardarDataUrlEnGaleriaProgreso(dataUrl);
      event.target.value = "";
    };
    img.src = String(reader.result || "");
  };
  reader.readAsDataURL(file);
}

async function borrarFotoProgreso(photoId) {
  if (!window.confirm("¿Eliminar esta foto de progreso?")) return;
  await eliminarFotoProgresoDeDB(photoId);
  if (currentUser?.fotosProgresoMeta) {
    currentUser.fotosProgresoMeta = currentUser.fotosProgresoMeta.filter((m) => m.id !== photoId);
    saveCurrentUser();
  }
  await renderGaleriaFotosProgreso();
  showToast("Foto eliminada");
}

async function renderGaleriaFotosProgreso() {
  const grid = document.getElementById("galeria-fotos-progreso");
  const hint = document.getElementById("fotos-progreso-hint");
  if (!currentUser || !grid) return;

  const fotos = await obtenerFotosProgresoDeDB(currentUser.id);
  if (hint) {
    hint.textContent = `Álbum del proceso: ${fotos.length} foto(s) guardada(s). Usa '📷 Cámara' o '📁 Subir / Foto'.`;
  }

  if (!fotos.length) {
    grid.innerHTML = `<div class="history-row" style="grid-column:1/-1;"><span>Aún no has subido ni tomado fotos de tu progreso.</span></div>`;
    return;
  }

  grid.innerHTML = fotos.map((f) => `
    <div class="progress-photo-item">
      <img src="${f.imageData}" alt="Progreso ${f.fecha}">
      <div class="progress-photo-meta">
        <span>${f.fecha}${f.peso ? ` • ${f.peso}kg` : ""}</span>
        <button type="button" class="btn-del" onclick="borrarFotoProgreso('${f.id}')">✕</button>
      </div>
    </div>
  `).join("");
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
    progRes.innerHTML = `
      <span>Peso inicial: ${pesoIni} kg (${signo}${diffPeso} kg)</span>
      <span>IMC inicial: ${currentUser.imcInicial ?? imc}</span>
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
      : `<div class="history-row"><span>Aún no has completado sesiones verificadas.</span></div>`;
  }
}

function seleccionarMembresia(plan, metodoPago = "Gratis") {
  if (!currentUser || !NIVEL_PLAN[plan]) return;
  currentUser.membresia = plan;
  evaluarInsigniasAutomaticas();
  saveCurrentUser();
  sincronizarTextoPlanesArriba();
  renderMembresias();
  renderInicio();
  renderEntrenos();
  renderPerfil();
  const extraPago = PRECIOS_PLAN[plan]?.monto > 0 ? ` (${metodoPago})` : "";
  showToast(`Membresía activa: ${formatearNombrePlanHeader(plan)}${extraPago}`);
}

function renderMembresias() {
  if (!currentUser) return;
  const planActual = getPlanActualUsuario();
  sincronizarTextoPlanesArriba();
  document.getElementById("plan-actual-pill").textContent = formatearNombrePlanHeader(planActual);

  const mapBtns = { "Básica": "btn-plan-basica", "Medio": "btn-plan-medio", "Premium": "btn-plan-premium" };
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
}

function enviarSoporteWhatsApp() {
  const nombre = (document.getElementById("sup-nombre")?.value || currentUser?.nombre || "Usuario").trim();
  const mensaje = (document.getElementById("sup-mensaje")?.value || "Hola, necesito ayuda en True Fitness.").trim();
  registrarMensajeEnviado("WhatsApp", "+52 784 127 4097", nombre, mensaje);
  window.open(`https://wa.me/${CONTACTO_SOPORTE.whatsappPrincipal}?text=${encodeURIComponent(`Hola True Fitness, soy ${nombre}. ${mensaje}`)}`, "_blank", "noopener");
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
        <label for="input-avatar-foto">Sube o toma una foto desde tu dispositivo</label>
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
        if (!nuevoPeso || nuevoPeso < 30 || nuevoPeso > 250) return;
        const imc = calcularIMC(nuevoPeso, currentUser.altura);
        currentUser.peso = nuevoPeso;
        currentUser.historialPeso.unshift({ fecha: getTodayKey(), hora: getHoraActualTexto(), peso: nuevoPeso, imc });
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
            <option value="Pérdida de Grasa" ${currentUser.objetivo.includes("Pérdida") ? "selected" : ""}>Pérdida de Grasa</option>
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
    titulo.textContent = "Nueva Rutina Personalizada";
    cuerpo.innerHTML = `
      <form id="form-crear-rutina" class="auth-form">
        <div class="modal-field">
          <label for="cr-titulo">Nombre de la rutina</label>
          <input type="text" id="cr-titulo" placeholder="Ej. Torso y Core" required>
        </div>
        <div class="modal-field">
          <label for="cr-proposito">Propósito</label>
          <input type="text" id="cr-proposito" placeholder="Ej. Fuerza controlada" required>
        </div>
        <div class="modal-field">
          <label for="cr-ej1">Ejercicio principal</label>
          <input type="text" id="cr-ej1" placeholder="Ej. Remo con mancuerna" required>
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
          video: "ful_1.mp4",
          guiaInicio: rutProp || "Rutina creada por ti.",
          ejercicios: [
            { id: `${nuevaId}_1`, nombre: ej1, repsBase: "10-12 reps", segundosTrabajo: 40, segundosDescanso: 20, seccion: "Bloque Principal", icon: "⭐", cue: "Ejecución controlada." },
            { id: `${nuevaId}_2`, nombre: "Respiración y movilidad final", repsBase: "30 seg", segundosTrabajo: 30, segundosDescanso: 15, seccion: "Cierre y Control", icon: "🌿", cue: "Vuelve a la calma." }
          ]
        });
        currentUser.rutinaActivaId = nuevaId;
        saveCurrentUser();
        cerrarModal();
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
   BIENVENIDA, CARRUSEL Y AUTENTICACIÓN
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
  bienvenidaTimer = setTimeout(cerrarBienvenida, 3400);
}

function cerrarBienvenida() {
  clearTimeout(bienvenidaTimer);
  document.getElementById("welcome-overlay")?.classList.add("hidden");
}

function iniciarCarruselGif() {
  clearInterval(gifSlideInterval);
  const slides = document.querySelectorAll(".gif-slide");
  const caption = document.getElementById("gif-caption");
  if (!slides.length) return;

  const textos = [
    "💪 Definición Muscular • ⏱️ 45 min",
    "🏋️ Fuerza y Potencia • ⏱️ 40 min",
    "🔥 Fullbody • ⏱️ 35 min"
  ];
  let idx = 0;
  gifSlideInterval = setInterval(() => {
    slides.forEach((s, i) => s.classList.toggle("active", i === idx));
    if (caption) caption.textContent = textos[idx % textos.length];
    idx = (idx + 1) % slides.length;
  }, 3200);
}

function renderAll() {
  if (!currentUser) return;
  sincronizarTextoPlanesArriba();
  renderInicio();
  renderEntrenos();
  renderNutricion();
  renderPerfil();
  renderMembresias();
  renderFAQ();
  renderHistorialMensajes();
  const supNombre = document.getElementById("sup-nombre");
  if (supNombre && !supNombre.value) supNombre.value = currentUser.nombre;
}

function abrirSesionUsuario(user, mostrarOverlay = true) {
  currentUser = user;
  ensureDailyFreshness(currentUser);
  localStorage.setItem(STORAGE_KEYS.SESSION, user.id);

  document.getElementById("auth-screen")?.classList.remove("active");
  document.getElementById("auth-screen")?.classList.add("hidden");
  document.getElementById("main-app")?.classList.remove("hidden");

  syncSoundButton();
  iniciarAnimacionFondoMorado();
  iniciarCarruselGif();
  renderAll();
  cambiarPantalla("inicio");
  if (mostrarOverlay) mostrarBienvenidaUsuario(user);
}

function cerrarSesion() {
  limpiarRecursosActivosAlSalir();
  localStorage.removeItem(STORAGE_KEYS.SESSION);
  currentUser = null;
  document.getElementById("main-app")?.classList.add("hidden");
  document.getElementById("auth-screen")?.classList.remove("hidden");
  document.getElementById("auth-screen")?.classList.add("active");
  showToast("Sesión cerrada");
}

function setupAuthForms() {
  document.querySelectorAll(".auth-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      document.querySelectorAll(".auth-tab").forEach((t) => t.classList.toggle("active", t === tab));
      document.getElementById("login-form")?.classList.toggle("hidden", target !== "login");
      document.getElementById("register-form")?.classList.toggle("hidden", target !== "register");
    });
  });

  document.getElementById("login-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = (document.getElementById("login-email")?.value || "").trim().toLowerCase();
    const pass = document.getElementById("login-password")?.value || "";

    const localUsers = readUsers();
    const idbUsers = await obtenerTodosUsuariosIndexedDB();
    let user = localUsers.find((u) => u.email === email) || idbUsers.find((u) => u.email === email);

    if (!user) {
      user = await buscarUsuarioEnSupabasePorEmail(email);
    }

    if (!user || !(await verificarPasswordUsuario(user, pass))) {
      showToast("Correo o contraseña incorrectos");
      return;
    }

    abrirSesionUsuario(user, true);
  });

  document.getElementById("register-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nombre = (document.getElementById("reg-nombre")?.value || "").trim();
    const email = (document.getElementById("reg-email")?.value || "").trim().toLowerCase();
    const passRaw = document.getElementById("reg-password")?.value || "";

    if (!esEmailValido(email) || nombre.length < 2 || passRaw.length < 6) {
      showToast("Completa correctamente todos los campos (contraseña mín. 6 caracteres)");
      return;
    }

    const users = readUsers();
    if (users.some((u) => u.email === email)) {
      showToast("Este correo ya está registrado. Inicia sesión.");
      return;
    }

    const passwordHash = await hashearPassword(passRaw);
    const nuevo = createDefaultUserData({
      nombre,
      email,
      password: passwordHash,
      sexo: document.getElementById("reg-sexo")?.value,
      edad: document.getElementById("reg-edad")?.value,
      peso: document.getElementById("reg-peso")?.value,
      altura: document.getElementById("reg-altura")?.value,
      objetivo: document.getElementById("reg-objetivo")?.value
    });

    users.push(nuevo);
    writeUsers(users);
    await guardarUsuarioIndexedDB(nuevo);
    sincronizarUsuarioConSupabase(nuevo);
    abrirSesionUsuario(nuevo, true);
  });
}

async function initApp() {
  desbloquearAudioEnPrimerToque();
  registrarServiceWorkerOffline();
  actualizarIndicadorRed();
  window.addEventListener("online", () => {
    actualizarIndicadorRed();
    procesarColaSincronizacionOffline();
  });
  window.addEventListener("offline", actualizarIndicadorRed);

  await abrirBaseDeDatos();
  initSupabaseSiConfigurado();
  setupAuthForms();
  actualizarVistaPreviaComida();

  const savedSessionId = localStorage.getItem(STORAGE_KEYS.SESSION);
  if (savedSessionId) {
    const users = readUsers();
    let user = users.find((u) => u.id === savedSessionId) || (await obtenerUsuarioPorIdIndexedDB(savedSessionId));
    if (esCuentaUsuarioValida(user)) {
      abrirSesionUsuario(user, false);
      return;
    }
  }
}

document.addEventListener("DOMContentLoaded", initApp);