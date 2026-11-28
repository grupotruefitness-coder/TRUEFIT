const USERS_DB_KEY = 'true_fitness_users_v4';
const SESSION_KEY = 'true_fitness_active_email_v4';

const AVATARES_ESTANDAR = [
  { label: 'Logo TF', src: 'Logo.jpeg' },
  { label: 'Definición', src: 'definicionmuscular.jpeg' },
  { label: 'Full Body', src: 'fullbody.jpeg' },
  { label: 'Fuerza', src: 'fuerzapotencia.jpeg' },
  { label: 'Nutrición', src: 'nutricion.jpg' },
  { label: 'Snack Fit', src: 'comidasana.jpg' }
];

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
  { id: 'creador', emoji: '⚡', titulo: 'Coach Personal', desc: 'Crea 1 rutina', check: (u) => (u.rutinasPersonalizadas || 0) >= 1 },
  { id: 'evolucion', emoji: '💎', titulo: 'Evolución Real', desc: '2 registros de peso', check: (u) => (u.historialPesoImc || []).length >= 2 }
];

let currentUser = null;
let categoriaFiltro = 'Todos';
let timerSegundos = 60;
let timerTotal = 60;
let timerInterval = null;

function clonar(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function obtenerFechaHoy() {
  return new Date().toLocaleDateString('es-MX', { day: '2-digit', month: 'short' });
}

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
  const imcInicial = (peso / (altura * altura)).toFixed(1);
  const rutinasIniciales = clonar(RUTINAS_BASE);

  return {
    nombre,
    email: email.toLowerCase(),
    password,
    nivel: 'Principiante',
    xp: 0,
    objetivo,
    membresia: 'Básica',
    avatarSrc: 'Logo.jpeg',
    pesoInicial: peso,
    imcInicial,
    peso,
    altura,
    edad,
    caloriasHoy: 0,
    caloriasComidas: 0,
    metaCalorias: objetivo === 'Pérdida de Grasa' ? 1850 : 2200,
    macros: { prot: 0, carb: 0, gras: 0 },
    vasosAgua: 0,
    diasCompletados: 0,
    racha: 0,
    sesionesCompletadas: 0,
    rutinasPersonalizadas: 0,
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
  }, 2300);
}

/* Flujo de Autenticación */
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

/* Rutinas Reales y Evaluación de Progreso */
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
  currentUser.rutinaActivaId = id;
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  const r = obtenerRutinaActiva();
  if (r) mostrarToast(`Rutina cargada: ${r.titulo}`);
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
  mostrarToast('Ejercicio quitado');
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

/* Nutrición */
function sumarMacro(tipo, gramos) {
  if (!currentUser) return;
  currentUser.macros[tipo] = (currentUser.macros[tipo] || 0) + gramos;
  currentUser.caloriasComidas += tipo === 'gras' ? gramos * 9 : gramos * 4;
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

function registrarComida() {
  const input = document.getElementById('input-comida-cal');
  if (!input || !currentUser) return;
  const kcal = parseInt(input.value, 10);
  if (!kcal || kcal < 1) {
    mostrarToast('Ingresa las calorías de tu comida');
    return;
  }
  agregarComidaALista(kcal, 'Comida registrada');
  input.value = '';
}

function registrarRapido(kcal, nombre) {
  agregarComidaALista(kcal, nombre);
}

function agregarComidaALista(kcal, nombre) {
  if (!currentUser) return;
  currentUser.caloriasComidas += kcal;
  currentUser.comidas.unshift({ nombre, kcal });
  if (currentUser.comidas.length > 5) currentUser.comidas.pop();
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  mostrarToast(`+${kcal} kcal (${nombre})`);
}

/* Membresías */
function elegirMembresia(plan, precio) {
  if (!currentUser) return;
  currentUser.membresia = plan;
  guardarUsuarioEnDB(currentUser);
  renderTodo();
  mostrarToast(`💎 Plan ${plan} (${precio}) seleccionado`);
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
      <button class="action-row" type="button" onclick="cambiarPantalla('entrenos'); cerrarModal();">🏋️ Entrenamientos Reales</button>
      <button class="action-row" type="button" onclick="cambiarPantalla('nutricion'); cerrarModal();">🥗 Nutrición y Agua</button>
      <button class="action-row" type="button" onclick="cambiarPantalla('perfil'); cerrarModal();">🏅 Progreso e Insignias</button>
      <button class="action-row" type="button" onclick="cambiarPantalla('membresias'); cerrarModal();">💎 Membresías</button>
    `;
  } else if (tipo === 'crear-rutina') {
    titulo.textContent = 'Subir / Crear Rutina Real';
    cuerpo.innerHTML = `
      <form id="form-nueva-rutina" class="modal-body">
        <div class="modal-field">
          <label for="nr-titulo">Nombre de la rutina</label>
          <input id="nr-titulo" type="text" placeholder="Ej. Glúteo y Pierna en Casa" required>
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
          <input id="nr-tiempo" type="text" value="40 Min." required>
        </div>
        <div class="modal-field">
          <label for="nr-ejercicios">Ejercicios (uno por línea, ej. Sentadillas - 4x15)</label>
          <input id="nr-ej1" type="text" placeholder="Ejercicio 1 (ej. Sentadillas - 4x15)" required>
          <input id="nr-ej2" type="text" placeholder="Ejercicio 2 (ej. Zancadas - 3x12)" required>
          <input id="nr-ej3" type="text" placeholder="Ejercicio 3 (ej. Plancha - 3x40s)">
        </div>
        <button class="btn-primary" type="submit">Guardar Rutina en mi Catálogo</button>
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
        kcalEstimadas: 270,
        imagen: imgMap[cat] || 'pesas.jpeg',
        ejercicios
      });
      currentUser.rutinaActivaId = nuevaId;
      currentUser.rutinasPersonalizadas = (currentUser.rutinasPersonalizadas || 0) + 1;

      evaluarInsignias();
      guardarUsuarioEnDB(currentUser);
      renderTodo();
      cerrarModal();
      mostrarToast(`✅ Rutina "${tit}" creada`);
    });
  } else if (tipo === 'plan-nutricion') {
    titulo.textContent = `Plan: ${currentUser.objetivo}`;
    cuerpo.innerHTML = `
      <div class="modal-list-item">
        <strong>🎯 Enfoque personalizado</strong>
        Meta diaria estimada de <b>${currentUser.metaCalorias} kcal</b> alineada a tu objetivo de <b>${currentUser.objetivo}</b>.
      </div>
      <div class="modal-list-item">
        <strong>💧 Hidratación</strong>
        Completa tus 8 vasos de agua diarios para desbloquear tu insignia de hidratación.
      </div>
      <button class="btn-primary" type="button" onclick="cerrarModal()">Entendido</button>
    `;
  } else if (tipo === 'tips-nutricion') {
    titulo.textContent = 'Snacks Saludables';
    cuerpo.innerHTML = `
      <div class="modal-list-item"><strong>🍓 Yogur griego con fruta</strong> Ideal después de entrenar.</div>
      <div class="modal-list-item"><strong>🥑 Hummus con vegetales</strong> Bajo en calorías y saciante.</div>
      <div class="modal-list-item"><strong>🥚 Huevos cocidos o almendras</strong> Energía sostenida.</div>
      <button class="btn-primary" type="button" onclick="cerrarModal()">Cerrar</button>
    `;
  } else if (tipo === 'avatar-picker') {
    titulo.textContent = 'Foto de Perfil';
    cuerpo.innerHTML = `
      <p>Elige una imagen de la app o sube una foto desde tu galería:</p>
      <div class="preset-avatars-grid">
        ${AVATARES_ESTANDAR.map((av) => `
          <button class="preset-avatar-card" type="button" onclick="seleccionarAvatarEstandar('${av.src}')">
            <img src="${av.src}" alt="${av.label}">
            <span>${av.label}</span>
          </button>
        `).join('')}
      </div>
      <div class="modal-field">
        <label for="input-galeria-avatar">Subir desde tu galería</label>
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
    titulo.textContent = 'Actualizar Datos y Peso';
    cuerpo.innerHTML = `
      <form id="form-editar-perfil" class="modal-body">
        <div class="modal-field">
          <label for="edit-nombre">Nombre</label>
          <input id="edit-nombre" type="text" value="${currentUser.nombre}" required>
        </div>
        <div class="modal-field">
          <label for="edit-peso">Peso actual (kg)</label>
          <input id="edit-peso" type="number" step="0.1" min="25" max="300" value="${currentUser.peso}" required>
        </div>
        <div class="modal-field">
          <label for="edit-altura">Altura (m)</label>
          <input id="edit-altura" type="number" step="0.01" min="1.0" max="2.5" value="${currentUser.altura}" required>
        </div>
        <div class="modal-field">
          <label for="edit-edad">Edad</label>
          <input id="edit-edad" type="number" min="10" max="110" value="${currentUser.edad}" required>
        </div>
        <button class="btn-primary" type="submit">Guardar y registrar evolución</button>
      </form>
    `;
    document.getElementById('form-editar-perfil').addEventListener('submit', (e) => {
      e.preventDefault();
      currentUser.nombre = document.getElementById('edit-nombre').value.trim() || currentUser.nombre;
      currentUser.peso = parseFloat(document.getElementById('edit-peso').value) || currentUser.peso;
      currentUser.altura = parseFloat(document.getElementById('edit-altura').value) || currentUser.altura;
      currentUser.edad = parseInt(document.getElementById('edit-edad').value, 10) || currentUser.edad;

      const nuevoImc = (currentUser.peso / (currentUser.altura * currentUser.altura)).toFixed(1);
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
      mostrarToast(`📊 Peso registrado • IMC ${nuevoImc}`);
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
  mostrarToast('✨ Foto actualizada');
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

  const imcActual = (currentUser.peso / (currentUser.altura * currentUser.altura)).toFixed(1);

  setText('header-plan-tag', `✨ Plan ${currentUser.membresia}`);
  setText('inicio-nivel-kicker', `🌱 Nivel: ${currentUser.nivel}`);
  setText('user-name-display', currentUser.nombre);
  setText('racha-dias', currentUser.racha);
  setText('inicio-objetivo-chip', `🎯 Objetivo: ${currentUser.objetivo}`);
  setText('inicio-sesiones-badge', `${currentUser.sesionesCompletadas} sesiones`);
  setText('inicio-calorias', currentUser.caloriasHoy);
  setText('dias-completados', currentUser.diasCompletados);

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
            <img src="${r.imagen}" alt="${r.titulo}" class="plan-thumb">
          </div>
          <h4>${r.titulo}</h4>
          <span>${r.categoria} • ${r.tiempo}</span>
          <button class="btn-chip" type="button">Elegir</button>
        </div>
      `)
      .join('');
  }

  if (rutinaActiva) {
    setText('rutina-categoria-tag', rutinaActiva.categoria);
    setText('plan-activo-titulo', rutinaActiva.titulo);
    setText('plan-activo-meta', `${rutinaActiva.tiempo} • ~${rutinaActiva.kcalEstimadas} kcal • ${currentUser.nivel}`);

    const hechos = rutinaActiva.ejercicios.filter((e) => e.hecho).length;
    setText('contador-ejercicios-pill', `${hechos}/${rutinaActiva.ejercicios.length} hechos`);

    const listaEj = document.getElementById('lista-ejercicios');
    if (listaEj) {
      listaEj.innerHTML = rutinaActiva.ejercicios
        .map(
          (ej, idx) => `
          <li class="${ej.hecho ? 'ex-done' : ''}">
            <button class="ex-check-btn" type="button" onclick="toggleEjercicio(${idx})">
              ${ej.hecho ? '✅' : '⬜'} ${ej.nombre} — <b>${ej.series}</b>
            </button>
            <button class="btn-del" type="button" onclick="eliminarEjercicio(${idx})">✕</button>
          </li>
        `
        )
        .join('');
    }
  }

  /* Nutrición */
  setText('nutri-plan-nombre', currentUser.objetivo);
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
  setText('calorias-meta', currentUser.metaCalorias);
  const pctCal = Math.min(100, Math.round((currentUser.caloriasComidas / currentUser.metaCalorias) * 100));
  const arc = document.getElementById('calorie-arc');
  if (arc) {
    arc.style.background = `conic-gradient(#7749a6 0% ${pctCal}%, rgba(255, 255, 255, 0.88) ${pctCal}% 100%)`;
  }

  const mealsList = document.getElementById('lista-comidas');
  if (mealsList) {
    mealsList.innerHTML = currentUser.comidas.length
      ? currentUser.comidas.slice(0, 3).map((c) => `<li><span>🍽️ ${c.nombre}</span><b>+${c.kcal} kcal</b></li>`).join('')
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
          <span>${item.fecha}</span>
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
              <span>✅ ${s.rutina}</span>
              <span>${s.fecha}</span>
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

    const nuevo = crearUsuarioDesdeCero({ nombre, email, password, peso, altura, edad, objetivo });
    guardarUsuarioEnDB(nuevo);
    currentUser = nuevo;
    document.getElementById('auth-screen').classList.add('hidden');
    renderTodo();
    mostrarToast(`🌱 ¡Bienvenido ${nombre}! Comienzas en Nivel Principiante`);
  });

  document.getElementById('form-login').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const password = document.getElementById('login-pass').value;
    const users = obtenerUsuariosDB();
    const encontrado = users[email];

    if (!encontrado || encontrado.password !== password) {
      mostrarToast('Correo o contraseña incorrectos. Si eres nuevo, crea una cuenta.');
      return;
    }

    currentUser = encontrado;
    localStorage.setItem(SESSION_KEY, email);
    document.getElementById('auth-screen').classList.add('hidden');
    renderTodo();
    mostrarToast(`👋 ¡Hola de nuevo, ${currentUser.nombre}!`);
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
    }, 1300);
  }
});