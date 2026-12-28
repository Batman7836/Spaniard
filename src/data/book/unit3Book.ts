import type {
  BookExerciseBlock,
  BookGrammarBlock,
  BookLesson,
  DrillItem,
  ExamCategory,
} from '../../types/curriculum';

/**
 * Unit 3 «El día a día» — textbook walkthrough (pages 28–37).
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
  return { id: `u3-b-${id}`, unit: 3, type: 'multiple-choice', category, ruleTag, prompt, options, answer, explanation, ...extra };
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
  return { id: `u3-b-${id}`, unit: 3, type: 'fill-blank', category, ruleTag, prompt, answer, explanation, ...extra };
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
    id: `u3-b-${id}`,
    unit: 3,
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
    id: `u3-b-${id}`,
    unit: 3,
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

function conj(
  id: string,
  ruleTag: string,
  infinitive: string,
  meaning: string,
  forms: { yo: string; tu: string; el: string; nosotros: string; vosotros: string; ellos: string },
  explanation: string,
  stemChange: 'regular' | 'reflexive' | 'irregular' = 'regular',
  reflexive = false
): DrillItem {
  return {
    id: `u3-b-${id}`,
    unit: 3,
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

const MARIO_TEXT =
  'Hola a todos.\n' +
  'Me llamo Mario González. Soy de Bilbao pero vivo en Madrid porque estudio Medicina en la Universidad Complutense. Vivo en un piso pequeño con dos compañeros de la universidad: Cristina y Hugo.\n' +
  'Normalmente, paso todo el día en clase. Entramos a las ocho de la mañana, por eso me levanto a las seis y media, me ducho, desayuno y tomo el autobús. Tenemos clase hasta las dos de la tarde. Mis compañeros y yo comemos en la cafetería y, por la tarde, hacemos prácticas en el hospital Clínico, que está cerca de la universidad.\n' +
  'Sobre las ocho llego a casa y estudio hasta las diez o las once. Ceno algo, me voy a la cama y leo una novela.\n' +
  'Los viernes y los sábados por la noche trabajo en un bar de camarero. El domingo por la tarde voy al cine, o bebo algo con mis amigos de aquí y, después, por la noche, escribo correos a mis amigos de Bilbao.';

const SPAIN_LANGUAGES_TEXT =
  'En España se hablan cuatro lenguas: español, catalán, gallego y vasco o euskera. El español es el idioma oficial de España pero hay varias regiones donde además de español se habla otra lengua oficial. En Cataluña se habla catalán, así como en las Islas Baleares y en la Comunidad Valenciana (en este caso, la lengua se llama mallorquín y valenciano, respectivamente), en Galicia, se habla gallego y en el País Vasco, vasco o euskera. El gallego, catalán y castellano proceden del latín, y tienen palabras en común. El vasco es una lengua anterior al latín y su origen es un enigma. Es una lengua muy diferente de las otras tres.';

/* ============================== THE LESSON ============================== */

export const unit3Book: BookLesson = {
  bookTitle: 'nuevo PRISMA A1 — Unidad 3: El día a día',
  pages: 'pp. 28–37',
  objectives: [
    {
      label: 'What you will be able to do (contenidos funcionales)',
      items: [
        'Talk about your daily routine',
        'Express possession and belonging (tener)',
        'Express physical sensations and feelings (tener calor, frío, hambre, sed, sueño, ilusión)',
      ],
    },
    {
      label: 'Grammar (contenidos gramaticales)',
      items: [
        'Regular present indicative (-ar, -er, -ir)',
        'Reflexive verbs (levantarse, ducharse, llamarse…)',
        'The irregular verb tener',
      ],
    },
    {
      label: 'Vocabulary & text types',
      items: [
        'Descriptive text about daily routine',
        'Numbers from 0 to 101',
        'Daily routine vocabulary',
        'Math operations vocabulary (+, −, ×, :, =)',
      ],
    },
    {
      label: 'Learning strategies',
      items: [
        'Acquire vocabulary through images and concept association',
        'Compare verb endings across conjugations to memorize them easily',
      ],
    },
    {
      label: 'Culture',
      items: ['The languages spoken in Spain (español, catalán, gallego, vasco/euskera)'],
    },
    {
      label: 'Spelling & phonetics',
      items: ['Main Spanish sound contrasts: /l/, /r/, /rr/; /g/, /x/, /k/; /s/, /θ/'],
    },
  ],
  sections: [
    /* ===================================================================== */
    /* 1. ¿QUÉ HACES NORMALMENTE?                                             */
    /* ===================================================================== */
    {
      id: 'u3-s1',
      number: '1',
      titleEs: '¿Qué haces normalmente?',
      titleEn: 'What do you normally do?',
      pages: 'pp. 28–31',
      intro:
        'Mario’s daily life as a medical student in Madrid, the three verb conjugations (-ar, -er, -ir), regular present tense endings, and reflexive vs. non-reflexive verbs.',
      blocks: [
        ex({
          id: 'u3-s1-e1',
          number: '1',
          instructionEs: 'Escribid estos infinitivos debajo de la imagen correspondiente.',
          instructionEn: 'Match the 6 infinitives (trabajar, comer, escribir, vivir, estudiar, leer) to pictures A–F.',
          skills: ['vocab'],
          explanation: 'Learn the 6 core action verbs of Unit 3 — two from each conjugation group (-ar, -er, -ir).',
          answerKey: ['A leer', 'B vivir', 'C escribir', 'D trabajar', 'E estudiar', 'F comer'],
          items: [
            mc('1-1-a', 'vocab', 'routine-infinitives', 'Picture A (a man reading a book on the sofa):', ['leer', 'escribir', 'estudiar', 'comer'], 'leer', 'leer = to read.'),
            mc('1-1-b', 'vocab', 'routine-infinitives', 'Picture B (a woman moving into an empty apartment):', ['vivir', 'trabajar', 'estudiar', 'leer'], 'vivir', 'vivir = to live.'),
            mc('1-1-c', 'vocab', 'routine-infinitives', 'Picture C (a man writing on paper):', ['escribir', 'leer', 'trabajar', 'comer'], 'escribir', 'escribir = to write.'),
            mc('1-1-d', 'vocab', 'routine-infinitives', 'Picture D (a mechanic cleaning a car brake disc):', ['trabajar', 'estudiar', 'vivir', 'escribir'], 'trabajar', 'trabajar = to work.'),
            mc('1-1-e', 'vocab', 'routine-infinitives', 'Picture E (a student studying late with textbooks and coffee):', ['estudiar', 'leer', 'trabajar', 'vivir'], 'estudiar', 'estudiar = to study.'),
            mc('1-1-f', 'vocab', 'routine-infinitives', 'Picture F (a woman eating a burger):', ['comer', 'vivir', 'leer', 'escribir'], 'comer', 'comer = to eat.'),
          ],
        }),
        ex({
          id: 'u3-s1-e1-1',
          number: '1.1',
          instructionEs: 'Clasifica los infinitivos anteriores según su terminación.',
          instructionEn: 'Classify the 6 infinitives according to their ending: -ar, -er, or -ir.',
          skills: ['grammar'],
          explanation: 'Every Spanish verb ends in -ar (1st conjugation), -er (2nd), or -ir (3rd).',
          answerKey: ['-ar: trabajar, estudiar', '-er: comer, leer', '-ir: escribir, vivir'],
          items: [
            mc('1-11-1', 'grammar', 'conjugation-groups', '«trabajar» and «estudiar» belong to:', ['-ar (1st conjugation)', '-er (2nd conjugation)', '-ir (3rd conjugation)'], '-ar (1st conjugation)', 'Both end in -ar.'),
            mc('1-11-2', 'grammar', 'conjugation-groups', '«comer» and «leer» belong to:', ['-ar (1st conjugation)', '-er (2nd conjugation)', '-ir (3rd conjugation)'], '-er (2nd conjugation)', 'Both end in -er.'),
            mc('1-11-3', 'grammar', 'conjugation-groups', '«escribir» and «vivir» belong to:', ['-ar (1st conjugation)', '-er (2nd conjugation)', '-ir (3rd conjugation)'], '-ir (3rd conjugation)', 'Both end in -ir.'),
          ],
        }),
        ex({
          id: 'u3-s1-e2',
          number: '2',
          instructionEs: 'Relaciona.',
          instructionEn: 'Match each verb (1–6) with the phrase that completes it logically (a–f).',
          skills: ['vocab'],
          explanation: 'These are natural Spanish collocations (words that often go together) — they appear right inside Mario’s text in 2.1.',
          answerKey: [
            '1 Trabajar → d en un bar de camarero',
            '2 Leer → f novelas',
            '3 Vivir → a en un piso pequeño',
            '4 Comer → c en la cafetería del hospital',
            '5 Escribir → e correos a los amigos',
            '6 Estudiar → b Medicina',
          ],
          items: [
            mc('1-2-1', 'vocab', 'routine-collocations', '1. Trabajar…', ['en un bar de camarero', 'novelas', 'Medicina', 'en un piso pequeño'], 'en un bar de camarero', 'trabajar en un bar de camarero = work in a bar as a waiter.'),
            mc('1-2-2', 'vocab', 'routine-collocations', '2. Leer…', ['novelas', 'en un piso pequeño', 'en la cafetería del hospital', 'Medicina'], 'novelas', 'leer novelas = read novels.'),
            mc('1-2-3', 'vocab', 'routine-collocations', '3. Vivir…', ['en un piso pequeño', 'correos a los amigos', 'novelas', 'Medicina'], 'en un piso pequeño', 'vivir en un piso pequeño = live in a small apartment.'),
            mc('1-2-4', 'vocab', 'routine-collocations', '4. Comer…', ['en la cafetería del hospital', 'en un bar de camarero', 'Medicina', 'novelas'], 'en la cafetería del hospital', 'comer en la cafetería del hospital = eat in the hospital cafeteria.'),
            mc('1-2-5', 'vocab', 'routine-collocations', '5. Escribir…', ['correos a los amigos', 'en un piso pequeño', 'novelas', 'Medicina'], 'correos a los amigos', 'escribir correos a los amigos = write emails to friends.'),
            mc('1-2-6', 'vocab', 'routine-collocations', '6. Estudiar…', ['Medicina', 'en un bar de camarero', 'correos a los amigos', 'novelas'], 'Medicina', 'estudiar Medicina = study Medicine.'),
          ],
        }),
        ex({
          id: 'u3-s1-e2-1',
          number: '2.1',
          instructionEs: 'Mario es un chico español que estudia y trabaja. Esta es su rutina. Lee y comprueba tus respuestas anteriores.',
          instructionEn: 'Mario is a Spanish guy who studies and works. Read his routine and check your answers to Exercise 2.',
          skills: ['reading'],
          context: MARIO_TEXT,
          contextTitle: 'La rutina de Mario González',
          explanation: 'Tap Listen to hear Mario’s routine read aloud, then answer the quick comprehension questions.',
          items: [
            mc('1-21-1', 'reading', 'mario-routine', 'Where is Mario originally from, and where does he live now?', ['De Bilbao; vive en Madrid.', 'De Madrid; vive en Bilbao.', 'De Valencia; vive en Madrid.', 'De Barcelona; vive en Bilbao.'], 'De Bilbao; vive en Madrid.', '«Soy de Bilbao pero vivo en Madrid porque estudio Medicina».'),
            mc('1-21-2', 'reading', 'mario-routine', 'What time does Mario get up?', ['A las seis y media.', 'A las ocho de la mañana.', 'A las dos de la tarde.', 'Sobre las diez.'], 'A las seis y media.', 'He starts class at 8:00, so he gets up at 6:30 («a las seis y media»).'),
            mc('1-21-3', 'reading', 'mario-routine', 'When does Mario work in a bar as a waiter?', ['Los viernes y los sábados por la noche.', 'Todos los días por la tarde.', 'Los lunes por la mañana.', 'El domingo por la tarde.'], 'Los viernes y los sábados por la noche.', '«Los viernes y los sábados por la noche trabajo en un bar de camarero.»'),
            mc('1-21-4', 'reading', 'mario-routine', 'What does Mario do on Sunday night?', ['Escribe correos a sus amigos de Bilbao.', 'Hace prácticas en el hospital.', 'Trabaja en un bar.', 'Toma el autobús.'], 'Escribe correos a sus amigos de Bilbao.', '«después, por la noche, escribo correos a mis amigos de Bilbao.»'),
          ],
        }),
        g({
          id: 'u3-s1-g1',
          titleEs: 'El verbo y las conjugaciones',
          titleEn: 'Spanish verbs and the three conjugations',
          explanation: [
            'Spanish verbs are divided into three groups by their infinitive ending: -ar (trabajar), -er (comer), and -ir (vivir).',
            'Each group has its own endings, and every tense has both regular and irregular verbs.',
            'Good news: in many irregular verbs, the nosotros and vosotros forms keep their regular stem! Example: tenemos, tenéis (tener), hacemos, hacéis (hacer).',
          ],
        }),
        ex({
          id: 'u3-s1-e2-2',
          number: '2.2',
          instructionEs: 'Lee la información y escribe el infinitivo correspondiente a cada forma.',
          instructionEn: 'Write the infinitive form for all 18 bolded verbs from Mario’s text.',
          skills: ['grammar', 'writing'],
          explanation: 'Remember reflexive verbs end in -se in the infinitive (me llamo → llamarse, me levanto → levantarse, me ducho → ducharse).',
          answerKey: [
            '1 llamarse · 2 vivir · 3 estudiar · 4 pasar · 5 entrar · 6 levantarse',
            '7 ducharse · 8 desayunar · 9 tomar · 10 tener · 11 comer · 12 hacer',
            '13 llegar · 14 cenar · 15 leer · 16 trabajar · 17 beber · 18 escribir',
          ],
          items: [
            ['1. me llamo', 'llamarse', ['llamar']],
            ['2. vivo', 'vivir', []],
            ['3. estudio', 'estudiar', []],
            ['4. paso', 'pasar', []],
            ['5. entramos', 'entrar', []],
            ['6. me levanto', 'levantarse', ['levantar']],
            ['7. me ducho', 'ducharse', ['duchar']],
            ['8. desayuno', 'desayunar', []],
            ['9. tomo', 'tomar', []],
            ['10. tenemos', 'tener', []],
            ['11. comemos', 'comer', []],
            ['12. hacemos', 'hacer', []],
            ['13. llego', 'llegar', []],
            ['14. ceno', 'cenar', []],
            ['15. leo', 'leer', []],
            ['16. trabajo', 'trabajar', []],
            ['17. bebo', 'beber', []],
            ['18. escribo', 'escribir', []],
          ].map(([form, inf, acc], i) =>
            fill(
              `1-22-${i + 1}`,
              'grammar',
              'verb-infinitives',
              `${form} → _____`,
              inf as string,
              `The infinitive of «${form}» is «${inf}».`,
              (acc as string[]).length ? { acceptedAnswers: acc as string[] } : {}
            )
          ),
        }),
        g({
          id: 'u3-s1-g2',
          titleEs: 'El presente de indicativo regular',
          titleEn: 'Regular present indicative tense',
          explanation: [
            'Drop -ar, -er, or -ir to get the stem, then add the ending for each person.',
            'Notice how easy it is to compare all three: yo ALWAYS ends in -o; nosotros/vosotros are distinct in all three; -er and -ir are identical except for nosotros (-emos vs. -imos) and vosotros (-éis vs. -ís).',
            'Use the present indicative to express habitual actions in daily life.',
          ],
          table: {
            headers: ['Pronoun', '-AR (trabajar)', '-ER (comer)', '-IR (vivir)'],
            rows: [
              ['yo', 'trabajo', 'como', 'vivo'],
              ['tú', 'trabajas', 'comes', 'vives'],
              ['él / ella / usted', 'trabaja', 'come', 'vive'],
              ['nosotros / nosotras', 'trabajamos', 'comemos', 'vivimos'],
              ['vosotros / vosotras', 'trabajáis', 'coméis', 'vivís'],
              ['ellos / ellas / ustedes', 'trabajan', 'comen', 'viven'],
            ],
          },
          tips: ['Every regular vosotros form carries a written accent: -áis, -éis, -ís.'],
        }),
        ex({
          id: 'u3-s1-e3',
          number: '3 & 3.1',
          instructionEs: 'Leed la información y completad. / Después de comparar las formas, ¿es más fácil memorizar las terminaciones?',
          instructionEn: 'Read the regular present-tense table and complete the 5 blanks [1]–[5].',
          skills: ['grammar'],
          explanation: 'Comparing endings across all three groups cuts memorization time in half!',
          answerKey: [
            '[1] -o',
            '[2] nosotros/as',
            '[3] vosotros/as',
            '[4] segunda (-er)',
            '[5] tercera (-ir)',
          ],
          items: [
            fill('1-3-1', 'grammar', 'present-regular-rules', '[1] The yo form of all three conjugations ends in _____.', '-o', 'trabajo, como, vivo — all end in -o!', { acceptedAnswers: ['o'] }),
            mc('1-3-2', 'grammar', 'present-regular-rules', '[2] & [3] Which two persons are completely different in all three conjugations?', ['nosotros/as y vosotros/as', 'yo y tú', 'tú y ellos', 'yo y él'], 'nosotros/as y vosotros/as', 'trabajamos/comemos/vivimos and trabajáis/coméis/vivís.'),
            mc('1-3-3', 'grammar', 'present-regular-rules', '[4] & [5] Which two conjugations have identical endings EXCEPT in nosotros and vosotros?', ['la segunda (-er) y la tercera (-ir)', 'la primera (-ar) y la segunda (-er)', 'la primera (-ar) y la tercera (-ir)'], 'la segunda (-er) y la tercera (-ir)', '-er and -ir share -o, -es, -e, -en!'),
          ],
        }),
        ex({
          id: 'u3-s1-e3-2',
          number: '3.2',
          instructionEs: 'Completa la conjugación de los siguientes verbos regulares. Puedes consultar el cuadro anterior.',
          instructionEn: 'Complete the full present-tense conjugation of all 6 model verbs: tomar, leer, escribir, levantarse, beber, abrir.',
          skills: ['grammar', 'writing'],
          explanation: 'Type each form carefully — remember the accents on vosotros (-áis, -éis, -ís) and the reflexive pronouns for levantarse.',
          items: [
            conj('1-32-1', 'present-ar-regular', 'tomar', 'to take / have', { yo: 'tomo', tu: 'tomas', el: 'toma', nosotros: 'tomamos', vosotros: 'tomáis', ellos: 'toman' }, 'Regular -ar endings: -o, -as, -a, -amos, -áis, -an.'),
            conj('1-32-2', 'present-er-regular', 'leer', 'to read', { yo: 'leo', tu: 'lees', el: 'lee', nosotros: 'leemos', vosotros: 'leéis', ellos: 'leen' }, 'Regular -er endings: -o, -es, -e, -emos, -éis, -en (watch double e!).'),
            conj('1-32-3', 'present-ir-regular', 'escribir', 'to write', { yo: 'escribo', tu: 'escribes', el: 'escribe', nosotros: 'escribimos', vosotros: 'escribís', ellos: 'escriben' }, 'Regular -ir endings: -o, -es, -e, -imos, -ís, -en.'),
            conj('1-32-4', 'reflexive-levantarse', 'levantarse', 'to get up', { yo: 'me levanto', tu: 'te levantas', el: 'se levanta', nosotros: 'nos levantamos', vosotros: 'os levantáis', ellos: 'se levantan' }, 'Reflexive pronoun before the verb + regular -ar endings.', 'reflexive', true),
            conj('1-32-5', 'present-er-regular', 'beber', 'to drink', { yo: 'bebo', tu: 'bebes', el: 'bebe', nosotros: 'bebemos', vosotros: 'bebéis', ellos: 'beben' }, 'Regular -er endings: -o, -es, -e, -emos, -éis, -en.'),
            conj('1-32-6', 'present-ir-regular', 'abrir', 'to open', { yo: 'abro', tu: 'abres', el: 'abre', nosotros: 'abrimos', vosotros: 'abrís', ellos: 'abren' }, 'Regular -ir endings: -o, -es, -e, -imos, -ís, -en.'),
          ],
        }),
        g({
          id: 'u3-s1-g3',
          titleEs: 'Fíjate: verbos reflexivos vs. no reflexivos',
          titleEn: 'Watch out: verbs with vs. without a reflexive pronoun',
          explanation: [
            'Some verbs are used with a pronoun (me, te, se, nos, os, se): llamarse, levantarse, acostarse…',
            'Sometimes dropping the pronoun changes the meaning completely: «Me llamo Marta» (my name is Marta) vs. «Llamo a mis amigos por teléfono» (I call my friends on the phone).',
            'Other times it shows whether the action affects yourself (reflexive) or someone else: «Me levanto a las ocho» (I get myself up) vs. «Levanto a los niños a las ocho» (I get the kids up).',
          ],
          examples: [
            { es: 'Me llamo Marta. / Llamo a mis amigos por teléfono.', en: 'My name is Marta. / I call my friends on the phone.' },
            { es: 'Me levanto a las ocho. / Levanto a los niños a las ocho.', en: 'I get up at eight. / I wake the kids up at eight.' },
          ],
        }),
        ex({
          id: 'u3-s1-e3-3',
          number: '3.3',
          instructionEs: 'Observa las imágenes y completa las frases.',
          instructionEn: 'Look at the 7 pictures (A–G) and complete each sentence with the right present-tense verb form.',
          skills: ['grammar', 'writing'],
          explanation: 'Match the verb to the subject pronoun! A is the printed example (se levanta).',
          answerKey: [
            'A Juan se levanta temprano.',
            'B Hugo y Marta leen novelas después de comer.',
            'C Yo escribo correos a mi familia.',
            'D Nosotros estudiamos (or trabajamos) en grupo.',
            'E Tú cenas (or comes) muy tarde.',
            'F Vosotros nadáis en la piscina los lunes.',
            'G Malena trabaja de 9 a 15h.',
          ],
          items: [
            fill('1-33-b', 'grammar', 'present-regular', 'B. Hugo y Marta _____ novelas después de comer. (leer)', 'leen', 'ellos → leen (regular -er).'),
            fill('1-33-c', 'grammar', 'present-regular', 'C. Yo _____ correos a mi familia. (escribir)', 'escribo', 'yo → escribo (regular -ir).'),
            fill('1-33-d', 'grammar', 'present-regular', 'D. Nosotros _____ en grupo. (estudiar / trabajar)', 'estudiamos', 'nosotros → estudiamos (or trabajamos).', { acceptedAnswers: ['trabajamos'] }),
            fill('1-33-e', 'grammar', 'present-regular', 'E. Tú _____ muy tarde. (cenar / comer)', 'cenas', 'tú → cenas (or comes).', { acceptedAnswers: ['comes'] }),
            fill('1-33-f', 'grammar', 'present-regular', 'F. Vosotros _____ en la piscina los lunes. (nadar)', 'nadáis', 'vosotros → nadáis (mandatory accent on á!).', { isTrap: true }),
            fill('1-33-g', 'grammar', 'present-regular', 'G. Malena _____ de 9 a 15h. (trabajar)', 'trabaja', 'ella → trabaja (regular -ar).'),
          ],
        }),
        ex({
          id: 'u3-s1-e3-4',
          number: '3.4',
          instructionEs: 'Cada alumno dice, por turnos, una forma en presente de indicativo. El primero que dice el infinitivo, gana un punto.',
          instructionEn: 'Speed game: given a conjugated verb form, name its infinitive as fast as possible!',
          skills: ['speaking', 'grammar'],
          explanation: 'Model: — ¡Trabajamos! — Trabajar. — ¡Bien!, un punto para mí.',
          items: [
            mc('1-34-1', 'grammar', 'verb-infinitives', '¡Trabajamos!', ['trabajar', 'comer', 'vivir', 'tomar'], 'trabajar', 'trabajamos → trabajar.'),
            mc('1-34-2', 'grammar', 'verb-infinitives', '¡Coméis!', ['comer', 'abrir', 'beber', 'vivir'], 'comer', 'coméis → comer.'),
            mc('1-34-3', 'grammar', 'verb-infinitives', '¡Vivís!', ['vivir', 'escribir', 'leer', 'abrir'], 'vivir', 'vivís → vivir.'),
            mc('1-34-4', 'grammar', 'verb-infinitives', '¡Os levantáis!', ['levantarse', 'levantar', 'ducharse', 'llamarse'], 'levantarse', '«os» marks the reflexive infinitive: levantarse.'),
            mc('1-34-5', 'grammar', 'verb-infinitives', '¡Abren!', ['abrir', 'beber', 'escribir', 'vivir'], 'abrir', 'abren → abrir.'),
          ],
        }),
        ex({
          id: 'u3-s1-e4-5',
          number: '4 & 5',
          instructionEs: '¿Qué rutina tiene un universitario en vuestros países? / Escribe un texto de cinco líneas sobre tu rutina diaria. Sigue el modelo del texto de la actividad 2.1.',
          instructionEn: 'Discuss a typical university student’s routine in your country, then write a 5-line paragraph about your own daily routine following Mario’s text.',
          skills: ['speaking', 'writing'],
          explanation: 'Use connectors from Mario’s text: «normalmente», «por eso», «por la mañana / tarde / noche», «sobre las…», «después».',
          modelAnswer: [
            { es: 'Me llamo Ali y soy estudiante. Normalmente me levanto a las siete, me ducho y desayuno.', en: 'My name is Ali and I am a student. Normally I get up at seven, shower, and have breakfast.' },
            { es: 'Tomo el autobús y tengo clase hasta las dos. Como con mis compañeros y por la tarde estudio español.', en: 'I take the bus and have class until two. I eat with my classmates and in the afternoon I study Spanish.' },
            { es: 'Ceno algo sobre las nueve, leo un libro y me voy a la cama a las once.', en: 'I have something for dinner around nine, read a book, and go to bed at eleven.' },
          ],
          items: [
            tiles('1-5-1', 'functional', 'mario-routine', 'Build: “I get up at six thirty and take the bus.”', 'Me levanto a las seis y media y tomo el autobús.', 'Reflexive «me levanto» + time + «tomo el autobús».'),
            tiles('1-5-2', 'functional', 'mario-routine', 'Build: “I have dinner around nine and read a novel.”', 'Ceno sobre las nueve y leo una novela.', '«sobre las…» = around (time).'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 2. LOS NÚMEROS                                                         */
    /* ===================================================================== */
    {
      id: 'u3-s2',
      number: '2',
      titleEs: 'Los números',
      titleEn: 'Numbers (0–101) & math',
      pages: 'pp. 32–34',
      intro: 'Counting from 0 to 101, exchanging mobile numbers, the 4 accented numbers, math signs, crossword puzzle, and number Bingo.',
      blocks: [
        g({
          id: 'u3-s2-g1',
          titleEs: 'Los números del 0 al 101',
          titleEn: 'Numbers from 0 to 101 — key spelling rules',
          explanation: [
            '16–19: one word starting with dieci- (dieciséis, diecisiete, dieciocho, diecinueve).',
            '21–29: ALWAYS one word starting with veinti- (veintiuno, veintidós, veintitrés… veintinueve).',
            '31–99: ALWAYS three words joined by «y» (treinta y uno, cincuenta y tres, ochenta y siete…).',
            '100 = cien (exact). 101 = ciento uno (NO «y» between ciento and uno!).',
          ],
          table: {
            headers: ['Range', 'Examples', 'Watch out'],
            rows: [
              ['0–10', 'cero, uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez', 'uno → un before masc. noun'],
              ['11–15', 'once, doce, trece, catorce, quince', 'No accents'],
              ['16–19', 'dieciséis, diecisiete, dieciocho, diecinueve', 'Accent on dieciséis!'],
              ['20–29', 'veinte, veintiuno, veintidós, veintitrés… veintinueve', 'One word; accents on 22, 23, 26!'],
              ['30–99', 'treinta, cuarenta, cincuenta, sesenta, setenta, ochenta, noventa', '3 words with «y» (31 = treinta y uno)'],
              ['100–101', 'cien, ciento uno', 'Never «cien y uno»!'],
            ],
          },
          tips: ['Only FOUR numbers from 0 to 101 have a written accent: dieciséis (16), veintidós (22), veintitrés (23), veintiséis (26).'],
        }),
        ex({
          id: 'u3-s2-e1',
          number: '1, 1.1 & 1.2',
          instructionEs: 'Escucha y repite. / Señala los números que se dicen. / Escribe los números en letra y ordénalos de menor a mayor.',
          instructionEn: 'Listen to the numbers, identify them, and order them from smallest to largest (starting with «cuatro»).',
          skills: ['listening', 'writing'],
          explanation: 'Practice catching tricky pairs like sesenta (60) vs. setenta (70), and trece (13) vs. treinta (30).',
          audioReconstructed: true,
          answerKey: ['Example order: cuatro (4), doce (12), dieciséis (16), veintitrés (23), cuarenta y dos (42), sesenta y seis (66), setenta y cinco (75), noventa y siete (97)'],
          items: [
            listen('2-1-1', 'numbers-listening', 'Listen and pick the number you hear.', 'dieciséis', ['16', '17', '60', '26'], '16', 'dieciséis = 16.'),
            listen('2-1-2', 'numbers-listening', 'Listen and pick the number you hear.', 'setenta y cinco', ['75', '65', '57', '76'], '75', 'seTenta (70) + y cinco = 75 (not sesenta = 60!).'),
            listen('2-1-3', 'numbers-listening', 'Listen and pick the number you hear.', 'cuarenta y dos', ['42', '24', '52', '43'], '42', 'cuarenta (40) + y dos = 42.'),
            listen('2-1-4', 'numbers-listening', 'Listen and pick the number you hear.', 'veintitrés', ['23', '32', '13', '33'], '23', 'veintitrés = 23.'),
            listen('2-1-5', 'numbers-listening', 'Listen and pick the number you hear.', 'noventa y siete', ['97', '87', '79', '96'], '97', 'noventa (90) + y siete = 97.'),
          ],
        }),
        ex({
          id: 'u3-s2-e1-3',
          number: '1.3',
          instructionEs: 'Completa las siguientes cifras en letra.',
          instructionEn: 'Write all 10 numbers out in Spanish words.',
          skills: ['writing', 'vocab'],
          explanation: 'Check spacing (veintinueve = 1 word; cincuenta y uno = 3 words; ciento uno = no «y») and accents (veintidós)!',
          answerKey: [
            '51 cincuenta y uno · 101 ciento uno · 87 ochenta y siete · 29 veintinueve · 15 quince',
            '18 dieciocho · 13 trece · 22 veintidós · 77 setenta y siete · 63 sesenta y tres',
          ],
          items: [
            fill('2-13-1', 'orthography', 'numbers-spelling', '51 → _____', 'cincuenta y uno', '3 words joined by «y».'),
            fill('2-13-2', 'orthography', 'numbers-spelling', '101 → _____', 'ciento uno', 'TRAP: ciento uno (never «cien y uno»).', { isTrap: true }),
            fill('2-13-3', 'orthography', 'numbers-spelling', '87 → _____', 'ochenta y siete', '3 words joined by «y».'),
            fill('2-13-4', 'orthography', 'numbers-spelling', '29 → _____', 'veintinueve', 'One word, no accent.'),
            fill('2-13-5', 'orthography', 'numbers-spelling', '15 → _____', 'quince', 'Single word.'),
            fill('2-13-6', 'orthography', 'numbers-spelling', '18 → _____', 'dieciocho', 'One word, no accent.'),
            fill('2-13-7', 'orthography', 'numbers-spelling', '13 → _____', 'trece', 'Single word.'),
            fill('2-13-8', 'orthography', 'numbers-spelling', '22 → _____', 'veintidós', 'TRAP: mandatory accent on ó!', { isTrap: true }),
            fill('2-13-9', 'orthography', 'numbers-spelling', '77 → _____', 'setenta y siete', 'Watch: seTenta (70), not sesenta (60).'),
            fill('2-13-10', 'orthography', 'numbers-spelling', '63 → _____', 'sesenta y tres', 'seSenta (60) + y tres.'),
          ],
        }),
        ex({
          id: 'u3-s2-e1-4',
          number: '1.4',
          instructionEs: 'Intercambia tu número de móvil con tu compañero. Gana la pareja más rápida con los dos números escritos correctamente.',
          instructionEn: 'Exchange mobile phone numbers with a partner following the example dialogue.',
          skills: ['speaking', 'listening'],
          explanation: 'Model: «¿Cuál es tu número de móvil? — Mi número de móvil es seis, tres, dos, uno, cinco, dos, cero, seis, ocho.» (Spanish mobile numbers have 9 digits.)',
          items: [
            listen('2-14-1', 'numbers-listening', 'Listen and pick the phone number spoken:', 'seis, tres, dos, uno, cinco, dos, cero, seis, ocho', ['632 152 068', '623 152 068', '632 125 068', '632 152 086'], '632 152 068', '6-3-2-1-5-2-0-6-8 (the exact example from p. 33!).'),
            tiles('2-14-2', 'functional', 'phone-number', 'Build the question: “What is your mobile number?”', '¿Cuál es tu número de móvil?', 'Use ¿Cuál? before the verb «es».'),
          ],
        }),
        ex({
          id: 'u3-s2-e2',
          number: '2',
          instructionEs: 'Relaciona cada signo matemático con su nombre.',
          instructionEn: 'Match each math sign (+, =, −, :, ×) with its Spanish name.',
          skills: ['vocab'],
          explanation: 'Notice «más» always carries a written accent on the a.',
          answerKey: ['1 + → a más', '2 = → e igual', '3 − → b menos', '4 :, / → d entre', '5 × → c por'],
          items: [
            mc('2-2-1', 'vocab', 'math-signs', '+ (addition)', ['más', 'menos', 'por', 'entre'], 'más', '+ = más (with accent!).'),
            mc('2-2-2', 'vocab', 'math-signs', '= (equals)', ['igual', 'más', 'menos', 'entre'], 'igual', '= = igual (es igual a…).'),
            mc('2-2-3', 'vocab', 'math-signs', '− (subtraction)', ['menos', 'más', 'por', 'igual'], 'menos', '− = menos.'),
            mc('2-2-4', 'vocab', 'math-signs', ':, / (division)', ['entre', 'por', 'menos', 'más'], 'entre', ':, / = entre.'),
            mc('2-2-5', 'vocab', 'math-signs', '× (multiplication)', ['por', 'entre', 'más', 'igual'], 'por', '× = por.'),
          ],
        }),
        ex({
          id: 'u3-s2-e2-1',
          number: '2.1',
          instructionEs: 'Realiza las operaciones y resuelve el crucigrama. ¿Cuál es el número secreto?',
          instructionEn: 'Solve all 9 math clues in words to complete the crossword and discover the secret vertical number!',
          skills: ['vocab', 'writing'],
          explanation: 'Read the highlighted vertical column of the 9 answers from top to bottom: D-I-E-C-I-O-C-H-O → dieciocho (18)!',
          answerKey: [
            '1 diez · 2 siete · 3 quince · 4 cuatro · 5 veinte · 6 cinco · 7 catorce · 8 ocho · 9 once',
            'Secret vertical number: DIECIOCHO (18)',
          ],
          items: [
            fill('2-21-1', 'vocab', 'math-operations', '1. Cinco más cinco = _____ (in words)', 'diez', '5 + 5 = 10 (diez).'),
            fill('2-21-2', 'vocab', 'math-operations', '2. Veintiuno entre tres = _____ (in words)', 'siete', '21 ÷ 3 = 7 (siete).'),
            fill('2-21-3', 'vocab', 'math-operations', '3. Tres por cinco = _____ (in words)', 'quince', '3 × 5 = 15 (quince).'),
            fill('2-21-4', 'vocab', 'math-operations', '4. Dos más dos = _____ (in words)', 'cuatro', '2 + 2 = 4 (cuatro).'),
            fill('2-21-5', 'vocab', 'math-operations', '5. Cuarenta menos veinte = _____ (in words)', 'veinte', '40 − 20 = 20 (veinte).'),
            fill('2-21-6', 'vocab', 'math-operations', '6. Quince entre tres = _____ (in words)', 'cinco', '15 ÷ 3 = 5 (cinco).'),
            fill('2-21-7', 'vocab', 'math-operations', '7. Siete por dos = _____ (in words)', 'catorce', '7 × 2 = 14 (catorce).'),
            fill('2-21-8', 'vocab', 'math-operations', '8. Doce menos cuatro = _____ (in words)', 'ocho', '12 − 4 = 8 (ocho).'),
            fill('2-21-9', 'vocab', 'math-operations', '9. Diez más uno = _____ (in words)', 'once', '10 + 1 = 11 (once).'),
            fill('2-21-10', 'vocab', 'math-operations', 'What is the SECRET vertical number hidden in the crossword? (in words)', 'dieciocho', 'Reading down the shaded column spells D-I-E-C-I-O-C-H-O = dieciocho (18)!', { acceptedAnswers: ['18'] }),
          ],
        }),
        ex({
          id: 'u3-s2-e2-2',
          number: '2.2',
          instructionEs: 'Completa según el modelo (1. 3x5 → Tres por cinco: quince).',
          instructionEn: 'Write the result of all 10 math operations in Spanish words.',
          skills: ['writing', 'vocab'],
          explanation: 'Model: 3 × 5 → «Tres por cinco: quince». Focus on writing each result accurately (watch accents on veintidós!).',
          answerKey: [
            '1 Tres por cinco: quince · 2 Ocho menos cuatro: cuatro · 3 Treinta entre diez: tres · 4 Cuarenta y seis más cincuenta y cuatro: cien · 5 Quince por seis: noventa',
            '6 Cuarenta y ocho entre veinticuatro: dos · 7 Treinta y tres menos doce: veintiuno · 8 Cinco más diez: quince · 9 Once por dos: veintidós · 10 Treinta y seis entre dos: dieciocho',
          ],
          items: [
            fill('2-22-1', 'vocab', 'math-operations', '1. 3 × 5 (Tres por cinco): _____', 'quince', '3 × 5 = 15 (quince).'),
            fill('2-22-2', 'vocab', 'math-operations', '2. 8 − 4 (Ocho menos cuatro): _____', 'cuatro', '8 − 4 = 4 (cuatro).'),
            fill('2-22-3', 'vocab', 'math-operations', '3. 30 : 10 (Treinta entre diez): _____', 'tres', '30 ÷ 10 = 3 (tres).'),
            fill('2-22-4', 'vocab', 'math-operations', '4. 46 + 54 (Cuarenta y seis más cincuenta y cuatro): _____', 'cien', '46 + 54 = 100 (cien).'),
            fill('2-22-5', 'vocab', 'math-operations', '5. 15 × 6 (Quince por seis): _____', 'noventa', '15 × 6 = 90 (noventa).'),
            fill('2-22-6', 'vocab', 'math-operations', '6. 48 : 24 (Cuarenta y ocho entre veinticuatro): _____', 'dos', '48 ÷ 24 = 2 (dos).'),
            fill('2-22-7', 'vocab', 'math-operations', '7. 33 − 12 (Treinta y tres menos doce): _____', 'veintiuno', '33 − 12 = 21 (veintiuno, one word).'),
            fill('2-22-8', 'vocab', 'math-operations', '8. 5 + 10 (Cinco más diez): _____', 'quince', '5 + 10 = 15 (quince).'),
            fill('2-22-9', 'vocab', 'math-operations', '9. 11 × 2 (Once por dos): _____', 'veintidós', '11 × 2 = 22 (veintidós — mandatory accent!).', { isTrap: true }),
            fill('2-22-10', 'vocab', 'math-operations', '10. 36 : 2 (Treinta y seis entre dos): _____', 'dieciocho', '36 ÷ 2 = 18 (dieciocho).'),
          ],
        }),
        ex({
          id: 'u3-s2-e3',
          number: '3',
          instructionEs: 'Completad estas plantillas con números del 1 al 101. Luego, escuchad al profesor y marcad los números que tenéis, si se dicen. El que completa el primero, gana.',
          instructionEn: 'Number Bingo (1–101)! Practice catching spoken numbers quickly.',
          skills: ['listening'],
          explanation: 'Focus on the sound difference between -ce/-nta (catorce vs. cuarenta) and sesenta (60) vs. setenta (70).',
          audioReconstructed: true,
          items: [
            listen('2-3-1', 'numbers-listening', 'Bingo call #1:', 'ciento uno', ['101', '100', '91', '11'], '101', 'ciento uno = 101.'),
            listen('2-3-2', 'numbers-listening', 'Bingo call #2:', 'ochenta y ocho', ['88', '78', '68', '98'], '88', 'ochenta y ocho = 88.'),
            listen('2-3-3', 'numbers-listening', 'Bingo call #3:', 'sesenta y seis', ['66', '76', '67', '56'], '66', 'sesenta y seis = 66.'),
            listen('2-3-4', 'numbers-listening', 'Bingo call #4:', 'catorce', ['14', '40', '44', '24'], '14', 'catorce = 14 (cuarenta = 40).'),
            listen('2-3-5', 'numbers-listening', 'Bingo call #5:', 'veintidós', ['22', '32', '12', '23'], '22', 'veintidós = 22.'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 3. ¿QUÉ TIENES?                                                        */
    /* ===================================================================== */
    {
      id: 'u3-s3',
      number: '3',
      titleEs: '¿Qué tienes?',
      titleEn: 'What do you have?',
      pages: 'pp. 34–35',
      intro: 'The irregular verb tener, its three main uses (possession, sensations/feelings, age), and everyday physical sensation associations.',
      blocks: [
        g({
          id: 'u3-s3-g1',
          titleEs: 'Presente de indicativo del verbo tener',
          titleEn: 'Present tense of tener (to have)',
          explanation: [
            'Tener is an irregular verb: yo adds a -g- (tengo), and tú, él/ella/usted, ellos/ellas/ustedes change the stem e → ie (tienes, tiene, tienen).',
            'Nosotros (tenemos) and vosotros (tenéis) do NOT change the stem! Remember the accent on tenéis.',
          ],
          table: {
            headers: ['Pronoun', 'tener', 'Change?'],
            rows: [
              ['yo', 'tengo', 'Irregular -go'],
              ['tú', 'tienes', 'Stem e → ie'],
              ['él / ella / usted', 'tiene', 'Stem e → ie'],
              ['nosotros / nosotras', 'tenemos', 'Regular stem'],
              ['vosotros / vosotras', 'tenéis', 'Regular stem (+ accent)'],
              ['ellos / ellas / ustedes', 'tienen', 'Stem e → ie'],
            ],
          },
          tips: ['Fíjate strategy (p. 34): Finding similarities between verb forms helps you remember them (e.g., tienes/tiene/tienen all share «tien-»; tenemos/tenéis share «ten-»).'],
        }),
        ex({
          id: 'u3-s3-e1',
          number: '1 & 1.1',
          instructionEs: 'Observa la conjugación del verbo tener y completa.',
          instructionEn: 'Identify whether tener is regular or irregular, which persons change, and fill in the conjugation grid.',
          skills: ['grammar'],
          explanation: 'Tener is irregular in 1st, 2nd, 3rd singular and 3rd plural (yo, tú, él/ella/ud., ellos/ellas/uds.).',
          answerKey: ['irregular · changes: 1st sg, 2nd sg, 3rd sg, 3rd pl (nosotros/vosotros stay regular)'],
          items: [
            mc('3-1-1', 'grammar', 'tener-conjugation', 'The verb «tener» is:', ['irregular', 'regular'], 'irregular', 'It has «tengo» (yo) and stem change e → ie in tienes, tiene, tienen.'),
            mc('3-1-2', 'grammar', 'tener-conjugation', 'Which TWO forms do NOT change the stem «ten-»?', ['nosotros y vosotros', 'yo y tú', 'él y ellos', 'tú y vosotros'], 'nosotros y vosotros', 'tenemos and tenéis keep the regular stem «ten-».', { isTrap: true }),
            conj('3-1-3', 'tener-conjugation', 'tener', 'to have', { yo: 'tengo', tu: 'tienes', el: 'tiene', nosotros: 'tenemos', vosotros: 'tenéis', ellos: 'tienen' }, 'tengo, tienes, tiene, tenemos, tenéis, tienen.', 'irregular'),
          ],
        }),
        ex({
          id: 'u3-s3-e1-2',
          number: '1.2',
          instructionEs: 'Completa las frases con la forma correcta del verbo tener.',
          instructionEn: 'Complete all 10 sentences with the right present-tense form of tener.',
          skills: ['grammar', 'writing'],
          explanation: 'Watch subjects like «Carmen y tú» (= vosotros → tenéis) and «Mi marido y yo» (= nosotros → tenemos).',
          answerKey: [
            '1 tengo · 2 tienen · 3 tenemos · 4 tenéis · 5 tienes',
            '6 tiene · 7 tienen · 8 tenéis · 9 tenemos · 10 tienen',
          ],
          items: [
            fill('3-12-1', 'grammar', 'tener-conjugation', '1. Yo _____ una casa en Madrid.', 'tengo', 'yo → tengo.'),
            fill('3-12-2', 'grammar', 'tener-conjugation', '2. Los chicos _____ dos compañeros austriacos.', 'tienen', 'los chicos (ellos) → tienen.'),
            fill('3-12-3', 'grammar', 'tener-conjugation', '3. Nosotras _____ un coche grande.', 'tenemos', 'nosotras → tenemos (no stem change!).', { isTrap: true }),
            fill('3-12-4', 'grammar', 'tener-conjugation', '4. Vosotros _____ amigos alemanes.', 'tenéis', 'vosotros → tenéis (mandatory accent!).', { isTrap: true }),
            fill('3-12-5', 'grammar', 'tener-conjugation', '5. Tú _____ una compañera que se llama Beatriz.', 'tienes', 'tú → tienes.'),
            fill('3-12-6', 'grammar', 'tener-conjugation', '6. Usted _____ un apartamento en la playa.', 'tiene', 'usted → 3rd person singular: tiene.'),
            fill('3-12-7', 'grammar', 'tener-conjugation', '7. Ustedes _____ una profesora española.', 'tienen', 'ustedes → 3rd person plural: tienen.'),
            fill('3-12-8', 'grammar', 'tener-conjugation', '8. Carmen y tú _____ un amigo que vive en Irlanda.', 'tenéis', 'Carmen y tú = vosotros → tenéis.', { isTrap: true }),
            fill('3-12-9', 'grammar', 'tener-conjugation', '9. Mi marido y yo _____ un chalé en la sierra.', 'tenemos', 'Mi marido y yo = nosotros → tenemos.'),
            fill('3-12-10', 'grammar', 'tener-conjugation', '10. Marina y Fernando _____ una moto cada uno.', 'tienen', 'Marina y Fernando = ellos → tienen.'),
          ],
        }),
        ex({
          id: 'u3-s3-e2',
          number: '2',
          instructionEs: 'Relacionad los conceptos. Podéis usar el diccionario.',
          instructionEn: 'Match each physical sensation (1–5) with the object it goes with (a–e).',
          skills: ['vocab'],
          explanation: 'Associate sensations with what solves them: heat → fan, thirst → water, hunger → bread, sleepiness → bed, cold → coat.',
          answerKey: ['1 calor → c abanico', '2 sed → b agua', '3 hambre → a pan', '4 sueño → e cama', '5 frío → d abrigo'],
          items: [
            mc('3-2-1', 'vocab', 'tener-sensations', '1. calor (heat)', ['abanico (fan)', 'agua (water)', 'pan (bread)', 'abrigo (coat)'], 'abanico (fan)', 'calor ↔ abanico.'),
            mc('3-2-2', 'vocab', 'tener-sensations', '2. sed (thirst)', ['agua (water)', 'cama (bed)', 'pan (bread)', 'abanico (fan)'], 'agua (water)', 'sed ↔ agua.'),
            mc('3-2-3', 'vocab', 'tener-sensations', '3. hambre (hunger)', ['pan (bread)', 'abrigo (coat)', 'cama (bed)', 'agua (water)'], 'pan (bread)', 'hambre ↔ pan.'),
            mc('3-2-4', 'vocab', 'tener-sensations', '4. sueño (sleepiness)', ['cama (bed)', 'pan (bread)', 'abrigo (coat)', 'abanico (fan)'], 'cama (bed)', 'sueño ↔ cama.'),
            mc('3-2-5', 'vocab', 'tener-sensations', '5. frío (cold)', ['abrigo (coat)', 'abanico (fan)', 'agua (water)', 'cama (bed)'], 'abrigo (coat)', 'frío ↔ abrigo.'),
          ],
        }),
        ex({
          id: 'u3-s3-e2-1',
          number: '2.1 & 2.2',
          instructionEs: 'Ahora, relacionad las frases con las imágenes correspondientes.',
          instructionEn: 'Match the 8 «tener» sentences (1–8) to photos A–H.',
          skills: ['vocab'],
          explanation: 'Notice how «tener» covers ALL three meanings in one set: sensations (hambre, calor, sed, sueño), age (10 años), and possession (amigos, coche, casa).',
          answerKey: ['1 H · 2 A · 3 D · 4 G · 5 C · 6 F · 7 B · 8 E'],
          items: [
            mc('3-21-1', 'vocab', 'tener-uses', '1. Tengo hambre.', ['H (woman biting into food)', 'A (man wiping sweat)', 'D (woman drinking water)', 'B (man yawning)'], 'H (woman biting into food)', 'tener hambre = to be hungry.'),
            mc('3-21-2', 'vocab', 'tener-uses', '2. Tengo calor.', ['A (man wiping sweat)', 'B (man yawning)', 'D (woman drinking water)', 'F (woman beside car)'], 'A (man wiping sweat)', 'tener calor = to be hot.'),
            mc('3-21-3', 'vocab', 'tener-uses', '3. Tengo sed.', ['D (woman drinking water)', 'H (woman eating)', 'C (girl with birthday cake)', 'E (woman in front of big house)'], 'D (woman drinking water)', 'tener sed = to be thirsty.'),
            mc('3-21-4', 'vocab', 'tener-uses', '4. Tengo dos buenos amigos.', ['G (three smiling friends)', 'C (girl with cake)', 'E (woman by big house)', 'F (woman by car)'], 'G (three smiling friends)', 'Possession/relationship.'),
            mc('3-21-5', 'vocab', 'tener-uses', '5. ¡Tengo 10 años!', ['C (girl with birthday cake)', 'G (three friends)', 'B (man yawning)', 'A (man sweating)'], 'C (girl with birthday cake)', 'Age ALWAYS uses tener.'),
            mc('3-21-6', 'vocab', 'tener-uses', '6. Tengo un coche.', ['F (woman beside a car)', 'E (woman by big house)', 'A (man sweating)', 'D (woman drinking)'], 'F (woman beside a car)', 'Possession.'),
            mc('3-21-7', 'vocab', 'tener-uses', '7. Tengo sueño.', ['B (man yawning in bed)', 'A (man sweating)', 'H (woman eating)', 'D (woman drinking)'], 'B (man yawning in bed)', 'tener sueño = to be sleepy.'),
            mc('3-21-8', 'vocab', 'tener-uses', '8. Tengo una casa grande.', ['E (woman in front of big house)', 'F (woman by car)', 'G (three friends)', 'C (girl with cake)'], 'E (woman in front of big house)', 'Possession.'),
          ],
        }),
        g({
          id: 'u3-s3-g2',
          titleEs: 'Usos del verbo tener',
          titleEn: 'The three core uses of tener',
          explanation: [
            '1. Possession & belonging: Javier y Susana tienen una casa grande. / Carlos tiene un diccionario.',
            '2. Physical sensations & feelings: Tengo frío. / Tengo ilusión. (Never use estar/ser for hunger, thirst, heat, cold, or sleepiness!)',
            '3. Asking & telling age: ¿Cuántos años tiene Javier? — Javier tiene 18 años. / ¿Y tú? — Tengo veinte años.',
          ],
          tips: ['Use mucho/mucha (NOT muy) with sensations: Tengo mucho calor / mucha hambre / mucha sed.'],
        }),
        ex({
          id: 'u3-s3-e3',
          number: '3',
          instructionEs: 'Lee la información y completa (frío, 18 años, un diccionario).',
          instructionEn: 'Place the three phrases from the box into the right use of «tener» ([1]–[3]).',
          skills: ['grammar'],
          explanation: 'Classify each example under possession, sensation, or age.',
          answerKey: ['[1] un diccionario', '[2] frío', '[3] 18 años'],
          items: [
            mc('3-3-1', 'grammar', 'tener-uses', 'Expresar posesión y pertenencia: Carlos tiene [1] _____.', ['un diccionario', 'frío', '18 años'], 'un diccionario', 'A dictionary is a possession.'),
            mc('3-3-2', 'grammar', 'tener-uses', 'Expresar sensaciones y sentimientos: Tengo [2] _____.', ['frío', 'un diccionario', '18 años'], 'frío', 'Cold is a physical sensation.'),
            mc('3-3-3', 'grammar', 'tener-uses', 'Preguntar y decir la edad: Javier tiene [3] _____.', ['18 años', 'frío', 'un diccionario'], '18 años', 'Age always uses tener + años.'),
          ],
        }),
        ex({
          id: 'u3-s3-e3-1',
          number: '3.1 & 3.2',
          instructionEs: 'Pregunta a tus compañeros si tienen estas cosas, edades y sensaciones y completa la tabla. Después, poned en común los resultados.',
          instructionEn: 'Class survey: ask classmates whether they have a landline, foreign partner, sports car, cold/hunger/thirst, or are under/over 18. Find the youngest (el más joven) and oldest (el mayor).',
          skills: ['speaking'],
          explanation: 'Model: «María, ¿tienes teléfono móvil? — Sí, claro. / No, no tengo.»',
          modelAnswer: [
            { es: '— ¿Tienes teléfono fijo?', en: '— Do you have a landline phone?' },
            { es: '— No, no tengo. Solo tengo teléfono móvil.', en: '— No, I don’t. I only have a mobile phone.' },
            { es: '— ¿Tienes hambre ahora?', en: '— Are you hungry right now?' },
            { es: '— Sí, un poco.', en: '— Yes, a little.' },
          ],
          items: [
            mc('3-31-1', 'functional', 'tener-uses', 'How do you say "Are you thirsty?" in Spanish?', ['¿Tienes sed?', '¿Estás sed?', '¿Eres sed?', '¿Tienes agua?'], '¿Tienes sed?', 'Use tener + sed (never estar/ser)!', { isTrap: true }),
            mc('3-31-2', 'functional', 'tener-uses', 'What does «¿Quién es el más joven de la clase?» mean?', ['Who is the youngest in the class?', 'Who is the oldest?', 'Who has the biggest car?', 'Who is hungry?'], 'Who is the youngest in the class?', 'el más joven = the youngest; el mayor = the oldest.'),
            tiles('3-31-3', 'functional', 'tener-uses', 'Build: “No, I don’t have a sports car.”', 'No, no tengo un coche deportivo.', 'Spanish uses double negation: «No, no tengo…».'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 4. ¡QUÉ BIEN SUENA!                                                    */
    /* ===================================================================== */
    {
      id: 'u3-s4',
      number: '4',
      titleEs: '¡Qué bien suena!',
      titleEn: 'How good it sounds! (phonetics)',
      pages: 'p. 36',
      intro: 'The three main Spanish sound contrasts: /l/–/r/–/rr/, /g/–/x/–/k/, and /s/–/θ/ (Peninsular Spain).',
      blocks: [
        g({
          id: 'u3-s4-g1',
          titleEs: 'Contrastes fónicos del español',
          titleEn: 'Key Spanish sound contrasts',
          explanation: [
            '/r/ vs. /rr/ vs. /l/: single «r» between vowels is a quick tap (pero); «rr» is a strong trill (perro); «l» touches behind the upper teeth without tapping (suelo vs. suero; churro vs. chulo).',
            '/k/ vs. /g/ vs. /x/: «c» (a/o/u) & «qu» (e/i) = /k/ (manco, quiso); «g» (a/o/u) & «gu» (e/i) = hard /g/ (mango, guiso, pagar); «j» & «g» (e/i) = throaty /x/ (pajar, bajo).',
            '/s/ vs. /θ/: in northern/central Spain, «z» and «c» (before e/i) sound like English “th” in “think” (caza, cepa, peces), contrasting with «s» (casa, sepa, peses).',
          ],
        }),
        ex({
          id: 'u3-s4-e1',
          number: '1',
          instructionEs: 'Escucha los siguientes pares de palabras y repite. No importa el significado ahora.',
          instructionEn: 'Listen to the 12 minimal pairs and train your ear to tell them apart.',
          skills: ['listening', 'speaking'],
          explanation: 'Pairs on p. 36: pero-perro, peces-peses, manco-mango, jara-jarra, casa-caza, pagar-pajar, sepa-cepa, quiso-guiso, suelo-suero, helar-errar, churro-chulo, mesa-meza.',
          audioReconstructed: true,
          items: [
            listen('4-1-1', 'minimal-pairs', 'Listen. Which word did you hear?', 'perro', ['pero', 'perro'], 'perro', 'Strong rolled trill /rr/ = perro (dog). Single tap = pero (but).'),
            listen('4-1-2', 'minimal-pairs', 'Listen. Which word did you hear?', 'caza', ['casa', 'caza'], 'caza', 'In Peninsular Spanish, z sounds like /θ/ (“th”).'),
            listen('4-1-3', 'minimal-pairs', 'Listen. Which word did you hear?', 'suero', ['suelo', 'suero'], 'suero', 'Quick tap /r/ = suero; smooth /l/ = suelo.'),
            listen('4-1-4', 'minimal-pairs', 'Listen. Which word did you hear?', 'pajar', ['pagar', 'pajar'], 'pajar', 'j = throaty /x/; g = hard /g/.'),
            listen('4-1-5', 'minimal-pairs', 'Listen. Which word did you hear?', 'guiso', ['quiso', 'guiso'], 'guiso', 'gu (+ i) = hard /g/ (u is silent); qu (+ i) = /k/.'),
            listen('4-1-6', 'minimal-pairs', 'Listen. Which word did you hear?', 'mango', ['manco', 'mango'], 'mango', 'g = voiced /g/ (mango); c = voiceless /k/ (manco).'),
            listen('4-1-7', 'minimal-pairs', 'Listen. Which word did you hear?', 'chulo', ['churro', 'chulo'], 'chulo', 'l = smooth /l/ (chulo); rr = trill /rr/ (churro).'),
            listen('4-1-8', 'minimal-pairs', 'Listen. Which word did you hear?', 'jarra', ['jara', 'jarra'], 'jarra', 'Strong trill /rr/ = jarra (pitcher).'),
          ],
        }),
        ex({
          id: 'u3-s4-e2',
          number: '2',
          instructionEs: 'Marca las palabras que escuchas. No importa el significado ahora.',
          instructionEn: 'Listen and identify the exact word from the p. 36 discrimination list (liga, rama, bajo, guerra, zueco, coro, cazo, mango, losa, zeta, perra, hora).',
          skills: ['listening'],
          explanation: 'Remember «h» in «hora» is silent, and «u» in «guerra» is silent.',
          audioReconstructed: true,
          items: [
            listen('4-2-1', 'minimal-pairs', 'Listen and pick the word:', 'guerra', ['guerra', 'jera', 'cera', 'perra'], 'guerra', 'gu + e = hard /g/, rr = trill.'),
            listen('4-2-2', 'minimal-pairs', 'Listen and pick the word:', 'bajo', ['bajo', 'bago', 'vaco', 'pajo'], 'bajo', 'j = throaty /x/.'),
            listen('4-2-3', 'minimal-pairs', 'Listen and pick the word:', 'zueco', ['zueco', 'sueco', 'hueco', 'fuego'], 'zueco', 'z = /θ/ in Peninsular Spanish.'),
            listen('4-2-4', 'minimal-pairs', 'Listen and pick the word:', 'coro', ['coro', 'goro', 'joro', 'codo'], 'coro', 'Single r between vowels = tap /r/.'),
            listen('4-2-5', 'minimal-pairs', 'Listen and pick the word:', 'hora', ['hora', 'jora', 'ola', 'orla'], 'hora', 'h is completely silent in Spanish: «hora» sounds like «ora».'),
          ],
        }),
        ex({
          id: 'u3-s4-e3',
          number: '3',
          instructionEs: 'Escucha la canción y marca las palabras que oyes.',
          instructionEn: 'Listening recognition with the 18-word grid from p. 36 (quinto, café, agua, cuántos, México, tango, Suiza, ¿Qué tal?, Guinea, Francia, sueco, España, catalán, gallego, pagar, ingeniero, cinco, mesa).',
          skills: ['listening'],
          explanation: 'Listen for key Spanish spelling cues like qu-, gu-, ñ, and j/g.',
          audioReconstructed: true,
          items: [
            listen('4-3-1', 'phonetics-song', 'Listen to this line and pick the word you hear:', 'En España se habla catalán y gallego', ['España', 'Suiza', 'Francia', 'Guinea'], 'España', 'Notice the ñ sound in España.'),
            listen('4-3-2', 'phonetics-song', 'Listen and pick the word you hear:', '¿Cuántos cafés, por favor? Cinco.', ['cinco', 'quinto', 'tango', 'sueco'], 'cinco', 'c + i = /θ/ (Spain) or /s/ (LatAm).'),
            listen('4-3-3', 'phonetics-song', 'Listen and pick the word you hear:', 'Soy ingeniero y tomo agua en la mesa.', ['ingeniero', 'pagar', 'café', 'tango'], 'ingeniero', 'g + e = throaty /x/ sound.'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 5. ¡HOLA, OLA, KAIXO! (CULTURA)                                        */
    /* ===================================================================== */
    {
      id: 'u3-s5',
      number: '5',
      titleEs: '¡Hola, ola, kaixo!',
      titleEn: 'Languages in Spain & Hispanic America',
      pages: 'pp. 36–37',
      intro: 'Spain’s four official/co-official languages (español, catalán, gallego, vasco/euskera), regional names (valenciano, mallorquín), and multilingualism across Hispanic America.',
      blocks: [
        ex({
          id: 'u3-s5-e1',
          number: '1 & 1.1',
          instructionEs: '¿Sabéis qué lenguas se hablan en España? / Observad el mapa: ¿cómo se llaman las comunidades de las lenguas señaladas en color?',
          instructionEn: 'Identify Spain’s 4 languages from the 9-word box, and match the color-coded map labels (catalán, valenciano, mallorquín, gallego, vasco) to their regions.',
          skills: ['reading', 'vocab'],
          explanation: 'Word box: inglés, andaluz, swahili, vasco/euskera, francés, portugués, español, catalán, gallego. Note: andaluz is a dialect/accent of Spanish, NOT a separate language!',
          answerKey: [
            '4 languages of Spain: español, catalán, gallego, vasco/euskera',
            'Map: catalán → Cataluña · valenciano → Comunidad Valenciana · mallorquín → Islas Baleares · gallego → Galicia · vasco → País Vasco',
          ],
          items: [
            mc('5-1-1', 'reading', 'spain-languages', 'Which option contains ONLY the 4 official/co-official languages of Spain?', ['español, catalán, gallego y vasco/euskera', 'español, andaluz, catalán y gallego', 'español, portugués, francés y vasco', 'español, catalán, valenciano y andaluz'], 'español, catalán, gallego y vasco/euskera', 'Andaluz is a dialect of Spanish; valenciano/mallorquín are regional names for Catalan.', { isTrap: true }),
            mc('5-1-2', 'reading', 'spain-languages', 'Where is the language called «mallorquín» spoken?', ['Islas Baleares', 'Comunidad Valenciana', 'Cataluña', 'Galicia'], 'Islas Baleares', 'In the Balearic Islands, Catalan is called mallorquín.'),
            mc('5-1-3', 'reading', 'spain-languages', 'Where is «valenciano» spoken?', ['Comunidad Valenciana', 'Islas Baleares', 'País Vasco', 'Galicia'], 'Comunidad Valenciana', 'In Valencia, it is called valenciano.'),
            mc('5-1-4', 'reading', 'spain-languages', 'Where is «gallego» spoken?', ['Galicia', 'País Vasco', 'Cataluña', 'Islas Baleares'], 'Galicia', 'In Galicia (northwest Spain), people speak gallego («¡Ola!»).'),
            mc('5-1-5', 'reading', 'spain-languages', 'Where is «vasco / euskera» spoken?', ['País Vasco', 'Galicia', 'Cataluña', 'Comunidad Valenciana'], 'País Vasco', 'In the Basque Country, people speak vasco / euskera («¡Kaixo!»).'),
          ],
        }),
        ex({
          id: 'u3-s5-e1-2',
          number: '1.2',
          instructionEs: 'Lee el texto y comprueba las respuestas anteriores.',
          instructionEn: 'Read the short text about Spain’s languages and check your answers from 1 & 1.1.',
          skills: ['reading'],
          context: SPAIN_LANGUAGES_TEXT,
          contextTitle: 'Las lenguas en España',
          explanation: 'Key takeaway: castellano, catalán, and gallego descend from Latin. Vasco (euskera) predates Latin and its origin is still a mystery!',
          items: [
            mc('5-12-1', 'reading', 'spain-languages', 'Which language in Spain is NOT derived from Latin?', ['el vasco o euskera', 'el gallego', 'el catalán', 'el castellano'], 'el vasco o euskera', '«El vasco es una lengua anterior al latín y su origen es un enigma.»', { isTrap: true }),
            mc('5-12-2', 'reading', 'spain-languages', 'Which three languages share words because they all come from Latin?', ['gallego, catalán y castellano', 'vasco, catalán y castellano', 'vasco, gallego y francés', 'inglés, gallego y vasco'], 'gallego, catalán y castellano', 'They are all Romance languages derived from Latin.'),
          ],
        }),
        ex({
          id: 'u3-s5-e2',
          number: '2',
          instructionEs: 'Escucha a las siguientes personas presentándose en su lengua. ¿Cómo se llaman? Escribe debajo sus nombres. ¿Quién de los cuatro habla vasco?',
          instructionEn: 'Listen to four people introducing themselves in Spanish, Galician, Catalan, and Basque. Who speaks Basque?',
          skills: ['listening'],
          explanation: 'Listen for the greeting: ¡Hola! (Spanish), ¡Ola! (Galician), Bon dia / Hola (Catalan), ¡Kaixo! (Basque/Euskera)!',
          audioReconstructed: true,
          answerKey: ['Clue: the Basque speaker says «¡Kaixo!» (hello in euskera).'],
          items: [
            listen(
              '5-2-1',
              'spain-languages',
              'Listen to the four greetings. Which speaker is speaking Basque (euskera)?',
              'Uno: ¡Hola! Me llamo Javier. Dos: ¡Ola! Chámome Ana. Tres: Bon dia! Em dic Marta. Cuatro: ¡Kaixo! Ni Mikel naiz.',
              ['1 — Javier', '2 — Ana', '3 — Marta', '4 — Mikel'],
              '4 — Mikel',
              '«¡Kaixo! Ni Mikel naiz» is Basque (euskera)!'
            ),
          ],
        }),
        ex({
          id: 'u3-s5-e3-4',
          number: '3 & 4 (Intercultura)',
          instructionEs: '¿Cuántas lenguas se hablan en tu país? ¿Son lenguas oficiales? / Cada grupo elige un país de Hispanoamérica y busca información sobre qué lenguas se hablan allí.',
          instructionEn: 'Talk about languages spoken in your country and research indigenous/co-official languages across Hispanic America (Argentina, México, Perú, Chile…).',
          skills: ['speaking', 'reading'],
          explanation: 'Across Hispanic America, Spanish coexists with major indigenous languages: quechua & aimara (Peru/Bolivia), guaraní (Paraguay — official alongside Spanish), náhuatl & maya (Mexico), mapudungun (Chile/Argentina).',
          modelAnswer: [
            { es: 'En mi país se habla/n… y es/son lengua/s oficial/es.', en: 'In my country … is/are spoken and it is/they are official.' },
            { es: 'En Paraguay se hablan español y guaraní; las dos son oficiales.', en: 'In Paraguay Spanish and Guaraní are spoken; both are official.' },
          ],
          items: [
            mc('5-4-1', 'reading', 'latam-languages', 'Which indigenous language is co-official alongside Spanish in Paraguay?', ['el guaraní', 'el euskera', 'el catalán', 'el gallego'], 'el guaraní', 'Guaraní is widely spoken and co-official in Paraguay.'),
            mc('5-4-2', 'reading', 'latam-languages', 'Where are quechua and aimara widely spoken?', ['Perú y Bolivia', 'España', 'Francia', 'Cuba'], 'Perú y Bolivia', 'Quechua and Aimara are major Andean languages.'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* ✓. ¿QUÉ HE APRENDIDO?                                                  */
    /* ===================================================================== */
    {
      id: 'u3-s6',
      number: '✓',
      titleEs: '¿Qué he aprendido?',
      titleEn: 'What have I learned? (self-assessment)',
      pages: 'p. 37',
      intro: 'Unit 3 self-assessment: vocabulary recall, present-tense conjugations, uses of tener vs. ser/llamarse, and personal confidence reflection.',
      blocks: [
        ex({
          id: 'u3-s6-e1',
          number: '1',
          instructionEs: 'Recuerda el vocabulario que has aprendido y escribe tres ejemplos en cada lista.',
          instructionEn: 'Recall 3 examples for each category: Rutina diaria, Números, Operaciones matemáticas, Sensaciones físicas.',
          skills: ['review', 'vocab'],
          explanation: 'Test yourself across the four main lexical groups of Unit 3.',
          modelAnswer: [
            { es: 'Rutina diaria: levantarse, ducharse, desayunar', en: 'get up, shower, have breakfast' },
            { es: 'Números: dieciséis, veintidós, ciento uno', en: '16, 22, 101' },
            { es: 'Operaciones matemáticas: más, menos, por / entre', en: 'plus, minus, times / divided by' },
            { es: 'Sensaciones físicas: calor, frío, hambre (sed, sueño)', en: 'heat, cold, hunger (thirst, sleepiness)' },
          ],
          items: [
            mc('6-1-1', 'vocab', 'unit3-review', 'Which group belongs to «Sensaciones físicas» (with tener)?', ['hambre, sed, sueño', 'más, menos, entre', 'levantarse, cenar, leer', 'trece, quince, cien'], 'hambre, sed, sueño', 'tener hambre, tener sed, tener sueño.'),
          ],
        }),
        ex({
          id: 'u3-s6-e2',
          number: '2',
          instructionEs: 'Completa con la forma correcta del presente de indicativo.',
          instructionEn: 'Complete all 6 sentences with the correct present indicative form of the verb in parentheses.',
          skills: ['review', 'grammar', 'writing'],
          explanation: 'Mix of regular -ar/-er/-ir verbs AND irregular tener — watch nosotros/vosotros and usted!',
          answerKey: [
            '1 vivimos · 2 trabajas · 3 comen · 4 tenéis · 5 escribe · 6 tengo',
          ],
          items: [
            fill('6-2-1', 'grammar', 'present-review', '1. Manuel y yo (vivir) _____ en Madrid.', 'vivimos', 'Manuel y yo = nosotros → vivimos (-ir verb!).', { isTrap: true }),
            fill('6-2-2', 'grammar', 'present-review', '2. Tú (trabajar) _____ en un hospital.', 'trabajas', 'tú → trabajas.'),
            fill('6-2-3', 'grammar', 'present-review', '3. Los niños (comer) _____ en el colegio.', 'comen', 'los niños = ellos → comen.'),
            fill('6-2-4', 'grammar', 'present-review', '4. Vosotras (tener) _____ hambre.', 'tenéis', 'vosotras → tenéis (accent on é, no stem change!).', { isTrap: true }),
            fill('6-2-5', 'grammar', 'present-review', '5. Usted (escribir) _____ por las tardes.', 'escribe', 'usted → 3rd person singular: escribe.'),
            fill('6-2-6', 'grammar', 'present-review', '6. Yo (tener) _____ muchos amigos.', 'tengo', 'yo → tengo (irregular).'),
          ],
        }),
        ex({
          id: 'u3-s6-e3-4',
          number: '3 & 4',
          instructionEs: 'Señala los usos del verbo tener. / ¿Qué verbo utilizas para los otros usos de la actividad anterior?',
          instructionEn: 'Mark which 3 uses belong to «tener», then name the verb used for the other 3 uses.',
          skills: ['review', 'grammar'],
          explanation: 'tener = (1) possession, (3) sensations/feelings, (6) age. The other three use ser (origin, identifying/introducing) and llamarse (name).',
          answerKey: [
            'Uses of tener: 1, 3, 6',
            'Other uses: 2 procedencia → ser · 4 presentar → presentar / ser · 5 decir el nombre → llamarse / ser',
          ],
          items: [
            mc('6-3-1', 'grammar', 'tener-vs-ser', 'Which set contains ONLY uses of the verb «tener»?', ['1 pertenencia/posesión, 3 sensaciones/sentimientos, 6 edad', '2 procedencia, 4 presentar, 5 decir el nombre', '1 posesión, 2 procedencia, 5 nombre', '3 sensaciones, 4 presentar, 6 edad'], '1 pertenencia/posesión, 3 sensaciones/sentimientos, 6 edad', 'tener covers possession, sensations/feelings, and age.'),
            fill('6-4-1', 'grammar', 'tener-vs-ser', 'For «2. Expresar procedencia» (Soy de Bilbao), which verb do you use?', 'ser', 'Origin uses ser + de + place.'),
            fill('6-4-2', 'grammar', 'tener-vs-ser', 'For «5. Decir el nombre» (Me llamo Mario), which verb do you use?', 'llamarse', 'llamarse (or ser: Soy Mario).', { acceptedAnswers: ['ser', 'llamar'] }),
          ],
        }),
        ex({
          id: 'u3-s6-e5',
          number: '5',
          instructionEs: 'En esta unidad… (1 me siento más seguro hablando en español; 2 he aprendido a memorizar las formas verbales más fácilmente; 3 me he divertido aprendiendo español; 4 he necesitado mucho la ayuda del profesor).',
          instructionEn: 'Self-reflection: rate your confidence and progress across Unit 3 (Sí / Bastante / Un poco).',
          skills: ['review'],
          explanation: 'No right or wrong answer — check off how confident you feel after completing Unit 3!',
          items: [],
        }),
      ],
    },
  ],
};

/** All auto-graded items from the Unit 3 textbook walkthrough, flattened. */
export const unit3BookDrills: DrillItem[] = unit3Book.sections.flatMap((s) =>
  s.blocks.flatMap((b) => (b.kind === 'exercise' ? b.items : []))
);
