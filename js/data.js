/* =========================================================
   CATÁLOGO DE EJERCICIOS
   ---------------------------------------------------------
   Para agregar un ejercicio, copia un objeto y cambia los datos.
   - musculos: ids de MUSCULOS (abajo)
   - equipo:   ids de EQUIPO
   - objetivo: ids de OBJETIVOS
   - gif:      ruta al GIF, p. ej. "gifs/chin-tuck.gif" (null = pendiente)
   ========================================================= */

const MUSCULOS = {
  "papada":              { nombre: "Papada y mentón",        detalle: "Suprahioideos y platisma",               vista: "frente" },
  "cuello-anterior":     { nombre: "Cuello anterior",        detalle: "Flexores cervicales profundos y ECM",    vista: "frente" },
  "pectoral":            { nombre: "Pectoral",               detalle: "Pectoral mayor y menor",                 vista: "frente" },
  "mandibula":           { nombre: "Mandíbula",              detalle: "Maseteros y línea mandibular",           vista: "frente" },
  "lengua":              { nombre: "Lengua y suelo de boca", detalle: "Musculatura de la lengua, milohioideo",  vista: "frente" },
  "cuello-posterior":    { nombre: "Cuello posterior",       detalle: "Extensores cervicales y suboccipitales", vista: "espalda" },
  "trapecio-superior":   { nombre: "Trapecio superior",      detalle: "Trapecio superior y elevador de la escápula", vista: "espalda" },
  "romboides":           { nombre: "Romboides",              detalle: "Romboides y trapecio medio (retractores de la escápula)",         vista: "espalda" },
  "trapecio-inferior":   { nombre: "Trapecio inferior",      detalle: "Depresores de la escápula",              vista: "espalda" },
  "deltoides-posterior": { nombre: "Deltoides posterior",    detalle: "Hombro trasero y rotadores externos",    vista: "espalda" },
  "dorsal":              { nombre: "Dorsal ancho",           detalle: "Espalda media y lateral",                vista: "espalda" },
  "erectores":           { nombre: "Erectores espinales",    detalle: "Columna torácica y lumbar",              vista: "espalda" }
};

const EQUIPO = {
  "ninguno":     "Sin equipo",
  "pared":       "Pared",
  "puerta":      "Marco de puerta",
  "banda":       "Banda elástica",
  "mancuernas":  "Mancuernas",
  "polea":       "Polea",
  "barra":       "Barra / mesa",
  "foam-roller": "Foam roller",
  "pelota":      "Pelota pequeña"
};

const OBJETIVOS = {
  "postura":     "Postura",
  "definicion":  "Definición",
  "hipertrofia": "Hipertrofia",
  "movilidad":   "Movilidad / estiramiento"
};

const NIVELES = { 1: "Básico", 2: "Intermedio", 3: "Avanzado" };

const EJERCICIOS = [
  /* ---------------- PAPADA Y MENTÓN ---------------- */
  {
    id: "beso-al-techo",
    nombre: "Beso al techo",
    musculos: ["papada", "cuello-anterior"],
    equipo: ["ninguno"],
    objetivo: ["definicion"],
    nivel: 1,
    resumen: "Estira y activa el platisma y la zona bajo el mentón.",
    pasos: [
      "Sentado derecho, inclina la cabeza hacia atrás mirando al techo.",
      "Frunce los labios como para dar un beso hacia arriba.",
      "Mantén 5–10 segundos y regresa."
    ],
    tip: "Hazlo despacio; si sientes molestia en la nuca, reduce el ángulo.",
    gif: "gifs/beso-al-techo.gif"
  },
  {
    id: "mewing",
    nombre: "Mewing (postura correcta de lengua)",
    musculos: ["lengua", "papada"],
    equipo: ["ninguno"],
    objetivo: ["definicion", "postura"],
    nivel: 1,
    resumen: "La base de todo: la lengua completa descansando en el paladar.",
    pasos: [
      "Labios cerrados, dientes apenas en contacto, respira por la nariz.",
      "Coloca TODA la lengua en el paladar, incluida la parte de atrás (di \"ng\" para encontrarla).",
      "Mantén una presión suave y constante; practícalo varias veces al día hasta que sea automático."
    ],
    tip: "Presión suave, no fuerza. El \"hard mewing\" (empujar fuerte) puede sobrecargar la mandíbula.",
    gif: null
  },
  {
    id: "deglucion-correcta",
    nombre: "Tragar con la lengua arriba",
    musculos: ["lengua", "papada"],
    equipo: ["ninguno"],
    objetivo: ["definicion", "postura"],
    nivel: 1,
    resumen: "Reeduca la forma de tragar para mantener el mewing todo el día.",
    pasos: [
      "Toma un sorbo pequeño de agua.",
      "Con los dientes juntos, sube la lengua al paladar y empuja el agua hacia atrás.",
      "Traga sin mover labios ni mejillas. Repite 10 veces."
    ],
    tip: "Si se te fruncen los labios o las mejillas, el trabajo lo está haciendo la cara y no la lengua.",
    gif: null
  },
  {
    id: "mewing-chin-tuck",
    nombre: "Mewing + chin tuck",
    musculos: ["lengua", "papada", "cuello-anterior"],
    equipo: ["ninguno"],
    objetivo: ["definicion", "postura"],
    nivel: 1,
    resumen: "Combina la postura de lengua con la retracción del cuello.",
    pasos: [
      "Activa el mewing: lengua completa en el paladar.",
      "Sin soltar la lengua, lleva la barbilla hacia atrás en línea recta.",
      "Mantén 10 segundos sintiendo la tensión bajo el mentón."
    ],
    tip: "Es la versión \"de escritorio\": hazla cada vez que te descubras con el cuello adelante.",
    gif: null
  },
  {
    id: "protrusion-mandibular",
    nombre: "Protrusión mandibular mirando arriba",
    musculos: ["papada", "mandibula", "cuello-anterior"],
    equipo: ["ninguno"],
    objetivo: ["definicion"],
    nivel: 1,
    resumen: "Lleva la mandíbula inferior al frente para trabajar toda la línea del mentón.",
    pasos: [
      "Inclina la cabeza hacia atrás mirando al techo.",
      "Empuja la mandíbula inferior hacia adelante, dientes de abajo por delante de los de arriba.",
      "Mantén 10 segundos sintiendo el estiramiento bajo la barbilla y relaja."
    ],
    tip: "Movimiento lento; si sientes chasquidos o dolor en la articulación, omítelo.",
    gif: null
  },
  {
    id: "vocales-o-e",
    nombre: "Vocales O – E exageradas",
    musculos: ["papada", "mandibula"],
    equipo: ["ninguno"],
    objetivo: ["definicion"],
    nivel: 1,
    resumen: "Gestos amplios que activan el platisma y la zona de la boca.",
    pasos: [
      "Cuello derecho, mirada al frente.",
      "Di \"O\" exagerada, labios redondos hacia afuera.",
      "Cambia a \"E\" exagerada, mostrando los dientes y tensando el cuello. Alterna 10–15 veces."
    ],
    tip: "En la \"E\" deberías ver cómo se marcan los cordones del cuello (platisma).",
    gif: null
  },
  {
    id: "estiramiento-platisma",
    nombre: "Estiramiento de platisma",
    musculos: ["papada", "cuello-anterior"],
    equipo: ["ninguno"],
    objetivo: ["definicion", "movilidad"],
    nivel: 1,
    resumen: "Estira y tonifica el músculo delgado que cubre el frente del cuello.",
    pasos: [
      "Mira hacia arriba en diagonal, hacia una esquina del techo.",
      "Saca el labio inferior hacia afuera y baja las comisuras de la boca.",
      "Mantén 10 segundos y cambia de lado."
    ],
    tip: "Hombros abajo y relajados durante todo el estiramiento.",
    gif: null
  },
  {
    id: "neck-curl",
    nombre: "Neck curl acostado",
    musculos: ["cuello-anterior", "papada"],
    equipo: ["ninguno"],
    objetivo: ["definicion", "hipertrofia"],
    nivel: 2,
    resumen: "Flexión de cuello completa para fortalecer el frente del cuello.",
    pasos: [
      "Acostado boca arriba en una banca o cama con la cabeza fuera del borde.",
      "Mete la barbilla primero y luego lleva el mentón hacia el pecho.",
      "Baja lento hasta la posición neutra (no dejes caer la cabeza)."
    ],
    tip: "Empieza con 10–15 repeticiones sin peso; el cuello progresa poco a poco.",
    gif: null
  },
  {
    id: "masticacion-firme",
    nombre: "Masticación de chicle firme",
    musculos: ["mandibula"],
    equipo: ["ninguno"],
    objetivo: ["definicion", "hipertrofia"],
    nivel: 1,
    resumen: "Trabaja los maseteros, que dan anchura a la línea mandibular.",
    pasos: [
      "Usa un chicle firme sin azúcar o de \"mastic\".",
      "Mastica alternando lados, con la lengua arriba y labios cerrados.",
      "Sesiones de 10–20 minutos, no todo el día."
    ],
    tip: "Si tienes molestias en la ATM (articulación de la mandíbula), sáltate este.",
    gif: null
  },
  {
    id: "lengua-afuera",
    nombre: "Lengua al techo",
    musculos: ["papada", "cuello-anterior"],
    equipo: ["ninguno"],
    objetivo: ["definicion"],
    nivel: 1,
    resumen: "Estira la zona submentoniana de forma intensa.",
    pasos: [
      "Mira hacia el techo.",
      "Saca la lengua estirándola hacia arriba, hacia la nariz.",
      "Mantén 10 segundos y relaja."
    ],
    tip: "Sentirás todo el frente del cuello trabajar.",
    gif: null
  },
  {
    id: "apertura-resistida",
    nombre: "Apertura de boca con resistencia",
    musculos: ["papada"],
    equipo: ["ninguno"],
    objetivo: ["definicion"],
    nivel: 1,
    resumen: "Los puños resisten mientras abres la boca: trabajo directo de suprahioideos.",
    pasos: [
      "Coloca los puños debajo del mentón.",
      "Intenta abrir la boca lentamente mientras los puños empujan hacia arriba.",
      "Mantén la tensión 5 segundos, relaja y repite."
    ],
    tip: "Sin dolor en la mandíbula; si truena o duele, omítelo.",
    gif: null
  },
  {
    id: "pelota-menton",
    nombre: "Pelota bajo el mentón",
    musculos: ["papada", "cuello-anterior"],
    equipo: ["pelota"],
    objetivo: ["definicion"],
    nivel: 1,
    resumen: "Aprieta una pelota pequeña con la barbilla contra el pecho.",
    pasos: [
      "Pon una pelota de 9–12 cm entre el mentón y el pecho.",
      "Aprieta la pelota bajando la barbilla.",
      "Haz pulsos o mantén 10 segundos."
    ],
    tip: "Una pelota de tenis o anti-estrés funciona.",
    gif: null
  },
  /* ---------------- CUELLO ADELANTADO ---------------- */
  {
    id: "chin-tuck",
    nombre: "Chin tuck (retracción cervical)",
    musculos: ["cuello-anterior", "cuello-posterior"],
    equipo: ["ninguno"],
    objetivo: ["postura"],
    nivel: 1,
    resumen: "El ejercicio base para regresar la cabeza sobre los hombros.",
    pasos: [
      "Siéntate o párate derecho, mirada al frente.",
      "Lleva la barbilla hacia atrás en línea recta, como si hicieras \"doble papada\" a propósito.",
      "Sientes estirar la nuca; mantén 3–5 segundos y suelta."
    ],
    tip: "No bajes la cabeza: el movimiento es horizontal, como un cajón que se cierra.",
    gif: "gifs/chin-tuck.gif"
  },
  {
    id: "chin-tuck-pared",
    nombre: "Chin tuck contra la pared",
    musculos: ["cuello-anterior", "cuello-posterior"],
    equipo: ["pared"],
    objetivo: ["postura"],
    nivel: 1,
    resumen: "La pared te da referencia para no hacer trampa con el movimiento.",
    pasos: [
      "Espalda, glúteos y talones contra la pared.",
      "Desliza la nuca hacia la pared metiendo la barbilla.",
      "Mantén 5 segundos sin despegar la cabeza de la pared."
    ],
    tip: "Si tu cabeza no toca la pared al inicio, ese es justo el hueco que quieres cerrar.",
    gif: null
  },
  {
    id: "chin-tuck-supino",
    nombre: "Chin tuck acostado con elevación",
    musculos: ["cuello-anterior"],
    equipo: ["ninguno"],
    objetivo: ["postura", "definicion"],
    nivel: 2,
    resumen: "Fortalece los flexores profundos del cuello contra la gravedad.",
    pasos: [
      "Acuéstate boca arriba con las rodillas flexionadas.",
      "Mete la barbilla y despega la cabeza 2–3 cm del piso.",
      "Mantén 5–10 segundos sin sacar la barbilla."
    ],
    tip: "Si tiembla la barbilla hacia afuera, baja y vuelve a empezar.",
    gif: null
  },
  {
    id: "retraccion-banda",
    nombre: "Retracción cervical con banda",
    musculos: ["cuello-anterior", "cuello-posterior"],
    equipo: ["banda"],
    objetivo: ["postura", "definicion"],
    nivel: 2,
    resumen: "El chin tuck con resistencia para progresar.",
    pasos: [
      "Pasa la banda por detrás de la cabeza y sujeta los extremos al frente.",
      "Empuja la cabeza hacia atrás contra la banda metiendo la barbilla.",
      "Regresa lento sin dejar que la banda te jale hacia adelante."
    ],
    tip: "Usa una banda ligera; el cuello responde mejor al control que a la carga.",
    gif: null
  },
  {
    id: "isometrico-cuello",
    nombre: "Isométrico de cuello con las manos",
    musculos: ["cuello-posterior", "cuello-anterior"],
    equipo: ["ninguno"],
    objetivo: ["postura", "definicion"],
    nivel: 1,
    resumen: "Fuerza sin movimiento en todas las direcciones.",
    pasos: [
      "Coloca las manos detrás de la cabeza.",
      "Empuja la cabeza hacia atrás mientras las manos resisten; nada se mueve.",
      "Mantén 8–10 segundos. Repite con la mano en la frente y a los lados."
    ],
    tip: "Empuja al 50–60 % de tu fuerza, no al máximo.",
    gif: null
  },
  {
    id: "estiramiento-trapecio",
    nombre: "Estiramiento de trapecio superior",
    musculos: ["trapecio-superior", "cuello-posterior"],
    equipo: ["ninguno"],
    objetivo: ["movilidad"],
    nivel: 1,
    resumen: "Libera la tensión del cuello y hombros de estar en la compu.",
    pasos: [
      "Sentado, sujeta el borde de la silla con la mano derecha.",
      "Inclina la oreja izquierda hacia el hombro izquierdo.",
      "Con la mano izquierda añade un poco de presión. 30 segundos por lado."
    ],
    tip: "Gira un poco la nariz hacia la axila para estirar el elevador de la escápula.",
    gif: null
  },
  {
    id: "chin-tuck-cuadrupedia",
    nombre: "Chin tuck en cuatro puntos",
    musculos: ["cuello-anterior", "cuello-posterior"],
    equipo: ["ninguno"],
    objetivo: ["postura"],
    nivel: 1,
    resumen: "La gravedad agrega resistencia a la retracción del cuello.",
    pasos: [
      "En cuatro puntos, cuello alineado con la espalda, mirada al piso.",
      "Deja caer suavemente la cabeza y luego súbela metiendo la barbilla hasta alinear.",
      "Mantén 5 segundos con la nuca larga."
    ],
    tip: "La nuca nunca sube más allá de la línea de la espalda.",
    gif: null
  },
  {
    id: "liberacion-suboccipital",
    nombre: "Liberación suboccipital con pelotas",
    musculos: ["cuello-posterior"],
    equipo: ["pelota"],
    objetivo: ["movilidad"],
    nivel: 1,
    resumen: "Afloja la base del cráneo, que se tensa con la cabeza adelantada.",
    pasos: [
      "Une dos pelotas de tenis con cinta (o en un calcetín).",
      "Acuéstate y colócalas en la base del cráneo, una a cada lado.",
      "Relájate 1–2 minutos haciendo pequeños \"sí\" con la cabeza."
    ],
    tip: "Debe sentirse como alivio, no como dolor punzante.",
    gif: null
  },
  /* ---------------- ESPALDA ALTA / HOMBROS ---------------- */
  {
    id: "wall-angels",
    nombre: "Wall angels (ángeles en la pared)",
    musculos: ["trapecio-inferior", "romboides", "deltoides-posterior"],
    equipo: ["pared"],
    objetivo: ["postura", "movilidad"],
    nivel: 1,
    resumen: "Abre el pecho y activa la espalda alta al mismo tiempo.",
    pasos: [
      "Espalda, cabeza y glúteos contra la pared.",
      "Brazos en \"W\" con codos y dorso de las manos tocando la pared.",
      "Sube los brazos a \"Y\" deslizando, sin despegarlos, y regresa."
    ],
    tip: "Si la zona lumbar se arquea, da un paso adelante con los pies.",
    gif: "gifs/wall-angels.gif"
  },
  {
    id: "ytw",
    nombre: "Y-T-W boca abajo",
    musculos: ["trapecio-inferior", "romboides", "deltoides-posterior"],
    equipo: ["ninguno", "mancuernas"],
    objetivo: ["postura", "definicion"],
    nivel: 2,
    resumen: "Tres posiciones que despiertan toda la espalda alta.",
    pasos: [
      "Acostado boca abajo, frente apoyada en una toalla.",
      "Eleva los brazos en forma de Y, luego T, luego W, pulgares arriba.",
      "Mantén 2 segundos arriba en cada letra."
    ],
    tip: "Sin peso al principio; luego mancuernas de 0.5–2 kg.",
    gif: null
  },
  {
    id: "prone-cobra",
    nombre: "Cobra prona",
    musculos: ["erectores", "trapecio-inferior", "romboides", "cuello-posterior"],
    equipo: ["ninguno"],
    objetivo: ["postura"],
    nivel: 1,
    resumen: "Contrarresta directamente la postura encorvada.",
    pasos: [
      "Boca abajo, brazos a los lados con palmas al piso.",
      "Eleva pecho y brazos, junta escápulas y gira pulgares hacia afuera.",
      "Barbilla metida mirando al piso. Mantén 10–20 segundos."
    ],
    tip: "No eches la cabeza hacia atrás: el cuello sigue la línea de la columna.",
    gif: null
  },
  {
    id: "squeeze-escapular",
    nombre: "Apretón escapular",
    musculos: ["romboides", "trapecio-inferior"],
    equipo: ["ninguno"],
    objetivo: ["postura"],
    nivel: 1,
    resumen: "Ideal para hacerlo en la silla entre pendientes.",
    pasos: [
      "Siéntate derecho con los brazos relajados.",
      "Junta los omóplatos hacia atrás y abajo, como guardando un lápiz entre ellos.",
      "Mantén 5 segundos y suelta."
    ],
    tip: "Hombros lejos de las orejas durante todo el movimiento.",
    gif: null
  },
  {
    id: "band-pull-apart",
    nombre: "Band pull-apart",
    musculos: ["deltoides-posterior", "romboides"],
    equipo: ["banda"],
    objetivo: ["postura", "definicion"],
    nivel: 1,
    resumen: "Rápido, sencillo y muy efectivo para hombros redondeados.",
    pasos: [
      "Sujeta la banda frente a ti a la altura del pecho, brazos extendidos.",
      "Separa las manos llevando la banda hacia el pecho.",
      "Junta escápulas al final y regresa controlando."
    ],
    tip: "Agarre más cerrado = más difícil.",
    gif: null
  },
  {
    id: "face-pull",
    nombre: "Face pull",
    musculos: ["deltoides-posterior", "romboides", "trapecio-inferior"],
    equipo: ["banda", "polea"],
    objetivo: ["postura", "hipertrofia"],
    nivel: 2,
    resumen: "El rey de los ejercicios de postura en el gimnasio.",
    pasos: [
      "Banda o cuerda de polea a la altura de la cara.",
      "Jala hacia la frente separando las manos, codos altos.",
      "Termina con los puños a los lados de las orejas, rotando hacia afuera."
    ],
    tip: "Piensa en \"hacer doble bíceps\" al final del jalón.",
    gif: null
  },
  {
    id: "remo-mancuerna",
    nombre: "Remo con mancuerna a una mano",
    musculos: ["dorsal", "romboides", "deltoides-posterior"],
    equipo: ["mancuernas"],
    objetivo: ["hipertrofia", "postura"],
    nivel: 2,
    resumen: "Construye la espalda que sostiene los hombros atrás.",
    pasos: [
      "Rodilla y mano del mismo lado en una banca, espalda plana.",
      "Jala la mancuerna hacia la cadera, codo pegado.",
      "Junta la escápula arriba y baja lento."
    ],
    tip: "Cuello neutro, mirada al piso un poco adelante.",
    gif: null
  },
  {
    id: "remo-invertido",
    nombre: "Remo invertido",
    musculos: ["romboides", "dorsal", "deltoides-posterior"],
    equipo: ["barra"],
    objetivo: ["hipertrofia", "postura"],
    nivel: 2,
    resumen: "Con tu peso corporal, debajo de una barra o mesa firme.",
    pasos: [
      "Cuélgate de la barra con el cuerpo recto como tabla.",
      "Jala el pecho hacia la barra juntando escápulas.",
      "Baja controlado hasta extender los brazos."
    ],
    tip: "Más vertical = más fácil. Más horizontal = más difícil.",
    gif: null
  },
  {
    id: "reverse-fly",
    nombre: "Pájaros con mancuernas",
    musculos: ["deltoides-posterior", "romboides", "trapecio-inferior"],
    equipo: ["mancuernas"],
    objetivo: ["hipertrofia", "postura"],
    nivel: 2,
    resumen: "Aperturas inclinadas para el hombro trasero y la espalda alta.",
    pasos: [
      "Inclina el torso casi paralelo al piso, espalda plana, mancuernas colgando.",
      "Abre los brazos hacia los lados con codos ligeramente flexionados.",
      "Junta escápulas arriba y baja lento."
    ],
    tip: "Peso ligero; si balanceas el cuerpo, baja el peso.",
    gif: null
  },
  {
    id: "remo-banda",
    nombre: "Remo sentado con banda",
    musculos: ["romboides", "dorsal", "deltoides-posterior"],
    equipo: ["banda"],
    objetivo: ["postura", "hipertrofia"],
    nivel: 1,
    resumen: "El remo más práctico para hacer en casa.",
    pasos: [
      "Sentado con piernas estiradas, banda alrededor de los pies.",
      "Jala los extremos hacia el abdomen, codos pegados al cuerpo.",
      "Pecho arriba y escápulas juntas al final; regresa controlando."
    ],
    tip: "Mantén la barbilla metida: no adelantes la cabeza al jalar.",
    gif: null
  },
  /* ---------------- MOVILIDAD TORÁCICA ---------------- */
  {
    id: "estiramiento-pectoral",
    nombre: "Estiramiento de pectoral en puerta",
    musculos: ["pectoral"],
    equipo: ["puerta"],
    objetivo: ["movilidad", "postura"],
    nivel: 1,
    resumen: "Un pecho tenso jala los hombros hacia adelante.",
    pasos: [
      "Antebrazo en el marco de la puerta, codo a la altura del hombro.",
      "Da un paso adelante hasta sentir el estiramiento en el pecho.",
      "Mantén 30 segundos por lado."
    ],
    tip: "Codo más alto estira la parte baja del pectoral; más bajo, la alta.",
    gif: null
  },
  {
    id: "extension-foam",
    nombre: "Extensión torácica en foam roller",
    musculos: ["erectores"],
    equipo: ["foam-roller"],
    objetivo: ["movilidad", "postura"],
    nivel: 1,
    resumen: "Desbloquea la parte media de la espalda que se encorva.",
    pasos: [
      "Rodillo debajo de la espalda media, manos detrás de la cabeza.",
      "Extiende la espalda sobre el rodillo dejando caer la cadera.",
      "Avanza el rodillo un par de centímetros y repite."
    ],
    tip: "Solo zona torácica: no lo pongas en la zona lumbar.",
    gif: null
  },
  {
    id: "libro-abierto",
    nombre: "Libro abierto (rotación torácica)",
    musculos: ["pectoral", "erectores"],
    equipo: ["ninguno"],
    objetivo: ["movilidad", "postura"],
    nivel: 1,
    resumen: "Abre el pecho y devuelve la rotación a la espalda alta.",
    pasos: [
      "Acostado de lado, rodillas flexionadas a 90°, brazos juntos al frente.",
      "Abre el brazo de arriba hacia el otro lado siguiéndolo con la mirada.",
      "Mantén 3 segundos y regresa. 8–10 por lado."
    ],
    tip: "Las rodillas no se separan: la rotación viene de la espalda alta.",
    gif: null
  }
];
