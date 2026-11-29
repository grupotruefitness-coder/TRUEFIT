const USERS_DB_KEY = 'true_fitness_users_v7';
const SESSION_KEY = 'true_fitness_active_email_v7';

const AVATARES_ESTANDAR = [
  { label: 'Perfil 1', src: 'perfil1.jpeg' },
  { label: 'Perfil 2', src: 'perfil2.jpeg' },
  { label: 'Perfil 3', src: 'perfil3.jpeg' },
  { label: 'Perfil 4', src: 'perfil4.jpeg' }
];

const TIPOS_COMIDA = ['Desayuno', 'Comida', 'Cena', 'Snack / Colación'];

const RUTINAS_BASE = [
  {
    id: 'definicion',
    titulo: 'Definición Muscular',
    categoria: 'Fuerza',
    duracion: '4 Semanas',
    tiempo: '45 Min.',
    kcalEstimadas: 260,
    imagen: 'definicionmuscular.jpeg',
    ejercicios: [
      { nombre: 'Sentadilla goblet con mancuerna', series: '4x12', hecho: false },
      { nombre: 'Press de pecho inclinado', series: '4x12', hecho: false },
      { nombre: 'Remo unilateral con mancuerna', series: '3x12', hecho: false },
      { nombre: 'Elevaciones laterales', series: '3x15', hecho: false },
      { nombre: 'Plancha abdominal firme', series: '3x40s', hecho: false }
    ]
  },
  {
    id: 'fullbody',
    titulo: 'Full Body QuemaGrasa',
    categoria: 'Cardio',
    duracion: '3 Semanas',
    tiempo: '35 Min.',
    kcalEstimadas: 310,
    imagen: 'fullbody.jpeg',
    ejercicios: [
      { nombre: 'Jumping jacks dinámicos', series: '4x40s', hecho: false },
      { nombre: 'Sentadilla con salto suave', series: '3x12', hecho: false },
      { nombre: 'Escaladores (Mountain Climbers)', series: '4x30s', hecho: false },
      { nombre: 'Flexiones modificadas o completas', series: '3x10', hecho: false },
      { nombre: 'Burpees controlados sin impacto', series: '3x8', hecho: false }
    ]
  },
  {
    id: 'fuerza',
    titulo: 'Fuerza y Potencia',
    categoria: 'Funcional',
    duracion: '5 Semanas',
    tiempo: '50 Min.',
    kcalEstimadas: 290,
    imagen: 'fuerzapotencia.jpeg',
    ejercicios: [
      { nombre: 'Peso muerto rumano', series: '4x10', hecho: false },
      { nombre: 'Press militar de pie', series: '4x10', hecho: false },
      { nombre: 'Zancadas alternas con peso', series: '3x12', hecho: false },
      { nombre: 'Puente de glúteo con pausa', series: '4x15', hecho: false },
      { nombre: 'Crunch bicicleta controlado', series: '3x20', hecho: false }
    ]
  }
];

const CATALOGO_INSIGNIAS = [
  { id: 'primer_paso', emoji: '🌱', titulo: 'Primer Paso', desc: '1er entreno real', check: (u) => u.sesionesCompletadas >= 1 },
  { id: 'constancia_3', emoji: '🔥', titulo: 'En Racha', desc: '3 entrenamientos', check: (u) => u.sesionesCompletadas >= 3 },
  { id: 'semana_pro', emoji: '🏆', titulo: 'Semana Imparable', desc: '5 días activos', check: (u) => u.diasCompletados >= 5 },
  { id: 'agua_full', emoji: '💧', titulo: 'Hidratación 100%', desc: '8 vasos de agua', check: (u) => u.vasosAgua >= 8 },
  { id: 'registro_kcal', emoji: '📝', titulo: 'Bitácora Activa', desc: 'Registra 3 comidas', check: (u) => (u.comidas || []).length >= 3 },
  { id: 'evolucion', emoji: '💎', titulo: 'Evolución Real', desc: '2 registros de peso', check: (u) => (u.historialPesoImc || []).length >= 2 }
];

let currentUser = null;
let categoriaFiltro = 'Todos';
let timerSegundos = 60;
let timerTotal = 60;
let timerInterval = null;
let welcomeTimeoutId = null;

function clonar(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function escaparTexto(str) {
  return String(str || '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[m]));
}

function obtenerFechaHoy() {
  return new Date().toLocaleDateString('es-MX', { day: '2-digit', month: 'short' });
}

function calcularIMC(peso, altura) {
  if (!peso || !altura || altura <= 0) return '0.0';
  return (peso / (altura * altura)).toFixed(1);
}

function calcularReferenciaCalorica(peso, edad) {
  const estimado = Math.round(peso * 28 - (edad > 40 ? 100 : 0));
  return Math.max(1500, Math.min(3400, estimado));
}

function validarObjetivoConEstandar(objetivo, peso, altura) {
  const imc = parseFloat(calcularIMC(peso, altura));
  if (objetivo === 'Pérdida de Grasa' && imc < 18.5) {
    return {
      permitido: false,
      motivo: `Tu IMC actual es ${imc} (bajo peso). Por estándar de seguridad, no se permite elegir "Pérdida de Grasa" con IMC menor a 18.5. Se asignará "Fuerza y Potencia".`
    };
  }
  return { permitido: true, motivo: '' };
}

function evaluarCaloriasYAdaptarRutina(user) {
  const ref = calcularReferenciaCalorica(user.peso, user.edad);
  const consumidas = user.caloriasComidas || 0;

  if (consumidas === 0) {
    return {
      ref,
      estado: 'Sin registro hoy',
      opinionTitulo: 'Sin calorías registradas hoy',
      opinionTexto: `Aún no registras alimentos hoy. Tu referencia orientativa de mantenimiento es ~${ref} kcal. Al registrar tus comidas, ajustaremos la carga sugerida de tu rutina.`,
      ajusteRutina: 'Mantén ritmo moderado y registra tus comidas de hoy.'
    };
  }

  if (consumidas < ref * 0.72) {
    return {
      ref,
      estado: 'Registro bajo vs. referencia',
      opinionTitulo: '⚠️ Calorías registradas por debajo de tu referencia',
      opinionTexto: `Llevas ${consumidas} kcal registradas frente a ~${ref} kcal de referencia. Modera la intensidad o revisa si te falta registrar alguna comida (sin sustituir asesoría profesional).`,
      ajusteRutina: 'Modo Cuidado: series controladas y descansos completos (60s–90s).'
    };
  }

  if (consumidas > ref * 1.25) {
    return {
      ref,
      estado: 'Registro alto vs. referencia',
      opinionTitulo: '📈 Calorías registradas por encima de tu referencia',
      opinionTexto: `Llevas ${consumidas} kcal registradas frente a ~${ref} kcal de referencia. Aprovecha esa energía en tu sesión o revisa tus porciones registradas según tu objetivo.`,
      ajusteRutina: 'Modo Energía: cumple todas tus series y mantén constancia.'
    };
  }

  return {
    ref,
    estado: 'Dentro de referencia',
    opinionTitulo: '✅ Registro calórico dentro del rango de referencia',
    opinionTexto: `Llevas ${consumidas} kcal registradas (referencia ~${ref} kcal). Tu registro es coherente para sostener tu rutina actual de forma constante.`,
    ajusteRutina: 'Modo Constancia: ritmo estándar de tu rutina seleccionada.'
  };
}

function calcularIndiceRecuperacion(user) {
  if (user.vibraHoy === '🌙 Descanso') {
    return 'Modo Descanso • Prioriza recuperación';
  }
  const evalCal = evaluarCaloriasYAdaptarRutina(user);
  if (user.sesionesCompletadas === 0 && user.caloriasComidas === 0) {
    return 'Principiante • Empieza suave';
  }
  if (user.vasosAgua >= 6 && evalCal.estado === 'Dentro de referencia') {
    return 'Óptimo • Listo para entrenar';
  }
  if (user.vasosAgua < 4) {
    return 'Hidratación baja • Toma más agua';
  }
  return evalCal.ajusteRutina.split('.')[0];
}

/* Bienvenida predominante según la hora del día */
function obtenerContextoHora() {
  const hora = new Date().getHours();
  if (hora >= 5 && hora < 12) {
    return {
      tema: 'theme-day',
      icono: '☀️',
      animClase: 'sun-anim',
      pill: '🌅 Mañana • Energía Solar',
      saludo: '¡Buenos días',
      subtitulo: 'Arranca con buena actitud y respeta tus límites.'
    };
  }
  if (hora >= 12 && hora < 19) {
    return {
      tema: 'theme-afternoon',
      icono: '🌤️',
      animClase: 'sun-anim',
      pill: '⚡ Tarde • Modo Activo',
      saludo: '¡Buenas tardes',
      subtitulo: 'Registra tus comidas, hidratación y avance del día.'
    };
  }
  return {
    tema: 'theme-night',
    icono: '🌙',
    animClase: 'moon-anim',
    pill: '✨ Noche • Calma y Recuperación',
    saludo: '¡Buenas noches',
    subtitulo: 'Cierra tu bitácora del día y prioriza tu descanso.'
  };
}

function generarEstrellasBienvenida() {
  const cont = document.getElementById('welcome-stars');
  if (!cont || cont.dataset.ready === '1') return;
  cont.dataset.ready = '1';

  const posiciones = [
    [12, 16, 4, 0.1], [28, 10, 6, 0.6], [78, 14, 5, 1.1], [88, 28, 4, 0.4],
    [18, 74, 5, 0.9], [82, 72, 6, 1.4], [52, 18, 4, 0.7], [68, 84, 5, 1.2],
    [10, 44, 4, 1.5], [90, 52, 4, 0.3]
  ];

  cont.innerHTML = posiciones
    .map(
      ([left, top, size, delay]) =>
        `<span class="welcome-star" style="left:${left}%; top:${top}%; width:${size}px; height:${size}px; animation-delay:${delay}s;"></span>`
    )
    .join('');
}

function cerrarBienvenidaHora() {
  const overlay = document.getElementById('welcome-time-overlay');
  if (!overlay) return;
  clearTimeout(welcomeTimeoutId);
  overlay.classList.add('hidden');
}

function mostrarBienvenidaHora(nombreUsuario) {
  const overlay = document.getElementById('welcome-time-overlay');
  const iconEl = document.getElementById('welcome-celestial-icon');
  const pillEl = document.getElementById('welcome-time-pill');
  const titleEl = document.getElementById('welcome-greeting-title');
  const subEl = document.getElementById('welcome-greeting-sub');
  const barEl = document.getElementById('welcome-progress-bar');
  if (!overlay || !iconEl || !titleEl) return;

  generarEstrellasBienvenida();
  const ctxHora = obtenerContextoHora();
  const nombreSeguro = escaparTexto(nombreUsuario || 'Atleta');

  overlay.classList.remove('theme-day', 'theme-afternoon', 'theme-night', 'hidden');
  overlay.classList.add(ctxHora.tema);

  iconEl.textContent = ctxHora.icono;
  iconEl.className = `welcome-celestial ${ctxHora.animClase}`;
  if (pillEl) pillEl.textContent = ctxHora.pill;
  titleEl.textContent = `${ctxHora.saludo}, ${nombreSeguro}!`;
  if (subEl) subEl.textContent = ctxHora.subtitulo;

  if (barEl) {
    barEl.style.transition = 'none';
    barEl.style.width = '0%';
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        barEl.style.transition = 'width 2.5s linear';
        barEl.style.width = '100%';
      });
    });
  }

  clearTimeout(welcomeTimeoutId);
  welcomeTimeoutId = setTimeout(() => {
    cerrarBienvenidaHora();
  }, 2600);
}

/* Persistencia local de usuarios y sesión activa */
function obtenerUsuariosDB() {
  try {
    return JSON.parse(localStorage.getItem(USERS_DB_KEY) || '{}');
  } catch (e) {
    return {};
  }
}

function guardarUsuarioEnDB(user) {
  if (!user || !user.email) return;
  const db = obtenerUsuariosDB();
  db[user.email.toLowerCase()] = user;
  localStorage.setItem(USERS_DB_KEY, JSON.stringify(db));
  localStorage.setItem(SESSION_KEY, user.email.toLowerCase());
}

function crearUsuarioDesdeCero({ nombre, email, password, peso, altura, edad, objetivo }) {
  const validacion = validarObjetivoConEstandar(objetivo, peso, altura);
  const objetivoFinal = validacion.permitido ? objetivo : 'Fuerza y Potencia';
  const imcInicial = calcularIMC(peso, altura);
  const rutinasIniciales = clonar(RUTINAS_BASE);

  return {
    nombre,
    email: email.toLowerCase(),
    password,
    nivel: 'Principiante',
    xp: 0,
    objetivo: objetivoFinal,
    membresia: 'Básica',
    avatarSrc: 'perfil1.jpeg',
    vibraHoy: '✨ Con toda',
    pesoInicial: peso,
    imcInicial,
    peso,
    altura,
    edad,
    caloriasHoy: 0,
    caloriasComidas: 0,
    metaCalorias: calcularReferenciaCalorica(peso, edad),
    macros: { prot: 0, carb: 0, gras: 0 },
    vasosAgua: 0,
    diasCompletados: 0,
    racha: 0,
    sesionesCompletadas: 0,
    insigniasDesbloqueadas: [],
    rutinaActivaId: rutinasIniciales[0].id,
    rutinas: rutinasIniciales,
    comidas: [],
    historialPesoImc: [
      { fecha: `Inicio (${obtenerFechaHoy()})`, peso: Number(peso.toFixed(1)), imc: imcInicial }
    ],
    historialSesiones: []
  };
}

function mostrarToast(texto) {
  const toast = document.getElementById('toast-msg');
  if (!toast) return;
  toast.textContent = texto;
  toast.classList.add('show');
  clearTimeout(mostrarToast._timer);
  mostrarToast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2600);
}

/* Vibra del día */
function seleccionarVibra(vibra) {
  if (!currentUser) return;
  currentUser.vibraHoy = vibra;
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  mostrarToast(`Hoy estás en modo: ${vibra}`);
}

function renderVibraActiva() {
  const actual = (currentUser && currentUser.vibraHoy) || '✨ Con toda';
  document.querySelectorAll('.vibe-chip').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.vibe === actual);
  });
}

/* Autenticación */
function cambiarModoAuth(modo) {
  const formReg = document.getElementById('form-registro');
  const formLog = document.getElementById('form-login');
  const tabReg = document.getElementById('tab-registro');
  const tabLog = document.getElementById('tab-login');
  if (!formReg || !formLog) return;

  const esRegistro = modo === 'registro';
  formReg.classList.toggle('hidden', !esRegistro);
  formLog.classList.toggle('hidden', esRegistro);
  tabReg.classList.toggle('active', esRegistro);
  tabLog.classList.toggle('active', !esRegistro);
}

function cerrarSesionUsuario() {
  localStorage.removeItem(SESSION_KEY);
  currentUser = null;
  document.getElementById('auth-screen').classList.remove('hidden');
  mostrarToast('Sesión cerrada');
}

/* Navegación */
function cambiarPantalla(idPantalla) {
  document.querySelectorAll('.screen').forEach((sec) => {
    sec.classList.toggle('active', sec.id === `screen-${idPantalla}`);
  });
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.target === idPantalla);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function iniciarRutinaRapida() {
  cambiarPantalla('entrenos');
  const r = obtenerRutinaActiva();
  if (r) mostrarToast(`⚡ Rutina lista: ${r.titulo}`);
}

/* Rutinas y Estándares */
function obtenerRutinaActiva() {
  if (!currentUser) return null;
  return currentUser.rutinas.find((r) => r.id === currentUser.rutinaActivaId) || currentUser.rutinas[0];
}

function filtrarCategoria(cat) {
  categoriaFiltro = cat;
  document.querySelectorAll('.cat-pill').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.cat === cat);
  });
  renderTodo();
}

function seleccionarRutina(id) {
  if (!currentUser) return;
  const imc = parseFloat(calcularIMC(currentUser.peso, currentUser.altura));
  if (id === 'fullbody' && imc < 18.5) {
    mostrarToast('🛡️ Con IMC menor a 18.5 priorizamos Fuerza o Funcional');
    return;
  }
  currentUser.rutinaActivaId = id;
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  const r = obtenerRutinaActiva();
  if (r) mostrarToast(`Rutina seleccionada: ${r.titulo}`);
}

function toggleEjercicio(idx) {
  const rutina = obtenerRutinaActiva();
  if (!rutina || !rutina.ejercicios[idx]) return;
  rutina.ejercicios[idx].hecho = !rutina.ejercicios[idx].hecho;
  guardarUsuarioEnDB(currentUser);
  renderTodo();
}

function eliminarEjercicio(idx) {
  const rutina = obtenerRutinaActiva();
  if (!rutina) return;
  rutina.ejercicios.splice(idx, 1);
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  mostrarToast('Ejercicio eliminado');
}

function completarSesionReal() {
  if (!currentUser) return;
  const rutina = obtenerRutinaActiva();
  if (!rutina) return;

  const hechos = rutina.ejercicios.filter((e) => e.hecho).length;
  const total = rutina.ejercicios.length;
  const factor = total > 0 && hechos > 0 ? Math.max(0.5, hechos / total) : 1;
  const kcalGanadas = Math.round((rutina.kcalEstimadas || 240) * factor);

  currentUser.sesionesCompletadas += 1;
  currentUser.diasCompletados = Math.min(5, currentUser.diasCompletados + 1);
  currentUser.racha += 1;
  currentUser.caloriasHoy += kcalGanadas;
  currentUser.xp += 50;

  if (currentUser.sesionesCompletadas >= 10) {
    currentUser.nivel = 'Atleta True Fitness';
  } else if (currentUser.sesionesCompletadas >= 5) {
    currentUser.nivel = 'Intermedio';
  } else if (currentUser.sesionesCompletadas >= 2) {
    currentUser.nivel = 'Principiante Activo';
  }

  currentUser.historialSesiones.unshift({
    rutina: rutina.titulo,
    categoria: rutina.categoria,
    fecha: obtenerFechaHoy(),
    kcal: kcalGanadas
  });
  if (currentUser.historialSesiones.length > 8) currentUser.historialSesiones.pop();

  rutina.ejercicios.forEach((e) => {
    e.hecho = false;
  });

  evaluarInsignias();
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  mostrarToast(`🎉 ¡Sesión guardada! +${kcalGanadas} kcal y +50 XP`);
}

function evaluarInsignias() {
  if (!currentUser) return;
  const nuevas = [];
  CATALOGO_INSIGNIAS.forEach((ins) => {
    if (!currentUser.insigniasDesbloqueadas.includes(ins.id) && ins.check(currentUser)) {
      currentUser.insigniasDesbloqueadas.push(ins.id);
      nuevas.push(ins.titulo);
    }
  });
  if (nuevas.length > 0) {
    setTimeout(() => {
      mostrarToast(`🏅 ¡Nueva insignia: ${nuevas[0]}!`);
    }, 600);
  }
}

/* Temporizador */
function actualizarDisplayTimer() {
  const mins = String(Math.floor(timerSegundos / 60)).padStart(2, '0');
  const secs = String(timerSegundos % 60).padStart(2, '0');
  const el = document.getElementById('timer-display');
  if (el) el.textContent = `${mins}:${secs}`;
}

function configurarTimer(segundos, etiqueta) {
  pausarTimer();
  timerTotal = segundos;
  timerSegundos = segundos;
  const lbl = document.getElementById('timer-modo-label');
  if (lbl) lbl.textContent = `${etiqueta} (${segundos}s)`;
  actualizarDisplayTimer();
}

function toggleTimer() {
  if (timerInterval) {
    pausarTimer();
  } else {
    const btn = document.getElementById('btn-timer-toggle');
    if (btn) btn.textContent = 'Pausar';
    timerInterval = setInterval(() => {
      if (timerSegundos > 1) {
        timerSegundos -= 1;
        actualizarDisplayTimer();
      } else {
        timerSegundos = 0;
        actualizarDisplayTimer();
        pausarTimer();
        mostrarToast('⏱️ ¡Tiempo cumplido!');
      }
    }, 1000);
  }
}

function pausarTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  const btn = document.getElementById('btn-timer-toggle');
  if (btn) btn.textContent = 'Iniciar';
}

function resetTimer() {
  pausarTimer();
  timerSegundos = timerTotal;
  actualizarDisplayTimer();
}

/* Registro de Calorías por Tipo de Comida */
function registrarComidaPorTipo(tipoComida, kcal, descripcion) {
  if (!currentUser) return;
  const descLimpia = descripcion ? descripcion.trim() : tipoComida;
  currentUser.caloriasComidas += kcal;
  currentUser.comidas.unshift({
    tipo: tipoComida,
    nombre: descLimpia,
    kcal
  });
  if (currentUser.comidas.length > 15) currentUser.comidas.pop();

  evaluarInsignias();
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  mostrarToast(`✅ +${kcal} kcal en ${tipoComida}`);
}

function eliminarComidaRegistro(idx) {
  if (!currentUser || !currentUser.comidas[idx]) return;
  const eliminada = currentUser.comidas.splice(idx, 1)[0];
  currentUser.caloriasComidas = Math.max(0, (currentUser.caloriasComidas || 0) - (eliminada.kcal || 0));
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  mostrarToast(`🗑️ Eliminado: ${eliminada.nombre}`);
}

function limpiarRegistroDiaNutricion() {
  if (!currentUser) return;
  currentUser.caloriasComidas = 0;
  currentUser.comidas = [];
  currentUser.macros = { prot: 0, carb: 0, gras: 0 };
  currentUser.vasosAgua = 0;
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  mostrarToast('🧹 Registro diario de kcal, macros y agua limpiado');
}

function sumarMacro(tipo, gramos) {
  if (!currentUser) return;
  currentUser.macros[tipo] = (currentUser.macros[tipo] || 0) + gramos;
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  mostrarToast(`+${gramos}g registrados`);
}

function setVasosAgua(cantidad) {
  if (!currentUser) return;
  currentUser.vasosAgua = cantidad;
  evaluarInsignias();
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  mostrarToast(`💧 ${cantidad}/8 vasos (${(cantidad * 0.25).toFixed(2)}L)`);
}

/* Membresías */
function elegirMembresia(plan, precio) {
  if (!currentUser) return;
  currentUser.membresia = plan;
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  mostrarToast(`💎 Plan ${plan} (${precio}) activado`);
}

/* Modales */
function abrirModal(tipo) {
  if (!currentUser) return;
  const modal = document.getElementById('app-modal');
  const titulo = document.getElementById('modal-titulo');
  const cuerpo = document.getElementById('modal-cuerpo');
  if (!modal || !titulo || !cuerpo) return;

  if (tipo === 'menu') {
    titulo.textContent = 'Menú True Fitness';
    cuerpo.innerHTML = `
      <button class="action-row" type="button" onclick="cambiarPantalla('inicio'); cerrarModal();">🏠 Inicio</button>
      <button class="action-row" type="button" onclick="cambiarPantalla('entrenos'); cerrarModal();">🏋️ Entrenamientos</button>
      <button class="action-row" type="button" onclick="cambiarPantalla('nutricion'); cerrarModal();">📝 Registro de Calorías</button>
      <button class="action-row" type="button" onclick="cambiarPantalla('perfil'); cerrarModal();">🏅 Perfil e Insignias</button>
      <button class="action-row" type="button" onclick="cambiarPantalla('membresias'); cerrarModal();">💎 Membresías</button>
    `;
  } else if (tipo === 'seguridad') {
    titulo.textContent = '🛡️ Protocolos de Seguridad';
    cuerpo.innerHTML = `
      <div class="modal-list-item">
        <strong>1. Sin prescripción de dietas</strong>
        True Fitness no recomienda ni receta dietas médicas. Tú registras las calorías consumidas en cada comida y la app compara frente a un valor orientativo para ajustar la carga de entrenamiento.
      </div>
      <div class="modal-list-item">
        <strong>2. Estándares físicos preventivos</strong>
        Si tu IMC es menor a 18.5 (bajo peso), se restringe la selección de objetivos enfocados en pérdida de grasa y se prioriza fuerza, técnica y seguridad.
      </div>
      <div class="modal-list-item">
        <strong>3. Escucha a tu cuerpo</strong>
        Detén el ejercicio ante mareo, dolor articular agudo o malestar y consulta con un profesional de salud.
      </div>
      <button class="btn-primary" type="button" onclick="cerrarModal()">Entendido</button>
    `;
  } else if (tipo === 'crear-rutina') {
    titulo.textContent = 'Subir / Crear Rutina Real';
    cuerpo.innerHTML = `
      <form id="form-nueva-rutina" class="modal-body">
        <div class="modal-field">
          <label for="nr-titulo">Nombre de la rutina</label>
          <input id="nr-titulo" type="text" maxlength="50" placeholder="Ej. Tren Superior Controlado" required>
        </div>
        <div class="modal-field">
          <label for="nr-categoria">Categoría</label>
          <select id="nr-categoria">
            <option value="Fuerza">Fuerza</option>
            <option value="Cardio">Cardio</option>
            <option value="Funcional">Funcional</option>
          </select>
        </div>
        <div class="modal-field">
          <label for="nr-tiempo">Duración estimada</label>
          <input id="nr-tiempo" type="text" maxlength="20" value="40 Min." required>
        </div>
        <div class="modal-field">
          <label>Ejercicios (Nombre - Series/Reps)</label>
          <input id="nr-ej1" type="text" maxlength="60" placeholder="Ejercicio 1 (ej. Press banca - 3x12)" required>
          <input id="nr-ej2" type="text" maxlength="60" placeholder="Ejercicio 2 (ej. Remo con barra - 3x12)" required>
          <input id="nr-ej3" type="text" maxlength="60" placeholder="Ejercicio 3 (ej. Plancha - 3x35s)">
        </div>
        <button class="btn-primary" type="submit">Guardar Rutina</button>
      </form>
    `;
    document.getElementById('form-nueva-rutina').addEventListener('submit', (e) => {
      e.preventDefault();
      const tit = document.getElementById('nr-titulo').value.trim();
      const cat = document.getElementById('nr-categoria').value;
      const tmp = document.getElementById('nr-tiempo').value.trim() || '40 Min.';
      const rawEjs = [
        document.getElementById('nr-ej1').value.trim(),
        document.getElementById('nr-ej2').value.trim(),
        document.getElementById('nr-ej3').value.trim()
      ].filter(Boolean);

      const ejercicios = rawEjs.map((linea) => {
        const partes = linea.split('-');
        return {
          nombre: (partes[0] || linea).trim(),
          series: (partes[1] || '3x12').trim(),
          hecho: false
        };
      });

      const nuevaId = `custom_${Date.now()}`;
      const imgMap = {
        Fuerza: 'definicionmuscular.jpeg',
        Cardio: 'fullbody.jpeg',
        Funcional: 'fuerzapotencia.jpeg'
      };

      currentUser.rutinas.unshift({
        id: nuevaId,
        titulo: tit,
        categoria: cat,
        duracion: 'Personalizada',
        tiempo: tmp,
        kcalEstimadas: 265,
        imagen: imgMap[cat] || 'pesas.jpeg',
        ejercicios
      });
      currentUser.rutinaActivaId = nuevaId;
      guardarUsuarioEnDB(currentUser);
      renderTodo();
      cerrarModal();
      mostrarToast(`✅ Rutina "${tit}" guardada`);
    });
  } else if (tipo === 'avatar-picker') {
    titulo.textContent = 'Elige tu Avatar Predeterminado';
    cuerpo.innerHTML = `
      <div class="preset-avatars-grid">
        ${AVATARES_ESTANDAR.map((av) => `
          <button class="preset-avatar-card" type="button" onclick="seleccionarAvatarEstandar('${av.src}')">
            <img src="${av.src}" alt="${av.label}">
            <span>${av.label}</span>
          </button>
        `).join('')}
      </div>
      <div class="modal-field">
        <label for="input-galeria-avatar">O sube una foto desde tu galería</label>
        <input id="input-galeria-avatar" type="file" accept="image/*">
      </div>
    `;
    const fileInput = document.getElementById('input-galeria-avatar');
    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            currentUser.avatarSrc = reader.result;
            guardarUsuarioEnDB(currentUser);
            renderTodo();
            cerrarModal();
            mostrarToast('📸 Foto de perfil actualizada');
          }
        };
        reader.readAsDataURL(file);
      });
    }
  } else if (tipo === 'editar-perfil') {
    titulo.textContent = 'Actualizar Datos y Objetivo';
    cuerpo.innerHTML = `
      <form id="form-editar-perfil" class="modal-body">
        <div class="modal-field">
          <label for="edit-nombre">Nombre</label>
          <input id="edit-nombre" type="text" maxlength="50" value="${escaparTexto(currentUser.nombre)}" required>
        </div>
        <div class="modal-field">
          <label for="edit-peso">Peso actual (kg)</label>
          <input id="edit-peso" type="number" step="0.1" min="35" max="260" value="${currentUser.peso}" required>
        </div>
        <div class="modal-field">
          <label for="edit-altura">Altura (m)</label>
          <input id="edit-altura" type="number" step="0.01" min="1.20" max="2.35" value="${currentUser.altura}" required>
        </div>
        <div class="modal-field">
          <label for="edit-edad">Edad</label>
          <input id="edit-edad" type="number" min="13" max="100" value="${currentUser.edad}" required>
        </div>
        <div class="modal-field">
          <label for="edit-objetivo">Objetivo</label>
          <select id="edit-objetivo">
            <option value="Pérdida de Grasa" ${currentUser.objetivo === 'Pérdida de Grasa' ? 'selected' : ''}>Pérdida de Grasa</option>
            <option value="Definición Muscular" ${currentUser.objetivo === 'Definición Muscular' ? 'selected' : ''}>Definición Muscular</option>
            <option value="Fuerza y Potencia" ${currentUser.objetivo === 'Fuerza y Potencia' ? 'selected' : ''}>Fuerza y Potencia</option>
            <option value="Condición y Salud" ${currentUser.objetivo === 'Condición y Salud' ? 'selected' : ''}>Condición y Salud</option>
          </select>
        </div>
        <button class="btn-primary" type="submit">Guardar cambios</button>
      </form>
    `;
    document.getElementById('form-editar-perfil').addEventListener('submit', (e) => {
      e.preventDefault();
      const nuevoPeso = parseFloat(document.getElementById('edit-peso').value);
      const nuevaAltura = parseFloat(document.getElementById('edit-altura').value);
      const objetivoSolicitado = document.getElementById('edit-objetivo').value;

      currentUser.nombre = document.getElementById('edit-nombre').value.trim() || currentUser.nombre;
      currentUser.peso = nuevoPeso;
      currentUser.altura = nuevaAltura;
      currentUser.edad = parseInt(document.getElementById('edit-edad').value, 10) || currentUser.edad;

      const validacion = validarObjetivoConEstandar(objetivoSolicitado, nuevoPeso, nuevaAltura);
      if (validacion.permitido) {
        currentUser.objetivo = objetivoSolicitado;
      } else {
        currentUser.objetivo = 'Fuerza y Potencia';
        mostrarToast(validacion.motivo);
      }

      currentUser.metaCalorias = calcularReferenciaCalorica(currentUser.peso, currentUser.edad);
      const nuevoImc = calcularIMC(currentUser.peso, currentUser.altura);
      currentUser.historialPesoImc.unshift({
        fecha: obtenerFechaHoy(),
        peso: Number(currentUser.peso.toFixed(1)),
        imc: nuevoImc
      });
      if (currentUser.historialPesoImc.length > 6) currentUser.historialPesoImc.pop();

      evaluarInsignias();
      guardarUsuarioEnDB(currentUser);
      renderTodo();
      cerrarModal();
      mostrarToast(`📊 Datos actualizados • IMC ${nuevoImc}`);
    });
  }

  modal.classList.remove('hidden');
}

function seleccionarAvatarEstandar(src) {
  if (!currentUser) return;
  currentUser.avatarSrc = src;
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  cerrarModal();
  mostrarToast(`✨ Avatar actualizado a ${src}`);
}

function cerrarModal() {
  const modal = document.getElementById('app-modal');
  if (modal) modal.classList.add('hidden');
}

/* Carrusel */
function iniciarCarruselGif() {
  const slides = document.querySelectorAll('.gif-slide');
  if (!slides.length) return;
  let actual = 0;
  setInterval(() => {
    slides[actual].classList.remove('is-active');
    actual = (actual + 1) % slides.length;
    slides[actual].classList.add('is-active');
  }, 2400);
}

/* Render General */
function renderTodo() {
  if (!currentUser) return;
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };

  renderVibraActiva();

  const imcActual = calcularIMC(currentUser.peso, currentUser.altura);
  const imcNum = parseFloat(imcActual);
  const evalCal = evaluarCaloriasYAdaptarRutina(currentUser);
  const ctxHora = obtenerContextoHora();

  setText('saludo-tiempo-icono', ctxHora.icono);
  setText('saludo-tiempo-texto', ctxHora.saludo);
  setText('header-plan-tag', `✨ Plan ${currentUser.membresia}`);
  setText('inicio-nivel-kicker', `🌱 Nivel: ${currentUser.nivel}`);
  setText('user-name-display', currentUser.nombre);
  setText('racha-dias', currentUser.racha);
  setText('inicio-objetivo-chip', `🎯 Objetivo: ${currentUser.objetivo}`);
  setText('inicio-sesiones-badge', `${currentUser.sesionesCompletadas} sesiones`);
  setText('inicio-calorias', currentUser.caloriasHoy);
  setText('dias-completados', currentUser.diasCompletados);
  setText('recovery-status-text', calcularIndiceRecuperacion(currentUser));

  const pctDias = Math.min(100, Math.round((currentUser.diasCompletados / 5) * 100));
  const barraDias = document.getElementById('barra-dias');
  if (barraDias) barraDias.style.width = `${pctDias}%`;

  const dotsWrap = document.getElementById('week-dots');
  if (dotsWrap) {
    const dias = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie'];
    dotsWrap.innerHTML = dias
      .map((d, i) => `<span class="week-dot-pill ${i < currentUser.diasCompletados ? 'done' : ''}">${d}</span>`)
      .join('');
  }

  /* Estándar en Entrenos */
  const alertCard = document.getElementById('standard-fitness-alert');
  if (alertCard) {
    const bajoImc = imcNum > 0 && imcNum < 18.5;
    alertCard.classList.toggle('warning', bajoImc || evalCal.estado === 'Registro bajo vs. referencia');
    setText(
      'standard-alert-title',
      bajoImc
        ? `🛡️ Estándar Preventivo (IMC ${imcActual} — Bajo peso)`
        : `🛡️ Estándar Activo • ${evalCal.estado}`
    );
    setText(
      'standard-alert-desc',
      bajoImc
        ? `Con IMC ${imcActual}, se restringen rutinas de pérdida de grasa para cuidar tu masa corporal. ${evalCal.ajusteRutina}`
        : `${evalCal.ajusteRutina} (Ref. calórica registrada: ${currentUser.caloriasComidas}/${evalCal.ref} kcal)`
    );
  }

  /* Catálogo de rutinas */
  const gridRutinas = document.getElementById('catalogo-rutinas-grid');
  const rutinaActiva = obtenerRutinaActiva();
  if (rutinaActiva) {
    setText('hero-rutina-preview', `${rutinaActiva.titulo} • ${rutinaActiva.tiempo}`);
  }

  if (gridRutinas) {
    const filtradas = categoriaFiltro === 'Todos'
      ? currentUser.rutinas
      : currentUser.rutinas.filter((r) => r.categoria === categoriaFiltro);

    gridRutinas.innerHTML = filtradas
      .map((r) => `
        <div class="plan-card ${rutinaActiva && r.id === rutinaActiva.id ? 'active-plan' : ''}" onclick="seleccionarRutina('${r.id}')">
          <div class="plan-thumb-wrap">
            <img src="${escaparTexto(r.imagen)}" alt="${escaparTexto(r.titulo)}" class="plan-thumb">
          </div>
          <h4>${escaparTexto(r.titulo)}</h4>
          <span>${escaparTexto(r.categoria)} • ${escaparTexto(r.tiempo)}</span>
          <button class="btn-chip" type="button">Elegir</button>
        </div>
      `)
      .join('');
  }

  if (rutinaActiva) {
    setText('rutina-categoria-tag', rutinaActiva.categoria);
    setText('plan-activo-titulo', rutinaActiva.titulo);
    setText('plan-activo-meta', `${rutinaActiva.tiempo} • ~${rutinaActiva.kcalEstimadas} kcal • ${evalCal.ajusteRutina.split('.')[0]}`);

    const hechos = rutinaActiva.ejercicios.filter((e) => e.hecho).length;
    setText('contador-ejercicios-pill', `${hechos}/${rutinaActiva.ejercicios.length} hechos`);

    const listaEj = document.getElementById('lista-ejercicios');
    if (listaEj) {
      listaEj.innerHTML = rutinaActiva.ejercicios
        .map(
          (ej, idx) => `
          <li class="${ej.hecho ? 'ex-done' : ''}">
            <button class="ex-check-btn" type="button" onclick="toggleEjercicio(${idx})">
              ${ej.hecho ? '✅' : '⬜'} ${escaparTexto(ej.nombre)} — <b>${escaparTexto(ej.series)}</b>
            </button>
            <button class="btn-del" type="button" onclick="eliminarEjercicio(${idx})">✕</button>
          </li>
        `
        )
        .join('');
    }
  }

  /* Nutrición y Registro por Tipo de Comida */
  setText('kcal-opinion-titulo', evalCal.opinionTitulo);
  setText('kcal-opinion-texto', evalCal.opinionTexto);
  setText('cal-opinion-badge', evalCal.estado);

  const bucketsGrid = document.getElementById('meal-buckets-grid');
  if (bucketsGrid) {
    bucketsGrid.innerHTML = TIPOS_COMIDA.map((tipo) => {
      const sumaTipo = currentUser.comidas
        .filter((c) => c.tipo === tipo)
        .reduce((acc, item) => acc + (item.kcal || 0), 0);
      return `
        <div class="meal-bucket-box">
          <span>${escaparTexto(tipo)}</span>
          <strong>${sumaTipo} kcal</strong>
        </div>
      `;
    }).join('');
  }

  setText('macro-prot', `${currentUser.macros.prot}g`);
  setText('macro-carb', `${currentUser.macros.carb}g`);
  setText('macro-gras', `${currentUser.macros.gras}g`);
  const barProt = document.getElementById('bar-prot');
  const barCarb = document.getElementById('bar-carb');
  const barGras = document.getElementById('bar-gras');
  if (barProt) barProt.style.width = `${Math.min(100, Math.round((currentUser.macros.prot / 140) * 100))}%`;
  if (barCarb) barCarb.style.width = `${Math.min(100, Math.round((currentUser.macros.carb / 220) * 100))}%`;
  if (barGras) barGras.style.width = `${Math.min(100, Math.round((currentUser.macros.gras / 65) * 100))}%`;

  setText('agua-actual', currentUser.vasosAgua);
  setText('agua-litros', (currentUser.vasosAgua * 0.25).toFixed(2));
  const cupsGrid = document.getElementById('water-cups-grid');
  if (cupsGrid) {
    cupsGrid.innerHTML = Array.from({ length: 8 }, (_, i) => {
      const num = i + 1;
      const filled = num <= currentUser.vasosAgua;
      return `<button class="water-cup-btn ${filled ? 'filled' : ''}" type="button" aria-label="Vaso ${num}" onclick="setVasosAgua(${num})">💧</button>`;
    }).join('');
  }

  setText('calorias-actuales', currentUser.caloriasComidas);
  setText('calorias-meta', evalCal.ref);
  const pctCal = Math.min(100, Math.round((currentUser.caloriasComidas / evalCal.ref) * 100));
  const arc = document.getElementById('calorie-arc');
  if (arc) {
    arc.style.background = `conic-gradient(#7749a6 0% ${pctCal}%, rgba(255, 255, 255, 0.88) ${pctCal}% 100%)`;
  }

  const mealsList = document.getElementById('lista-comidas');
  if (mealsList) {
    mealsList.innerHTML = currentUser.comidas.length
      ? currentUser.comidas
          .slice(0, 8)
          .map(
            (c, idx) => `
            <li>
              <span>🍽️ <b>${escaparTexto(c.tipo || 'Comida')}:</b> ${escaparTexto(c.nombre)}</span>
              <span class="meal-item-right">
                <b>+${c.kcal} kcal</b>
                <button class="btn-del" type="button" aria-label="Eliminar registro" onclick="eliminarComidaRegistro(${idx})">✕</button>
              </span>
            </li>
          `
          )
          .join('')
      : '<li><span>Aún no registras comidas hoy</span><b>0 kcal</b></li>';
  }

  /* Perfil, Evaluación, Insignias e Historial */
  setText('perfil-nombre', currentUser.nombre);
  setText('perfil-nivel', `Nivel: ${currentUser.nivel}`);
  setText('stat-peso', `${currentUser.peso} kg`);
  setText('stat-altura', `${currentUser.altura} m`);
  setText('stat-edad', currentUser.edad);
  setText('stat-imc', imcActual);
  setText('perfil-membresia-actual', currentUser.membresia);

  const avatarImg = document.getElementById('perfil-avatar-img');
  if (avatarImg && currentUser.avatarSrc) avatarImg.src = currentUser.avatarSrc;

  setText('eval-xp-pill', `${currentUser.xp} XP`);
  setText('eval-inicial-texto', `${currentUser.pesoInicial} kg • IMC ${currentUser.imcInicial}`);
  setText('eval-actual-texto', `${currentUser.peso} kg • IMC ${imcActual}`);

  const pctNivel = Math.min(100, Math.max(8, (currentUser.xp % 250) / 2.5));
  const barraNivel = document.getElementById('barra-nivel');
  if (barraNivel) barraNivel.style.width = `${pctNivel}%`;

  const evalMsg = document.getElementById('eval-mensaje');
  if (evalMsg) {
    evalMsg.textContent = currentUser.sesionesCompletadas === 0
      ? 'Comenzaste en Nivel Principiante. Completa tu primera rutina para ganar XP e insignias.'
      : `Llevas ${currentUser.sesionesCompletadas} entrenamientos reales completados. ¡Sigue subiendo tu nivel!`;
  }

  const badgesGrid = document.getElementById('badges-grid');
  setText('badges-count', `${currentUser.insigniasDesbloqueadas.length} / ${CATALOGO_INSIGNIAS.length} desbloqueadas`);
  if (badgesGrid) {
    badgesGrid.innerHTML = CATALOGO_INSIGNIAS.map((ins) => {
      const ok = currentUser.insigniasDesbloqueadas.includes(ins.id);
      return `
        <div class="badge-item ${ok ? 'unlocked' : ''}">
          <span class="badge-emoji">${ins.emoji}</span>
          <span class="badge-title">${ins.titulo}</span>
          <span class="badge-desc">${ins.desc}</span>
        </div>
      `;
    }).join('');
  }

  const histPeso = document.getElementById('historial-peso-imc');
  if (histPeso) {
    histPeso.innerHTML = currentUser.historialPesoImc
      .slice(0, 4)
      .map((item) => `
        <div class="history-row">
          <span>${escaparTexto(item.fecha)}</span>
          <span>${item.peso} kg</span>
          <span class="history-imc-pill">IMC ${item.imc}</span>
        </div>
      `)
      .join('');
  }

  const histSesiones = document.getElementById('historial-sesiones');
  setText('total-sesiones-hist', `${currentUser.historialSesiones.length} registros`);
  if (histSesiones) {
    histSesiones.innerHTML = currentUser.historialSesiones.length
      ? currentUser.historialSesiones
          .slice(0, 5)
          .map(
            (s) => `
            <div class="history-row">
              <span>✅ ${escaparTexto(s.rutina)}</span>
              <span>${escaparTexto(s.fecha)}</span>
              <span class="history-imc-pill">+${s.kcal} kcal</span>
            </div>
          `
          )
          .join('')
      : '<div class="history-row"><span>Aún sin entrenamientos completados</span><span class="history-imc-pill">0 kcal</span></div>';
  }

  document.querySelectorAll('.member-card').forEach((card) => {
    card.classList.toggle('active-tier', card.dataset.planTier === currentUser.membresia);
  });
}

/* Animación Canvas dentro de la vista móvil */
function iniciarAnimacionMovil() {
  const canvas = document.getElementById('canvas-movil');
  const shell = document.querySelector('.app-shell');
  if (!canvas || !shell) return;
  const ctx = canvas.getContext('2d');

  let w = 0;
  let h = 0;

  function resize() {
    w = canvas.width = shell.clientWidth || window.innerWidth;
    h = canvas.height = Math.max(shell.scrollHeight, window.innerHeight);
  }

  window.addEventListener('resize', resize);
  resize();

  const emojis = ['💪', '🔥', '⚡', '🏋️‍♀️', '✨', '💧'];
  const tonos = ['rgba(99, 216, 242, ', 'rgba(149, 128, 212, ', 'rgba(117, 173, 201, '];

  class ParticulaEnergia {
    constructor(inicial = false) {
      this.reset(inicial);
    }
    reset(inicial = false) {
      this.x = Math.random() * w;
      this.y = inicial ? Math.random() * h : h + 26;
      this.size = Math.random() * 12 + 13;
      this.vy = Math.random() * 0.9 + 0.45;
      this.vx = (Math.random() - 0.5) * 0.65;
      this.alpha = Math.random() * 0.24 + 0.14;
      this.color = tonos[Math.floor(Math.random() * tonos.length)];
      this.esEmoji = Math.random() > 0.45;
      this.emoji = emojis[Math.floor(Math.random() * emojis.length)];
      this.rot = (Math.random() - 0.5) * 0.45;
      this.vRot = (Math.random() - 0.5) * 0.018;
    }
    update() {
      this.y -= this.vy;
      this.x += Math.sin(this.y * 0.014) * 0.7 + this.vx;
      this.rot += this.vRot;
      if (this.y < -30 || this.x < -30 || this.x > w + 30) this.reset(false);
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rot);
      if (this.esEmoji) {
        ctx.globalAlpha = Math.min(0.45, this.alpha + 0.14);
        ctx.font = `${this.size}px "Poppins", "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.emoji, 0, 0);
      } else {
        const r = this.size * 0.56;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fillStyle = this.color + (this.alpha * 0.62) + ')';
        ctx.fill();
        ctx.strokeStyle = this.color + (this.alpha * 0.92) + ')';
        ctx.lineWidth = 1.3;
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  const items = Array.from({ length: 24 }, () => new ParticulaEnergia(true));

  function loop() {
    ctx.clearRect(0, 0, w, h);
    items.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(loop);
  }

  loop();
}

window.addEventListener('DOMContentLoaded', () => {
  actualizarDisplayTimer();
  iniciarCarruselGif();
  iniciarAnimacionMovil();

  const activeEmail = localStorage.getItem(SESSION_KEY);
  const db = obtenerUsuariosDB();
  if (activeEmail && db[activeEmail]) {
    currentUser = db[activeEmail];
    document.getElementById('auth-screen').classList.add('hidden');
    renderTodo();
  } else {
    document.getElementById('auth-screen').classList.remove('hidden');
  }

  document.getElementById('form-registro').addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('reg-nombre').value.trim();
    const email = document.getElementById('reg-email').value.trim().toLowerCase();
    const password = document.getElementById('reg-pass').value;
    const peso = parseFloat(document.getElementById('reg-peso').value);
    const altura = parseFloat(document.getElementById('reg-altura').value);
    const edad = parseInt(document.getElementById('reg-edad').value, 10);
    const objetivo = document.getElementById('reg-objetivo').value;

    const validacion = validarObjetivoConEstandar(objetivo, peso, altura);
    const nuevo = crearUsuarioDesdeCero({ nombre, email, password, peso, altura, edad, objetivo });
    guardarUsuarioEnDB(nuevo);
    currentUser = nuevo;
    document.getElementById('auth-screen').classList.add('hidden');
    renderTodo();

    if (!validacion.permitido) {
      mostrarToast(validacion.motivo);
    } else {
      mostrarToast(`🌱 ¡Bienvenido ${nombre}! Sesión activa en Nivel Principiante`);
    }
  });

  document.getElementById('form-login').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-pass').value;
    const users = obtenerUsuariosDB();
    const encontrado = users[email];

    if (!encontrado || encontrado.password !== password) {
      mostrarToast('Correo o contraseña incorrectos.');
      return;
    }

    currentUser = encontrado;
    localStorage.setItem(SESSION_KEY, email);
    document.getElementById('auth-screen').classList.add('hidden');
    renderTodo();
    mostrarToast(`👋 Sesión activa: ${currentUser.nombre}`);
  });

  document.getElementById('form-comida-tipo').addEventListener('submit', (e) => {
    e.preventDefault();
    const tipo = document.getElementById('select-tipo-comida').value;
    const kcal = parseInt(document.getElementById('input-kcal-tipo').value, 10);
    const desc = document.getElementById('input-desc-tipo').value;
    if (!kcal || kcal < 1) {
      mostrarToast('Ingresa una cantidad válida de calorías');
      return;
    }
    registrarComidaPorTipo(tipo, kcal, desc);
    document.getElementById('input-kcal-tipo').value = '';
    document.getElementById('input-desc-tipo').value = '';
  });

  document.getElementById('form-ejercicio').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!currentUser) return;
    const nombreInput = document.getElementById('input-nombre');
    const seriesInput = document.getElementById('input-series');
    const nombre = nombreInput.value.trim();
    const series = seriesInput.value.trim();
    const rutina = obtenerRutinaActiva();
    if (!nombre || !series || !rutina) return;

    rutina.ejercicios.push({ nombre, series, hecho: false });
    guardarUsuarioEnDB(currentUser);
    renderTodo();
    nombreInput.value = '';
    seriesInput.value = '';
    mostrarToast('💪 Ejercicio añadido a la rutina');
  });

  const splash = document.getElementById('splash-screen');
  if (splash) {
    setTimeout(() => {
      splash.classList.add('hidden');
      mostrarBienvenidaHora(currentUser ? currentUser.nombre : 'Atleta');
    }, 1250);
  }
});