const USERS_DB_KEY = 'true_fitness_users_v17';
const SESSION_KEY = 'true_fitness_active_email_v17';

const TIPOS_COMIDA = ['Desayuno', 'Comida', 'Cena', 'Snack'];

const PERFILES_PORCION = [
  { claves: ['pollo', 'pechuga', 'pavo'], kcal: 165, prot: 31, carb: 0, gras: 3.6 },
  { claves: ['carne', 'res', 'bistec', 'sirloin'], kcal: 210, prot: 26, carb: 0, gras: 11 },
  { claves: ['pescado', 'atun', 'atún', 'salmon', 'salmón'], kcal: 155, prot: 28, carb: 0, gras: 4.5 },
  { claves: ['huevo', 'huevos', 'clara'], kcal: 78, prot: 6.5, carb: 0.6, gras: 5.3 },
  { claves: ['frijol', 'frijoles', 'lenteja', 'garbanzo'], kcal: 135, prot: 9, carb: 21, gras: 1.5 },
  { claves: ['avena'], kcal: 150, prot: 5, carb: 27, gras: 2.5 },
  { claves: ['arroz'], kcal: 130, prot: 2.7, carb: 28, gras: 0.3 },
  { claves: ['tortilla', 'pan', 'pasta', 'papa'], kcal: 95, prot: 2.5, carb: 19, gras: 1.2 },
  { claves: ['verdura', 'verduras', 'ensalada', 'brocoli', 'brócoli'], kcal: 40, prot: 2.5, carb: 7, gras: 0.4 },
  { claves: ['aguacate', 'nuez', 'almendra'], kcal: 120, prot: 2.5, carb: 3, gras: 11 }
];

const GUIA_POR_RUTINA = {
  definicion: {
    video: 'video_1.mp4',
    poster: 'definicionmuscular.jpeg',
    badgeVideo: '🎬 Curl en Banco Inclinado',
    tituloGuia: 'Cómo empezar: Definición Muscular',
    ritmo: 'Ritmo 2-1-2',
    resumen: 'Ideal para trabajar brazos, hombro y torso con control muscular. Empieza con un peso cómodo donde completes todas las repeticiones sin perder la postura.',
    consejos: [
      '✅ Mantén la espalda firme y los hombros estables en cada repetición.',
      '✅ Controla tanto la subida como la bajada para maximizar el estímulo.'
    ],
    movimientoBase: 'curl_biceps'
  },
  fullbody: {
    video: 'video_2.mp4',
    poster: 'fullbody.jpeg',
    badgeVideo: '🎬 Flexiones y Cuerpo Completo',
    tituloGuia: 'Cómo empezar: Full Body QuemaGrasa',
    ritmo: 'Ritmo continuo',
    resumen: 'Combina empuje, movilidad y ritmo cardiovascular para activar todo el cuerpo. Si estás iniciando, haz series cortas y respira de forma constante.',
    consejos: [
      '✅ Activa el abdomen para que cadera y tronco bajen en línea recta.',
      '✅ Prioriza el ritmo constante antes que la velocidad brusca.'
    ],
    movimientoBase: 'flexion_pecho'
  },
  fuerza: {
    video: 'video_3.mp4',
    poster: 'fuerzapotencia.jpeg',
    badgeVideo: '🎬 Bisagra y Potencia con Kettlebell',
    tituloGuia: 'Cómo empezar: Fuerza y Potencia',
    ritmo: 'Potencia + control',
    resumen: 'Enfocado en fuerza de cadera, pierna y estabilidad general. Comienza dominando el movimiento suave y suma intensidad de forma gradual.',
    consejos: [
      '✅ Lleva la cadera atrás con columna neutra antes de impulsar.',
      '✅ Apoya bien toda la planta del pie y mantén el core firme.'
    ],
    movimientoBase: 'potencia_cadera'
  }
};

const DETALLE_MOVIMIENTOS = {
  curl_biceps: {
    clase: 'anim-curl_biceps',
    nombreCorto: 'Curl / Brazo',
    ejercicio: 'Curl de bíceps con control',
    pista: 'Flexiona los codos suavemente y desciende sin balancear el torso.',
    focoAsociado: 'Tren superior',
    segundos: 35
  },
  flexion_pecho: {
    clase: 'anim-flexion_pecho',
    nombreCorto: 'Flexión / Empuje',
    ejercicio: 'Flexión de pecho y empuje estable',
    pista: 'Mantén el abdomen firme y empuja con fluidez desde el pecho y hombros.',
    focoAsociado: 'Cardio',
    segundos: 35
  },
  potencia_cadera: {
    clase: 'anim-potencia_cadera',
    nombreCorto: 'Bisagra / Potencia',
    ejercicio: 'Bisagra de cadera y extensión potente',
    pista: 'Articula cadera y rodillas con suavidad manteniendo la espalda alineada.',
    focoAsociado: 'Pierna y glúteo',
    segundos: 35
  },
  sentadilla: {
    clase: 'anim-sentadilla',
    nombreCorto: 'Sentadilla',
    ejercicio: 'Sentadilla controlada de pierna y glúteo',
    pista: 'Baja con estabilidad alineando rodillas y pies sin despegar talones.',
    focoAsociado: 'Pierna y glúteo',
    segundos: 35
  },
  abdomen: {
    clase: 'anim-abdomen',
    nombreCorto: 'Abdomen',
    ejercicio: 'Trabajo de abdomen y estabilidad central',
    pista: 'Controla el movimiento desde el centro abdominal sin forzar el cuello.',
    focoAsociado: 'Para abdomen',
    segundos: 30
  },
  descanso: {
    clase: 'anim-descanso',
    nombreCorto: 'Descanso',
    ejercicio: 'Pausa activa y respiración',
    pista: 'Relaja hombros, respira profundo y prepárate para la siguiente serie.',
    focoAsociado: 'Recomendado',
    segundos: 25
  }
};

const BANCO_POR_FOCO = {
  'Para abdomen': [
    { nombre: 'Elevación controlada de abdomen', etiqueta: 'Para abdomen', pista: 'Zona lumbar estable y respiración fluida.', tipoMov: 'abdomen' },
    { nombre: 'Crunch y estabilidad central', etiqueta: 'Para abdomen', pista: 'Movimiento limpio sin tirones.', tipoMov: 'abdomen' }
  ],
  'Tren superior': [
    { nombre: 'Curl alterno con mancuerna', etiqueta: 'Tren superior', pista: 'Codos estables y recorrido completo.', tipoMov: 'curl_biceps' },
    { nombre: 'Empuje controlado de torso', etiqueta: 'Tren superior', pista: 'Escápulas firmes y exhalación al empujar.', tipoMov: 'flexion_pecho' }
  ],
  'Pierna y glúteo': [
    { nombre: 'Sentadilla fluida con control', etiqueta: 'Pierna y glúteo', pista: 'Cadera atrás y pecho erguido.', tipoMov: 'sentadilla' },
    { nombre: 'Bisagra de cadera y glúteo', etiqueta: 'Pierna y glúteo', pista: 'Impulso firme desde cadera y talones.', tipoMov: 'potencia_cadera' }
  ],
  'Cardio': [
    { nombre: 'Flexiones y ritmo funcional', etiqueta: 'Cardio', pista: 'Ritmo constante y respiración fluida.', tipoMov: 'flexion_pecho' },
    { nombre: 'Sentadilla rítmica de resistencia', etiqueta: 'Cardio', pista: 'Transición suave entre repeticiones.', tipoMov: 'sentadilla' }
  ]
};

const RUTINAS_BASE = [
  {
    id: 'definicion',
    titulo: 'Definición Muscular',
    categoria: 'Fuerza',
    tiempo: '45 Min.',
    kcalEstimadas: 260,
    imagen: 'definicionmuscular.jpeg',
    ejercicios: [
      { nombre: 'Curl de bíceps en banco inclinado', series: '3x12', hecho: false, tipoMov: 'curl_biceps' },
      { nombre: 'Flexión controlada de torso', series: '3x10', hecho: false, tipoMov: 'flexion_pecho' },
      { nombre: 'Sentadilla con control de postura', series: '3x12', hecho: false, tipoMov: 'sentadilla' },
      { nombre: 'Trabajo abdominal y core', series: '3x15', hecho: false, tipoMov: 'abdomen' }
    ]
  },
  {
    id: 'fullbody',
    titulo: 'Full Body QuemaGrasa',
    categoria: 'Cardio',
    tiempo: '35 Min.',
    kcalEstimadas: 310,
    imagen: 'fullbody.jpeg',
    ejercicios: [
      { nombre: 'Flexiones de cuerpo completo', series: '3x12', hecho: false, tipoMov: 'flexion_pecho' },
      { nombre: 'Sentadilla dinámica de resistencia', series: '3x14', hecho: false, tipoMov: 'sentadilla' },
      { nombre: 'Curl de brazo y estabilidad', series: '3x12', hecho: false, tipoMov: 'curl_biceps' }
    ]
  },
  {
    id: 'fuerza',
    titulo: 'Fuerza y Potencia',
    categoria: 'Funcional',
    tiempo: '50 Min.',
    kcalEstimadas: 290,
    imagen: 'fuerzapotencia.jpeg',
    ejercicios: [
      { nombre: 'Bisagra y potencia de cadera', series: '3x10', hecho: false, tipoMov: 'potencia_cadera' },
      { nombre: 'Sentadilla profunda controlada', series: '3x10', hecho: false, tipoMov: 'sentadilla' },
      { nombre: 'Flexión firme y control de core', series: '3x10', hecho: false, tipoMov: 'flexion_pecho' }
    ]
  }
];

const CATALOGO_INSIGNIAS = [
  { id: 'primer_paso', emoji: '🌱', titulo: 'Primer Paso', desc: '1.er entreno', check: (u) => u.sesionesCompletadas >= 1 },
  { id: 'constancia_3', emoji: '🔥', titulo: 'En Racha', desc: '3 entrenos', check: (u) => u.sesionesCompletadas >= 3 },
  { id: 'semana_pro', emoji: '🏆', titulo: 'Semana Pro', desc: '5 días', check: (u) => u.diasCompletados >= 5 },
  { id: 'agua_full', emoji: '💧', titulo: '8 Vasos', desc: 'Hidratación', check: (u) => u.vasosAgua >= 8 },
  { id: 'registro_kcal', emoji: '🍽️', titulo: 'Bitácora', desc: '3 comidas', check: (u) => (u.comidas || []).length >= 3 },
  { id: 'evolucion', emoji: '💎', titulo: 'Evolución', desc: '2 pesos', check: (u) => (u.historialPesoImc || []).length >= 2 }
];

let currentUser = null;
let sonidoHabilitado = true;
let audioCtx = null;
let categoriaFiltro = 'Todos';
let focoEntrenoActual = 'Recomendado';
let molestiaArticularActual = 'ninguna';
let movimientoForzadoActual = null;
let velocidadAnimActual = 1;
let planSeriesGenerado = [];
let bloqueGuiadoIdx = 0;
let segundosRestantesBloque = 35;
let intervalCoach = null;
let welcomeTimeoutId = null;
let ultimaRutinaVideoId = null;

function clonar(obj) { return JSON.parse(JSON.stringify(obj)); }

function escaparTexto(str) {
  return String(str || '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}

function obtenerFechaHoy() { return new Date().toLocaleDateString('es-MX', { day: '2-digit', month: 'short' }); }

function calcularIMC(peso, altura) {
  if (!peso || !altura || altura <= 0) return '0.0';
  return (peso / (altura * altura)).toFixed(1);
}

function calcularReferenciaCalorica(peso, edad, sexo = 'femenino', kcalEntreno = 0) {
  const ajusteSexo = sexo === 'masculino' ? 140 : -90;
  const base = Math.max(1450, Math.min(3500, Math.round(peso * 28 + ajusteSexo - (edad > 40 ? 100 : 0))));
  return base + Math.min(400, Math.round((kcalEntreno || 0) * 0.5));
}

function calcularMetaProteinaDiaria(user) {
  const factor = (user.objetivo === 'Definición Muscular' || user.objetivo === 'Fuerza y Potencia') ? 1.55 : 1.3;
  return Math.max(55, Math.round((user.peso || 65) * factor + (user.sexo === 'masculino' ? 10 : 0)));
}

function cambiarVelocidadAnimacion(vel) {
  velocidadAnimActual = vel || 1;
  document.documentElement.style.setProperty('--anim-speed', String(velocidadAnimActual));
  document.querySelectorAll('.speed-chip').forEach((b) => b.classList.toggle('active', parseFloat(b.dataset.speed) === velocidadAnimActual));
  reproducirSonido('bloque');
  mostrarToast(`Velocidad de animación: ${velocidadAnimActual}x`);
}

function generarSvgSilueta(sexo = 'femenino') {
  const esFem = sexo !== 'masculino';
  return `
    <svg viewBox="0 0 100 100" class="avatar-silhouette-svg" aria-hidden="true">
      <defs>
        <linearGradient id="silGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#4b93bf"/>
          <stop offset="100%" stop-color="#7749a6"/>
        </linearGradient>
      </defs>
      ${esFem ? '<path d="M30 40 C30 20 70 20 70 40 C74 52 72 64 65 67 L35 67 C28 64 26 52 30 40 Z" fill="#5e358c"/>' : ''}
      <circle cx="50" cy="36" r="14" fill="url(#silGrad)"/>
      <rect x="44" y="48" width="12" height="9" rx="4" fill="#9580d4"/>
      ${esFem
        ? '<path d="M27 89 C29 68 39 59 50 59 C61 59 71 68 73 89 Z" fill="url(#silGrad)"/>'
        : '<path d="M21 89 C24 64 36 56 50 56 C64 56 76 64 79 89 Z" fill="url(#silGrad)"/>'
      }
    </svg>
  `;
}

function seleccionarSiluetaAvatar(sexoSilueta) {
  if (!currentUser) return;
  currentUser.avatarType = 'silhouette';
  currentUser.avatarSex = sexoSilueta === 'masculino' ? 'masculino' : 'femenino';
  currentUser.avatarSrc = '';
  reproducirSonido('bloque');
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  mostrarToast(`Silueta ${sexoSilueta === 'masculino' ? 'masculina' : 'femenina'} aplicada`);
}

function subirFotoGaleriaDesdeInput(event) {
  const file = event.target && event.target.files && event.target.files[0];
  if (!file || !currentUser) return;
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      currentUser.avatarType = 'photo';
      currentUser.avatarSrc = reader.result;
      reproducirSonido('bloque');
      guardarUsuarioEnDB(currentUser);
      renderTodo();
      mostrarToast('Foto de galería cargada en tu perfil');
    }
  };
  reader.readAsDataURL(file);
}

function reproducirSonido(tipo) {
  if (!sonidoHabilitado) return;
  try {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const ahora = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (tipo === 'inicio') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(523.25, ahora);
      osc.frequency.exponentialRampToValueAtTime(783.99, ahora + 0.16);
      gain.gain.setValueAtTime(0.08, ahora);
      gain.gain.exponentialRampToValueAtTime(0.001, ahora + 0.2);
      osc.start(ahora);
      osc.stop(ahora + 0.21);
    } else if (tipo === 'bloque') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(659.25, ahora);
      gain.gain.setValueAtTime(0.07, ahora);
      gain.gain.exponentialRampToValueAtTime(0.001, ahora + 0.12);
      osc.start(ahora);
      osc.stop(ahora + 0.13);
    } else if (tipo === 'logro') {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const o = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(freq, ahora + i * 0.09);
        g.gain.setValueAtTime(0.09, ahora + i * 0.09);
        g.gain.exponentialRampToValueAtTime(0.001, ahora + i * 0.09 + 0.2);
        o.connect(g);
        g.connect(audioCtx.destination);
        o.start(ahora + i * 0.09);
        o.stop(ahora + i * 0.09 + 0.22);
      });
    }
  } catch (e) {}
}

function toggleSonidoApp() {
  sonidoHabilitado = !sonidoHabilitado;
  const btn = document.getElementById('btn-sonido-toggle');
  if (btn) btn.textContent = sonidoHabilitado ? '🔊' : '🔇';
  if (sonidoHabilitado) reproducirSonido('bloque');
  mostrarToast(sonidoHabilitado ? 'Sonido activado' : 'Sonido silenciado');
}

function renderVideoYGuiaRutina(rutinaActiva) {
  const id = (rutinaActiva && GUIA_POR_RUTINA[rutinaActiva.id]) ? rutinaActiva.id : 'definicion';
  const info = GUIA_POR_RUTINA[id];

  const setText = (elId, val) => {
    const el = document.getElementById(elId);
    if (el) el.textContent = val;
  };
  setText('routine-video-badge', info.badgeVideo);
  setText('starter-guide-title', info.tituloGuia);
  setText('starter-guide-tempo', info.ritmo);
  setText('starter-guide-desc', info.resumen);

  const tipsEl = document.getElementById('starter-tips-list');
  if (tipsEl) {
    tipsEl.innerHTML = info.consejos.map((c) => `<li>${escaparTexto(c)}</li>`).join('');
  }

  const videoEl = document.getElementById('routine-showcase-video');
  const sourceEl = document.getElementById('routine-video-source');
  const boxEl = document.querySelector('.video-frame-box');

  if (videoEl && sourceEl) {
    videoEl.muted = true;
    videoEl.playsInline = true;
    videoEl.autoplay = true;
    videoEl.loop = true;
    if (info.poster) {
      videoEl.setAttribute('poster', info.poster);
    }

    if (ultimaRutinaVideoId !== id) {
      ultimaRutinaVideoId = id;
      sourceEl.src = info.video;
      videoEl.load();
    }

    const intentarPlay = () => {
      videoEl.play().catch(() => {
        if (boxEl && info.poster) {
          boxEl.style.backgroundImage = `url('${info.poster}')`;
          boxEl.style.backgroundSize = 'cover';
          boxEl.style.backgroundPosition = 'center';
        }
      });
    };

    videoEl.onloadeddata = () => {
      if (boxEl) boxEl.style.backgroundImage = 'none';
      intentarPlay();
    };
    videoEl.onerror = () => {
      if (boxEl && info.poster) {
        boxEl.style.backgroundImage = `url('${info.poster}')`;
        boxEl.style.backgroundSize = 'cover';
        boxEl.style.backgroundPosition = 'center';
      }
    };

    intentarPlay();
  }
}

function detectarMovimientoPorEjercicio(ejercicioObj, rutinaActiva) {
  if (ejercicioObj && ejercicioObj.tipoMov && DETALLE_MOVIMIENTOS[ejercicioObj.tipoMov]) {
    return DETALLE_MOVIMIENTOS[ejercicioObj.tipoMov];
  }
  const t = String((ejercicioObj && ejercicioObj.nombre) || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (t.includes('descanso') || t.includes('pausa')) return DETALLE_MOVIMIENTOS.descanso;
  if (t.includes('abdomen') || t.includes('core')) return DETALLE_MOVIMIENTOS.abdomen;
  if (t.includes('bisagra') || t.includes('potencia') || t.includes('kettlebell')) return DETALLE_MOVIMIENTOS.potencia_cadera;
  if (t.includes('flexion') || t.includes('empuje') || t.includes('pecho')) return DETALLE_MOVIMIENTOS.flexion_pecho;
  if (t.includes('sentadilla') || t.includes('pierna')) return DETALLE_MOVIMIENTOS.sentadilla;
  if (t.includes('curl') || t.includes('brazo') || t.includes('biceps')) return DETALLE_MOVIMIENTOS.curl_biceps;

  const baseId = (rutinaActiva && GUIA_POR_RUTINA[rutinaActiva.id]) ? GUIA_POR_RUTINA[rutinaActiva.id].movimientoBase : 'curl_biceps';
  return DETALLE_MOVIMIENTOS[baseId] || DETALLE_MOVIMIENTOS.curl_biceps;
}

function aplicarClaseMuneco(claseAnim) {
  const figRoot = document.getElementById('fig-root');
  if (!figRoot) return;
  const sexoClase = (currentUser && currentUser.sexo === 'masculino') ? 'sexo-masculino' : 'sexo-femenino';
  figRoot.setAttribute('class', `${claseAnim} ${sexoClase}`);
  void figRoot.offsetWidth;
}

function probarMovimientoEspecifico(claveMovimiento) {
  const det = DETALLE_MOVIMIENTOS[claveMovimiento];
  if (!det) return;
  movimientoForzadoActual = claveMovimiento;
  reproducirSonido('bloque');

  document.querySelectorAll('.motion-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.motion === claveMovimiento);
  });

  const idxBloque = planSeriesGenerado.findIndex((b) => b.det && b.det.clase === det.clase);
  if (idxBloque >= 0) {
    bloqueGuiadoIdx = idxBloque;
    segundosRestantesBloque = planSeriesGenerado[idxBloque].segundos || det.segundos || 35;
  } else {
    segundosRestantesBloque = det.segundos || 35;
  }

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setText('coach-anim-caption', det.nombreCorto);
  setText('coach-ejercicio-actual', det.ejercicio);
  setText('coach-pista-tecnica', det.pista);

  const mins = String(Math.floor(segundosRestantesBloque / 60)).padStart(2, '0');
  const secs = String(segundosRestantesBloque % 60).padStart(2, '0');
  setText('timer-display', `${mins}:${secs}`);

  aplicarClaseMuneco(det.clase);
  mostrarToast(`Movimiento: ${det.nombreCorto}`);
}

function obtenerNumeroSeriesUsuario() {
  if (!currentUser) return 3;
  const imc = parseFloat(calcularIMC(currentUser.peso, currentUser.altura));
  if (imc < 18.5 || currentUser.vibraHoy === '🌙 Descanso' || currentUser.ultimaSensacion === 'Cansado') return 3;
  return 4;
}

function cambiarFocoEntreno(nuevoFoco) {
  focoEntrenoActual = nuevoFoco;
  movimientoForzadoActual = null;
  document.querySelectorAll('.motion-pill').forEach((b) => b.classList.remove('active'));
  document.querySelectorAll('.focus-pill').forEach((btn) => btn.classList.toggle('active', btn.dataset.foco === nuevoFoco));
  construirPlanRepartidoPorSeries();
  renderTodo();
}

function construirPlanRepartidoPorSeries() {
  const numSeries = obtenerNumeroSeriesUsuario();
  const selMol = document.getElementById('select-molestia-articular');
  if (selMol) molestiaArticularActual = selMol.value;

  const rutinaActiva = obtenerRutinaActiva();
  const listaBase = focoEntrenoActual === 'Recomendado' && rutinaActiva && Array.isArray(rutinaActiva.ejercicios) && rutinaActiva.ejercicios.length
    ? rutinaActiva.ejercicios.map((ej) => {
      const det = detectarMovimientoPorEjercicio(ej, rutinaActiva);
      return {
        nombre: ej.nombre,
        etiqueta: rutinaActiva.titulo || 'Recomendado',
        pista: det.pista,
        det
      };
    })
    : (BANCO_POR_FOCO[focoEntrenoActual] || BANCO_POR_FOCO['Tren superior']).map((ej) => ({
      nombre: ej.nombre,
      etiqueta: ej.etiqueta,
      pista: ej.pista,
      det: DETALLE_MOVIMIENTOS[ej.tipoMov] || DETALLE_MOVIMIENTOS.curl_biceps
    }));

  const bloques = [];
  listaBase.forEach((ej, idxEj) => {
    for (let s = 1; s <= numSeries; s += 1) {
      bloques.push({
        id: `${idxEj}-${s}`,
        ejercicio: ej.nombre,
        etiqueta: ej.etiqueta,
        serieActual: s,
        totalSeries: numSeries,
        det: ej.det,
        pista: ej.pista,
        segundos: ej.det.segundos || 35
      });
    }
  });
  planSeriesGenerado = bloques;
  bloqueGuiadoIdx = 0;
  segundosRestantesBloque = planSeriesGenerado[0] ? planSeriesGenerado[0].segundos : 35;
}

function renderEntrenadorGuiadoYSeries() {
  if (!planSeriesGenerado.length) construirPlanRepartidoPorSeries();
  const numSeries = obtenerNumeroSeriesUsuario();
  const actual = planSeriesGenerado[bloqueGuiadoIdx] || planSeriesGenerado[0];
  if (!actual) return;

  const detActivo = movimientoForzadoActual ? DETALLE_MOVIMIENTOS[movimientoForzadoActual] : actual.det;

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setText('coach-etiqueta-foco', actual.etiqueta);
  setText('coach-serie-indicador', `Serie ${actual.serieActual}/${actual.totalSeries}`);
  setText('coach-fase-label', intervalCoach ? '🔥 En ejecución' : '✨ Listo para iniciar');

  if (movimientoForzadoActual) {
    setText('coach-ejercicio-actual', detActivo.ejercicio);
    setText('coach-pista-tecnica', detActivo.pista);
  } else {
    setText('coach-ejercicio-actual', actual.ejercicio);
    setText('coach-pista-tecnica', actual.pista);
  }

  setText('coach-anim-caption', detActivo.nombreCorto);
  setText('contador-ejercicios-pill', `${numSeries} series/ej`);

  const mins = String(Math.floor(segundosRestantesBloque / 60)).padStart(2, '0');
  const secs = String(segundosRestantesBloque % 60).padStart(2, '0');
  setText('timer-display', `${mins}:${secs}`);

  const pct = Math.round(((bloqueGuiadoIdx + 1) / planSeriesGenerado.length) * 100);
  const bar = document.getElementById('coach-session-progress');
  if (bar) bar.style.width = `${pct}%`;

  aplicarClaseMuneco(detActivo.clase);

  const btnPlay = document.getElementById('btn-coach-play');
  const btnLabel = document.getElementById('btn-coach-play-label');
  if (btnPlay) btnPlay.classList.toggle('is-running', Boolean(intervalCoach));
  if (btnLabel) btnLabel.textContent = intervalCoach ? '⏸ Pausar' : '▶ Entrenar';

  const listaEj = document.getElementById('lista-ejercicios');
  if (listaEj) {
    const unicos = [];
    const vistos = new Set();
    planSeriesGenerado.forEach((b) => {
      if (!vistos.has(b.ejercicio)) {
        vistos.add(b.ejercicio);
        unicos.push(b);
      }
    });
    listaEj.innerHTML = unicos.map((item, i) => `
      <li class="${actual.ejercicio === item.ejercicio ? 'ex-done' : ''}">
        <button class="ex-check-btn" type="button" onclick="entrenarEjercicioDirecto(${i})">
          <b>${escaparTexto(item.ejercicio)}</b>
          <span class="series-subbadge">${escaparTexto(item.det.nombreCorto)} • ${item.totalSeries} series</span>
        </button>
        <button class="btn-chip" type="button" onclick="entrenarEjercicioDirecto(${i})">Entrenar</button>
      </li>
    `).join('');
  }
}

function entrenarEjercicioDirecto(indiceEjercicio) {
  movimientoForzadoActual = null;
  document.querySelectorAll('.motion-pill').forEach((b) => b.classList.remove('active'));
  const idx = planSeriesGenerado.findIndex((b) => b.id.startsWith(`${indiceEjercicio}-1`));
  if (idx < 0) return;
  reproducirSonido('inicio');
  bloqueGuiadoIdx = idx;
  segundosRestantesBloque = planSeriesGenerado[bloqueGuiadoIdx].segundos;
  renderEntrenadorGuiadoYSeries();
  if (!intervalCoach) toggleEntrenoGuiado();
}

function toggleEntrenoGuiado() {
  if (intervalCoach) {
    clearInterval(intervalCoach);
    intervalCoach = null;
    renderEntrenadorGuiadoYSeries();
    return;
  }
  reproducirSonido('inicio');
  intervalCoach = setInterval(() => {
    if (segundosRestantesBloque > 1) {
      segundosRestantesBloque -= 1;
      renderEntrenadorGuiadoYSeries();
    } else {
      avanzarBloqueGuiado(true);
    }
  }, 1000);
  renderEntrenadorGuiadoYSeries();
}

function avanzarBloqueGuiado(auto = false) {
  if (bloqueGuiadoIdx < planSeriesGenerado.length - 1) {
    reproducirSonido('bloque');
    bloqueGuiadoIdx += 1;
    segundosRestantesBloque = planSeriesGenerado[bloqueGuiadoIdx].segundos;
    renderEntrenadorGuiadoYSeries();
  } else {
    clearInterval(intervalCoach);
    intervalCoach = null;
    renderEntrenadorGuiadoYSeries();
    reproducirSonido('logro');
    if (!auto) mostrarToast('Bloques terminados');
  }
}

function resetEntrenoGuiado() {
  clearInterval(intervalCoach);
  intervalCoach = null;
  movimientoForzadoActual = null;
  document.querySelectorAll('.motion-pill').forEach((b) => b.classList.remove('active'));
  construirPlanRepartidoPorSeries();
  renderEntrenadorGuiadoYSeries();
}

function completarSesionReal() {
  if (!currentUser) return;
  const rutina = obtenerRutinaActiva();
  if (!rutina) return;
  clearInterval(intervalCoach);
  intervalCoach = null;

  const kcalGanadas = rutina.kcalEstimadas || 250;
  currentUser.sesionesCompletadas += 1;
  currentUser.diasCompletados = Math.min(5, currentUser.diasCompletados + 1);
  currentUser.racha += 1;
  currentUser.caloriasHoy += kcalGanadas;
  currentUser.xp += 50;
  currentUser.historialSesiones.unshift({
    rutina: rutina.titulo,
    fecha: obtenerFechaHoy(),
    kcal: kcalGanadas
  });

  evaluarInsignias();
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  reproducirSonido('logro');

  const ov = document.getElementById('achievement-celebration');
  if (ov) {
    document.getElementById('celebration-title').textContent = `¡${rutina.titulo} Completada!`;
    document.getElementById('celebration-sub').textContent = `+${kcalGanadas} kcal • +50 XP`;
    ov.classList.remove('hidden');
  }
}

function seleccionarSensacion(sensacion) {
  if (!currentUser) return;
  currentUser.ultimaSensacion = sensacion;
  document.querySelectorAll('.feeling-chip').forEach((b) => b.classList.toggle('active', b.dataset.feeling === sensacion));
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  mostrarToast(`Sensación: ${sensacion}`);
}

function cerrarCelebracion() {
  const ov = document.getElementById('achievement-celebration');
  if (ov) ov.classList.add('hidden');
}

function completarRetoDiario() {
  if (!currentUser || currentUser.retoHoyCumplido) return;
  currentUser.retoHoyCumplido = true;
  currentUser.xp += 15;
  reproducirSonido('bloque');
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  mostrarToast('¡Micro-reto cumplido! +15 XP');
}

function estimarPorcionAlimento(textoAlimento, porciones) {
  const cant = Math.max(0.5, parseFloat(porciones) || 1);
  const limpios = String(textoAlimento || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const matches = PERFILES_PORCION.filter((p) => p.claves.some((c) => limpios.includes(c)));
  let base = { kcal: 150, prot: 8, carb: 16, gras: 5 };
  if (matches.length === 1) {
    base = matches[0];
  } else if (matches.length > 1) {
    const n = matches.length;
    base = {
      kcal: matches.reduce((a, b) => a + b.kcal, 0) / n,
      prot: matches.reduce((a, b) => a + b.prot, 0) / n,
      carb: matches.reduce((a, b) => a + b.carb, 0) / n,
      gras: matches.reduce((a, b) => a + b.gras, 0) / n
    };
  }
  return {
    porciones: cant,
    kcal: Math.round(base.kcal * cant),
    prot: Math.round(base.prot * cant * 10) / 10,
    carb: Math.round(base.carb * cant * 10) / 10,
    gras: Math.round(base.gras * cant * 10) / 10
  };
}

function actualizarVistaPreviaPorcion() {
  const inpA = document.getElementById('input-alimento-texto');
  const inpP = document.getElementById('input-porciones');
  const out = document.getElementById('portion-preview-values');
  if (!inpA || !inpP || !out) return;
  const est = estimarPorcionAlimento(inpA.value, inpP.value);
  out.textContent = `${est.kcal} kcal • ${est.prot} g Prot • ${est.carb} g Carb • ${est.gras} g Gras`;
}

function evaluarNutricionYAdaptarRutina(user) {
  const refKcal = calcularReferenciaCalorica(user.peso, user.edad, user.sexo, user.caloriasHoy);
  const metaProt = calcularMetaProteinaDiaria(user);
  const consumidas = user.caloriasComidas || 0;
  const prot = (user.macros && user.macros.prot) || 0;
  const carb = (user.macros && user.macros.carb) || 0;

  let sugerencia = '💡 Qué te falta hoy: Registra tu primera comida para analizar energía y proteína.';
  if (consumidas > 0) {
    const faltanKcal = Math.max(0, refKcal - consumidas);
    const faltanProt = Math.max(0, Math.round(metaProt - prot));
    if (faltanProt >= 15) {
      sugerencia = `🥩 Te faltan ~${faltanProt} g de proteína y ~${faltanKcal} kcal: suma una porción de pollo, pescado, huevo o frijoles.`;
    } else if (faltanKcal >= 250 && carb < 80) {
      sugerencia = `🌾 Te faltan ~${faltanKcal} kcal de referencia: puedes añadir una porción de verduras con arroz, avena o tortilla.`;
    } else if (faltanKcal >= 200) {
      sugerencia = `🍽️ Aún te faltan ~${faltanKcal} kcal para tu referencia diaria: combina una porción ligera y agua.`;
    } else if (consumidas > refKcal * 1.25) {
      sugerencia = `⚖️ Superaste tu referencia (${consumidas}/${refKcal} kcal): modera siguientes porciones y prioriza agua.`;
    } else {
      sugerencia = `✨ Vas equilibrado en energía y proteína para hoy (${consumidas}/${refKcal} kcal).`;
    }
  }

  return {
    refKcal,
    metaProt,
    estado: consumidas === 0 ? 'Sin registro hoy' : 'Registrado hoy',
    opinionTitulo: consumidas === 0 ? 'Sin comidas registradas hoy' : `Llevas ${consumidas} kcal hoy`,
    opinionTexto: `Referencia: ~${refKcal} kcal • Proteína: ${prot} g / ~${metaProt} g`,
    sugerencia
  };
}

function registrarComidaConPorciones(tipo, alimento, porciones) {
  if (!currentUser) return;
  const est = estimarPorcionAlimento(alimento, porciones);
  const porcLabel = est.porciones === 1 ? '1 porción' : `${est.porciones} porciones`;
  currentUser.caloriasComidas += est.kcal;
  currentUser.macros.prot = Math.round(((currentUser.macros.prot || 0) + est.prot) * 10) / 10;
  currentUser.macros.carb = Math.round(((currentUser.macros.carb || 0) + est.carb) * 10) / 10;
  currentUser.macros.gras = Math.round(((currentUser.macros.gras || 0) + est.gras) * 10) / 10;
  currentUser.comidas.unshift({
    tipo,
    nombre: `${alimento} (${porcLabel})`,
    kcal: est.kcal,
    prot: est.prot,
    carb: est.carb,
    gras: est.gras
  });
  reproducirSonido('bloque');
  evaluarInsignias();
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  mostrarToast(`+${est.kcal} kcal (${porcLabel})`);
}

function guardarComidaComoFavorita() {
  if (!currentUser) return;
  const alim = document.getElementById('input-alimento-texto').value.trim();
  const porc = Math.max(0.5, parseFloat(document.getElementById('input-porciones').value) || 1);
  const tipo = document.getElementById('select-tipo-comida').value;
  if (!alim) {
    mostrarToast('Escribe un alimento primero');
    return;
  }
  const est = estimarPorcionAlimento(alim, porc);
  currentUser.comidasGuardadas = currentUser.comidasGuardadas || [];
  currentUser.comidasGuardadas.unshift({
    id: `fav_${Date.now()}`,
    nombre: alim,
    porciones: porc,
    tipo,
    kcal: est.kcal
  });
  currentUser.comidasGuardadas = currentUser.comidasGuardadas.slice(0, 8);
  reproducirSonido('bloque');
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  mostrarToast('Comida guardada en favoritos');
}

function usarComidaGuardada(idx) {
  if (!currentUser || !currentUser.comidasGuardadas || !currentUser.comidasGuardadas[idx]) return;
  const fav = currentUser.comidasGuardadas[idx];
  registrarComidaConPorciones(fav.tipo || 'Comida', fav.nombre, fav.porciones || 1);
}

function registrarRapidoProteina(etiqueta, prot, kcal) {
  if (!currentUser) return;
  currentUser.caloriasComidas += kcal;
  currentUser.macros.prot = Math.round(((currentUser.macros.prot || 0) + prot) * 10) / 10;
  currentUser.comidas.unshift({ tipo: 'Comida', nombre: etiqueta, kcal, prot, carb: 0, gras: 4 });
  reproducirSonido('bloque');
  guardarUsuarioEnDB(currentUser);
  renderTodo();
}

function eliminarComidaRegistro(idx) {
  if (!currentUser || !currentUser.comidas[idx]) return;
  const item = currentUser.comidas.splice(idx, 1)[0];
  currentUser.caloriasComidas = Math.max(0, (currentUser.caloriasComidas || 0) - (item.kcal || 0));
  currentUser.macros.prot = Math.max(0, Math.round(((currentUser.macros.prot || 0) - (item.prot || 0)) * 10) / 10);
  currentUser.macros.carb = Math.max(0, Math.round(((currentUser.macros.carb || 0) - (item.carb || 0)) * 10) / 10);
  currentUser.macros.gras = Math.max(0, Math.round(((currentUser.macros.gras || 0) - (item.gras || 0)) * 10) / 10);
  guardarUsuarioEnDB(currentUser);
  renderTodo();
}

function limpiarRegistroDiaNutricion() {
  if (!currentUser) return;
  currentUser.caloriasComidas = 0;
  currentUser.comidas = [];
  currentUser.macros = { prot: 0, carb: 0, gras: 0 };
  currentUser.vasosAgua = 0;
  guardarUsuarioEnDB(currentUser);
  renderTodo();
}

function sumarMacro(tipo, gramos) {
  if (!currentUser) return;
  currentUser.macros[tipo] = Math.round(((currentUser.macros[tipo] || 0) + gramos) * 10) / 10;
  currentUser.caloriasComidas += tipo === 'gras' ? gramos * 9 : gramos * 4;
  reproducirSonido('bloque');
  guardarUsuarioEnDB(currentUser);
  renderTodo();
}

function setVasosAgua(cant) {
  if (!currentUser) return;
  currentUser.vasosAgua = cant;
  reproducirSonido('bloque');
  evaluarInsignias();
  guardarUsuarioEnDB(currentUser);
  renderTodo();
}

function elegirMembresia(plan, precio) {
  if (!currentUser) return;
  currentUser.membresia = plan;
  reproducirSonido('logro');
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  mostrarToast(`Plan ${plan} (${precio})`);
}

function evaluarInsignias() {
  if (!currentUser) return;
  CATALOGO_INSIGNIAS.forEach((ins) => {
    if (!currentUser.insigniasDesbloqueadas.includes(ins.id) && ins.check(currentUser)) {
      currentUser.insigniasDesbloqueadas.push(ins.id);
    }
  });
}

function obtenerUsuariosDB() {
  try { return JSON.parse(localStorage.getItem(USERS_DB_KEY) || '{}'); } catch (e) { return {}; }
}

function guardarUsuarioEnDB(user) {
  if (!user || !user.email) return;
  const db = obtenerUsuariosDB();
  db[user.email.toLowerCase()] = user;
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
  localStorage.setItem(SESSION_KEY, user.email.toLowerCase());
}

function crearUsuarioDesdeCero({ nombre, email, password, sexo, peso, altura, edad, objetivo }) {
  const imc = parseFloat(calcularIMC(peso, altura));
  const objFinal = (objetivo === 'Pérdida de Grasa' && imc < 18.5) ? 'Fuerza y Potencia' : objetivo;
  const sexoNorm = sexo === 'masculino' ? 'masculino' : 'femenino';
  const rutinas = clonar(RUTINAS_BASE);
  return {
    nombre,
    email: email.toLowerCase(),
    password,
    sexo: sexoNorm,
    nivel: 'Principiante',
    xp: 0,
    objetivo: objFinal,
    membresia: 'Básica',
    avatarType: 'silhouette',
    avatarSex: sexoNorm,
    avatarSrc: '',
    vibraHoy: '✨ Con toda',
    ultimaSensacion: 'Fluido',
    retoHoyCumplido: false,
    pesoInicial: peso,
    imcInicial: calcularIMC(peso, altura),
    peso,
    altura,
    edad,
    caloriasHoy: 0,
    caloriasComidas: 0,
    metaCalorias: calcularReferenciaCalorica(peso, edad, sexoNorm, 0),
    macros: { prot: 0, carb: 0, gras: 0 },
    vasosAgua: 0,
    diasCompletados: 0,
    racha: 0,
    sesionesCompletadas: 0,
    insigniasDesbloqueadas: [],
    rutinaActivaId: rutinas[0].id,
    rutinas,
    comidas: [],
    comidasGuardadas: [
      { id: 'fav_1', nombre: 'Pechuga de pollo', porciones: 1, tipo: 'Comida', kcal: 165 },
      { id: 'fav_2', nombre: 'Avena', porciones: 1, tipo: 'Desayuno', kcal: 150 }
    ],
    historialPesoImc: [{ fecha: `Inicio (${obtenerFechaHoy()})`, peso: Number(peso.toFixed(1)), imc: calcularIMC(peso, altura) }],
    historialSesiones: []
  };
}

function obtenerRutinaActiva() {
  if (!currentUser) return null;
  return currentUser.rutinas.find((r) => r.id === currentUser.rutinaActivaId) || currentUser.rutinas[0];
}

function filtrarCategoria(cat) {
  categoriaFiltro = cat;
  document.querySelectorAll('.cat-pill').forEach((b) => b.classList.toggle('active', b.dataset.cat === cat));
  renderTodo();
}

function seleccionarRutina(id) {
  if (!currentUser) return;
  currentUser.rutinaActivaId = id;
  movimientoForzadoActual = null;
  document.querySelectorAll('.motion-pill').forEach((b) => b.classList.remove('active'));
  construirPlanRepartidoPorSeries();
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  const rut = obtenerRutinaActiva();
  if (rut) mostrarToast(`Rutina: ${rut.titulo}`);
}

function seleccionarVibra(vibra) {
  if (!currentUser) return;
  currentUser.vibraHoy = vibra;
  document.querySelectorAll('.vibe-chip').forEach((b) => b.classList.toggle('active', b.dataset.vibe === vibra));
  construirPlanRepartidoPorSeries();
  guardarUsuarioEnDB(currentUser);
  renderTodo();
}

function cambiarPantalla(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('active', s.id === `screen-${id}`));
  document.querySelectorAll('.nav-btn').forEach((b) => b.classList.toggle('active', b.dataset.target === id));
  if (id === 'entrenos') {
    const v = document.getElementById('routine-showcase-video');
    if (v) v.play().catch(() => {});
  }
}

function iniciarRutinaRapida() { cambiarPantalla('entrenos'); }

function cambiarModoAuth(modo) {
  const esReg = modo === 'registro';
  document.getElementById('form-registro').classList.toggle('hidden', !esReg);
  document.getElementById('form-login').classList.toggle('hidden', esReg);
  document.getElementById('tab-registro').classList.toggle('active', esReg);
  document.getElementById('tab-login').classList.toggle('active', !esReg);
}

function cerrarSesionUsuario() {
  localStorage.removeItem(SESSION_KEY);
  currentUser = null;
  document.getElementById('auth-screen').classList.remove('hidden');
}

function abrirModal(tipo) {
  if (!currentUser) return;
  const modal = document.getElementById('app-modal');
  const titulo = document.getElementById('modal-titulo');
  const cuerpo = document.getElementById('modal-cuerpo');
  if (tipo === 'menu') {
    titulo.textContent = 'Menú';
    cuerpo.innerHTML = `
      <button class="action-row" type="button" onclick="cambiarPantalla('inicio'); cerrarModal();">🏠 Inicio</button>
      <button class="action-row" type="button" onclick="cambiarPantalla('entrenos'); cerrarModal();">🏋️ Entrenos</button>
      <button class="action-row" type="button" onclick="cambiarPantalla('nutricion'); cerrarModal();">🍽️ Nutrición</button>
      <button class="action-row" type="button" onclick="cambiarPantalla('perfil'); cerrarModal();">👤 Perfil</button>
      <button class="action-row" type="button" onclick="cambiarPantalla('membresias'); cerrarModal();">💎 Membresías</button>
    `;
  } else if (tipo === 'seguridad') {
    titulo.textContent = 'Seguridad y Orientación';
    cuerpo.innerHTML = `
      <div class="modal-list-item"><strong>Sin prescripción médica</strong>Calcula porciones y sugiere ajustes orientativos; no reemplaza a un profesional de salud.</div>
      <div class="modal-list-item"><strong>IMC preventivo</strong>Si el IMC es menor a 18.5, se protege el objetivo evitando pérdida de grasa.</div>
    `;
  } else if (tipo === 'avatar-picker') {
    titulo.textContent = 'Silueta o Galería';
    cuerpo.innerHTML = `
      <div class="preset-avatars-grid">
        <button class="preset-avatar-card" type="button" onclick="seleccionarSiluetaAvatar('femenino'); cerrarModal();">
          ${generarSvgSilueta('femenino')}
          <span>Silueta Femenina</span>
        </button>
        <button class="preset-avatar-card" type="button" onclick="seleccionarSiluetaAvatar('masculino'); cerrarModal();">
          ${generarSvgSilueta('masculino')}
          <span>Silueta Masculina</span>
        </button>
      </div>
      <div class="modal-field">
        <label for="modal-galeria-input">Subir desde galería</label>
        <input id="modal-galeria-input" type="file" accept="image/*">
      </div>
    `;
    document.getElementById('modal-galeria-input').addEventListener('change', (e) => {
      subirFotoGaleriaDesdeInput(e);
      cerrarModal();
    });
  } else if (tipo === 'editar-perfil') {
    titulo.textContent = 'Editar Perfil';
    cuerpo.innerHTML = `
      <form id="form-edit-p" class="modal-body">
        <div class="modal-field"><label>Nombre</label><input id="ep-nombre" value="${escaparTexto(currentUser.nombre)}" required></div>
        <div class="modal-field"><label>Sexo</label>
          <select id="ep-sexo">
            <option value="femenino" ${currentUser.sexo === 'femenino' ? 'selected' : ''}>Mujer (Femenino)</option>
            <option value="masculino" ${currentUser.sexo === 'masculino' ? 'selected' : ''}>Hombre (Masculino)</option>
          </select>
        </div>
        <div class="modal-field"><label>Peso (kg)</label><input id="ep-peso" type="number" step="0.1" value="${currentUser.peso}" required></div>
        <div class="modal-field"><label>Altura (m)</label><input id="ep-altura" type="number" step="0.01" value="${currentUser.altura}" required></div>
        <button class="btn-primary" type="submit">Guardar</button>
      </form>
    `;
    document.getElementById('form-edit-p').addEventListener('submit', (e) => {
      e.preventDefault();
      currentUser.nombre = document.getElementById('ep-nombre').value.trim() || currentUser.nombre;
      currentUser.sexo = document.getElementById('ep-sexo').value === 'masculino' ? 'masculino' : 'femenino';
      if (currentUser.avatarType !== 'photo') currentUser.avatarSex = currentUser.sexo;
      currentUser.peso = parseFloat(document.getElementById('ep-peso').value) || currentUser.peso;
      currentUser.altura = parseFloat(document.getElementById('ep-altura').value) || currentUser.altura;
      const nuevoImc = calcularIMC(currentUser.peso, currentUser.altura);
      currentUser.historialPesoImc.unshift({ fecha: obtenerFechaHoy(), peso: Number(currentUser.peso.toFixed(1)), imc: nuevoImc });
      evaluarInsignias();
      guardarUsuarioEnDB(currentUser);
      renderTodo();
      cerrarModal();
    });
  } else if (tipo === 'crear-rutina') {
    titulo.textContent = 'Nueva Rutina';
    cuerpo.innerHTML = `
      <form id="form-nr" class="modal-body">
        <div class="modal-field"><label>Nombre</label><input id="nr-t" required placeholder="Ej. Pierna y Core"></div>
        <div class="modal-field"><label>Categoría</label>
          <select id="nr-c"><option value="Fuerza">Fuerza</option><option value="Cardio">Cardio</option><option value="Funcional">Funcional</option></select>
        </div>
        <div class="modal-field"><label>Ejercicio 1</label><input id="nr-e1" required placeholder="Sentadilla - 3x12"></div>
        <button class="btn-primary" type="submit">Guardar</button>
      </form>
    `;
    document.getElementById('form-nr').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = `r_${Date.now()}`;
      const partes = document.getElementById('nr-e1').value.split('-');
      currentUser.rutinas.unshift({
        id,
        titulo: document.getElementById('nr-t').value.trim(),
        categoria: document.getElementById('nr-c').value,
        tiempo: '40 Min.',
        kcalEstimadas: 260,
        imagen: 'pesas.jpeg',
        ejercicios: [{ nombre: (partes[0] || 'Ejercicio').trim(), series: (partes[1] || '3x12').trim(), hecho: false }]
      });
      currentUser.rutinaActivaId = id;
      construirPlanRepartidoPorSeries();
      guardarUsuarioEnDB(currentUser);
      renderTodo();
      cerrarModal();
    });
  }
  modal.classList.remove('hidden');
}

function cerrarModal() {
  const m = document.getElementById('app-modal');
  if (m) m.classList.add('hidden');
}

function mostrarToast(msg) {
  const t = document.getElementById('toast-msg');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(mostrarToast._t);
  mostrarToast._t = setTimeout(() => t.classList.remove('show'), 2200);
}

function cerrarBienvenidaHora() {
  clearTimeout(welcomeTimeoutId);
  const w = document.getElementById('welcome-time-overlay');
  if (w) w.classList.add('hidden');
}

function mostrarBienvenidaHora(nombre) {
  const w = document.getElementById('welcome-time-overlay');
  const bar = document.getElementById('welcome-progress-bar');
  if (!w) return;
  const h = new Date().getHours();
  const saludo = h < 12 ? '¡Buenos días' : h < 19 ? '¡Buenas tardes' : '¡Buenas noches';
  const icono = h < 12 ? '☀️' : h < 19 ? '🌤️' : '🌙';
  document.getElementById('welcome-celestial-icon').textContent = icono;
  document.getElementById('welcome-greeting-title').textContent = `${saludo}, ${escaparTexto(nombre)}!`;
  w.classList.remove('hidden');
  if (bar) {
    bar.style.width = '0%';
    requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.width = '100%'; }));
  }
  clearTimeout(welcomeTimeoutId);
  welcomeTimeoutId = setTimeout(cerrarBienvenidaHora, 2200);
}

function iniciarCarruselGif() {
  const slides = document.querySelectorAll('.gif-slide');
  if (!slides.length) return;
  let i = 0;
  setInterval(() => {
    slides[i].classList.remove('is-active');
    i = (i + 1) % slides.length;
    slides[i].classList.add('is-active');
  }, 2400);
}

function iniciarAnimacionMovil() {
  const canvas = document.getElementById('canvas-movil');
  const shell = document.querySelector('.app-shell');
  if (!canvas || !shell) return;
  const ctx = canvas.getContext('2d');
  let w = canvas.width = shell.clientWidth || 430;
  let h = canvas.height = Math.max(shell.scrollHeight, window.innerHeight);

  const resizeCanvas = () => {
    w = canvas.width = shell.clientWidth || 430;
    h = canvas.height = Math.max(shell.scrollHeight, window.innerHeight);
  };
  window.addEventListener('resize', resizeCanvas);

  const colores = [
    'rgba(99, 216, 242, 0.34)',
    'rgba(149, 128, 212, 0.30)',
    'rgba(75, 147, 191, 0.24)',
    'rgba(205, 244, 214, 0.42)'
  ];

  const pts = Array.from({ length: 30 }, (_, idx) => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 6 + 2.8,
    vx: (Math.random() - 0.5) * 0.45,
    vy: Math.random() * 0.85 + 0.4,
    fase: Math.random() * Math.PI * 2,
    color: colores[idx % colores.length]
  }));

  (function loop() {
    ctx.clearRect(0, 0, w, h);
    pts.forEach((p) => {
      p.fase += 0.03;
      p.x += p.vx + Math.sin(p.fase) * 0.32;
      p.y -= p.vy;
      if (p.y < -20) {
        p.y = h + 20;
        p.x = Math.random() * w;
      }
      if (p.x < -20) p.x = w + 20;
      if (p.x > w + 20) p.x = -20;

      const radio = p.r * (0.86 + 0.22 * Math.sin(p.fase * 1.4));
      ctx.beginPath();
      ctx.arc(p.x, p.y, radio, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    });
    requestAnimationFrame(loop);
  })();
}

function renderTodo() {
  if (!currentUser) return;
  const setText = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  const imc = calcularIMC(currentUser.peso, currentUser.altura);
  const evalN = evaluarNutricionYAdaptarRutina(currentUser);

  setText('header-plan-tag', `✨ Plan ${currentUser.membresia}`);
  setText('inicio-nivel-kicker', `🌱 Nivel: ${currentUser.nivel}`);
  setText('user-name-display', currentUser.nombre);
  setText('racha-dias', currentUser.racha);
  setText('inicio-objetivo-chip', `🎯 Objetivo: ${currentUser.objetivo}`);
  setText('inicio-calorias', currentUser.caloriasHoy);
  setText('dias-completados', currentUser.diasCompletados);
  document.getElementById('barra-dias').style.width = `${Math.min(100, (currentUser.diasCompletados / 5) * 100)}%`;

  const btnReto = document.getElementById('btn-completar-reto');
  if (btnReto) {
    btnReto.textContent = currentUser.retoHoyCumplido ? '✓ Reto cumplido hoy' : 'Marcar cumplido';
    btnReto.disabled = !!currentUser.retoHoyCumplido;
  }

  document.getElementById('week-dots').innerHTML = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie']
    .map((d, idx) => `<span class="week-dot-pill ${idx < currentUser.diasCompletados ? 'done' : ''}">${d}</span>`).join('');

  const rActiva = obtenerRutinaActiva();
  if (rActiva) {
    setText('hero-rutina-preview', `${rActiva.titulo} • ${rActiva.tiempo}`);
    setText('rutina-categoria-tag', rActiva.categoria);
    setText('plan-activo-titulo', rActiva.titulo);
    setText('plan-activo-meta', `${rActiva.tiempo} • ~${rActiva.kcalEstimadas} kcal`);
  }

  renderVideoYGuiaRutina(rActiva);

  const filtradas = categoriaFiltro === 'Todos' ? currentUser.rutinas : currentUser.rutinas.filter((r) => r.categoria === categoriaFiltro);
  document.getElementById('catalogo-rutinas-grid').innerHTML = filtradas.map((r) => `
    <div class="plan-card ${rActiva && r.id === rActiva.id ? 'active-plan' : ''}" onclick="seleccionarRutina('${r.id}')">
      <div class="plan-thumb-wrap"><img src="${escaparTexto(r.imagen)}" alt="" class="plan-thumb"></div>
      <h4>${escaparTexto(r.titulo)}</h4>
      <span>${escaparTexto(r.categoria)}</span>
      <button class="btn-chip" type="button">Elegir</button>
    </div>
  `).join('');

  renderEntrenadorGuiadoYSeries();

  setText('kcal-opinion-titulo', evalN.opinionTitulo);
  setText('kcal-opinion-texto', evalN.opinionTexto);
  setText('nutri-sugerencia-alimentos', evalN.sugerencia);
  setText('cal-opinion-badge', evalN.estado);
  setText('cal-status-pill', evalN.estado);
  setText('meta-proteina-label', `Meta Prot: ~${evalN.metaProt} g`);
  setText('macro-prot', `${currentUser.macros.prot || 0} g`);
  setText('macro-carb', `${currentUser.macros.carb || 0} g`);
  setText('macro-gras', `${currentUser.macros.gras || 0} g`);
  document.getElementById('bar-prot').style.width = `${Math.min(100, ((currentUser.macros.prot || 0) / evalN.metaProt) * 100)}%`;
  document.getElementById('bar-carb').style.width = `${Math.min(100, ((currentUser.macros.carb || 0) / 220) * 100)}%`;
  document.getElementById('bar-gras').style.width = `${Math.min(100, ((currentUser.macros.gras || 0) / 65) * 100)}%`;

  const guardadas = currentUser.comidasGuardadas || [];
  setText('saved-meals-count', `${guardadas.length}`);
  document.getElementById('lista-comidas-guardadas').innerHTML = guardadas.length
    ? guardadas.map((fav, i) => `
      <button type="button" class="saved-meal-chip" onclick="usarComidaGuardada(${i})">
        ⭐ ${escaparTexto(fav.nombre)} (${fav.porciones}p • ${fav.kcal} kcal)
      </button>
    `).join('')
    : '<span class="macro-hint">Guarda comidas frecuentes para repetirlas rápido.</span>';

  document.getElementById('meal-buckets-grid').innerHTML = TIPOS_COMIDA.map((t) => {
    const sum = currentUser.comidas.filter((c) => c.tipo === t).reduce((a, b) => a + (b.kcal || 0), 0);
    return `<div class="meal-bucket-box"><span>${t}</span><strong>${sum} kcal</strong></div>`;
  }).join('');

  setText('agua-actual', currentUser.vasosAgua);
  setText('agua-litros', (currentUser.vasosAgua * 0.25).toFixed(2));
  document.getElementById('water-cups-grid').innerHTML = Array.from({ length: 8 }, (_, idx) => {
    const n = idx + 1;
    return `<button class="water-cup-btn ${n <= currentUser.vasosAgua ? 'filled' : ''}" type="button" onclick="setVasosAgua(${n})">💧</button>`;
  }).join('');

  setText('calorias-actuales', currentUser.caloriasComidas);
  setText('calorias-meta', evalN.refKcal);
  const pctCal = Math.min(100, Math.round((currentUser.caloriasComidas / evalN.refKcal) * 100));
  document.getElementById('calorie-arc').style.background = `conic-gradient(#7749a6 0% ${pctCal}%, #eef5fc ${pctCal}% 100%)`;

  document.getElementById('lista-comidas').innerHTML = currentUser.comidas.length
    ? currentUser.comidas.slice(0, 6).map((c, i) => `
      <li>
        <div><span><b>${escaparTexto(c.tipo)}:</b> ${escaparTexto(c.nombre)}</span><span class="meal-submeta">Prot ${c.prot || 0} g • Carb ${c.carb || 0} g • Gras ${c.gras || 0} g</span></div>
        <span><b>+${c.kcal} kcal</b><button class="btn-del" type="button" onclick="eliminarComidaRegistro(${i})">✕</button></span>
      </li>
    `).join('')
    : '<li><span>Sin comidas hoy</span><b>0 kcal</b></li>';

  setText('perfil-nombre', currentUser.nombre);
  setText('perfil-nivel', `Nivel: ${currentUser.nivel}`);
  setText('stat-sexo', currentUser.sexo === 'masculino' ? 'Hombre' : 'Mujer');
  setText('stat-peso', `${currentUser.peso} kg`);
  setText('stat-altura', `${currentUser.altura} m`);
  setText('stat-imc', imc);
  setText('perfil-membresia-actual', currentUser.membresia);
  setText('eval-xp-pill', `${currentUser.xp} XP`);
  setText('eval-inicial-texto', `${currentUser.pesoInicial} kg • IMC ${currentUser.imcInicial}`);
  setText('eval-actual-texto', `${currentUser.peso} kg • IMC ${imc}`);
  document.getElementById('barra-nivel').style.width = `${Math.min(100, Math.max(8, (currentUser.xp % 250) / 2.5))}%`;

  const avatarBox = document.getElementById('perfil-avatar-box');
  if (avatarBox) {
    if (currentUser.avatarType === 'photo' && currentUser.avatarSrc) {
      avatarBox.innerHTML = `<img src="${currentUser.avatarSrc}" alt="Foto">`;
    } else {
      avatarBox.innerHTML = generarSvgSilueta(currentUser.avatarSex || currentUser.sexo);
    }
  }
  const btnFem = document.getElementById('btn-sil-fem');
  const btnMasc = document.getElementById('btn-sil-masc');
  if (btnFem && btnMasc) {
    const esSil = currentUser.avatarType !== 'photo';
    btnFem.classList.toggle('active', esSil && (currentUser.avatarSex || currentUser.sexo) !== 'masculino');
    btnMasc.classList.toggle('active', esSil && (currentUser.avatarSex || currentUser.sexo) === 'masculino');
  }

  setText('badges-count', `${currentUser.insigniasDesbloqueadas.length} / ${CATALOGO_INSIGNIAS.length}`);
  document.getElementById('badges-grid').innerHTML = CATALOGO_INSIGNIAS.map((ins) => {
    const ok = currentUser.insigniasDesbloqueadas.includes(ins.id);
    return `<div class="badge-item ${ok ? 'unlocked' : ''}"><span class="badge-emoji">${ins.emoji}</span><span class="badge-title">${ins.titulo}</span><span class="badge-desc">${ins.desc}</span></div>`;
  }).join('');

  document.getElementById('historial-peso-imc').innerHTML = currentUser.historialPesoImc.slice(0, 4).map((h) => `
    <div class="history-row"><span>${escaparTexto(h.fecha)}</span><span>${h.peso} kg</span><span class="history-imc-pill">IMC ${h.imc}</span></div>
  `).join('');

  setText('total-sesiones-hist', `${currentUser.historialSesiones.length}`);
  document.getElementById('historial-sesiones').innerHTML = currentUser.historialSesiones.length
    ? currentUser.historialSesiones.slice(0, 4).map((s) => `<div class="history-row"><span>✅ ${escaparTexto(s.rutina)}</span><span>${escaparTexto(s.fecha)}</span><span class="history-imc-pill">+${s.kcal} kcal</span></div>`).join('')
    : '<div class="history-row"><span>Sin entrenos aún</span><span class="history-imc-pill">0 kcal</span></div>';

  document.querySelectorAll('.member-card').forEach((c) => c.classList.toggle('active-tier', c.dataset.planTier === currentUser.membresia));
}

window.addEventListener('DOMContentLoaded', () => {
  construirPlanRepartidoPorSeries();
  renderEntrenadorGuiadoYSeries();
  actualizarVistaPreviaPorcion();
  iniciarCarruselGif();
  iniciarAnimacionMovil();

  document.getElementById('input-alimento-texto').addEventListener('input', actualizarVistaPreviaPorcion);
  document.getElementById('input-porciones').addEventListener('input', actualizarVistaPreviaPorcion);

  const activeEmail = localStorage.getItem(SESSION_KEY);
  const db = obtenerUsuariosDB();
  if (activeEmail && db[activeEmail]) {
    currentUser = db[activeEmail];
    construirPlanRepartidoPorSeries();
    document.getElementById('auth-screen').classList.add('hidden');
    renderTodo();
  } else {
    document.getElementById('auth-screen').classList.remove('hidden');
  }

  document.getElementById('form-registro').addEventListener('submit', (e) => {
    e.preventDefault();
    const nuevo = crearUsuarioDesdeCero({
      nombre: document.getElementById('reg-nombre').value.trim(),
      email: document.getElementById('reg-email').value.trim().toLowerCase(),
      password: document.getElementById('reg-pass').value,
      sexo: document.getElementById('reg-sexo').value,
      edad: parseInt(document.getElementById('reg-edad').value, 10) || 25,
      peso: parseFloat(document.getElementById('reg-peso').value) || 65,
      altura: parseFloat(document.getElementById('reg-altura').value) || 1.68,
      objetivo: document.getElementById('reg-objetivo').value
    });
    guardarUsuarioEnDB(nuevo);
    currentUser = nuevo;
    construirPlanRepartidoPorSeries();
    document.getElementById('auth-screen').classList.add('hidden');
    renderTodo();
    mostrarToast('Cuenta creada');
  });

  document.getElementById('form-login').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const pass = document.getElementById('login-pass').value;
    const found = obtenerUsuariosDB()[email];
    if (!found || found.password !== pass) {
      mostrarToast('Datos incorrectos');
      return;
    }
    currentUser = found;
    localStorage.setItem(SESSION_KEY, email);
    construirPlanRepartidoPorSeries();
    document.getElementById('auth-screen').classList.add('hidden');
    renderTodo();
    mostrarToast(`Hola, ${currentUser.nombre}`);
  });

  document.getElementById('form-comida-porciones').addEventListener('submit', (e) => {
    e.preventDefault();
    const tipo = document.getElementById('select-tipo-comida').value;
    const alim = document.getElementById('input-alimento-texto').value.trim();
    const porc = parseFloat(document.getElementById('input-porciones').value);
    if (!alim || !porc) return;
    registrarComidaConPorciones(tipo, alim, porc);
    document.getElementById('input-alimento-texto').value = '';
    document.getElementById('input-porciones').value = '1';
    actualizarVistaPreviaPorcion();
  });

  document.getElementById('form-ejercicio').addEventListener('submit', (e) => {
    e.preventDefault();
    const nom = document.getElementById('input-nombre').value.trim();
    const ser = document.getElementById('input-series').value.trim();
    const r = obtenerRutinaActiva();
    if (!nom || !ser || !r) return;
    r.ejercicios.push({ nombre: nom, series: ser, hecho: false });
    construirPlanRepartidoPorSeries();
    guardarUsuarioEnDB(currentUser);
    renderTodo();
    document.getElementById('input-nombre').value = '';
    document.getElementById('input-series').value = '';
  });

  setTimeout(() => {
    document.getElementById('splash-screen').classList.add('hidden');
    mostrarBienvenidaHora(currentUser ? currentUser.nombre : 'Atleta');
  }, 1100);
});