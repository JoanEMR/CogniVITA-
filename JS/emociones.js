/* main-fixed.js — Emociones + Actividades (corregido) */

/* -------------------- UTILIDADES -------------------- */
function pickRandom(arr){ return arr && arr.length ? arr[Math.floor(Math.random()*arr.length)] : null; }
function escapeHtml(text){ const d = document.createElement('div'); d.textContent = text; return d.innerHTML; }
function capitalize(s){ return String(s||'').replace(/_/g,' ').replace(/\b\w/g, c=>c.toUpperCase()); }

/* pushLocal: guarda arrays en localStorage (mantiene máximo) */
function pushLocal(key, obj, maxItems = 50){
    try{
    const raw = localStorage.getItem(key);
    const arr = raw ? JSON.parse(raw) : [];
    arr.unshift(obj);
    if(arr.length > maxItems) arr.length = maxItems;
    localStorage.setItem(key, JSON.stringify(arr));
    }catch(e){
    console.error("pushLocal error", e);
    }
}

/* -------------------- MENSAJES POR EMOCIÓN -------------------- */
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
  // ... las demás emociones (fuerza, vitalidad, ansiedad, dolor, falta_de, optimismo, motivacion, claridad, inspiracion, melancolia, tristeza, calma)
  // Para ahorrar espacio aquí, asume el resto están definidas igual que antes (copia desde tu archivo original).
};

/* -------------------- FUNCIONES EMOCIONES -------------------- */

function mostrarConsejoPorBoton(emocion){
    const lista = mensajesPorEmocion[emocion];
    return pickRandom(lista) || "Sigue cuidándote.";
}

/* guardarEnHistorial: guarda un registro con fecha, emociones y comentario */
function guardarEnHistorial(emociones, comentario){
    const obj = { fecha: new Date().toISOString(), emociones: emociones.slice(), comentario: comentario || "" };
    pushLocal("cognivita_emociones", obj, 200);
}

/* renderHistorialEmociones: muestra últimos 5 registros */
function renderHistorialEmociones(){
    const raw = localStorage.getItem("cognivita_emociones");
    const list = raw ? JSON.parse(raw) : [];
    const ul = document.getElementById("historialList");
    if(!ul) return;
    ul.innerHTML = "";
    list.slice(0,5).forEach(item=>{
    const li = document.createElement("li");
    const fecha = new Date(item.fecha).toLocaleString();
    li.innerHTML = `<strong>${fecha}</strong>: ${item.emociones.map(e=>capitalize(e)).join(", ")} ${item.comentario ? ` — "${escapeHtml(item.comentario)}"` : ""}`;
    ul.appendChild(li);
    });
}

/* limpiarSeleccion: quita selección visual y limpia comentario/consejo */
function limpiarSeleccion(){
    document.querySelectorAll(".emot.selected").forEach(b => b.classList.remove("selected"));
    const txt = document.getElementById("comentarioEmocion");
    if(txt) txt.value = "";
    const caja = document.getElementById("consejoBox");
    if(caja) caja.innerHTML = "";
}

/* registrarEmociones: lee seleccionadas, muestra mensajes y guarda historial */
function registrarEmociones(){
    const seleccionadas = Array.from(document.querySelectorAll(".emot.selected")).map(b => b.dataset.emocion).filter(Boolean);
    if(seleccionadas.length === 0){
    alert("Selecciona al menos una emoción.");
    return;
    }
    const comentario = (document.getElementById("comentarioEmocion") || {value:""}).value.trim();

  // construir mensajes combinados
    const mensajes = seleccionadas.map(e => `• <strong>${capitalize(e)}</strong>: ${escapeHtml(mostrarConsejoPorBoton(e))}`);

  // mostrar en caja de consejo como tarjeta
    const caja = document.getElementById("consejoBox");
    if(caja){
    caja.innerHTML = `
        <div class="consejo-card">
        <h3>Consejos rápidos</h3>
        <div class="consejos-list">${mensajes.join("<br>")}</div>
        ${comentario ? `<p class="user-comment">Tu comentario: "${escapeHtml(comentario)}"</p>` : ""}
        <p class="small">Registro guardado localmente.</p>
        </div>
    `;
    }

  // guardar e historial
    guardarEnHistorial(seleccionadas, comentario);
    renderHistorialEmociones();

  // opcional: no limpiar para que usuario vea lo que marcó; si quieres limpiar, descomenta:
  // limpiarSeleccion();
}

/* setupEmocionesUI: agrega event listeners a botones .emot y botones acciones */
function setupEmocionesUI(){
  // proteger si ya fue inicializado
    if(setupEmocionesUI._inited) return;
    setupEmocionesUI._inited = true;

  // toggles en cada botón de emoción
    document.querySelectorAll(".emot").forEach(btn=>{
    btn.addEventListener("click", (ev)=>{
      // toggle selected class
        btn.classList.toggle("selected");
      // (opcional) mostrar un consejo rápido al click individual (solo para feedback)
      // const c = mostrarConsejoPorBoton(btn.dataset.emocion);
      // const smallBox = document.getElementById("consejoBox");
      // if(smallBox) smallBox.innerHTML = `<div class="consejo-card"><div>${escapeHtml(c)}</div></div>`;
    });
    });

  // registrar y limpiar
    const btnRegistrar = document.getElementById("registrarEmocionesBtn");
    if(btnRegistrar) btnRegistrar.addEventListener("click", registrarEmociones);

    const btnLimpiar = document.getElementById("borrarSeleccionBtn");
    if(btnLimpiar) btnLimpiar.addEventListener("click", limpiarSeleccion);

  // render inicial historial
    renderHistorialEmociones();
}

/* -------------------- FUNCIONES ACTIVIDADES (si están en tu proyecto) -------------------- */
/* Si ya tienes renderActividades() en el otro bloque, no lo sobrescribo.
   Aquí solo me aseguro de llamarla si existe. */

/* -------------------- INICIALIZACIÓN AL CARGAR LA PÁGINA -------------------- */
document.addEventListener("DOMContentLoaded", ()=>{
    try{
    setupEmocionesUI();
    }catch(e){
    console.error("setupEmocionesUI error", e);
    }

  // si existe la función de actividades (renderActividades), la llamamos
    if(typeof renderActividades === "function"){
    try{ renderActividades(); }catch(e){ console.error("renderActividades error", e); }
    }
});
