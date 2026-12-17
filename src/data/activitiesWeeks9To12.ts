import { Activity } from '../types/kuko';
import { makeAudioFiles, makeWorksheetPreview, TARGET_AREAS } from './activityHelpers';

export const ACTIVITIES_WEEKS_9_TO_12: Activity[] = [
  // =========================================================================
  // SEMANA 9: LUZ Y SOMBRA (Erizo, pp. 62–66)
  // =========================================================================
  {
    id: 's09-lunes',
    week: 9,
    day: 'Lunes',
    dayIndex: 1,
    title: 'Algo que veo de noche',
    characterId: 'erizo',
    bookPage: 62,
    learningArea: 'Conversar',
    learningObjective: 'Nombrar fuentes de luz visibles en la noche y dibujar una luz en el cielo.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 62' },
      { id: 'crayones', name: 'Crayones (amarillo, azul y favoritos)' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Soy Erizo y me gusta mirar el cielo cuando llega la noche. ¿Qué cosas ves brillar de noche?',
    childInstructions: [
      'Nombra algo que brille de noche.',
      'Dibuja una luz en el cielo en el cuadro de la derecha.',
    ],
    nowYourTurnPrompt:
      '¡Piensa en algo que brilla de noche, {name}! Después dibuja esa luz en el cielo en la página 62.',
    demonstrationType: 'progressive-drawing',
    demonstrationConfig: {
      drawingScene: 'night-light',
      interactiveHint: 'Toca el cielo nocturno para ver brillar la luna, las estrellas o una luciérnaga.',
    },
    demonstrationSteps: [
      {
        title: '¿Qué brilla en la noche?',
        spokenText: 'Cuando el sol se va a dormir, en el cielo brillan la luna, las estrellitas, y a veces las luces de un avión o las farolas.',
        caption: 'Luna, estrellas y luces nocturnas.',
      },
      {
        title: 'Elige una luz del cielo',
        spokenText: 'Di en voz alta cuál luz de la noche quieres dibujar hoy.',
        caption: 'Nombra lo que brilla de noche.',
      },
      {
        title: 'Dibújala brillando',
        spokenText: 'En el cuadro de la derecha dibuja tu luna o estrella brillante con el color que más te guste.',
        caption: 'Dibuja una luz en el cielo.',
      },
    ],
    visualVocabulary: ['observar', 'imagina'],
    parentGuide: {
      whatWillLearn: 'Distinción día/noche, observación del entorno nocturno y expresión oral.',
      howToExplain: 'Recuerden juntos la última vez que miraron por la ventana de noche antes de dormir.',
      example: 'Pregunta: "¿Te acuerdas de la luna que vimos ayer? ¿Era redondita o parecía platano?".',
      ifDifficult: 'Ofrece dibujar puntitos o rayitos amarillos como estrellitas brillantes por todo el cuadro.',
      whatToObserve: 'Anota en "Lo que conté" exactamente lo que nombró que brilla de noche.',
      closingQuestions: [
        '¿De qué color brilla la luz que dibujaste?',
        '¿Qué te gusta hacer cuando llega la noche?',
      ],
    },
    simplifiedVersion: 'Pueden pintar una bolita amarilla grande como luna brillante y unos puntitos alrededor.',
    additionalChallenge: 'Pídele que coloree suavemente el fondo alrededor para que resalte más la luz.',
    closingMessage: '¡Qué cielo tan brillante, {name}! A Erizo le encantó tu dibujo nocturno.',
    audioFiles: makeAudioFiles(9, 'Lunes'),
    worksheetPreview: makeWorksheetPreview(62),
    worksheetTargetArea: TARGET_AREAS.lunesDrawing('Dibuja una luz en el cielo'),
  },
  {
    id: 's09-martes',
    week: 9,
    day: 'Martes',
    dayIndex: 2,
    title: 'Una colección',
    characterId: 'erizo',
    bookPage: 63,
    learningArea: 'Pensar',
    learningObjective: 'Colorear exactamente 1 figura por fila (triángulo, círculo, cuadrado) y contar hasta 3.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 63' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Erizo quiere armar una colección luminosa: pintaremos solo una figura en cada fila y luego las contamos.',
    childInstructions: [
      'Colorea 1 figura por fila.',
      'Toca las que pintaste mientras cuentas en voz alta.',
    ],
    nowYourTurnPrompt:
      '¡Tu turno en la página 63, {name}! Colorea 1 figura en cada fila y tócalas contando en voz alta.',
    demonstrationType: 'counting',
    demonstrationConfig: {
      countingRows: [
        { shape: 'triangle', leftCount: 2, mode: 'pick-one' },
        { shape: 'circle', leftCount: 2, mode: 'pick-one' },
        { shape: 'square', leftCount: 2, mode: 'pick-one' },
      ],
      interactiveHint: 'Elige y toca 1 figura en cada fila. Recuerda dejar 1 sin pintar en cada fila.',
    },
    demonstrationSteps: [
      {
        title: 'Primero: un triángulo',
        spokenText: 'Arriba hay dos triángulos. Elige y pinta solo uno.',
        caption: 'Colorea 1 triángulo.',
      },
      {
        title: 'Segundo: un círculo',
        spokenText: 'En medio hay dos círculos. Pinta solo uno y deja el otro en blanco.',
        caption: 'Colorea 1 círculo.',
      },
      {
        title: 'Tercero: un cuadrado y cuenta',
        spokenText: 'Abajo pinta un cuadrado. Ahora toca las figuras pintadas y cuenta: uno, dos, tres.',
        caption: 'Cuenta en voz alta: 1, 2, 3.',
      },
    ],
    visualVocabulary: ['coleccion', 'figura', 'senalar'],
    parentGuide: {
      whatWillLearn: 'Consolidación de conteo hasta 3, seguimiento de regla simple (1 por fila) e identificación de figuras.',
      howToExplain: 'Pregunta primero en cada fila qué figura ven antes de elegir cuál de las dos colorear.',
      example: 'Di: "¿Cuál de estos dos triángulos quieres iluminar con color?".',
      ifDifficult: 'Pon una pequeña marca con el dedo en la figura que va a quedar descansando en blanco.',
      whatToObserve: 'Observa si ya realiza la actividad con mayor autonomía comparado con las semanas 1 y 5.',
      closingQuestions: [
        '¿Cuántas figuras pintaste hoy?',
        '¿Puedes señalar el círculo que pintaste?',
      ],
    },
    simplifiedVersion: 'Usa un solo color amarillo brillante como "luz" para iluminar una figura por fila.',
    additionalChallenge: 'Pídele que cuente también cuántas figuras quedaron sin pintar (1, 2, 3).',
    closingMessage: '¡Brillante colección, {name}! Erizo toca una melodía para celebrar.',
    audioFiles: makeAudioFiles(9, 'Martes'),
    worksheetPreview: makeWorksheetPreview(63),
    worksheetTargetArea: TARGET_AREAS.martesFigures('Colorea 1 figura en cada fila'),
  },
  {
    id: 's09-miercoles',
    week: 9,
    day: 'Miércoles',
    dayIndex: 3,
    title: 'Escaleras',
    characterId: 'erizo',
    bookPage: 64,
    learningArea: 'Trazar',
    learningObjective: 'Trazar tramos horizontales escalonados descendiendo paso a paso hasta la estrella.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 64' },
      { id: 'crayones', name: 'Crayón o lápiz grueso' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Mira estas escaleras que bajan poquito a poco. ¡Vamos a bajar cada escalón con Erizo hasta la estrella!',
    childInstructions: [
      'Pon el dedo en el punto grande de la izquierda y sigue las pistas hasta la estrella.',
      'Recorre cada camino otra vez con un crayón.',
    ],
    nowYourTurnPrompt:
      '¡A bajar escalones en la página 64, {name}! Sigue primero con tu dedito y luego con crayón cada escalera.',
    demonstrationType: 'tracing',
    demonstrationConfig: {
      tracingVariant: 'stairs',
      interactiveHint: 'Avanza derechito por un escalón, baja un pasito, vuelve a avanzar hasta la estrella.',
    },
    demonstrationSteps: [
      {
        title: 'Empieza en el escalón de arriba',
        spokenText: 'Pon tu dedito en el punto grande de la izquierda.',
        caption: 'Inicio en el primer escalón.',
      },
      {
        title: 'Avanza y baja un escaloncito',
        spokenText: 'Camina derechito... ¡baja un escalón! Camina derechito... ¡baja otro escalón! Así hasta tocar la estrella.',
        caption: 'Derechito y abajo, paso a paso.',
      },
      {
        title: 'Inténtalo tú',
        spokenText: 'Practica bajar la escalera aquí en pantalla y después haz las tres escaleras en tu cuaderno.',
        caption: '¡Se vale hacer pausa en cada escalón!',
      },
    ],
    visualVocabulary: ['camino', 'pista', 'recorrido'],
    parentGuide: {
      whatWillLearn: 'Control motor fino en trazos horizontales cortos con descensos escalonados.',
      howToExplain: 'Digan "pasito... bajo, pasito... bajo" para marcar el ritmo de cada escalón.',
      example: 'Di: "¡Mira, bajamos las escaleras despacito como Erizo para no tropezar!".',
      ifDifficult: 'Se vale levantar tantito el crayón al bajar de un escalón al siguiente.',
      whatToObserve: 'Observa si nota que cada tramo baja un nivel respecto al anterior.',
      closingQuestions: [
        '¿Cuántos escalones bajaste para llegar a la estrella?',
        '¿Fue divertido bajar pasito a pasito?',
      ],
    },
    simplifiedVersion: 'Recorre primero los escalones dando saltitos con el dedo índice.',
    additionalChallenge: 'Pídele que cuente los escalones mientras los recorre: uno, dos, tres, cuatro.',
    closingMessage: '¡Bajaste todas las escaleras súper bien, {name}! Erizo te aplaude.',
    audioFiles: makeAudioFiles(9, 'Miércoles'),
    worksheetPreview: makeWorksheetPreview(64),
    worksheetTargetArea: TARGET_AREAS.miercolesPaths('Recorre las 3 escaleras hasta la estrella'),
  },
  {
    id: 's09-jueves',
    week: 9,
    day: 'Jueves',
    dayIndex: 4,
    title: 'Sombras de manos',
    characterId: 'erizo',
    bookPage: 65,
    learningArea: 'Explorar',
    learningObjective: 'Descubrir qué es una sombra jugando con su mano bajo una luz sobre la mesa y dibujarla.',
    estimatedMinutes: 12,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 65' },
      { id: 'mesa-luz', name: 'Mesa iluminada', note: 'Lámpara o luz de ventana' },
      { id: 'crayones', name: 'Crayones (gris, negro o favorito)' },
    ],
    welcomeMessage:
      '¡Hola, {name}! ¿Sabes qué es una sombra? Cuando tu mano tapa la luz, aparece un dibujo oscuro sobre la mesa. ¡Vamos a descubrirlo!',
    childInstructions: [
      'Busca la sombra de tu mano sobre una mesa iluminada.',
      'Dibuja la sombra de tu mano en el recuadro.',
    ],
    nowYourTurnPrompt:
      '¡Juega con tu sombra sobre la mesa, {name}! Mueve tus deditos, mira cómo cambia, y dibuja la sombra de tu mano en la página 65.',
    demonstrationType: 'experiment',
    demonstrationConfig: {
      experimentScene: 'hand-shadow',
      interactiveHint: 'Toca el botón de la lámpara y mueve la mano para ver cómo nace y cambia su sombra.',
    },
    demonstrationSteps: [
      {
        title: '¿Qué es una sombra?',
        spokenText: 'Cuando prendemos una luz y ponemos la mano debajo, nuestra mano tapa un poquito de luz y aparece una forma oscura en la mesa: ¡esa es la sombra!',
        caption: 'La luz + tu mano = ¡una sombra!',
      },
      {
        title: 'Mueve tu mano y observa',
        spokenText: 'Abre los dedos, ciérralos, acerca tu mano a la mesa o súbela tantito. ¡Mira cómo tu sombra te imita!',
        caption: 'Tu sombra se mueve igual que tu mano.',
      },
      {
        title: 'Dibuja tu sombra en el cuaderno',
        spokenText: 'Ahora dibuja la sombra de tu mano dentro del recuadro de la página 65.',
        caption: 'Puedes usar un color oscuro o el que prefieras.',
      },
    ],
    visualVocabulary: ['sombra', 'observar', 'imitar'],
    parentGuide: {
      whatWillLearn: 'Relación causa-efecto entre luz y sombra, curiosidad científica y observación del contorno.',
      howToExplain: 'Si es de día, acérquense a una ventana soleada o usen la linterna del celular sosteniéndola tú arriba de la mesa.',
      example: 'Di: "¡Mira! Cuando acercas tu mano a la mesa, la sombra se hace chiquita y clarita; si la subes, ¡se hace gigante!".',
      ifDifficult: 'Si no logran ver mucha sombra en la mesa, acérquense a una pared con la luz de una lámpara para jugar primero ahí.',
      whatToObserve: 'Pregunta qué descubrió sobre su sombra y escribe sus palabras en "Mi descubrimiento".',
      closingQuestions: [
        '¿Tu sombra se movía cuando movías los deditos?',
        '¿Qué forma divertida pareció tu sombra?',
      ],
    },
    simplifiedVersion: 'Jueguen a abrir y cerrar la mano viendo la sombra y luego dibujen una mancha oscura con deditos.',
    additionalChallenge: 'Intenten hacer la sombra de un conejito (como las orejas de Kuko) con dos dedos arriba.',
    closingMessage: '¡Qué magia tan padre la de la luz y la sombra, {name}!',
    audioFiles: makeAudioFiles(9, 'Jueves'),
    worksheetPreview: makeWorksheetPreview(65),
    worksheetTargetArea: TARGET_AREAS.juevesExplore('Dibuja la sombra de tu mano aquí'),
  },
  {
    id: 's09-viernes',
    week: 9,
    day: 'Viernes',
    dayIndex: 5,
    title: 'El cielo de mis sueños',
    characterId: 'erizo',
    bookPage: 66,
    learningArea: 'Crear',
    learningObjective: 'Dibujar una luna grande con la forma elegida y decorar creativamente el cielo alrededor.',
    estimatedMinutes: 15,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 66' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Erizo quiere imaginar contigo el cielo de tus sueños. ¿Cómo será tu luna hoy: redonda o como sonrisa?',
    childInstructions: [
      'Dibuja una luna grande con la forma que quieras.',
      'Decora el cielo alrededor de tu luna.',
    ],
    nowYourTurnPrompt:
      '¡A soñar despierto en la página 66, {name}! Dibuja una luna grande y decora todo el cielo alrededor como tú imagines.',
    demonstrationType: 'progressive-drawing',
    demonstrationConfig: {
      drawingScene: 'dream-moon',
      interactiveHint: 'Prueba elegir una luna redonda o en media luna y agrega estrellas y nubes alrededor.',
    },
    demonstrationSteps: [
      {
        title: 'Elige la forma de tu luna',
        spokenText: 'Tu luna puede ser redondita como una pelota o curvita como una sonrisa. ¡Tú decides!',
        caption: 'Luna llena redonda o media luna.',
      },
      {
        title: 'Dibújala bien grande',
        spokenText: 'Dibuja tu luna grande en el cuadro de la página 66.',
        caption: 'Una luna grande protagonista.',
      },
      {
        title: 'Decora el cielo alrededor',
        spokenText: 'Ahora decora el cielo alrededor de tu luna con estrellitas, puntitos, espirales, nubes o colores mágicos.',
        caption: '¡Tu cielo de sueños será hermoso!',
      },
    ],
    visualVocabulary: ['imagina', 'figura'],
    parentGuide: {
      whatWillLearn: 'Expresión creativa libre, composición central y alrededor (centro/periferia).',
      howToExplain: 'No limites los colores del cielo: puede ser azul, morado, rosa o lleno de estrellas de colores.',
      example: 'Di: "¡Mira qué luna tan grande! ¿Qué ponemos alrededor en el cielo para acompañarla?".',
      ifDifficult: 'Pide que haga primero la luna grande y luego muchos puntitos de colores alrededor como estrellitas.',
      whatToObserve: 'Pídele que presente su creación y diga qué parte eligió primero. Anota el título de su obra.',
      closingQuestions: [
        '¿Qué le gustaría soñar a tu luna?',
        '¿Cómo se llama tu cielo de sueños?',
      ],
    },
    simplifiedVersion: 'Dibuja un círculo suave para la luna y deja que la pinte y llene el cielo de puntitos de colores.',
    additionalChallenge: 'Invítalo a ponerle una carita dormida o sonriente a su luna.',
    closingMessage: '¡Qué cielo tan mágico, {name}! Completaste la Semana 9 junto a Erizo.',
    audioFiles: makeAudioFiles(9, 'Viernes'),
    worksheetPreview: makeWorksheetPreview(66),
    worksheetTargetArea: TARGET_AREAS.viernesCreate('Dibuja tu luna grande y decora el cielo'),
  },

  // =========================================================================
  // SEMANA 10: LO QUE SIENTO (Gatito Rosa, pp. 69–73)
  // =========================================================================
  {
    id: 's10-lunes',
    week: 10,
    day: 'Lunes',
    dayIndex: 1,
    title: 'Algo que me alegra',
    characterId: 'gatito-rosa',
    bookPage: 69,
    learningArea: 'Conversar',
    learningObjective: 'Reconocer situaciones que le dan alegría, mostrar su sonrisa y dibujarla.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 69' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Miau, hola {name}! Soy Gatito Rosa. Hoy quiero ver tu sonrisa más bonita y escuchar qué cosas te ponen muy alegre.',
    childInstructions: [
      'Muestra tu sonrisa y di qué te gusta.',
      'Dibuja tu sonrisa en el cuadro de la derecha.',
    ],
    nowYourTurnPrompt:
      '¡Enséñanos esa gran sonrisa, {name}! Después dibuja tu sonrisa en el cuadro de la derecha en la página 69.',
    demonstrationType: 'expressions',
    demonstrationConfig: {
      expressionMode: 'happy-smile',
      interactiveHint: 'Toca la carita feliz de Gatito Rosa para ver su sonrisa y practicar la tuya.',
    },
    demonstrationSteps: [
      {
        title: 'Mira la sonrisa de Gatito Rosa',
        spokenText: '¡Mira qué contenta está Gatito Rosa! Sus ojitos se cierran tantito y su boca hace una curva hacia arriba.',
        caption: 'Una sonrisa grande muestra alegría.',
      },
      {
        title: '¿Qué te pone muy alegre?',
        spokenText: 'Muestra tu sonrisa y cuéntale a tu familia algo que te gusta mucho hacer, comer o jugar.',
        caption: 'Cuenta algo que te hace feliz.',
      },
      {
        title: 'Dibuja tu sonrisa',
        spokenText: 'En el cuadro de la derecha de tu cuaderno, dibuja tu gran sonrisa del color que más te alegre.',
        caption: 'Dibuja tu sonrisa en la página 69.',
      },
    ],
    visualVocabulary: ['gesto', 'imitar'],
    parentGuide: {
      whatWillLearn: 'Conciencia emocional positiva, vocabulario afectivo y trazo curvo de sonrisa.',
      howToExplain: 'Comparte primero algo que a ti te alegra (por ejemplo: "¡A mí me alegra mucho jugar contigo!") para darle un modelo natural.',
      example: 'Di: "¡Qué sonrisa tan grandota tienes! Vamos a dibujarla en tu cuaderno".',
      ifDifficult: 'Pueden trazar juntos una curva sonriente en el aire con el dedo antes de dibujarla.',
      whatToObserve: 'Escribe en "Lo que conté" exactamente aquello que tu peque mencionó que le gusta.',
      closingQuestions: [
        '¿Dónde sientes la alegría en tu cuerpo?',
        '¿Qué color te recuerda a estar alegre?',
      ],
    },
    simplifiedVersion: 'Dibuja una gran curva hacia arriba como sonrisa y dos puntitos arriba como ojos contentos.',
    additionalChallenge: 'Invítalo a dibujar también ese objeto o momento que lo hace sonreír.',
    closingMessage: '¡Tu sonrisa ilumina todo, {name}! Gatito Rosa te manda un abrazo.',
    audioFiles: makeAudioFiles(10, 'Lunes'),
    worksheetPreview: makeWorksheetPreview(69),
    worksheetTargetArea: TARGET_AREAS.lunesDrawing('Dibuja tu sonrisa en este cuadro'),
  },
  {
    id: 's10-martes',
    week: 10,
    day: 'Martes',
    dayIndex: 2,
    title: '¿Dónde hay más?',
    characterId: 'gatito-rosa',
    bookPage: 70,
    learningArea: 'Pensar',
    learningObjective: 'Comparar cuadros con 1 y 2 figuras por fila y encerrar donde hay mayor cantidad.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 70' },
      { id: 'crayones', name: 'Crayón o lápiz' },
    ],
    welcomeMessage:
      '¡Miau, hola {name}! Gatito Rosa quiere comparar estos cuadros de figuras contigo. ¿Descubrimos en dónde hay más?',
    childInstructions: [
      'Compara los dos cuadros de cada fila y encierra el que tenga más figuras.',
      'Toca las figuras una por una para comprobarlo.',
    ],
    nowYourTurnPrompt:
      '¡Tu turno en la página 70, {name}! Cuenta tocando las figuras y encierra el cuadro con más en cada fila.',
    demonstrationType: 'comparison',
    demonstrationConfig: {
      comparisonRows: [
        { shape: 'triangle', leftCount: 2, rightCount: 1, answer: 'left' },
        { shape: 'circle', leftCount: 1, rightCount: 2, answer: 'right' },
        { shape: 'square', leftCount: 2, rightCount: 1, answer: 'left' },
      ],
      interactiveHint: 'Cuenta los dos cuadros y toca el que tiene más figuras.',
    },
    demonstrationSteps: [
      {
        title: 'Compara los triángulos de arriba',
        spokenText: 'De este lado hay uno, dos triángulos. Del otro lado hay uno. ¿Dónde hay más?',
        caption: 'Izquierda: 2 · Derecha: 1.',
      },
      {
        title: 'Compara los círculos y cuadrados',
        spokenText: 'Ahora revisa cada fila tocando las figuras una por una para comprobar dónde hay más.',
        caption: 'Toca y cuenta uno por uno.',
      },
      {
        title: 'Encierra el cuadro con más',
        spokenText: 'Practica tocando aquí el grupo que tiene más y luego enciérralo en tu cuaderno.',
        caption: '¡Muy bien, dos es más que uno!',
      },
    ],
    visualVocabulary: ['comparar', 'grupo', 'figura'],
    parentGuide: {
      whatWillLearn: 'Comparación de cantidades y seguridad al comprobar tocando uno a uno.',
      howToExplain: 'Anima a que primero mire y adivine, y después toque cada figura contando para comprobar su idea.',
      example: 'Di: "A ver, vamos a comprobar tocando: uno, dos aquí; uno allá. ¡Sí, atinaste!".',
      ifDifficult: 'Si señala el cuadro con 1, invítalo con calma: "Vamos a contarlas juntos otra vez".',
      whatToObserve: 'En la página 70 los cuadros con más figuras de arriba abajo son: izquierda, derecha, izquierda.',
      closingQuestions: [
        '¿Qué figura te tocó comparar en la última fila?',
        '¿Ya se te hace más fácil ver dónde hay más?',
      ],
    },
    simplifiedVersion: 'Pueden poner una marquita o tachita en el cuadro con más si aún le cuesta encerrarlo con un círculo.',
    additionalChallenge: 'Pídele que coloree las figuras solo del cuadro que tiene más.',
    closingMessage: '¡Súper trabajo comparando con Gatito Rosa, {name}!',
    audioFiles: makeAudioFiles(10, 'Martes'),
    worksheetPreview: makeWorksheetPreview(70),
    worksheetTargetArea: TARGET_AREAS.martesFigures('Encierra el cuadro con más figuras en cada fila'),
  },
  {
    id: 's10-miercoles',
    week: 10,
    day: 'Miércoles',
    dayIndex: 3,
    title: 'Sonrisas',
    characterId: 'gatito-rosa',
    bookPage: 71,
    learningArea: 'Trazar',
    learningObjective: 'Trazar arcos amplios cóncavos (forma de sonrisa) de izquierda a derecha.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 71' },
      { id: 'crayones', name: 'Crayón o lápiz grueso' },
    ],
    welcomeMessage:
      '¡Miau, {name}! Mira estos caminitos curvos: parecen tres grandes sonrisas felices. ¡Vamos a recorrerlas hasta la estrella!',
    childInstructions: [
      'Pon el dedo en el punto grande de la izquierda y sigue las pistas hasta la estrella.',
      'Recorre cada camino otra vez con un crayón.',
    ],
    nowYourTurnPrompt:
      '¡A trazar sonrisas en la página 71, {name}! Primero con tu dedo y después con crayón desde el punto verde hasta la estrella.',
    demonstrationType: 'tracing',
    demonstrationConfig: {
      tracingVariant: 'smiles',
      interactiveHint: 'Baja suavecito haciendo una gran sonrisa hasta subir a la estrella.',
    },
    demonstrationSteps: [
      {
        title: 'Empieza en el punto verde',
        spokenText: 'Pon tu dedito en el punto grande de la izquierda.',
        caption: 'Punto de inicio a la izquierda.',
      },
      {
        title: 'Traza una gran sonrisa',
        spokenText: 'Baja suavecito por la curva de abajo y vuelve a subir despacito hasta tocar la estrella, ¡como una sonrisa gigante!',
        caption: 'Curva suave hacia abajo y arriba.',
      },
      {
        title: 'Practica y haz las tres sonrisas',
        spokenText: 'Pruébalo aquí en la pantalla y luego recorre las tres sonrisas en tu cuaderno.',
        caption: '¡Se vale levantar la mano y descansar!',
      },
    ],
    visualVocabulary: ['camino', 'pista', 'gesto'],
    parentGuide: {
      whatWillLearn: 'Trazado de curvas amplias hacia abajo (arcos cóncavos), fundamental para trazos de vocales como u y o.',
      howToExplain: 'Sonrían juntos mientras hacen el trazo diciendo "una sonrisa grandota de aquí hasta la estrella".',
      example: 'Di: "¡Mira, parece una hamaca o una sonrisa gigante!".',
      ifDifficult: 'Sostén el cuaderno bien firme para que su brazo pueda hacer el arco cómodo sin girar el papel.',
      whatToObserve: 'Observa si realiza el arco continuo hacia abajo y hacia arriba rumbo a la estrella.',
      closingQuestions: [
        '¿Qué color le pusiste a tus sonrisas?',
        '¿Se parecen a la sonrisa que dibujaste el lunes?',
      ],
    },
    simplifiedVersion: 'Recorre primero la curva en el aire con toda la mano como meciendo una hamaca.',
    additionalChallenge: 'Dibuja dos ojitos arriba de una de las sonrisas para convertirla en una carita feliz.',
    closingMessage: '¡Tres sonrisas preciosas, {name}! Gatito Rosa ronronea contenta.',
    audioFiles: makeAudioFiles(10, 'Miércoles'),
    worksheetPreview: makeWorksheetPreview(71),
    worksheetTargetArea: TARGET_AREAS.miercolesPaths('Traza las 3 curvas de sonrisas'),
  },
  {
    id: 's10-jueves',
    week: 10,
    day: 'Jueves',
    dayIndex: 4,
    title: 'Pedir ayuda',
    characterId: 'gatito-rosa',
    bookPage: 72,
    learningArea: 'Explorar',
    learningObjective: 'Ensayar palabras o gestos sencillos para pedir un abrazo o un momento de espacio cuando se siente triste o molesto.',
    estimatedMinutes: 12,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 72' },
      { id: 'imaginacion', name: 'Solo imaginación', note: 'Práctica en familia' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! A veces nos sentimos tristes o enojados, y eso está bien. Hoy ensayaremos con Gatito Rosa cómo pedir un abrazo o un ratito de calma.',
    childInstructions: [
      'Ensaya con un adulto cómo pedir un abrazo o espacio.',
      'Dibuja lo que te hace sentir mejor en el recuadro.',
    ],
    nowYourTurnPrompt:
      '¡Practiquen juntos con cariño, {name}! Después dibuja en la página 72 lo que te ayuda a sentirte mejor.',
    demonstrationType: 'expressions',
    demonstrationConfig: {
      expressionMode: 'ask-help',
      interactiveHint: 'Toca las expresiones de Gatito Rosa para ensayar qué decir cuando necesitas un abrazo o un momento de espacio.',
    },
    demonstrationSteps: [
      {
        title: 'Todos sentimos distintas emociones',
        spokenText: 'A veces Gatito Rosa se siente enojada o triste. ¡Todas las emociones son válidas y podemos pedir ayuda!',
        caption: 'Sentirse triste o molesto también está bien.',
      },
      {
        title: '¿Cómo pido un abrazo o espacio?',
        spokenText: 'Puedes abrir tus brazos y decir: "¿Me das un abrazo?", o poner tus manos suavecitas al frente y decir: "Necesito un ratito tranquilo".',
        caption: 'Ensaya pedir un abrazo o espacio.',
      },
      {
        title: 'Dibuja lo que te hace sentir mejor',
        spokenText: '¿Qué te calma? Puede ser un abrazo, tu peluche, tomar agua o respirar despacito. Dibújalo en la página 72.',
        caption: 'Dibuja lo que te ayuda a sentirte mejor.',
      },
    ],
    visualVocabulary: ['gesto', 'imagina', 'imitar'],
    parentGuide: {
      whatWillLearn: 'Autorregulación emocional temprana y comunicación respetuosa de necesidades (pedir abrazo o calma).',
      howToExplain: 'Practiquen cuando estén tranquilos y contentos, como un juego de teatro sencillo. Valida siempre sus emociones sin regañar.',
      example: 'Di: "Vamos a jugar a que hoy estoy poquito triste: ¿cómo te pido un abrazo? ¡Así! Ahora te toca a ti ensayarlo".',
      ifDifficult: 'Si le cuesta decir la frase completa, acuerden un gesto sencillo (abrir brazos para abrazo, mano en el pecho para calma).',
      whatToObserve: 'Anota en "Mi descubrimiento" qué eligió que lo hace sentir mejor para recordarlo en días difíciles.',
      closingQuestions: [
        '¿Qué prefieres cuando estás molesto: un abrazo fuerte o un ratito tranquilo?',
        '¿Quién te puede ayudar cuando lo necesites?',
      ],
    },
    simplifiedVersion: 'Ensayen únicamente el gesto y frase de pedir un abrazo, y den un abrazo grande real.',
    additionalChallenge: 'Practiquen juntos "oler la flor y soplar la velita" (respirar despacio 3 veces).',
    closingMessage: '¡Qué valiente y sabio eres, {name}! Pedir ayuda es un súper poder.',
    audioFiles: makeAudioFiles(10, 'Jueves'),
    worksheetPreview: makeWorksheetPreview(72),
    worksheetTargetArea: TARGET_AREAS.juevesExplore('Dibuja lo que te hace sentir mejor'),
  },
  {
    id: 's10-viernes',
    week: 10,
    day: 'Viernes',
    dayIndex: 5,
    title: 'Un regalo de amistad',
    characterId: 'gatito-rosa',
    bookPage: 73,
    learningArea: 'Crear',
    learningObjective: 'Pensar con empatía en alguien querido y dibujar un regalo imaginario para hacerlo sonreír.',
    estimatedMinutes: 15,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 73' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Miau, hola {name}! Piensa en alguien a quien quieres hacer sonreír hoy. Vamos a dibujar un regalo hermoso de amistad.',
    childInstructions: [
      'Piensa en alguien a quien te gustaría hacer sonreír.',
      'Dibuja algo que te gustaría regalar a un amigo.',
    ],
    nowYourTurnPrompt:
      '¡Prepara tu regalo con mucho cariño, {name}! En la página 73, dibuja lo que le regalarías a esa persona especial.',
    demonstrationType: 'progressive-drawing',
    demonstrationConfig: {
      drawingScene: 'friendship-gift',
      interactiveHint: 'Mira ideas de regalos llenos de cariño: una flor, un corazón, un dibujo o una cajita con moño.',
    },
    demonstrationSteps: [
      {
        title: 'Piensa en alguien especial',
        spokenText: '¿A quién quieres hacer sonreír hoy? Puede ser un amigo, mamá, papá, un abuelo, un hermano o Kuko.',
        caption: 'Elige a quién darle tu regalo.',
      },
      {
        title: 'Imagina qué le gustaría recibir',
        spokenText: 'Puede ser una flor, una cajita con moño, un pastel, un dibujo o un abrazo enorme.',
        caption: 'Piensa qué lo haría sonreír.',
      },
      {
        title: 'Dibuja tu regalo de amistad',
        spokenText: 'Dibuja tu regalo en la página 73 con tus colores favoritos y muéstraselo cuando termines.',
        caption: 'Crea tu regalo en el cuadro grande.',
      },
    ],
    visualVocabulary: ['imagina', 'gesto'],
    parentGuide: {
      whatWillLearn: 'Empatía, generosidad y expresión del afecto mediante el arte.',
      howToExplain: 'Pregúntale primero qué cosas le gustan a la persona elegida para fomentar que piense en el otro.',
      example: 'Di: "¿Qué le gustaría a la abuelita para sonreír? ¡Una flor gigante! Vamos a dibujarla".',
      ifDifficult: 'Pueden dibujar una caja de regalo sencilla (un cuadrado con una cruz y un moño arriba) y decir qué hay adentro.',
      whatToObserve: 'Pídele que presente su regalo y cuente qué parte dibujó primero. Escribe el título.',
      closingQuestions: [
        '¿Para quién es este regalo tan bonito?',
        '¿Qué cara crees que pondrá cuando lo vea?',
      ],
    },
    simplifiedVersion: 'Dibuja un corazón grande o una caja sencilla y deja que la decore con rayitas y colores.',
    additionalChallenge: 'Invítalo a enseñar su página terminada a esa persona (o mandarle una foto si vive lejos).',
    closingMessage: '¡Qué corazón tan grande tienes, {name}! Terminaste la Semana 10 con Gatito Rosa.',
    audioFiles: makeAudioFiles(10, 'Viernes'),
    worksheetPreview: makeWorksheetPreview(73),
    worksheetTargetArea: TARGET_AREAS.viernesCreate('Dibuja tu regalo de amistad'),
  },

  // =========================================================================
  // SEMANA 11: EL MERCADO (Borreguito, pp. 76–80)
  // =========================================================================
  {
    id: 's11-lunes',
    week: 11,
    day: 'Lunes',
    dayIndex: 1,
    title: 'Mi tienda imaginaria',
    characterId: 'borreguito',
    bookPage: 76,
    learningArea: 'Conversar',
    learningObjective: 'Jugar a la tiendita saludando a un cliente, decir qué vende y dibujar un producto.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 76' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Beee, hola {name}! Soy Borreguito y hoy abriremos una tienda imaginaria. ¿Qué vas a vender y cómo saludarás a tu cliente?',
    childInstructions: [
      'Di qué vendes y saluda a un cliente.',
      'Dibuja algo que vendes en el cuadro de la derecha.',
    ],
    nowYourTurnPrompt:
      '¡Abre tu tiendita, {name}! Saluda a tu cliente en casa y luego dibuja algo que vendes en la página 76.',
    demonstrationType: 'movement',
    demonstrationConfig: {
      movementScene: 'shop-greeting',
      interactiveHint: 'Practica saludar con la mano como Borreguito y elegir qué venderías en tu tienda.',
    },
    demonstrationSteps: [
      {
        title: 'Saluda a tu cliente',
        spokenText: 'Mueve tu mano con una gran sonrisa y di: "¡Hola, buenos días! ¿Qué le doy?".',
        caption: 'Practica un saludo amable.',
      },
      {
        title: 'Elige qué vendes en tu tienda',
        spokenText: 'Tu tienda puede vender frutas, pan dulce, juguetes, flores, helados o peluches. ¿Qué vendes tú?',
        caption: 'Nombra lo que vendes.',
      },
      {
        title: 'Dibuja un producto',
        spokenText: 'Dibuja en el cuadro de la derecha algo delicioso o divertido que vendes en tu tienda.',
        caption: 'Dibuja tu producto en la página 76.',
      },
    ],
    visualVocabulary: ['imagina', 'gesto'],
    parentGuide: {
      whatWillLearn: 'Habilidades sociales (saludar, pedir, agradecer), juego simbólico y vocabulario cotidiano del mercado.',
      howToExplain: 'Haz el papel del cliente: acércate a la mesa y di "¡Buenos días! ¿Qué vende hoy en su tiendita?".',
      example: 'Di: "¡Qué ricos panes! Me da uno, por favor. ¡Muchas gracias!".',
      ifDifficult: 'Usa 2 o 3 juguetes u objetos de la mesa como mercancía real para iniciar el juego.',
      whatToObserve: 'Anota en "Lo que conté" qué vende y cómo saludó al cliente.',
      closingQuestions: [
        '¿Cómo se llama tu tiendita?',
        '¿Qué te gusta comprar cuando vas al mercado?',
      ],
    },
    simplifiedVersion: 'Saluden diciendo solo "¡Hola!" y dibujen una sola cosa fácil como una manzana o una pelota.',
    additionalChallenge: 'Intercambien papeles: ahora tu peque es el cliente y tú vendes.',
    closingMessage: '¡Qué gran tiendita abriste, {name}! Borreguito volverá mañana a comprar.',
    audioFiles: makeAudioFiles(11, 'Lunes'),
    worksheetPreview: makeWorksheetPreview(76),
    worksheetTargetArea: TARGET_AREAS.lunesDrawing('Dibuja algo que vendes en tu tienda'),
  },
  {
    id: 's11-martes',
    week: 11,
    day: 'Martes',
    dayIndex: 2,
    title: 'La serie escondida',
    characterId: 'borreguito',
    bookPage: 77,
    learningArea: 'Pensar',
    learningObjective: 'Descubrir el patrón alternado de figuras en cada fila y dibujar la figura siguiente.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 77' },
      { id: 'lapiz', name: 'Lápiz o crayón' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Borreguito acomodó las figuras del mercado en orden. Vamos a leer cada fila para ver cuál figura sigue.',
    childInstructions: [
      'Mira la primera fila de izquierda a derecha y nombra las figuras que se repiten.',
      'Dibuja la figura que sigue en cada casilla vacía.',
    ],
    nowYourTurnPrompt:
      '¡Tu turno en la página 77, {name}! Descubre el ritmo de cada fila y dibuja la figura que completa la casilla vacía.',
    demonstrationType: 'sequence',
    demonstrationConfig: {
      sequenceRows: [
        { pattern: ['triangle', 'circle', 'triangle', 'circle'], answer: 'triangle' },
        { pattern: ['square', 'triangle', 'square', 'triangle'], answer: 'square' },
        { pattern: ['square', 'triangle', 'square', 'triangle'], answer: 'square' },
      ],
      interactiveHint: 'Lee cada fila con ritmo y toca la figura que va al final.',
    },
    demonstrationSteps: [
      {
        title: 'Fila 1: triángulo y círculo',
        spokenText: 'Mira arriba y dilo conmigo: triángulo, círculo, triángulo, círculo... ¿cuál sigue?',
        caption: '¡Sigue el triángulo!',
      },
      {
        title: 'Filas 2 y 3: cuadrado y triángulo',
        spokenText: 'Ahora abajo: cuadrado, triángulo, cuadrado, triángulo... ¿cuál sigue?',
        caption: '¡Sigue el cuadrado!',
      },
      {
        title: 'Practica y dibuja en tu cuaderno',
        spokenText: 'Toca la figura correcta aquí para comprobar y después dibújala en tu cuaderno.',
        caption: 'Completa las tres casillas vacías.',
      },
    ],
    visualVocabulary: ['serie', 'figura', 'igual'],
    parentGuide: {
      whatWillLearn: 'Afianzamiento del reconocimiento de series ABAB con las tres figuras básicas.',
      howToExplain: 'Si duda, cubre las últimas dos figuras y lean el primer par juntas para recordar el orden.',
      example: 'Di: "Triángulo, círculo... triángulo, círculo... ¡sigue triángulo!".',
      ifDifficult: 'Acepta cualquier aproximación al triángulo o cuadrado; el logro principal es identificar qué figura corresponde.',
      whatToObserve: 'Observa si ya logra leer el patrón de izquierda a derecha con poca ayuda.',
      closingQuestions: [
        '¿Qué figura dibujaste en las dos filas de abajo?',
        '¿Qué fila descubriste más rápido?',
      ],
    },
    simplifiedVersion: 'Resuelvan una fila a la vez tapando las demás con una hoja blanca para evitar distracciones.',
    additionalChallenge: 'Pídele que invente una serie de colores usando dos crayones en el margen de una hoja reciclada.',
    closingMessage: '¡Súper ordenado tu mercado, {name}! Borreguito aplaude feliz.',
    audioFiles: makeAudioFiles(11, 'Martes'),
    worksheetPreview: makeWorksheetPreview(77),
    worksheetTargetArea: TARGET_AREAS.martesFigures('Dibuja la figura que sigue en cada casilla vacía'),
  },
  {
    id: 's11-miercoles',
    week: 11,
    day: 'Miércoles',
    dayIndex: 3,
    title: 'Techos',
    characterId: 'borreguito',
    bookPage: 78,
    learningArea: 'Trazar',
    learningObjective: 'Trazar líneas quebradas en picos de techos manteniendo el control en los cambios de dirección.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 78' },
      { id: 'crayones', name: 'Crayón o lápiz grueso' },
    ],
    welcomeMessage:
      '¡Beee, {name}! Los puestos del mercado tienen techos en piquito para cubrir del sol. ¡Vamos a recorrerlos hasta la estrella!',
    childInstructions: [
      'Pon el dedo en el punto grande de la izquierda y sigue las pistas hasta la estrella.',
      'Recorre cada camino otra vez con un crayón.',
    ],
    nowYourTurnPrompt:
      '¡Traza los techos del mercado en la página 78, {name}! Sigue primero con tu dedito y después con crayón.',
    demonstrationType: 'tracing',
    demonstrationConfig: {
      tracingVariant: 'roofs',
      interactiveHint: 'Sube al piquito del techo, baja, vuelve a subir y llega a la estrella.',
    },
    demonstrationSteps: [
      {
        title: 'Empieza en el punto verde',
        spokenText: 'Pon tu dedito en el punto grande de la izquierda.',
        caption: 'Inicio en el punto verde.',
      },
      {
        title: 'Sube y baja formando techos',
        spokenText: 'Sube hasta la punta del primer techo... ¡baja! Sube al segundo techo... ¡y baja hasta la estrella!',
        caption: 'Dos techos en piquito hasta la meta.',
      },
      {
        title: 'Ahora con tu crayón',
        spokenText: 'Pruébalo en la pantalla y después haz los tres caminos de techos en tu cuaderno.',
        caption: '¡Se vale levantar la mano y descansar!',
      },
    ],
    visualVocabulary: ['camino', 'pista', 'recorrido'],
    parentGuide: {
      whatWillLearn: 'Precisión en trazos angulares y comparación con la soltura ganada desde las primeras semanas.',
      howToExplain: 'Comparen cómo los techos parecen triángulos abiertos por abajo.',
      example: 'Di: "¡Un techo para las frutas... y otro techo para las flores!".',
      ifDifficult: 'Hagan una pausita breve en cada esquina para girar la dirección del crayón sin apuro.',
      whatToObserve: 'Observa cuánto ha mejorado su orientación hacia la meta desde la semana 5.',
      closingQuestions: [
        '¿De qué color pusiste los techos de tu mercado?',
        '¿Qué te gustaría poner debajo de esos techos?',
      ],
    },
    simplifiedVersion: 'Traza primero un solo techo, descansa las manos sacudiéndolas suavemente, y luego haz el siguiente.',
    additionalChallenge: 'Pídele que diga "arriba" en cada punta y "abajo" en el centro.',
    closingMessage: '¡Qué techos tan firmes hiciste, {name}! Borreguito ya tiene sombra.',
    audioFiles: makeAudioFiles(11, 'Miércoles'),
    worksheetPreview: makeWorksheetPreview(78),
    worksheetTargetArea: TARGET_AREAS.miercolesPaths('Recorre los 3 caminos de techos'),
  },
  {
    id: 's11-jueves',
    week: 11,
    day: 'Jueves',
    dayIndex: 4,
    title: 'Cada cosa en su lugar',
    characterId: 'borreguito',
    bookPage: 79,
    learningArea: 'Explorar',
    learningObjective: 'Clasificar objetos reales emparejando dos calcetines iguales y dibujar el par encontrado.',
    estimatedMinutes: 12,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 79' },
      { id: 'calcetines', name: 'Calcetines limpios', note: 'Varios para buscar un par' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Borreguito mezcló sus calcetines y necesita ayuda para encontrar dos que sean iguales y formen un par.',
    childInstructions: [
      'Busca dos calcetines que formen un par.',
      'Dibuja los dos calcetines del par en el recuadro.',
    ],
    nowYourTurnPrompt:
      '¡A buscar pares de calcetines en casa, {name}! Cuando encuentres dos iguales, dibújalos juntitos en la página 79.',
    demonstrationType: 'experiment',
    demonstrationConfig: {
      experimentScene: 'sock-pair',
      interactiveHint: 'Toca dos calcetines iguales para formar un par y ver en qué se parecen.',
    },
    demonstrationSteps: [
      {
        title: '¿Qué es un par?',
        spokenText: 'Un par son dos cosas iguales que hacen equipo, como dos calcetines del mismo color y tamaño.',
        caption: 'Dos iguales forman un par.',
      },
      {
        title: 'Compara y busca el igual',
        spokenText: 'Mira el color y los dibujitos de un calcetín, y busca entre los demás cuál es igual y cuáles son diferentes.',
        caption: 'Toca dos calcetines iguales para practicar.',
      },
      {
        title: 'Dibuja tu par de calcetines',
        spokenText: 'Cuando armes tu par real en casa, ponlos al lado de tu cuaderno y dibuja los dos calcetines en la página 79.',
        caption: 'Dibuja tus dos calcetines iguales.',
      },
    ],
    visualVocabulary: ['par', 'igual', 'diferente'],
    parentGuide: {
      whatWillLearn: 'Clasificación visual por color/diseño, concepto de "par" (2 iguales) y colaboración en el orden del hogar.',
      howToExplain: 'Pon 4 o 6 calcetines limpios mezclados en la cama o mesa (2 o 3 pares muy distintos entre sí) y busquen juntos los iguales.',
      example: 'Di: "Tengo este calcetín azul. ¿Este rojo es igual o diferente? ¡Diferente! Vamos a buscar el otro azul".',
      ifDifficult: 'Reduce la pila a solo 3 calcetines: dos iguales y uno muy diferente.',
      whatToObserve: 'Observa en qué se fija (color, tamaño, rayas) y anota qué descubrió en "Mi descubrimiento".',
      closingQuestions: [
        '¿En qué se parecen tus dos calcetines?',
        '¿Qué otras cosas en casa vienen en par (zapatos, guantes, orejas)?',
      ],
    },
    simplifiedVersion: 'Presenta solo dos pares de colores muy contrastantes (por ejemplo, blanco y rojo).',
    additionalChallenge: 'Invítalo a doblar juntos el par de calcetines y ayudar a guardarlos en su lugar.',
    closingMessage: '¡Encontraste el par perfecto, {name}! Borreguito tiene los pies calientitos.',
    audioFiles: makeAudioFiles(11, 'Jueves'),
    worksheetPreview: makeWorksheetPreview(79),
    worksheetTargetArea: TARGET_AREAS.juevesExplore('Dibuja los dos calcetines del par'),
  },
  {
    id: 's11-viernes',
    week: 11,
    day: 'Viernes',
    dayIndex: 5,
    title: 'Mi puesto de venta',
    characterId: 'borreguito',
    bookPage: 80,
    learningArea: 'Crear',
    learningObjective: 'Planear qué vender, dibujar una mesa y colocar el producto elegido encima de ella.',
    estimatedMinutes: 15,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 80' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Beee, hola {name}! Hoy vamos a montar tu propio puesto de venta. Dibujaremos una mesa y pondremos tu producto encima.',
    childInstructions: [
      'Elige lo que venderías en tu tienda.',
      'Dibuja una mesa y coloca tu producto encima.',
    ],
    nowYourTurnPrompt:
      '¡A montar tu puesto, {name}! En la página 80, dibuja una mesa y coloca encima lo que elegiste vender.',
    demonstrationType: 'progressive-drawing',
    demonstrationConfig: {
      drawingScene: 'market-table',
      interactiveHint: 'Mira cómo primero aparece la mesa y luego se colocan los productos encima.',
    },
    demonstrationSteps: [
      {
        title: 'Elige tu producto',
        spokenText: '¿Qué pondrás en tu puesto hoy? Pueden ser frutas, flores, pasteles, juguetes o libros.',
        caption: 'Elige lo que venderás.',
      },
      {
        title: 'Dibuja primero la mesa',
        spokenText: 'Trazamos una línea horizontal larga y dos patitas abajo para hacer la mesa de tu puesto.',
        caption: 'Una mesa firme en la parte de abajo.',
      },
      {
        title: 'Coloca tu producto encima',
        spokenText: 'Ahora dibuja tu producto encima de la mesa para que todos los clientes lo puedan ver.',
        caption: 'Tu producto va ENCIMA de la mesa.',
      },
    ],
    visualVocabulary: ['encima', 'imagina'],
    parentGuide: {
      whatWillLearn: 'Relación espacial "encima", planificación creativa y presentación oral de una idea propia.',
      howToExplain: 'Miren la mesa real donde están trabajando: "Mira, tus crayones están encima de la mesa. Así pondremos tus productos".',
      example: 'Di: "Primero hacemos la mesa... ¡listo! Ahora, ¿qué ponemos encima para vender?".',
      ifDifficult: 'Traza una línea horizontal suave como mesa para que tu peque dibuje encima todo lo que quiera vender.',
      whatToObserve: 'Observa si dibuja los productos encima de la mesa y pídele que presente su puesto.',
      closingQuestions: [
        '¿Cuánto cuesta o qué hay que hacer para llevarse uno?',
        '¿Qué título le ponemos a tu puesto de venta?',
      ],
    },
    simplifiedVersion: 'Dibuja un solo producto grande encima de una línea recta que represente la mesa.',
    additionalChallenge: 'Agrega un letrerito arriba del puesto o un techo de colores.',
    closingMessage: '¡Tu puesto se ve increíble, {name}! Completaste la Semana 11 con Borreguito.',
    audioFiles: makeAudioFiles(11, 'Viernes'),
    worksheetPreview: makeWorksheetPreview(80),
    worksheetTargetArea: TARGET_AREAS.viernesCreate('Dibuja una mesa y coloca tu producto encima'),
  },

  // =========================================================================
  // SEMANA 12: LA FERIA DE KUKO (Conejito, pp. 83–87)
  // =========================================================================
  {
    id: 's12-lunes',
    week: 12,
    day: 'Lunes',
    dayIndex: 1,
    title: 'Mi mejor aventura',
    characterId: 'conejito',
    bookPage: 83,
    learningArea: 'Conversar',
    learningObjective: 'Revisar sus trabajos anteriores del cuaderno, elegir su hoja favorita y contar por qué le gustó.',
    estimatedMinutes: 12,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 83 y hojas anteriores' },
      { id: 'trabajos', name: 'Tus dibujos anteriores' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Soy Conejito y llegamos a la última semana: ¡La feria de Kuko! Hojemos tu cuaderno para elegir tu aventura favorita.',
    childInstructions: [
      'Señala tu hoja favorita y di qué te gustó.',
      'Dibuja algo que te gustó de esa hoja en el cuadro de la derecha.',
    ],
    nowYourTurnPrompt:
      '¡Mira todo lo que lograste, {name}! Elige tu hoja favorita de tu cuaderno y dibuja algo de ella en la página 83.',
    demonstrationType: 'movement',
    demonstrationConfig: {
      movementScene: 'favorite-sheet',
      interactiveHint: 'Recorre los recuerdos de tus aventuras con Kuko y sus amigos para elegir tu favorita.',
    },
    demonstrationSteps: [
      {
        title: 'Hojea tu cuaderno con calma',
        spokenText: 'Mira con tu familia las páginas que ya pintaste y dibujaste en estas semanas. ¡Cuántas aventuras viviste!',
        caption: 'Recuerda tus dibujos y juegos.',
      },
      {
        title: 'Señala tu hoja favorita',
        spokenText: 'Cuando encuentres la que más te gustó, señálala con tu dedito y cuenta por qué te gustó tanto.',
        caption: 'Señala tu favorita y cuéntalo.',
      },
      {
        title: 'Dibuja un recuerdo en la página 83',
        spokenText: 'Ahora dibuja algo de esa hoja favorita en el cuadro de la derecha en la página 83.',
        caption: 'Dibuja algo de tu aventura favorita.',
      },
    ],
    visualVocabulary: ['senalar', 'observar'],
    parentGuide: {
      whatWillLearn: 'Memoria autobiográfica, metacognición temprana (reconocer sus propios gustos y logros) y autoestima.',
      howToExplain: 'Disfruten juntos mirando las páginas pasadas como si fuera un álbum de fotos. Haz comentarios afectuosos sobre su progreso.',
      example: 'Di: "¡Mira tu primer dibujo de la semana 1 y mira cómo dibujas ahora! ¿Cuál hoja es tu favorita?".',
      ifDifficult: 'Elige tú 3 hojas muy distintas (por ejemplo, la capa, la flor y el barco) y pregúntale cuál le gusta más.',
      whatToObserve: 'Anota en "Lo que conté" cuál fue su hoja favorita y qué dijo sobre ella.',
      closingQuestions: [
        '¿Qué personaje amigo de Kuko te gustó más?',
        '¿Qué juego quieres volver a hacer otro día?',
      ],
    },
    simplifiedVersion: 'Miren solo 2 o 3 hojas favoritas y dibujen un pequeño detalle de la elegida.',
    additionalChallenge: 'Pídele que te cuente qué hizo con las manos o con el cuerpo en esa actividad que eligió.',
    closingMessage: '¡Cuántas aventuras hermosas recuerdas, {name}! Conejito está muy orgullosa de ti.',
    audioFiles: makeAudioFiles(12, 'Lunes'),
    worksheetPreview: makeWorksheetPreview(83),
    worksheetTargetArea: TARGET_AREAS.lunesDrawing('Dibuja algo que te gustó de tu hoja favorita'),
  },
  {
    id: 's12-martes',
    week: 12,
    day: 'Martes',
    dayIndex: 2,
    title: 'Dos grupos',
    characterId: 'conejito',
    bookPage: 84,
    learningArea: 'Pensar',
    learningObjective: 'Juntar y colorear dos grupos de figuras por fila comprobando el total de 3 en todas las filas.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 84' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! En la feria de Kuko, Conejito preparó nuestro último juego de dos grupos. ¡Vamos a colorear y contar hasta tres!',
    childInstructions: [
      'Colorea las figuras de los dos cuadros de arriba.',
      'Cuenta todas las que pintaste y repite el juego en las otras filas.',
    ],
    nowYourTurnPrompt:
      '¡Tu turno en la página 84, {name}! Pinta los dos grupos de cada fila y cuenta todas las figuras juntas.',
    demonstrationType: 'counting',
    demonstrationConfig: {
      countingRows: [
        { shape: 'triangle', leftCount: 1, rightCount: 2, mode: 'combine' },
        { shape: 'circle', leftCount: 2, rightCount: 1, mode: 'combine' },
        { shape: 'square', leftCount: 1, rightCount: 2, mode: 'combine' },
      ],
      interactiveHint: 'Colorea tocando todas las figuras de cada fila y cuenta: 1, 2, 3.',
    },
    demonstrationSteps: [
      {
        title: 'Triángulos de la feria',
        spokenText: 'Arriba hay un triángulo y dos triángulos. Vamos a pintarlos todos y contar: uno, dos, tres.',
        caption: '1 y 2 juntos son 3.',
      },
      {
        title: 'Círculos y cuadrados',
        spokenText: 'En medio hay dos círculos y un círculo; abajo un cuadrado y dos cuadrados. ¡Píntalos todos!',
        caption: 'Colorea ambos cuadros en cada fila.',
      },
      {
        title: '¡Comprueba el total!',
        spokenText: 'Toca y cuenta cada fila. ¡Todas tienen tres figuras! Ahora hazlo en tu cuaderno.',
        caption: 'Total por fila: 3.',
      },
    ],
    visualVocabulary: ['grupo', 'figura', 'senalar'],
    parentGuide: {
      whatWillLearn: 'Consolidación del conteo hasta 3 y seguridad al unir dos conjuntos pequeños.',
      howToExplain: 'Deja que tu peque te guíe hoy a ti: pregúntale "¿Qué tenemos que hacer primero en esta hoja?".',
      example: 'Di: "¡Qué rápido cuentas ya! Toca cada figura para que yo te escuche".',
      ifDifficult: 'Acompaña con tu dedo tocando una por una y celebra cada fila que termina.',
      whatToObserve: 'Observa la confianza con la que cuenta y reconoce triángulos, círculos y cuadrados.',
      closingQuestions: [
        '¿Cuántas figuras pintaste en cada fila?',
        '¿Qué figura dibujaste o pintaste con tus colores favoritos?',
      ],
    },
    simplifiedVersion: 'Pueden pintar una fila con un color festivo y contar juntos hasta 3.',
    additionalChallenge: 'Pídele que cuente cuántas figuras pintó en las dos primeras filas juntas o que señale todos los círculos.',
    closingMessage: '¡Conteo de feria perfecto, {name}! Conejito da un gran salto de alegría.',
    audioFiles: makeAudioFiles(12, 'Martes'),
    worksheetPreview: makeWorksheetPreview(84),
    worksheetTargetArea: TARGET_AREAS.martesFigures('Colorea ambos cuadros de cada fila y cuenta el total'),
  },
  {
    id: 's12-miercoles',
    week: 12,
    day: 'Miércoles',
    dayIndex: 3,
    title: 'La gran ruta',
    characterId: 'conejito',
    bookPage: 85,
    learningArea: 'Trazar',
    learningObjective: 'Recorrer la gran ruta curva de la feria combinando movimientos suaves hacia la meta.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 85' },
      { id: 'crayones', name: 'Crayón o lápiz grueso' },
    ],
    welcomeMessage:
      '¡Llegamos a la gran ruta de la feria, {name}! Conejito puso pistas que suben y bajan suavecito hasta la gran estrella.',
    childInstructions: [
      'Pon el dedo en el punto grande de la izquierda y sigue las pistas hasta la estrella.',
      'Recorre cada camino otra vez con un crayón.',
    ],
    nowYourTurnPrompt:
      '¡Recorre la gran ruta en la página 85, {name}! Primero con tu dedo y luego con tu crayón favorito hasta la estrella.',
    demonstrationType: 'tracing',
    demonstrationConfig: {
      tracingVariant: 'grand-route',
      interactiveHint: 'Sigue la gran ruta suave desde el punto verde hasta la estrella de la feria.',
    },
    demonstrationSteps: [
      {
        title: 'Empieza en el punto verde',
        spokenText: 'Pon tu dedito en el punto grande de la izquierda. ¡Comienza la gran ruta de la feria!',
        caption: 'Inicio en el punto verde.',
      },
      {
        title: 'Sigue las curvas variadas',
        spokenText: 'Avanza suavecito, sube una pequeña lomita, baja despacio y sube una curva más grande hasta tocar la estrella.',
        caption: 'Curvas fluidas hasta la meta.',
      },
      {
        title: '¡Gran ruta completada!',
        spokenText: 'Practica aquí y luego recorre los tres caminos en tu cuaderno. ¡Mira cuánto has mejorado trazando!',
        caption: '¡Última misión de trazos!',
      },
    ],
    visualVocabulary: ['camino', 'recorrido', 'pista'],
    parentGuide: {
      whatWillLearn: 'Fluidez y control sostenido del trazo curvo largo de izquierda a derecha.',
      howToExplain: 'Al terminar, abran un momentito la página 8 (Semana 1) y comparen con la página 85 para celebrar el avance.',
      example: 'Di: "¡Mira qué seguro mueves tu crayón ahora en la gran ruta!".',
      ifDifficult: 'Recuérdale que se vale levantar la mano y respirar antes de seguir el último tramo.',
      whatToObserve: 'Observa la postura de la mano, la seguridad del trazo y la orientación constante hacia la estrella.',
      closingQuestions: [
        '¿Qué caminito de todo el cuaderno te gustó más recorrer?',
        '¿Sientes tu mano más fuerte para dibujar ahora?',
      ],
    },
    simplifiedVersion: 'Recorre la gran ruta con un crayón bien grueso y celebra cada estrella alcanzada.',
    additionalChallenge: 'Usa varios colores seguidos sobre la gran ruta para hacer un camino de feria multicolor.',
    closingMessage: '¡Superaste la gran ruta de la feria, {name}! Conejito celebra contigo.',
    audioFiles: makeAudioFiles(12, 'Miércoles'),
    worksheetPreview: makeWorksheetPreview(85),
    worksheetTargetArea: TARGET_AREAS.miercolesPaths('Recorre los 3 caminos de la gran ruta'),
  },
  {
    id: 's12-jueves',
    week: 12,
    day: 'Jueves',
    dayIndex: 4,
    title: 'Yo enseño',
    characterId: 'conejito',
    bookPage: 86,
    learningArea: 'Explorar',
    learningObjective: 'Asumir el rol de maestro eligiendo un gesto aprendido para enseñarlo a su familia y dibujarlo.',
    estimatedMinutes: 12,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 86' },
      { id: 'trabajos', name: 'Trabajos anteriores', note: 'Para recordar gestos' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Hola, profe {name}! Hoy tú eres quien enseña. Elige un gesto que aprendimos en estas aventuras y enséñaselo a tu familia.',
    childInstructions: [
      'Elige un gesto aprendido y enséñalo a tu familia.',
      'Dibuja el gesto que enseñaste en el recuadro.',
    ],
    nowYourTurnPrompt:
      '¡Ahora te toca ser el maestro, {name}! Enseña tu gesto a tu familia y luego dibújalo en el recuadro de la página 86.',
    demonstrationType: 'expressions',
    demonstrationConfig: {
      expressionMode: 'teach-gesture',
      interactiveHint: 'Elige un gesto (sonrisa, lluvia con deditos, espejo o abrazo) para enseñárselo a tu familia.',
    },
    demonstrationSteps: [
      {
        title: 'Recuerda los gestos que aprendiste',
        spokenText: 'Aprendimos a hacer cara alegre, el espejo con la mano, la lluvia con los dedos, las alas de avión y pedir un abrazo.',
        caption: 'Elige el gesto que quieras enseñar.',
      },
      {
        title: '¡Tú eres el maestro hoy!',
        spokenText: 'Haz el gesto despacio frente a tu familia y pídeles que te imiten. ¡Mira qué bien aprenden de ti!',
        caption: 'Enseña tu gesto y mira cómo te imitan.',
      },
      {
        title: 'Dibuja el gesto que enseñaste',
        spokenText: 'Ahora dibuja en la página 86 ese gesto tan padre que les enseñaste.',
        caption: 'Dibuja el gesto en el recuadro.',
      },
    ],
    visualVocabulary: ['gesto', 'imitar', 'observar'],
    parentGuide: {
      whatWillLearn: 'Confianza en sí mismo, liderazgo lúdico y consolidación de aprendizajes al explicarlos a otros.',
      howToExplain: 'Tómate muy en serio el rol de "alumno": pregunta con curiosidad "¿Así pongo las manos? ¿Me salió bien, profe?".',
      example: 'Di: "¡Hoy tú eres mi maestro! Enséñame cómo se hace ese gesto paso a paso".',
      ifDifficult: 'Recuérdale dos opciones fáciles: la sonrisa alegre o los deditos de lluvia.',
      whatToObserve: 'Observa su alegría al enseñar y anota sus palabras en "Mi descubrimiento".',
      closingQuestions: [
        '¿Cómo se sintió ser el maestro hoy?',
        '¿Qué tan bien lo hicimos nosotros?',
      ],
    },
    simplifiedVersion: 'Ensayen el gesto de la sonrisa grande o levantar la mano como espejo, y dibújenlo juntos.',
    additionalChallenge: 'Pídele que enseñe un segundo gesto a otro familiar o a uno de sus peluches.',
    closingMessage: '¡Eres el mejor maestro de la feria, {name}! Conejito te da un aplauso gigante.',
    audioFiles: makeAudioFiles(12, 'Jueves'),
    worksheetPreview: makeWorksheetPreview(86),
    worksheetTargetArea: TARGET_AREAS.juevesExplore('Dibuja el gesto que enseñaste'),
  },
  {
    id: 's12-viernes',
    week: 12,
    day: 'Viernes',
    dayIndex: 5,
    title: 'Mi exposición',
    characterId: 'conejito',
    bookPage: 87,
    learningArea: 'Crear',
    learningObjective: 'Celebrar todo el recorrido eligiendo un color festivo y diseñando su propia medalla con listón.',
    estimatedMinutes: 15,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 87' },
      { id: 'trabajos', name: 'Tus hojas guardadas', note: 'Para tu exposición familiar' },
      { id: 'crayones', name: 'Tus colores más festivos' },
    ],
    welcomeMessage:
      '¡Felicidades, {name}! Llegamos a la gran exposición final de las 12 semanas. Hoy diseñarás tu propia medalla con un listón para celebrar todo lo que aprendiste.',
    childInstructions: [
      'Elige un color para celebrar algo que aprendiste.',
      'Dibuja una medalla con un listón para colgarla.',
    ],
    nowYourTurnPrompt:
      '¡A celebrar tus 12 semanas de aventuras, {name}! En la página 87, dibuja una gran medalla con su listón y preparen su pequeña exposición familiar.',
    demonstrationType: 'progressive-drawing',
    demonstrationConfig: {
      drawingScene: 'victory-medal',
      interactiveHint: 'Elige un color festivo para tu medalla y mira cómo se dibuja el círculo brillante y el listón.',
    },
    demonstrationSteps: [
      {
        title: 'Elige tu color de celebración',
        spokenText: 'Escoge el color que más te haga sentir orgulloso y feliz por todo lo que aprendiste con Kuko y sus amigos.',
        caption: 'Tu color favorito de celebración.',
      },
      {
        title: 'Dibuja la medalla redonda',
        spokenText: 'Primero dibujamos un círculo grande y bonito. Puedes ponerle una estrella o una carita feliz adentro.',
        caption: 'Un círculo grande para la medalla.',
      },
      {
        title: 'Agrega el listón para colgarla',
        spokenText: 'Arriba de la medalla trazamos dos cintas o un arco como listón para colgarla. ¡Felicidades, completaste las 60 aventuras!',
        caption: '¡Tu medalla de campeón está lista!',
      },
    ],
    visualVocabulary: ['medalla', 'figura', 'imagina'],
    parentGuide: {
      whatWillLearn: 'Sentido de logro, orgullo por su esfuerzo y cierre afectivo en familia.',
      howToExplain: 'Extiendan en la mesa o peguen en la pared algunas hojas de las 12 semanas para hacer "Mi pequeña exposición" (página 89) y entreguen el Diploma (página 90).',
      example: 'Di en voz alta un avance concreto que observaste, por ejemplo: "Hoy encontraste otra manera de resolverlo y me encantó verte intentar".',
      ifDifficult: 'Dibuja un círculo suave para la medalla y deja que tu peque la decore y trace el listón de colores.',
      whatToObserve: 'Pídele que presente su medalla y su exposición. Después pasen a la sección "Mis logros" para imprimir su Diploma personalizado.',
      closingQuestions: [
        '¿Qué es lo que ahora puedes hacer que antes te costaba?',
        '¿Qué misión te gustaría volver a repetir conmigo?',
      ],
    },
    simplifiedVersion: 'Dibuja un círculo grande pintado de su color favorito con dos rayitas arriba como listón.',
    additionalChallenge: 'Recorten una tira de papel o listón real para hacerle una medalla física y entregarla junto con el diploma.',
    closingMessage: '¡LO LOGRASTE, {name}! Completaste las 12 semanas y las 60 aventuras con Kuko y todos sus amigos. ¡Ve por tu Diploma!',
    audioFiles: makeAudioFiles(12, 'Viernes'),
    worksheetPreview: makeWorksheetPreview(87),
    worksheetTargetArea: TARGET_AREAS.viernesCreate('Dibuja tu medalla con un listón'),
  },
];
