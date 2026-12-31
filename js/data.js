/* =========================================================
   CATÁLOGO DEFINITIVO DE EJERCICIOS (CASA Y OFICINA)
   ---------------------------------------------------------
   Convención anatómica:
   - musculos[0] es SIEMPRE el músculo protagonista único
     (el que se iluminará en el futuro GIF).
   - musculos[1..] son sinergistas secundarios para filtrado.
   - gif: ruta al GIF cuando esté producido (null = pendiente).
   ========================================================= */

const MUSCULOS = {
  /* Frente */
  "lengua":              { nombre: "Lengua",                     detalle: "Musculatura lingual intrínseca y extrínseca",            vista: "frente" },
  "papada":              { nombre: "Suprahioideos (papada)",     detalle: "Milohioideo, digástrico y genihioideo (suelo de boca)",  vista: "frente" },
  "platisma":            { nombre: "Platisma",                   detalle: "Lámina muscular superficial del frente del cuello",      vista: "frente" },
  "flexores-profundos":  { nombre: "Flexores cervicales",        detalle: "Longus colli y longus capitis (profundos del cuello)",   vista: "frente" },
  "pectoral":            { nombre: "Pectoral",                   detalle: "Pectoral menor y mayor",                                 vista: "frente" },
  "serrato":             { nombre: "Serrato anterior",           detalle: "Estabilizador lateral de la escápula sobre costillas",   vista: "frente" },

  /* Espalda */
  "suboccipitales":      { nombre: "Suboccipitales",             detalle: "Músculos cortos en la base del cráneo",                  vista: "espalda" },
  "trapecio-superior":   { nombre: "Trapecio sup. y elevador",   detalle: "Trapecio superior y elevador de la escápula",            vista: "espalda" },
  "deltoides-posterior": { nombre: "Hombro post. y rotadores",   detalle: "Deltoides posterior, infraespinoso y redondo menor",     vista: "espalda" },
  "romboides":           { nombre: "Romboides y trapecio medio", detalle: "Retractores que juntan los omóplatos",                   vista: "espalda" },
  "trapecio-inferior":   { nombre: "Trapecio inferior",          detalle: "Depresor y rotador ascendente de la escápula",           vista: "espalda" },
  "dorsal":              { nombre: "Dorsal ancho",               detalle: "Espalda media y lateral",                                vista: "espalda" },
  "erectores":           { nombre: "Columna torácica",           detalle: "Extensores y rotadores dorsales",                        vista: "espalda" }
};

const EQUIPO = {
  "ninguno":     "Sin equipo",
  "pared":       "Pared",
  "puerta":      "Marco de puerta",
  "silla":       "Silla",
  "banda":       "Banda elástica",
  "mancuernas":  "Mancuernas",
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
  /* ========================================================
     1A · SUPRAHIOIDEOS / SUELO DEL MENTÓN (RESPALDO EMG)
     ======================================================== */
  {
    id: "empuje-submandibular",
    nombre: "Empuje submandibular isométrico",
    musculos: ["papada"],
    equipo: ["ninguno"],
    objetivo: ["definicion", "postura"],
    nivel: 1,
    resumen: "Contracción directa del suelo bajo la barbilla sin tensar los lados del cuello.",
    pasos: [
      "Siéntate derecho mirando al frente y coloca dos dedos o el pulgar justo en la zona blanda debajo del mentón.",
      "Sin doblar el cuello ni bajar la cabeza, empuja ese suelo muscular hacia abajo contra tus dedos (empujando con la base de la lengua).",
      "Mantén la tensión firme 8–10 segundos y relaja."
    ],
    tip: "En estudios EMG logra la mayor activación selectiva de suprahioideos sin sobrecargar el esternocleidomastoideo.",
    gif: null
  },
  {
    id: "apertura-resistida",
    nombre: "Apertura mandibular con resistencia (JOAR)",
    musculos: ["papada"],
    equipo: ["ninguno"],
    objetivo: ["definicion", "hipertrofia"],
    nivel: 1,
    resumen: "Trabajo directo del digástrico anterior y milohioideo resistiendo con tus puños.",
    pasos: [
      "Apoya los puños o pulgares juntos justo debajo de la punta del mentón.",
      "Intenta abrir la boca despacio mientras tus manos ofrecen resistencia firme hacia arriba.",
      "Sostén la contracción 5–8 segundos sin dolor articular y suelta lento."
    ],
    tip: "Usa una fuerza moderada y controlada; si la articulación de la mandíbula truena o molesta, reduce la presión.",
    gif: null
  },
  {
    id: "pelota-menton",
    nombre: "CTAR · Pelota bajo el mentón",
    musculos: ["papada", "flexores-profundos"],
    equipo: ["pelota"],
    objetivo: ["definicion", "hipertrofia"],
    nivel: 1,
    resumen: "Protocolo clínico (Chin Tuck Against Resistance) para fortalecer el piso submentoniano.",
    pasos: [
      "Sentado con la espalda recta, coloca una pelota blanda de 10–12 cm entre el mentón y la parte alta del pecho.",
      "Mete y baja la barbilla aplastando la pelota con fuerza controlada.",
      "Puedes alternar repeticiones lentas o sostener 10 segundos apretando."
    ],
    tip: "No encorves los hombros hacia adelante para aplastarla: el movimiento nace debajo del mentón.",
    gif: null
  },
  {
    id: "maniobra-shaker",
    nombre: "Maniobra de Shaker (elevación supina)",
    musculos: ["papada", "flexores-profundos"],
    equipo: ["ninguno"],
    objetivo: ["definicion", "hipertrofia"],
    nivel: 2,
    resumen: "Fortalecimiento intenso contra gravedad de toda la cadena anterior bajo la mandíbula.",
    pasos: [
      "Acuéstate boca arriba en el suelo sin almohada, brazos relajados a los lados.",
      "Sin despegar los hombros del piso, levanta únicamente la cabeza hasta poder mirarte las puntas de los pies.",
      "Sostén entre 10 y 30 segundos (o haz repeticiones lentas) y baja con control."
    ],
    tip: "Mantén los labios cerrados mientras sostienes arriba para concentrar el trabajo bajo el mentón.",
    gif: null
  },

  /* ========================================================
     1B · POSTURA LINGUAL CLÍNICA (TERAPIA MIOFUNCIONAL / MEWING)
     ======================================================== */
  {
    id: "ventosa-lingual",
    nombre: "Ventosa lingual al paladar (suction hold)",
    musculos: ["lengua", "papada"],
    equipo: ["ninguno"],
    objetivo: ["postura", "definicion"],
    nivel: 1,
    resumen: "La postura de reposo real: toda la lengua adherida por vacío al techo de la boca.",
    pasos: [
      "Adhiere toda la lengua contra el paladar creando succión, justo como el instante previo a hacer un chasquido.",
      "Cierra los labios sin apretar los dientes y respira exclusivamente por la nariz.",
      "Observa de perfil cómo sube de inmediato el tejido bajo la barbilla; sostén 15–30 segundos."
    ],
    tip: "La succión sostiene la lengua sin esfuerzo bruto; evita empujar los dientes frontales.",
    gif: null
  },
  {
    id: "presion-lingual-ng",
    nombre: "Presión lingual posterior (sonido \"NG\")",
    musculos: ["lengua", "papada"],
    equipo: ["ninguno"],
    objetivo: ["definicion", "postura"],
    nivel: 1,
    resumen: "Activa el tercio posterior de la lengua, el punto que realmente eleva la papada.",
    pasos: [
      "Pronuncia una palabra terminada en \"ng\" (como \"mango\") y quédate congelado en ese sonido final.",
      "Siente cómo la parte trasera de la lengua sella contra el paladar; ahora suma la punta justo detrás de las encías superiores.",
      "Presiona firme hacia arriba durante 5–10 segundos sin apretar las muelas."
    ],
    tip: "Subir solo la punta de la lengua no cambia el perfil; el tercio posterior es el que levanta el hueso hioides.",
    gif: null
  },
  {
    id: "barrido-palatal",
    nombre: "Barrido palatal (tongue slide)",
    musculos: ["lengua"],
    equipo: ["ninguno"],
    objetivo: ["movilidad", "postura"],
    nivel: 1,
    resumen: "Gana movilidad y control neuromuscular a lo largo de todo el paladar.",
    pasos: [
      "Coloca la punta de la lengua en la rugosidad justo detrás de los dientes superiores (\"el punto\").",
      "Con la boca entreabierta y sin mover la mandíbula, desliza la punta lentamente hacia atrás pintando todo el paladar.",
      "Regresa al punto inicial y repite con fluidez."
    ],
    tip: "Puedes apoyar un dedo suave en el mentón para asegurarte de que la mandíbula no se mueva.",
    gif: null
  },
  {
    id: "deglucion-4s",
    nombre: "Deglución 4S con lengua arriba",
    musculos: ["lengua", "papada"],
    equipo: ["ninguno"],
    objetivo: ["postura", "definicion"],
    nivel: 1,
    resumen: "Reeduca el acto de tragar para automatizar la lengua alta durante todo el día.",
    pasos: [
      "Coloca la punta en el punto detrás de los incisivos superiores sin tocar los dientes (Spot).",
      "Junta saliva o un sorbo mínimo de agua, junta suavemente las muelas y aplasta toda la lengua contra el paladar (Squeeze).",
      "Traga empujando hacia el techo de la boca sin hacer ninguna mueca con labios ni mejillas."
    ],
    tip: "Frente a un espejo, la cara debe verse completamente quieta al tragar.",
    gif: null
  },
  {
    id: "ventosa-chin-tuck",
    nombre: "Combo de escritorio · Ventosa lingual + chin tuck",
    musculos: ["papada", "lengua", "flexores-profundos"],
    equipo: ["ninguno"],
    objetivo: ["postura", "definicion"],
    nivel: 1,
    resumen: "Une lengua en el paladar y retracción cervical en un solo gesto frente al monitor.",
    pasos: [
      "Crea primero la ventosa lingual completa contra el paladar con labios cerrados.",
      "Sin perder esa succión, desliza la cabeza horizontalmente hacia atrás alineando orejas con hombros.",
      "Mantén 8–10 segundos respirando suave por la nariz."
    ],
    tip: "Es el mejor recordatorio postural cada vez que notes que te acercaste a la pantalla.",
    gif: null
  },

  /* ========================================================
     1C · PLATISMA Y CADENA ANTERIOR SUPERFICIAL
     ======================================================== */
  {
    id: "estiramiento-platisma",
    nombre: "Estiramiento de platisma",
    musculos: ["platisma"],
    equipo: ["ninguno"],
    objetivo: ["movilidad", "definicion"],
    nivel: 1,
    resumen: "Estira la lámina muscular superficial del cuello tras horas mirando hacia abajo.",
    pasos: [
      "Pon tus manos cruzadas sobre las clavículas y tira suavemente la piel hacia abajo para anclarla.",
      "Eleva el mentón mirando hacia arriba (o ligeramente en diagonal) y proyecta un poco el labio inferior sobre el superior.",
      "Mantén 10–15 segundos sintiendo el estiramiento superficial en todo el frente del cuello."
    ],
    tip: "No dejes caer la cabeza bruscamente hacia atrás: alarga el cuello hacia el techo.",
    gif: null
  },
  {
    id: "beso-al-techo",
    nombre: "Beso al techo",
    musculos: ["platisma", "papada"],
    equipo: ["ninguno"],
    objetivo: ["definicion", "movilidad"],
    nivel: 1,
    resumen: "Tensa y estira de forma activa la piel y musculatura superficial bajo el mentón.",
    pasos: [
      "Sentado derecho con hombros bajos, inclina la mirada suavemente hacia el techo.",
      "Frunce y proyecta los labios hacia arriba como si quisieras alcanzar el techo.",
      "Mantén la tensión 5–8 segundos y vuelve despacio al centro."
    ],
    tip: "Si sientes compresión en la nuca, inclina menos la cabeza y enfócate en proyectar los labios.",
    gif: null
  },

  /* ========================================================
     2A · CUELLO ADELANTADO (FLEXORES CERVICALES PROFUNDOS)
     ======================================================== */
  {
    id: "flexion-craneocervical",
    nombre: "Flexión craneocervical supina (\"micro-sí\")",
    musculos: ["flexores-profundos"],
    equipo: ["ninguno"],
    objetivo: ["postura"],
    nivel: 1,
    resumen: "El estándar clínico para despertar los flexores profundos sin tensar el cuello superficial.",
    pasos: [
      "Acuéstate boca arriba con rodillas flexionadas y una toalla pequeña enrollada bajo la curva del cuello.",
      "Haz un gesto milimétrico de decir \"sí\", deslizando la nuca para presionar suavemente la toalla sin levantar la cabeza.",
      "Toca los lados del cuello con tus dedos: deben seguir blandos mientras sostienes 10 segundos."
    ],
    tip: "Es un movimiento sutil de precisión, no de fuerza bruta.",
    gif: null
  },
  {
    id: "chin-tuck",
    nombre: "Chin tuck axial (retracción cervical)",
    musculos: ["flexores-profundos", "suboccipitales"],
    equipo: ["ninguno"],
    objetivo: ["postura"],
    nivel: 1,
    resumen: "El movimiento base para devolver el cráneo encima de la línea de los hombros.",
    pasos: [
      "Sentado o de pie con el pecho abierto, fija la vista en un punto horizontal frente a ti.",
      "Desliza la cabeza hacia atrás en línea recta, como un cajón que se cierra.",
      "Siente cómo se alarga la nuca durante 5 segundos y regresa suave."
    ],
    tip: "La nariz no apunta al suelo ni al techo: viaja en un riel horizontal.",
    gif: null
  },
  {
    id: "chin-tuck-pared",
    nombre: "Chin tuck contra la pared",
    musculos: ["flexores-profundos", "suboccipitales"],
    equipo: ["pared"],
    objetivo: ["postura"],
    nivel: 1,
    resumen: "Usa la pared como referencia real de alineación entre sacro, espalda alta y cráneo.",
    pasos: [
      "Apoya glúteos y omóplatos en la pared, con los talones a unos 10 cm de distancia.",
      "Lleva la parte posterior de la cabeza a tocar la pared metiendo la barbilla sin levantar la mirada.",
      "Presiona suavemente la nuca contra la pared 5–8 segundos y relaja."
    ],
    tip: "Si al tocar la pared tu mirada se va al techo, coloca una toalla doblada detrás de la cabeza hasta ganar movilidad.",
    gif: null
  },
  {
    id: "chin-tuck-supino",
    nombre: "Chin tuck acostado con micro-elevación",
    musculos: ["flexores-profundos"],
    equipo: ["ninguno"],
    objetivo: ["postura", "definicion"],
    nivel: 2,
    resumen: "Progresión contra gravedad para ganar resistencia en los flexores profundos.",
    pasos: [
      "Boca arriba en el suelo, primero mete la barbilla haciendo el \"micro-sí\".",
      "Sin perder esa posición recogida, despega la cabeza apenas 1–2 cm del suelo (que pase una hoja de papel).",
      "Mantén de 5 a 10 segundos; si la barbilla empieza a salirse hacia adelante, baja y descansa."
    ],
    tip: "La calidad manda: en cuanto el mentón se proyecta al techo, dejaron de mandar los flexores profundos.",
    gif: null
  },
  {
    id: "chin-tuck-cuadrupedia",
    nombre: "Chin tuck en cuatro puntos",
    musculos: ["flexores-profundos", "trapecio-superior"],
    equipo: ["ninguno"],
    objetivo: ["postura"],
    nivel: 1,
    resumen: "Entrena la retracción del cuello contra la gravedad con la columna descargada.",
    pasos: [
      "En cuatro apoyos (manos bajo hombros, rodillas bajo caderas), mirada hacia el suelo entre las manos.",
      "Deja que la cabeza baje un poco hacia el piso y luego retráela hacia el techo metiendo el mentón hasta alinear con la espalda.",
      "Sostén 5 segundos sintiendo la nuca larga y paralela al piso."
    ],
    tip: "Empuja el suelo con las manos para que los hombros no se hundan.",
    gif: null
  },
  {
    id: "retraccion-banda",
    nombre: "Retracción cervical con banda",
    musculos: ["flexores-profundos"],
    equipo: ["banda"],
    objetivo: ["postura", "hipertrofia"],
    nivel: 2,
    resumen: "Añade resistencia elástica horizontal al chin tuck para fortalecer el sostén del cuello.",
    pasos: [
      "Pasa una banda elástica ancha por detrás del cráneo (no en el cuello) y estira las manos hacia adelante.",
      "Desliza la cabeza hacia atrás contra la tensión de la banda metiendo la barbilla.",
      "Pausa 3 segundos atrás y regresa lento sin dejar que la banda te tire de golpe."
    ],
    tip: "Usa tensión ligera a media: buscamos resistencia postural limpia.",
    gif: null
  },

  /* ========================================================
     2B · LIBERAR LO ACORTADO (PECHO Y NUCA)
     ======================================================== */
  {
    id: "estiramiento-pectoral",
    nombre: "Estiramiento de pectoral menor en puerta",
    musculos: ["pectoral"],
    equipo: ["puerta"],
    objetivo: ["movilidad", "postura"],
    nivel: 1,
    resumen: "Abre el pectoral menor, responsable directo de volcar los hombros hacia adelante.",
    pasos: [
      "Apoya los antebrazos en el marco de una puerta con los codos un poco por encima de la altura de los hombros (en \"V\").",
      "Da un paso suave al frente manteniendo las costillas bajas y la barbilla recogida.",
      "Respira profundo 30 segundos sintiendo cómo se abre el frente del pecho y el hombro."
    ],
    tip: "Colocar el codo ligeramente más alto que 90° aísla mucho mejor el pectoral menor.",
    gif: null
  },
  {
    id: "estiramiento-elevador",
    nombre: "Estiramiento de elevador de la escápula",
    musculos: ["trapecio-superior"],
    equipo: ["ninguno"],
    objetivo: ["movilidad", "postura"],
    nivel: 1,
    resumen: "Descomprime el músculo que va del cuello al omóplato, típico dolor de computadora.",
    pasos: [
      "Sentado, sujeta el asiento de la silla con una mano para anclar ese hombro abajo.",
      "Gira la cabeza 45° hacia el lado opuesto y baja la mirada como si quisieras oler tu propia axila.",
      "Con la mano libre guía suavemente la coronilla durante 25–30 segundos por lado."
    ],
    tip: "Sentirás el tirón justo en el ángulo entre la nuca y la esquina interna del omóplato.",
    gif: null
  },
  {
    id: "estiramiento-trapecio",
    nombre: "Estiramiento de trapecio superior",
    musculos: ["trapecio-superior"],
    equipo: ["ninguno"],
    objetivo: ["movilidad"],
    nivel: 1,
    resumen: "Descarga la tensión lateral acumulada por encoger los hombros al teclear.",
    pasos: [
      "Ancla una mano debajo del asiento o detrás de la espalda baja.",
      "Inclina la oreja contraria directamente hacia el hombro opuesto sin girar la nariz.",
      "Mantén 30 segundos respirando lento y cambia de lado."
    ],
    tip: "No hace falta jalar fuerte la cabeza; el secreto es bajar activamente el hombro que estira.",
    gif: null
  },
  {
    id: "liberacion-suboccipital",
    nombre: "Liberación suboccipital con pelotas",
    musculos: ["suboccipitales"],
    equipo: ["pelota"],
    objetivo: ["movilidad", "postura"],
    nivel: 1,
    resumen: "Suelta la bisagra alta de la nuca, que queda acortada cuando el cuello va adelante.",
    pasos: [
      "Mete dos pelotas de tenis dentro de un calcetín y haz un nudo ajustado para que queden juntas.",
      "Acuéstate boca arriba apoyando justo el escalón en la base del cráneo sobre las dos pelotas.",
      "Relaja el peso de la cabeza 1–2 minutos haciendo micro-asentimientos muy suaves."
    ],
    tip: "Colócalas en el borde muscular bajo el cráneo, nunca sobre las vértebras medias del cuello.",
    gif: null
  },

  /* ========================================================
     2C · ESPALDA ALTA Y ESTABILIZADORES ESCAPULARES
     ======================================================== */
  {
    id: "serratus-wall-slide",
    nombre: "Serratus wall slide (antebrazos en pared)",
    musculos: ["serrato", "trapecio-inferior"],
    equipo: ["pared"],
    objetivo: ["postura"],
    nivel: 1,
    resumen: "Activa el serrato anterior para pegar los omóplatos a las costillas e inclinarlos atrás.",
    pasos: [
      "Párate de frente a la pared y apoya ambos antebrazos paralelos a la anchura de los hombros.",
      "Empuja suavemente la pared con los codos separando el pecho de ella y mete la barbilla.",
      "Manteniendo ese empuje constante, desliza los antebrazos hacia arriba en ligera \"V\" y regresa lento."
    ],
    tip: "Mantén el abdomen firme para no arquear la cintura al subir los brazos.",
    gif: null
  },
  {
    id: "push-up-plus",
    nombre: "Push-up plus (pared o suelo)",
    musculos: ["serrato"],
    equipo: ["pared", "ninguno"],
    objetivo: ["postura", "definicion"],
    nivel: 1,
    resumen: "Aísla el empuje escapular final que evita los omóplatos alados y hombros caídos.",
    pasos: [
      "Con manos apoyadas en la pared (básico) o en plancha en el piso (intermedio), mantén los codos totalmente extendidos.",
      "Deja que el pecho se acerque un poco juntando omóplatos y luego empuja \"un extra\" separándolos al máximo.",
      "Sostén 2 segundos en el punto de máximo empuje manteniendo el cuello alineado."
    ],
    tip: "Los codos no se doblan: todo el recorrido ocurre en los omóplatos abrazando las costillas.",
    gif: null
  },
  {
    id: "wall-angels",
    nombre: "Wall angels (ángeles en la pared)",
    musculos: ["trapecio-inferior", "romboides", "pectoral"],
    equipo: ["pared"],
    objetivo: ["postura", "movilidad"],
    nivel: 1,
    resumen: "Abre el pecho y enseña a la espalda alta a sostener los brazos atrás.",
    pasos: [
      "Apoya glúteos, espalda media y nuca (en ligero chin tuck) contra la pared.",
      "Coloca brazos en \"W\" tratando de apoyar codos y muñecas sin arquear la espalda baja.",
      "Desliza lento hacia arriba formando una \"Y\" hasta donde mantengas el control y vuelve a \"W\"."
    ],
    tip: "Adelanta los pies un paso y flexiona un poco las rodillas para pegar fácil la zona lumbar.",
    gif: null
  },
  {
    id: "elevacion-y",
    nombre: "Elevación prona en Y",
    musculos: ["trapecio-inferior"],
    equipo: ["ninguno", "mancuernas"],
    objetivo: ["postura", "definicion"],
    nivel: 2,
    resumen: "Aísla el trapecio inferior, el músculo clave para bajar y anclar los hombros atrás.",
    pasos: [
      "Acostado boca abajo (frente apoyada en una toalla enrollada), estira los brazos en diagonal a 135° formando una \"Y\", pulgares al techo.",
      "Aleja primero los hombros de las orejas y luego despega los brazos del suelo.",
      "Pausa 2 segundos arriba sintiendo el trabajo debajo de los omóplatos y baja lento."
    ],
    tip: "Si usas mancuernas, que sean mínimas (0.5 a 1.5 kg); si pones mucho peso toma el mando el trapecio superior.",
    gif: null
  },
  {
    id: "elevacion-t",
    nombre: "Elevación prona en T",
    musculos: ["romboides"],
    equipo: ["ninguno", "mancuernas"],
    objetivo: ["postura", "definicion"],
    nivel: 1,
    resumen: "Trabajo puro de romboides y trapecio medio para cerrar los omóplatos.",
    pasos: [
      "Boca abajo con la frente sobre una toalla, abre los brazos rectos a 90° a los lados en forma de \"T\", pulgares apuntando arriba.",
      "Junta los omóplatos hacia la columna elevando los brazos hasta la línea del torso.",
      "Mantén 2 segundos arriba sin encoger el cuello y desciende controlado."
    ],
    tip: "Piensa en abrir los brazos lejos hacia las paredes laterales además de subirlos.",
    gif: null
  },
  {
    id: "rotacion-w",
    nombre: "Rotación prona en W",
    musculos: ["deltoides-posterior", "trapecio-inferior"],
    equipo: ["ninguno", "mancuernas"],
    objetivo: ["postura", "definicion"],
    nivel: 1,
    resumen: "Despierta los rotadores externos del hombro para revertir los hombros cerrados.",
    pasos: [
      "Boca abajo con codos doblados a los lados formando una \"W\" y barbilla recogida.",
      "Eleva codos y muñecas llevando las manos más arriba que los codos (rotación externa).",
      "Sostén 2–3 segundos sintiendo la parte trasera de los hombros y baja despacio."
    ],
    tip: "Las muñecas siempre suben al menos a la misma altura que los codos, nunca quedan colgando.",
    gif: null
  },
  {
    id: "prone-cobra",
    nombre: "Cobra prona postural",
    musculos: ["erectores", "trapecio-inferior", "deltoides-posterior"],
    equipo: ["ninguno"],
    objetivo: ["postura"],
    nivel: 1,
    resumen: "Integra extensión dorsal, apertura de hombros y cuello neutro en una sola postura.",
    pasos: [
      "Boca abajo con brazos a los lados del cuerpo y piernas estiradas.",
      "Despega suavemente el pecho del suelo mientras giras los pulgares hacia afuera y llevas hombros atrás y abajo.",
      "Mantén el mentón metido mirando al piso durante 10–20 segundos."
    ],
    tip: "No mires al frente: la nuca debe continuar la línea recta de la espalda alta.",
    gif: null
  },
  {
    id: "rotacion-externa-banda",
    nombre: "Rotación externa con banda (\"No-money\")",
    musculos: ["deltoides-posterior"],
    equipo: ["banda"],
    objetivo: ["postura", "definicion"],
    nivel: 1,
    resumen: "Fortalece infraespinoso y redondo menor para mantener los hombros abiertos sin esfuerzo.",
    pasos: [
      "De pie o sentado, pega los codos a las costillas doblados a 90° y sujeta una banda con las palmas hacia arriba.",
      "Sin despegar los codos del torso, separa las manos hacia afuera abriendo el pecho.",
      "Pausa 2 segundos en máxima apertura y regresa resistiendo la banda."
    ],
    tip: "Puedes sostener una toalla pequeña bajo cada axila para asegurarte de no separar los codos.",
    gif: null
  },
  {
    id: "band-pull-apart",
    nombre: "Band pull-apart",
    musculos: ["romboides", "deltoides-posterior"],
    equipo: ["banda"],
    objetivo: ["postura", "definicion"],
    nivel: 1,
    resumen: "Rápido e ideal para tener una banda junto al escritorio y abrir la espalda alta.",
    pasos: [
      "Sujeta la banda frente a ti a la altura de los hombros con codos casi extendidos y palmas arriba o abajo.",
      "Abre los brazos hacia atrás hasta que la banda toque el pecho juntando los omóplatos.",
      "Regresa en 2–3 segundos manteniendo los hombros lejos de las orejas."
    ],
    tip: "Con las palmas hacia arriba favoreces todavía más la rotación externa del hombro.",
    gif: null
  },
  {
    id: "face-pull",
    nombre: "Face pull con banda elástica",
    musculos: ["deltoides-posterior", "trapecio-inferior", "romboides"],
    equipo: ["banda"],
    objetivo: ["postura", "hipertrofia"],
    nivel: 2,
    resumen: "Jalón alto con rotación externa final: ataca todo lo que corrige los hombros caídos.",
    pasos: [
      "Ancla la banda en lo alto de una puerta cerrada o soporte firme a la altura de los ojos.",
      "Jala hacia tu frente separando las manos y manteniendo codos altos.",
      "Termina rotando los antebrazos hacia atrás (pose de doble bíceps) con el cuello en chin tuck."
    ],
    tip: "Los puños terminan más atrás que los codos, no al revés.",
    gif: null
  },
  {
    id: "squeeze-escapular",
    nombre: "Apretón escapular sentado",
    musculos: ["romboides", "trapecio-inferior"],
    equipo: ["ninguno"],
    objetivo: ["postura"],
    nivel: 1,
    resumen: "Pausa activa de 30 segundos sin levantarte de la silla.",
    pasos: [
      "Siéntate al borde de la silla con pies bien apoyados y brazos relajados a los lados.",
      "Lleva los omóplatos hacia atrás y ligeramente hacia abajo (hacia los bolsillos traseros).",
      "Mantén 5 segundos con respiración normal y suelta."
    ],
    tip: "Combínalo con un chin tuck suave para alinear hombros y cuello a la vez.",
    gif: null
  },
  {
    id: "remo-banda",
    nombre: "Remo sentado con banda",
    musculos: ["romboides", "dorsal"],
    equipo: ["banda"],
    objetivo: ["postura", "hipertrofia"],
    nivel: 1,
    resumen: "Construye resistencia muscular en toda la espalda media desde casa.",
    pasos: [
      "Siéntate en el suelo con piernas extendidas (o semiflexionadas) pasando la banda por las plantas de los pies.",
      "Con espalda erguida y pecho alto, inicia el jalón retrayendo hombros y lleva las manos a las costillas bajas.",
      "Aprieta 2 segundos atrás sin adelantar la barbilla y vuelve controlado."
    ],
    tip: "Evita balancear el tronco hacia atrás: el torso permanece vertical.",
    gif: null
  },
  {
    id: "reverse-fly",
    nombre: "Pájaros inclinados con mancuernas",
    musculos: ["deltoides-posterior", "romboides"],
    equipo: ["mancuernas"],
    objetivo: ["hipertrofia", "postura"],
    nivel: 2,
    resumen: "Hipertrofia directa para el hombro posterior y la parte alta de la espalda.",
    pasos: [
      "Inclina el torso hacia adelante desde la cadera con espalda recta y rodillas semidobladas.",
      "Eleva las mancuernas hacia los lados en un arco amplio con codos apenas flexionados.",
      "Controla la bajada en 2–3 segundos sin que las pesas se choquen abajo."
    ],
    tip: "Mantén la mirada al suelo un metro adelante para no hiperextender el cuello.",
    gif: null
  },
  {
    id: "remo-mancuerna",
    nombre: "Remo con mancuerna a una mano",
    musculos: ["dorsal", "romboides", "deltoides-posterior"],
    equipo: ["mancuernas"],
    objetivo: ["hipertrofia", "postura"],
    nivel: 2,
    resumen: "Fuerza y masa muscular en espalda media y dorsal para sostener el tronco erguido.",
    pasos: [
      "Apoya una mano y rodilla en silla o cama firme manteniendo la espalda completamente plana.",
      "Lleva la mancuerna en arco hacia el bolsillo de tu cadera pegando el codo al costado.",
      "Retrae el omóplato arriba, haz una breve pausa y baja estirando con control."
    ],
    tip: "No dejes caer la cabeza hacia el piso mientras tiras del peso.",
    gif: null
  },
  {
    id: "remo-invertido",
    nombre: "Remo invertido en barra o mesa",
    musculos: ["romboides", "dorsal", "deltoides-posterior"],
    equipo: ["barra"],
    objetivo: ["hipertrofia", "postura"],
    nivel: 2,
    resumen: "Tracción horizontal con tu propio peso corporal para una espalda alta sólida.",
    pasos: [
      "Colócate debajo de una barra baja o mesa muy estable, cuerpo recto de talones a cabeza.",
      "Jala llevando el esternón hacia el borde mientras juntas fuerte los omóplatos y mantienes el mentón recogido.",
      "Desciende lento sin dejar que la cadera caiga."
    ],
    tip: "Con las rodillas dobladas a 90° reduces la carga si buscas más repeticiones y control postural.",
    gif: null
  },

  /* ========================================================
     2D · MOVILIDAD DE COLUMNA TORÁCICA (ESPALDA MEDIA)
     ======================================================== */
  {
    id: "extension-silla",
    nombre: "Extensión torácica en respaldo de silla",
    musculos: ["erectores", "pectoral"],
    equipo: ["silla"],
    objetivo: ["movilidad", "postura"],
    nivel: 1,
    resumen: "Desbloquea la rigidez encorvada de la espalda media directo en tu silla de trabajo.",
    pasos: [
      "Sentado al fondo de una silla cuyo respaldo llegue a media espalda, entrelaza las manos detrás de la nuca con codos cerrados al frente.",
      "Exhala e inclina suavemente la parte alta de la espalda hacia atrás sobre el borde del respaldo llevando los codos al techo.",
      "Pausa 3 segundos sin arquear la cintura ni soltar el cuello, y vuelve."
    ],
    tip: "Tus manos sostienen el peso de la cabeza para que el cuello esté totalmente relajado.",
    gif: null
  },
  {
    id: "extension-foam",
    nombre: "Extensión torácica sobre foam roller",
    musculos: ["erectores"],
    equipo: ["foam-roller"],
    objetivo: ["movilidad", "postura"],
    nivel: 1,
    resumen: "Restaura la extensión vértebra por vértebra en la columna dorsal rígida.",
    pasos: [
      "Acuéstate apoyando la mitad de la espalda (zona de los omóplatos) sobre el rodillo, glúteos en el suelo y manos sosteniendo la cabeza.",
      "Deja caer los hombros y la espalda alta hacia el piso sobre el rodillo mientras exhalas sin levantar la cadera.",
      "Haz 3–4 extensiones suaves, mueve el rodillo 3 cm más arriba y repite."
    ],
    tip: "Trabaja solo en la caja torácica (donde hay costillas), nunca en la espalda baja.",
    gif: null
  },
  {
    id: "libro-abierto",
    nombre: "Libro abierto (rotación torácica)",
    musculos: ["erectores", "pectoral"],
    equipo: ["ninguno"],
    objetivo: ["movilidad", "postura"],
    nivel: 1,
    resumen: "Devuelve rotación a la columna dorsal y abre simultáneamente el pecho.",
    pasos: [
      "Acostado de lado con caderas y rodillas flexionadas a 90°, estira ambos brazos juntos frente a tu pecho.",
      "Abre el brazo superior dibujando un semicírculo grande hasta llevar el hombro hacia el suelo del otro lado, siguiéndolo con la mirada.",
      "Respira hondo 3 segundos al final y cierra el libro despacio."
    ],
    tip: "Mantén las dos rodillas pegadas entre sí para que el giro ocurra en la espalda alta y no en la cadera.",
    gif: null
  }
];
