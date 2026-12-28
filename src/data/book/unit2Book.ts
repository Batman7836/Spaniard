import type {
  BookExerciseBlock,
  BookGrammarBlock,
  BookLesson,
  DrillItem,
  ExamCategory,
} from '../../types/curriculum';

/**
 * Unit 2 «Estudiante de profesión» — textbook walkthrough (pages 18–27).
 * Every grammar box and every numbered exercise, in book order, with
 * English explanations and auto-graded practice items.
 */

/* ------------------------------ helpers ------------------------------ */

type Extra = Partial<Omit<DrillItem, 'id' | 'unit' | 'type' | 'category' | 'ruleTag' | 'prompt' | 'answer' | 'explanation'>>;

function mc(
  id: string,
  category: ExamCategory,
  ruleTag: string,
  prompt: string,
  options: string[],
  answer: string,
  explanation: string,
  extra: Extra = {}
): DrillItem {
  return { id: `u2-b-${id}`, unit: 2, type: 'multiple-choice', category, ruleTag, prompt, options, answer, explanation, ...extra };
}

function fill(
  id: string,
  category: ExamCategory,
  ruleTag: string,
  prompt: string,
  answer: string,
  explanation: string,
  extra: Extra = {}
): DrillItem {
  return { id: `u2-b-${id}`, unit: 2, type: 'fill-blank', category, ruleTag, prompt, answer, explanation, ...extra };
}

function tiles(
  id: string,
  category: ExamCategory,
  ruleTag: string,
  prompt: string,
  answer: string,
  explanation: string,
  extra: Extra = {}
): DrillItem {
  return {
    id: `u2-b-${id}`,
    unit: 2,
    type: 'tile-order',
    category,
    ruleTag,
    prompt,
    answer,
    tiles: answer.split(' '),
    explanation,
    ...extra,
  };
}

function listen(
  id: string,
  ruleTag: string,
  prompt: string,
  audioText: string,
  options: string[],
  answer: string,
  explanation: string
): DrillItem {
  return {
    id: `u2-b-${id}`,
    unit: 2,
    type: 'dictation',
    category: 'functional',
    ruleTag,
    prompt,
    audioText,
    audioRate: 0.85,
    options,
    answer,
    explanation,
  };
}

function g(block: Omit<BookGrammarBlock, 'kind'>): BookGrammarBlock {
  return { kind: 'grammar', ...block };
}
function ex(block: Omit<BookExerciseBlock, 'kind'>): BookExerciseBlock {
  return { kind: 'exercise', ...block };
}

const MASC = 'Masculino (el)';
const FEM = 'Femenino (la)';
const OBJ_CLASE = 'Objeto de clase (classroom item)';
const OBJ_PERS = 'Objeto personal (personal supply)';

const JOBS_AUDIO =
  '1. Hola, me llamo Laura. Soy profesora de español y trabajo en una escuela de idiomas en Madrid. ' +
  '2. Me llamo Carlos, soy peluquero y trabajo en una peluquería en Valencia. ' +
  '3. Hola, somos Jaime y María. Somos arquitectos y trabajamos en un estudio en Barcelona. ' +
  '4. Me llamo Pedro, soy jardinero y trabajo en un jardín en Alicante. ' +
  '5. Somos Ana y Javier. Somos policías y trabajamos en una comisaría en Sevilla. ' +
  '6. Nosotros somos Silvia y Marcos, somos enfermera y médico y trabajamos en un hospital en Bilbao. ' +
  '7. Soy Elena, soy abogada y trabajo en una empresa en Zaragoza. ' +
  '8. Soy Rosa, soy dependienta y trabajo en una papelería en Málaga.';

const BIO_TEXTS = [
  'Fernando Torres es un futbolista español que vive actualmente en Inglaterra porque juega en el Chelsea, un equipo inglés. Se dedica al fútbol desde pequeño y es uno de los mejores futbolistas del mundo. Es jugador de la selección española de fútbol desde hace varios años.',
  'Salma Hayek es una actriz mexicana, conocida mundialmente por su participación en muchas películas de éxito. Su papel más importante: interpretar a Frida Kahlo en la película Frida. Gracias a este papel es nominada al Oscar a la mejor actriz en 2003. Actualmente vive en Los Ángeles junto a su marido y su hija.',
  'Miguel López-Alegría nace en Madrid pero tiene nacionalidad estadounidense. Es el primer astronauta de origen español en llegar al espacio exterior. En una de sus misiones, pasa 215 días en el espacio exterior. Actualmente, está retirado.',
  'Isabel Allende nace accidentalmente en Perú pero es chilena. Es la escritora en español que más libros vende en el mundo. Vive en Estados Unidos y desde 2004 es miembro de la Academia Estadounidense de las Artes y las Letras. Publica una novela al año.',
].join('\n\n');

const SPAIN_TEXT =
  'Desde 1978, España se divide políticamente en 17 comunidades autónomas, es decir, en regiones que tienen un poco de independencia para gobernar en algunos aspectos concretos de la sanidad, la educación, la economía, etc. Las comunidades más grandes geográficamente son, por orden, Castilla y León y Andalucía, que está en el sur de España.\n\n' +
  'Por número de habitantes, Andalucía es la comunidad más poblada, después, Cataluña, situada al noreste de España, en la frontera con Francia. La tercera es la Comunidad de Madrid, que, aunque es pequeña en extensión, está muy poblada porque en ella está la capital de España. Está en el centro geográfico del país.\n\n' +
  'En algunas comunidades autónomas se habla una lengua propia. Es el caso de Cataluña, el País Vasco, la Comunidad Valenciana, Islas Baleares o Galicia (el extremo noroeste de España). Estas comunidades son oficialmente bilingües y se habla español y la lengua correspondiente.';

/* ============================== THE LESSON ============================== */

export const unit2Book: BookLesson = {
  bookTitle: 'nuevo PRISMA A1 — Unidad 2: Estudiante de profesión',
  pages: 'pp. 18–27',
  objectives: [
    {
      label: 'What you will be able to do (contenidos funcionales)',
      items: [
        'Ask for and give personal information: name, age, origin, residence, profession, education',
        'Talk about your profession and workplace',
      ],
    },
    {
      label: 'Grammar (contenidos gramaticales)',
      items: [
        'The definite article (el, la, los, las)',
        'Noun gender (masculine/feminine) and number (singular/plural)',
        'Agreement of definite articles and adjectives with nouns',
        'Interrogatives: ¿Cuál?, ¿Qué?, ¿Cuántos?…',
      ],
    },
    {
      label: 'Vocabulary & text types',
      items: [
        'Personal information descriptive text: a form (formulario)',
        'Classroom vocabulary',
        'Colors & emotions',
        'Professions and workplaces',
      ],
    },
    {
      label: 'Learning strategies',
      items: [
        'Strategies for learning vocabulary through pictures',
        'How to use a dictionary to check noun gender',
      ],
    },
    {
      label: 'Culture',
      items: [
        'General overview of Spain and its 17 autonomous communities',
        'Famous Hispanic personalities (Torres, Hayek, López-Alegría, Allende)',
      ],
    },
    {
      label: 'Pronunciation & phonetics',
      items: ['Syllables (la sílaba) and stressed syllables (la sílaba tónica)'],
    },
  ],
  sections: [
    /* ===================================================================== */
    /* 1. ¡A CLASE!                                                           */
    /* ===================================================================== */
    {
      id: 'u2-s1',
      number: '1',
      titleEs: '¡A clase!',
      titleEn: 'To class!',
      pages: 'pp. 18–21',
      intro:
        'Classroom objects and personal school items, noun gender (with classic traps like el mapa and la mano), dictionary skills, and forming plurals.',
      blocks: [
        ex({
          id: 'u2-s1-e1',
          number: '1',
          instructionEs: 'Comparad esta clase con la vuestra. ¿Es similar?',
          instructionEn: 'Compare this classroom with yours. Is it similar?',
          skills: ['speaking'],
          explanation:
            'Look at the big classroom scene on p. 18: students sit at wooden desks with notebooks, pens, pencils, erasers, and books; there is a world map on the wall, a wastebasket, and two teachers near a whiteboard writing Unit 1 review questions.',
          modelAnswer: [
            { es: 'En esta clase hay un mapa, pupitres, sillas, una papelera y una pizarra.', en: 'In this classroom there is a map, desks, chairs, a wastebasket, and a board.' },
            { es: 'Mi clase es similar, pero es más pequeña y tiene carteles en la pared.', en: 'My class is similar, but it is smaller and has posters on the wall.' },
          ],
          items: [
            mc('1-1-1', 'vocab', 'classroom-objects', 'In the p. 18 picture, what is hanging on the back wall of the classroom?', ['un mapa del mundo', 'un cartel de colores', 'un formulario', 'una bandera'], 'un mapa del mundo', 'There is a world map on the wall behind the students. Remember: el mapa is masculine!'),
            mc('1-1-2', 'vocab', 'classroom-objects', 'What are the students writing on?', ['en sus cuadernos', 'en la pizarra', 'en la papelera', 'en el borrador'], 'en sus cuadernos', 'cuaderno = notebook; pizarra = board; papelera = wastebasket.'),
          ],
        }),
        ex({
          id: 'u2-s1-e1-1',
          number: '1.1 & 1.2',
          instructionEs: '¿Cuántas palabras conocéis en español relacionadas con objetos de la clase? Escribid una lista. / Un alumno de cada grupo escribe tres palabras de su lista en la pizarra.',
          instructionEn: 'How many Spanish words do you know related to classroom objects? Write a list, then have one student from each group write three words on the board.',
          skills: ['vocab', 'writing'],
          explanation:
            'Brainstorm all classroom words you know before checking the pictures in 1.3. Grouping words by topic (campo léxico) helps memory.',
          modelAnswer: [
            { es: 'el libro, el cuaderno, el bolígrafo, el lápiz, la goma de borrar, la silla', en: 'book, notebook, pen, pencil, eraser, chair' },
            { es: 'el pupitre, la pizarra, el borrador, el rotulador, la papelera, el mapa', en: 'desk, board, board eraser, marker, wastebasket, map' },
          ],
          items: [
            mc('1-11-1', 'vocab', 'classroom-objects', 'Which word is NOT a classroom object?', ['la peluquería', 'la papelera', 'el pupitre', 'el borrador'], 'la peluquería', 'la peluquería = hair salon (a workplace from Section 3).'),
            mc('1-11-2', 'vocab', 'classroom-objects', 'Which Spanish word means "board eraser" (for the whiteboard/blackboard)?', ['el borrador', 'la goma de borrar', 'el rotulador', 'el sacapuntas'], 'el borrador', 'el borrador erases the board; la goma de borrar erases pencil on paper.'),
            mc('1-11-3', 'vocab', 'classroom-objects', 'Which Spanish word means "student desk"?', ['el pupitre', 'la silla', 'la carpeta', 'el cartel'], 'el pupitre', 'el pupitre = student desk; la silla = chair; la carpeta = folder.'),
          ],
        }),
        ex({
          id: 'u2-s1-e1-3',
          number: '1.3',
          instructionEs: 'Relacionad estas imágenes con las palabras de la pizarra. Después, seguid las pautas.',
          instructionEn: 'Match these 12 pictures (A–L) with the classroom words. Then follow the study-strategy steps: (1) complete missing words/drawings, (2) see how many you remember, (3) tick what helps you learn new words.',
          skills: ['vocab'],
          explanation:
            'Learning strategy box (p. 19): «Para aprender palabras nuevas me ayuda/n: las imágenes, dibujar, traducir, el diccionario, asociar las palabras del mismo campo léxico». Match all 12 images A–L below.',
          answerKey: [
            'A el mapa', 'B el libro', 'C la silla', 'D el cuaderno',
            'E el bolígrafo', 'F el lápiz', 'G la goma de borrar', 'H el pupitre / la mesa',
            'I la papelera', 'J el borrador', 'K la pizarra', 'L el rotulador',
          ],
          items: [
            mc('1-13-a', 'vocab', 'classroom-objects', 'Picture A (world map):', ['el mapa', 'la carpeta', 'el cartel', 'el libro'], 'el mapa', 'el mapa = map (masculine despite -a!).'),
            mc('1-13-b', 'vocab', 'classroom-objects', 'Picture B (thick closed book):', ['el libro', 'el cuaderno', 'la carpeta', 'la pizarra'], 'el libro', 'el libro = book.'),
            mc('1-13-c', 'vocab', 'classroom-objects', 'Picture C (chair):', ['la silla', 'el pupitre', 'la mesa', 'la papelera'], 'la silla', 'la silla = chair.'),
            mc('1-13-d', 'vocab', 'classroom-objects', 'Picture D (spiral notebook with writing):', ['el cuaderno', 'el libro', 'la carpeta', 'el papel'], 'el cuaderno', 'el cuaderno = notebook.'),
            mc('1-13-e', 'vocab', 'classroom-objects', 'Picture E (green ballpoint pen):', ['el bolígrafo', 'el lápiz', 'el rotulador', 'el borrador'], 'el bolígrafo', 'el bolígrafo = ballpoint pen.'),
            mc('1-13-f', 'vocab', 'classroom-objects', 'Picture F (orange pencil):', ['el lápiz', 'el bolígrafo', 'el rotulador', 'el sacapuntas'], 'el lápiz', 'el lápiz = pencil (plural: los lápices).'),
            mc('1-13-g', 'vocab', 'classroom-objects', 'Picture G (blue-and-white pencil eraser):', ['la goma de borrar', 'el borrador', 'el sacapuntas', 'el estuche'], 'la goma de borrar', 'la goma de borrar = pencil eraser.'),
            mc('1-13-h', 'vocab', 'classroom-objects', 'Picture H (wooden student desk):', ['el pupitre', 'la silla', 'la pizarra', 'la papelera'], 'el pupitre', 'el pupitre = student desk (also la mesa for a table).'),
            mc('1-13-i', 'vocab', 'classroom-objects', 'Picture I (metal mesh wastebasket):', ['la papelera', 'el borrador', 'la mochila', 'el cartel'], 'la papelera', 'la papelera = wastebasket / bin.'),
            mc('1-13-j', 'vocab', 'classroom-objects', 'Picture J (wooden board eraser):', ['el borrador', 'la goma de borrar', 'el rotulador', 'la pizarra'], 'el borrador', 'el borrador = board eraser.'),
            mc('1-13-k', 'vocab', 'classroom-objects', 'Picture K (green blackboard with questions):', ['la pizarra', 'el cartel', 'el mapa', 'el pupitre'], 'la pizarra', 'la pizarra = blackboard / whiteboard.'),
            mc('1-13-l', 'vocab', 'classroom-objects', 'Picture L (thick blue marker):', ['el rotulador', 'el bolígrafo', 'el lápiz', 'el borrador'], 'el rotulador', 'el rotulador = marker / felt-tip pen.'),
          ],
        }),
        ex({
          id: 'u2-s1-e2',
          number: '2 & 2.1',
          instructionEs: 'Clasificad todo el vocabulario de la actividad 1 en su lugar correspondiente: Objetos de clase / Objetos personales. Después, leed la información y subrayad en un color las palabras femeninas y en otro las masculinas.',
          instructionEn: 'Sort all vocabulary from Activity 1 into classroom furniture/shared items vs. personal supplies. Then read the gender box and mark feminine vs. masculine words.',
          skills: ['vocab', 'grammar'],
          explanation:
            'Shared classroom items (objetos de clase) stay in the room: pizarra, borrador, pupitre, mesa, silla, papelera, mapa, cartel. Personal items (objetos personales) go in your bag: libro, cuaderno, bolígrafo, lápiz, goma de borrar, rotulador, carpeta, estuche, sacapuntas.',
          answerKey: [
            'Objetos de clase: la pizarra, el borrador, el pupitre, la silla, la papelera, el mapa, el cartel, la mesa',
            'Objetos personales: el libro, el cuaderno, el bolígrafo, el lápiz, la goma de borrar, el rotulador, la carpeta, el sacapuntas, el estuche',
          ],
          items: [
            mc('1-2-1', 'vocab', 'classroom-vs-personal', 'Where does «la pizarra» (blackboard) belong?', [OBJ_CLASE, OBJ_PERS], OBJ_CLASE, 'A blackboard stays in the classroom.'),
            mc('1-2-2', 'vocab', 'classroom-vs-personal', 'Where does «el bolígrafo» (pen) belong?', [OBJ_CLASE, OBJ_PERS], OBJ_PERS, 'You carry your own pen with you.'),
            mc('1-2-3', 'vocab', 'classroom-vs-personal', 'Where does «la papelera» (wastebasket) belong?', [OBJ_CLASE, OBJ_PERS], OBJ_CLASE, 'A wastebasket is shared classroom furniture.'),
            mc('1-2-4', 'vocab', 'classroom-vs-personal', 'Where does «la goma de borrar» (pencil eraser) belong?', [OBJ_CLASE, OBJ_PERS], OBJ_PERS, 'An eraser goes in your pencil case.'),
            mc('1-2-5', 'vocab', 'classroom-vs-personal', 'Where does «el pupitre» (student desk) belong?', [OBJ_CLASE, OBJ_PERS], OBJ_CLASE, 'Desks belong to the classroom.'),
            mc('1-2-6', 'vocab', 'classroom-vs-personal', 'Where does «el sacapuntas» (pencil sharpener) belong?', [OBJ_CLASE, OBJ_PERS], OBJ_PERS, 'A sharpener is a personal supply.'),
          ],
        }),
        g({
          id: 'u2-s1-g1',
          titleEs: 'El género: masculino o femenino',
          titleEn: 'Noun gender: masculine or feminine',
          explanation: [
            'Spanish has two genders: masculine (el) and feminine (la).',
            'General rule: nouns ending in -o are usually masculine (el chico, el libro); nouns ending in -a, -dad, or -ción are usually feminine (la chica, la actividad, la acción).',
            'Watch out for the important exceptions listed below — these appear frequently on exams!',
          ],
          table: {
            headers: ['Rule / Exception', 'Masculine (el)', 'Feminine (la)'],
            rows: [
              ['Usually -o / -a', 'el niño, el chico, el libro', 'la niña, la chica, la silla'],
              ['-dad and -ción', '—', 'la actividad, la acción, la ciudad, la lección'],
              ['TRAP: Masc. ending in -a', 'el mapa, el día, el tema, el problema', '—'],
              ['TRAP: Fem. ending in -o', '—', 'la mano, la foto'],
              ['Ending in -e (learn each)', 'el coche, el garaje, el pupitre', 'la leche, la calle, la noche'],
              ['Different words by gender', 'el caballo, el padre', 'la yegua, la madre'],
              ['Invariable (only article changes)', 'el cantante, el periodista, el estudiante', 'la cantante, la periodista, la estudiante'],
              ['Numbers & days of the week', 'el cinco, el tres, el sábado, el martes', '—'],
            ],
          },
          tips: ['Fíjate (dictionary tip): Every Spanish dictionary marks gender with «m.» (masculine) or «f.» (feminine), e.g., «carpeta. 1. f. Útil de escritorio.»'],
        }),
        ex({
          id: 'u2-s1-e2-2',
          number: '2.2',
          instructionEs: 'Buscad el intruso con respecto al género. Decid cuál es y por qué.',
          instructionEn: 'Find the odd one out regarding grammatical gender in each group (1–4) and explain why.',
          skills: ['grammar'],
          explanation: 'Check the gender of every noun carefully — watch for invariables (estudiante) and -a masculine exceptions (tema, día, mapa).',
          answerKey: [
            '1 c. estudiante (invariable: el/la estudiante; the others are strictly masculine)',
            '2 a. tema (el tema is masculine despite ending in -a; the others are feminine)',
            '3 d. señora (la señora is feminine; día, mapa, tema are masculine exceptions in -a)',
            '4 c. padre (el padre is masculine; ciudad, lección, nación are feminine)',
          ],
          items: [
            mc('1-22-1', 'grammar', 'gender-intruder', 'Set 1: libro · bolígrafo · estudiante · cuaderno', ['libro', 'bolígrafo', 'estudiante', 'cuaderno'], 'estudiante', '«estudiante» can be masculine or feminine (el/la estudiante). The other three are strictly masculine.', { isTrap: true }),
            mc('1-22-2', 'grammar', 'gender-intruder', 'Set 2: tema · casa · pizarra · silla', ['tema', 'casa', 'pizarra', 'silla'], 'tema', '«el tema» is masculine despite ending in -a. Casa, pizarra, and silla are feminine.', { isTrap: true }),
            mc('1-22-3', 'grammar', 'gender-intruder', 'Set 3: día · mapa · tema · señora', ['día', 'mapa', 'tema', 'señora'], 'señora', '«la señora» is feminine; el día, el mapa, and el tema are all masculine exceptions in -a!', { isTrap: true }),
            mc('1-22-4', 'grammar', 'gender-intruder', 'Set 4: ciudad · lección · padre · nación', ['ciudad', 'lección', 'padre', 'nación'], 'padre', '«el padre» is masculine. Nouns in -dad and -ción (ciudad, lección, nación) are feminine.'),
          ],
        }),
        ex({
          id: 'u2-s1-e2-3',
          number: '2.3',
          instructionEs: 'Señala el género de estas palabras. Puedes usar el diccionario.',
          instructionEn: 'Mark the gender (masculine or feminine) of these 15 words. You can use a dictionary.',
          skills: ['grammar'],
          explanation: 'Remember the traps: numbers (tres), weekdays (martes), and Greek-origin -a words (mapa, día, tema) are masculine! Nouns in -dad and -ción (ciudad, lección) are feminine.',
          answerKey: [
            '1 tres (M)', '2 mapa (M)', '3 carpeta (F)', '4 martes (M)', '5 niño (M)',
            '6 día (M)', '7 ciudad (F)', '8 silla (F)', '9 cuaderno (M)', '10 madre (F)',
            '11 bolígrafo (M)', '12 mesa (F)', '13 perro (M)', '14 tema (M)', '15 lección (F)',
          ],
          items: [
            mc('1-23-1', 'grammar', 'noun-gender', '1. tres', [MASC, FEM], MASC, 'Numbers used as nouns are always masculine: el tres.', { isTrap: true }),
            mc('1-23-2', 'grammar', 'noun-gender', '2. mapa', [MASC, FEM], MASC, 'Exception in -a: el mapa.', { isTrap: true }),
            mc('1-23-3', 'grammar', 'noun-gender', '3. carpeta', [MASC, FEM], FEM, 'Dictionary: carpeta. f. → la carpeta.'),
            mc('1-23-4', 'grammar', 'noun-gender', '4. martes', [MASC, FEM], MASC, 'Days of the week are always masculine: el martes.', { isTrap: true }),
            mc('1-23-5', 'grammar', 'noun-gender', '5. niño', [MASC, FEM], MASC, 'Ends in -o: el niño.'),
            mc('1-23-6', 'grammar', 'noun-gender', '6. día', [MASC, FEM], MASC, 'Exception in -a: el día (buenos días).', { isTrap: true }),
            mc('1-23-7', 'grammar', 'noun-gender', '7. ciudad', [MASC, FEM], FEM, 'Ends in -dad: la ciudad.'),
            mc('1-23-8', 'grammar', 'noun-gender', '8. silla', [MASC, FEM], FEM, 'Ends in -a: la silla.'),
            mc('1-23-9', 'grammar', 'noun-gender', '9. cuaderno', [MASC, FEM], MASC, 'Ends in -o: el cuaderno.'),
            mc('1-23-10', 'grammar', 'noun-gender', '10. madre', [MASC, FEM], FEM, 'Biological gender: la madre.'),
            mc('1-23-11', 'grammar', 'noun-gender', '11. bolígrafo', [MASC, FEM], MASC, 'Ends in -o: el bolígrafo.'),
            mc('1-23-12', 'grammar', 'noun-gender', '12. mesa', [MASC, FEM], FEM, 'Ends in -a: la mesa.'),
            mc('1-23-13', 'grammar', 'noun-gender', '13. perro', [MASC, FEM], MASC, 'Ends in -o: el perro.'),
            mc('1-23-14', 'grammar', 'noun-gender', '14. tema', [MASC, FEM], MASC, 'Exception in -a: el tema.', { isTrap: true }),
            mc('1-23-15', 'grammar', 'noun-gender', '15. lección', [MASC, FEM], FEM, 'Ends in -ción: la lección.'),
          ],
        }),
        ex({
          id: 'u2-s1-e3',
          number: '3',
          instructionEs: 'Escribid cada palabra debajo de su imagen correspondiente. Observad las terminaciones resaltadas y completad la información.',
          instructionEn: 'Write each word under its matching picture (A–J: singular vs. plural). Then look at the highlighted endings and complete the 6 blanks in the plural rules box.',
          skills: ['grammar', 'writing'],
          explanation:
            'Images: A libro (1 book), B cuadernos (2 notebooks), C sillas (2 chairs), D rotuladores (3 markers), E carteles (several posters), F silla (1 chair), G libros (3 books), H cuaderno (1 notebook), I cartel (1 poster — printed example), J rotulador (1 marker).',
          answerKey: [
            'A libro · B cuadernos · C sillas · D rotuladores · E carteles · F silla · G libros · H cuaderno · I cartel · J rotulador',
            'Rule box: vowel + -s → [1] sillas, [2] cuadernos, [3] libros; consonant + [4] -es → [5] rotuladores, [6] carteles',
          ],
          items: [
            fill('1-3-a', 'grammar', 'plural-rules', 'Picture A shows one book → _____.', 'libro', 'Singular: el libro.'),
            fill('1-3-b', 'grammar', 'plural-rules', 'Picture B shows two notebooks → _____.', 'cuadernos', 'Ends in vowel -o → add -s.'),
            fill('1-3-c', 'grammar', 'plural-rules', 'Picture C shows two chairs → _____.', 'sillas', 'Ends in vowel -a → add -s.'),
            fill('1-3-d', 'grammar', 'plural-rules', 'Picture D shows three markers → _____.', 'rotuladores', 'Ends in consonant -r → add -es.'),
            fill('1-3-e', 'grammar', 'plural-rules', 'Picture E shows several posters → _____.', 'carteles', 'Ends in consonant -l → add -es.'),
            fill('1-3-f', 'grammar', 'plural-rules', 'Picture F shows one chair → _____.', 'silla', 'Singular: la silla.'),
            fill('1-3-g', 'grammar', 'plural-rules', 'Picture G shows three books → _____.', 'libros', 'Ends in vowel -o → add -s.'),
            fill('1-3-h', 'grammar', 'plural-rules', 'Picture H shows one notebook → _____.', 'cuaderno', 'Singular: el cuaderno.'),
            fill('1-3-j', 'grammar', 'plural-rules', 'Picture J shows one marker → _____.', 'rotulador', 'Singular: el rotulador.'),
            fill('1-3-r1', 'grammar', 'plural-rules', 'Rule box [4]: Nouns ending in a consonant form the plural by adding _____.', '-es', 'Consonant → -es (rotulador → rotuladores, cartel → carteles).', { acceptedAnswers: ['es'] }),
          ],
        }),
        g({
          id: 'u2-s1-g2',
          titleEs: 'El número: singular o plural',
          titleEn: 'Number: singular or plural',
          explanation: [
            'One object or person = singular. More than one = plural.',
            'Ending in a vowel → add -s: silla → sillas, cuaderno → cuadernos, libro → libros, foto → fotos, mano → manos.',
            'Ending in a consonant → add -es: rotulador → rotuladores, cartel → carteles, árbol → árboles.',
            'Ending in -z → change z to c and add -es: lápiz → lápices.',
            'Ending in -ción → drop the accent mark and add -es: lección → lecciones, canción → canciones.',
            'Ending in unstressed -s → invariable (only the article changes): el martes → los martes, el sacapuntas → los sacapuntas.',
          ],
          tips: ['Notice how «lápiz» changes to «lápices» (never «lápizes»!) — in Spanish, z before e/i is written c.'],
        }),
        ex({
          id: 'u2-s1-e3-1',
          number: '3.1',
          instructionEs: 'Formad grupos y clasificad las palabras en el recuadro correspondiente. Podéis usar el diccionario. ¡Gana el equipo más rápido!',
          instructionEn: 'Sort these 15 words into: Masculine singular, Masculine plural, Feminine singular, or Feminine plural.',
          skills: ['grammar', 'vocab'],
          explanation: 'Check BOTH gender and number. Watch the traps: problema and día are masculine; fotos and manos are feminine!',
          answerKey: [
            'Masc. sing.: lápiz, problema, día',
            'Masc. pl.: rotuladores, garajes, mapas, árboles',
            'Fem. sing.: papelera, calle, leche, canción',
            'Fem. pl.: lecciones, carpetas, fotos, manos',
          ],
          items: [
            ['rotuladores', 'Masc. plural', 'el rotulador → los rotuladores.'],
            ['lápiz', 'Masc. singular', 'el lápiz (plural: los lápices).'],
            ['garajes', 'Masc. plural', 'el garaje → los garajes.'],
            ['lecciones', 'Fem. plural', 'la lección → las lecciones (-ción is fem., drops accent in plural).'],
            ['problema', 'Masc. singular', 'TRAP: el problema is masculine despite -a!'],
            ['mapas', 'Masc. plural', 'TRAP: el mapa → los mapas (masculine!).'],
            ['papelera', 'Fem. singular', 'la papelera.'],
            ['día', 'Masc. singular', 'TRAP: el día is masculine despite -a!'],
            ['calle', 'Fem. singular', 'la calle (feminine noun in -e).'],
            ['leche', 'Fem. singular', 'la leche (feminine noun in -e).'],
            ['árboles', 'Masc. plural', 'el árbol → los árboles.'],
            ['canción', 'Fem. singular', 'la canción (-ción is feminine).'],
            ['carpetas', 'Fem. plural', 'la carpeta → las carpetas.'],
            ['fotos', 'Fem. plural', 'TRAP: la foto → las fotos (feminine despite -o!).'],
            ['manos', 'Fem. plural', 'TRAP: la mano → las manos (feminine despite -o!).'],
          ].map(([word, bucket, why], i) =>
            mc(
              `1-31-${i + 1}`,
              'grammar',
              'gender-and-number',
              `Classify «${word}»:`,
              ['Masc. singular', 'Masc. plural', 'Fem. singular', 'Fem. plural'],
              bucket,
              why,
              { isTrap: why.startsWith('TRAP') }
            )
          ),
        }),
        ex({
          id: 'u2-s1-e4',
          number: '4',
          instructionEs: 'Describe tu clase: ¿qué objetos hay? ¿Qué objetos personales llevas normalmente?',
          instructionEn: 'Describe your classroom: what objects are there? What personal items do you normally carry?',
          skills: ['speaking', 'writing'],
          explanation: 'Use «En mi clase hay…» (there is/are) and «Normalmente llevo…» (I normally carry). Remember no article is needed with plural nouns after hay/llevo.',
          modelAnswer: [
            { es: 'En mi clase hay una pizarra, un mapa, mesas, sillas y una papelera.', en: 'In my class there is a board, a map, tables, chairs, and a wastebasket.' },
            { es: 'Normalmente llevo un libro, dos cuadernos, un bolígrafo, un lápiz y una goma de borrar.', en: 'I normally carry a book, two notebooks, a pen, a pencil, and an eraser.' },
          ],
          items: [
            tiles('1-4-1', 'vocab', 'classroom-objects', 'Build: “In my class there are ten tables.”', 'En mi clase hay diez mesas.', '«hay» = there is / there are.'),
            tiles('1-4-2', 'vocab', 'classroom-objects', 'Build: “I normally carry a notebook and a pen.”', 'Normalmente llevo un cuaderno y un bolígrafo.', '«llevar» = to carry / bring.'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 2. DE COLORES                                                          */
    /* ===================================================================== */
    {
      id: 'u2-s2',
      number: '2',
      titleEs: 'De colores',
      titleEn: 'In colors',
      pages: 'pp. 22–23',
      intro: 'Definite articles (el/la/los/las), adjective and color agreement, invariable colors like rosa and naranja, and connecting colors with emotions.',
      blocks: [
        ex({
          id: 'u2-s2-e1',
          number: '1',
          instructionEs: 'Lee la información y completa las frases con el artículo determinado adecuado.',
          instructionEn: 'Read the definite-article box and complete the 8 sentences with el, la, los, or las.',
          skills: ['grammar', 'writing'],
          explanation: 'Match the article (el/la/los/las) to the gender and number of the noun right after the blank.',
          answerKey: [
            '1 Los árboles son verdes.', '2 Los plátanos son amarillos.', '3 La noche es negra.', '4 Los tomates son rojos.',
            '5 El mar es azul.', '6 El café es negro.', '7 La roca es gris.', '8 La flor es azul.',
          ],
          items: [
            fill('2-1-1', 'grammar', 'definite-articles', '_____ árboles son verdes.', 'Los', 'el árbol → plural: los árboles.'),
            fill('2-1-2', 'grammar', 'definite-articles', '_____ plátanos son amarillos.', 'Los', 'el plátano → plural: los plátanos.'),
            fill('2-1-3', 'grammar', 'definite-articles', '_____ noche es negra.', 'La', 'la noche (feminine singular).'),
            fill('2-1-4', 'grammar', 'definite-articles', '_____ tomates son rojos.', 'Los', 'el tomate → plural: los tomates.'),
            fill('2-1-5', 'grammar', 'definite-articles', '_____ mar es azul.', 'El', 'el mar (masculine singular).'),
            fill('2-1-6', 'grammar', 'definite-articles', '_____ café es negro.', 'El', 'el café (masculine singular).'),
            fill('2-1-7', 'grammar', 'definite-articles', '_____ roca es gris.', 'La', 'la roca (feminine singular).'),
            fill('2-1-8', 'grammar', 'definite-articles', '_____ flor es azul.', 'La', 'la flor is feminine singular.'),
          ],
        }),
        g({
          id: 'u2-s2-g1',
          titleEs: 'El artículo determinado',
          titleEn: 'The definite article (the)',
          explanation: [
            'The definite article (el / la / los / las) agrees in gender and number with the noun it accompanies.',
            'It identifies something specific, something already mentioned, or things in general: «En mi clase hay diez mesas. Las mesas son verdes.»',
          ],
          table: {
            headers: ['', 'Masculine', 'Feminine'],
            rows: [
              ['Singular', 'el libro', 'la pizarra'],
              ['Plural', 'los cuadernos', 'las sillas'],
            ],
          },
        }),
        g({
          id: 'u2-s2-g2',
          titleEs: 'Fíjate: concordancia de adjetivos y colores',
          titleEn: 'Watch out: adjective and color agreement',
          explanation: [
            'Adjectives agree in gender and number with the noun they describe: el niño guapo / la niña guapa.',
            'Adjectives ending in -e and most ending in a consonant do NOT change for gender: la casa / el coche grande; la lección / el libro fácil; la carpeta / el bolígrafo gris.',
            'Many colors named after things (rosa, naranja) stay the same for masculine and feminine even though they end in -a: un cuaderno / una goma de borrar rosa / naranja.',
          ],
          examples: [
            { es: 'El bolígrafo gris / la carpeta gris', en: 'The gray pen / the gray folder' },
            { es: 'Un cuaderno naranja / una goma de borrar rosa', en: 'An orange notebook / a pink eraser' },
          ],
        }),
        ex({
          id: 'u2-s2-e2',
          number: '2',
          instructionEs: 'Escribe en tu cuaderno frases para describir de qué color son estas cosas.',
          instructionEn: 'Write sentences describing the color of the 7 pictured items. Example: Los lápices son negros.',
          skills: ['writing', 'grammar'],
          explanation: 'Check BOTH the article (el/la/los/las), the verb (es for singular, son for plural), and the color agreement (-o/-a/-os/-as, or invariable like azul, verde, gris).',
          answerKey: [
            '1 Los lápices son negros. (example)',
            '2 El cuaderno es azul.',
            '3 El rotulador es verde.',
            '4 El estuche es amarillo.',
            '5 La pizarra es verde.',
            '6 La papelera es gris.',
            '7 La carpeta es roja.',
          ],
          items: [
            tiles('2-2-2', 'grammar', 'color-agreement', 'Picture 2 (blue notebook): “The notebook is blue.”', 'El cuaderno es azul.', 'el cuaderno (masc. sing.) + es + azul.'),
            tiles('2-2-3', 'grammar', 'color-agreement', 'Picture 3 (green marker): “The marker is green.”', 'El rotulador es verde.', 'el rotulador (masc. sing.) + es + verde.'),
            tiles('2-2-4', 'grammar', 'color-agreement', 'Picture 4 (yellow pencil case): “The pencil case is yellow.”', 'El estuche es amarillo.', 'el estuche (masc. sing.) + es + amarillo.'),
            tiles('2-2-5', 'grammar', 'color-agreement', 'Picture 5 (green blackboard): “The blackboard is green.”', 'La pizarra es verde.', 'la pizarra (fem. sing.) + es + verde (invariable in gender).'),
            tiles('2-2-6', 'grammar', 'color-agreement', 'Picture 6 (gray wastebasket): “The wastebasket is gray.”', 'La papelera es gris.', 'la papelera (fem. sing.) + es + gris (invariable in gender).'),
            tiles('2-2-7', 'grammar', 'color-agreement', 'Picture 7 (red folder): “The folder is red.”', 'La carpeta es roja.', 'la carpeta (fem. sing.) + es + roja (-o → -a!).'),
            mc('2-2-8', 'grammar', 'invariable-colors', 'Which phrase is grammatically correct?', ['una goma de borrar naranja', 'una goma de borrar naranjo', 'un cuaderno roso', 'una carpeta grisa'], 'una goma de borrar naranja', 'Naranja and rosa are invariable in gender (same for masc. and fem.).', { isTrap: true }),
          ],
        }),
        ex({
          id: 'u2-s2-e3',
          number: '3',
          instructionEs: 'Escribe en un papel el color que te sugieren estas palabras. A continuación, pregunta a tus compañeros el color que les sugiere a ellos. ¿Quiénes coinciden más contigo?',
          instructionEn: 'Write the color that each word suggests to you: joy, sadness, hope, war, peace, stress, tranquility, love, friendship, anguish. Then compare with classmates.',
          skills: ['vocab', 'speaking'],
          explanation: 'Learn all 10 abstract nouns and notice their gender — it controls the color adjective: «la alegría es amarilla», «el estrés es rojo».',
          modelAnswer: [
            { es: '— ¿De qué color es para ti la alegría?', en: '— What color is joy for you?' },
            { es: '— Para mí, es amarilla.', en: '— For me, it’s yellow.' },
            { es: '— Pues, para mí es verde.', en: '— Well, for me it’s green.' },
          ],
          items: [
            mc('2-3-1', 'vocab', 'emotion-vocab', 'What does «la alegría» mean?', ['joy / happiness', 'sadness', 'anger', 'peace'], 'joy / happiness', 'la alegría = joy; la tristeza = sadness.'),
            mc('2-3-2', 'vocab', 'emotion-vocab', 'What does «la esperanza» mean?', ['hope', 'friendship', 'stress', 'war'], 'hope', 'la esperanza = hope (often associated with green in Spanish).'),
            mc('2-3-3', 'vocab', 'emotion-vocab', 'What does «la angustia» mean?', ['anguish / anxiety', 'peace', 'love', 'calm'], 'anguish / anxiety', 'la angustia = anguish / deep anxiety.'),
            mc('2-3-4', 'vocab', 'emotion-vocab', 'What does «la paz» mean?', ['peace', 'war', 'friendship', 'sadness'], 'peace', 'la paz = peace; la guerra = war.'),
            mc('2-3-5', 'vocab', 'emotion-vocab', 'What does «la amistad» mean?', ['friendship', 'love', 'tranquility', 'joy'], 'friendship', 'la amistad = friendship; el amor = love.'),
            mc('2-3-6', 'grammar', 'color-agreement', 'Complete: «Para mí, el estrés es _____.» (red)', ['rojo', 'roja', 'rojos', 'rojas'], 'rojo', 'el estrés is masculine singular → rojo.'),
          ],
        }),
        ex({
          id: 'u2-s2-e4',
          number: '4 (Sensaciones)',
          instructionEs: 'Cuando hablas español, ¿de qué color te sientes? ¿Por qué?',
          instructionEn: 'When you speak Spanish, what color do you feel? Why?',
          skills: ['speaking'],
          explanation: 'Open reflection prompt to practice connecting feelings and colors in Spanish.',
          modelAnswer: [
            { es: 'Cuando hablo español me siento amarillo porque estoy contento y tranquilo.', en: 'When I speak Spanish I feel yellow because I am happy and calm.' },
            { es: 'A veces me siento rojo porque estoy un poco nervioso.', en: 'Sometimes I feel red because I am a little nervous.' },
          ],
          items: [],
        }),
      ],
    },

    /* ===================================================================== */
    /* 3. ¿A QUÉ TE DEDICAS?                                                  */
    /* ===================================================================== */
    {
      id: 'u2-s3',
      number: '3',
      titleEs: '¿A qué te dedicas?',
      titleEn: 'What do you do for a living?',
      pages: 'pp. 23–26',
      intro: 'Professions and workplaces, biographies of four famous Hispanics, personal info forms, ¿Cuál? vs. ¿Qué?, and Spanish syllables and word stress.',
      blocks: [
        ex({
          id: 'u2-s3-e1',
          number: '1',
          instructionEs: '¿En qué trabajan? Escribid debajo de cada fotografía la profesión de estas personas.',
          instructionEn: 'What do they work as? Match the 8 professions to photos 1–8.',
          skills: ['vocab'],
          explanation: 'Word bank: profesora de español, arquitectos, policías, abogada, peluquero, jardinero, médico y enfermera, dependienta.',
          answerKey: [
            '1 médico y enfermera', '2 profesora de español', '3 peluquero', '4 policías',
            '5 arquitectos', '6 jardinero', '7 abogada', '8 dependienta',
          ],
          items: [
            mc('3-1-1', 'vocab', 'professions', 'Photo 1 (man with stethoscope and smiling woman in scrubs):', ['médico y enfermera', 'arquitectos', 'policías', 'abogada'], 'médico y enfermera', 'el médico = doctor; la enfermera = nurse.'),
            mc('3-1-2', 'vocab', 'professions', 'Photo 2 (woman standing with students in a classroom):', ['profesora de español', 'dependienta', 'abogada', 'peluquero'], 'profesora de español', 'profesora de español = Spanish teacher.'),
            mc('3-1-3', 'vocab', 'professions', 'Photo 3 (man trimming another man’s hair):', ['peluquero', 'jardinero', 'médico y enfermera', 'arquitectos'], 'peluquero', 'peluquero = hairdresser / barber.'),
            mc('3-1-4', 'vocab', 'professions', 'Photo 4 (two officers in yellow jackets by a patrol car):', ['policías', 'arquitectos', 'médico y enfermera', 'dependienta'], 'policías', 'policía is invariable in gender (el/la policía); plural: policías.'),
            mc('3-1-5', 'vocab', 'professions', 'Photo 5 (woman and man looking at building plans):', ['arquitectos', 'policías', 'médico y enfermera', 'abogada'], 'arquitectos', 'arquitectos = architects.'),
            mc('3-1-6', 'vocab', 'professions', 'Photo 6 (man tending flowers in a garden):', ['jardinero', 'peluquero', 'arquitectos', 'dependienta'], 'jardinero', 'jardinero = gardener.'),
            mc('3-1-7', 'vocab', 'professions', 'Photo 7 (woman in suit with law books):', ['abogada', 'profesora de español', 'dependienta', 'policías'], 'abogada', 'abogada = female lawyer (masc.: abogado).'),
            mc('3-1-8', 'vocab', 'professions', 'Photo 8 (woman standing beside a shop register):', ['dependienta', 'abogada', 'profesora de español', 'jardinero'], 'dependienta', 'dependienta = female shop assistant (masc.: dependiente).'),
          ],
        }),
        g({
          id: 'u2-s3-g1',
          titleEs: 'Hablar de la profesión',
          titleEn: 'Talking about professions',
          explanation: [
            'To ask: ¿En qué trabajas? / ¿A qué te dedicas? (Formal: ¿En qué trabaja usted? / ¿A qué se dedica usted?).',
            'To state your job: Soy + profession — NO un/una! Say «Soy abogado», NOT «Soy un abogado».',
            'To state your workplace: Trabajo en + place — «Trabajo en una escuela de español.»',
          ],
          examples: [
            { es: '— ¿A qué te dedicas? — Soy abogada.', en: '— What do you do? — I’m a lawyer.' },
            { es: 'Trabajo en una escuela de español.', en: 'I work in a Spanish school.' },
          ],
          tips: ['Only add un/una before a profession when you also add an adjective: «Soy una abogada excelente.»'],
        }),
        ex({
          id: 'u2-s3-e1-1',
          number: '1.1 & 1.2',
          instructionEs: 'A continuación, escucha y completa el cuadro. / Escucha de nuevo y comprueba las respuestas con tu compañero.',
          instructionEn: 'Listen and complete the chart with name, profession, workplace, and city (8 rows). Then listen again and check.',
          skills: ['listening', 'vocab'],
          explanation: 'Focus on matching each profession to its typical workplace: escuela de idiomas, peluquería, estudio, jardín, comisaría, hospital, empresa, papelería.',
          audioReconstructed: true,
          answerKey: [
            '1 Laura · profesora de español · escuela de idiomas · Madrid',
            '2 Carlos · peluquero · peluquería · Valencia',
            '3 Jaime y María · arquitectos · estudio · Barcelona',
            '4 Pedro · jardinero · jardín · Alicante',
            '5 Ana y Javier · policías · comisaría · Sevilla',
            '6 Silvia y Marcos · enfermera y médico · hospital · Bilbao',
            '7 Elena · abogada · empresa · Zaragoza',
            '8 Rosa · dependienta · papelería · Málaga',
          ],
          items: [
            listen('3-11-1', 'professions-listening', 'Listen. Where does Carlos (the hairdresser) work?', JOBS_AUDIO, ['en una peluquería', 'en una comisaría', 'en una papelería', 'en un hospital'], 'en una peluquería', 'peluquero → peluquería (hair salon).'),
            listen('3-11-2', 'professions-listening', 'Listen. What is Elena’s job (she works in an empresa)?', JOBS_AUDIO, ['abogada', 'dependienta', 'profesora', 'enfermera'], 'abogada', 'Elena is a lawyer (abogada) and works in a company (empresa).'),
            listen('3-11-3', 'professions-listening', 'Listen. Where do Ana and Javier work?', JOBS_AUDIO, ['en una comisaría', 'en una escuela de idiomas', 'en un hospital', 'en una papelería'], 'en una comisaría', 'policías → comisaría (police station).'),
            listen('3-11-4', 'professions-listening', 'Listen. What is Rosa’s profession (she works in a papelería)?', JOBS_AUDIO, ['dependienta', 'abogada', 'médica', 'arquitecta'], 'dependienta', 'dependienta → papelería (stationery shop).'),
            listen('3-11-5', 'professions-listening', 'Listen. In which city does the gardener (jardinero) work?', JOBS_AUDIO, ['Alicante', 'Madrid', 'Sevilla', 'Bilbao'], 'Alicante', 'Pedro is a gardener in Alicante (matching the table on p. 24).'),
            listen('3-11-6', 'professions-listening', 'Listen. Where do Silvia and Marcos (nurse and doctor) work?', JOBS_AUDIO, ['en un hospital', 'en una empresa', 'en una comisaría', 'en una peluquería'], 'en un hospital', 'enfermera y médico → hospital.'),
          ],
        }),
        ex({
          id: 'u2-s3-e2',
          number: '2 & 2.1',
          instructionEs: 'Estas personas son muy famosas. Todos ellos son hispanos. ¿Sabéis quiénes son? ¿Qué datos son de cada uno? Marcad la opción correcta.',
          instructionEn: 'Match all 12 facts to the 4 famous Hispanic personalities: A Fernando Torres, B Salma Hayek, C Miguel López-Alegría, D Isabel Allende.',
          skills: ['reading'],
          explanation: 'Read each clue carefully and link it to the footballer (A), actress (B), astronaut (C), or writer (D).',
          answerKey: [
            '1 B · 2 D · 3 A · 4 C · 5 A · 6 D · 7 B · 8 C · 9 A · 10 D · 11 C · 12 B',
          ],
          items: [
            ['1. Es mexicana.', 'B — Salma Hayek'],
            ['2. Nace en Perú, pero es chilena.', 'D — Isabel Allende'],
            ['3. Es español.', 'A — Fernando Torres'],
            ['4. De origen español, nacionalizado estadounidense.', 'C — Miguel López-Alegría'],
            ['5. Juega en el Chelsea.', 'A — Fernando Torres'],
            ['6. Publica una novela al año.', 'D — Isabel Allende'],
            ['7. Interpreta a Frida Kahlo en una película.', 'B — Salma Hayek'],
            ['8. Pasa 215 días en el espacio exterior.', 'C — Miguel López-Alegría'],
            ['9. Vive en Inglaterra.', 'A — Fernando Torres'],
            ['10. Es miembro de la Academia Estadounidense de las Artes y las Letras.', 'D — Isabel Allende'],
            ['11. Actualmente, está retirado.', 'C — Miguel López-Alegría'],
            ['12. Vive en Los Ángeles.', 'B — Salma Hayek'],
          ].map(([fact, who], i) =>
            mc(
              `3-21-${i + 1}`,
              'reading',
              'famous-hispanics',
              fact,
              ['A — Fernando Torres', 'B — Salma Hayek', 'C — Miguel López-Alegría', 'D — Isabel Allende'],
              who,
              `That fact belongs to ${who}.`
            )
          ),
        }),
        ex({
          id: 'u2-s3-e2-2',
          number: '2.2',
          instructionEs: 'Por último, leed los textos y completad con los datos anteriores.',
          instructionEn: 'Read the 4 short biographies and fill in the missing details from Exercise 2.1.',
          skills: ['reading', 'writing'],
          context: BIO_TEXTS,
          contextTitle: 'Cuatro biografías hispanas',
          explanation: 'Use the exact details from the biographies to fill each blank.',
          answerKey: [
            'Fernando Torres: español · Inglaterra · Chelsea',
            'Salma Hayek: mexicana · Frida Kahlo · Los Ángeles',
            'Miguel López-Alegría: estadounidense · pasa 215 días · retirado',
            'Isabel Allende: chilena · Estadounidense de las Artes y las Letras · una novela',
          ],
          items: [
            fill('3-22-1', 'reading', 'famous-hispanics', 'Fernando Torres es un futbolista _____ que vive actualmente en Inglaterra.', 'español', 'He is Spanish (el fútbol / selección española).'),
            fill('3-22-2', 'reading', 'famous-hispanics', 'Fernando Torres vive actualmente en _____ porque juega en el Chelsea.', 'Inglaterra', 'Chelsea is an English team, so he lives in England.'),
            fill('3-22-3', 'reading', 'famous-hispanics', 'Juega en el _____, un equipo inglés.', 'Chelsea', 'He plays for Chelsea.'),
            fill('3-22-4', 'reading', 'famous-hispanics', 'Salma Hayek es una actriz _____.', 'mexicana', 'She is Mexican (feminine singular).'),
            fill('3-22-5', 'reading', 'famous-hispanics', 'Su papel más importante: interpretar a _____ _____ en la película Frida.', 'Frida Kahlo', 'She played Mexican painter Frida Kahlo.'),
            fill('3-22-6', 'reading', 'famous-hispanics', 'Actualmente vive en _____ _____ junto a su marido y su hija.', 'Los Ángeles', 'She lives in Los Angeles.', { acceptedAnswers: ['Los Angeles'] }),
            fill('3-22-7', 'reading', 'famous-hispanics', 'Miguel López-Alegría nace en Madrid pero tiene nacionalidad _____.', 'estadounidense', 'Invariable nationality: estadounidense.'),
            fill('3-22-8', 'reading', 'famous-hispanics', 'En una de sus misiones, _____ 215 días en el espacio exterior.', 'pasa', '«pasa 215 días» = spends 215 days.'),
            fill('3-22-9', 'reading', 'famous-hispanics', 'Actualmente, Miguel López-Alegría está _____.', 'retirado', 'He is currently retired.'),
            fill('3-22-10', 'reading', 'famous-hispanics', 'Isabel Allende nace accidentalmente en Perú pero es _____.', 'chilena', 'She is Chilean (feminine singular).'),
            fill('3-22-11', 'reading', 'famous-hispanics', 'Desde 2004 es miembro de la Academia _____ de las Artes y las Letras.', 'Estadounidense', 'American Academy of Arts and Letters.', { acceptedAnswers: ['estadounidense'] }),
            fill('3-22-12', 'reading', 'famous-hispanics', 'Isabel Allende publica _____ _____ al año.', 'una novela', 'She publishes one novel per year.'),
          ],
        }),
        ex({
          id: 'u2-s3-e3',
          number: '3',
          instructionEs: 'Completa este formulario con los datos de un compañero de clase.',
          instructionEn: 'Complete this personal-information form with a classmate’s details (name, surname, age, nationality, country/city of residence, profession, workplace, languages, favorite pet, book, sport, other info).',
          skills: ['speaking', 'writing'],
          explanation: 'Practice asking the right question for every field of the form. Notice that age uses «tener», origin uses «ser de», residence uses «vivir en», and languages uses «hablar».',
          modelAnswer: [
            { es: 'Nombre: Carlos · Apellido: Ruiz · Edad: 24 años · Nacionalidad: español', en: 'Name, surname, age, nationality' },
            { es: 'País/ciudad de residencia: España, Madrid · Profesión: estudiante · Lugar de trabajo: universidad', en: 'Residence, profession, workplace' },
            { es: 'Idiomas: español e inglés · Mascota preferida: perro · Libro preferido: Don Quijote · Deporte preferido: fútbol', en: 'Languages & favorites' },
          ],
          items: [
            mc('3-3-1', 'functional', 'personal-info-questions', 'Which question fills the field «Edad» (Age)?', ['¿Cuántos años tienes?', '¿Qué edad eres?', '¿Cómo estás?', '¿Dónde vives?'], '¿Cuántos años tienes?', 'Always use TENER for age: ¿Cuántos años tienes? — Tengo 24 años.', { isTrap: true }),
            mc('3-3-2', 'functional', 'personal-info-questions', 'Which question fills «País/ciudad de residencia»?', ['¿Dónde vives?', '¿De dónde eres?', '¿Qué lenguas hablas?', '¿Cómo te apellidas?'], '¿Dónde vives?', 'vivir en = live in (residence). ¿De dónde eres? asks origin/nationality.'),
            mc('3-3-3', 'functional', 'personal-info-questions', 'Which question fills «Idiomas» (Languages)?', ['¿Qué lenguas hablas?', '¿Cuál lenguas hablas?', '¿Cuántos años tienes?', '¿A qué te dedicas?'], '¿Qué lenguas hablas?', '¿Qué + noun (lenguas) + verb (hablas)?'),
            mc('3-3-4', 'functional', 'personal-info-questions', 'Which question fills «Deporte preferido»?', ['¿Cuál es tu deporte preferido?', '¿Qué es tu deporte preferido?', '¿Cuál deporte es?', '¿Cómo es tu deporte?'], '¿Cuál es tu deporte preferido?', '¿Cuál + verb (es) + noun phrase?', { isTrap: true }),
          ],
        }),
        g({
          id: 'u2-s3-g2',
          titleEs: 'Recursos para pedir y dar información personal',
          titleEn: 'Questions & answers for personal information',
          explanation: ['Learn these 7 pairs as complete chunks — they cover almost every A1 oral exam question.'],
          table: {
            headers: ['Question', 'Answer Pattern'],
            rows: [
              ['¿Cómo te llamas?', 'Me llamo…'],
              ['¿Cuántos años tienes?', 'Tengo… (años)'],
              ['¿De dónde eres?', 'Soy de… / Soy…'],
              ['¿Dónde vives?', 'Vivo en…'],
              ['¿A qué te dedicas?', 'Soy… / Trabajo en…'],
              ['¿Qué lenguas hablas?', 'Hablo…'],
              ['¿Cuál es tu mascota / deporte / libro preferido/a?', 'Mi mascota / deporte / libro preferido/a es…'],
            ],
          },
        }),
        g({
          id: 'u2-s3-g3',
          titleEs: 'Fíjate: ¿Cuál? vs. ¿Qué?',
          titleEn: 'Watch out: ¿Cuál? vs. ¿Qué?',
          explanation: [
            'Use ¿Cuál + VERB + noun/phrase? when asking "which one / what is your...": ¿Cuál es tu libro preferido?',
            'Use ¿Qué + NOUN + verb? when the noun comes right after the question word: ¿Qué libro prefieres?',
          ],
          examples: [
            { es: '¿Cuál es tu libro preferido?', en: 'What/Which is your favorite book?' },
            { es: '¿Qué libro prefieres?', en: 'Which/What book do you prefer?' },
          ],
          tips: ['Never say «¿Qué es tu libro preferido?» when you mean "which one out of many"!'],
        }),
        ex({
          id: 'u2-s3-cual-que',
          number: 'Fíjate',
          instructionEs: '¿Cuál o qué? Completa las preguntas.',
          instructionEn: 'Practice the rule box above: choose ¿Cuál? or ¿Qué?',
          skills: ['grammar'],
          explanation: 'Look immediately after the blank: verb (es) → ¿Cuál? · noun (libro, deporte, lenguas) → ¿Qué?',
          items: [
            fill('3-cq-1', 'grammar', 'cual-vs-que', '¿_____ es tu deporte preferido?', 'Cuál', 'Followed by the verb «es» → ¿Cuál?.', { acceptedAnswers: ['Cual'], isTrap: true }),
            fill('3-cq-2', 'grammar', 'cual-vs-que', '¿_____ libro prefieres?', 'Qué', 'Followed directly by the noun «libro» → ¿Qué?.', { acceptedAnswers: ['Que'], isTrap: true }),
            fill('3-cq-3', 'grammar', 'cual-vs-que', '¿_____ es tu mascota preferida?', 'Cuál', 'Followed by the verb «es» → ¿Cuál?.', { acceptedAnswers: ['Cual'] }),
            fill('3-cq-4', 'grammar', 'cual-vs-que', '¿_____ lenguas hablas?', 'Qué', 'Followed directly by the noun «lenguas» → ¿Qué?.', { acceptedAnswers: ['Que'] }),
          ],
        }),
        ex({
          id: 'u2-s3-e4',
          number: '4',
          instructionEs: 'Poned en común la información anterior y elaborad un póster con una ficha de cada miembro de la clase y su foto.',
          instructionEn: 'Share the information from Exercise 3 and make a class poster with a profile card and photo of each member.',
          skills: ['speaking', 'writing'],
          explanation: 'Turn your partner’s form into short 3rd-person sentences: «Se llama…», «Tiene… años», «Vive en…», «Es…», «Habla…».',
          modelAnswer: [
            { es: 'Se llama Ana López y tiene veintidós años.', en: 'Her name is Ana López and she is 22 years old.' },
            { es: 'Es española, vive en Madrid y estudia inglés. Su mascota preferida es el gato.', en: 'She is Spanish, lives in Madrid, and studies English. Her favorite pet is the cat.' },
          ],
          items: [
            tiles('3-4-1', 'functional', 'personal-info', 'Build: “She is 22 years old and lives in Madrid.”', 'Tiene veintidós años y vive en Madrid.', 'Age uses tener (tiene); residence uses vivir en (vive en).'),
            tiles('3-4-2', 'functional', 'personal-info', 'Build: “My favorite sport is football.”', 'Mi deporte preferido es el fútbol.', 'Possessive «mi» (no accent) + noun + «preferido» + «es».'),
          ],
        }),
        g({
          id: 'u2-s3-g4',
          titleEs: 'La sílaba (Fonética)',
          titleEn: 'Syllables and word stress',
          explanation: [
            'Words are divided into syllables: ca-sa, tren, ex-tran-je-ro.',
            'Spanish words usually have 1 to 5 syllables: mar (1), si-lla (2), ven-ta-na (3), te-lé-fo-no (4), a-fir-ma-ti-vo (5). Few words have more than five.',
            'Every syllable must contain at least one vowel (a-mor, cla-se, a-gua). There are NO consonant-only syllables.',
            'In words of 2+ syllables, one syllable is pronounced with more emphasis — the sílaba tónica (stressed syllable).',
          ],
          tips: ['Never split ll, rr, or ch across syllables (e.g., si-lla, pe-rro). A written accent always marks the sílaba tónica (te-LÉ-fo-no).'],
        }),
        ex({
          id: 'u2-s3-e5',
          number: '5',
          instructionEs: 'Lee la información y divide las palabras en sílabas.',
          instructionEn: 'Read the syllable box and divide all 9 words into syllables using hyphens (e.g., ca-sa).',
          skills: ['writing'],
          explanation: 'Remember: every syllable has a vowel; 1-syllable words (sed, pan) need no hyphen.',
          answerKey: [
            '1 ca-lor', '2 sed', '3 ham-bre', '4 a-mi-ga', '5 te-lé-fo-no',
            '6 pan', '7 a-ba-ni-co', '8 a-bri-go', '9 ca-ma',
          ],
          items: [
            fill('3-5-1', 'orthography', 'syllables', '1. calor → _____', 'ca-lor', 'Two syllables: ca-lor.'),
            fill('3-5-2', 'orthography', 'syllables', '2. sed → _____', 'sed', 'One syllable (monosyllabic): sed.'),
            fill('3-5-3', 'orthography', 'syllables', '3. hambre → _____', 'ham-bre', 'Two syllables: ham-bre (the br cluster stays together).'),
            fill('3-5-4', 'orthography', 'syllables', '4. amiga → _____', 'a-mi-ga', 'Three syllables: a-mi-ga.'),
            fill('3-5-5', 'orthography', 'syllables', '5. teléfono → _____', 'te-lé-fo-no', 'Four syllables: te-lé-fo-no.', { acceptedAnswers: ['te-le-fo-no'] }),
            fill('3-5-6', 'orthography', 'syllables', '6. pan → _____', 'pan', 'One syllable: pan.'),
            fill('3-5-7', 'orthography', 'syllables', '7. abanico → _____', 'a-ba-ni-co', 'Four syllables: a-ba-ni-co.'),
            fill('3-5-8', 'orthography', 'syllables', '8. abrigo → _____', 'a-bri-go', 'Three syllables: a-bri-go (br stays together).'),
            fill('3-5-9', 'orthography', 'syllables', '9. cama → _____', 'ca-ma', 'Two syllables: ca-ma.'),
          ],
        }),
        ex({
          id: 'u2-s3-e5-1',
          number: '5.1',
          instructionEs: 'Escucha cómo pronuncia estas palabras el profesor y marca la sílaba tónica.',
          instructionEn: 'Listen to how each word is pronounced and pick the stressed syllable (sílaba tónica).',
          skills: ['listening'],
          explanation: 'Words ending in a vowel, -n, or -s naturally stress the second-to-last syllable (a-MI-ga, CA-ma). Words ending in other consonants stress the last syllable (ca-LOR). Any written accent overrides these rules (te-LÉ-fo-no).',
          audioReconstructed: true,
          answerKey: ['ca-LOR · HAM-bre · a-MI-ga · te-LÉ-fo-no · a-ba-NI-co · a-BRI-go · CA-ma'],
          items: [
            listen('3-51-1', 'stressed-syllable', 'Listen to «calor». Which syllable is stressed?', 'calor', ['ca', 'lor'], 'lor', 'Ends in -r (not vowel/-n/-s) → stress falls on the last syllable: ca-LOR.'),
            listen('3-51-2', 'stressed-syllable', 'Listen to «hambre». Which syllable is stressed?', 'hambre', ['ham', 'bre'], 'ham', 'Ends in vowel -e → second-to-last syllable: HAM-bre.'),
            listen('3-51-3', 'stressed-syllable', 'Listen to «amiga». Which syllable is stressed?', 'amiga', ['a', 'mi', 'ga'], 'mi', 'Ends in vowel -a → second-to-last syllable: a-MI-ga.'),
            listen('3-51-4', 'stressed-syllable', 'Listen to «teléfono». Which syllable is stressed?', 'teléfono', ['te', 'lé', 'fo', 'no'], 'lé', 'The written accent always shows the stressed syllable: te-LÉ-fo-no.'),
            listen('3-51-5', 'stressed-syllable', 'Listen to «abanico». Which syllable is stressed?', 'abanico', ['a', 'ba', 'ni', 'co'], 'ni', 'Ends in vowel -o → second-to-last syllable: a-ba-NI-co.'),
            listen('3-51-6', 'stressed-syllable', 'Listen to «abrigo». Which syllable is stressed?', 'abrigo', ['a', 'bri', 'go'], 'bri', 'Ends in vowel -o → second-to-last syllable: a-BRI-go.'),
            listen('3-51-7', 'stressed-syllable', 'Listen to «cama». Which syllable is stressed?', 'cama', ['ca', 'ma'], 'ca', 'Ends in vowel -a → second-to-last syllable: CA-ma.'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 4. ESPAÑA Y SUS COMUNIDADES AUTÓNOMAS                                  */
    /* ===================================================================== */
    {
      id: 'u2-s4',
      number: '4',
      titleEs: 'España y sus comunidades autónomas',
      titleEn: 'Spain and its autonomous communities',
      pages: 'pp. 26–27',
      intro: 'Geography of Spain since 1978: the 17 autonomous communities, Ceuta and Melilla, size and population rankings, and the 5 officially bilingual regions.',
      blocks: [
        ex({
          id: 'u2-s4-e1',
          number: '1 & 1.1',
          instructionEs: 'Encajad las piezas para completar el mapa de las comunidades autónomas de España. ¿Sabéis cómo se llaman estas comunidades autónomas?',
          instructionEn: 'Fit the 4 puzzle pieces (1–4) onto the map of Spain and name each autonomous community.',
          skills: ['reading', 'vocab'],
          explanation: 'Use the compass rose (Norte, Sur, Este, Oeste) and the coastline shapes to identify the 4 missing regions: 1 Galicia (northwest corner), 2 Andalucía (south), 3 Cataluña (northeast, bordering France), 4 Comunidad de Madrid (center).',
          answerKey: ['1 Galicia', '2 Andalucía', '3 Cataluña', '4 Comunidad de Madrid'],
          items: [
            mc('4-1-1', 'reading', 'spain-regions', 'Piece 1 (extreme northwest corner, above Portugal):', ['Galicia', 'Andalucía', 'Cataluña', 'Comunidad de Madrid'], 'Galicia', 'Galicia sits in the extreme northwest of Spain and is bilingual (Spanish & Galician).'),
            mc('4-1-2', 'reading', 'spain-regions', 'Piece 2 (large region across the south of Spain):', ['Andalucía', 'Galicia', 'Cataluña', 'Comunidad de Madrid'], 'Andalucía', 'Andalucía is in the south — 2nd largest by area and #1 most populated!'),
            mc('4-1-3', 'reading', 'spain-regions', 'Piece 3 (northeast, bordering France on the Mediterranean):', ['Cataluña', 'Andalucía', 'Galicia', 'Comunidad de Madrid'], 'Cataluña', 'Cataluña is in the northeast, 2nd most populated, and bilingual.'),
            mc('4-1-4', 'reading', 'spain-regions', 'Piece 4 (small region right in the geographic center of Spain):', ['Comunidad de Madrid', 'Cataluña', 'Andalucía', 'Galicia'], 'Comunidad de Madrid', 'Comunidad de Madrid holds the capital and is 3rd most populated.'),
          ],
        }),
        ex({
          id: 'u2-s4-e1-2',
          number: '1.2',
          instructionEs: 'Lee el texto y comprueba el resultado de la actividad 1.1.',
          instructionEn: 'Read the short geography text about Spain and check your answers from 1.1.',
          skills: ['reading'],
          context: SPAIN_TEXT,
          contextTitle: 'España y sus comunidades autónomas',
          explanation: 'Notice the key facts: since 1978, 17 autonomous communities; largest = Castilla y León (#1), Andalucía (#2); most populated = Andalucía (#1), Cataluña (#2), Madrid (#3); 5 bilingual regions.',
          items: [
            mc('4-12-1', 'reading', 'spain-regions', 'Which group lists ALL 5 officially bilingual autonomous communities mentioned in the text?', ['Cataluña, País Vasco, Comunidad Valenciana, Islas Baleares y Galicia', 'Andalucía, Madrid, Aragón, Murcia y Cataluña', 'Galicia, Asturias, Cantabria, Navarra y La Rioja', 'Castilla y León, Castilla-La Mancha, Extremadura, Galicia y Madrid'], 'Cataluña, País Vasco, Comunidad Valenciana, Islas Baleares y Galicia', 'Those exact 5 communities have their own co-official regional language alongside Spanish.'),
            mc('4-12-2', 'reading', 'spain-regions', 'According to the text, why is the Comunidad de Madrid so populated even though it is small?', ['Because the capital of Spain is there.', 'Because it borders France.', 'Because it is in the south.', 'Because it has two official languages.'], 'Because the capital of Spain is there.', '«aunque es pequeña en extensión, está muy poblada porque en ella está la capital de España».'),
          ],
        }),
        ex({
          id: 'u2-s4-e1-3',
          number: '1.3',
          instructionEs: 'Completa.',
          instructionEn: 'Complete the 5 summary sentences using the reading passage from 1.2.',
          skills: ['reading', 'writing'],
          context: SPAIN_TEXT,
          contextTitle: 'España y sus comunidades autónomas',
          explanation: 'Check the text word-for-word for numbers and exact region names.',
          answerKey: [
            '1 España tiene 17 comunidades autónomas.',
            '2 La comunidad más grande es Castilla y León.',
            '3 La segunda comunidad más poblada es Cataluña.',
            '4 En la Comunidad de Madrid está la capital de España.',
            '5 En algunas comunidades autónomas se hablan dos lenguas. Sus habitantes son bilingües.',
          ],
          items: [
            fill('4-13-1', 'reading', 'spain-regions', 'España tiene _____ comunidades autónomas.', '17', 'Spain has been divided into 17 autonomous communities since 1978.', { acceptedAnswers: ['diecisiete'] }),
            fill('4-13-2', 'reading', 'spain-regions', 'La comunidad más grande es _____ _____ _____.', 'Castilla y León', 'Castilla y León is the largest geographically; Andalucía is second.', { acceptedAnswers: ['Castilla y Leon'] }),
            fill('4-13-3', 'reading', 'spain-regions', 'La segunda comunidad más poblada es _____.', 'Cataluña', 'Population order: 1. Andalucía, 2. Cataluña, 3. Madrid.', { acceptedAnswers: ['Cataluna'] }),
            fill('4-13-4', 'reading', 'spain-regions', 'En la _____ _____ _____ está la capital de España.', 'Comunidad de Madrid', 'The capital Madrid is in the Comunidad de Madrid.'),
            fill('4-13-5', 'reading', 'spain-regions', 'En algunas comunidades autónomas se hablan _____ lenguas.', 'dos', 'Spanish plus their own regional language = two languages.', { acceptedAnswers: ['2'] }),
            fill('4-13-6', 'reading', 'spain-regions', 'Sus habitantes son _____.', 'bilingües', 'bilingüe → plural: bilingües (with diaeresis ü).', { acceptedAnswers: ['bilingues'] }),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* ✓. ¿QUÉ HE APRENDIDO?                                                  */
    /* ===================================================================== */
    {
      id: 'u2-s5',
      number: '✓',
      titleEs: '¿Qué he aprendido?',
      titleEn: 'What have I learned? (self-assessment)',
      pages: 'p. 27',
      intro: 'End-of-unit review: odd-one-out vocabulary sets, forming personal-info questions, 15 definite-article gender traps, and profession definitions.',
      blocks: [
        ex({
          id: 'u2-s5-e1',
          number: '1',
          instructionEs: 'Tacha el intruso en cada serie y colócalo en el lugar adecuado.',
          instructionEn: 'Cross out the odd one out in each set (1–4) and notice which other set it actually belongs to!',
          skills: ['review', 'vocab'],
          explanation: 'The 4 intruders simply got swapped between sets: 1 colors, 2 professions, 3 classroom furniture, 4 personal supplies.',
          answerKey: [
            '1 cuaderno (belongs with set 4: personal supplies)',
            '2 gris (belongs with set 1: colors)',
            '3 abogada (belongs with set 2: professions)',
            '4 silla (belongs with set 3: classroom furniture)',
          ],
          items: [
            mc('5-1-1', 'vocab', 'unit2-review', 'Set 1: azul / verde / cuaderno / amarillo — which is the odd one out?', ['cuaderno', 'azul', 'verde', 'amarillo'], 'cuaderno', '«cuaderno» is a personal school supply (belongs in Set 4); the others are colors.'),
            mc('5-1-2', 'vocab', 'unit2-review', 'Set 2: camarero / jardinera / médico / gris — which is the odd one out?', ['gris', 'camarero', 'jardinera', 'médico'], 'gris', '«gris» is a color (belongs in Set 1); the others are professions.'),
            mc('5-1-3', 'vocab', 'unit2-review', 'Set 3: abogada / pupitre / papelera / pizarra — which is the odd one out?', ['abogada', 'pupitre', 'papelera', 'pizarra'], 'abogada', '«abogada» is a profession (belongs in Set 2); the others are classroom objects.'),
            mc('5-1-4', 'vocab', 'unit2-review', 'Set 4: goma de borrar / bolígrafo / carpeta / silla — which is the odd one out?', ['silla', 'goma de borrar', 'bolígrafo', 'carpeta'], 'silla', '«silla» is classroom furniture (belongs in Set 3); the others are personal supplies.'),
          ],
        }),
        ex({
          id: 'u2-s5-e2',
          number: '2',
          instructionEs: 'Confecciona las preguntas sobre estos datos personales, pregúntale a un hablante español y anota sus respuestas.',
          instructionEn: 'Write the questions to ask about: Edad (age), Idiomas (languages), Profesión (job), Lugar de trabajo (workplace).',
          skills: ['review', 'speaking', 'writing'],
          explanation: 'Use the exact question templates from the Resources box on p. 25.',
          modelAnswer: [
            { es: 'Edad: ¿Cuántos años tienes?', en: 'How old are you?' },
            { es: 'Idiomas: ¿Qué lenguas/idiomas hablas?', en: 'What languages do you speak?' },
            { es: 'Profesión: ¿A qué te dedicas? / ¿En qué trabajas?', en: 'What do you do for a living?' },
            { es: 'Lugar de trabajo: ¿Dónde trabajas?', en: 'Where do you work?' },
          ],
          items: [
            tiles('5-2-1', 'functional', 'personal-info-questions', 'Ask someone’s age:', '¿Cuántos años tienes?', 'Use tener (tienes), never ser.'),
            tiles('5-2-2', 'functional', 'personal-info-questions', 'Ask what languages someone speaks:', '¿Qué lenguas hablas?', '¿Qué + noun (lenguas) + verb (hablas)?'),
            tiles('5-2-3', 'functional', 'personal-info-questions', 'Ask someone’s profession:', '¿A qué te dedicas?', 'Also accepted: ¿En qué trabajas?'),
            tiles('5-2-4', 'functional', 'personal-info-questions', 'Ask where someone works:', '¿Dónde trabajas?', '¿Dónde? = where?'),
          ],
        }),
        ex({
          id: 'u2-s5-e3',
          number: '3',
          instructionEs: 'Escribe el artículo determinado de estas palabras.',
          instructionEn: 'Write the definite article (el, la, los, or las) for all 15 words.',
          skills: ['review', 'grammar'],
          explanation: 'The ultimate Unit 2 gender & number test! Watch: problema, mapa, sacapuntas (masc.); manos, yeguas, ciudad, direcciones (fem.); policía, periodista (invariable — el or la both work).',
          answerKey: [
            '1 las peluqueras', '2 el problema', '3 las manos', '4 el/los sacapuntas', '5 el/la policía',
            '6 el bolígrafo', '7 el mapa', '8 la goma de borrar', '9 el jardinero', '10 los dependientes',
            '11 el alumno', '12 las yeguas', '13 la ciudad', '14 las direcciones', '15 el/la periodista',
          ],
          items: [
            fill('5-3-1', 'grammar', 'definite-articles', '1. _____ peluqueras', 'las', 'Feminine plural → las.'),
            fill('5-3-2', 'grammar', 'definite-articles', '2. _____ problema', 'el', 'TRAP: masculine despite -a → el problema.', { isTrap: true }),
            fill('5-3-3', 'grammar', 'definite-articles', '3. _____ manos', 'las', 'TRAP: feminine despite -o → las manos.', { isTrap: true }),
            fill('5-3-4', 'grammar', 'definite-articles', '4. _____ sacapuntas', 'el', 'TRAP: masculine & invariable (el or los sacapuntas).', { acceptedAnswers: ['los'], isTrap: true }),
            fill('5-3-5', 'grammar', 'definite-articles', '5. _____ policía', 'el', 'Invariable: el policía (male) or la policía (female).', { acceptedAnswers: ['la'], isTrap: true }),
            fill('5-3-6', 'grammar', 'definite-articles', '6. _____ bolígrafo', 'el', 'Masculine singular → el.'),
            fill('5-3-7', 'grammar', 'definite-articles', '7. _____ mapa', 'el', 'TRAP: masculine despite -a → el mapa.', { isTrap: true }),
            fill('5-3-8', 'grammar', 'definite-articles', '8. _____ goma de borrar', 'la', 'Feminine singular → la.'),
            fill('5-3-9', 'grammar', 'definite-articles', '9. _____ jardinero', 'el', 'Masculine singular → el.'),
            fill('5-3-10', 'grammar', 'definite-articles', '10. _____ dependientes', 'los', 'Masculine plural → los.'),
            fill('5-3-11', 'grammar', 'definite-articles', '11. _____ alumno', 'el', 'Masculine singular → el.'),
            fill('5-3-12', 'grammar', 'definite-articles', '12. _____ yeguas', 'las', 'la yegua = mare → feminine plural: las yeguas.'),
            fill('5-3-13', 'grammar', 'definite-articles', '13. _____ ciudad', 'la', 'Ends in -dad → feminine singular: la ciudad.'),
            fill('5-3-14', 'grammar', 'definite-articles', '14. _____ direcciones', 'las', 'la dirección → feminine plural: las direcciones.'),
            fill('5-3-15', 'grammar', 'definite-articles', '15. _____ periodista', 'el', 'Invariable (-ista): el periodista or la periodista.', { acceptedAnswers: ['la'], isTrap: true }),
          ],
        }),
        ex({
          id: 'u2-s5-e4',
          number: '4',
          instructionEs: '¿A qué profesión se refiere?',
          instructionEn: 'Which profession does each definition describe?',
          skills: ['review', 'vocab'],
          explanation: 'Write the profession without an article (e.g., «profesor», «policía»). Masculine or feminine forms are both accepted.',
          answerKey: [
            '1 profesor/a (maestro/a)',
            '2 médico/a · enfermero/a (doctor/a)',
            '3 policía',
            '4 dependiente/a',
            '5 peluquero/a',
          ],
          items: [
            fill('5-4-1', 'vocab', 'professions', '1. Persona que trabaja en una escuela: _____.', 'profesor', 'escuela → profesor / profesora (or maestro/a).', { acceptedAnswers: ['profesora', 'maestro', 'maestra', 'el profesor', 'la profesora'] }),
            fill('5-4-2', 'vocab', 'professions', '2. Persona que trabaja en un hospital: _____.', 'médico', 'hospital → médico/a or enfermero/a.', { acceptedAnswers: ['medico', 'médica', 'medica', 'enfermero', 'enfermera', 'doctor', 'doctora'] }),
            fill('5-4-3', 'vocab', 'professions', '3. Persona que trabaja en una comisaría: _____.', 'policía', 'comisaría → policía.', { acceptedAnswers: ['policia', 'el policía', 'la policía'] }),
            fill('5-4-4', 'vocab', 'professions', '4. Persona que trabaja en una tienda: _____.', 'dependiente', 'tienda → dependiente / dependienta.', { acceptedAnswers: ['dependienta', 'el dependiente', 'la dependienta'] }),
            fill('5-4-5', 'vocab', 'professions', '5. Persona que trabaja en una peluquería: _____.', 'peluquero', 'peluquería → peluquero / peluquera.', { acceptedAnswers: ['peluquera', 'el peluquero', 'la peluquera'] }),
          ],
        }),
      ],
    },
  ],
};

/** All auto-graded items from the Unit 2 textbook walkthrough, flattened. */
export const unit2BookDrills: DrillItem[] = unit2Book.sections.flatMap((s) =>
  s.blocks.flatMap((b) => (b.kind === 'exercise' ? b.items : []))
);
