import type {
  BookExerciseBlock,
  BookGrammarBlock,
  BookLesson,
  ConjugationVerbData,
  DrillItem,
  ExamCategory,
} from '../../types/curriculum';

/**
 * Unit 7 «¡Hoy es mi día!» — textbook walkthrough (pages 68–77).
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
  return { id: `u7-b-${id}`, unit: 7, type: 'multiple-choice', category, ruleTag, prompt, options, answer, explanation, ...extra };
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
  return { id: `u7-b-${id}`, unit: 7, type: 'fill-blank', category, ruleTag, prompt, answer, explanation, ...extra };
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
    id: `u7-b-${id}`,
    unit: 7,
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
  category: ExamCategory,
  ruleTag: string,
  prompt: string,
  audioText: string,
  options: string[],
  answer: string,
  explanation: string
): DrillItem {
  return {
    id: `u7-b-${id}`,
    unit: 7,
    type: 'dictation',
    category,
    ruleTag,
    prompt,
    audioText,
    audioRate: 0.85,
    options,
    answer,
    explanation,
  };
}

function conj(
  id: string,
  ruleTag: string,
  infinitive: string,
  meaning: string,
  forms: { yo: string; tu: string; el: string; nosotros: string; vosotros: string; ellos: string },
  explanation: string,
  stemChange: ConjugationVerbData['stemChange'] = 'regular',
  reflexive = false
): DrillItem {
  return {
    id: `u7-b-${id}`,
    unit: 7,
    type: 'conjugation-grid',
    category: 'grammar',
    ruleTag,
    prompt: `Conjugate «${infinitive}» (${meaning}) in the present indicative.`,
    answer: `${forms.yo}, ${forms.tu}, ${forms.el}, ${forms.nosotros}, ${forms.vosotros}, ${forms.ellos}`,
    explanation,
    conjugation: {
      infinitive,
      meaning,
      stemChange,
      reflexive,
      forms,
      targetPronouns: ['yo', 'tu', 'el', 'nosotros', 'vosotros', 'ellos'],
    },
  };
}

function g(block: Omit<BookGrammarBlock, 'kind'>): BookGrammarBlock {
  return { kind: 'grammar', ...block };
}
function ex(block: Omit<BookExerciseBlock, 'kind'>): BookExerciseBlock {
  return { kind: 'exercise', ...block };
}

/* ----------------------------- passages ----------------------------- */

const TIME_DIALOGUES = [
  'Diálogo 1 (Ana & Marta):\n— Oye, ¿sabes a qué hora abre el supermercado?\n— A las nueve y media…\n— ¡Qué tarde! No me da tiempo…\n— Pero está abierto hasta las diez de la noche y no cierra al mediodía.',
  'Diálogo 2 (Carlos & María):\n— María, ¿a qué hora sale el avión de Medellín?\n— Sale de Medellín a las nueve en punto.\n— ¿Y a qué hora llega a Bogotá?\n— A las diez menos diez.\n— ¡Qué rápido!',
  'Diálogo 3 (Miguel & Ana):\n— El lunes tengo un examen y en casa no puedo estudiar.\n— ¿Por qué no vas a la biblioteca que está al lado de tu casa?\n— ¿Sabes los horarios?\n— Sí, abre todos los días, incluidos los fines de semana desde las ocho de la mañana hasta las diez de la noche.\n— ¿En serio? Esta tarde voy…',
  'Diálogo 4 (Adrián & Marta):\n— ¿Qué hora es?\n— Es la una y cuarto.\n— ¡Oh, no! Tengo que ir al banco y seguro que ya está cerrado.\n— ¡Que no, hombre! El banco cierra a las dos y media.',
  'Diálogo 5 (Señor & Señora):\n— Disculpe, ¿tiene hora?\n— Sí, son las nueve menos diez.\n— Muchas gracias.',
].join('\n\n');

const TIME_DIALOGUES_GAPS = [
  'Diálogo 1: Ana: Oye, ¿sabes [1] abre el supermercado? — Marta: A las nueve y media… — Ana: ¡Qué tarde! No me da tiempo… — Marta: Pero está abierto [2] de la noche y no cierra al mediodía.',
  'Diálogo 2: Carlos: María, ¿a qué hora sale el avión de Medellín? — María: Sale de Medellín a las nueve en punto. — Carlos: ¿Y a qué hora llega a Bogotá? — María: [3] — Carlos: ¡Qué rápido!',
  'Diálogo 3: Miguel: El lunes tengo un examen y en casa no puedo estudiar. — Ana: ¿Por qué no vas a la biblioteca que está al lado de tu casa? — Miguel: ¿Sabes los horarios? — Ana: Sí, abre [4], incluidos los fines de semana desde las ocho de la mañana hasta las diez [5]. — Miguel: ¿En serio? Esta tarde voy…',
  'Diálogo 4: Adrián: ¿Qué hora es? — Marta: Es la una y cuarto. — Adrián: ¡Oh, no! Tengo que ir al banco y seguro que ya está cerrado. — Marta: ¡Que no, hombre! El banco cierra [6].',
  'Diálogo 5: Señor: Disculpe, ¿tiene hora? — Señora: Sí, son las nueve menos diez. — Señor: Muchas gracias.',
].join('\n\n');

const COLOMBIA_HOURS = [
  'Bancos: de lunes a viernes — De 8:00 a 12:00 y de 14:00 a 18:00',
  'Correos: de lunes a viernes — De 8:00 a 12:00 y de 14:00 a 18:00 | los sábados — De 8:00 a 12:00',
  'Farmacias: de lunes a viernes — De 8:00 a 18:00 (jornada continua) | los sábados — De 8:00 a 13:00',
  'Supermercados: de lunes a viernes — De 8:00 a 12:30 y de 14:30 a 18:30 | los sábados — De 7:30 a 13:30',
  'Tiendas de ropa: de lunes a sábado — De 9:00 a 12:30 y de 14:30 a 18:30',
].join('\n');

const JORDI_RECONSTRUCTED =
  'Reportero (revista digital En línea — reconstrucción TTS):\n' +
  'Hoy pasamos un día con Jordi Labanda, famoso ilustrador español. Jordi se despierta temprano y no se levanta muy tarde. ' +
  'No va al gimnasio por la mañana, pero sí se ducha por la mañana antes de desayunar. ' +
  'Empieza a trabajar a las ocho y trabaja en su casa. ' +
  'Normalmente come a las dos y media (14:30 h). No duerme la siesta. ' +
  'Por la tarde dibuja en su despacho. Por la noche escucha música y ve la televisión; normalmente cena en casa, no en casa de amigos. ' +
  'Se acuesta a las doce de la noche.';

const ROSA_AGENDA = [
  'Martes, 4 de abril',
  '7:30 — Levantarme.',
  '7:30–7:40 — Ducharme en diez minutos, ¡no más tiempo!',
  '7:40 — Desayunar con mamá.',
  '8:10 — Coger el metro.',
  '8:30–14:00 — Trabajo, ¡no puedo llegar tarde!',
  '14:30 — Comida con las chicas en la cafetería de la universidad.',
  '15:30–17:00 — Clase de Marketing, ¡qué aburrido!',
  '17:30–19:00 — Clase de Inglés II.',
  '20:00 — Clase de Aquagym en el gimnasio. Si estoy muy cansada, me voy a casa.',
  '21:30 — Cena con Jenny y Marta. ¡Solo unas tapas y una cerveza!',
  '22:30 — En casa, serie de Antena 3, ¡no me la puedo perder!',
  '24:00 — Acostarme.',
].join('\n');

const SPANISH_HABITS_ARTICLE =
  'LOS ESPAÑOLES Y SU DÍA A DÍA\n\n' +
  'Según una encuesta del Centro Superior de Sociología, el 56% de los españoles se levanta pronto por la mañana. ' +
  'Solo un 32% sale de noche todos los días. Muy pocos españoles van a los toros, el 14%. El 62% ve la televisión por la noche.\n\n' +
  'Un 34% de los españoles va todas las semanas al cine. La siesta se practica en España, pero pocos españoles duermen todos los días la siesta, solo un 22%. ' +
  'Los españoles viajan bastante todos los fines de semana, un 58%, y un porcentaje similar practica algún deporte. ' +
  'Eso sí, nadie cena muy pronto, nunca antes de las 8 de la tarde, en eso no han cambiado las costumbres.';

/* ---------------------------- lesson data ---------------------------- */

export const unit7Book: BookLesson = {
  bookTitle: 'nuevo PRISMA A1 · Unidad 7 — ¡Hoy es mi día!',
  pages: 'pp. 68–77',
  objectives: [
    {
      label: 'Contenidos funcionales (What you will do)',
      items: [
        'Describe habitual actions and daily routines',
        'Ask for and tell the time',
        'Talk about schedules and opening hours',
        'Express approximate quantities (la mayoría, muchos, pocos, nadie)',
        'Express how often you do things (siempre → nunca)',
        'Locate events in time (parts of the day & days of the week)',
      ],
    },
    {
      label: 'Contenidos gramaticales (Grammar)',
      items: [
        'Reflexive verbs (ducharse, levantarse, despertarse, acostarse, lavarse)',
        'Present indicative vowel stem-changers: e > ie and o > ue (boot / zapatilla verbs)',
        'Irregular first-person singular (yo): salgo, tengo, estoy, hago',
        'Adverbs and expressions of quantity',
        'Adverbs and expressions of frequency',
      ],
    },
    {
      label: 'Tipos de texto y léxico (Vocabulary)',
      items: [
        'Opening hours of commercial establishments',
        'Daily and leisure activities',
        'Establishments and leisure places',
        'Commercial shops & services (banco, correos, farmacia, supermercado, tienda de ropa)',
        'Parts of the day & days of the week',
      ],
    },
    {
      label: 'El componente estratégico (Learning strategies)',
      items: [
        'Learn vocabulary by associating words with a meaningful personal context',
        'Remember present-tense irregularities with association and visual memory (zapatilla)',
        'Extract information from texts using titles and subtitles',
      ],
    },
    {
      label: 'Contenidos culturales (Culture)',
      items: [
        'Leisure and free-time activities in Bogotá, Colombia',
        'Commercial opening hours in Bogotá / Colombia',
        'Jordi Labanda: a universally famous Spanish illustrator',
        'Habits and customs of Spaniards (Centro Superior de Sociología survey)',
      ],
    },
    {
      label: 'Ortografía / Fonética (Spelling & sounds)',
      items: ['Contrast of the sounds /s/ and /θ/, el seseo, and the spellings c / z / s'],
    },
  ],
  sections: [
    /* =========================== SECTION 1 =========================== */
    {
      id: 'u7-s1',
      number: '1',
      titleEs: '¿A qué hora nos vamos?',
      titleEn: 'What time are we leaving?',
      pages: 'pp. 68–72',
      intro: 'Learn to ask and tell the time, read opening hours, describe parts of the day across cultures, talk about days of the week, and explore Bogotá, Colombia.',
      blocks: [
        ex({
          id: 'u7-s1-e1',
          number: '1',
          instructionEs: 'Escucha los siguientes diálogos y relaciónalos con las imágenes. ¿Qué imagen no tiene diálogo?',
          instructionEn: 'Match the 5 dialogues (Track 30) to photos A–F and spot the extra photo with NO dialogue.',
          skills: ['listening', 'vocab'],
          audioReconstructed: true,
          contextTitle: 'Photos A–F & Dialogues 1–5 (p. 68)',
          context:
            'Photos:\nA: Airport window with airplane & travelers\nB: Man at bank counter with card/clerk\nC: Students studying at tables in a library\nD: Supermarket aisles with shopping cart\nE: Man checking his watch on the street with a woman\nF: Doctor with an elderly woman in a clinic\n\n' +
            TIME_DIALOGUES,
          explanation: 'Listen for the key establishment or cue word in each dialogue: supermercado (D), avión de Medellín a Bogotá (A), biblioteca (C), banco (B), and ¿tiene hora? on the street (E). Photo F (doctor/clinic) has no matching dialogue!',
          answerKey: ['A → Diálogo 2', 'B → Diálogo 4', 'C → Diálogo 3', 'D → Diálogo 1', 'E → Diálogo 5', 'F → Sin diálogo (extra)'],
          items: [
            mc('1-1-a', 'functional', 'u7-ex1-match', 'Which dialogue matches photo A (airport & airplane)?', ['Diálogo 1', 'Diálogo 2', 'Diálogo 3', 'Diálogo 4'], 'Diálogo 2', 'Diálogo 2 asks when the plane leaves Medellín and arrives in Bogotá.'),
            mc('1-1-b', 'functional', 'u7-ex1-match', 'Which dialogue matches photo B (man at the bank counter)?', ['Diálogo 2', 'Diálogo 3', 'Diálogo 4', 'Diálogo 5'], 'Diálogo 4', 'Diálogo 4 talks about going to the bank at 1:15.'),
            mc('1-1-c', 'functional', 'u7-ex1-match', 'Which dialogue matches photo C (students in the library)?', ['Diálogo 1', 'Diálogo 3', 'Diálogo 4', 'Diálogo 5'], 'Diálogo 3', 'Diálogo 3 recommends studying at the library next to the house.'),
            mc('1-1-d', 'functional', 'u7-ex1-match', 'Which dialogue matches photo D (supermarket aisles)?', ['Diálogo 1', 'Diálogo 2', 'Diálogo 3', 'Diálogo 5'], 'Diálogo 1', 'Diálogo 1 asks what time the supermarket opens.'),
            mc('1-1-e', 'functional', 'u7-ex1-match', 'Which photo (A–F) has NO dialogue?', ['Photo B', 'Photo D', 'Photo E', 'Photo F'], 'Photo F', 'Photo F shows a doctor with a patient, which never appears in Track 30.'),
          ],
        }),
        ex({
          id: 'u7-s1-e1-1',
          number: '1.1',
          instructionEs: 'Escucha de nuevo los diálogos y completa.',
          instructionEn: 'Complete the missing time and schedule expressions in Dialogues 1–5.',
          skills: ['listening', 'grammar', 'writing'],
          audioReconstructed: true,
          contextTitle: 'Dialogues with blanks (p. 69)',
          context: TIME_DIALOGUES_GAPS,
          explanation: 'Notice the exact prepositions: «¿a qué hora…?» asks at what time an event happens; «hasta las…» sets the closing hour; «todos los días» means every day; «de la noche» specifies p.m. after a clock hour.',
          answerKey: [
            '[1] a qué hora',
            '[2] hasta las diez',
            '[3] A las diez menos diez. (o A las nueve y cincuenta.)',
            '[4] todos los días',
            '[5] de la noche',
            '[6] a las dos / a las dos y media',
          ],
          items: [
            fill('1-1-1', 'functional', 'u7-schedules', 'Diálogo 1 [1]: Oye, ¿sabes _____ abre el supermercado?', 'a qué hora', '«¿A qué hora…?» asks what time an event happens (opening, closing, departure).', { acceptedAnswers: ['a que hora'] }),
            fill('1-1-2', 'functional', 'u7-schedules', 'Diálogo 1 [2]: Pero está abierto _____ de la noche y no cierra al mediodía.', 'hasta las diez', '«Hasta las diez» = until 10 o’clock.', { acceptedAnswers: ['hasta las 10'] }),
            fill('1-1-3', 'functional', 'u7-schedules', 'Diálogo 2 [3]: ¿Y a qué hora llega a Bogotá? — _____.', 'A las diez menos diez', '9:50 is «las diez menos diez» (or «las nueve y cincuenta»).', { acceptedAnswers: ['a las diez menos diez', 'A las nueve y cincuenta', 'a las nueve y cincuenta', 'las diez menos diez', 'las nueve y cincuenta'] }),
            fill('1-1-4', 'vocab', 'u7-schedules', 'Diálogo 3 [4]: Sí, abre _____, incluidos los fines de semana.', 'todos los días', '«Todos los días» = every day (note día is masculine: los días!).', { acceptedAnswers: ['todos los dias'] }),
            fill('1-1-5', 'functional', 'u7-schedules', 'Diálogo 3 [5]: …desde las ocho de la mañana hasta las diez _____.', 'de la noche', 'Use «de la noche» (NOT por la noche) right after a specific clock hour.', { acceptedAnswers: ['de la noche'] }),
            mc('1-1-6', 'functional', 'u7-schedules', 'Diálogo 4 [6]: Adrián says it is 1:15 and fears the bank is closed. What does Marta reassure him?', ['El banco cierra a las dos / a las dos y media.', 'El banco cierra a la una en punto.', 'El banco abre a las nueve menos diez.', 'El banco cierra a medianoche.'], 'El banco cierra a las dos / a las dos y media.', 'Since it is 1:15, saying «¡Que no, hombre!» means it stays open until 2:00 or 2:30.'),
          ],
        }),
        g({
          id: 'u7-g-time',
          titleEs: 'Para hablar de la hora y los horarios',
          titleEn: 'Asking and telling the time & schedules (p. 69)',
          explanation: [
            'Use «¿Qué hora es?» to ask the current time, or politely «Disculpe, ¿tiene hora?» (informal: «¿Tienes hora?»).',
            'Use SINGULAR «Es la una…» only for 1:00–1:59. For all other hours (2:00–12:59), use PLURAL «Son las…».',
            'To ask about a schedule or timetable, use «¿A qué hora + verb (abre/cierra/sale/llega)…?» and answer with «a la(s)…» or «desde las… hasta las…».',
          ],
          table: {
            headers: ['Clock / Function', 'Spanish Expression', 'English / Note'],
            rows: [
              ['Asking the time', '¿Qué hora es? / ¿Tiene(s) hora?', 'What time is it? / Do you have the time?'],
              ['Asking schedules', '¿A qué hora abre/cierra/sale (de)/llega (a)…?', 'What time does it open/close/leave/arrive?'],
              ['Schedule range', 'Abre desde las… hasta las… / No, no lo sé.', 'Open from … until … / No, I don’t know.'],
              ['1:00', '(Es) La una (en punto).', 'Singular! One o’clock on the dot.'],
              ['3:15', '(Son) Las tres y cuarto.', 'Quarter past three (cuarto, NOT cuatro).'],
              ['2:30', '(Son) Las dos y media.', 'Half past two (feminine: media).'],
              ['3:50', '(Son) Las cuatro menos diez.', 'Ten to four (next hour minus minutes).'],
              ['13:50 (formal)', '(Son) Las trece horas y cincuenta minutos.', '24-hour formal announcements & timetables.'],
            ],
          },
          tips: [
            'TRAP: Never say *«Son la una» — 1:00 is always singular: «Es la una».',
            'After a specific time, use «de la mañana / de la tarde / de la noche» (NOT «por la…»).',
          ],
        }),
        ex({
          id: 'u7-s1-e1-2',
          number: '1.2',
          instructionEs: 'Escucha la información que falta y dibuja en el reloj la hora correcta.',
          instructionEn: 'Listen to 6 spoken times (Track 31 reconstruction) and pick the matching clock face.',
          skills: ['listening', 'vocab'],
          audioReconstructed: true,
          explanation: 'Listen carefully for singular «la una» vs. plural «las…», «y cuarto» (:15), «y media» (:30), «menos diez» (:50), and formal 24-hour time.',
          items: [
            listen('1-2-1', 'orthography', 'u7-clock-listen', 'Clock 1: What time do you hear?', 'Es la una en punto.', ['1:00', '1:15', '12:00', '2:00'], '1:00', '«La una en punto» = 1:00 sharp.'),
            listen('1-2-2', 'orthography', 'u7-clock-listen', 'Clock 2: What time do you hear?', 'Son las tres y cuarto.', ['3:04', '3:15', '3:30', '2:45'], '3:15', '«y cuarto» = quarter past (:15).'),
            listen('1-2-3', 'orthography', 'u7-clock-listen', 'Clock 3: What time do you hear?', 'Son las dos y media.', ['2:15', '2:30', '3:30', '1:30'], '2:30', '«y media» = half past (:30).'),
            listen('1-2-4', 'orthography', 'u7-clock-listen', 'Clock 4: What time do you hear?', 'Son las cuatro menos diez.', ['4:10', '3:50', '4:50', '3:40'], '3:50', '«Las cuatro menos diez» = ten minutes before four (3:50).'),
            listen('1-2-5', 'orthography', 'u7-clock-listen', 'Clock 5: What time do you hear?', 'Son las nueve y media.', ['9:15', '9:30', '8:30', '9:45'], '9:30', '«Las nueve y media» = 9:30.'),
            listen('1-2-6', 'orthography', 'u7-clock-listen', 'Clock 6 (formal): What time do you hear?', 'Son las trece horas y cincuenta minutos.', ['13:15', '13:50', '15:30', '12:50'], '13:50', 'Formal 24-hour announcements use «horas y minutos»: 13:50 (= las dos menos diez).'),
          ],
        }),
        ex({
          id: 'u7-s1-e2',
          number: '2',
          instructionEs: '¡Concurso de horas! Formad grupos y organizad vuestro equipo.',
          instructionEn: 'Cooperative group game: Time-telling contest with a team captain (delegado).',
          skills: ['speaking', 'vocab'],
          contextTitle: 'Game rules (p. 70)',
          context:
            '1. Cada grupo elige a un delegado.\n2. Cada miembro dibuja varios relojes con sus horas y las escribe debajo.\n3. El delegado comprueba si están escritas correctamente y las corrige.\n4. El delegado escoge a un miembro para dibujar en la pizarra los relojes.\n5. ¡A jugar! El grupo contrario dice la hora lo antes posible; el delegado anota los minutos y comprueba. Si hay un error, pasa el turno.',
          explanation: 'Practice saying times rapidly without mixing up singular/plural («Es la una» vs. «Son las…») or «menos» times (subtract from the upcoming hour).',
          items: [
            mc('1-2g-1', 'grammar', 'u7-time-trap', 'Which sentence correctly says 1:15?', ['Son la una y cuarto.', 'Es la una y cuarto.', 'Es las una y cuatro.', 'Son las una y media.'], 'Es la una y cuarto.', '1:00–1:59 is ALWAYS singular: «Es la una…».', { isTrap: true }),
            fill('1-2g-2', 'orthography', 'u7-time-write', 'Write 7:45 in Spanish (using «menos»): Son _____.', 'las ocho menos cuarto', '7:45 = eight minus a quarter.', { acceptedAnswers: ['las ocho menos cuarto', 'Las ocho menos cuarto'] }),
            fill('1-2g-3', 'orthography', 'u7-time-write', 'Write 12:30 in Spanish: Son _____.', 'las doce y media', 'Half past twelve = las doce y media.', { acceptedAnswers: ['las doce y media', 'Las doce y media'] }),
            mc('1-2g-4', 'orthography', 'u7-time-trap', 'Which expression means 10:50?', ['Son las diez menos diez', 'Son las once menos diez', 'Son las diez y cuarto', 'Es la once menos diez'], 'Son las once menos diez', '10:50 is 10 minutes BEFORE 11:00.', { isTrap: true }),
          ],
        }),
        g({
          id: 'u7-g-parts-day',
          titleEs: 'Las partes del día & Intercultura',
          titleEn: 'Parts of the day across Spanish-speaking cultures (p. 70)',
          explanation: [
            'Parts of the day vary culturally across the Spanish-speaking world! Learn the standard Spain breakdown and the Latin American boundary at 12:00 noon.',
            'Use «por la mañana/tarde/noche» for general times of day, and «al mediodía» / «a medianoche» for noon and midnight.',
          ],
          table: {
            headers: ['Part of day', 'Time span (Spain)', 'Key Note'],
            rows: [
              ['Por la mañana', 'Amanecer → 12:00', 'From sunrise until 12:00 noon.'],
              ['Al / A mediodía', '12:00 (Spain: ~13:00–15:00)', 'In Spain & parts of LatAm, also refers to lunchtime!'],
              ['Por la tarde', '15:00 → puesta de sol', 'Afternoon until sunset (runs late in Spain).'],
              ['Por la noche', 'Puesta de sol → amanecer', 'Evening/night from sunset to sunrise.'],
              ['A medianoche', '24:00 / 00:00', 'One word: medianoche.'],
            ],
          },
          tips: [
            'Intercultura: In Chile, Venezuela, and Ecuador, 12:00 noon is the strict limit — at 12:01 a Chilean greets you with «Buenas tardes»!',
          ],
        }),
        ex({
          id: 'u7-s1-e3',
          number: '3',
          instructionEs: 'Leed la información del cuadro. ¿Cómo es en vuestros países?',
          instructionEn: 'Compare how parts of the day are divided in Spain, Latin America, and your own country.',
          skills: ['reading', 'speaking'],
          explanation: 'Focus on the contrast between Spain (long midday lunchtime until ~15:00) and countries like Chile, Venezuela, or Ecuador (strict 12:00 cutoff).',
          modelAnswer: [
            { es: 'En mi país la mañana va de 6:00 a 12:00; la tarde de 12:00 a 18:00 y la noche desde las 18:00.', en: 'In my country morning runs 6:00–12:00, afternoon 12:00–18:00, and night from 18:00.' },
            { es: 'En España se come más tarde, al mediodía (entre las 13:00 y las 15:00).', en: 'In Spain people eat lunch later, between 13:00 and 15:00.' },
          ],
          items: [
            mc('1-3-1', 'reading', 'u7-culture-1201', 'In Chile, Venezuela, and Ecuador, how do people greet you at 12:01 p.m.?', ['¡Buenos días!', '¡Buenas tardes!', '¡Buenas noches!', '¡A medianoche!'], '¡Buenas tardes!', '12:00 noon is the strict cutoff between morning and afternoon in those countries.', { isTrap: true }),
            mc('1-3-2', 'grammar', 'u7-por-vs-de', 'Choose the correct phrase: «La biblioteca abre a las ocho _____ mañana.»', ['por la', 'de la', 'en la', 'al'], 'de la', 'Use «de la mañana/tarde/noche» after a specific hour; «por la…» when no hour is given.', { isTrap: true }),
            mc('1-3-3', 'grammar', 'u7-por-vs-de', 'Choose the correct phrase: «Veo la televisión _____ noche.»', ['de la', 'por la', 'a la', 'al'], 'por la', 'No specific hour is mentioned, so use «por la noche».'),
          ],
        }),
        ex({
          id: 'u7-s1-e4',
          number: '4',
          instructionEs: '¿Qué sabéis de Bogotá? Observad el mapa y completad la ficha.',
          instructionEn: 'Read the map of Colombia (p. 71) and complete the Bogotá fact sheet.',
          skills: ['reading', 'vocab'],
          explanation: 'Locate Bogotá in the center of Colombia, spot two other major cities (Medellín and Cali), and list all 5 bordering countries clockwise around Colombia.',
          answerKey: [
            'Ciudad: Bogotá',
            'País: Colombia',
            '¿Es la capital?: Sí',
            'Dos ciudades del mismo país: Medellín y Cali',
            'Países fronterizos: Panamá, Venezuela, Brasil, Perú y Ecuador',
          ],
          items: [
            fill('1-4-1', 'reading', 'u7-bogota-fact', 'Ciudad capital de Colombia:', 'Bogotá', 'Bogotá is the capital of Colombia.', { acceptedAnswers: ['bogota', 'Bogotá'] }),
            mc('1-4-2', 'reading', 'u7-bogota-fact', 'Which two Colombian cities appear alongside Bogotá on the map?', ['Medellín y Cali', 'Quito y Lima', 'Caracas y Medellín', 'Cali y Panamá'], 'Medellín y Cali', 'The map shows Bogotá, Medellín, and Cali inside Colombia.'),
            mc('1-4-3', 'reading', 'u7-bogota-fact', 'Which 5 countries border Colombia?', ['Panamá, Venezuela, Brasil, Perú y Ecuador', 'Argentina, Chile, Perú, Brasil y Ecuador', 'México, Panamá, Venezuela, Perú y Chile', 'Venezuela, Brasil, Bolivia, Perú y Ecuador'], 'Panamá, Venezuela, Brasil, Perú y Ecuador', 'Memorize the 5 neighbors: Panama, Venezuela, Brazil, Peru, and Ecuador.'),
          ],
        }),
        g({
          id: 'u7-g-days',
          titleEs: 'Los días de la semana + Recuerda',
          titleEn: 'Days of the week & schedule questions (p. 71)',
          explanation: [
            'All days of the week are MASCULINE and NOT capitalized in Spanish. Calendar headers use «L M X J V S D» — notice «X» stands for «miércoles» so it does not clash with «M» (martes)!',
            'Use the plural article («los lunes, los martes…») to mean «every Monday, every Tuesday…». Never translate English "on Monday" as *«en lunes»!',
          ],
          table: {
            headers: ['Day (Singular)', 'Calendar', 'Habitual (Every...)', 'Note'],
            rows: [
              ['el lunes', 'L', 'los lunes', 'No -s change in plural'],
              ['el martes', 'M', 'los martes', 'No -s change in plural'],
              ['el miércoles', 'X', 'los miércoles', 'Uses X on calendars!'],
              ['el jueves', 'J', 'los jueves', 'No -s change in plural'],
              ['el viernes', 'V', 'los viernes', 'No -s change in plural'],
              ['el sábado', 'S', 'los sábados', 'Fin de semana (adds -s)'],
              ['el domingo', 'D', 'los domingos', 'Fin de semana (adds -s)'],
            ],
          },
          examples: [
            { es: '¿A qué hora abre/cierra el Museo Botero?', en: 'What time does the Botero Museum open/close?' },
            { es: '¿Qué días abre? — ¿Qué horario tiene el/la…?', en: 'Which days is it open? — What are the hours of…?' },
            { es: 'El Museo Botero abre de… a… / desde las… hasta las…', en: 'The Botero Museum is open from… to…' },
            { es: '¿Qué lugares conoces/conocéis en Bogotá?', en: 'What places do you know in Bogotá?' },
          ],
        }),
        ex({
          id: 'u7-s1-e4-1',
          number: '4.1–4.3',
          instructionEs: '¡Nos vamos de visita a Bogotá! Intercambiad información y elaborad una agenda para el fin de semana.',
          instructionEn: 'Learn 8 Bogotá landmarks (Groups A & B), ask about opening hours, and build a weekend itinerary.',
          skills: ['speaking', 'reading', 'writing'],
          contextTitle: '8 Bogotá landmarks (p. 71)',
          context:
            'Grupo A:\n• Museo Botero\n• Parque Metropolitano Simón Bolívar\n• Zona Rosa\n• Teatro Nacional La Castellana\n\n' +
            'Grupo B:\n• Restaurante El Criollo\n• Planetario de Bogotá\n• Museo Nacional\n• Plaza de Bolívar',
          explanation: 'Practice asking with the Recuerda expressions («¿Qué días abre?», «¿A qué hora cierra?») and choosing four landmarks for a balanced Saturday–Sunday plan.',
          modelAnswer: [
            { es: 'Sábado por la mañana: visitamos la Plaza de Bolívar y el Museo Botero.', en: 'Saturday morning: we visit Bolívar Square and the Botero Museum.' },
            { es: 'Sábado por la noche: cenamos en el Restaurante El Criollo y paseamos por la Zona Rosa.', en: 'Saturday night: we have dinner at El Criollo and stroll through Zona Rosa.' },
            { es: 'Domingo: vamos al Parque Metropolitano Simón Bolívar y al Planetario de Bogotá.', en: 'Sunday: we go to Simón Bolívar Park and the Bogotá Planetarium.' },
          ],
          items: [
            mc('1-41-1', 'grammar', 'u7-days-cal', 'On a Spanish calendar (L M X J V S D), what day does «X» stand for?', ['el martes', 'el miércoles', 'el viernes', 'el jueves'], 'el miércoles', 'X avoids duplicating M (martes).', { isTrap: true }),
            mc('1-41-2', 'grammar', 'u7-days-plural', 'How do you say «I study every Monday» in Spanish?', ['Estudio en lunes.', 'Estudio el lunes.', 'Estudio los lunes.', 'Estudio a los lunes.'], 'Estudio los lunes.', 'Plural «los lunes» = «todos los lunes». Never use «en»!', { isTrap: true }),
            tiles('1-41-3', 'functional', 'u7-bogota-ask', 'Order the words to ask for a museum’s hours:', '¿A qué hora abre el Museo Botero?', 'Question word + verb + subject.'),
          ],
        }),
        ex({
          id: 'u7-s1-e5',
          number: '5',
          instructionEs: 'Observad los horarios comerciales de distintos establecimientos en Colombia y completad una tabla similar para vuestros países.',
          instructionEn: 'Read the Colombian business hours table (p. 72) and compare it with stores in your country.',
          skills: ['reading', 'writing'],
          contextTitle: 'Horarios comerciales en Colombia (p. 72)',
          context: COLOMBIA_HOURS,
          explanation: 'Notice which business has continuous hours (jornada continua) with no midday break (farmacias), and which stays closed on Saturdays (bancos).',
          modelAnswer: [
            { es: 'En mi país las farmacias y los supermercados no cierran al mediodía.', en: 'In my country pharmacies and supermarkets do not close at midday.' },
            { es: 'Lo más sorprendente es que los bancos, correos y tiendas cierran dos horas para comer.', en: 'The most surprising thing is that banks, post offices, and shops close for two hours at lunch.' },
          ],
          items: [
            mc('1-5-1', 'reading', 'u7-colombia-hours', 'Which Colombian establishment works continuous hours (no midday break) Monday to Friday?', ['Bancos', 'Correos', 'Farmacias', 'Supermercados'], 'Farmacias', 'Farmacias: de lunes a viernes, de 8:00 a 18:00 straight through!'),
            mc('1-5-2', 'reading', 'u7-colombia-hours', 'Which Colombian establishment is CLOSED on Saturdays?', ['Bancos', 'Correos', 'Farmacias', 'Tiendas de ropa'], 'Bancos', 'Only «Bancos» are listed strictly de lunes a viernes.'),
            mc('1-5-3', 'reading', 'u7-colombia-hours', 'When do Colombian supermarkets open on Saturdays?', ['De 8:00 a 12:00', 'De 8:00 a 13:00', 'De 7:30 a 13:30', 'De 9:00 a 12:30'], 'De 7:30 a 13:30', 'Supermercados open early on Saturday: 7:30–13:30.'),
          ],
        }),
      ],
    },

    /* =========================== SECTION 2 =========================== */
    {
      id: 'u7-s2',
      number: '2',
      titleEs: 'Contraste /s/ y /θ/',
      titleEn: 'The /s/ vs. /θ/ contrast, seseo & c/z/s',
      pages: 'pp. 72–73',
      intro: 'Distinguish /s/ and /θ/ minimal pairs, understand el seseo across the Spanish-speaking world, and master c/z/s spelling.',
      blocks: [
        g({
          id: 'u7-g-sz',
          titleEs: 'El seseo y las letras c / z / s',
          titleEn: 'Pronunciation & spelling rules (pp. 72–73)',
          explanation: [
            'In northern and central Spain (distinción), /θ/ (like English "th" in think) is spelled with «c» before e/i and «z» before a/o/u, while /s/ is spelled with «s».',
            'In Hispanoamérica and parts of Spain (especially Andalusia and the Canary Islands), «el seseo» pronounces c (before e, i), z (before a, o, u), AND s all as /s/. Crucially, SPELLING NEVER CHANGES!',
          ],
          table: {
            headers: ['Sound (Spain)', 'Spelling Rule', 'Book Examples'],
            rows: [
              ['/θ/ (th)', 'c + e, i', 'doce, cinco (also: cerveza, cine)'],
              ['/θ/ (th)', 'z + a, o, u', 'Zaragoza, suizo, azul (also: zona, pozo)'],
              ['/s/ (s)', 's + any vowel', 'casa, piso, sueco, semana, siete'],
            ],
          },
          tips: [
            'Spelling rule: Never write *ze or *zi in standard Spanish words (use ce, ci)!',
            'Seseo changes pronunciation ONLY — «cinco», «Zaragoza», and «cerveza» keep their c and z in writing everywhere.',
          ],
        }),
        ex({
          id: 'u7-s2-e1',
          number: '1 & 1.1',
          instructionEs: 'Escucha y repite. Ahora marca el orden en el que se dicen las siguientes palabras.',
          instructionEn: 'Listen to the 10 minimal-pair words (Tracks 32 & 33) contrasting /s/ and /θ/.',
          skills: ['listening', 'vocab'],
          audioReconstructed: true,
          contextTitle: 'Minimal pairs (p. 72)',
          context:
            '1. pazo (manor house)  vs.  paso (step)\n' +
            '2. poso (sediment)     vs.  pozo (well)\n' +
            '3. loza (crockery)     vs.  losa (flagstone)\n' +
            '4. asar (to roast)     vs.  azar (chance / luck)\n' +
            '5. caso (case)         vs.  cazo (saucepan)',
          explanation: 'Each pair changes meaning purely between s (/s/) and z (/θ/). Use TTS playback to hear and recognize each word.',
          answerKey: ['pazo / paso', 'poso / pozo', 'loza / losa', 'asar / azar', 'caso / cazo'],
          items: [
            listen('2-1-1', 'orthography', 'u7-min-pair', 'Listen and select the word you hear:', 'pozo', ['poso', 'pozo', 'pazo', 'paso'], 'pozo', '«pozo» = water well (spelled with z).'),
            listen('2-1-2', 'orthography', 'u7-min-pair', 'Listen and select the word you hear:', 'cazo', ['caso', 'cazo', 'loza', 'losa'], 'cazo', '«cazo» = saucepan (spelled with z).'),
            listen('2-1-3', 'orthography', 'u7-min-pair', 'Listen and select the word you hear:', 'azar', ['asar', 'azar', 'paso', 'poso'], 'azar', '«azar» = chance / randomness (al azar = at random).'),
            mc('2-1-4', 'vocab', 'u7-min-pair', 'Which word means «crockery / dishes»?', ['losa', 'loza', 'poso', 'caso'], 'loza', '«la loza» = crockery/dishes; «la losa» = stone slab.'),
            mc('2-1-5', 'vocab', 'u7-min-pair', 'Which word means «step»?', ['pazo', 'paso', 'pozo', 'cazo'], 'paso', '«el paso» = step; «el pazo» = Galician manor house.'),
          ],
        }),
        ex({
          id: 'u7-s2-e1-2',
          number: '1.2',
          instructionEs: 'Sensaciones: Lee las palabras de 1.1. ¿Cómo las pronuncias tú normalmente? ¿Prefieres sesear o distinguir?',
          instructionEn: 'Reflect on whether you prefer seseo or /s/–/θ/ distinction when speaking Spanish.',
          skills: ['speaking', 'reading'],
          explanation: 'Both distinción (Spain) and seseo (Latin America & southern Spain) are 100% standard and correct Spanish. The key is keeping your pronunciation consistent — and keeping spelling exact.',
          items: [
            mc('2-12-1', 'orthography', 'u7-seseo', 'What happens to spelling when a speaker uses «el seseo»?', ['Write s instead of c and z', 'Spelling does NOT change at all', 'Always write z before e and i', 'Double every s'], 'Spelling does NOT change at all', 'Seseo affects pronunciation only; c/z/s spelling is identical worldwide.', { isTrap: true }),
          ],
        }),
        ex({
          id: 'u7-s2-e2',
          number: '2',
          instructionEs: 'Observa cómo se escriben estos sonidos. Luego, escucha y escribe (1–15).',
          instructionEn: 'Practice spelling the 15 c/z/s dictation words (Track 34 reconstruction).',
          skills: ['listening', 'writing'],
          audioReconstructed: true,
          contextTitle: '15-word spelling set (p. 73)',
          context: '1. doce · 2. cinco · 3. Zaragoza · 4. suizo · 5. azul · 6. casa · 7. piso · 8. sueco · 9. semana · 10. siete · 11. cerveza · 12. cine · 13. siesta · 14. zona · 15. despacho',
          explanation: 'Apply the ironclad rule: c before e/i (doce, cinco, cerveza, cine), z before a/o/u (Zaragoza, suizo, azul, cerveza, zona), and s where pronounced /s/ (casa, piso, sueco, semana, siete, siesta, despacho).',
          answerKey: ['doce', 'cinco', 'Zaragoza', 'suizo', 'azul', 'casa', 'piso', 'sueco', 'semana', 'siete', 'cerveza', 'cine', 'siesta', 'zona', 'despacho'],
          items: [
            listen('2-2-1', 'orthography', 'u7-czs-spell', 'Dictation: write the number you hear.', 'doce', ['dose', 'doze', 'doce', 'dosi'], 'doce', 'c + e = /θ/ (never *ze in standard words).'),
            fill('2-2-2', 'orthography', 'u7-czs-spell', 'Complete the spelling: Sara___o___a (Spanish city) → write the full city name:', 'Zaragoza', 'Starts with Z (before a) and has z before a.', { acceptedAnswers: ['zaragoza', 'Zaragoza'] }),
            fill('2-2-3', 'orthography', 'u7-czs-spell', 'Complete the spelling with c, z, or s: _ui_o (Swiss)', 'suizo', 'Initial s (/s/) and final z before o (/θ/).', { acceptedAnswers: ['suizo'] }),
            fill('2-2-4', 'orthography', 'u7-czs-spell', 'Complete the spelling with c, z, or s: _erve_a (beer)', 'cerveza', 'First c before e, second z before a!', { acceptedAnswers: ['cerveza'], isTrap: true }),
            fill('2-2-5', 'orthography', 'u7-czs-spell', 'Complete the spelling: a_ul (blue)', 'azul', 'z before u.', { acceptedAnswers: ['azul'] }),
            fill('2-2-6', 'orthography', 'u7-czs-spell', 'Complete the spelling: _i_te (seven)', 'siete', 'Spelled with s.', { acceptedAnswers: ['siete'] }),
            mc('2-2-7', 'orthography', 'u7-czs-spell', 'Which spelling is 100% CORRECT?', ['sinco', 'zinco', 'cinco', 'cinko'], 'cinco', 'Use c before i (cinco). Never write *zi.', { isTrap: true }),
            mc('2-2-8', 'orthography', 'u7-czs-spell', 'Which spelling is 100% CORRECT?', ['suiso', 'zuizo', 'suizo', 'suico'], 'suizo', 'suizo = Swiss (s + z before o).'),
          ],
        }),
      ],
    },

    /* =========================== SECTION 3 =========================== */
    {
      id: 'u7-s3',
      number: '3',
      titleEs: 'Un día con Jordi Labanda',
      titleEn: 'A day with Jordi Labanda',
      pages: 'pp. 73–76',
      intro: 'Learn 12 essential daily-routine verbs, listen to Jordi Labanda’s day, master frequency adverbs, reflexive verbs, boot/zapatilla stem-changers (e > ie, o > ue), irregular yo forms, and narrate Rosa’s agenda.',
      blocks: [
        ex({
          id: 'u7-s3-e1',
          number: '1 & 1.1',
          instructionEs: '¿Qué hacen las personas de las fotos? Escribid cada acción en su lugar correspondiente. Luego representa la acción con gestos.',
          instructionEn: 'Match the 12 daily-routine verbs to photos A–L (p. 73) and act them out in charades (Ex 1.1).',
          skills: ['vocab', 'speaking'],
          contextTitle: 'Photo key A–L & Fíjate strategy (p. 73)',
          context:
            'A: Couple eating breakfast (printed example: desayunar)\nB: Woman in the shower\nC: Man yawning beside alarm clock in bed\nD: Woman brushing teeth in mirror\nE: Woman stretching awake sitting up in bed\nF: Woman yawning holding a pillow to sleep\nG: People dining at a table\nH: Two women working at an office desk\nI: People on exercise bikes at the gym\nJ: Man watching TV with remote\nK: Man napping on a sofa\nL: Student writing in front of bookshelves\n\n' +
            'Fíjate (Strategy): Learn new verbs inside a personal meaningful sentence!\n• Ver → Veo la televisión; Veo una película.\n• Dormir → Duermo la siesta los domingos por la tarde.',
          explanation: 'Note the difference between «despertarse» (C: alarm clock / opening your eyes) and «levantarse» (E: physically getting out of bed)!',
          answerKey: [
            'A: desayunar (example)', 'B: ducharse', 'C: despertarse', 'D: lavarse los dientes',
            'E: levantarse', 'F: acostarse', 'G: comer', 'H: trabajar',
            'I: ir al gimnasio', 'J: ver la televisión', 'K: dormir la siesta', 'L: estudiar',
          ],
          items: [
            mc('3-1-1', 'vocab', 'u7-routine-match', 'Photo B (woman in the shower):', ['despertarse', 'ducharse', 'lavarse los dientes', 'acostarse'], 'ducharse', 'ducharse = to take a shower.'),
            mc('3-1-2', 'vocab', 'u7-routine-match', 'Photo C (man yawning beside alarm clock) vs. Photo E (sitting up in bed):', ['C: levantarse / E: despertarse', 'C: despertarse / E: levantarse', 'C: acostarse / E: dormir la siesta', 'C: ducharse / E: comer'], 'C: despertarse / E: levantarse', 'First you wake up (despertarse), then you get up (levantarse)!', { isTrap: true }),
            mc('3-1-3', 'vocab', 'u7-routine-match', 'Photo D (woman in front of bathroom mirror):', ['lavarse los dientes', 'desayunar', 'ver la televisión', 'ir al gimnasio'], 'lavarse los dientes', 'In Spanish use «los dientes» (NOT *mis dientes) with reflexive lavarse.', { isTrap: true }),
            mc('3-1-4', 'vocab', 'u7-routine-match', 'Photo F (woman holding pillow going to sleep):', ['levantarse', 'acostarse', 'trabajar', 'estudiar'], 'acostarse', 'acostarse (o > ue) = to go to bed.'),
            mc('3-1-5', 'vocab', 'u7-routine-match', 'Photo K (man napping on the sofa in the afternoon):', ['ir al gimnasio', 'dormir la siesta', 'ver la televisión', 'comer'], 'dormir la siesta', 'dormir la siesta = to take a nap.'),
            mc('3-1-6', 'vocab', 'u7-routine-match', 'Photo I (people on exercise bikes):', ['estudiar', 'trabajar', 'ir al gimnasio', 'desayunar'], 'ir al gimnasio', 'ir al gimnasio = to go to the gym (a + el = al).'),
          ],
        }),
        ex({
          id: 'u7-s3-e2',
          number: '2',
          instructionEs: 'Escucha el audio de Jordi Labanda y señala qué actividades realiza en un día normal (Sí / No).',
          instructionEn: 'Listen to the En línea interview with illustrator Jordi Labanda (Track 35 reconstruction) and answer the 11 Sí/No statements.',
          skills: ['listening', 'reading'],
          audioReconstructed: true,
          contextTitle: 'Jordi Labanda — reconstructed transcript (p. 74)',
          context: JORDI_RECONSTRUCTED,
          explanation: 'Check each of the 11 textbook statements against the details of Jordi’s daily routine.',
          answerKey: [
            '1. se levanta muy tarde: No', '2. va al gimnasio por la mañana: No', '3. se ducha por la mañana: Sí',
            '4. empieza a trabajar a las ocho: Sí', '5. trabaja en su casa: Sí', '6. come a las 14:30 h: Sí',
            '7. duerme la siesta: No', '8. por la tarde dibuja en su despacho: Sí',
            '9. escucha música y ve la televisión por la noche: Sí', '10. cena en casa de amigos: No',
            '11. se acuesta a las doce de la noche: Sí',
          ],
          items: [
            mc('3-2-1', 'reading', 'u7-jordi', '1. Jordi Labanda se levanta muy tarde.', ['Sí', 'No'], 'No', 'He wakes up early and does not get up very late.'),
            mc('3-2-2', 'reading', 'u7-jordi', '4. Empieza a trabajar a las ocho.', ['Sí', 'No'], 'Sí', 'He starts work at 8:00 (note e > ie: empieza).'),
            mc('3-2-3', 'reading', 'u7-jordi', '5. Trabaja en su casa.', ['Sí', 'No'], 'Sí', 'Jordi Labanda works from home and draws in his studio (despacho).'),
            mc('3-2-4', 'reading', 'u7-jordi', '6. Come a las 14:30 h.', ['Sí', 'No'], 'Sí', 'He eats lunch at 14:30 h (typical Spanish lunchtime).'),
            mc('3-2-5', 'reading', 'u7-jordi', '8. Por la tarde dibuja en su despacho.', ['Sí', 'No'], 'Sí', 'In the afternoon he draws in his home studio.'),
            mc('3-2-6', 'reading', 'u7-jordi', '9. Escucha música y ve la televisión por la noche.', ['Sí', 'No'], 'Sí', 'At night he listens to music and watches TV before going to bed at midnight.'),
          ],
        }),
        g({
          id: 'u7-g-freq',
          titleEs: 'Expresar la frecuencia con que se hace algo',
          titleEn: 'Frequency scale: siempre → nunca (p. 74)',
          explanation: [
            'Place frequency adverbs before the verb (e.g., «Normalmente me levanto a las ocho») or at the end of the sentence («Voy al gimnasio todos los días»).',
          ],
          table: {
            headers: ['Level', 'Spanish Expression', 'English'],
            rows: [
              ['100%', 'siempre / todos los días / las noches…', 'always / every day / night'],
              ['~80%', 'normalmente / a menudo / habitualmente', 'normally / often / usually'],
              ['~65%', 'muchas veces', 'many times / frequently'],
              ['~45%', 'algunas veces / a veces', 'sometimes'],
              ['~25%', 'pocas veces', 'rarely / a few times'],
              ['~10%', 'muy pocas veces / casi nunca', 'very rarely / almost never'],
              ['0%', 'nunca', 'never'],
            ],
          },
        }),
        ex({
          id: 'u7-s3-e2-1',
          number: '2.1',
          instructionEs: '¿Y tú? ¿Cómo es tu día normal? Utiliza estas expresiones de frecuencia.',
          instructionEn: 'Describe your normal day using frequency expressions and compare it to Jordi Labanda’s.',
          skills: ['speaking', 'writing'],
          explanation: 'Remember that reflexive pronouns stay right before the conjugated verb: «Normalmente ME levanto…».',
          modelAnswer: [
            { es: 'Normalmente me levanto a las ocho de la mañana para ir a la universidad.', en: 'Normally I get up at 8 in the morning to go to university.' },
            { es: 'A veces duermo la siesta y casi nunca ceno antes de las nueve.', en: 'Sometimes I take a nap and I almost never have dinner before nine.' },
          ],
          items: [
            mc('3-21-1', 'vocab', 'u7-freq-scale', 'Order from MOST frequent to LEAST frequent:', ['a veces → a menudo → nunca', 'siempre → a menudo → pocas veces → nunca', 'nunca → casi nunca → siempre', 'pocas veces → muchas veces → siempre'], 'siempre → a menudo → pocas veces → nunca', 'siempre (100%) > a menudo (~80%) > pocas veces (~25%) > nunca (0%).'),
            mc('3-21-2', 'vocab', 'u7-freq-scale', 'Which pair are synonyms meaning «almost never» and «very rarely»?', ['a menudo / habitualmente', 'algunas veces / a veces', 'muy pocas veces / casi nunca', 'siempre / todos los días'], 'muy pocas veces / casi nunca', 'Both sit just above «nunca» on the textbook scale.'),
          ],
        }),
        g({
          id: 'u7-g-present-u7',
          titleEs: 'El presente de indicativo: reflexivos, irregularidad vocálica y 1.ª persona',
          titleEn: 'Reflexive, stem-changing (boot/zapatilla) & irregular-yo verbs (pp. 74–75)',
          explanation: [
            '1) Reflexive verbs use a pronoun matching the subject (me, te, se, nos, os, se) BEFORE the conjugated verb: me ducho, te duchas, se ducha, nos duchamos, os ducháis, se duchan.',
            '2) Boot / zapatilla verbs change their stem vowel in yo, tú, él/ella/usted, and ellos/ellas/ustedes — NEVER in nosotros/as or vosotros/as!',
            '3) Some verbs are regular everywhere except the 1st person singular (yo): salir → salgo, tener → tengo, estar → estoy, hacer → hago.',
          ],
          table: {
            headers: ['Pronoun', 'ducharse (refl.)', 'empezar (e > ie)', 'dormir (o > ue)', 'Irregular yo'],
            rows: [
              ['yo', 'me ducho', 'empiezo', 'duermo', 'salgo · tengo · estoy · hago'],
              ['tú', 'te duchas', 'empiezas', 'duermes', 'sales · tienes · estás · haces'],
              ['él/ella/usted', 'se ducha', 'empieza', 'duerme', 'sale · tiene · está · hace'],
              ['nosotros/as', 'nos duchamos', 'empezamos (NO change)', 'dormimos (NO change)', 'salimos · tenemos · estamos · hacemos'],
              ['vosotros/as', 'os ducháis', 'empezáis (NO change)', 'dormís (NO change)', 'salís · tenéis · estáis · hacéis'],
              ['ellos/ellas/ustedes', 'se duchan', 'empiezan', 'duermen', 'salen · tienen · están · hacen'],
            ],
          },
          tips: [
            'Other e > ie verbs: despertarse, comenzar, preferir, querer.',
            'Other o > ue verbs: acostarse, poder, volver, encontrar.',
            'Some verbs are BOTH reflexive AND stem-changing: despertarse (me despierto) and acostarse (me acuesto)!',
          ],
        }),
        ex({
          id: 'u7-s3-e3',
          number: '3',
          instructionEs: 'Fijaos en las formas verbales de la actividad 2 y completad el cuadro [1]–[17].',
          instructionEn: 'Complete all 17 blanks in the present-tense grammar chart (pp. 74–75) and practice full conjugation grids.',
          skills: ['grammar', 'writing'],
          explanation: 'Fill the reflexive forms, e > ie / o > ue boot-verb forms, which two pronouns never change, and the four irregular yo forms.',
          answerKey: [
            '[1] se ducha', '[2] me levanto', '[3] se levanta', '[4] nos levantamos', '[5] os levantáis', '[6] se levantan',
            '[7] despertarse / acostarse', '[8] empieza', '[9] duerme', '[10] despertarse',
            '[11] acostarse', '[12] poder / volver', '[13] nosotros/as', '[14] vosotros/as',
            '[15] tengo', '[16] estoy', '[17] hago',
          ],
          items: [
            fill('3-3-1', 'grammar', 'u7-refl-blanks', '[1] Él/ella/usted (ducharse):', 'se ducha', '3rd-person singular reflexive pronoun is «se».', { acceptedAnswers: ['se ducha'] }),
            fill('3-3-8', 'grammar', 'u7-boot-blanks', '[8] Él/ella/usted (empezar, e > ie):', 'empieza', 'Stem changes e → ie inside the boot.', { acceptedAnswers: ['empieza'] }),
            fill('3-3-9', 'grammar', 'u7-boot-blanks', '[9] Él/ella/usted (dormir, o > ue):', 'duerme', 'Stem changes o → ue inside the boot.', { acceptedAnswers: ['duerme'] }),
            fill('3-3-13', 'grammar', 'u7-boot-outside', '[13–14] Which two subject pronouns do NOT change the stem vowel in boot verbs? (format: nosotros y vosotros)', 'nosotros y vosotros', 'Always regular stem outside the zapatilla!', { acceptedAnswers: ['nosotros y vosotros', 'nosotros/as y vosotros/as', 'vosotros y nosotros'] }),
            fill('3-3-15', 'grammar', 'u7-irreg-yo', '[15] yo (tener):', 'tengo', 'Irregular yo form: tengo.', { acceptedAnswers: ['tengo'] }),
            fill('3-3-16', 'grammar', 'u7-irreg-yo', '[16] yo (estar):', 'estoy', 'Irregular yo form: estoy.', { acceptedAnswers: ['estoy'] }),
            fill('3-3-17', 'grammar', 'u7-irreg-yo', '[17] yo (hacer):', 'hago', 'Irregular yo form: hago.', { acceptedAnswers: ['hago'] }),
            conj('3-3-c1', 'u7-conj-ducharse', 'ducharse', 'to shower', { yo: 'me ducho', tu: 'te duchas', el: 'se ducha', nosotros: 'nos duchamos', vosotros: 'os ducháis', ellos: 'se duchan' }, 'Regular -ar reflexive verb.', 'reflexive', true),
            conj('3-3-c2', 'u7-conj-levantarse', 'levantarse', 'to get up', { yo: 'me levanto', tu: 'te levantas', el: 'se levanta', nosotros: 'nos levantamos', vosotros: 'os levantáis', ellos: 'se levantan' }, 'Fills blanks [2]–[6] of the textbook table.', 'reflexive', true),
            conj('3-3-c3', 'u7-conj-empezar', 'empezar', 'to start (e > ie)', { yo: 'empiezo', tu: 'empiezas', el: 'empieza', nosotros: 'empezamos', vosotros: 'empezáis', ellos: 'empiezan' }, 'Boot verb e > ie; nosotros/vosotros keep e.', 'e>ie', false),
            conj('3-3-c4', 'u7-conj-dormir', 'dormir', 'to sleep (o > ue)', { yo: 'duermo', tu: 'duermes', el: 'duerme', nosotros: 'dormimos', vosotros: 'dormís', ellos: 'duermen' }, 'Boot verb o > ue; nosotros/vosotros keep o.', 'o>ue', false),
            conj('3-3-c5', 'u7-conj-despertarse', 'despertarse', 'to wake up (refl., e > ie)', { yo: 'me despierto', tu: 'te despiertas', el: 'se despierta', nosotros: 'nos despertamos', vosotros: 'os despertáis', ellos: 'se despiertan' }, 'Reflexive AND e > ie boot verb!', 'e>ie', true),
            conj('3-3-c6', 'u7-conj-acostarse', 'acostarse', 'to go to bed (refl., o > ue)', { yo: 'me acuesto', tu: 'te acuestas', el: 'se acuesta', nosotros: 'nos acostamos', vosotros: 'os acostáis', ellos: 'se acuestan' }, 'Reflexive AND o > ue boot verb!', 'o>ue', true),
          ],
        }),
        ex({
          id: 'u7-s3-e3-1',
          number: '3.1',
          instructionEs: 'Observa cómo se señalan las formas irregulares de empezar y dormir. ¿A cuál de estos dibujos se parece más?',
          instructionEn: 'Visual-memory strategy: spot the shape formed by the irregular forms in the conjugation table (p. 75).',
          skills: ['grammar', 'reading'],
          explanation: 'The 3 drawings are a camping tent (tienda de campaña), a sneaker/boot (zapatilla), and an eraser (goma de borrar). The highlighted irregular cells form an L-like sneaker shape — hence "boot / zapatilla verbs"!',
          items: [
            mc('3-31-1', 'grammar', 'u7-zapatilla', 'Which object matches the shape of the stem-changing cells (yo, tú, él, ellos)?', ['una tienda de campaña (tent)', 'una zapatilla (sneaker/boot)', 'una goma de borrar (eraser)', 'un reloj (clock)'], 'una zapatilla (sneaker/boot)', '«Una zapatilla» leaves nosotros & vosotros outside the boot!'),
          ],
        }),
        ex({
          id: 'u7-s3-e4',
          number: '4',
          instructionEs: 'Esta es la agenda de Rosa. Escribe en tu cuaderno lo que hace utilizando los verbos en presente.',
          instructionEn: 'Convert Rosa’s Tuesday planner (April 4, p. 75) from infinitives into 3rd-person singular present sentences.',
          skills: ['reading', 'writing', 'grammar'],
          contextTitle: 'La agenda de Rosa (p. 75)',
          context: ROSA_AGENDA,
          explanation: 'Change reflexive «-me» to «se + verb» (levantarme → Rosa se levanta), and conjugate every action in él/ella form (empieza, coge, trabaja, come, va, cena, ve, se acuesta).',
          modelAnswer: [
            { es: 'Rosa se levanta a las 7:30 h y se ducha en diez minutos. A las 7:40 desayuna con su mamá y a las 8:10 coge el metro.', en: 'Rosa gets up at 7:30 and showers in ten minutes. At 7:40 she has breakfast with her mom and at 8:10 takes the metro.' },
            { es: 'Trabaja de 8:30 a 14:00. A las 14:30 come en la cafetería de la universidad. Por la tarde tiene clase de Marketing y de Inglés II.', en: 'She works 8:30–14:00. At 14:30 she has lunch in the university cafeteria. In the afternoon she has Marketing and English II.' },
            { es: 'A las 20:00 tiene Aquagym (si está muy cansada, se va a casa). A las 21:30 cena tapas y cerveza con Jenny y Marta, a las 22:30 ve una serie y a las 24:00 se acuesta.', en: 'At 20:00 she has aquagym (if tired, she goes home). At 21:30 she eats tapas and beer with Jenny and Marta, at 22:30 watches a series, and at 24:00 goes to bed.' },
          ],
          items: [
            fill('3-4-1', 'grammar', 'u7-rosa', '7:30 Levantarme → Rosa _____ a las siete y media.', 'se levanta', 'Convert «-me» to «se» + 3rd person singular.', { acceptedAnswers: ['se levanta'] }),
            fill('3-4-2', 'grammar', 'u7-rosa', '7:30–7:40 Ducharme → Rosa _____ en diez minutos.', 'se ducha', 'ducharse → ella se ducha.', { acceptedAnswers: ['se ducha'] }),
            fill('3-4-3', 'grammar', 'u7-rosa', '8:10 Coger el metro → Rosa _____ el metro.', 'coge', 'Regular in 3rd singular: coge (only yo changes g→j: cojo).', { acceptedAnswers: ['coge'] }),
            fill('3-4-4', 'grammar', 'u7-rosa', '20:00 Si estoy muy cansada, me voy a casa → Si _____ muy cansada, _____ a casa.', 'está, se va', 'estoy → está; me voy → se va.', { acceptedAnswers: ['esta, se va', 'está y se va', 'esta y se va'] }),
            fill('3-4-5', 'grammar', 'u7-rosa', '24:00 Acostarme → Rosa _____ a medianoche.', 'se acuesta', 'acostarse is reflexive AND o > ue!', { acceptedAnswers: ['se acuesta'], isTrap: true }),
          ],
        }),
        ex({
          id: 'u7-s3-e4-1',
          number: '4.1 & 4.2',
          instructionEs: 'Escribe una lista de lo que haces en un día normal y a qué hora. Luego la clase adivina de quién es.',
          instructionEn: 'Write your own daily-routine list with times and practice presenting or guessing a classmate’s routine.',
          skills: ['writing', 'speaking'],
          explanation: 'Use «yo» forms with reflexive «me» (me despierto, me levanto, me ducho, me acuesto). Read aloud to guess classmates’ anonymous lists!',
          modelAnswer: [
            { es: '7:00 me despierto · 7:15 me ducho · 7:30 desayuno · 8:30 trabajo · 14:00 como · 18:00 voy al gimnasio · 21:30 ceno · 23:30 me acuesto.', en: 'Sample daily routine list with times.' },
          ],
          items: [
            mc('3-41-1', 'grammar', 'u7-rosa-self', 'Which sentence correctly starts YOUR own day?', ['Me despierto a las siete.', 'Se despierto a las siete.', 'Me desperto a las siete.', 'Despierto me a las siete.'], 'Me despierto a las siete.', 'Pronoun «me» goes before the e > ie verb «despierto».', { isTrap: true }),
          ],
        }),
      ],
    },

    /* =========================== SECTION 4 =========================== */
    {
      id: 'u7-s4',
      number: '4',
      titleEs: 'Hábitos y costumbres',
      titleEn: 'Habits and customs',
      pages: 'pp. 76–77',
      intro: 'Read a sociological survey on Spanish daily life, use approximate quantity expressions, unscramble 10 interview questions, and run a class-habits survey.',
      blocks: [
        g({
          id: 'u7-g-quant',
          titleEs: 'Estrategia de lectura y expresiones de cantidad',
          titleEn: 'Reading titles first & approximate quantity expressions (p. 76)',
          explanation: [
            'Reading strategy: Before reading every word, check the title and subtitle — «LOS ESPAÑOLES Y SU DÍA A DÍA» tells you the article is about daily habits in Spain.',
            'Use quantity expressions to summarize percentages without always repeating numbers.',
          ],
          table: {
            headers: ['Quantity', 'Typical %', 'Verb Agreement'],
            rows: [
              ['La mayoría (de los españoles)', '> 50% (most)', 'Singular! (La mayoría ve la tele.)'],
              ['Muchos / Muchas', 'large group (many)', 'Plural! (Muchos viajan.)'],
              ['Pocos / Pocas', 'small group (few)', 'Plural! (Pocos duermen la siesta.)'],
              ['Muy pocos / Muy pocas', 'tiny group (very few)', 'Plural! (Muy pocos van a los toros.)'],
              ['(Casi) nadie', '0% / almost 0% (nobody)', '3rd singular! (Nadie cena antes de las 8.)'],
            ],
          },
        }),
        ex({
          id: 'u7-s4-e1',
          number: '1 & 1.1',
          instructionEs: 'Lee el titular y luego los datos de la encuesta. Escribe los porcentajes y marca la expresión de cantidad apropiada.',
          instructionEn: 'Read «LOS ESPAÑOLES Y SU DÍA A DÍA» (p. 76) and extract all 9 survey percentages and quantity labels.',
          skills: ['reading', 'vocab'],
          contextTitle: 'Centro Superior de Sociología survey (p. 76)',
          context: SPANISH_HABITS_ARTICLE,
          explanation: 'Pay special attention to item 8 («un porcentaje similar» = same 58% as weekend travel!) and item 9 («nadie cena… nunca antes de las 8» = 0%).',
          answerKey: [
            '1. Se levanta temprano: 56% (La mayoría / Muchos)',
            '2. Sale de noche todos los días: 32% (Pocos)',
            '3. Va a los toros: 14% (Muy pocos)',
            '4. Ve la televisión por la noche: 62% (La mayoría)',
            '5. Va todas las semanas al cine: 34% (Pocos)',
            '6. Duerme todos los días la siesta: 22% (Pocos)',
            '7. Viaja todos los fines de semana: 58% (La mayoría / Muchos)',
            '8. Practica a menudo deporte: 58% (La mayoría / Muchos)',
            '9. Cena antes de las 8 de la tarde: 0% ((Casi) nadie)',
          ],
          items: [
            fill('4-1-1', 'reading', 'u7-css-survey', '1. Se levanta temprano → ¿qué porcentaje?', '56%', '«el 56% de los españoles se levanta pronto por la mañana.»', { acceptedAnswers: ['56', '56%'] }),
            fill('4-1-2', 'reading', 'u7-css-survey', '3. Va a los toros → ¿qué porcentaje?', '14%', '«Muy pocos españoles van a los toros, el 14%.»', { acceptedAnswers: ['14', '14%'] }),
            fill('4-1-3', 'reading', 'u7-css-survey', '4. Ve la televisión por la noche → ¿qué porcentaje?', '62%', '«El 62% ve la televisión por la noche.» (The highest percentage!)', { acceptedAnswers: ['62', '62%'] }),
            fill('4-1-4', 'reading', 'u7-css-survey', '6. Duerme todos los días la siesta → ¿qué porcentaje?', '22%', '«pocos españoles duermen todos los días la siesta, solo un 22%.»', { acceptedAnswers: ['22', '22%'] }),
            fill('4-1-5', 'reading', 'u7-css-survey', '8. Practica a menudo deporte → «un porcentaje similar» al de viajar = ¿qué porcentaje?', '58%', 'Travel is 58%, and «un porcentaje similar» means ~58% also play sports.', { acceptedAnswers: ['58', '58%'] }),
            mc('4-1-6', 'reading', 'u7-css-survey', '9. Cena antes de las 8 de la tarde → which percentage & label fit?', ['58% — La mayoría', '34% — Pocos', '14% — Muy pocos', '0% — (Casi) nadie'], '0% — (Casi) nadie', '«Nadie cena muy pronto, nunca antes de las 8 de la tarde.»'),
            mc('4-1-7', 'grammar', 'u7-quant-agree', 'Pick the grammatically CORRECT sentence:', ['La mayoría de los españoles ven la televisión.', 'La mayoría de los españoles ve la televisión.', 'Nadie cenan antes de las 8.', 'Pocos español duerme la siesta.'], 'La mayoría de los españoles ve la televisión.', '«La mayoría» and «nadie» take SINGULAR verbs; «pocos» takes plural.', { isTrap: true }),
          ],
        }),
        ex({
          id: 'u7-s4-e2',
          number: '2',
          instructionEs: 'Ordenad las palabras y, luego, contestad las preguntas.',
          instructionEn: 'Unscramble and conjugate all 10 daily-routine interview questions (pp. 76–77).',
          skills: ['grammar', 'writing', 'speaking'],
          explanation: 'Remember to conjugate every infinitive into the «tú» form (levantarse → te levantas, ducharse → te duchas, acostarse → te acuestas, hacer → haces, salir → sales, ser → es, ir → vas, practicar → practicas)!',
          answerKey: [
            '1. ¿A qué hora te levantas? (example)',
            '2. ¿A qué hora desayunas los domingos?',
            '3. ¿Te duchas por la mañana o por la tarde?',
            '4. ¿Qué haces en tu tiempo libre de lunes a viernes?',
            '5. ¿A qué hora sales de casa?',
            '6. ¿Cuál es tu horario de trabajo?',
            '7. ¿A qué hora te acuestas normalmente?',
            '8. ¿Qué haces los fines de semana?',
            '9. ¿Cuándo vas al cine?',
            '10. ¿Cuántas veces a la semana practicas deporte?',
          ],
          items: [
            tiles('4-2-1', 'grammar', 'u7-order-q', '2. Order: ¿los domingos / hora / desayunar (tú) / a qué?', '¿A qué hora desayunas los domingos?', 'Conjugate desayunar → desayunas.'),
            tiles('4-2-2', 'grammar', 'u7-order-q', '3. Order: ¿por la mañana / ducharse (tú) / por la tarde / o?', '¿Te duchas por la mañana o por la tarde?', 'Reflexive «te» goes right before «duchas».'),
            tiles('4-2-3', 'grammar', 'u7-order-q', '5. Order: ¿salir (tú) / a qué / de casa / hora?', '¿A qué hora sales de casa?', 'salir → tú sales.'),
            tiles('4-2-4', 'grammar', 'u7-order-q', '6. Order: ¿tu horario / ser / cuál / de trabajo?', '¿Cuál es tu horario de trabajo?', 'Use ¿Cuál es…? (NOT *¿Qué es…?) when asking for one schedule out of options.'),
            tiles('4-2-5', 'grammar', 'u7-order-q', '7. Order: ¿acostarse (tú) / a qué / normalmente / hora?', '¿A qué hora te acuestas normalmente?', 'acostarse is reflexive AND o > ue: te acuestas!'),
            tiles('4-2-6', 'grammar', 'u7-order-q', '8. Order: ¿hacer (tú) / los fines de semana / qué?', '¿Qué haces los fines de semana?', 'hacer → tú haces (only yo is hago).'),
            tiles('4-2-7', 'grammar', 'u7-order-q', '9. Order: ¿ir (tú) / al cine / cuándo?', '¿Cuándo vas al cine?', 'ir → tú vas.'),
            tiles('4-2-8', 'grammar', 'u7-order-q', '10. Order: ¿deporte / a la semana / cuántas veces / practicar (tú)?', '¿Cuántas veces a la semana practicas deporte?', '«¿Cuántas veces a la semana…?» = how many times a week.'),
          ],
        }),
        ex({
          id: 'u7-s4-e2-1',
          number: '2.1–2.3 & 3',
          instructionEs: 'Haz una encuesta a la clase, escribe un texto sobre sus hábitos y compáralos con España y tu país.',
          instructionEn: 'Class survey, short habits report modeled on the CSS article, and intercultural comparison (p. 77).',
          skills: ['speaking', 'writing'],
          explanation: 'Combine frequency adverbs (siempre, a menudo, nunca) with quantity expressions (la mayoría, muchos, pocos, casi nadie) to summarize your classmates’ answers.',
          modelAnswer: [
            { es: 'Según nuestra encuesta, la mayoría de la clase se ducha por la mañana y muchos practican deporte dos veces a la semana.', en: 'According to our survey, most of the class showers in the morning and many play sports twice a week.' },
            { es: 'Pocos van al cine entre semana y casi nadie se acuesta antes de las diez de la noche.', en: 'Few go to the cinema on weekdays and almost nobody goes to bed before ten at night.' },
          ],
          items: [],
        }),
      ],
    },

    /* =========================== SECTION 5 (REVIEW) =========================== */
    {
      id: 'u7-s5',
      number: '✓',
      titleEs: '¿Qué he aprendido?',
      titleEn: 'Self-assessment & unit review',
      pages: 'p. 77',
      intro: 'Test yourself on reflexive verbs, boot/irregular verbs, present-tense uses, Bogotá facts, and writing about your normal day.',
      blocks: [
        ex({
          id: 'u7-s5-e1-3',
          number: '1–3',
          instructionEs: 'Identifica los verbos reflexivos, clasifica los verbos irregulares y señala los usos del presente trabajados en esta unidad.',
          instructionEn: 'Check all 5 reflexive verbs, stem-change types, and Unit 7 uses of the present indicative.',
          skills: ['review', 'grammar'],
          explanation: 'From the 10 listed verbs (hablar, acostarse, dormir, lavarse, trabajar, estudiar, llamarse, ver, levantarse, despertarse), exactly 5 end in -se (reflexive).',
          answerKey: [
            'Ex 1 — Verbos reflexivos (5): acostarse, lavarse, llamarse, levantarse, despertarse',
            'Ex 2 — e > ie: empezar, comenzar, despertarse, preferir, querer | o > ue: dormir, acostarse, poder, volver, encontrar | yo irregular: salir (salgo), tener (tengo), estar (estoy), hacer (hago)',
            'Ex 3 — Usos del presente: Expresar acciones que hacemos habitualmente (y acciones programadas durante el día)',
          ],
          items: [
            mc('5-1-1', 'grammar', 'u7-review-refl', 'Which group contains ONLY reflexive verbs from Ex 1?', ['hablar, dormir, ver', 'acostarse, lavarse, llamarse, levantarse, despertarse', 'trabajar, estudiar, levantarse', 'dormir, acostarse, estudiar'], 'acostarse, lavarse, llamarse, levantarse, despertarse', 'All reflexive infinitives carry the pronoun «-se» attached to the end.'),
            mc('5-2-1', 'grammar', 'u7-review-irreg', 'Which verb is BOTH reflexive AND o > ue?', ['despertarse', 'levantarse', 'acostarse', 'empezar'], 'acostarse', 'acostarse → me acuesto (o > ue + reflexive).'),
            mc('5-3-1', 'grammar', 'u7-review-uses', 'Which main use of the present indicative did Unit 7 focus on?', ['Expressing habitual daily actions', 'Talking about past vacations', 'Making polite commands only', 'Describing future weather'], 'Expressing habitual daily actions', 'Unit 7 centers on habitual routines and daily schedules.'),
          ],
        }),
        ex({
          id: 'u7-s5-e5',
          number: '5',
          instructionEs: '¿Dónde está Bogotá? Cita tres lugares que conozcas allí para visitar.',
          instructionEn: 'Locate Bogotá and name three places to visit there.',
          skills: ['review', 'reading'],
          explanation: 'Bogotá is the capital of Colombia, located in the center of the country.',
          modelAnswer: [
            { es: 'Bogotá está en el centro de Colombia; es la capital. Tres lugares: el Museo Botero, la Plaza de Bolívar y la Zona Rosa (o el Planetario de Bogotá, el Museo Nacional, el Parque Metropolitano Simón Bolívar).', en: 'Bogotá is in central Colombia (the capital). Three places: Botero Museum, Bolívar Square, and Zona Rosa.' },
          ],
          items: [
            mc('5-5-1', 'reading', 'u7-review-bogota', 'Where is Bogotá located?', ['Capital of Ecuador', 'Capital of Colombia', 'Capital of Venezuela', 'Capital of Chile'], 'Capital of Colombia', 'Bogotá is the capital of Colombia.'),
          ],
        }),
        ex({
          id: 'u7-s5-e4-6-7',
          number: '4, 6 & 7',
          instructionEs: 'Responde según tu opinión, escribe un pequeño texto sobre un día normal y reflexiona sobre lo más fácil y difícil.',
          instructionEn: 'Self-evaluation statements (Ex 4), short writing task on a normal day (Ex 6), and learning reflection (Ex 7).',
          skills: ['writing', 'review'],
          explanation: 'Combine time expressions, reflexive verbs, at least one stem-changer (empezar/dormir/acostarse), and frequency adverbs in your paragraph.',
          modelAnswer: [
            { es: 'En un día normal me despierto a las siete y me levanto a las siete y cuarto. Me ducho, desayuno café y salgo de casa a las ocho menos diez. Empiezo a trabajar a las ocho y media. Por la tarde voy al gimnasio y ceno a las nueve. Normalmente veo una serie y me acuesto a medianoche.', en: 'Model paragraph combining reflexives, times, stem-changers, irregular yo (salgo), and frequency.' },
          ],
          items: [],
        }),
      ],
    },
  ],
};

/** All auto-graded items from the Unit 7 textbook walkthrough, flattened. */
export const unit7BookDrills: DrillItem[] = unit7Book.sections.flatMap((s) =>
  s.blocks.flatMap((b) => (b.kind === 'exercise' ? b.items : []))
);
