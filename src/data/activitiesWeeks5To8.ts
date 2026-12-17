import { Activity } from '../types/kuko';
import { makeAudioFiles, makeWorksheetPreview, TARGET_AREAS } from './activityHelpers';

export const ACTIVITIES_WEEKS_5_TO_8: Activity[] = [
  // =========================================================================
  // SEMANA 5: ANIMALES Y REFUGIOS (Dino, pp. 34–38)
  // =========================================================================
  {
    id: 's05-lunes',
    week: 5,
    day: 'Lunes',
    dayIndex: 1,
    title: 'Un animal que conozco',
    characterId: 'dino',
    bookPage: 34,
    learningArea: 'Conversar',
    learningObjective: 'Imitar sonidos o movimientos de un animal conocido, nombrarlo y dibujarlo.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 34' },
      { id: 'crayones', name: 'Crayones o colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Soy Dino y me encantan todos los animales. ¿Puedes imitar un animalito que conozcas?',
    childInstructions: [
      'Imita al animal y di cómo se llama.',
      'Dibuja el animal que imitaste en el cuadro de la derecha.',
    ],
    nowYourTurnPrompt:
      '¡Ahora imita a tu animal favorito, {name}! Después dibújalo en el cuadro de la derecha en la página 34.',
    demonstrationType: 'movement',
    demonstrationConfig: {
      movementScene: 'animal-imitate',
      interactiveHint: 'Toca un animalito para ver cómo se mueve y suena, luego imita el que tú conozcas.',
    },
    demonstrationSteps: [
      {
        title: 'Elige un animal que conozcas',
        spokenText: 'Puede ser un perrito, un gatito, una rana que salta o un pajarito que vuela. ¿Cuál animal conoces tú?',
        caption: 'Piensa en un animal que conozcas.',
      },
      {
        title: 'Imita cómo se mueve y suena',
        spokenText: 'Imitar es hacer lo mismo que ese animalito. Muévete como él y haz su sonido para que tu familia lo vea.',
        caption: '¡Imita su sonido y su movimiento!',
      },
      {
        title: 'Dibuja tu animal en el cuaderno',
        spokenText: 'Di en voz alta cómo se llama y dibújalo en el cuadro de la derecha en tu cuaderno.',
        caption: 'Dibuja al animal que imitaste.',
      },
    ],
    visualVocabulary: ['imitar', 'observar'],
    parentGuide: {
      whatWillLearn: 'Expresión corporal, onomatopeyas, vocabulario de animales y representación gráfica.',
      howToExplain: 'Jueguen a adivinar el animal que imita el otro antes de sentarse a dibujar.',
      example: 'Di: "¡A ver si adivinas qué animal soy! ¡Miau, miau! Ahora te toca a ti".',
      ifDifficult: 'Mencionen 2 o 3 animales que vea seguido (perrito, gato, pájaro, pez) para ayudarle a elegir uno.',
      whatToObserve: 'Anota en "Lo que conté" el nombre del animal y el sonido o gesto que hizo.',
      closingQuestions: [
        '¿Dónde vive el animal que elegiste?',
        '¿Qué le gusta comer a ese animal?',
      ],
    },
    simplifiedVersion: 'Imiten juntos a un solo animal (como un gatito o rana) y ayúdale a señalar dónde dibujará su carita.',
    additionalChallenge: 'Pídele que imite cómo camina despacio y cómo corre rápido ese animal.',
    closingMessage: '¡Qué gran imitación, {name}! Dino aplaude muy contento por tu dibujo.',
    audioFiles: makeAudioFiles(5, 'Lunes'),
    worksheetPreview: makeWorksheetPreview(34),
    worksheetTargetArea: TARGET_AREAS.lunesDrawing('Dibuja el animal que imitaste'),
  },
  {
    id: 's05-martes',
    week: 5,
    day: 'Martes',
    dayIndex: 2,
    title: 'Una colección',
    characterId: 'dino',
    bookPage: 35,
    learningArea: 'Pensar',
    learningObjective: 'Pintar exactamente 1 figura por fila (cuadrado, triángulo, círculo) y contar hasta 3.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 35' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Dino quiere hacer una nueva colección de figuras. Vamos a colorear solo una figura en cada fila.',
    childInstructions: [
      'Colorea 1 figura por fila.',
      'Toca las que pintaste mientras cuentas en voz alta.',
    ],
    nowYourTurnPrompt:
      '¡Tu turno con Dino, {name}! En la página 35, pinta solo 1 figura en cada fila y cuéntalas tocándolas una por una.',
    demonstrationType: 'counting',
    demonstrationConfig: {
      countingRows: [
        { shape: 'square', leftCount: 2, mode: 'pick-one' },
        { shape: 'triangle', leftCount: 2, mode: 'pick-one' },
        { shape: 'circle', leftCount: 2, mode: 'pick-one' },
      ],
      interactiveHint: 'Elige y toca 1 cuadrado, 1 triángulo y 1 círculo. ¡Deja 1 sin pintar en cada fila!',
    },
    demonstrationSteps: [
      {
        title: 'Fila 1: un cuadrado',
        spokenText: 'Mira arriba: hay dos cuadrados. Pinta solo uno y deja el otro en blanco.',
        caption: 'Colorea 1 cuadrado.',
      },
      {
        title: 'Fila 2: un triángulo',
        spokenText: 'En medio hay dos triángulos. Elige uno y píntalo.',
        caption: 'Colorea 1 triángulo.',
      },
      {
        title: 'Fila 3: un círculo y contamos',
        spokenText: 'Abajo pinta un círculo. Ahora toca las que pintaste y cuenta: uno, dos, tres.',
        caption: 'Cuenta tocando: 1, 2, 3.',
      },
    ],
    visualVocabulary: ['coleccion', 'figura', 'senalar'],
    parentGuide: {
      whatWillLearn: 'Reconocimiento de figuras geométricas básicas y conteo uno a uno hasta 3.',
      howToExplain: 'Nombra suavemente cada figura mientras eligen cuál pintar: "este cuadrado", "este triángulo", "este círculo".',
      example: 'Di: "En esta fila quedan dos; pintamos una y la otra se queda blanquita".',
      ifDifficult: 'Si empieza a colorear la segunda figura de una fila, sonríe y pasa a la siguiente fila señalándola.',
      whatToObserve: 'Observa si recuerda dejar 1 sin pintar en cada fila y si coordina su dedo con cada número al contar.',
      closingQuestions: [
        '¿Cuántas figuras quedaron sin pintar?',
        '¿Puedes encontrar algo redondo como círculo en la habitación?',
      ],
    },
    simplifiedVersion: 'Marca con un puntito de color la figura que eligió en cada fila antes de colorearla.',
    additionalChallenge: 'Pídele que use un color diferente para el cuadrado, el triángulo y el círculo.',
    closingMessage: '¡Súper colección, {name}! Dino contó hasta tres contigo.',
    audioFiles: makeAudioFiles(5, 'Martes'),
    worksheetPreview: makeWorksheetPreview(35),
    worksheetTargetArea: TARGET_AREAS.martesFigures('Colorea 1 figura en cada fila'),
  },
  {
    id: 's05-miercoles',
    week: 5,
    day: 'Miércoles',
    dayIndex: 3,
    title: 'Montañas',
    characterId: 'dino',
    bookPage: 36,
    learningArea: 'Trazar',
    learningObjective: 'Trazar líneas quebradas ascendentes y descendentes formando picos de montañas.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 36' },
      { id: 'crayones', name: 'Crayón o lápiz grueso' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Dino camina por montañas altas que suben y bajan. ¡Acompáñalo siguiendo las pistas hasta la estrella!',
    childInstructions: [
      'Pon el dedo en el punto grande de la izquierda y sigue las pistas hasta la estrella.',
      'Recorre cada camino otra vez con un crayón.',
    ],
    nowYourTurnPrompt:
      '¡Vamos a escalar montañas en la página 36, {name}! Recorre los 3 caminos primero con tu dedo y luego con tu crayón.',
    demonstrationType: 'tracing',
    demonstrationConfig: {
      tracingVariant: 'mountains',
      interactiveHint: 'Sube a la cima de la montaña, baja al valle, vuelve a subir y llega a la estrella.',
    },
    demonstrationSteps: [
      {
        title: 'Empieza en el punto verde',
        spokenText: 'Pon tu dedito en el punto grande de la izquierda.',
        caption: 'Empieza en el punto verde.',
      },
      {
        title: 'Sube hasta la punta de la montaña',
        spokenText: 'Subimos despacito hasta la cima... ¡y bajamos! Luego subimos la segunda montaña y bajamos hasta la estrella.',
        caption: 'Sube, baja, sube y baja.',
      },
      {
        title: 'Practica y hazlo en tu cuaderno',
        spokenText: 'Pruébalo en la pantalla y luego recorre las tres montañas en tu cuaderno.',
        caption: 'Se vale descansar en cada cima.',
      },
    ],
    visualVocabulary: ['camino', 'pista', 'recorrido'],
    parentGuide: {
      whatWillLearn: 'Control de trazos en diagonal ascendente y descendente con cambio de ángulo.',
      howToExplain: 'Usen la voz para acompañar el trazo: "subiiiimos a la montaña... bajaaamos".',
      example: 'Di: "¡Mira qué alta es la montaña de Dino! Vamos subiendo despacito hasta la puntita".',
      ifDifficult: 'Hagan primero la montaña grande en el aire con toda la mano antes de pasar al cuaderno.',
      whatToObserve: 'Observa si orienta el trazo hacia la estrella y hace una pausa natural en los picos.',
      closingQuestions: [
        '¿Cuántas montañas subiste en cada caminito?',
        '¿Fue más fácil subir o bajar?',
      ],
    },
    simplifiedVersion: 'Trabajen con crayón grueso un camino a la vez, haciendo pausa para descansar la manita.',
    additionalChallenge: 'Pídele que dibuje una nubecita arriba de alguna de las montañas.',
    closingMessage: '¡Escalaste todas las montañas con Dino, {name}! Qué gran trabajo.',
    audioFiles: makeAudioFiles(5, 'Miércoles'),
    worksheetPreview: makeWorksheetPreview(36),
    worksheetTargetArea: TARGET_AREAS.miercolesPaths('Sigue los 3 caminos de montañas'),
  },
  {
    id: 's05-jueves',
    week: 5,
    day: 'Jueves',
    dayIndex: 4,
    title: 'Patas y huellas',
    characterId: 'dino',
    bookPage: 37,
    learningArea: 'Explorar',
    learningObjective: 'Observar cómo apoya su mano abierta en la mesa, contar sus dedos y dibujarla.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 37' },
      { id: 'manos', name: 'Manos y mesa' },
      { id: 'crayones', name: 'Crayón o lápiz' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Dino deja huellas grandotas con sus patitas. Hoy vamos a mirar cómo se ven las huellas de tu mano.',
    childInstructions: [
      'Apoya una mano en la mesa. Observa dónde tocan los dedos.',
      'Dibuja tu mano abierta en el recuadro.',
    ],
    nowYourTurnPrompt:
      '¡Apoya tu manita bien abierta en la mesa, {name}! Luego dibuja tu mano abierta en el recuadro de la página 37.',
    demonstrationType: 'observation',
    demonstrationConfig: {
      experimentScene: 'hand-print',
      interactiveHint: 'Toca la mano para ver dónde apoyan los 5 deditos y la palma.',
    },
    demonstrationSteps: [
      {
        title: 'Apoya tu mano abierta en la mesa',
        spokenText: 'Pon tu mano bien abierta sobre la mesa y presiona suavecito. Mira dónde toca cada dedito.',
        caption: 'Abre bien los dedos sobre la mesa.',
      },
      {
        title: 'Observa tus deditos',
        spokenText: 'Levanta un dedito y bájalo. ¡Mira cuántos dedos tocan la mesa! Uno, dos, tres, cuatro, cinco.',
        caption: 'Observa dónde toca cada dedo.',
      },
      {
        title: 'Dibuja tu mano abierta',
        spokenText: 'Ahora dibuja tu mano abierta en el cuadro de tu cuaderno. Si quieres, un adulto puede ayudarte a marcar el contorno o puedes dibujarla libremente.',
        caption: 'Dibuja tu mano abierta en la página 37.',
      },
    ],
    visualVocabulary: ['observar', 'senalar', 'borde'],
    parentGuide: {
      whatWillLearn: 'Conciencia de los dedos de la mano, esquema corporal y observación táctil.',
      howToExplain: 'Comparen su mano abierta junto a la tuya en la mesa para ver diferencias de tamaño antes de dibujar.',
      example: 'Di: "Aprieta tus deditos contra la mesa... ¿cuál dedito es el más chiquito?".',
      ifDifficult: 'Puedes dejar que apoye su mano en el cuaderno y trazar el borde suavemente juntos, o aceptar una bolita con rayitas como deditos.',
      whatToObserve: 'Pregunta qué descubrió al mirar su mano en la mesa y anota sus palabras en "Mi descubrimiento".',
      closingQuestions: [
        '¿Qué parte de tu mano es más grande: la palma o los deditos?',
        '¿Qué cosas puedes agarrar con tu mano abierta?',
      ],
    },
    simplifiedVersion: 'Pueden trazar el contorno de su mano juntos y que tu peque la pinte por dentro.',
    additionalChallenge: 'Pídele que cuente cada dedito de su dibujo y les ponga uñitas de colores.',
    closingMessage: '¡Qué huella tan padre, {name}! Dino la mira súper feliz.',
    audioFiles: makeAudioFiles(5, 'Jueves'),
    worksheetPreview: makeWorksheetPreview(37),
    worksheetTargetArea: TARGET_AREAS.juevesExplore('Dibuja tu mano abierta aquí'),
  },
  {
    id: 's05-viernes',
    week: 5,
    day: 'Viernes',
    dayIndex: 5,
    title: 'Un refugio para Dino',
    characterId: 'dino',
    bookPage: 38,
    learningArea: 'Crear',
    learningObjective: 'Comprender qué es un refugio y diseñar un techo encima de Dino para protegerlo de la lluvia.',
    estimatedMinutes: 15,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 38' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Oh no, {name}! Empieza a llover y Dino necesita un lugar seco. Un refugio es un lugar con techo para no mojarse. ¿Le hacemos uno?',
    childInstructions: [
      'Piensa qué protegería a Dino de la lluvia.',
      'Dibuja a Dino y pon un techo sobre su cabeza.',
    ],
    nowYourTurnPrompt:
      '¡Ayuda a Dino a quedarse sequito, {name}! En la página 38, dibuja a Dino y pon un buen techo arriba de su cabeza.',
    demonstrationType: 'progressive-drawing',
    demonstrationConfig: {
      drawingScene: 'dino-shelter',
      interactiveHint: 'Mira cómo cae la lluvia y toca los pasos para poner un techo seco arriba de Dino.',
    },
    demonstrationSteps: [
      {
        title: 'Empieza a llover',
        spokenText: '¡Plip, plop! Están cayendo gotitas de lluvia. Dino necesita un refugio seco.',
        caption: '¿Qué puede proteger a Dino de la lluvia?',
      },
      {
        title: 'Dibuja a Dino primero',
        spokenText: 'En tu cuaderno dibuja primero a Dino como tú puedas. Puedes pintarlo azul como el nuestro.',
        caption: 'Dibuja a Dino en el centro.',
      },
      {
        title: 'Pon un techo sobre su cabeza',
        spokenText: 'Ahora dibuja un techo grande encima de Dino: puede ser una casita, un paraguas, una cueva o un árbol frondoso.',
        caption: 'Un techo encima para que no se moje.',
      },
    ],
    visualVocabulary: ['refugio', 'encima', 'imagina'],
    parentGuide: {
      whatWillLearn: 'Resolución creativa de un problema cotidiano (protegerse de la lluvia) y relación espacial "encima/sobre".',
      howToExplain: 'Pregúntale primero qué usamos nosotros cuando llueve (techo, paraguas, techo de casa) para despertar sus ideas.',
      example: 'Di: "¡Cuidado Dino, ahí vienen las gotas! ¿Qué le ponemos arriba para que quede bien seco?".',
      ifDifficult: 'Haz una silueta muy sencilla de Dino o deja que dibuje un triángulo grande arriba como techo de casa.',
      whatToObserve: 'Pídele que presente su refugio y te diga qué dibujó primero. Escribe el título de su obra.',
      closingQuestions: [
        '¿De qué está hecho el techo que le hiciste a Dino?',
        '¿Cabe algún otro amigo dentro de ese refugio?',
      ],
    },
    simplifiedVersion: 'Enfóquense en dibujar una línea o triángulo grandote arriba como techo y unas gotitas cayendo por fuera.',
    additionalChallenge: 'Invítalo a agregar una puertita, cobija o ventana al refugio de Dino.',
    closingMessage: '¡Dino está calientito y seco gracias a ti, {name}! Terminaste la Semana 5.',
    audioFiles: makeAudioFiles(5, 'Viernes'),
    worksheetPreview: makeWorksheetPreview(38),
    worksheetTargetArea: TARGET_AREAS.viernesCreate('Dibuja a Dino y un techo sobre su cabeza'),
  },

  // =========================================================================
  // SEMANA 6: AGUA Y LLUVIA (Delfín, pp. 41–45)
  // =========================================================================
  {
    id: 's06-lunes',
    week: 6,
    day: 'Lunes',
    dayIndex: 1,
    title: 'Un día de lluvia',
    characterId: 'delfin',
    bookPage: 41,
    learningArea: 'Conversar',
    learningObjective: 'Representar la lluvia con gestos de los dedos y dibujar una nube con gotas cayendo.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 41' },
      { id: 'crayones', name: 'Crayones (azul y tus favoritos)' },
    ],
    welcomeMessage:
      '¡Splash, hola {name}! Soy Delfín y me encanta el agua. ¿Sabes hacer el sonido y el gesto de la lluvia con tus deditos?',
    childInstructions: [
      'Haz con los dedos el gesto de la lluvia.',
      'Dibuja gotas que caen de una nube en el cuadro de la derecha.',
    ],
    nowYourTurnPrompt:
      '¡Haz llover con tus deditos primero, {name}! Después dibuja una nube con muchas gotitas en la página 41.',
    demonstrationType: 'movement',
    demonstrationConfig: {
      movementScene: 'rain-fingers',
      interactiveHint: 'Mueve los deditos de arriba hacia abajo como gotitas de lluvia, y mira cómo se dibuja la nube.',
    },
    demonstrationSteps: [
      {
        title: 'El gesto de la lluvia',
        spokenText: 'Sube tus manos arriba y mueve todos los deditos bajando suavecito: plip, plip, plip. ¡Así cae la lluvia!',
        caption: 'Mueve los deditos bajando como lluvia.',
      },
      {
        title: 'Primero: una nube arriba',
        spokenText: 'En la parte de arriba del cuadro dibujamos una nube gordita y esponjosa.',
        caption: 'Una nube arriba en el cielo.',
      },
      {
        title: 'Después: gotitas que caen',
        spokenText: 'Debajo de la nube dibujamos muchas gotitas o rayitas que caen hacia abajo.',
        caption: 'Gotitas cayendo debajo de la nube.',
      },
    ],
    visualVocabulary: ['gesto', 'debajo', 'observar'],
    parentGuide: {
      whatWillLearn: 'Motricidad fina al mover los dedos individualmente y noción vertical (arriba nube, abajo gotas).',
      howToExplain: 'También pueden dar golpecitos suaves con las yemas de los dedos sobre la mesa para imitar el sonido de la lluvia.',
      example: 'Di: "¡Escucha! Primero lluvia chiquita... ¡ahora lluvia fuerte! Vamos a dibujarla".',
      ifDifficult: 'Dibuja tú una nube sencilla arriba y deja que tu peque haga puntitos o rayitas azules cayendo hacia abajo.',
      whatToObserve: 'Anota en "Lo que conté" qué le gusta o qué siente cuando llueve.',
      closingQuestions: [
        '¿Qué sonido hace la lluvia cuando cae en las ventanas?',
        '¿Qué te pones cuando sales en un día de lluvia?',
      ],
    },
    simplifiedVersion: 'Usa un crayón azul para hacer puntitos suaves de lluvia debajo de una nube.',
    additionalChallenge: 'Pídele que agregue charcos abajo o un arcoíris asomándose.',
    closingMessage: '¡Plip, plop, qué lluvia tan bonita, {name}! Delfín salta feliz.',
    audioFiles: makeAudioFiles(6, 'Lunes'),
    worksheetPreview: makeWorksheetPreview(41),
    worksheetTargetArea: TARGET_AREAS.lunesDrawing('Dibuja una nube con gotas cayendo'),
  },
  {
    id: 's06-martes',
    week: 6,
    day: 'Martes',
    dayIndex: 2,
    title: '¿Dónde hay más?',
    characterId: 'delfin',
    bookPage: 42,
    learningArea: 'Pensar',
    learningObjective: 'Comparar grupos de 2 y 3 figuras en cada fila y encerrar el grupo con mayor cantidad.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 42' },
      { id: 'crayones', name: 'Crayón o lápiz' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Delfín quiere comparar grupos de 2 y 3 figuras. Vamos a contarlas con calma para ver dónde hay más.',
    childInstructions: [
      'Compara los dos cuadros de cada fila y encierra el que tenga más figuras.',
      'Toca las figuras una por una para comprobarlo.',
    ],
    nowYourTurnPrompt:
      '¡A contar con Delfín en la página 42, {name}! Toca cada figura, cuenta y encierra el cuadro que tiene más en cada fila.',
    demonstrationType: 'comparison',
    demonstrationConfig: {
      comparisonRows: [
        { shape: 'square', leftCount: 3, rightCount: 2, answer: 'left' },
        { shape: 'triangle', leftCount: 2, rightCount: 3, answer: 'right' },
        { shape: 'circle', leftCount: 3, rightCount: 2, answer: 'left' },
      ],
      interactiveHint: 'Cuenta despacio 2 y 3, y toca el cuadro donde hay más figuras.',
    },
    demonstrationSteps: [
      {
        title: 'Contamos el primer cuadro',
        spokenText: 'Vamos a contar despacito los cuadrados de la izquierda: uno, dos, tres.',
        caption: 'Izquierda: 1, 2, 3.',
      },
      {
        title: 'Contamos el segundo cuadro',
        spokenText: 'Ahora contamos los de la derecha: uno, dos. ¿Dónde hay más: donde hay tres o donde hay dos?',
        caption: 'Derecha: 1, 2.',
      },
      {
        title: '¡Comprobamos y encerramos!',
        spokenText: '¡Donde hay tres hay más! Toca el grupo con más figuras para practicar todas las filas.',
        caption: 'Tres es más que dos.',
      },
    ],
    visualVocabulary: ['comparar', 'grupo', 'figura'],
    parentGuide: {
      whatWillLearn: 'Comparación numérica entre 2 y 3 mediante conteo directo y comprobación visual.',
      howToExplain: 'Comparen primero con 3 uvas o 3 tapitas frente a 2 para que note que 3 siempre es más que 2.',
      example: 'Di: "Contemos despacito tocando cada cuadrado: uno, dos, tres. Ahora el otro lado: uno, dos".',
      ifDifficult: 'Si elige el cuadro con 2, dile con calma: "Vamos a contarlas juntos otra vez" sin decir "mal".',
      whatToObserve: 'En la página 42 las respuestas con más figuras de arriba abajo son: izquierda, derecha, izquierda.',
      closingQuestions: [
        '¿Cuántas figuras había en el cuadro que encerraste?',
        '¿Cuál fila te resultó más rápida de descubrir?',
      ],
    },
    simplifiedVersion: 'Pongan una semillita o botón sobre cada figura al contar para no perder la cuenta.',
    additionalChallenge: 'Pregunta cuántas figuras faltarían en el cuadro pequeño para quedar igual que el grande.',
    closingMessage: '¡Excelente ojo matemático, {name}! Delfín te da una gran estrella.',
    audioFiles: makeAudioFiles(6, 'Martes'),
    worksheetPreview: makeWorksheetPreview(42),
    worksheetTargetArea: TARGET_AREAS.martesFigures('Encierra el cuadro con más figuras en cada fila'),
  },
  {
    id: 's06-miercoles',
    week: 6,
    day: 'Miércoles',
    dayIndex: 3,
    title: 'El río',
    characterId: 'delfin',
    bookPage: 43,
    learningArea: 'Trazar',
    learningObjective: 'Seguir curvas sinuosas continuas simulando el recorrido del agua de un río.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 43' },
      { id: 'crayones', name: 'Crayón azul o favorito' },
    ],
    welcomeMessage:
      '¡Splash, {name}! Delfín nada siguiendo las curvas de un río tranquilo. ¡Guíalo desde el punto verde hasta la estrella!',
    childInstructions: [
      'Pon el dedo en el punto grande de la izquierda y sigue las pistas hasta la estrella.',
      'Recorre cada camino otra vez con un crayón.',
    ],
    nowYourTurnPrompt:
      '¡Sigue el río en la página 43, {name}! Primero con tu dedo índice y después con tu crayón azul o el que más te guste.',
    demonstrationType: 'tracing',
    demonstrationConfig: {
      tracingVariant: 'river',
      interactiveHint: 'Nada con tu dedo por las curvas del río desde el punto verde hasta la estrella.',
    },
    demonstrationSteps: [
      {
        title: 'Empieza donde nace el río',
        spokenText: 'Pon tu dedito en el punto grande de la izquierda.',
        caption: 'Inicio en el punto verde.',
      },
      {
        title: 'Nada siguiendo las curvas',
        spokenText: 'El agua del río gira hacia abajo, luego hacia arriba, vuelve a bajar y sube suavecito hasta la estrella.',
        caption: 'Curvas continuas como el agua.',
      },
      {
        title: 'Practica y traza los tres ríos',
        spokenText: 'Inténtalo aquí primero y después haz los tres ríos en tu cuaderno.',
        caption: '¡Se vale parar a descansar!',
      },
    ],
    visualVocabulary: ['camino', 'recorrido', 'pista'],
    parentGuide: {
      whatWillLearn: 'Control sostenido de curvas amplias en secuencia continua.',
      howToExplain: 'Imaginen que el crayón es Delfín nadando despacito por el agua sin salirse del río.',
      example: 'Di: "¡Shhh, así corre el agua del río hasta llegar a la estrella!".',
      ifDifficult: 'Recorran el camino primero con el dedo dos veces seguidas antes de tomar el crayón.',
      whatToObserve: 'Observa si mantiene fluidez en las curvas y si orienta siempre su mano hacia la meta.',
      closingQuestions: [
        '¿El río iba rápido o despacito?',
        '¿Qué animales viven en el agua como Delfín?',
      ],
    },
    simplifiedVersion: 'Traza dos ríos hoy y descansa; siempre celebra el esfuerzo más que la precisión.',
    additionalChallenge: 'Usa dos tonos de azul o verde agua para repasar el mismo río.',
    closingMessage: '¡Nadaste todo el río hasta la estrella, {name}! Delfín salta de alegría.',
    audioFiles: makeAudioFiles(6, 'Miércoles'),
    worksheetPreview: makeWorksheetPreview(43),
    worksheetTargetArea: TARGET_AREAS.miercolesPaths('Recorre los 3 caminos del río'),
  },
  {
    id: 's06-jueves',
    week: 6,
    day: 'Jueves',
    dayIndex: 4,
    title: 'Una gota viajera',
    characterId: 'delfin',
    bookPage: 44,
    learningArea: 'Explorar',
    learningObjective: 'Observar una gota real de agua sobre una cuchara, ver su forma redondita y dibujarla.',
    estimatedMinutes: 12,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 44' },
      { id: 'cuchara', name: 'Una cuchara' },
      { id: 'agua', name: 'Un poquito de agua' },
      { id: 'servilleta', name: 'Tela o servilleta' },
      { id: 'crayones', name: 'Crayones o colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Hoy haremos un experimento muy padre con Delfín. Vamos a mirar de cerquita cómo es una gota de agua en una cuchara.',
    childInstructions: [
      'Con un adulto pon una gota de agua en una cuchara. Mira su forma.',
      'Dibuja la cuchara con su gota en el recuadro.',
    ],
    nowYourTurnPrompt:
      '¡A observar el agua con un adulto, {name}! Después seca tus manos con la servilleta y dibuja la cuchara con su gota en la página 44.',
    demonstrationType: 'experiment',
    demonstrationConfig: {
      experimentScene: 'water-spoon',
      interactiveHint: 'Toca la pantalla para dejar caer una gotita en la cuchara e inclinarla un poquito para verla viajar.',
    },
    demonstrationSteps: [
      {
        title: 'Prepara tu cuchara y tu servilleta',
        spokenText: 'Pon la servilleta en la mesa para no mojar tu cuaderno. Sostén una cuchara con ayuda de un adulto.',
        caption: 'Cuchara lista sobre la servilleta.',
      },
      {
        title: 'Deja caer una gotita y obsérvala',
        spokenText: 'Pon una gotita de agua en la cuchara. ¡Mira cómo brilla y tiene forma redondita! Si inclinas la cuchara despacito, la gota se mueve.',
        caption: '¡Mira cómo rueda la gota viajera!',
      },
      {
        title: 'Dibuja la cuchara con su gota',
        spokenText: 'Ahora aparta el agua y dibuja tu cuchara con la gota adentro en el cuadro de la página 44.',
        caption: 'Dibuja lo que observaste.',
      },
    ],
    visualVocabulary: ['observar', 'figura'],
    parentGuide: {
      whatWillLearn: 'Observación científica temprana (forma y movimiento de los líquidos) y registro visual.',
      howToExplain: 'Mantengan el cuaderno a un lado mientras juegan con el agua para que no se moje. Usa un dedo mojado para dejar caer una sola gota.',
      example: 'Pregunta: "¿La gota parece bolita o cuadro? ¿Qué pasa si movemos tantito la cuchara?".',
      ifDifficult: 'Deja la cuchara seca junto al cuaderno para que pueda mirar su forma alargada al dibujarla.',
      whatToObserve: 'Pregunta qué descubrió de la gotita de agua y anota sus palabras en "Mi descubrimiento".',
      closingQuestions: [
        '¿De qué color se veía la gota de agua?',
        '¿Qué pasó cuando la gota tocó la servilleta?',
      ],
    },
    simplifiedVersion: 'Pueden poner la gotita en la cuchara, tocarla con un dedo y luego dibujar solo una bolita azul grande como gota.',
    additionalChallenge: 'Pongan dos gotitas cerca en la cuchara y observen cómo se juntan en una gota más grande.',
    closingMessage: '¡Qué gran científico del agua eres, {name}! Delfín está fascinado.',
    audioFiles: makeAudioFiles(6, 'Jueves'),
    worksheetPreview: makeWorksheetPreview(44),
    worksheetTargetArea: TARGET_AREAS.juevesExplore('Dibuja la cuchara con su gota de agua'),
  },
  {
    id: 's06-viernes',
    week: 6,
    day: 'Viernes',
    dayIndex: 5,
    title: 'Mi barco',
    characterId: 'delfin',
    bookPage: 45,
    learningArea: 'Crear',
    learningObjective: 'Hacer el movimiento de las olas, trazar olas debajo del barco impreso y colorear su vela.',
    estimatedMinutes: 15,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 45' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Al abordaje, {name}! Mira el barco que está en tu cuaderno. Le faltan olas debajo para navegar y color en su vela.',
    childInstructions: [
      'Mueve la mano como las olas del mar.',
      'Traza olas debajo del barco y colorea su vela.',
    ],
    nowYourTurnPrompt:
      '¡Haz navegar tu barco, {name}! En la página 45, pinta la vela del color que quieras y traza olas debajo del barco.',
    demonstrationType: 'progressive-drawing',
    demonstrationConfig: {
      drawingScene: 'boat-waves',
      interactiveHint: 'Toca los colores para pintar la vela del barco y mira cómo aparecen las olas debajo.',
    },
    demonstrationSteps: [
      {
        title: 'Mueve tu mano como olas',
        spokenText: 'Mueve tu mano arriba y abajo suavecito como las olas del mar donde nada Delfín.',
        caption: '¡Sube y baja como las olas del mar!',
      },
      {
        title: 'Colorea la vela del barco',
        spokenText: 'La vela es el triángulo de arriba que atrapa el viento. Elige un color bonito para pintarla.',
        caption: 'Colorea el triángulo de la vela.',
      },
      {
        title: 'Traza olas debajo del barco',
        spokenText: 'Ahora dibuja muchas olas debajo del barco para que pueda navegar por todo el mar.',
        caption: 'Traza olas DEBAJO del barco.',
      },
    ],
    visualVocabulary: ['debajo', 'figura', 'imagina'],
    parentGuide: {
      whatWillLearn: 'Ubicación espacial ("debajo"), coloreado dentro de un área grande (la vela) y trazo curvo libre.',
      howToExplain: 'Señala cuál es la vela del barco (el triángulo arriba) y cuál es el espacio debajo del barco donde va el agua.',
      example: 'Di: "¡Mira, el barco está flotando en blanco! Vamos a ponerle olas azules debajo".',
      ifDifficult: 'Pasa su dedo debajo del barco diciendo "aquí abajo va el agua" antes de que tome el crayón.',
      whatToObserve: 'Observa si coloca las olas debajo del barco y pídele que invente un nombre para su barco en "El título de mi obra".',
      closingQuestions: [
        '¿A dónde navega tu barco?',
        '¿Quién va viajando arriba de tu barco?',
      ],
    },
    simplifiedVersion: 'Pinta primero la vela con crayón grueso y haz una sola línea ondulada grande debajo del barco.',
    additionalChallenge: 'Invítalo a dibujar el sol, nubes o a Delfín saltando cerca del barco.',
    closingMessage: '¡Barco listo para zarpar, {name}! Terminaste toda la Semana 6 con Delfín.',
    audioFiles: makeAudioFiles(6, 'Viernes'),
    worksheetPreview: makeWorksheetPreview(45),
    worksheetTargetArea: TARGET_AREAS.viernesCreate('Colorea la vela y traza olas debajo del barco'),
  },

  // =========================================================================
  // SEMANA 7: SABORES DE CASA (Capibara, pp. 48–52)
  // =========================================================================
  {
    id: 's07-lunes',
    week: 7,
    day: 'Lunes',
    dayIndex: 1,
    title: 'Mi fruta favorita',
    characterId: 'capibara',
    bookPage: 48,
    learningArea: 'Conversar',
    learningObjective: 'Nombrar su fruta favorita, mostrar su forma con las manos y dibujarla en grande.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 48' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Soy Capibara y me encantan las frutas ricas. ¿Cuál es tu fruta favorita? Muéstrame su forma con tus manos.',
    childInstructions: [
      'Di su nombre y muestra su forma con las manos.',
      'Dibuja una fruta grande en el cuadro de la derecha.',
    ],
    nowYourTurnPrompt:
      '¡Mmm, qué rico, {name}! En la página 48, dibuja bien grande tu fruta favorita y píntala de su color.',
    demonstrationType: 'movement',
    demonstrationConfig: {
      movementScene: 'fruit-hands',
      interactiveHint: 'Toca las frutas para ver cómo hacemos su forma con las manos: redonda, alargada o chiquita.',
    },
    demonstrationSteps: [
      {
        title: '¿Cuál fruta te gusta más?',
        spokenText: 'Puede ser manzana, plátano, fresa, mango, sandía o uva. Di en voz alta el nombre de tu fruta favorita.',
        caption: 'Nombra tu fruta favorita.',
      },
      {
        title: 'Muestra su forma con las manos',
        spokenText: 'Si es redonda como manzana, haz un círculo con tus manos. Si es larga como plátano, estira tus manos. ¿Cómo es la tuya?',
        caption: 'Forma tu fruta con las manos.',
      },
      {
        title: 'Dibuja una fruta grande',
        spokenText: 'Ahora dibuja tu fruta bien grande en el cuadro de la derecha en la página 48.',
        caption: 'Dibuja tu fruta grande en el cuadro.',
      },
    ],
    visualVocabulary: ['figura', 'observar'],
    parentGuide: {
      whatWillLearn: 'Vocabulario de alimentos saludables, representación gestual de formas y dibujo de gran tamaño.',
      howToExplain: 'Si tienen esa fruta en casa, sáquenla para olerla y verla antes de dibujarla.',
      example: 'Di: "Mira, con mis manos hago una sandía grandota... ahora haz tú la forma de tu fruta".',
      ifDifficult: 'Anima a dibujar bien grande ("que llene todo el cuadro") para que sea más cómodo para su manita.',
      whatToObserve: 'Anota en "Lo que conté" el nombre de la fruta y por qué le gusta.',
      closingQuestions: [
        '¿Tu fruta favorita es dulce o acidita?',
        '¿De qué color es por fuera?',
      ],
    },
    simplifiedVersion: 'Elijan una fruta redonda (manzana o naranja) para dibujarla con un solo círculo grande.',
    additionalChallenge: 'Pídele que dibuje también la hojita o el palito de la fruta.',
    closingMessage: '¡Mmm, se ve deliciosa tu fruta, {name}! A Capibara le encantó.',
    audioFiles: makeAudioFiles(7, 'Lunes'),
    worksheetPreview: makeWorksheetPreview(48),
    worksheetTargetArea: TARGET_AREAS.lunesDrawing('Dibuja tu fruta favorita bien grande'),
  },
  {
    id: 's07-martes',
    week: 7,
    day: 'Martes',
    dayIndex: 2,
    title: 'La serie escondida',
    characterId: 'capibara',
    bookPage: 49,
    learningArea: 'Pensar',
    learningObjective: 'Identificar la figura que continúa una secuencia alternada (ABAB) y dibujarla en la casilla vacía.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 49' },
      { id: 'lapiz', name: 'Lápiz o crayón' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Capibara ordenó unas figuras en fila como frutas en un puesto. ¿Descubrimos cuál figura sigue?',
    childInstructions: [
      'Mira la primera fila de izquierda a derecha y nombra las figuras que se repiten.',
      'Dibuja la figura que sigue en cada casilla vacía.',
    ],
    nowYourTurnPrompt:
      '¡Tu turno en la página 49, {name}! Nombra cada fila con ritmo y dibuja la figura que falta al final.',
    demonstrationType: 'sequence',
    demonstrationConfig: {
      sequenceRows: [
        { pattern: ['square', 'triangle', 'square', 'triangle'], answer: 'square' },
        { pattern: ['circle', 'square', 'circle', 'square'], answer: 'circle' },
        { pattern: ['circle', 'square', 'circle', 'square'], answer: 'circle' },
      ],
      interactiveHint: 'Escucha el ritmo de cada fila y toca la figura que va en la casilla vacía.',
    },
    demonstrationSteps: [
      {
        title: 'Escucha el ritmo de la fila 1',
        spokenText: 'Mira arriba y repite conmigo: cuadrado, triángulo, cuadrado, triángulo... ¿qué sigue?',
        caption: 'Cuadrado, triángulo, cuadrado, triángulo...',
      },
      {
        title: '¡Sigue cuadrado!',
        spokenText: '¡Exacto, sigue cuadrado! Ahora miremos la fila de abajo: círculo, cuadrado, círculo, cuadrado...',
        caption: '¡Sigue círculo!',
      },
      {
        title: 'Completa las casillas',
        spokenText: 'Toca la figura correcta aquí para practicar y luego dibújala en tu cuaderno.',
        caption: 'Practica y dibuja en la página 49.',
      },
    ],
    visualVocabulary: ['serie', 'figura', 'igual'],
    parentGuide: {
      whatWillLearn: 'Secuenciación lógica, anticipación de patrones y trazado básico de formas.',
      howToExplain: 'Tapa las dos últimas figuras con una hoja o tu mano, lean las dos primeras y luego destapa para confirmar cómo se repiten.',
      example: 'Di: "Cuadrado-triángulo... cuadrado-triángulo... ¡toca cuadrado!".',
      ifDifficult: 'Deja que primero señale o diga el nombre de la figura correcta; si necesita ayuda para trazar el cuadrado, dale puntitos guía.',
      whatToObserve: 'Observa si ya anticipa la figura sin dudar al llegar a la tercera fila.',
      closingQuestions: [
        '¿Qué figuras se repetían en la primera fila?',
        '¿Podemos acomodar dos frutas en serie sobre la mesa?',
      ],
    },
    simplifiedVersion: 'Usa dos colores distintos para pintar las figuras iguales (por ejemplo, todos los círculos rojos) y ver más claro el ritmo.',
    additionalChallenge: 'Pídele que invente una serie con dos tipos de objetos de la cocina (cuchara, vaso, cuchara, vaso).',
    closingMessage: '¡Descubriste todas las series, {name}! Capibara sonríe orgulloso.',
    audioFiles: makeAudioFiles(7, 'Martes'),
    worksheetPreview: makeWorksheetPreview(49),
    worksheetTargetArea: TARGET_AREAS.martesFigures('Dibuja la figura que sigue en cada casilla vacía'),
  },
  {
    id: 's07-miercoles',
    week: 7,
    day: 'Miércoles',
    dayIndex: 3,
    title: 'Saltos',
    characterId: 'capibara',
    bookPage: 50,
    learningArea: 'Trazar',
    learningObjective: 'Trazar dos arcos consecutivos (saltos) con pausa breve en el centro.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 50' },
      { id: 'crayones', name: 'Crayón o lápiz grueso' },
    ],
    welcomeMessage:
      '¡Boing, boing, {name}! Estos caminitos dan dos saltos grandes como un conejito alegre. ¡Vamos hasta la estrella!',
    childInstructions: [
      'Pon el dedo en el punto grande de la izquierda y sigue las pistas hasta la estrella.',
      'Recorre cada camino otra vez con un crayón.',
    ],
    nowYourTurnPrompt:
      '¡A dar saltos en la página 50, {name}! Sigue primero con tu dedito y luego con crayón los 3 caminos de saltos.',
    demonstrationType: 'tracing',
    demonstrationConfig: {
      tracingVariant: 'jumps',
      interactiveHint: 'Haz un salto grande, toca abajo y da el segundo salto hasta la estrella.',
    },
    demonstrationSteps: [
      {
        title: 'Empieza en el punto verde',
        spokenText: 'Pon tu dedito en el punto grande de la izquierda. ¡Prepárate para saltar!',
        caption: 'Inicio en el punto verde.',
      },
      {
        title: 'Primer salto: ¡boing!',
        spokenText: 'Sube haciendo un arco grande y baja hasta el centro... ¡primer salto!',
        caption: 'Un arco grande hacia el centro.',
      },
      {
        title: 'Segundo salto hasta la estrella',
        spokenText: 'Vuelve a subir en arco y baja hasta la estrella. ¡Boing! Ahora inténtalo tú.',
        caption: 'Segundo salto hasta la meta.',
      },
    ],
    visualVocabulary: ['camino', 'pista', 'recorrido'],
    parentGuide: {
      whatWillLearn: 'Trazado de arcos continuos (precursor de trazos de letras curvas como m y n).',
      howToExplain: 'Digan "¡boing!" en cada arco mientras deslizan el dedo para hacer el movimiento alegre y natural.',
      example: 'Di: "¡Un salto grandote... pausa... otro salto hasta la estrella!".',
      ifDifficult: 'Permite que levante tantito el crayón justo en medio entre un salto y otro.',
      whatToObserve: 'Observa si marca los dos arcos diferenciados y llega hacia la estrella.',
      closingQuestions: [
        '¿Cuántos saltos dimos en cada camino?',
        '¿Qué animal salta así de alto?',
      ],
    },
    simplifiedVersion: 'Salten dos veces en el piso antes de sentarse para sentir el ritmo "uno, dos".',
    additionalChallenge: 'Traza cada salto de un color distinto para ver los dos arcos.',
    closingMessage: '¡Boing, boing, llegaste a todas las estrellas, {name}!',
    audioFiles: makeAudioFiles(7, 'Miércoles'),
    worksheetPreview: makeWorksheetPreview(50),
    worksheetTargetArea: TARGET_AREAS.miercolesPaths('Sigue los 3 caminos de saltos'),
  },
  {
    id: 's07-jueves',
    week: 7,
    day: 'Jueves',
    dayIndex: 4,
    title: 'El puesto de frutas',
    characterId: 'capibara',
    bookPage: 51,
    learningArea: 'Explorar',
    learningObjective: 'Tocar y observar la piel o cáscara de una fruta o verdura real y dibujar su textura.',
    estimatedMinutes: 12,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 51' },
      { id: 'fruta', name: 'Una fruta o verdura', note: 'Con un adulto' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Vamos al puesto de frutas con Capibara. Hoy vamos a tocar y mirar muy bien la piel de una fruta o verdura.',
    childInstructions: [
      'Busca una fruta o verdura con un adulto y observa su piel.',
      'Dibuja la piel de tu fruta o verdura en el recuadro.',
    ],
    nowYourTurnPrompt:
      '¡Toca y mira su piel con calma, {name}! Luego dibuja cómo es la piel de tu fruta o verdura en la página 51.',
    demonstrationType: 'observation',
    demonstrationConfig: {
      experimentScene: 'fruit-skin',
      interactiveHint: 'Toca distintas frutas para ver cómo cambia su piel: lisa, con puntitos o con rayitas.',
    },
    demonstrationSteps: [
      {
        title: 'Elige una fruta o verdura real',
        spokenText: 'Ve con un adulto a la cocina y elige una fruta o verdura: puede ser naranja, manzana, plátano, zanahoria o pepino.',
        caption: 'Observa tu fruta o verdura de cerca.',
      },
      {
        title: 'Siente su piel con los dedos',
        spokenText: 'Pasa tus deditos por su piel o cáscara. ¿Es suavecita, lisa, tiene puntitos, rayitas o bolitas?',
        caption: 'Toca y descubre su textura.',
      },
      {
        title: 'Dibuja su piel en el cuaderno',
        spokenText: 'Dibuja en el cuadro de la página 51 el color, las manchitas, rayitas o puntitos que viste en su piel.',
        caption: 'Dibuja lo que observaste en la cáscara.',
      },
    ],
    visualVocabulary: ['observar', 'cascara', 'diferente'],
    parentGuide: {
      whatWillLearn: 'Exploración sensorial (tacto y vista), vocabulario de texturas (lisa, rugosa, con puntitos) y dibujo de detalles.',
      howToExplain: 'Si tienen dos frutas distintas (por ejemplo manzana lisa y naranja con puntitos), dejen que compare ambas pieles.',
      example: 'Di: "Mira de cerquita esta naranja: tiene muchos puntitos chiquitos. ¿Cómo los dibujarías?".',
      ifDifficult: 'Acepta manchas de color, puntitos o rayas por todo el cuadro: ¡eso representa perfecto una textura!',
      whatToObserve: 'Pregunta qué descubrió al tocar la fruta y escribe sus palabras en "Mi descubrimiento".',
      closingQuestions: [
        '¿La piel de tu fruta se sentía lisa o con bolitas?',
        '¿Esa cáscara se come o se pela antes de comerla?',
      ],
    },
    simplifiedVersion: 'Pinta todo el cuadro del color de la fruta y agrega puntitos o rayas encima.',
    additionalChallenge: 'Cierra los ojos un segundito y trata de adivinar qué fruta es solo tocando su piel.',
    closingMessage: '¡Qué gran observador eres, {name}! Capibara aprendió mucho contigo.',
    audioFiles: makeAudioFiles(7, 'Jueves'),
    worksheetPreview: makeWorksheetPreview(51),
    worksheetTargetArea: TARGET_AREAS.juevesExplore('Dibuja la piel de tu fruta o verdura'),
  },
  {
    id: 's07-viernes',
    week: 7,
    day: 'Viernes',
    dayIndex: 5,
    title: 'Un plato divertido',
    characterId: 'capibara',
    bookPage: 52,
    learningArea: 'Crear',
    learningObjective: 'Diferenciar exterior (cáscara) e interior de una fruta partida por la mitad usando dos colores.',
    estimatedMinutes: 15,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 52' },
      { id: 'crayones', name: 'Crayones (al menos 2 colores)' },
    ],
    welcomeMessage:
      '¡Hola, {name}! ¿Has visto que muchas frutas tienen un color por fuera y otro color diferente por dentro? ¡Vamos a dibujar una!',
    childInstructions: [
      'Dibuja una fruta grande partida por la mitad.',
      'Elige un color para la cáscara y otro para el interior.',
    ],
    nowYourTurnPrompt:
      '¡A preparar un plato divertido, {name}! En la página 52, dibuja una fruta partida a la mitad con dos colores: uno para la cáscara y otro para adentro.',
    demonstrationType: 'progressive-drawing',
    demonstrationConfig: {
      drawingScene: 'half-fruit',
      interactiveHint: 'Toca la fruta para ver cómo se parte a la mitad y muestra su cáscara y su interior.',
    },
    demonstrationSteps: [
      {
        title: 'Por fuera y por dentro',
        spokenText: 'Mira una sandía: por fuera su cáscara es verde, pero al partirla por dentro es roja con semillitas. ¡Son colores diferentes!',
        caption: 'Cáscara por fuera, pulpa por dentro.',
      },
      {
        title: 'Dibuja la fruta grande',
        spokenText: 'En tu cuaderno dibuja una fruta grande partida a la mitad, como una media luna o un círculo grande.',
        caption: 'Dibuja la forma grande de la fruta.',
      },
      {
        title: 'Usa dos colores diferentes',
        spokenText: 'Pinta la orillita de afuera con el color de la cáscara y pinta todo lo de adentro con otro color diferente.',
        caption: 'Un color para la cáscara y otro para el interior.',
      },
    ],
    visualVocabulary: ['cascara', 'diferente', 'borde'],
    parentGuide: {
      whatWillLearn: 'Contraste exterior/interior, elección intencional de dos colores distintos y expresión artística.',
      howToExplain: 'Mencionen frutas que cambian de color por dentro: sandía (verde/rojo), manzana (rojo/crema), aguacate (verde oscuro/verde claro), naranja (naranja/amarillo).',
      example: 'Di: "Primero pintamos la orilla de afuera que es la cáscara, y ahora cambiamos de crayón para lo de adentro".',
      ifDifficult: 'Dibuja tú una media luna grande en el cuadro para que tu peque elija qué color poner en el borde y cuál en el centro.',
      whatToObserve: 'Pídele que presente su plato divertido y cuente qué color eligió primero.',
      closingQuestions: [
        '¿Qué fruta pusiste en tu plato divertido?',
        '¿Tiene semillitas adentro?',
      ],
    },
    simplifiedVersion: 'Trabajen con solo dos crayones sobre la mesa para que sea fácil cambiar entre cáscara e interior.',
    additionalChallenge: 'Agrega semillitas negras o cafés en el interior de la fruta.',
    closingMessage: '¡Qué plato tan colorido y rico, {name}! Terminaste toda la Semana 7 con Capibara.',
    audioFiles: makeAudioFiles(7, 'Viernes'),
    worksheetPreview: makeWorksheetPreview(52),
    worksheetTargetArea: TARGET_AREAS.viernesCreate('Dibuja tu fruta partida a la mitad'),
  },

  // =========================================================================
  // SEMANA 8: VIAJES Y CAMINOS (Elefantito, pp. 55–59)
  // =========================================================================
  {
    id: 's08-lunes',
    week: 8,
    day: 'Lunes',
    dayIndex: 1,
    title: 'Un viaje imaginario',
    characterId: 'elefantito',
    bookPage: 55,
    learningArea: 'Conversar',
    learningObjective: 'Imaginar un destino de viaje, representar con gestos cómo viajaría y dibujar el lugar.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 55' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Soy Elefantito y tengo listas mis maletas. Si pudieras viajar hoy a cualquier lugar, ¿a dónde irías?',
    childInstructions: [
      'Elige a dónde ir y muestra cómo viajarías.',
      'Dibuja el lugar al que quieres ir en el cuadro de la derecha.',
    ],
    nowYourTurnPrompt:
      '¡Prepara tu viaje imaginario, {name}! En la página 55, dibuja el lugar especial al que quieres ir con Elefantito.',
    demonstrationType: 'movement',
    demonstrationConfig: {
      movementScene: 'travel-motion',
      interactiveHint: 'Toca los transportes para mostrar cómo viajarías: en coche, en tren, en barco o en avión.',
    },
    demonstrationSteps: [
      {
        title: '¿A dónde quieres viajar?',
        spokenText: 'Imagina un lugar divertido: la playa, el parque, la casa de los abuelos, la montaña o la luna. ¿A dónde vamos?',
        caption: 'Elige tu destino imaginario.',
      },
      {
        title: 'Muestra cómo viajarías',
        spokenText: '¿Manejando un coche, remando en un barco, volando en avión o caminando? ¡Muéstralo con tu cuerpo!',
        caption: 'Imita cómo llegarías allá.',
      },
      {
        title: 'Dibuja ese lugar',
        spokenText: 'Ahora dibuja el lugar al que quieres viajar en el cuadro de la derecha en tu cuaderno.',
        caption: 'Dibuja tu destino en la página 55.',
      },
    ],
    visualVocabulary: ['imagina', 'imitar'],
    parentGuide: {
      whatWillLearn: 'Juego simbólico, vocabulario de lugares y medios de transporte, y narración oral.',
      howToExplain: 'Súbanse imaginariamente al transporte que eligió tu peque (por ejemplo, girar un volante imaginario juntos).',
      example: 'Di: "¡Abróchate el cinturón, ya despegamos! ¿Qué ves desde la ventana?".',
      ifDifficult: 'Ofrece 3 opciones conocidas para él/ella: el parque, la playa o casa de alguien querido.',
      whatToObserve: 'Anota en "Lo que conté" a dónde quiere ir y cómo quiere viajar.',
      closingQuestions: [
        '¿Qué llevarías en tu mochila a ese viaje?',
        '¿A quién invitarías a ir contigo?',
      ],
    },
    simplifiedVersion: 'Dibuja un solo detalle del lugar elegido (por ejemplo, el sol de la playa o un árbol del parque).',
    additionalChallenge: 'Pídele que agregue también el coche, tren o avión llegando al lugar.',
    closingMessage: '¡Qué gran viaje imaginamos juntos, {name}! Elefantito está feliz.',
    audioFiles: makeAudioFiles(8, 'Lunes'),
    worksheetPreview: makeWorksheetPreview(55),
    worksheetTargetArea: TARGET_AREAS.lunesDrawing('Dibuja el lugar al que quieres ir'),
  },
  {
    id: 's08-martes',
    week: 8,
    day: 'Martes',
    dayIndex: 2,
    title: 'Dos grupos',
    characterId: 'elefantito',
    bookPage: 56,
    learningArea: 'Pensar',
    learningObjective: 'Colorear ambos grupos de figuras en cada fila y contar el total hasta 3.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 56' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Elefantito tiene dos grupos de figuras en cada fila. Vamos a pintarlas y contar cuántas son juntas.',
    childInstructions: [
      'Colorea las figuras de los dos cuadros de arriba.',
      'Cuenta todas las que pintaste y repite el juego en las otras filas.',
    ],
    nowYourTurnPrompt:
      '¡Ahora en tu cuaderno, {name}! En la página 56, pinta los dos cuadros de cada fila y cuenta todas las figuras juntas.',
    demonstrationType: 'counting',
    demonstrationConfig: {
      countingRows: [
        { shape: 'square', leftCount: 1, rightCount: 2, mode: 'combine' },
        { shape: 'triangle', leftCount: 2, rightCount: 1, mode: 'combine' },
        { shape: 'circle', leftCount: 1, rightCount: 2, mode: 'combine' },
      ],
      interactiveHint: 'Toca cada figura de izquierda a derecha para colorearla y contar hasta 3.',
    },
    demonstrationSteps: [
      {
        title: 'Fila de cuadrados',
        spokenText: 'Mira arriba: un cuadrado aquí y dos cuadrados acá. Vamos a pintarlos todos.',
        caption: '1 cuadrado y 2 cuadrados.',
      },
      {
        title: 'Contamos juntos sin parar',
        spokenText: 'Ahora toca cada cuadrado pintado: uno, dos, tres. ¡Son tres cuadrados!',
        caption: 'Total: 3 figuras.',
      },
      {
        title: 'Repite en las otras filas',
        spokenText: 'Hacemos lo mismo con los triángulos y con los círculos. ¡Todas las filas suman tres!',
        caption: 'Practica aquí y luego en tu cuaderno.',
      },
    ],
    visualVocabulary: ['grupo', 'figura', 'senalar'],
    parentGuide: {
      whatWillLearn: 'Integración de dos cantidades pequeñas (1+2 y 2+1) para reconocer que ambas forman 3.',
      howToExplain: 'Señala que aunque el orden cambie (1 y 2, o 2 y 1), al juntarlos siempre obtenemos 3.',
      example: 'Di: "Uno aquí y dos allá... contemos todo junto: uno, dos, tres".',
      ifDifficult: 'Cuenta junto con tu peque llevando su dedo suavemente de una figura a otra.',
      whatToObserve: 'Observa si nota con sorpresa que en todas las filas el total vuelve a ser 3.',
      closingQuestions: [
        '¿Cuántos triángulos pintaste en la fila de en medio?',
        '¿Cuántos dedos necesitas para mostrar el número tres?',
      ],
    },
    simplifiedVersion: 'Pueden colorear una fila ahora y las otras dos después de un descanso.',
    additionalChallenge: 'Pídele que muestre con sus deditos cuántas figuras hay en el cuadro izquierdo, luego en el derecho y luego todas juntas.',
    closingMessage: '¡Excelente conteo con Elefantito, {name}! Uno, dos y tres.',
    audioFiles: makeAudioFiles(8, 'Martes'),
    worksheetPreview: makeWorksheetPreview(56),
    worksheetTargetArea: TARGET_AREAS.martesFigures('Colorea las figuras de los dos cuadros y cuenta el total'),
  },
  {
    id: 's08-miercoles',
    week: 8,
    day: 'Miércoles',
    dayIndex: 3,
    title: 'La carretera',
    characterId: 'elefantito',
    bookPage: 57,
    learningArea: 'Trazar',
    learningObjective: 'Seguir curvas amplias de carretera manteniendo continuidad hacia la meta.',
    estimatedMinutes: 10,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 57' },
      { id: 'crayones', name: 'Crayón o lápiz grueso' },
    ],
    welcomeMessage:
      '¡Bip, bip, {name}! Elefantito va paseando por una carretera con curvas muy suaves. ¡Guíalo hasta la estrella!',
    childInstructions: [
      'Pon el dedo en el punto grande de la izquierda y sigue las pistas hasta la estrella.',
      'Recorre cada camino otra vez con un crayón.',
    ],
    nowYourTurnPrompt:
      '¡Enciende motores en la página 57, {name}! Recorre primero con tu dedo y luego con crayón las tres carreteras.',
    demonstrationType: 'tracing',
    demonstrationConfig: {
      tracingVariant: 'road',
      interactiveHint: 'Sigue las curvas de la carretera como un carrito desde el punto verde hasta la estrella.',
    },
    demonstrationSteps: [
      {
        title: 'Empieza en el punto verde',
        spokenText: 'Coloca tu dedito en el punto grande de la izquierda. ¡Listos para salir!',
        caption: 'Punto de salida a la izquierda.',
      },
      {
        title: 'Toma las curvas despacito',
        spokenText: 'Subimos la primera curva de la carretera, bajamos suavecito, volvemos a subir y llegamos a la estrella.',
        caption: 'Curvas amplias hacia arriba y abajo.',
      },
      {
        title: 'Ahora con crayón',
        spokenText: 'Pruébalo en pantalla y luego recorre las tres carreteras en tu cuaderno.',
        caption: '¡Se vale levantar la mano y descansar!',
      },
    ],
    visualVocabulary: ['camino', 'recorrido', 'pista'],
    parentGuide: {
      whatWillLearn: 'Coordinación visomotora en trazos ondulados amplios que inician subiendo.',
      howToExplain: 'Pueden imaginar que el crayón es un cochecito que da vueltas suaves sin chocar.',
      example: 'Di: "¡Bip, bip! Vamos subiendo la lomita de la carretera... ¡ahora bajamos!".',
      ifDifficult: 'Haz una pequeña pausa a la mitad de la carretera como "parada para gasolina" y luego sigan.',
      whatToObserve: 'Observa si gira la muñeca suavemente en las curvas y llega hasta la estrella.',
      closingQuestions: [
        '¿Qué color de coche era tu crayón?',
        '¿A dónde llevaba esta carretera?',
      ],
    },
    simplifiedVersion: 'Usen un carrito chiquito de juguete para recorrer el camino del papel antes del crayón.',
    additionalChallenge: 'Dibuja un pequeño semáforo o árbol al lado de la carretera terminada.',
    closingMessage: '¡Llegaste a la meta sin salirte de la carretera, {name}!',
    audioFiles: makeAudioFiles(8, 'Miércoles'),
    worksheetPreview: makeWorksheetPreview(57),
    worksheetTargetArea: TARGET_AREAS.miercolesPaths('Recorre las 3 carreteras hasta la estrella'),
  },
  {
    id: 's08-jueves',
    week: 8,
    day: 'Jueves',
    dayIndex: 4,
    title: '¿Rueda o se queda?',
    characterId: 'elefantito',
    bookPage: 58,
    learningArea: 'Explorar',
    learningObjective: 'Experimentar con una pelota y una caja en el piso para descubrir qué objetos ruedan y trazar el camino.',
    estimatedMinutes: 12,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 58' },
      { id: 'pelota', name: 'Una pelota' },
      { id: 'caja', name: 'Una caja pequeña' },
      { id: 'crayones', name: 'Crayones o colores' },
    ],
    welcomeMessage:
      '¡Hola, {name}! Elefantito trajo una pelota y una caja. ¿Cuál crees que va a rodar si la empujamos suavecito en el piso?',
    childInstructions: [
      'Prueba en el piso si una pelota rueda al empujarla suavemente (y compárala con una caja).',
      'Dibuja la pelota y el camino que siguió en el recuadro.',
    ],
    nowYourTurnPrompt:
      '¡A probar en el piso, {name}! Empuja suavemente tu pelota y tu caja, mira qué pasa, y dibuja la pelota y su camino en la página 58.',
    demonstrationType: 'experiment',
    demonstrationConfig: {
      experimentScene: 'ball-vs-box',
      interactiveHint: 'Toca "Empujar pelota" y "Empujar caja" para observar cuál rueda lejos y cuál se queda.',
    },
    demonstrationSteps: [
      {
        title: 'Observa la pelota y la caja',
        spokenText: 'La pelota es redonda por todos lados. La caja tiene lados planos y esquinas. ¿Cuál crees que rodará?',
        caption: 'Compara una pelota redonda y una caja plana.',
      },
      {
        title: 'Empuja despacito en el piso',
        spokenText: 'Mira qué pasa cuando empujamos la pelota: ¡rueda y rueda siguiendo un camino! Y si empujamos la caja, se frena rápido.',
        caption: '¡La pelota rueda porque es redonda!',
      },
      {
        title: 'Dibuja la pelota y su camino',
        spokenText: 'Ahora en la página 58 dibuja tu pelota y una raya larga mostrando el camino por donde rodó.',
        caption: 'Dibuja la pelota y su caminito.',
      },
    ],
    visualVocabulary: ['observar', 'camino', 'comparar'],
    parentGuide: {
      whatWillLearn: 'Pensamiento científico temprano (forma y movimiento: rodar vs. deslizar) y registro gráfico de trayectorias.',
      howToExplain: 'Haz que primero adivine antes de empujar: "¿Crees que la caja rodará tan lejos como la pelota? ¡Vamos a probar!".',
      example: 'Di: "¡Mira cuánto avanzó la pelota! Vamos a dibujar una bolita y una raya larga como su camino".',
      ifDifficult: 'Si no hay pelota a la mano, usen una naranja o un rollo de papel higiénico y compárenlo con una cajita de cartón.',
      whatToObserve: 'Pregunta qué descubrió y escribe sus palabras exactas en "Mi descubrimiento".',
      closingQuestions: [
        '¿Por qué crees que la pelota sí rodó?',
        '¿Qué otras cosas redondas en casa pueden rodar?',
      ],
    },
    simplifiedVersion: 'Prueben solo con la pelota rodando hacia mamá o papá y dibujen un círculo con una línea al lado.',
    additionalChallenge: 'Prueben un tercer objeto seguro (como un cilindro o un bloque) para predecir si rueda o se queda.',
    closingMessage: '¡Descubriste el secreto de rodar, {name}! Elefantito aplaude feliz.',
    audioFiles: makeAudioFiles(8, 'Jueves'),
    worksheetPreview: makeWorksheetPreview(58),
    worksheetTargetArea: TARGET_AREAS.juevesExplore('Dibuja la pelota y el camino que siguió'),
  },
  {
    id: 's08-viernes',
    week: 8,
    day: 'Viernes',
    dayIndex: 5,
    title: 'Un vehículo imposible',
    characterId: 'elefantito',
    bookPage: 59,
    learningArea: 'Crear',
    learningObjective: 'Combinar elementos reales e imaginarios dibujando una nube con ruedas sobre una calle.',
    estimatedMinutes: 15,
    materials: [
      { id: 'cuaderno', name: 'Tu cuaderno', note: 'Página 59' },
      { id: 'crayones', name: 'Crayones de colores' },
    ],
    welcomeMessage:
      '¡Qué idea tan loca y divertida, {name}! Imagina que una nube esponjosa baja del cielo y quiere viajar por la calle. ¡Vamos a dibujarla!',
    childInstructions: [
      'Imagina que una nube baja del cielo y quiere viajar por la calle.',
      'Dibuja una nube con ruedas y una calle debajo.',
    ],
    nowYourTurnPrompt:
      '¡A inventar tu nube con ruedas, {name}! En la página 59, dibuja una nube gordita, ponle ruedas redondas y una calle debajo.',
    demonstrationType: 'progressive-drawing',
    demonstrationConfig: {
      drawingScene: 'cloud-car',
      interactiveHint: 'Mira paso a paso cómo una nube se convierte en un cochecito de ensueño.',
    },
    demonstrationSteps: [
      {
        title: 'Primero: una nube esponjosa',
        spokenText: 'Dibuja en medio una nube grande y suave como algodón.',
        caption: 'Una nube gordita en el centro.',
      },
      {
        title: 'Segundo: ponle ruedas redondas',
        spokenText: 'Para que pueda rodar por la calle, le ponemos dos o más ruedas redondas debajo de la nube.',
        caption: 'Ruedas redondas para viajar.',
      },
      {
        title: 'Tercero: una calle debajo',
        spokenText: 'Trazamos una calle debajo de las ruedas. ¡Tu vehículo imposible ya puede pasear!',
        caption: 'Una calle debajo de la nube con ruedas.',
      },
    ],
    visualVocabulary: ['imagina', 'debajo', 'camino'],
    parentGuide: {
      whatWillLearn: 'Pensamiento divergente (combinar ideas inesperadas) y composición de tres partes (nube, ruedas, calle).',
      howToExplain: 'Ríanse juntos con la idea loca: "¿Te imaginas subirte a una nube suavecita con llantas? ¿Qué ruido haría el claxon?".',
      example: 'Di: "Primero hacemos la nube suavecita... luego dos bolitas abajo como ruedas... y la raya de la calle debajo".',
      ifDifficult: 'Acepta cualquier forma esponjosa o bolita como nube y celebra especialmente cuando agrega las ruedas abajo.',
      whatToObserve: 'Pídele que presente su creación y te cuente qué parte eligió primero. Escribe el título.',
      closingQuestions: [
        '¿Qué sonido hace tu nube con ruedas?',
        '¿A dónde vas a pasear en tu vehículo imposible?',
      ],
    },
    simplifiedVersion: 'Dibuja una línea horizontal abajo como calle y deja que tu peque dibuje la nube y las rueditas encima.',
    additionalChallenge: 'Anímalo a dibujarse a sí mismo o a Elefantito manejando la nube.',
    closingMessage: '¡Qué invento tan maravilloso, {name}! Completaste la Semana 8 con Elefantito.',
    audioFiles: makeAudioFiles(8, 'Viernes'),
    worksheetPreview: makeWorksheetPreview(59),
    worksheetTargetArea: TARGET_AREAS.viernesCreate('Dibuja una nube con ruedas y una calle debajo'),
  },
];
