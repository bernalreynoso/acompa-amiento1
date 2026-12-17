import { Activity } from '../types/kuko';
import { makeAudioFiles, makeWorksheetPreview, TARGET_AREAS } from './activityHelpers';

export const ACTIVITIES_WEEKS_1_TO_4: Activity[] = [
  // =========================================================================
  // SEMANA 1: ASÍ SOY YO (Kuko, pp. 6–10)
  // =========================================================================
  {
    id: 's01-lunes',
    week: 1,
    day: 'Lunes',
    dayIndex: 1,
    title: 'Mi cara',
    characterId: 'kuko',
    bookPage: 6,
    learningArea: 'Conversar',
    learningObjective: 'Reconocer y nombrar ojos, nariz y boca, y representarlos en un dibujo sencillo.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 6' },
      { id: 'crayones', name: 'Crayones o colores' },
      { id: 'lapiz', name: 'Lápiz grueso' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Soy Kuko. ¿Sabías que con nuestra carita podemos ver, sonreír y decir muchas cosas? Hoy vamos a descubrir cómo es tu cara.',
    childInstructions: [
      'Señala tus ojos y tu boca. Cuenta qué haces con ellos.',
      'Dibuja tu cara con ojos y boca en el cuadro de la derecha.',
    ],
    nowYourTurnPrompt:
      '¡Ahora te toca, {name}! Toma tus colores y dibuja tu carita en el cuadro grande de la derecha en la página 6.',
    demonstrationType: 'face-drawing',
    demonstrationConfig: {
      drawingScene: 'face',
      interactiveHint: 'Toca los ojos, la nariz y la boca de Kuko, o mira cómo se dibuja una carita paso a paso.',
    },
    demonstrationSteps: [
      {
        title: 'Conoce los ojos de Kuko',
        spokenText: 'Estos son mis ojos. Con ellos puedo ver. ¿Dónde están tus ojos?',
        caption: 'Toca los ojos de Kuko y luego señala los tuyos.',
      },
      {
        title: 'Conoce la nariz y la boca',
        spokenText: 'Aquí está mi nariz para oler y mi boca para hablar y sonreír. ¿Dónde está tu boca?',
        caption: 'Toca la nariz y la boca de Kuko y haz una sonrisa.',
      },
      {
        title: 'Primero: un círculo grande',
        spokenText: 'Para dibujar una carita, primero hacemos un círculo grande como una pelota.',
        caption: 'Un círculo grande forma la cabeza.',
      },
      {
        title: 'Después: ojos, nariz y sonrisa',
        spokenText: 'Ahora ponemos dos ojitos, una nariz chiquita y una boca muy sonriente. ¡Qué bonita carita!',
        caption: 'Dos ojos, una nariz y una gran sonrisa.',
      },
    ],
    visualVocabulary: ['senalar', 'gesto', 'figura'],
    parentGuide: {
      whatWillLearn: 'A reconocer partes de su rostro, expresar para qué sirven y hacer su primer autorretrato sencillo.',
      howToExplain: 'Siéntense frente a frente o frente a un espejo. Primero señalen juntos ojos y boca en ustedes mismos antes de pasar al papel.',
      example: 'Puedes decir: "Mira, con mis ojos te veo. Ahora enséñame dónde están tus ojitos".',
      ifDifficult: 'Si le cuesta dibujar una cara, comienza haciendo tú un círculo grande suave y permite que tu peque agregue los ojos y la boca.',
      whatToObserve: 'Observa si señala correctamente sus ojos y boca y si dice alguna palabra o gesto sobre lo que hace con ellos.',
      closingQuestions: [
        '¿Qué fue lo primero que dibujaste de tu cara?',
        '¿Qué te gusta ver con tus ojitos?',
      ],
    },
    simplifiedVersion: 'Dibuja un círculo suave en la hoja y deja que solo coloque dos puntitos para los ojos y una rayita para la boca.',
    additionalChallenge: 'Invítalo a agregar orejas, cabello o cejas mientras los toca en su propia cabeza.',
    closingMessage: '¡Lo lograste, {name}! Me encantó conocer tu carita y ver tu dibujo.',
    audioFiles: makeAudioFiles(1, 'Lunes'),
    worksheetPreview: makeWorksheetPreview(6),
    worksheetTargetArea: TARGET_AREAS.lunesDrawing('Dibuja tu cara en este cuadro'),
  },
  {
    id: 's01-martes',
    week: 1,
    day: 'Martes',
    dayIndex: 2,
    title: 'Una colección',
    characterId: 'kuko',
    bookPage: 7,
    learningArea: 'Pensar',
    learningObjective: 'Seleccionar 1 figura en cada fila y contar en voz alta señalando una por una.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 7' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Hoy Kuko quiere armar una colección muy bonita de figuras. Vamos a pintar solo una en cada fila.',
    childInstructions: [
      'Colorea 1 figura por fila.',
      'Toca las que pintaste mientras cuentas en voz alta.',
    ],
    nowYourTurnPrompt:
      '¡Ahora es tu turno, {name}! En la página 7, pinta solo 1 figura en cada fila y cuéntalas tocándolas con tu dedito.',
    demonstrationType: 'counting',
    demonstrationConfig: {
      countingRows: [
        { shape: 'circle', leftCount: 2, mode: 'pick-one' },
        { shape: 'square', leftCount: 2, mode: 'pick-one' },
        { shape: 'triangle', leftCount: 2, mode: 'pick-one' },
      ],
      interactiveHint: 'Toca una figura en cada fila para colorearla y luego cuéntalas con Kuko.',
    },
    demonstrationSteps: [
      {
        title: 'Mira la primera fila de círculos',
        spokenText: 'En la primera fila hay dos círculos. Vamos a pintar solo uno y dejar el otro en blanco.',
        caption: 'Elige y pinta 1 círculo.',
      },
      {
        title: 'Pinta uno en la fila de cuadrados',
        spokenText: 'Ahora bajamos a los cuadrados. Pintamos solo uno. ¡Muy bien!',
        caption: 'Elige y pinta 1 cuadrado.',
      },
      {
        title: 'Pinta uno en la fila de triángulos',
        spokenText: 'En la última fila pintamos un triángulo y dejamos uno sin pintar.',
        caption: 'Elige y pinta 1 triángulo.',
      },
      {
        title: 'Contamos las que pintamos',
        spokenText: 'Ahora toca cada figura pintada y cuenta conmigo: uno, dos, tres. ¡Son tres figuras en tu colección!',
        caption: 'Toca y cuenta: 1, 2, 3.',
      },
    ],
    visualVocabulary: ['coleccion', 'figura', 'senalar'],
    parentGuide: {
      whatWillLearn: 'Correspondencia uno a uno al contar hasta 3 y autocontrol para pintar solo una figura por fila.',
      howToExplain: 'Tapa con tu mano las filas de abajo para mirar una sola fila a la vez. Pregunta: "¿Cuál quieres pintar en esta fila?".',
      example: 'Di: "Pintamos este círculo y el otro se queda descansando en blanco".',
      ifDifficult: 'Si quiere pintar las dos figuras de una fila, pon tu dedo suavemente sobre la que se queda en blanco para ayudarlo a recordar.',
      whatToObserve: 'Fíjate si toca una figura por cada número que dice al contar: uno, dos, tres.',
      closingQuestions: [
        '¿Cuántas figuras pintaste en total?',
        '¿Cuál figura te gustó más pintar?',
      ],
    },
    simplifiedVersion: 'Trabajen únicamente con las dos primeras filas y cuenten juntos "uno, dos".',
    additionalChallenge: 'Pídele que nombre los colores que usó en cada figura de su colección.',
    closingMessage: '¡Excelente conteo, {name}! Tu colección de figuras quedó increíble.',
    audioFiles: makeAudioFiles(1, 'Martes'),
    worksheetPreview: makeWorksheetPreview(7),
    worksheetTargetArea: TARGET_AREAS.martesFigures('Colorea 1 figura en cada fila'),
  },
  {
    id: 's01-miercoles',
    week: 1,
    day: 'Miércoles',
    dayIndex: 3,
    title: 'Rampas suaves',
    characterId: 'kuko',
    bookPage: 8,
    learningArea: 'Trazar',
    learningObjective: 'Coordinar ojo y mano siguiendo un trazo diagonal suave de izquierda a derecha.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 8' },
      { id: 'crayones', name: 'Crayón grueso' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Mira estas rampas suaves. Kuko puso unas pistas de puntitos para llegar hasta la estrella.',
    childInstructions: [
      'Pon el dedo en el punto grande de la izquierda y sigue las pistas hasta la estrella.',
      'Recorre cada camino otra vez con un crayón.',
    ],
    nowYourTurnPrompt:
      '¡A trazar en tu cuaderno, {name}! En la página 8, primero sigue las tres rampas con tu dedito y después con tu crayón favorito.',
    demonstrationType: 'tracing',
    demonstrationConfig: {
      tracingVariant: 'ramps',
      interactiveHint: 'Mira el crayón bajar la rampa y luego practica pasando tu dedo o mouse del punto verde a la estrella.',
    },
    demonstrationSteps: [
      {
        title: 'Encuentra el punto verde',
        spokenText: 'Pon tu dedito en el punto grande de la izquierda. Ahí empieza el camino.',
        caption: 'Empieza en el punto verde.',
      },
      {
        title: 'Sigue las pistas despacito',
        spokenText: 'Desliza tu dedito siguiendo los puntitos como si bajaras por una resbaladilla suave.',
        caption: 'Sigue los puntitos sin prisa.',
      },
      {
        title: '¡Llega hasta la estrella!',
        spokenText: 'Sigue hasta tocar la estrella verde. ¡Llegaste! Ahora inténtalo aquí en la pantalla y luego en tu cuaderno.',
        caption: 'Meta: la estrella verde.',
      },
    ],
    visualVocabulary: ['pista', 'camino', 'recorrido'],
    parentGuide: {
      whatWillLearn: 'Dirección de izquierda a derecha, control del brazo y coordinación ojo-mano para trazos diagonales.',
      howToExplain: 'Haz primero el movimiento en el aire como una resbaladilla y después sobre el papel con el dedo índice antes de usar crayón.',
      example: 'Puedes decir: "¡Vamos a resbalarnos desde el punto verde hasta la estrella!".',
      ifDifficult: 'Sostén la hoja firmemente para que no se mueva y recuérdale que se vale levantar la mano y descansar.',
      whatToObserve: 'Observa si orienta el trazo desde el punto hacia la estrella, sin preocuparte si se sale un poquito de los puntos.',
      closingQuestions: [
        '¿Qué camino se sintió más fácil de seguir?',
        '¿Quieres recorrer una rampa con otro color?',
      ],
    },
    simplifiedVersion: 'Usa un crayón grueso o gis y haz solo una o dos rampas haciendo una pausa entre cada una.',
    additionalChallenge: 'Recorre cada rampa con dos colores distintos como si fuera un arcoíris.',
    closingMessage: '¡Qué gran pulso tienes, {name}! Llegaste a todas las estrellas.',
    audioFiles: makeAudioFiles(1, 'Miércoles'),
    worksheetPreview: makeWorksheetPreview(8),
    worksheetTargetArea: TARGET_AREAS.miercolesPaths('Sigue cada rampa del punto a la estrella'),
  },
  {
    id: 's01-jueves',
    week: 1,
    day: 'Jueves',
    dayIndex: 4,
    title: 'Mis gestos',
    characterId: 'kuko',
    bookPage: 9,
    learningArea: 'Explorar',
    learningObjective: 'Comprender qué es un gesto facial, jugar a imitar expresiones y dibujar una sonrisa.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 9' },
      { id: 'gestos', name: 'Solo gestos', note: 'Tu carita y la de tu familia' },
      { id: 'crayones', name: 'Crayones o colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Hoy vamos a jugar con las caritas. Un gesto es una carita que hacemos para mostrar cómo nos sentimos.',
    childInstructions: [
      'Haz una cara alegre para que alguien de tu familia la imite.',
      'Dibuja una sonrisa en el recuadro.',
    ],
    nowYourTurnPrompt:
      '¡Ahora haz tu mejor sonrisa para tu familia, {name}! Después dibuja una sonrisa grande en el cuadro de la página 9.',
    demonstrationType: 'expressions',
    demonstrationConfig: {
      expressionMode: 'emotions-four',
      interactiveHint: 'Toca cada carita de Kuko para descubrir cómo se ven la alegría, la sorpresa, el enojo y la tristeza.',
    },
    demonstrationSteps: [
      {
        title: '¿Qué es un gesto?',
        spokenText: 'Un gesto es una carita que hacemos para mostrar cómo nos sentimos. Mira las caritas de Kuko.',
        caption: 'Con la cara podemos mostrar lo que sentimos.',
      },
      {
        title: 'Alegría',
        spokenText: '¡Mira mi sonrisa! Estoy contento. ¿Puedes hacer una carita alegre como la mía?',
        caption: 'Carita alegre: boca sonriente y ojos felices.',
      },
      {
        title: 'Sorpresa, enojo y tristeza',
        spokenText: 'También podemos poner cara de sorpresa, de enojo o de tristeza. Toca cada carita para verlas.',
        caption: 'Explora los 4 gestos reales de Kuko.',
      },
      {
        title: 'Juega a imitar y dibuja una sonrisa',
        spokenText: 'Haz una cara muy alegre para que alguien de tu familia te imite. Luego dibuja una gran sonrisa en tu cuaderno.',
        caption: '¡Haz una sonrisa y dibújala!',
      },
    ],
    visualVocabulary: ['gesto', 'imitar', 'observar'],
    parentGuide: {
      whatWillLearn: 'Identificación de emociones básicas, lenguaje corporal e imitación recíproca.',
      howToExplain: 'Explica la palabra "gesto" con tu propia cara antes de pedirle que lo haga. Jueguen turnos: primero tu peque hace la cara y tú la copias.',
      example: 'Di: "¡Mira, hiciste una sonrisa tan grande que yo también la voy a imitar!".',
      ifDifficult: 'Mírense juntos en un espejo o en una cuchara brillante para ver cómo cambia la boca al sonreír.',
      whatToObserve: 'Observa qué descubrió sobre su cara al hacer gestos y anota sus palabras exactas en el renglón sin corregirlas.',
      closingQuestions: [
        '¿Qué gesto te dio más risa hacer?',
        '¿Cómo se pone tu boca cuando estás contento?',
      ],
    },
    simplifiedVersion: 'Practiquen solo dos gestos: cara alegre y cara sorprendida, y luego tracen una curvita de sonrisa.',
    additionalChallenge: 'Turnen roles para adivinar qué emoción está haciendo el otro sin usar palabras.',
    closingMessage: '¡Qué sonrisa tan bonita, {name}! A Kuko le encantó jugar a los gestos contigo.',
    audioFiles: makeAudioFiles(1, 'Jueves'),
    worksheetPreview: makeWorksheetPreview(9),
    worksheetTargetArea: TARGET_AREAS.juevesExplore('Dibuja una sonrisa en este cuadro'),
  },
  {
    id: 's01-viernes',
    week: 1,
    day: 'Viernes',
    dayIndex: 5,
    title: 'Un retrato con poderes',
    characterId: 'kuko',
    bookPage: 10,
    learningArea: 'Crear',
    learningObjective: 'Usar la imaginación para elegir un color y crear un autorretrato con capa mágica.',
    estimatedMinutes: 15,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 10' },
      { id: 'crayones', name: 'Tus colores favoritos' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Imagina que hoy tienes una capa mágica para volar por el cielo. ¿De qué color sería tu capa?',
    childInstructions: [
      'Elige qué color tendría tu capa si pudieras volar.',
      'Dibújate con tu capa y píntala del color que elegiste.',
    ],
    nowYourTurnPrompt:
      '¡A volar con tu imaginación, {name}! Busca el crayón de tu color elegido y dibújate con tu capa en la página 10.',
    demonstrationType: 'progressive-drawing',
    demonstrationConfig: {
      drawingScene: 'cape-portrait',
      interactiveHint: 'Elige un color para probar cómo se ve la capa mágica antes de hacer tu propio dibujo.',
    },
    demonstrationSteps: [
      {
        title: 'Imagina tu poder',
        spokenText: 'Cierra un momentito los ojos e imagina que puedes volar. ¿De qué color es tu capa?',
        caption: 'Elige tu color favorito para la capa.',
      },
      {
        title: 'Dibújate primero a ti',
        spokenText: 'En tu cuaderno puedes empezar dibujándote a ti, con tu cabeza y tu cuerpo, como tú quieras.',
        caption: 'Primero te dibujas a ti en el centro.',
      },
      {
        title: 'Agrega tu capa de color',
        spokenText: 'Detrás de tus hombros agrega tu capa grande y píntala del color que elegiste. ¡Recuerda que tu dibujo es único!',
        caption: 'Pinta tu capa mágica y ponle título a tu obra.',
      },
    ],
    visualVocabulary: ['imagina', 'figura'],
    parentGuide: {
      whatWillLearn: 'Expresión creativa, toma de decisiones (elegir color y poder) y orgullo por presentar su propia obra.',
      howToExplain: 'No hace falta que el dibujo sea realista; celebra sus garabatos y pregúntale qué significa cada parte.',
      example: 'Puedes ponerle una toalla en los hombros un minutito para jugar a volar antes de sentarse a dibujar.',
      ifDifficult: 'Si duda cómo empezar, ofrécele elegir solo dos crayones y pregúntale: "¿Dónde vamos a pintar tu capa?".',
      whatToObserve: 'Pídele que presente su creación al terminar y cuente qué parte eligió primero. Escribe el título de su obra.',
      closingQuestions: [
        '¿A dónde volarías con tu capa?',
        '¿Cómo quieres que se llame tu obra?',
      ],
    },
    simplifiedVersion: 'Permite que haga un gran manchón del color elegido como capa y que tú le ayudes a señalar dónde va su carita.',
    additionalChallenge: 'Invítalo a dibujar nubes o estrellas alrededor de su retrato volador.',
    closingMessage: '¡Bravo, {name}! Terminaste toda la Semana 1 con Kuko. ¡Eres increíble!',
    audioFiles: makeAudioFiles(1, 'Viernes'),
    worksheetPreview: makeWorksheetPreview(10),
    worksheetTargetArea: TARGET_AREAS.viernesCreate('Dibújate con tu capa mágica aquí'),
  },

  // =========================================================================
  // SEMANA 2: MI CASA (Perrito, pp. 13–17)
  // =========================================================================
  {
    id: 's02-lunes',
    week: 2,
    day: 'Lunes',
    dayIndex: 1,
    title: 'Mi rincón favorito',
    characterId: 'perrito',
    bookPage: 13,
    learningArea: 'Conversar',
    learningObjective: 'Describir un espacio querido del hogar y dibujar un objeto que guarda ahí.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 13' },
      { id: 'crayones', name: 'Crayones o colores' },
    ],
    welcomeMessage:
      '¡Guau, hola {name}! Soy Perrito. A mí me encanta tener un lugarcito cómodo en casa. ¿Cuál es tu rincón favorito?',
    childInstructions: [
      'Nombra algo que hay en tu rincón.',
      'Dibuja algo que guardas en ese rincón en el cuadro de la derecha.',
    ],
    nowYourTurnPrompt:
      '¡Ahora te toca, {name}! Abre tu cuaderno en la página 13 y dibuja algo que guardas en tu rincón favorito.',
    demonstrationType: 'progressive-drawing',
    demonstrationConfig: {
      drawingScene: 'favorite-corner',
      interactiveHint: 'Mira qué guarda Perrito en su rincón: un cojín, un cuento y su peluche. ¿Qué hay en el tuyo?',
    },
    demonstrationSteps: [
      {
        title: 'Piensa en tu lugar favorito',
        spokenText: 'Puede ser tu cama, un tapete de juegos o un sillón donde lees cuentos. ¿Cuál es tu rincón favorito?',
        caption: 'Recuerda tu lugar favorito de casa.',
      },
      {
        title: 'Nombra algo que guardas ahí',
        spokenText: 'Mira el rincón de Perrito: tiene una almohada, un libro y un juguete. ¿Qué guardas tú en tu rincón?',
        caption: 'Elige un objeto especial de tu rincón.',
      },
      {
        title: 'Dibújalo en el cuadro',
        spokenText: 'Ahora dibuja ese objeto especial en el cuadro de la derecha de tu cuaderno.',
        caption: 'Dibuja tu objeto en la página 13.',
      },
    ],
    visualVocabulary: ['observar', 'senalar'],
    parentGuide: {
      whatWillLearn: 'Vocabulario cotidiano del hogar, memoria espacial y expresión oral sobre sus gustos.',
      howToExplain: 'Si pueden, caminen juntos a su rincón favorito antes de dibujar para tocar y nombrar un objeto real.',
      example: 'Pregunta: "¿Qué juguete o cobijita siempre te gusta tener en tu rincón?".',
      ifDifficult: 'Lleven el objeto elegido a la mesa para que pueda mirarlo mientras lo dibuja.',
      whatToObserve: 'Escucha cómo describe su rincón y escribe en "Lo que conté" sus palabras exactas.',
      closingQuestions: [
        '¿Por qué te gusta estar en ese rincón?',
        '¿Con quién te gusta compartirlo?',
      ],
    },
    simplifiedVersion: 'Pon el objeto favorito sobre la mesa y ayúdale a elegir un solo color para dibujarlo.',
    additionalChallenge: 'Pídele que nombre dos cosas más que están cerca de ese rincón.',
    closingMessage: '¡Qué rincón tan bonito tienes, {name}! A Perrito le encantó conocerlo.',
    audioFiles: makeAudioFiles(2, 'Lunes'),
    worksheetPreview: makeWorksheetPreview(13),
    worksheetTargetArea: TARGET_AREAS.lunesDrawing('Dibuja algo de tu rincón favorito'),
  },
  {
    id: 's02-martes',
    week: 2,
    day: 'Martes',
    dayIndex: 2,
    title: '¿Dónde hay más?',
    characterId: 'perrito',
    bookPage: 14,
    learningArea: 'Pensar',
    learningObjective: 'Comparar cantidades pequeñas (1 y 2) para identificar dónde hay más figuras.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 14' },
      { id: 'crayones', name: 'Crayón o lápiz' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Perrito encontró cuadros con figuras. Vamos a contar despacito para descubrir en dónde hay más.',
    childInstructions: [
      'Compara los dos cuadros de cada fila y encierra el que tenga más figuras.',
      'Toca las figuras una por una para comprobarlo.',
    ],
    nowYourTurnPrompt:
      '¡Tu turno en el cuaderno, {name}! En la página 14, cuenta cada fila y encierra el cuadro que tiene más figuras.',
    demonstrationType: 'comparison',
    demonstrationConfig: {
      comparisonRows: [
        { shape: 'circle', leftCount: 2, rightCount: 1, answer: 'left' },
        { shape: 'square', leftCount: 1, rightCount: 2, answer: 'right' },
        { shape: 'triangle', leftCount: 2, rightCount: 1, answer: 'left' },
      ],
      interactiveHint: 'Cuenta los grupos y toca el cuadro donde hay más figuras.',
    },
    demonstrationSteps: [
      {
        title: 'Mira los dos cuadros',
        spokenText: 'En esta fila hay dos cuadros. Vamos a comparar cuántos círculos hay en cada lado.',
        caption: 'Observa el cuadro de la izquierda y el de la derecha.',
      },
      {
        title: 'Contamos uno por uno',
        spokenText: 'De este lado hay uno, dos círculos. Del otro lado solo hay uno. ¿En dónde hay más?',
        caption: 'Cuenta despacio tocando cada figura.',
      },
      {
        title: 'Encerramos el grupo con más',
        spokenText: '¡Aquí hay más! Toca el cuadro con más figuras para practicar y luego hazlo en tu cuaderno.',
        caption: 'Encierra el cuadro que tiene más.',
      },
    ],
    visualVocabulary: ['comparar', 'grupo', 'figura'],
    parentGuide: {
      whatWillLearn: 'Comparación de cantidades (más / menos) y comprobación mediante el conteo táctil.',
      howToExplain: 'Comparen primero con objetos de la mesa (por ejemplo, 2 cucharas y 1 cuchara) para que vea claramente qué significa "más".',
      example: 'Di: "Mira, aquí hay uno, dos círculos; acá solo uno. Dos es más que uno".',
      ifDifficult: 'Si elige el grupo con menos, responde con cariño: "Vamos a contarlas juntos otra vez" y toquen cada figura despacio.',
      whatToObserve: 'Observa si necesita contar una por una o ya distingue visualmente 2 frente a 1. (En la página 14: izquierda, derecha, izquierda).',
      closingQuestions: [
        '¿Cómo supiste en qué cuadro había más?',
        '¿En cuál cuadro quedó solo una figura?',
      ],
    },
    simplifiedVersion: 'Resuelvan solo las dos primeras filas usando primero 2 botones vs. 1 botón encima de los dibujos.',
    additionalChallenge: 'Pregunta también cuál cuadro tiene "menos" figuras en cada fila.',
    closingMessage: '¡Muy bien, {name}! Eres un gran detective contando con Perrito.',
    audioFiles: makeAudioFiles(2, 'Martes'),
    worksheetPreview: makeWorksheetPreview(14),
    worksheetTargetArea: TARGET_AREAS.martesFigures('Encierra el cuadro con más figuras en cada fila'),
  },
  {
    id: 's02-miercoles',
    week: 2,
    day: 'Miércoles',
    dayIndex: 3,
    title: 'Caminos rectos',
    characterId: 'perrito',
    bookPage: 15,
    learningArea: 'Trazar',
    learningObjective: 'Seguir trazos horizontales rectos de izquierda a derecha manteniendo la dirección.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 15' },
      { id: 'crayones', name: 'Crayón o lápiz grueso' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Perrito quiere caminar derechito por estos caminos rectos hasta llegar a cada estrella.',
    childInstructions: [
      'Pon el dedo en el punto grande de la izquierda y sigue las pistas hasta la estrella.',
      'Recorre cada camino otra vez con un crayón.',
    ],
    nowYourTurnPrompt:
      '¡Ahora en tu cuaderno, {name}! Abre la página 15 y recorre los tres caminos rectos hasta la estrella.',
    demonstrationType: 'tracing',
    demonstrationConfig: {
      tracingVariant: 'straight',
      interactiveHint: 'Sigue derechito desde el punto verde hasta la estrella.',
    },
    demonstrationSteps: [
      {
        title: 'Empieza en el punto verde',
        spokenText: 'Coloca tu dedito en el punto grande de la izquierda.',
        caption: 'Punto de inicio a la izquierda.',
      },
      {
        title: 'Camina derechito',
        spokenText: 'Avanza derechito por los puntitos sin subir ni bajar, hasta tocar la estrella.',
        caption: 'Línea recta hacia la derecha.',
      },
      {
        title: 'Practica con tu dedo y con crayón',
        spokenText: 'Pruébalo aquí primero y después haz los tres caminos en tu cuaderno con tu crayón.',
        caption: 'Primero con el dedo, luego con crayón.',
      },
    ],
    visualVocabulary: ['camino', 'pista', 'recorrido'],
    parentGuide: {
      whatWillLearn: 'Control horizontal izquierda-derecha, base para la escritura y lectura futuras.',
      howToExplain: 'Anima a tu peque a deslizar todo el brazo hacia la derecha como un trenecito que va derechito.',
      example: 'Di: "¡Chucu-chucu! Vamos derechito del punto verde hasta la estrella".',
      ifDifficult: 'Si la línea se curva mucho, no la borres; celebra que llegó a la estrella y prueba otro color encima.',
      whatToObserve: 'Observa si sostiene el crayón con comodidad y si mantiene la mirada hacia la estrella.',
      closingQuestions: [
        '¿Qué color elegiste para el camino de Perrito?',
        '¿Te gustó hacer líneas derechitas?',
      ],
    },
    simplifiedVersion: 'Coloca una regla o el borde de un libro debajo de la línea punteada como guía visual suave.',
    additionalChallenge: 'Pide que haga el primer camino lento como tortuga y el segundo más suave como carrito.',
    closingMessage: '¡Bravo, {name}! Qué caminos tan derechitos hiciste para Perrito.',
    audioFiles: makeAudioFiles(2, 'Miércoles'),
    worksheetPreview: makeWorksheetPreview(15),
    worksheetTargetArea: TARGET_AREAS.miercolesPaths('Traza los 3 caminos rectos'),
  },
  {
    id: 's02-jueves',
    week: 2,
    day: 'Jueves',
    dayIndex: 4,
    title: '¿Dónde está?',
    characterId: 'perrito',
    bookPage: 16,
    learningArea: 'Explorar',
    learningObjective: 'Comprender relaciones espaciales (encima, debajo y junto) usando objetos reales de casa.',
    estimatedMinutes: 12,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 16' },
      { id: 'cojin', name: 'Un cojín' },
      { id: 'toalla', name: 'Una toalla' },
      { id: 'crayones', name: 'Crayones o colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Perrito trajo un cojín y una toalla para jugar a "¿Dónde está?". ¡Vamos a moverlos juntos!',
    childInstructions: [
      'Pon un cojín en el piso y párate junto a él. También prueba poner la toalla encima y debajo.',
      'Dibuja el cojín junto a ti en el recuadro.',
    ],
    nowYourTurnPrompt:
      '¡A jugar en el piso, {name}! Prueba con tu cojín y tu toalla en casa, y luego dibuja el cojín junto a ti en la página 16.',
    demonstrationType: 'spatial',
    demonstrationConfig: {
      spatialMode: 'cushion-next-over-under',
      interactiveHint: 'Toca los botones para mover la toalla encima, debajo y junto al cojín.',
    },
    demonstrationSteps: [
      {
        title: 'Encima del cojín',
        spokenText: 'Mira la toalla: ahora está encima del cojín, arriba de él.',
        caption: 'La toalla está ENCIMA del cojín.',
      },
      {
        title: 'Debajo del cojín',
        spokenText: '¡Mira ahora! La toalla se escondió debajo del cojín, abajo de él.',
        caption: 'La toalla está DEBAJO del cojín.',
      },
      {
        title: 'Junto al cojín',
        spokenText: 'Ahora Perrito está parado junto al cojín, justo a su ladito. ¡Inténtalo tú con tu cojín en el piso!',
        caption: 'Perrito está JUNTO al cojín.',
      },
    ],
    visualVocabulary: ['encima', 'debajo', 'junto'],
    parentGuide: {
      whatWillLearn: 'Ubicación espacial con el propio cuerpo y con objetos reales: encima, debajo y junto.',
      howToExplain: 'Hagan primero el juego físico en el piso con un cojín y una toalla reales antes de pasar al dibujo.',
      example: 'Di: "Pon la toalla encima del cojín... ¡ahora debajo!... ¡ahora párate tú junto al cojín!".',
      ifDifficult: 'Muéstralo primero tú parándote al lado del cojín y diciendo: "Mira, yo estoy junto al cojín, ahora ven tú".',
      whatToObserve: 'Observa si comprende y realiza las posiciones sin confusión y cómo representa el cojín a su lado en el papel.',
      closingQuestions: [
        '¿Qué te gustó más: esconder la toalla debajo o ponerla encima?',
        '¿Qué otras cosas están junto a ti ahorita?',
      ],
    },
    simplifiedVersion: 'Enfóquense únicamente en "junto al cojín" y "encima del cojín".',
    additionalChallenge: 'Jueguen a que tu peque te dé instrucciones a ti: "¿Dónde pongo la toalla?".',
    closingMessage: '¡Qué divertido jugar con el cojín, {name}! Ya sabes muy bien dónde está cada cosa.',
    audioFiles: makeAudioFiles(2, 'Jueves'),
    worksheetPreview: makeWorksheetPreview(16),
    worksheetTargetArea: TARGET_AREAS.juevesExplore('Dibuja el cojín junto a ti'),
  },
  {
    id: 's02-viernes',
    week: 2,
    day: 'Viernes',
    dayIndex: 5,
    title: 'Una casa de cuento',
    characterId: 'perrito',
    bookPage: 17,
    learningArea: 'Crear',
    learningObjective: 'Trazar una puerta grande e imaginar y dibujar un personaje de cuento detrás de ella.',
    estimatedMinutes: 15,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 17' },
      { id: 'crayones', name: 'Crayones o colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Perrito imaginó una casa mágica con una puerta gigante. ¿Quién crees que podría vivir detrás?',
    childInstructions: [
      'Piensa quién podría vivir en una casa con una puerta gigante.',
      'Traza una puerta grande y dibuja quién vive detrás.',
    ],
    nowYourTurnPrompt:
      '¡A crear tu casa de cuento, {name}! En la página 17, traza una puerta gigante y dibuja quién vive ahí.',
    demonstrationType: 'progressive-drawing',
    demonstrationConfig: {
      drawingScene: 'giant-door',
      interactiveHint: 'Toca la puerta gigante para abrirla y descubrir una idea, luego inventa tu propio habitante.',
    },
    demonstrationSteps: [
      {
        title: 'Dibuja una puerta gigante',
        spokenText: 'Primero trazamos una puerta muy grande, como un rectángulo alto con su perilla para abrir.',
        caption: 'Una puerta grande con su perilla.',
      },
      {
        title: '¿Quién vive detrás?',
        spokenText: '¡Toc, toc! ¿Quién vivirá aquí? Puede ser un gigante amable, un dinosaurio, un hada o tu peluche favorito.',
        caption: 'Imagina quién abre la puerta.',
      },
      {
        title: 'Dibuja a tu personaje',
        spokenText: 'Ahora en tu cuaderno dibuja tu puerta gigante y a quien tú imaginaste viviendo ahí.',
        caption: 'Tu casa de cuento será única.',
      },
    ],
    visualVocabulary: ['imagina', 'figura'],
    parentGuide: {
      whatWillLearn: 'Imaginación narrativa, trazo de formas grandes y narración de una historia sencilla.',
      howToExplain: 'Hagan "toc, toc" en la mesa para entrar en el juego del cuento y despertar su curiosidad.',
      example: 'Pregunta: "¿Si tocamos esta puerta gigante, quién nos abrirá? ¿Será muy alto o chiquito?".',
      ifDifficult: 'Marca 4 puntitos en la hoja para que tu peque una la forma de la puerta, y deja el centro libre para su personaje.',
      whatToObserve: 'Pídele que presente su casa y te cuente qué dibujó primero. Anota el título de su obra.',
      closingQuestions: [
        '¿Cómo se llama quien vive detrás de tu puerta?',
        '¿Qué hacen cuando entran a esa casa?',
      ],
    },
    simplifiedVersion: 'Dibuja tú el marco sencillo de la puerta y deja que tu peque la decore y dibuje quién vive adentro.',
    additionalChallenge: 'Invítalo a dibujar también ventanas, un techo o un caminito frente a la puerta.',
    closingMessage: '¡Qué cuento tan mágico, {name}! Terminaste la Semana 2 junto a Perrito.',
    audioFiles: makeAudioFiles(2, 'Viernes'),
    worksheetPreview: makeWorksheetPreview(17),
    worksheetTargetArea: TARGET_AREAS.viernesCreate('Traza una puerta grande y dibuja quién vive detrás'),
  },

  // =========================================================================
  // SEMANA 3: MI CUERPO SE MUEVE (Changuito, pp. 20–24)
  // =========================================================================
  {
    id: 's03-lunes',
    week: 3,
    day: 'Lunes',
    dayIndex: 1,
    title: 'Mi juego favorito',
    characterId: 'changuito',
    bookPage: 20,
    learningArea: 'Conversar',
    learningObjective: 'Expresar con el cuerpo cómo juega y dibujar uno de sus juguetes favoritos.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 20' },
      { id: 'crayones', name: 'Crayones o colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Soy Changuito y me encanta saltar y mover los brazos. ¿Cuál es tu juego favorito?',
    childInstructions: [
      'Muestra cómo mueves los brazos al jugar.',
      'Dibuja un juguete que usas para jugar en el cuadro de la derecha.',
    ],
    nowYourTurnPrompt:
      '¡Muéstrale a tu familia cómo juegas, {name}! Después dibuja tu juguete favorito en el cuadro de la página 20.',
    demonstrationType: 'movement',
    demonstrationConfig: {
      movementScene: 'arms-play',
      interactiveHint: 'Mira cómo Changuito mueve los brazos al lanzar una pelota o abrazar su juguete.',
    },
    demonstrationSteps: [
      {
        title: 'Mueve tus brazos jugando',
        spokenText: 'Ponte de pie y mueve tus brazos como cuando juegas: lanzando una pelota, empujando un carrito o bailando.',
        caption: '¡Mueve los brazos como en tu juego favorito!',
      },
      {
        title: 'Piensa en tu juguete',
        spokenText: '¿Qué juguete usas para jugar? Puede ser una pelota, un peluche, un carrito o bloques.',
        caption: 'Elige un juguete para dibujar.',
      },
      {
        title: 'Dibújalo en tu cuaderno',
        spokenText: 'Ahora siéntate cómodo y dibuja tu juguete en el cuadro de la derecha.',
        caption: 'Dibuja tu juguete en la página 20.',
      },
    ],
    visualVocabulary: ['imitar', 'observar'],
    parentGuide: {
      whatWillLearn: 'Conciencia corporal al mover brazos, lenguaje expresivo y representación gráfica de objetos cotidianos.',
      howToExplain: 'Imita tú también el movimiento de su juego para que sea un momento divertido en pareja.',
      example: 'Di: "¡Mira, así lanzamos la pelota! Ahora vamos a dibujarla juntos".',
      ifDifficult: 'Traigan el juguete real cerca de la mesa para que pueda tocarlo y ver su color antes de dibujarlo.',
      whatToObserve: 'Anota en el renglón "Lo que conté" el nombre del juego o juguete tal como lo dijo.',
      closingQuestions: [
        '¿Con quién te gusta jugar ese juego?',
        '¿Qué parte de tu cuerpo moviste más?',
      ],
    },
    simplifiedVersion: 'Deja que elija una pelota o un bloque sencillo para dibujarlo con un solo círculo o cuadrado.',
    additionalChallenge: 'Pídele que muestre otro movimiento con las piernas o las manos al jugar.',
    closingMessage: '¡Qué divertido jugar contigo, {name}! A Changuito le encantó tu juguete.',
    audioFiles: makeAudioFiles(3, 'Lunes'),
    worksheetPreview: makeWorksheetPreview(20),
    worksheetTargetArea: TARGET_AREAS.lunesDrawing('Dibuja tu juguete en este cuadro'),
  },
  {
    id: 's03-martes',
    week: 3,
    day: 'Martes',
    dayIndex: 2,
    title: 'La serie escondida',
    characterId: 'changuito',
    bookPage: 21,
    learningArea: 'Pensar',
    learningObjective: 'Reconocer patrones simples que se repiten (ABAB) y predecir la figura que sigue.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 21' },
      { id: 'lapiz', name: 'Lápiz o crayón' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Changuito encontró unas filas de figuras que llevan un ritmo como canción. ¿Descubrimos cuál sigue?',
    childInstructions: [
      'Mira la primera fila de izquierda a derecha y nombra las figuras que se repiten.',
      'Dibuja la figura que sigue en cada casilla vacía.',
    ],
    nowYourTurnPrompt:
      '¡Ahora en tu cuaderno, {name}! En la página 21, lee el ritmo de cada fila y dibuja la figura que sigue en el cuadro vacío.',
    demonstrationType: 'sequence',
    demonstrationConfig: {
      sequenceRows: [
        { pattern: ['circle', 'square', 'circle', 'square'], answer: 'circle' },
        { pattern: ['triangle', 'circle', 'triangle', 'circle'], answer: 'triangle' },
        { pattern: ['triangle', 'circle', 'triangle', 'circle'], answer: 'triangle' },
      ],
      interactiveHint: 'Escucha el ritmo y toca la figura que completa la serie.',
    },
    demonstrationSteps: [
      {
        title: 'Lee la fila como canción',
        spokenText: 'Mira la primera fila y dilo conmigo: círculo, cuadrado, círculo, cuadrado... ¿cuál sigue?',
        caption: 'Círculo, cuadrado, círculo, cuadrado...',
      },
      {
        title: 'Descubre la figura que sigue',
        spokenText: '¡Sigue círculo! Cuando decimos las figuras con ritmo, nuestro oído nos ayuda a adivinar.',
        caption: '¡Sigue el círculo!',
      },
      {
        title: 'Practica las filas',
        spokenText: 'Ahora prueba elegir la figura que falta aquí en pantalla y después dibújala en las casillas vacías de tu cuaderno.',
        caption: 'Toca la figura correcta para practicar.',
      },
    ],
    visualVocabulary: ['serie', 'figura', 'igual'],
    parentGuide: {
      whatWillLearn: 'Pensamiento lógico temprano y reconocimiento de patrones repetitivos (ABAB).',
      howToExplain: 'Si le cuesta descubrir el orden, tapa el segundo par de figuras con tu mano, lean en voz alta el primero y luego destápalo para comparar.',
      example: 'Canten con palmadas: "círculo (aplauso), cuadrado (mesa), círculo (aplauso), cuadrado (mesa)... ¡círculo!".',
      ifDifficult: 'Acepta si su dibujo de triángulo o círculo es aproximado; lo más valioso es que sepa nombrar qué figura sigue.',
      whatToObserve: 'Observa si dice el nombre de la figura siguiente al escuchar el ritmo de la fila.',
      closingQuestions: [
        '¿Qué figura dibujaste en la primera fila?',
        '¿Podemos hacer un ritmo con aplausos y golpecitos en la mesa?',
      ],
    },
    simplifiedVersion: 'Haz primero el patrón con objetos reales (cuchara, vaso, cuchara, vaso) antes de pasar al cuaderno.',
    additionalChallenge: 'Pídele que invente su propia serie usando dos colores de crayones.',
    closingMessage: '¡Descubriste el ritmo escondido, {name}! Changuito aplaude feliz.',
    audioFiles: makeAudioFiles(3, 'Martes'),
    worksheetPreview: makeWorksheetPreview(21),
    worksheetTargetArea: TARGET_AREAS.martesFigures('Completa la casilla vacía al final de cada fila'),
  },
  {
    id: 's03-miercoles',
    week: 3,
    day: 'Miércoles',
    dayIndex: 3,
    title: 'Sube y baja',
    characterId: 'changuito',
    bookPage: 22,
    learningArea: 'Trazar',
    learningObjective: 'Cambiar de dirección suavemente en trazos diagonales que bajan y suben.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 22' },
      { id: 'crayones', name: 'Crayón o lápiz grueso' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Estos caminos de Changuito bajan y suben como un columpio divertido. ¡Vamos a recorrerlos!',
    childInstructions: [
      'Pon el dedo en el punto grande de la izquierda y sigue las pistas hasta la estrella.',
      'Recorre cada camino otra vez con un crayón.',
    ],
    nowYourTurnPrompt:
      '¡Tu turno en la página 22, {name}! Sigue primero con tu dedo y luego con crayón cada camino que baja y sube hasta la estrella.',
    demonstrationType: 'tracing',
    demonstrationConfig: {
      tracingVariant: 'zigzag-down',
      interactiveHint: 'Baja, sube, baja y sube hasta tocar la estrella.',
    },
    demonstrationSteps: [
      {
        title: 'Empieza en el punto verde',
        spokenText: 'Pon tu dedito en el punto grande de la izquierda.',
        caption: 'Empieza en el punto verde.',
      },
      {
        title: 'Baja y sube despacito',
        spokenText: 'Vamos bajando... ¡alto en la esquinita! Ahora subimos... bajamos... y subimos hasta la estrella.',
        caption: 'Haz una pausita en cada esquina para cambiar de rumbo.',
      },
      {
        title: 'Inténtalo tú',
        spokenText: 'Recorre el camino en la pantalla y después haz los tres caminos en tu cuaderno.',
        caption: '¡Se vale levantar la mano y descansar!',
      },
    ],
    visualVocabulary: ['camino', 'pista', 'recorrido'],
    parentGuide: {
      whatWillLearn: 'Cambios de dirección en el trazo, frenado suave en las esquinas y coordinación mano-ojo.',
      howToExplain: 'Acompaña el trazo diciendo en voz suave "bajo... subo... bajo... subo" para ayudar al ritmo de su mano.',
      example: 'Di: "Cuando llegamos al piquito de abajo, hacemos una pausita chiquita y volvemos a subir".',
      ifDifficult: 'Deja que haga un solo tramo a la vez y descanse la mano en cada vértice.',
      whatToObserve: 'Observa si nota el cambio de dirección hacia abajo y hacia arriba, aunque el trazo sea redondeado.',
      closingQuestions: [
        '¿Te gustó más bajar o subir por el camino?',
        '¿Cómo sonaría un tobogán que baja y sube?',
      ],
    },
    simplifiedVersion: 'Toma su mano suavemente solo en el primer camino con el dedo para sentir el ritmo de bajar y subir.',
    additionalChallenge: 'Que diga en voz alta "abajo" y "arriba" cada vez que cambia de dirección.',
    closingMessage: '¡Sube y baja hasta la estrella, {name}! Lo hiciste genial con Changuito.',
    audioFiles: makeAudioFiles(3, 'Miércoles'),
    worksheetPreview: makeWorksheetPreview(22),
    worksheetTargetArea: TARGET_AREAS.miercolesPaths('Sigue los caminos que bajan y suben'),
  },
  {
    id: 's03-jueves',
    week: 3,
    day: 'Jueves',
    dayIndex: 4,
    title: 'El espejo',
    characterId: 'changuito',
    bookPage: 23,
    learningArea: 'Explorar',
    learningObjective: 'Jugar a imitar posturas corporales como un espejo y dibujar una mano levantada.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 23' },
      { id: 'espacio', name: 'Espacio libre', note: 'Para moverse con comodidad' },
      { id: 'crayones', name: 'Crayones o colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Hoy jugaremos al espejo con Changuito. Si levantas una mano, alguien de tu familia hace lo mismo que tú.',
    childInstructions: [
      'Levanta una mano y pide a alguien que copie tu posición.',
      'Dibuja una mano levantada en el recuadro.',
    ],
    nowYourTurnPrompt:
      '¡A jugar al espejo en casa, {name}! Cuando terminen de imitarse, dibuja una mano levantada en la página 23.',
    demonstrationType: 'movement',
    demonstrationConfig: {
      movementScene: 'mirror-hand',
      interactiveHint: 'Toca los botones para ver cómo Changuito y su amigo espejo se copian las posturas.',
    },
    demonstrationSteps: [
      {
        title: '¿Cómo funciona un espejo?',
        spokenText: 'Cuando te paras frente a un espejo y levantas una mano, tu reflejo también levanta la mano. ¡Vamos a jugar a ser espejos!',
        caption: 'Un espejo copia exactamente tu movimiento.',
      },
      {
        title: 'Levanta una mano',
        spokenText: 'Levanta una mano bien alto y mira cómo alguien de tu familia copia tu posición. ¡Ahora prueben levantar las dos!',
        caption: 'Imitar es hacer lo mismo que la otra persona.',
      },
      {
        title: 'Dibuja una mano levantada',
        spokenText: 'Ahora dibuja una mano levantada en tu cuaderno. También puedes poner tu manita sobre el papel si quieres guiarte.',
        caption: 'Dibuja una mano levantada en la página 23.',
      },
    ],
    visualVocabulary: ['imitar', 'observar', 'igual'],
    parentGuide: {
      whatWillLearn: 'Atención visual, conciencia del propio cuerpo e imitación motriz.',
      howToExplain: 'Párense uno frente al otro. Deja que tu peque sea el líder primero y copia sus movimientos con mucha claridad.',
      example: 'Di: "¡Soy tu espejo! Si tú levantas la mano, yo también la levanto".',
      ifDifficult: 'Para dibujar la mano, pueden apoyar su manita abierta en el cuadro y contornearla juntos o hacer rayitas para los deditos.',
      whatToObserve: 'Observa si nota cuándo el espejo sí copió su movimiento y anota qué descubrió.',
      closingQuestions: [
        '¿Te gustó ser quien manda o ser el espejo?',
        '¿Cuántos deditos moviste cuando levantaste la mano?',
      ],
    },
    simplifiedVersion: 'Jueguen solo con dos posturas lentas: mano arriba y manos en la cabeza.',
    additionalChallenge: 'Agrega posturas graciosas como tocarse la nariz o pararse de puntitas.',
    closingMessage: '¡Qué gran espejo eres, {name}! Changuito se divirtió muchísimo contigo.',
    audioFiles: makeAudioFiles(3, 'Jueves'),
    worksheetPreview: makeWorksheetPreview(23),
    worksheetTargetArea: TARGET_AREAS.juevesExplore('Dibuja una mano levantada en este recuadro'),
  },
  {
    id: 's03-viernes',
    week: 3,
    day: 'Viernes',
    dayIndex: 5,
    title: 'Un baile de papel',
    characterId: 'changuito',
    bookPage: 24,
    learningArea: 'Crear',
    learningObjective: 'Experimentar el equilibrio con los brazos abiertos y plasmar ese movimiento en un dibujo.',
    estimatedMinutes: 15,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 24' },
      { id: 'crayones', name: 'Crayones o colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Abre bien tus brazos como si fueras un avión volando alto. Hoy vamos a dibujar ese gran vuelo.',
    childInstructions: [
      'Abre los brazos como si fueras un avión.',
      'Dibújate con los brazos extendidos como alas.',
    ],
    nowYourTurnPrompt:
      '¡Abre tus alas primero, {name}! Después dibújate en la página 24 con los brazos bien abiertos como un avión.',
    demonstrationType: 'progressive-drawing',
    demonstrationConfig: {
      drawingScene: 'airplane-arms',
      interactiveHint: 'Mira cómo se extienden los brazos como alas para dibujar tu baile de papel.',
    },
    demonstrationSteps: [
      {
        title: '¡Abre tus alas!',
        spokenText: 'Ponte de pie y abre tus dos brazos hacia los lados como si fueras un avión. ¡Zuuuuum!',
        caption: 'Extiende ambos brazos hacia los lados.',
      },
      {
        title: 'Dibuja tu cabeza y cuerpo',
        spokenText: 'En el cuadro de tu cuaderno, dibuja primero tu cabeza y tu cuerpo en el centro.',
        caption: 'Empieza dibujándote en el centro.',
      },
      {
        title: 'Extiende tus brazos largos',
        spokenText: 'Ahora traza dos brazos bien largos hacia los lados como alas de avión. ¡Puedes dibujar nubes si quieres!',
        caption: 'Brazos largos extendidos como alas.',
      },
    ],
    visualVocabulary: ['imagina', 'imitar'],
    parentGuide: {
      whatWillLearn: 'Coordinación gruesa (brazos extendidos) conectada con su representación en dibujo.',
      howToExplain: 'Hagan un pequeño recorrido por la habitación con los brazos extendidos haciendo sonido de avión antes de dibujar.',
      example: 'Di: "¡Mira qué largas son tus alas! Vamos a dibujar tus brazos así de abiertos en el papel".',
      ifDifficult: 'Pide que abra los brazos sobre el cuaderno un segundo para ver hacia dónde van las rayitas de los brazos.',
      whatToObserve: 'Pídele que presente su dibujo y te cuente qué parte dibujó primero.',
      closingQuestions: [
        '¿Por dónde volaba tu avión?',
        '¿Qué título le ponemos a tu obra?',
      ],
    },
    simplifiedVersion: 'Dibuja un círculo pequeño para su cabecita y deja que tu peque trace las líneas largas de los brazos.',
    additionalChallenge: 'Pídele que agregue líneas de viento o música para mostrar su baile.',
    closingMessage: '¡Vuelo completado, {name}! Terminaste toda la Semana 3 con Changuito.',
    audioFiles: makeAudioFiles(3, 'Viernes'),
    worksheetPreview: makeWorksheetPreview(24),
    worksheetTargetArea: TARGET_AREAS.viernesCreate('Dibújate con los brazos extendidos como alas'),
  },

  // =========================================================================
  // SEMANA 4: EN EL JARDÍN (Sunbejita, pp. 27–31)
  // =========================================================================
  {
    id: 's04-lunes',
    week: 4,
    day: 'Lunes',
    dayIndex: 1,
    title: 'Una flor fantástica',
    characterId: 'sunbejita',
    bookPage: 27,
    learningArea: 'Conversar',
    learningObjective: 'Conocer las partes básicas de una flor (tallo, hojas, pétalos) y dibujar una flor de su color favorito.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 27' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Bzzz, hola {name}! Soy Sunbejita. Me encantan las flores del jardín. Hoy vamos a descubrir sus partes y dibujar tu flor favorita.',
    childInstructions: [
      'Nombra una parte de la flor y elige un color.',
      'Dibuja una flor de tu color favorito en el cuadro de la derecha.',
    ],
    nowYourTurnPrompt:
      '¡Ahora imagina y dibuja tu propia flor, {name}! Toma tu color favorito y dibújala en la página 27.',
    demonstrationType: 'progressive-drawing',
    demonstrationConfig: {
      drawingScene: 'flower-simple',
      interactiveHint: 'Mira cómo crece la flor: primero el tallo, luego las hojas y al final los pétalos.',
    },
    demonstrationSteps: [
      {
        title: 'Primero: el tallo',
        spokenText: 'Mira cómo crece una flor. Primero aparece el tallo, que es el palito verde que la sostiene.',
        caption: 'El tallo es la línea verde hacia arriba.',
      },
      {
        title: 'Después: las hojas',
        spokenText: 'A los lados del tallo nacen sus hojitas verdes.',
        caption: 'Hojas a los lados del tallo.',
      },
      {
        title: 'Al final: el centro y los pétalos',
        spokenText: 'Arriba aparece el centro y muchos pétalos de colores bonitos. Tú puedes inventar tu propia flor del color que más te guste.',
        caption: 'Elige tu color favorito para los pétalos.',
      },
    ],
    visualVocabulary: ['tallo', 'petalo', 'imagina'],
    parentGuide: {
      whatWillLearn: 'Vocabulario de naturaleza (tallo, hoja, pétalo) y dibujo libre con elección de color.',
      howToExplain: 'No obligues a tu peque a copiar exactamente la flor del ejemplo; anímalo a crear su propia flor fantástica.',
      example: 'Pregunta: "¿De qué color quieres que sean los pétalos de tu flor? ¿Roja, morada o arcoíris?".',
      ifDifficult: 'Haz el palito del tallo juntos y deja que tu peque llene la parte de arriba con pétalos o rayitas de colores.',
      whatToObserve: 'Escucha qué parte de la flor nombra y anota lo que te cuente en el renglón.',
      closingQuestions: [
        '¿A qué huele tu flor fantástica?',
        '¿Cuál es el tallo en tu dibujo?',
      ],
    },
    simplifiedVersion: 'Dejen que elija un solo crayón para hacer el centro y unos rayitos alrededor como pétalos.',
    additionalChallenge: 'Invítalo a dibujar una abejita o el sol acompañando a su flor.',
    closingMessage: '¡Qué flor tan hermosa, {name}! Sunbejita está feliz de verla.',
    audioFiles: makeAudioFiles(4, 'Lunes'),
    worksheetPreview: makeWorksheetPreview(27),
    worksheetTargetArea: TARGET_AREAS.lunesDrawing('Dibuja una flor de tu color favorito'),
  },
  {
    id: 's04-martes',
    week: 4,
    day: 'Martes',
    dayIndex: 2,
    title: 'Dos grupos',
    characterId: 'sunbejita',
    bookPage: 28,
    learningArea: 'Pensar',
    learningObjective: 'Juntar dos grupos pequeños de figuras (1+2 y 2+1) y contar el total hasta 3.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 28' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Sunbejita juntó dos grupos de figuras en cada fila. Vamos a pintarlas y contar cuántas son todas juntas.',
    childInstructions: [
      'Colorea las figuras de los dos cuadros de arriba.',
      'Cuenta todas las que pintaste y repite el juego en las otras filas.',
    ],
    nowYourTurnPrompt:
      '¡Ahora en tu cuaderno, {name}! Abre la página 28, pinta las figuras de ambos cuadros en cada fila y cuenta cuántas son en total.',
    demonstrationType: 'counting',
    demonstrationConfig: {
      countingRows: [
        { shape: 'circle', leftCount: 1, rightCount: 2, mode: 'combine' },
        { shape: 'square', leftCount: 2, rightCount: 1, mode: 'combine' },
        { shape: 'triangle', leftCount: 1, rightCount: 2, mode: 'combine' },
      ],
      interactiveHint: 'Toca las figuras de los dos cuadros para pintarlas y contar todas juntas: 1, 2, 3.',
    },
    demonstrationSteps: [
      {
        title: 'Mira los dos grupos de arriba',
        spokenText: 'En el cuadro de la izquierda hay un círculo. En el de la derecha hay dos círculos.',
        caption: 'Un grupo tiene 1 y el otro tiene 2.',
      },
      {
        title: 'Pinta todas las figuras de la fila',
        spokenText: 'Pintamos el círculo de aquí y también los dos círculos de acá.',
        caption: 'Colorea los dos cuadros de la fila.',
      },
      {
        title: 'Cuenta todas juntas',
        spokenText: 'Ahora las tocamos todas sin parar: uno, dos, tres. ¡Juntas son tres figuras!',
        caption: 'Total por fila: 3 figuras.',
      },
    ],
    visualVocabulary: ['grupo', 'figura', 'senalar'],
    parentGuide: {
      whatWillLearn: 'Noción inicial de suma: juntar dos colecciones pequeñas para descubrir que el total es 3.',
      howToExplain: 'No hace falta explicar el signo "+" de manera escolar; dilo como "y": "uno aquí y dos acá, todos juntos son tres".',
      example: 'Prueba primero con 1 crayón en una mano y 2 en la otra, y júntalos sobre la mesa para contarlos.',
      ifDifficult: 'Al contar, ayúdale a cruzar del primer cuadro al segundo sin reiniciar en uno: "uno... dos, tres".',
      whatToObserve: 'Observa si continúa el conteo al pasar de un cuadro al otro.',
      closingQuestions: [
        '¿Cuántas figuras pintaste en la fila de arriba?',
        '¿Todas las filas tuvieron el mismo total?',
      ],
    },
    simplifiedVersion: 'Trabajen una fila hoy y dejen las otras dos si se cansa de colorear.',
    additionalChallenge: 'Usa un color para el primer grupo y otro color para el segundo antes de contar el total.',
    closingMessage: '¡Contaste súper bien los dos grupos, {name}! ¡Uno, dos y tres!',
    audioFiles: makeAudioFiles(4, 'Martes'),
    worksheetPreview: makeWorksheetPreview(28),
    worksheetTargetArea: TARGET_AREAS.martesFigures('Colorea ambos cuadros de cada fila y cuenta el total'),
  },
  {
    id: 's04-miercoles',
    week: 4,
    day: 'Miércoles',
    dayIndex: 3,
    title: 'Olas suaves',
    characterId: 'sunbejita',
    bookPage: 29,
    learningArea: 'Trazar',
    learningObjective: 'Seguir curvas onduladas suaves con movimiento fluido de la muñeca y el brazo.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 29' },
      { id: 'crayones', name: 'Crayón o lápiz grueso' },
    ],
    welcomeMessage:
      '¡Bzzz, hola {name}! Sunbejita vuela haciendo curvas suavecitas por el jardín. ¡Sigue sus olas hasta la estrella!',
    childInstructions: [
      'Pon el dedo en el punto grande de la izquierda y sigue las pistas hasta la estrella.',
      'Recorre cada camino otra vez con un crayón.',
    ],
    nowYourTurnPrompt:
      '¡A trazar olas suaves, {name}! Abre la página 29 y sigue los tres caminos ondulados con tu dedo y después con crayón.',
    demonstrationType: 'tracing',
    demonstrationConfig: {
      tracingVariant: 'waves',
      interactiveHint: 'Sigue las curvas suaves como el vuelo de Sunbejita hasta llegar a la estrella.',
    },
    demonstrationSteps: [
      {
        title: 'Empieza en el punto verde',
        spokenText: 'Pon tu dedito en el punto grande de la izquierda.',
        caption: 'Inicio en el punto verde.',
      },
      {
        title: 'Vuela haciendo curvas suaves',
        spokenText: 'Sube y baja suavecito como una abejita volando sobre las flores, sin esquinas picudas.',
        caption: 'Curvas redonditas y continuas.',
      },
      {
        title: 'Llega a la estrella',
        spokenText: 'Practica el trazo aquí y luego recorre las tres olas en tu cuaderno.',
        caption: '¡Hasta la estrella verde!',
      },
    ],
    visualVocabulary: ['camino', 'pista', 'recorrido'],
    parentGuide: {
      whatWillLearn: 'Fluidez en trazos curvos continuos y coordinación del movimiento circular.',
      howToExplain: 'Hagan primero ondas suaves en el aire con la mano diciendo "bzzz" como Sunbejita.',
      example: 'Di: "Volamos suavecito por encima de las flores hasta llegar a la estrella".',
      ifDifficult: 'Permite que haga la ola en dos partes si se cansa; lo importante es el movimiento curvo hacia la meta.',
      whatToObserve: 'Observa si redondea el movimiento del brazo en lugar de hacer líneas rígidas.',
      closingQuestions: [
        '¿A qué se parecen estos caminitos curvos?',
        '¿Fue suave mover tu mano así?',
      ],
    },
    simplifiedVersion: 'Pasa primero un juguetito pequeño o el dedo sobre la línea antes de tomar el crayón.',
    additionalChallenge: 'Colorea las tres olas con tres colores diferentes del jardín.',
    closingMessage: '¡Qué vuelo tan suave, {name}! Sunbejita te manda una estrella.',
    audioFiles: makeAudioFiles(4, 'Miércoles'),
    worksheetPreview: makeWorksheetPreview(29),
    worksheetTargetArea: TARGET_AREAS.miercolesPaths('Sigue los 3 caminos de olas suaves'),
  },
  {
    id: 's04-jueves',
    week: 4,
    day: 'Jueves',
    dayIndex: 4,
    title: 'Detrás de la hoja',
    characterId: 'sunbejita',
    bookPage: 30,
    learningArea: 'Explorar',
    learningObjective: 'Observar una hoja real, recorrer su borde con el dedo y dibujar su forma.',
    estimatedMinutes: 12,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 30' },
      { id: 'hoja', name: 'Hoja de una planta conocida', note: 'Con ayuda de un adulto' },
      { id: 'crayones', name: 'Crayones o colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Hoy vamos a ser exploradores del jardín. Mira una hoja de planta muy de cerquita y siente su orillita.',
    childInstructions: [
      'Mira una hoja de planta con un adulto. Señala el borde.',
      'Dibuja la forma de la hoja en el recuadro.',
    ],
    nowYourTurnPrompt:
      '¡Explora tu hoja real, {name}! Recorre su borde con tu dedito y dibuja su forma en el cuadro de la página 30.',
    demonstrationType: 'observation',
    demonstrationConfig: {
      experimentScene: 'leaf-border',
      interactiveHint: 'Toca la hoja para recorrer su borde paso a paso y descubrir sus rayitas.',
    },
    demonstrationSteps: [
      {
        title: 'Observa la hoja de cerca',
        spokenText: 'Toma una hoja de planta con un adulto. Mírala por delante y por detrás. ¿De qué color es?',
        caption: 'Mira su color, su tamaño y sus rayitas.',
      },
      {
        title: 'Señala y recorre el borde',
        spokenText: 'El borde es toda la orillita de afuera. Pasa tu dedito despacito por todo el borde de la hoja.',
        caption: 'El borde rodea toda la hoja.',
      },
      {
        title: 'Dibuja su forma en el cuaderno',
        spokenText: 'Pon la hoja al lado de tu cuaderno y dibuja su forma dentro del recuadro.',
        caption: 'Puedes ponerla al lado o remarcar su borde.',
      },
    ],
    visualVocabulary: ['observar', 'borde', 'senalar'],
    parentGuide: {
      whatWillLearn: 'Exploración sensorial (tacto y vista), concepto de borde/contorno y registro gráfico de la naturaleza.',
      howToExplain: 'Elijan una hoja segura y limpia (de una maceta, jardín o incluso una hoja de espinaca o lechuga de la cocina).',
      example: 'Di: "Toca la orillita: ¿se siente lisa o tiene dientitos?".',
      ifDifficult: 'Pueden colocar la hoja directamente sobre el recuadro del cuaderno y tú la sostienes mientras tu peque dibuja alrededor del borde.',
      whatToObserve: 'Pregunta qué descubrió al tocar y voltear la hoja, y escribe sus palabras exactas en "Mi descubrimiento".',
      closingQuestions: [
        '¿La hoja se sentía suave o rasposita?',
        '¿Qué viste detrás de la hoja?',
      ],
    },
    simplifiedVersion: 'Si no tienen una hoja a mano, usa una hoja de verdura de cocina o recorta una forma simple de papel verde.',
    additionalChallenge: 'Compara dos hojas distintas y pregunten cuál es más grande o más larga.',
    closingMessage: '¡Qué gran explorador del jardín eres, {name}! Descubriste todo sobre la hoja.',
    audioFiles: makeAudioFiles(4, 'Jueves'),
    worksheetPreview: makeWorksheetPreview(30),
    worksheetTargetArea: TARGET_AREAS.juevesExplore('Dibuja la forma de tu hoja aquí'),
  },
  {
    id: 's04-viernes',
    week: 4,
    day: 'Viernes',
    dayIndex: 5,
    title: 'Mi jardín secreto',
    characterId: 'sunbejita',
    bookPage: 31,
    learningArea: 'Crear',
    learningObjective: 'Construir una flor paso a paso: centro circular, pétalos alrededor y tallo debajo.',
    estimatedMinutes: 15,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 31' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Bzzz, hola {name}! Vamos a crear tu propio jardín secreto. Primero dibujaremos en el aire y luego en el cuaderno.',
    childInstructions: [
      'Con el dedo, haz un círculo en el aire como si fuera el centro de una flor.',
      'Añade pétalos alrededor de un círculo y un tallo debajo.',
    ],
    nowYourTurnPrompt:
      '¡A plantar tu jardín secreto, {name}! En la página 31, dibuja el centro, ponle pétalos alrededor y un tallo debajo.',
    demonstrationType: 'progressive-drawing',
    demonstrationConfig: {
      drawingScene: 'garden-flower',
      interactiveHint: 'Sigue los pasos para armar la flor y luego crea tu propio jardín secreto.',
    },
    demonstrationSteps: [
      {
        title: 'Un círculo en el aire',
        spokenText: 'Levanta tu dedito y dibuja un círculo grandote en el aire. Ese será el centro de tu flor.',
        caption: 'Primero: un círculo en el centro.',
      },
      {
        title: 'Pétalos alrededor',
        spokenText: 'Ahora añadimos pétalos alrededor del círculo, del color o los colores que más te gusten.',
        caption: 'Segundo: pétalos alrededor del centro.',
      },
      {
        title: 'Un tallo debajo',
        spokenText: 'Por último trazamos un tallo debajo para que la flor crezca fuerte. ¡Puedes agregar más flores si quieres!',
        caption: 'Tercero: un tallo verde debajo.',
      },
    ],
    visualVocabulary: ['petalo', 'tallo', 'debajo'],
    parentGuide: {
      whatWillLearn: 'Secuencia de dibujo en 3 partes (centro, alrededor, debajo) y creatividad libre.',
      howToExplain: 'Hagan primero juntos el círculo en el aire varias veces antes de tomar el crayón.',
      example: 'Di: "Primero hacemos la bolita del centro... ahora le ponemos sus pétalos alrededor... y abajo su tallo verde".',
      ifDifficult: 'Dibuja un puntito o círculo suave en medio del cuadro para que tu peque pueda rodearlo con pétalos.',
      whatToObserve: 'Pídele que muestre su obra y te diga qué parte eligió dibujar primero. Anota el título.',
      closingQuestions: [
        '¿Qué animalitos visitarían tu jardín secreto?',
        '¿Qué parte de la flor dibujaste primero?',
      ],
    },
    simplifiedVersion: 'Hagan una sola flor grande con pétalos de puntitos o rayitas alrededor del círculo.',
    additionalChallenge: 'Anímalo a dibujar pasto debajo del tallo o dos flores de distinto tamaño.',
    closingMessage: '¡Tu jardín secreto quedó precioso, {name}! Completaste la Semana 4 con Sunbejita.',
    audioFiles: makeAudioFiles(4, 'Viernes'),
    worksheetPreview: makeWorksheetPreview(31),
    worksheetTargetArea: TARGET_AREAS.viernesCreate('Crea tu jardín secreto en este cuadro'),
  },
];
