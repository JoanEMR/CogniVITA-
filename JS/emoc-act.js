/*Javascript*
Para manejo de emociones y actividades 
/* js/main.js
    Código compartido para emociones + actividades.
    - Incluye mensajes aleatorios por emoción (>=10 cada emoción)
    - Registra selecciones en localStorage para historial simple
    - Genera tarjetas de actividades preventivas con detalles
    - Permite marcar actividades como "hechas" y guarda registro
*/ 

/* -------------------- UTILIDADES -------------------- */

// Devuelve fecha actual en string legible
function ahora() {
    return new Date().toISOString();
}

// Guarda en localStorage usando clave y array de objetos (manejamos historial)
function pushLocal(key, obj, maxItems = 50) {
    const raw = localStorage.getItem(key);
    const arr = raw ? JSON.parse(raw) : [];
  arr.unshift(obj); // agrega al inicio
    if (arr.length > maxItems) arr.length = maxItems;
    localStorage.setItem(key, JSON.stringify(arr));
}

/* -------------------- EMOCIONES -------------------- */

/* Mensajes: para cada emoción, una lista de >= 10 mensajes *apoyo / acción breve*.
   Puedes editar o ampliar estas listas cuando quieras. */
const mensajesPorEmocion = {
    cansancio: [
    "Has trabajado duro. Tómate 15 minutos para descansar y respirar. 🛌",
    "Prueba una pausa corta con estiramientos suaves. 🤸",
    "Hidrátate: un vaso de agua puede devolver energía. 💧",
    "Una siesta corta (10-20 min) recalibra tu energía. 😴",
    "Reduce la pantalla 20 minutos y deja que tus ojos descansen. 👀",
    "Respira conscientemente 4-4-4 (inhala, retén, exhala). 🌬️",
    "Come algo ligero y nutritivo para recuperar fuerza. 🥑",
    "Prioriza tareas: haz solo lo esencial ahora. ✅",
    "Una caminata breve activa la circulación y despeja la mente. 🚶",
    "Revisa tu sueño ayer: ¿fue suficiente? Planifica descansar."
    ],
    estres: [
    "Detén lo que haces 1 minuto y respira hondo. 🌿",
    "Identifica la causa: escribirla la hace menos grande. ✍️",
    "Haz respiraciones 4-6-8 para bajar el ritmo cardiaco. 🌬️",
    "Ponte en contacto con una persona de confianza. ☕",
    "Divide la tarea en pasos de 5 minutos. Paso a paso. 🪜",
    "Aplica técnica de relajación muscular progresiva. 🧘",
    "Escucha música calmante por 5-10 minutos. 🎧",
    "Caminar tranquilo ayuda a disipar tensión. 🚶",
    "Toma un vaso de agua y cambia de ambiente brevemente. 💧",
    "Duerme bien esta noche: el estrés se regula con sueño reparador."
    ],
    alegria: [
    "Disfruta este momento: celebra lo que te hace sonreír. 🎉",
    "Comparte tu alegría con alguien cercano. 💚",
    "Registra 3 cosas que hoy salieron bien. ✨",
    "Guarda este recuerdo en fotos o notas. 📸",
    "Haz algo creativo por 10 minutos (dibujar, cantar). 🎨",
    "Agradece: escribirlo lo hace real. 🙏",
    "Regala una sonrisa en tu próxima interacción. 🙂",
    "Planea algo pequeño que prolongue esta emoción. 📅",
    "Respira y reconoce tu logro: te lo mereces. 🏆",
    "Esa energía positiva sirve para motivarte mañana."
    ],
    energia: [
    "Aprovecha la energía para avanzar en una tarea corta. ⚡",
    "Haz 5 minutos de movimiento para mantenerla. 🏃",
    "Hidrátate y come algo con proteínas. 🍳",
    "Respira profundo y organiza tus próximos pasos. 📋",
    "Canaliza la energía haciendo algo creativo. 🎸",
    "Comparte el impulso con alguien y motívense mutuamente. 🤝",
    "Establece una pequeña meta ahora y complétala. ✅",
    "Evita cafeína en exceso si queda mucho día. ☕",
    "Registra lo que logras hoy para verlo mañana. 📘",
    "Dale un cierre a esta energía con una pausa breve."
    ],
    fuerza: [
    "Tu fuerza está presente: reconoce un logro reciente. 💪",
    "Haz 3 min de ejercicios de movilidad. 🧘",
    "Comparte tu progreso con alguien inspirador. 🌟",
    "Planifica una actividad física leve para mantenerla. 🏃",
    "Celebra tu resistencia: hoy diste un paso más. 👟",
    "Suspende el autocastigo; date crédito. ❤️",
    "Reutiliza esa fuerza en una tarea importante. 🔧",
    "Cuida tu postura; tu cuerpo te lo agradecerá. 🧍",
    "Hidrátate tras esfuerzo físico. 💧",
    "Descansa cuando tu cuerpo lo pida para recuperarte."
    ],
    vitalidad: [
    "Vibra con actividades que te llenen (música, sol). ☀️",
    "Planea algo para mañana que te motive. 🌿",
    "Comparte tu energía con un acto amable hoy. 🤗",
    "Mantente en movimiento: la vitalidad se alimenta de acción. 🏃",
    "Come algo colorido y nutritivo para potenciarla. 🥗",
    "Respira profundo y sonríe: tu cuerpo recibe la señal. 😄",
    "Toma 10 minutos al sol si puedes (vitamina D). 🌞",
    "Escoge una meta corta y concreta para hoy. 🎯",
    "Celebra pequeños avances; eso la mantiene. 🎈",
    "Comparte tu canción favorita y baila un poco. 🎶"
    ],
    ansiedad: [
    "Respira: 4 segundos inhala, 6 exhala. Repite 6 veces. 🌬️",
    "Ancla con los 5-4-3-2-1: nombra 5 cosas que ves. 👀",
    "Camina 5 minutos para cambiar el foco. 🚶",
    "Escribe lo que preocupa durante 5 minutos. ✍️",
    "Habla con alguien o llama a un amigo. ☎️",
    "Reduce la estimulación: baja volumen y pantallas. 📵",
    "Hidrátate y respira antes de decidir algo importante. 💧",
    "Recuerda: los pensamientos pasan, no son hechos. ☁️",
    "Usa una técnica de grounding (mano al pecho). ✋",
    "Si la ansiedad es persistente, consulta con un profesional."
    ],
    dolor: [
    "Escucha a tu cuerpo y descansa lo que haga falta. 🛌",
    "Aplica compresas/frías/calientes según te alivien. ♨️",
    "Movilidad suave y estiramientos guiados por 5-10 min. 🤸",
    "Consulta un profesional si el dolor es nuevo o intenso. 🩺",
    "Practica respiración lenta para reducir tensión. 🌬️",
    "Evita movimientos que intensifiquen el dolor por ahora. 🚫",
    "Hidrátate y cuida la postura. 💧",
    "Una caminata suave puede ayudar si no es dolor agudo. 🚶",
    "Aplica autocuidado: té caliente, ambiente cómodo. ☕",
    "Consulta indicaciones médicas si no mejora en días."
    ],
    falta_de: [
    "Pequeños pasos: hoy haz solo 1 cosa que te importe. ✅",
    "Divide la tarea en pasos de 5 minutos. 🪜",
    "Recuerda por qué te importa: anótalo en 1 frase. 📝",
    "Busca apoyo con alguien que te motive. 🤝",
    "Cambia el entorno: abre una ventana o sal 5 min. 🌬️",
    "Haz una microacción: empezar suele ser lo más difícil. ▶️",
    "Celebra el mínimo avance. Eso suma. 🎉",
    "Cuida sueño y nutrición: influyen en la motivación. 🛌",
    "Evita compararte y pon objetivos realistas. 🌱",
    "Si la falta perdura, consulta con un profesional."
    ],
    optimismo: [
    "Aprovecha este impulso para planear algo bonito. ✨",
    "Escribe 3 expectativas positivas para la semana. 📅",
    "Comparte tu optimismo con alguien que lo necesite. 💛",
    "Recuerda momentos pasados de superación. 🏆",
    "Mantén la gratitud: anota 3 cosas buenas hoy. 🙏",
    "Activa una pequeña meta para aprovechar el ánimo. 🚀",
    "Crea un playlist optimista para días grises. 🎧",
    "Ayuda a alguien si puedes: amplifica el bien. 🤗",
    "Abraza la espontaneidad: haz algo que te divierta. 🎨",
    "Usa el optimismo para establecer hábitos saludables."
    ],
    motivacion: [
    "Define una meta clara y pequeña para empezar hoy. 📝",
    "Divide en acciones concretas de 10-20 minutos. ⏱️",
    "Busca un compañero de metas si te ayuda rendir. 🤝",
    "Recuerda por qué comenzaste: escribe tu porqué. ❤️",
    "Premia pequeños avances con algo agradable. 🍫",
    "Usa la energía para crear un hábito diario. 🔁",
    "Visualiza el resultado y siente la motivación. 🧭",
    "Ajusta la tarea si se siente abrumadora. ↔️",
    "Registra tu progreso: verlo incrementa motivación. 📊",
    "Mantén descansos para no quemarte."
    ],
    claridad: [
    "Haz una lista de prioridades y tacha lo hecho. ☑️",
    "Respira y trabaja en bloques de 25 minutos (Pomodoro). 🍅",
    "Minimiza distracciones: silencio notificaciones. 🔕",
    "Toma agua y mueve el cuerpo 2 minutos. 💧",
    "Ordena tu espacio: el orden físico ayuda al mental. 🧹",
    "Resume en 3 puntos qué vas a lograr ahora. ✍️",
    "Haz una pausa corta para volver con enfoque. ⏸️",
    "Apaga pantallas si necesitas pensar profundo. 📴",
    "Usa música instrumental para concentración. 🎼",
    "Planifica el siguiente paso para mantener claridad."
    ],
    inspiracion: [
    "Anota la idea ahora mismo antes de olvidarla. ✍️",
    "Busca referencias o ejemplos para desarrollarla. 🔎",
    "Habla sobre la idea con alguien creativo. 💬",
    "Haz un boceto o mapa mental en 5 minutos. 🗺️",
    "Reserva 20 minutos para desarrollarla hoy. ⏲️",
    "Escucha música que te conecte con la creatividad. 🎵",
    "No busques perfección en la primera versión. 🧩",
    "Ten un cuaderno de inspiración siempre a mano. 📔",
    "Combina esa idea con algo que te apasione. ❤️",
    "Transforma la inspiración en un pequeño proyecto."
    ],
    melancolia: [
    "Permítete sentir; la melancolía también forma parte. 🌧️",
    "Recupera un recuerdo cálido: mira fotos viejas. 📷",
    "Escribe una carta (no hace falta enviarla). ✍️",
    "Haz algo que te reconforte (té, manta, música). ☕",
    "Habla con alguien que te escuche sin juzgar. 🤍",
    "Camina un poco al aire libre. 🚶",
    "Evita decisiones importantes en este momento. ⚠️",
    "Cuida sueño y alimentación para estabilizar ánimo. 🛌",
    "Si se alarga, busca apoyo profesional. 🩺",
    "Sé gentil contigo: la melancolía puede pasar."
    ],
    tristeza: [
    "Está bien llorar; expresar la emoción libera tensión. 💧",
    "Habla con alguien que te escuche sin presionar. ☕",
    "Realiza una actividad suave que te reconforte. 🧶",
    "Escribe tres cosas por las que estás agradecido. 🙏",
    "Date permiso de no estar productivo hoy. 🌿",
    "Contacta a tu red de apoyo si lo necesitas. 📞",
    "Prueba ejercicios de respiración 5 minutos. 🌬️",
    "Busca ayuda profesional si la tristeza persiste. 🩺",
    "Haz algo que te distraiga suavemente (lectura breve). 📚",
    "Planifica un gesto de autocuidado para mañana."
    ],
    calma: [
    "Respira y escucha tu cuerpo: todo está bien por ahora. 🌾",
    "Practica 5 minutos de respiración consciente. 🧘",
    "Siente el presente: nota 3 cosas que puedas tocar. ✋",
    "Escucha sonidos de la naturaleza si puedes. 🍃",
    "Agradece un momento tranquilo en tu día. 🙏",
    "Mantén una postura cómoda y relaja hombros. 🪑",
    "Bebe un vaso de agua lentamente. 💧",
    "Permanece en silencio 2 minutos y observa tu mente. 🕊️",
    "Anota algo bonito que haya ocurrido hoy. ✨",
    "Este estado te ayuda a tomar buenas decisiones."
    ]
};

/* FUNCIONES UI para EMOCIONES */

// Lista de botones de emoción (se detectan en la página)
function setupEmocionesUI() {
  const botones = document.querySelectorAll(".emot");

  // Recorre cada botón de emoción
  botones.forEach(boton => {
    // Usa el evento "click" → más estable y predecible
    boton.addEventListener("click", () => {
      // Alterna la clase "selected" → si está, se quita; si no, se pone
      boton.classList.toggle("selected");
    });
  });

  // Botón para registrar las emociones seleccionadas
  const btnRegistrar = document.getElementById("registrarEmocionesBtn");
  if (btnRegistrar) {
    btnRegistrar.addEventListener("click", registrarEmociones);
  }

  // Botón para limpiar todas las selecciones
  const btnLimpiar = document.getElementById("borrarSeleccionBtn");
  if (btnLimpiar) {
    btnLimpiar.addEventListener("click", limpiarSeleccion);
  }

  // Muestra el historial de emociones previamente registradas (desde localStorage)
  renderHistorialEmociones();
}


// Muestra un mensaje aleatorio breve (cuando clickeas un botón también aparece)
function mostrarConsejoPorBoton(emocion) {
    const lista = mensajesPorEmocion[emocion];
    if (!lista) return null;
  return lista[Math.floor(Math.random() * lista.length)];
}

// Limpia selección visual
function limpiarSeleccion() {
  document.querySelectorAll(".emot").forEach(btn => {
    btn.classList.remove("selected");
  });
  document.getElementById("comentarioEmocion").value = "";
  // Opcional: limpiar consejo
  document.getElementById("consejoBox").innerHTML = "";
}

function registrarEmociones() {
  // Obtener emociones seleccionadas
  const seleccionadas = Array.from(document.querySelectorAll(".emot.selected"))
    .map(btn => btn.dataset.emocion);

  if (seleccionadas.length === 0) {
    alert("Selecciona al menos una emoción.");
    return;
  }

  const comentario = document.getElementById("comentarioEmocion").value.trim();

  // generar un mensaje aleatorio por cada emoción
  const mensajes = seleccionadas.map(e => {
    const lista = mensajesPorEmocion[e] || ["Sigue cuidándote. 🌱"];
    return `• ${capitalize(e)}: ${pickRandom(lista)}`;
  });

  // mostrar en pantalla
  const caja = document.getElementById("consejoBox");
  caja.innerHTML = `
    <div class="consejo-card">
      <h3>Consejos rápidos</h3>
      <div class="consejos-list">${mensajes.join("<br>")}</div>
      ${comentario ? `<p class="user-comment">Tu comentario: "${escapeHtml(comentario)}"</p>` : ""}
      <p class="small">Registro guardado localmente.</p>
    </div>
  `;

  // GUARDAR EN HISTORIAL
  pushLocal("cognivita_emociones", {
    emociones: seleccionadas,
    comentario,
    fecha: ahora()
  });

  // limpiar selección
  limpiarSeleccion();

  // refrescar historial
  renderHistorialEmociones();
}


// Muestra historial de los últimos registros
function renderHistorialEmociones() {
    const raw = localStorage.getItem("cognivita_emociones");
    const list = raw ? JSON.parse(raw) : [];
    const ul = document.getElementById("historialList");
    if (!ul) return;
  ul.innerHTML = ""; // limpiar
   // mostrar hasta 5 últimos
    list.slice(0, 5).forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${new Date(item.fecha).toLocaleString()}</strong>: ${item.emociones.map(e => capitalize(e)).join(", ")} ${item.comentario ? ` — "${escapeHtml(item.comentario)}"` : ""}`;
    ul.appendChild(li);
    });
}

/* -------------------- ACTIVIDADES -------------------- */

/* ACTIVIDADES sugeridas con enfoque preventivo (evidencia general):
   - Actividad física regular (aeróbicos, caminar)
   - Estimulación cognitiva (leer, juegos mentales)
   - Socialización
   - Control de factores vasculares (presión, diabetes)
   - Sueño de calidad
   - Dieta saludable (estilo mediterráneo)
   - Evitar tabaco y abuso de alcohol
   - Hidratarse y exposición solar moderada (vit D)
   - Revisión auditiva y salud sensorial
   - Manejo de estrés (meditación)
   Cada actividad viene con un 'tip' y 'beneficio breve'. */
/* -------------------- ACTIVIDADES -------------------- */

const actividadesCatalogo = [
  {
    id: "caminar30",
    titulo: "Caminar 30 min",
    img: "img/caminar.jpg",
    descripcion: "Caminata moderada al aire libre para mejorar circulación y ánimo.",
    beneficio: "La actividad física regular reduce riesgo vascular y apoya salud cerebral."
  },
  {
    id: "ejercicio_aero",
    titulo: "Ejercicio aeróbico",
    img: "img/ejercicio.jpg",
    descripcion: "Ej. bicicleta, baile o trotar 3 veces por semana.",
    beneficio: "Mejora la función cardiovascular y la perfusión cerebral."
  },
  {
    id: "fuerza",
    titulo: "Entrenamiento de fuerza",
    img: "img/fuerza.jpg",
    descripcion: "Ejercicios con peso o bandas 2 veces por semana.",
    beneficio: "Ayuda a mantener masa muscular y movilidad."
  },
  {
    id: "leer",
    titulo: "Leer / Aprender",
    img: "img/leer.jpg",
    descripcion: "Lectura diaria o aprender algo nuevo (idioma, instrumento).",
    beneficio: "Estimulación cognitiva que fomenta redes neuronales."
  },
  {
    id: "juegos",
    titulo: "Juegos mentales",
    img: "img/juegos.jpg",
    descripcion: "Sudoku, crucigramas, rompecabezas o apps de entrenamiento mental.",
    beneficio: "Ejercita memoria, atención y funciones ejecutivas."
  },
  {
    id: "socializar",
    titulo: "Socializar",
    img: "img/social.jpg",
    descripcion: "Mantén contacto con amigos o participa en grupos.",
    beneficio: "La interacción social protege contra aislamiento y declive."
  },
  {
    id: "dieta",
    titulo: "Dieta saludable",
    img: "img/dieta.jpg",
    descripcion: "Comidas ricas en frutas, verduras, pescado y aceite de oliva.",
    beneficio: "Patrón estilo mediterráneo se asocia a menor riesgo cognitivo."
  },
  {
    id: "sueno",
    titulo: "Sueño reparador",
    img: "img/sueno.jpg",
    descripcion: "Dormir 7-9 horas con rutina regular de sueño.",
    beneficio: "El buen sueño es esencial para consolidación de memoria."
  },
  {
    id: "hidratar",
    titulo: "Hidratación",
    img: "img/hidratacion.jpg",
    descripcion: "Tomar agua regularmente durante el día.",
    beneficio: "La hidratación mantiene la función cognitiva y energía."
  },
  {
    id: "vitd",
    titulo: "Exposición al sol (Vit D)",
    img: "img/sol.jpg",
    descripcion: "10–20 min de sol según tu piel, evitando horas pico.",
    beneficio: "Contribuye a la producción de vitamina D; consulta a tu médico."
  },
  {
    id: "control_vascular",
    titulo: "Control vascular",
    img: "img/medico.jpg",
    descripcion: "Medir presión, controlar diabetes y colesterol con tu doctor.",
    beneficio: "Controlar factores vasculares reduce riesgo de deterioro cognitivo."
  },
  {
    id: "no_fumar",
    titulo: "Evitar tabaco",
    img: "img/no-fumar.jpg",
    descripcion: "El tabaquismo aumenta el riesgo vascular; buscar ayuda para dejar.",
    beneficio: "Dejar de fumar mejora flujo sanguíneo cerebral y salud general."
  },
  {
    id: "audicion",
    titulo: "Revisar audición",
    img: "img/audicion.jpg",
    descripcion: "Realiza pruebas auditivas si percibes pérdida de audición.",
    beneficio: "Corregir pérdida auditiva protege contra aislamiento social."
  },
  {
    id: "meditacion",
    titulo: "Meditación/Respiración",
    img: "img/meditacion.jpg",
    descripcion: "10 minutos diarios de respiración o mindfulness.",
    beneficio: "Reduce estrés y mejora atención y memoria."
  },
  {
    id: "limitar_alcohol",
    titulo: "Limitar alcohol",
    img: "img/alcohol.jpg",
    descripcion: "Evitar consumo excesivo; beber con moderación si lo haces.",
    beneficio: "El consumo excesivo de alcohol perjudica la cognición."
  }
];

// -------------------- FUNCIONES PRINCIPALES --------------------

// Escapar caracteres para evitar XSS
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// Fecha y hora formateada
function ahora() {
  const d = new Date();
  return d.toLocaleString();
}

// Guardar en localStorage
function pushLocal(clave, dato, max = 200) {
  let arr = JSON.parse(localStorage.getItem(clave) || "[]");
  arr.unshift(dato);
  if (arr.length > max) arr = arr.slice(0, max);
  localStorage.setItem(clave, JSON.stringify(arr));
}

// Renderizar las actividades
function renderActividades() {
  const cont = document.getElementById("actividadesGrid");
  if (!cont) return;
  cont.innerHTML = "";
  actividadesCatalogo.forEach(act => {
    const card = document.createElement("article");
    card.className = "actividad-card";
    card.innerHTML = `
      <img src="${act.img}" alt="${escapeHtml(act.titulo)}" onerror="this.style.display='none'">
      <h4>${escapeHtml(act.titulo)}</h4>
      <p class="desc">${escapeHtml(act.descripcion)}</p>
      <p class="beneficio"><strong>Por qué ayuda:</strong> ${escapeHtml(act.beneficio)}</p>
      <div class="actividad-actions">
          <button class="btn-act" data-id="${act.id}">Marcar como hecho ✅</button>
          <button class="btn-det" data-id="${act.id}">Ver recomendación 📘</button>
      </div>
    `;
    cont.appendChild(card);
  });

  document.querySelectorAll(".btn-act").forEach(btn => {
    btn.addEventListener("click", () => marcarActividadHecha(btn.dataset.id));
  });
  document.querySelectorAll(".btn-det").forEach(btn => {
    btn.addEventListener("click", () => mostrarDetalleActividad(btn.dataset.id));
  });

  renderRegistroActividades();
}

// Marcar actividad como hecha
function marcarActividadHecha(id) {
  const act = actividadesCatalogo.find(a => a.id === id);
  if (!act) return;
  const registro = { id, titulo: act.titulo, fecha: ahora() };
  pushLocal("cognivita_actividades", registro, 200);

  const fb = document.getElementById("actividadFeedback");
  if (fb) {
    fb.innerHTML = `<div class="consejo-card">
      <strong>¡Bien hecho!</strong> Has marcado "${escapeHtml(act.titulo)}" 🎉
    </div>`;
    fb.style.display = "block";
    setTimeout(() => (fb.style.display = "none"), 3000);
  }

  renderRegistroActividades();
}

// Mostrar registro de actividades
function renderRegistroActividades() {
  const list = document.getElementById("registroList");
  if (!list) return;
  const data = JSON.parse(localStorage.getItem("cognivita_actividades") || "[]");
  list.innerHTML = "";
  data.slice(0, 10).forEach(r => {
    const li = document.createElement("li");
    li.textContent = `${r.titulo} — ${r.fecha}`;
    list.appendChild(li);
  });
}

// Ver detalle de recomendación
function mostrarDetalleActividad(id) {
  const act = actividadesCatalogo.find(a => a.id === id);
  if (!act) return;
  alert(`ℹ️ ${act.titulo}\n\n${act.beneficio}`);
}

// Iniciar al cargar la página
document.addEventListener("DOMContentLoaded", renderActividades);
