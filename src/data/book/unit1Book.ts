import type {
  BookExerciseBlock,
  BookGrammarBlock,
  BookLesson,
  DrillItem,
  ExamCategory,
} from '../../types/curriculum';

/**
 * Unit 1 «¿Qué tal?» — textbook walkthrough (pages 8–17).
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
  return { id: `u1-b-${id}`, unit: 1, type: 'multiple-choice', category, ruleTag, prompt, options, answer, explanation, ...extra };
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
  return { id: `u1-b-${id}`, unit: 1, type: 'fill-blank', category, ruleTag, prompt, answer, explanation, ...extra };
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
    id: `u1-b-${id}`,
    unit: 1,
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

/** Listening item: plays audio, learner picks an option */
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
    id: `u1-b-${id}`,
    unit: 1,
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

/** Typed dictation */
function dictate(
  id: string,
  category: ExamCategory,
  ruleTag: string,
  prompt: string,
  audioText: string,
  answer: string,
  explanation: string,
  extra: Extra = {}
): DrillItem {
  return {
    id: `u1-b-${id}`,
    unit: 1,
    type: 'dictation',
    category,
    ruleTag,
    prompt,
    audioText,
    audioRate: 0.8,
    answer,
    explanation,
    ...extra,
  };
}

function g(block: Omit<BookGrammarBlock, 'kind'>): BookGrammarBlock {
  return { kind: 'grammar', ...block };
}
function ex(block: Omit<BookExerciseBlock, 'kind'>): BookExerciseBlock {
  return { kind: 'exercise', ...block };
}

const SALUDAR = 'Saludar (greeting)';
const PRESENTARSE = 'Presentarse (introducing yourself)';
const CONTINENTS = ['África', 'América', 'Asia', 'Europa', 'Oceanía'];
const PRONOUNS_12 = ['yo', 'tú', 'él', 'ella', 'usted', 'nosotros', 'nosotras', 'vosotros', 'vosotras', 'ellos', 'ellas', 'ustedes'];
const FORMAL = 'Formal (usted / ustedes)';
const INFORMAL = 'Informal (tú / vosotros)';

/* --------------------------- the dialogues --------------------------- */

const DIALOGUES_4_1 = [
  'Diálogo 1\n— Hola, Inés, ¿qué tal estás?\n— Muy bien, gracias. ¿Y tú? ¿Cómo estás?',
  'Diálogo 2\n— Buenos días, es usted la abuela de Marga, ¿verdad?\n— Sí, soy yo…\n— Yo soy Mercedes, la amiga de Marga. ¿Cómo está usted?',
  'Diálogo 3\n— Mira, estos son la señora García y el señor Valbuena, los directores de la escuela de idiomas. Miren, les presento a Claudia, estudia inglés en la escuela.\n— Hola, buenas tardes, mucho gusto, ¿cómo están?',
  'Diálogo 4\n— ¡Hola, chicos! ¿Qué tal?\n— ¡Hola! ¡Muy bien! ¿Y vosotros?',
].join('\n\n');

const FIRST_DAY_AUDIO =
  '¡Hola! Buenos días. Me llamo Ana. ¿Y tú? ¿Cómo te llamas? — Hola, soy Alejandro. — Buenos días, me llamo Vicente. — ¿Y ella? ¿Cómo se llama? — Se llama Miriam.';

/* ============================== THE LESSON ============================== */

export const unit1Book: BookLesson = {
  bookTitle: 'nuevo PRISMA A1 — Unidad 1: ¿Qué tal?',
  pages: 'pp. 8–17',
  objectives: [
    {
      label: 'What you will be able to do (contenidos funcionales)',
      items: [
        'Greet people and answer a greeting, formally and informally',
        'Say goodbye',
        'Introduce yourself and others, and respond to an introduction',
        'Address someone (tú vs usted)',
        'Ask for and give confirmation of information (¿verdad? / ¿no?)',
        'Ask how to say something in another language',
        'Ask for clarification and repetition',
        'Spell words and names',
      ],
    },
    {
      label: 'Grammar (contenidos gramaticales)',
      items: [
        'Subject pronouns (yo, tú, él…)',
        'tú vs usted',
        'The verb ser (present tense)',
        'The verb llamarse (present tense)',
        'The question word ¿Cómo?',
      ],
    },
    {
      label: 'Vocabulary & text types',
      items: ['Short dialogues', 'Nationalities', 'Classroom survival vocabulary', 'Names of countries and continents'],
    },
    {
      label: 'Culture',
      items: ['Forms of address in Spain and Latin America', 'Spanish first names and the two-surname system'],
    },
    {
      label: 'Spelling & pronunciation',
      items: ['Opening question and exclamation marks (¿ ¡)', 'The alphabet', 'Abbreviations (Sr., Dra., Prof.…)'],
    },
    {
      label: 'Learning strategy',
      items: ['Use the pictures to connect and guess information'],
    },
  ],
  sections: [
    /* ===================================================================== */
    /* 1. ¡HOLA! ¿CÓMO TE LLAMAS?                                             */
    /* ===================================================================== */
    {
      id: 'u1-s1',
      number: '1',
      titleEs: '¡Hola! ¿Cómo te llamas?',
      titleEn: 'Hi! What’s your name?',
      pages: 'pp. 8–10',
      intro:
        'First day at a language school. You learn to greet, to introduce yourself, the 12 subject pronouns, where «vos» is used, and the full present tense of llamarse.',
      blocks: [
        ex({
          id: 'u1-s1-e1',
          number: '1',
          instructionEs: 'Hoy es el primer día de clase en una escuela de idiomas. Escucha y completa.',
          instructionEn: 'Today is the first day of class at a language school. Listen and complete (write the name of each person in the photo).',
          skills: ['listening'],
          explanation:
            'Four people meet and say their names. Listen for the key formulas: «Me llamo…», «Soy…», «Se llama…». The name always comes right after these verbs. The four people are Ana, Alejandro (the man with glasses), Miriam and Vicente (the man with the beard).',
          audioReconstructed: true,
          answerKey: ['The four names: Ana · Alejandro (man with glasses) · Miriam · Vicente (bearded man)'],
          items: [
            listen('1-1-1', 'listen-names', 'Listen to the conversation. What is the name of the first speaker?', FIRST_DAY_AUDIO, ['Ana', 'Miriam', 'Marta', 'Alba'], 'Ana', '«Me llamo Ana» — the name comes directly after «me llamo».'),
            listen('1-1-2', 'listen-names', 'Listen again. Who answers «Hola, soy …»?', FIRST_DAY_AUDIO, ['Alejandro', 'Vicente', 'Adrián', 'Mateo'], 'Alejandro', '«Hola, soy Alejandro» — «soy» (I am) is another way to give your name.'),
            listen('1-1-3', 'listen-names', 'Which name do you hear after «me llamo» from the second man?', FIRST_DAY_AUDIO, ['Vicente', 'Valbuena', 'Miguel', 'Mateo'], 'Vicente', '«Buenos días, me llamo Vicente.»'),
            listen('1-1-4', 'listen-names', 'They ask about the woman who doesn’t speak: «¿Cómo se llama?» What is her name?', FIRST_DAY_AUDIO, ['Miriam', 'Marga', 'Mercedes', 'Martina'], 'Miriam', '«Se llama Miriam» = her name is Miriam (3rd person: se llama).'),
          ],
        }),
        ex({
          id: 'u1-s1-e1-1',
          number: '1.1',
          instructionEs: 'Clasificad estas expresiones en la columna correspondiente.',
          instructionEn: 'Sort these expressions into the right column: Saludar (greeting) or Presentarse (introducing yourself).',
          skills: ['vocab'],
          explanation:
            'A greeting (saludar) just says hello and contains no name: «Hola», «Buenos días». An introduction (presentarse) tells who you are: «Soy…», «Me llamo…».',
          answerKey: ['1 Hola → Saludar', '2 Soy Alejandro → Presentarse', '3 Buenos días → Saludar', '4 Me llamo Vicente → Presentarse'],
          items: [
            mc('1-11-1', 'functional', 'saludar-vs-presentarse', '«Hola.»', [SALUDAR, PRESENTARSE], SALUDAR, '«Hola» is a greeting — it says hello but doesn’t say who you are.'),
            mc('1-11-2', 'functional', 'saludar-vs-presentarse', '«Soy Alejandro.»', [SALUDAR, PRESENTARSE], PRESENTARSE, '«Soy + name» introduces yourself (soy = I am).'),
            mc('1-11-3', 'functional', 'saludar-vs-presentarse', '«Buenos días.»', [SALUDAR, PRESENTARSE], SALUDAR, '«Buenos días» (good morning) is a greeting.'),
            mc('1-11-4', 'functional', 'saludar-vs-presentarse', '«Me llamo Vicente.»', [SALUDAR, PRESENTARSE], PRESENTARSE, '«Me llamo + name» = my name is… → introduction.'),
          ],
        }),
        ex({
          id: 'u1-s1-e1-2',
          number: '1.2',
          instructionEs: 'Lee y comprueba.',
          instructionEn: 'Read the box and check your answers to 1.1.',
          skills: ['reading', 'grammar'],
          explanation:
            'The box below summarises the greeting and introduction formulas. Notice that you can introduce yourself with «me llamo» OR «soy», and introduce a third person with «se llama» OR «es».',
          items: [
            mc('1-12-1', 'functional', 'saludar-presentarse-box', 'Someone asks «¿Cómo te llamas?». Which answer is NOT correct?', ['Me llamo Ana.', 'Soy Ana.', 'Ana.', 'Me llamo es Ana.'], 'Me llamo es Ana.', '«Me llamo» already contains the verb. Never add «es» after it.'),
            mc('1-12-2', 'functional', 'saludar-presentarse-box', '«¿Cómo se llama?» (pointing at a man). Which two answers are both correct?', ['Se llama Alejandro. / Es Alejandro.', 'Te llamas Alejandro. / Eres Alejandro.', 'Me llamo Alejandro. / Soy Alejandro.', 'Se llamas Alejandro. / Es Alejandro.'], 'Se llama Alejandro. / Es Alejandro.', 'For a third person: «se llama» (llamarse) or «es» (ser).'),
            fill('1-12-3', 'functional', 'saludar-presentarse-box', 'Complete: «Me llamo Ana. ¿Y tú? ¿Cómo te _____?»', 'llamas', 'Tú-form of llamarse: te llamas.', { hint: 'tú form of llamarse' }),
          ],
        }),
        g({
          id: 'u1-s1-g1',
          titleEs: 'Saludar y presentarse',
          titleEn: 'Greeting and introducing yourself',
          explanation: [
            'To greet: ¡Hola! (any time, any register) or ¡Buenos días! (morning).',
            'To introduce yourself, use «Me llamo + name» (literally “I call myself”) or «Soy + name» (“I am”). Then pass the turn with «¿Y tú?» and «¿Cómo te llamas?».',
            'To ask about someone else: «¿Cómo se llama?» → «Se llama Alejandro» or simply «Es Miriam».',
          ],
          examples: [
            { es: 'Me llamo Ana. ¿Y tú? ¿Cómo te llamas?', en: 'My name is Ana. And you? What’s your name?' },
            { es: 'Soy Vicente.', en: 'I’m Vicente.' },
            { es: '¿Cómo se llama? — Se llama Alejandro. / Es Miriam.', en: 'What’s his/her name? — His name is Alejandro. / She’s Miriam.' },
          ],
          tips: ['«¿Cómo te llamas?» literally means “How do you call yourself?” — that’s why it starts with ¿Cómo? (how) and not ¿Qué? (what).'],
        }),
        ex({
          id: 'u1-s1-e1-3',
          number: '1.3',
          instructionEs: 'Conoce a tus compañeros de clase. Formad grupos y presentaos según el ejemplo.',
          instructionEn: 'Meet your classmates. Form groups and introduce yourselves following the example.',
          skills: ['speaking'],
          explanation:
            'Speaking practice: say hello, give your name, and hand the turn to the next person with «¿Y tú? ¿Cómo te llamas?». Practise out loud with the model, replacing the names with yours.',
          modelAnswer: [
            { es: '— Hola, me llamo Ana. ¿Y tú? ¿Cómo te llamas?', en: '— Hi, my name is Ana. And you? What’s your name?' },
            { es: '— Hola, soy Vicente.', en: '— Hi, I’m Vicente.' },
          ],
          items: [
            tiles('1-13-1', 'functional', 'presentarse', 'Build Ana’s line: “Hi, my name is Ana. And you? What’s your name?”', 'Hola, me llamo Ana. ¿Y tú? ¿Cómo te llamas?', 'Greeting + «me llamo» + name, then «¿Y tú? ¿Cómo te llamas?» to pass the turn.'),
            tiles('1-13-2', 'functional', 'presentarse', 'Build Vicente’s answer: “Hi, I’m Vicente.”', 'Hola, soy Vicente.', '«Soy + name» is a short, natural way to introduce yourself.'),
          ],
        }),
        ex({
          id: 'u1-s1-e1-4',
          number: '1.4',
          instructionEs: 'En grupo, observad las imágenes y completad los espacios en blanco. A continuación, escuchad y comprobad las respuestas.',
          instructionEn: 'In groups, look at the pictures and fill in the blanks with the right pronoun (ella, nosotros, él, vosotras, ellos, tú). Then listen and check.',
          skills: ['grammar'],
          explanation:
            'Each picture shows who is speaking and who they point at. Ask yourself: am I talking ABOUT the person (él, ella, ellos, ellas), TO the person (tú, vosotros/as, usted, ustedes) or about myself plus others (nosotros/as)? Gender matters in the plural: -as only if the whole group is female.',
          answerKey: ['1 yo', '2 tú', '3 él', '4 ella', '5 usted', '6 ustedes', '7 nosotras', '8 vosotros', '9 vosotras', '10 ellos', '11 ellas', '12 nosotros'],
          items: [
            mc('1-14-2', 'grammar', 'subject-pronouns', 'Picture 2: a woman points straight at the young man she is talking to (informal). Which pronoun?', ['tú', 'él', 'usted', 'yo'], 'tú', 'Talking directly TO one person informally = tú.'),
            mc('1-14-3', 'grammar', 'subject-pronouns', 'Picture 3: a woman points at a man standing far away and talks ABOUT him. Which pronoun?', ['él', 'tú', 'ella', 'ellos'], 'él', 'Talking ABOUT one man = él (with accent; «el» without accent means “the”).'),
            mc('1-14-4', 'grammar', 'subject-pronouns', 'Picture 4: a man points with his thumb at the woman next to him, talking ABOUT her. Which pronoun?', ['ella', 'tú', 'usted', 'nosotras'], 'ella', 'Talking ABOUT one woman = ella.'),
            mc('1-14-5', 'grammar', 'subject-pronouns', 'Picture 5: a young woman politely addresses an older man. Which pronoun?', ['usted', 'tú', 'él', 'vosotros'], 'usted', 'Addressing one person formally (older, stranger) = usted.'),
            mc('1-14-6', 'grammar', 'subject-pronouns', 'Picture 6: a woman formally addresses an older couple. Which pronoun?', ['ustedes', 'vosotros', 'ellos', 'nosotros'], 'ustedes', 'Addressing several people formally = ustedes.'),
            mc('1-14-7', 'grammar', 'subject-pronouns', 'Picture 7: two girls point at themselves. Which pronoun?', ['nosotras', 'nosotros', 'ellas', 'vosotras'], 'nosotras', '“We”, all female = nosotras.'),
            mc('1-14-8', 'grammar', 'subject-pronouns', 'Picture 8: a man talks informally to a mixed group of young people in front of him. Which pronoun?', ['vosotros', 'vosotras', 'ellos', 'ustedes'], 'vosotros', 'Talking TO several people informally (Spain), mixed group = vosotros.'),
            mc('1-14-9', 'grammar', 'subject-pronouns', 'Picture 9: a man points at two women and talks TO them informally. Which pronoun?', ['vosotras', 'vosotros', 'ellas', 'ustedes'], 'vosotras', 'Talking TO an all-female group informally = vosotras.'),
            mc('1-14-10', 'grammar', 'subject-pronouns', 'Picture 10: a woman gestures towards a mixed group behind her and talks ABOUT them. Which pronoun?', ['ellos', 'ellas', 'vosotros', 'nosotros'], 'ellos', 'Talking ABOUT a mixed group = ellos (masculine plural covers mixed groups).'),
            mc('1-14-11', 'grammar', 'subject-pronouns', 'Picture 11: a boy points at two girls and talks ABOUT them. Which pronoun?', ['ellas', 'ellos', 'vosotras', 'nosotras'], 'ellas', 'Talking ABOUT an all-female group = ellas.'),
            mc('1-14-12', 'grammar', 'subject-pronouns', 'Picture 12: an older couple hug and talk about themselves. Which pronoun?', ['nosotros', 'nosotras', 'ellos', 'ustedes'], 'nosotros', '“We”, a man + a woman = nosotros (mixed → masculine form).'),
          ],
        }),
        g({
          id: 'u1-s1-g2',
          titleEs: 'Fíjate: pronombres femeninos y formales',
          titleEn: 'Watch out: feminine and formal pronouns',
          explanation: [
            'Four pronouns are exclusively feminine: ella, nosotras, vosotras, ellas. Use them only when everyone in the group is female; one man in the group switches it to the masculine form.',
            'Two pronouns are formal: usted (one person) and ustedes (several). They are used with older people, strangers and in formal situations.',
            'In Latin America vosotros/vosotras is not used: ustedes is the only plural “you”, for friends and strangers alike, and it takes the 3rd-person plural verb.',
          ],
          table: {
            headers: ['', 'Singular', 'Plural'],
            rows: [
              ['1st person (I / we)', 'yo', 'nosotros / nosotras'],
              ['2nd person informal (you)', 'tú (vos)', 'vosotros / vosotras (Spain only)'],
              ['2nd person formal (you)', 'usted (Ud.)', 'ustedes (Uds.)'],
              ['3rd person (he, she / they)', 'él / ella', 'ellos / ellas'],
            ],
          },
          examples: [
            { es: 'Vosotras os llamáis Carmen y María. (Spain)', en: 'Your names are Carmen and María.' },
            { es: 'Ustedes se llaman Carmen y María. (Latin America)', en: 'Your names are Carmen and María.' },
          ],
        }),
        ex({
          id: 'u1-s1-e1-5',
          number: '1.5',
          instructionEs: 'Observa el mapa y coloca los países del cuadro.',
          instructionEn: 'Look at the map and place the countries from the box: Costa Rica, Honduras, Uruguay, Paraguay, Argentina, El Salvador, Guatemala, Nicaragua.',
          skills: ['vocab'],
          explanation:
            'All eight countries in the box are places where people say «vos» instead of «tú» (voseo). Central America, north → south: Guatemala, El Salvador (small, Pacific coast), Honduras, Nicaragua, Costa Rica. South America: Paraguay (landlocked), Uruguay (small, Atlantic, next to Buenos Aires) and Argentina (long, in the south).',
          answerKey: ['Central America: Guatemala, El Salvador, Honduras, Nicaragua, Costa Rica', 'South America: Paraguay, Uruguay, Argentina'],
          items: [
            mc('1-15-1', 'reading', 'voseo-map', 'Which country borders Mexico to the south-east?', ['Guatemala', 'Costa Rica', 'Uruguay', 'Paraguay'], 'Guatemala', 'Guatemala is the Central American country directly south-east of Mexico.'),
            mc('1-15-2', 'reading', 'voseo-map', 'Which is the small Central American country with only a Pacific coast?', ['El Salvador', 'Honduras', 'Nicaragua', 'Costa Rica'], 'El Salvador', 'El Salvador is the smallest one and has no Caribbean coast.'),
            mc('1-15-3', 'reading', 'voseo-map', 'Which country lies between Guatemala, El Salvador and Nicaragua, with a long Caribbean coast?', ['Honduras', 'Costa Rica', 'Paraguay', 'Cuba'], 'Honduras', 'Honduras sits in the middle of Central America.'),
            mc('1-15-4', 'reading', 'voseo-map', 'Which is the largest Central American country, between Honduras and Costa Rica?', ['Nicaragua', 'El Salvador', 'Guatemala', 'Uruguay'], 'Nicaragua', 'Nicaragua lies between Honduras (north) and Costa Rica (south).'),
            mc('1-15-5', 'reading', 'voseo-map', 'Which Central American country lies between Nicaragua and Panama?', ['Costa Rica', 'Honduras', 'Guatemala', 'Paraguay'], 'Costa Rica', 'Costa Rica is just north of Panama.'),
            mc('1-15-6', 'reading', 'voseo-map', 'Which South American country has no coastline (landlocked) and borders Brazil, Argentina and Bolivia?', ['Paraguay', 'Uruguay', 'Argentina', 'Nicaragua'], 'Paraguay', 'Paraguay is landlocked in the heart of South America.'),
            mc('1-15-7', 'reading', 'voseo-map', 'Which small country is on the Atlantic, between Brazil and Argentina, across the river from Buenos Aires?', ['Uruguay', 'Paraguay', 'Costa Rica', 'El Salvador'], 'Uruguay', 'Uruguay faces Buenos Aires across the Río de la Plata.'),
            mc('1-15-8', 'reading', 'voseo-map', 'Which long country occupies most of the south of South America (east of Chile)?', ['Argentina', 'Uruguay', 'Paraguay', 'Honduras'], 'Argentina', 'Argentina stretches down to the southern tip of the continent.'),
            mc('1-15-9', 'reading', 'voseo-map', 'What do all eight countries on this map have in common?', ['They use «vos» instead of «tú».', 'They use «vosotros».', 'They don’t speak Spanish.', 'They use «usted» with friends.'], 'They use «vos» instead of «tú».', 'Fíjate box: in these countries of Spanish America «vos» is used, not «tú».'),
          ],
        }),
        g({
          id: 'u1-s1-g3',
          titleEs: 'Fíjate: el voseo',
          titleEn: 'Watch out: «vos» instead of «tú»',
          explanation: [
            'In Argentina, Uruguay, Paraguay, Guatemala, Honduras, El Salvador, Nicaragua and Costa Rica people say «vos» for informal “you” (one person) instead of «tú».',
            'You don’t need to produce vos at A1, but you should recognise it when you hear it (e.g. Argentinian speakers: «¿Vos cómo te llamás?»).',
          ],
        }),
        g({
          id: 'u1-s1-g4',
          titleEs: 'Presente de indicativo del verbo llamarse',
          titleEn: 'Present tense of llamarse (to be called)',
          explanation: [
            'Llamarse is a reflexive verb: it always goes with a pronoun (me, te, se, nos, os, se) placed BEFORE the conjugated verb.',
            'The verb part follows the regular -ar pattern: -o, -as, -a, -amos, -áis, -an. Note the written accent in «llamáis».',
            'Usted uses the same form as él/ella (se llama) and ustedes the same as ellos/ellas (se llaman).',
          ],
          table: {
            headers: ['Pronoun', 'Reflexive', 'Verb', 'Example'],
            rows: [
              ['yo', 'me', 'llamo', 'Yo me llamo Alejandro.'],
              ['tú', 'te', 'llamas', 'Tú te llamas Ana.'],
              ['él / ella / usted', 'se', 'llama', 'Ella se llama Marta.'],
              ['nosotros / nosotras', 'nos', 'llamamos', 'Nosotros nos llamamos Adrián y Mateo.'],
              ['vosotros / vosotras', 'os', 'llamáis', 'Vosotras os llamáis Alba y Martina.'],
              ['ellos / ellas / ustedes', 'se', 'llaman', 'Ellos se llaman Vicente y Miriam.'],
            ],
          },
          tips: ['Subject pronouns are usually dropped because the verb ending already shows the person: «Me llamo Alejandro» is more natural than «Yo me llamo Alejandro».'],
        }),
        ex({
          id: 'u1-s1-e2',
          number: '2',
          instructionEs: 'Estas son las formas del verbo llamarse. Completa las frases.',
          instructionEn: 'These are the forms of the verb llamarse. Complete the sentences.',
          skills: ['grammar', 'writing'],
          explanation: 'Match the pronoun with its form: write BOTH the reflexive pronoun and the verb (e.g. «se llaman»).',
          answerKey: ['1 me llamo', '2 se llama', '3 te llamas', '4 se llaman', '5 os llamáis', '6 se llaman', '7 se llama', '8 nos llamamos'],
          items: [
            fill('1-2-1', 'grammar', 'llamarse-conjugation', 'Yo _____ Alejandro.', 'me llamo', 'yo → me llamo.'),
            fill('1-2-2', 'grammar', 'llamarse-conjugation', 'Ella _____ Marta.', 'se llama', 'ella → se llama.'),
            fill('1-2-3', 'grammar', 'llamarse-conjugation', 'Tú _____ Ana.', 'te llamas', 'tú → te llamas.'),
            fill('1-2-4', 'grammar', 'llamarse-conjugation', 'Ellos _____ Vicente y Miriam.', 'se llaman', 'ellos → se llaman.'),
            fill('1-2-5', 'grammar', 'llamarse-conjugation', 'Vosotras _____ Alba y Martina.', 'os llamáis', 'vosotras → os llamáis (accent on á).', { isTrap: true }),
            fill('1-2-6', 'grammar', 'llamarse-conjugation', 'Ustedes _____ María y Rebeca.', 'se llaman', 'ustedes uses the 3rd-person plural → se llaman.', { isTrap: true }),
            fill('1-2-7', 'grammar', 'llamarse-conjugation', 'Usted _____ Miguel.', 'se llama', 'usted uses the 3rd-person singular → se llama.', { isTrap: true }),
            fill('1-2-8', 'grammar', 'llamarse-conjugation', 'Nosotros _____ Adrián y Mateo.', 'nos llamamos', 'nosotros → nos llamamos.'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 2. EL ALFABETO. DELETREAMOS                                            */
    /* ===================================================================== */
    {
      id: 'u1-s2',
      number: '2',
      titleEs: 'El alfabeto. Deletreamos',
      titleEn: 'The alphabet. Let’s spell',
      pages: 'pp. 10–11',
      intro:
        'The 27 letters and their names, first names vs surnames, spelling names out loud, the two-surname system and the upside-down question/exclamation marks.',
      blocks: [
        ex({
          id: 'u1-s2-e1',
          number: '1',
          instructionEs: 'Escucha el nombre de las letras en español y repite el alfabeto.',
          instructionEn: 'Listen to the names of the letters in Spanish and repeat the alphabet.',
          skills: ['listening', 'speaking'],
          explanation:
            'Tap the speaker on the alphabet table below to hear each group, then repeat. Spanish has 27 letters: the English 26 plus ñ. Vowels are always pronounced the same: a [a], e [e], i [i], o [o], u [u].',
          audioReconstructed: true,
          items: [
            listen('2-1-1', 'alphabet-letter-names', 'Listen. Which letter is this?', 'hache', ['H', 'J', 'G', 'A'], 'H', '«hache» = H. The letter is silent inside words: hola = “ola”.'),
            listen('2-1-2', 'alphabet-letter-names', 'Listen. Which letter is this?', 'jota', ['J', 'G', 'H', 'Y'], 'J', '«jota» = J, a strong throat sound like the ch in Scottish “loch”.'),
            listen('2-1-3', 'alphabet-letter-names', 'Listen. Which letter is this?', 'eñe', ['Ñ', 'N', 'M', 'L'], 'Ñ', '«eñe» = Ñ, sounds like “ny” in canyon.'),
            listen('2-1-4', 'alphabet-letter-names', 'Listen. Which letter is this?', 'uve', ['V', 'B', 'W', 'U'], 'V', '«uve» = V. (B is «be».)'),
            listen('2-1-5', 'alphabet-letter-names', 'Listen. Which letter is this?', 'zeta', ['Z', 'C', 'S', 'X'], 'Z', '«zeta» = Z.'),
            listen('2-1-6', 'alphabet-letter-names', 'Listen. Which letter is this?', 'equis', ['X', 'K', 'Q', 'S'], 'X', '«equis» = X.'),
            listen('2-1-7', 'alphabet-letter-names', 'Listen. Which letter is this?', 'i griega', ['Y', 'I', 'G', 'E'], 'Y', '«i griega» (or «ye») = Y.'),
            listen('2-1-8', 'alphabet-letter-names', 'Listen. Which letter is this?', 'cu', ['Q', 'K', 'C', 'U'], 'Q', '«cu» = Q (always followed by u: que, qui).'),
          ],
        }),
        g({
          id: 'u1-s2-g1',
          titleEs: 'El alfabeto',
          titleEn: 'The Spanish alphabet (27 letters)',
          explanation: [
            'Letter names are feminine: la a, la be, la eñe…',
            'Tricky names for English speakers: H = hache, J = jota, Ñ = eñe, Q = cu, R = erre, V = uve, W = uve doble, X = equis, Y = i griega / ye, Z = zeta.',
            'Also watch the vowels: E is said “eh” and I is said “ee” — the opposite of how English speakers often guess.',
          ],
          table: {
            headers: ['Letter', 'Name', 'Letter', 'Name', 'Letter', 'Name'],
            rows: [
              ['A', 'a', 'J', 'jota', 'R', 'erre'],
              ['B', 'be', 'K', 'ka', 'S', 'ese'],
              ['C', 'ce', 'L', 'ele', 'T', 'te'],
              ['D', 'de', 'M', 'eme', 'U', 'u'],
              ['E', 'e', 'N', 'ene', 'V', 'uve'],
              ['F', 'efe', 'Ñ', 'eñe', 'W', 'uve doble'],
              ['G', 'ge', 'O', 'o', 'X', 'equis'],
              ['H', 'hache', 'P', 'pe', 'Y', 'i griega / ye'],
              ['I', 'i', 'Q', 'cu', 'Z', 'zeta'],
            ],
          },
          examples: [
            { es: 'a, be, ce, de, e, efe, ge, hache, i', en: 'A – I' },
            { es: 'jota, ka, ele, eme, ene, eñe, o, pe, cu', en: 'J – Q' },
            { es: 'erre, ese, te, u, uve, uve doble, equis, i griega, zeta', en: 'R – Z' },
          ],
        }),
        ex({
          id: 'u1-s2-e1-1',
          number: '1.1',
          instructionEs: 'Escucha de nuevo y completa el nombre de las letras que faltan.',
          instructionEn: 'Listen again and write the names of the missing letters.',
          skills: ['listening', 'writing'],
          explanation:
            'The book prints only some names (a, ce, efe, hache, jota, ele, eme, eñe, cu, erre, uve, uve doble, equis, i griega/ye, zeta). Write the other twelve. Most consonants are the letter + e (be, de, ge, pe, te) or e + letter (ele, eme, ene, ese).',
          answerKey: ['B be', 'D de', 'E e', 'G ge', 'I i', 'K ka', 'N ene', 'O o', 'P pe', 'S ese', 'T te', 'U u'],
          items: [
            fill('2-11-1', 'orthography', 'alphabet-letter-names', 'Letter B is called _____.', 'be', 'B = be (like the “be” in “bed”).'),
            fill('2-11-2', 'orthography', 'alphabet-letter-names', 'Letter D is called _____.', 'de', 'D = de.'),
            fill('2-11-3', 'orthography', 'alphabet-letter-names', 'Letter E is called _____.', 'e', 'E = e (sounds “eh”).'),
            fill('2-11-4', 'orthography', 'alphabet-letter-names', 'Letter G is called _____.', 'ge', 'G = ge (sounds like “he” with a throaty h).'),
            fill('2-11-5', 'orthography', 'alphabet-letter-names', 'Letter I is called _____.', 'i', 'I = i (sounds “ee”).'),
            fill('2-11-6', 'orthography', 'alphabet-letter-names', 'Letter K is called _____.', 'ka', 'K = ka (rare in Spanish words: kilo, Kate).'),
            fill('2-11-7', 'orthography', 'alphabet-letter-names', 'Letter N is called _____.', 'ene', 'N = ene. Don’t confuse with Ñ = eñe.'),
            fill('2-11-8', 'orthography', 'alphabet-letter-names', 'Letter O is called _____.', 'o', 'O = o.'),
            fill('2-11-9', 'orthography', 'alphabet-letter-names', 'Letter P is called _____.', 'pe', 'P = pe.'),
            fill('2-11-10', 'orthography', 'alphabet-letter-names', 'Letter S is called _____.', 'ese', 'S = ese.'),
            fill('2-11-11', 'orthography', 'alphabet-letter-names', 'Letter T is called _____.', 'te', 'T = te.'),
            fill('2-11-12', 'orthography', 'alphabet-letter-names', 'Letter U is called _____.', 'u', 'U = u (sounds “oo”).'),
          ],
        }),
        ex({
          id: 'u1-s2-e2',
          number: '2',
          instructionEs: 'Clasificad estos nombres en la columna correcta.',
          instructionEn: 'Sort these names into the correct column: Nombres (first names) or Apellidos (surnames). López, Miguel, Beatriz, Silvia, Santos, Navarro, Alba, Fernández.',
          skills: ['vocab'],
          explanation:
            'Many Spanish surnames end in -ez (Fernández, López, Martínez, González…), which originally meant “son of”. First names are usually clearly male (-o: Miguel, Mateo) or female (-a, -iz: Silvia, Alba, Beatriz).',
          answerKey: ['Nombres: Silvia, Miguel, Beatriz, Alba', 'Apellidos: Santos, López, Navarro, Fernández'],
          items: [
            mc('2-2-1', 'vocab', 'nombres-vs-apellidos', 'López', ['Nombre (first name)', 'Apellido (surname)'], 'Apellido (surname)', 'López is a surname (ending -ez = “son of Lope”).'),
            mc('2-2-2', 'vocab', 'nombres-vs-apellidos', 'Miguel', ['Nombre (first name)', 'Apellido (surname)'], 'Nombre (first name)', 'Miguel (Michael) is a first name.'),
            mc('2-2-3', 'vocab', 'nombres-vs-apellidos', 'Beatriz', ['Nombre (first name)', 'Apellido (surname)'], 'Nombre (first name)', 'Beatriz is a female first name.'),
            mc('2-2-4', 'vocab', 'nombres-vs-apellidos', 'Navarro', ['Nombre (first name)', 'Apellido (surname)'], 'Apellido (surname)', 'Navarro is a surname (originally “from Navarre”).'),
            mc('2-2-5', 'vocab', 'nombres-vs-apellidos', 'Alba', ['Nombre (first name)', 'Apellido (surname)'], 'Nombre (first name)', 'Alba is a female first name (it means “dawn”).'),
            mc('2-2-6', 'vocab', 'nombres-vs-apellidos', 'Fernández', ['Nombre (first name)', 'Apellido (surname)'], 'Apellido (surname)', 'Fernández (“son of Fernando”) is a surname.'),
          ],
        }),
        ex({
          id: 'u1-s2-e2-1',
          number: '2.1',
          instructionEs: 'Ahora, elegid tres nombres completos y escribidlos debajo de cada foto. Hablad según el ejemplo.',
          instructionEn: 'Now choose three full names and write them under each photo. Talk following the example (ask the name, the surname and how to spell them).',
          skills: ['speaking', 'listening'],
          explanation:
            'Key questions: «¿Cómo se llama?» (first name), «¿Cómo se apellida?» (surname), «¿Cómo se escribe?» (how is it spelled?). Answer «Se escribe…» and say each letter name.',
          modelAnswer: [
            { es: '— ¿Cómo se llama?', en: '— What’s her name?' },
            { es: '— Se llama Silvia.', en: '— Her name is Silvia.' },
            { es: '— ¿Cómo se escribe?', en: '— How is it spelled?' },
            { es: '— Se escribe ese, i, ele, uve, i, a.', en: '— S, I, L, V, I, A.' },
            { es: '— ¿Cómo se apellida?', en: '— What’s her surname?' },
            { es: '— Se apellida Santos.', en: '— Her surname is Santos.' },
            { es: '— ¿Cómo se escribe?', en: '— How is it spelled?' },
            { es: '— Se escribe ese, a, ene, te, o, ese.', en: '— S, A, N, T, O, S.' },
          ],
          items: [
            listen('2-21-1', 'spelling', 'Listen to the spelling. Which name is it?', 'be, e, a, te, erre, i, zeta', ['Beatriz', 'Begoña', 'Beatrice', 'Patricia'], 'Beatriz', 'be-e-a-te-erre-i-zeta = B-E-A-T-R-I-Z.'),
            listen('2-21-2', 'spelling', 'Listen to the spelling. Which surname is it?', 'ene, a, uve, a, erre, erre, o', ['Navarro', 'Navaro', 'Nabarro', 'Romero'], 'Navarro', 'Note the double R: erre, erre.'),
            listen('2-21-3', 'spelling', 'Listen to the spelling. Which name is it?', 'eme, i, ge, u, e, ele', ['Miguel', 'Manuel', 'Migel', 'Marcel'], 'Miguel', 'eme-i-ge-u-e-ele: the u after g is silent in «gue».'),
            fill('2-21-4', 'functional', 'spelling', '— ¿Cómo se _____? — Se escribe ese, a, ene, te, o, ese.', 'escribe', '«¿Cómo se escribe?» = How is it written/spelled?'),
            fill('2-21-5', 'functional', 'spelling', '— ¿Cómo se _____? — Se apellida Santos.', 'apellida', 'apellidarse = to have the surname. «¿Cómo se apellida?» = What is his/her surname?'),
          ],
        }),
        g({
          id: 'u1-s2-g2',
          titleEs: 'Preguntar y decir el nombre y el apellido',
          titleEn: 'Asking and giving first name and surname',
          explanation: [
            'Informal: ¿Cómo te llamas? / ¿Cómo te apellidas?  — Formal: ¿Cómo se llama usted? / ¿Cómo se apellida usted?',
            'Answer: Me llamo Ana / Soy Ana. For the surname: Me apellido Santos.',
            'In many Spanish-speaking countries people have TWO surnames: the first one is the father’s (his first surname) and the second is the mother’s (her first surname). Women keep their own surnames when they marry.',
          ],
          examples: [
            { es: 'Luis Carrasco + Carmen Valera → hija: Elena Carrasco Valera', en: 'Father’s first surname + mother’s first surname' },
            { es: '¿Cómo se apellida usted? — Martín Encinar.', en: 'What is your surname? — Martín Encinar.' },
          ],
        }),
        g({
          id: 'u1-s2-g3',
          titleEs: 'Fíjate: los signos ¿? y ¡!',
          titleEn: 'Watch out: two question and exclamation marks',
          explanation: [
            'Spanish opens questions with ¿ and exclamations with ¡, and closes them with ? and ! as in English.',
            'The opening mark goes where the question actually starts, which may be in the middle of a sentence: «Hola, Inés, ¿qué tal estás?».',
          ],
          examples: [
            { es: '¿Cómo te llamas?', en: 'What’s your name?' },
            { es: '¡Hola!', en: 'Hi!' },
          ],
        }),
        ex({
          id: 'u1-s2-fijate',
          number: 'Fíjate',
          instructionEs: 'En español hay dos signos de interrogación y exclamación.',
          instructionEn: 'Practice: Spanish uses an opening and a closing question/exclamation mark.',
          skills: ['writing'],
          explanation: 'Always type both marks. On the in-app character bar you’ll find ¿ and ¡.',
          items: [
            mc('2-f-1', 'orthography', 'dual-punctuation', 'Which is written correctly?', ['¿Cómo te llamas?', 'Cómo te llamas?', '¿Cómo te llamas¿', '?Cómo te llamas?'], '¿Cómo te llamas?', 'Open with ¿ and close with ?.'),
            mc('2-f-2', 'orthography', 'dual-punctuation', 'Which is written correctly?', ['Hola, Inés, ¿qué tal estás?', '¿Hola, Inés, qué tal estás?', 'Hola, Inés, qué tal estás?', 'Hola, Inés ¿qué tal estás'], 'Hola, Inés, ¿qué tal estás?', 'The ¿ goes where the question starts, not at the beginning of the sentence.'),
            dictate('2-f-3', 'orthography', 'dual-punctuation', 'Listen and type with both exclamation marks.', '¡Hola, chicos!', '¡Hola, chicos!', 'Exclamations open with ¡ and close with !.'),
          ],
        }),
        ex({
          id: 'u1-s2-e2-2',
          number: '2.2',
          instructionEs: 'Pregunta a tus compañeros su apellido y cómo se deletrea. ¿Quién tiene el apellido con más letras? ¿Quién tiene el apellido con menos letras?',
          instructionEn: 'Ask your classmates their surname and how it is spelled. Who has the surname with the most letters? Who has the one with the fewest?',
          skills: ['speaking', 'listening'],
          explanation:
            'Use «¿Cómo te apellidas?» and «¿Cómo se escribe?» / «¿Cómo se deletrea?». Listen to the letters and write them down. Below: practise understanding spelled surnames.',
          modelAnswer: [
            { es: '— ¿Cómo te apellidas?', en: '— What’s your surname?' },
            { es: '— García.', en: '— García.' },
            { es: '— ¿Cómo se deletrea?', en: '— How do you spell it?' },
            { es: '— Ge, a, erre, ce, i con tilde, a.', en: '— G, A, R, C, Í (with accent), A.' },
          ],
          items: [
            dictate('2-22-1', 'orthography', 'spelling', 'Listen to the spelled surname and type it (no accent needed).', 'ge, a, erre, ce, i, a', 'Garcia', 'ge-a-erre-ce-i-a = García (written with an accent on the í).', { acceptedAnswers: ['García'] }),
            dictate('2-22-2', 'orthography', 'spelling', 'Listen to the spelled surname and type it.', 'ese, a, ene, te, o, ese', 'Santos', 'ese-a-ene-te-o-ese = Santos.'),
            dictate('2-22-3', 'orthography', 'spelling', 'Listen to the spelled surname and type it (no accent needed).', 'ele, o, pe, e, zeta', 'Lopez', 'ele-o-pe-e-zeta = López.', { acceptedAnswers: ['López'] }),
            mc('2-22-4', 'vocab', 'spelling', 'Which surname has the MOST letters?', ['Fernández', 'López', 'Santos', 'Navarro'], 'Fernández', 'Fernández has 9 letters (Navarro 7, Santos 6, López 5).'),
          ],
        }),
        ex({
          id: 'u1-s2-e2-3',
          number: '2.3',
          instructionEs: 'Buscad más nombres y apellidos en español. Elegid un nombre para cada uno y presentaos al resto de la clase con la nueva identidad.',
          instructionEn: 'Look for more Spanish first names and surnames. Choose a name for each of you and introduce yourselves to the class with your new identity.',
          skills: ['speaking'],
          explanation:
            'Pick a Spanish identity: a first name + two surnames. Common first names: Lucía, María, Carmen, Laura, Pablo, Javier, Carlos, David. Common surnames: García, Martínez, Rodríguez, González, Sánchez, Pérez, Gómez, Ruiz.',
          modelAnswer: [
            { es: 'Hola, me llamo Lucía Martínez Gómez.', en: 'Hi, my name is Lucía Martínez Gómez.' },
            { es: 'Mi primer apellido es Martínez y mi segundo apellido es Gómez.', en: 'My first surname is Martínez and my second surname is Gómez.' },
          ],
          items: [
            tiles('2-23-1', 'functional', 'presentarse', 'Introduce your new identity: “Hi, my name is Lucía Martínez Gómez.”', 'Hola, me llamo Lucía Martínez Gómez.', 'Name + first surname (father’s) + second surname (mother’s).'),
            mc('2-23-2', 'reading', 'double-surname-culture', 'Lucía’s father is Pablo Martínez Ruiz and her mother is Carmen Gómez Pérez. What is Lucía’s full name?', ['Lucía Martínez Gómez', 'Lucía Ruiz Pérez', 'Lucía Gómez Martínez', 'Lucía Martínez Ruiz'], 'Lucía Martínez Gómez', 'Father’s first surname (Martínez) + mother’s first surname (Gómez).'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 3. UNA VUELTA AL MUNDO                                                 */
    /* ===================================================================== */
    {
      id: 'u1-s3',
      number: '3',
      titleEs: 'Una vuelta al mundo',
      titleEn: 'A trip around the world',
      pages: 'pp. 12–14',
      intro:
        'Countries and continents, nationality adjectives (masculine/feminine, singular/plural), the full verb ser, its uses, and words to describe how you feel.',
      blocks: [
        ex({
          id: 'u1-s3-e1',
          number: '1',
          instructionEs:
            'Hoy es el primer día de clase de español para Said, un chico marroquí. Formad parejas y ayudadle a escribir los nombres de los países escritos en el mapa en la columna correspondiente. Pregunta a tu profesor el nombre de otros países que quieres saber y anótalos.',
          instructionEn:
            'It’s Said’s first day of Spanish class (he’s a Moroccan boy). In pairs, help him write the countries on the map in the right continent column. Ask your teacher the names of other countries you want to know and write them down.',
          skills: ['vocab'],
          explanation:
            'Examples given: Sudáfrica (África), Brasil (América), China (Asia), Francia (Europa), Nueva Zelanda (Oceanía). Place the rest: Rusia, Bélgica, Alemania, Estados Unidos, Portugal, Italia, España, Cuba, Japón, Mauritania, Egipto, México, India, Australia, Argentina.',
          answerKey: [
            'África: Sudáfrica, Mauritania, Egipto',
            'América: Brasil, Estados Unidos, Cuba, México, Argentina',
            'Asia: China, Japón, India',
            'Europa: Francia, Rusia, Bélgica, Alemania, Portugal, Italia, España',
            'Oceanía: Nueva Zelanda, Australia',
          ],
          items: [
            ['Rusia', 'Europa', 'Rusia spans Europe and Asia; its capital Moscow is in Europe, which is how the book classifies it.'],
            ['Bélgica', 'Europa', 'Bélgica = Belgium.'],
            ['Alemania', 'Europa', 'Alemania = Germany.'],
            ['Estados Unidos', 'América', 'Estados Unidos = United States. In Spanish, “América” is one continent.'],
            ['Portugal', 'Europa', 'Portugal, Spain’s neighbour.'],
            ['Italia', 'Europa', 'Italia = Italy.'],
            ['España', 'Europa', 'España = Spain.'],
            ['Cuba', 'América', 'Cuba, a Caribbean island.'],
            ['Japón', 'Asia', 'Japón = Japan (accent on ó).'],
            ['Mauritania', 'África', 'Mauritania, in north-west Africa.'],
            ['Egipto', 'África', 'Egipto = Egypt.'],
            ['México', 'América', 'México = Mexico.'],
            ['India', 'Asia', 'India.'],
            ['Australia', 'Oceanía', 'Australia.'],
            ['Argentina', 'América', 'Argentina.'],
          ].map(([country, cont, why], i) =>
            mc(`3-1-${i + 1}`, 'vocab', 'world-continents', `On which continent is «${country}»?`, CONTINENTS, cont, why)
          ),
        }),
        ex({
          id: 'u1-s3-e1-1',
          number: '1.1',
          instructionEs: 'Ahora completad el cuadro con las nacionalidades de los países de la tabla.',
          instructionEn: 'Now complete the chart with the nationalities of the countries in the table (masculine singular, feminine singular, masculine plural, feminine plural).',
          skills: ['grammar', 'writing'],
          explanation:
            'Patterns: -o → -a → -os → -as (argentino); consonant → add -a (español/española, alemán/alemana — the accent disappears); -a or -e → same for both genders, just add -s (belga, estadounidense).',
          answerKey: [
            'alemán · alemana · alemanes · alemanas',
            'argentino · argentina · argentinos · argentinas',
            'belga · belga · belgas · belgas',
            'brasileño · brasileña · brasileños · brasileñas',
            'chino · china · chinos · chinas',
            'colombiano · colombiana · colombianos · colombianas',
            'español · española · españoles · españolas',
            'estadounidense · estadounidense · estadounidenses · estadounidenses',
            'italiano · italiana · italianos · italianas',
            'japonés · japonesa · japoneses · japonesas',
          ],
          items: [
            fill('3-11-1', 'grammar', 'nationality-agreement', 'Alemania — feminine plural: _____', 'alemanas', 'alemán → alemanas (accent drops when a syllable is added).', { isTrap: true }),
            fill('3-11-2', 'grammar', 'nationality-agreement', 'Argentina — feminine singular: _____', 'argentina', '-o → -a.'),
            fill('3-11-3', 'grammar', 'nationality-agreement', 'Argentina — masculine plural: _____', 'argentinos', '-o → -os.'),
            fill('3-11-4', 'grammar', 'nationality-invariable', 'Bélgica — masculine singular: _____', 'belga', 'belga ends in -a for BOTH genders (never “belgo”).', { isTrap: true }),
            fill('3-11-5', 'grammar', 'nationality-invariable', 'Bélgica — feminine plural: _____', 'belgas', 'Just add -s.'),
            fill('3-11-6', 'grammar', 'nationality-agreement', 'Brasil — masculine singular: _____', 'brasileño', 'brasileña → brasileño.'),
            fill('3-11-7', 'grammar', 'nationality-agreement', 'Brasil — feminine plural: _____', 'brasileñas', '-a → -as.'),
            fill('3-11-8', 'grammar', 'nationality-agreement', 'China — masculine singular: _____', 'chino', 'china → chino.'),
            fill('3-11-9', 'grammar', 'nationality-agreement', 'China — masculine plural: _____', 'chinos', '-o → -os.'),
            fill('3-11-10', 'grammar', 'nationality-agreement', 'Colombia — masculine plural: _____', 'colombianos', '-o → -os.'),
            fill('3-11-11', 'grammar', 'nationality-agreement', 'Colombia — feminine plural: _____', 'colombianas', '-a → -as.'),
            fill('3-11-12', 'grammar', 'nationality-agreement', 'España — feminine singular: _____', 'española', 'Consonant + -a: español → española.'),
            fill('3-11-13', 'grammar', 'nationality-agreement', 'España — masculine plural: _____', 'españoles', 'Ends in a consonant → add -es.'),
            fill('3-11-14', 'grammar', 'nationality-invariable', 'Estados Unidos — masculine plural: _____', 'estadounidenses', 'Ends in -e → add -s.'),
            fill('3-11-15', 'grammar', 'nationality-invariable', 'Estados Unidos — feminine plural: _____', 'estadounidenses', 'Same form for both genders.'),
            fill('3-11-16', 'grammar', 'nationality-agreement', 'Italia — feminine singular: _____', 'italiana', '-o → -a.'),
            fill('3-11-17', 'grammar', 'nationality-agreement', 'Italia — feminine plural: _____', 'italianas', '-a → -as.'),
            fill('3-11-18', 'grammar', 'nationality-accent-drop', 'Japón — masculine singular: _____', 'japonés', 'Masculine singular keeps the accent: japonés.', { isTrap: true }),
            fill('3-11-19', 'grammar', 'nationality-accent-drop', 'Japón — masculine plural: _____', 'japoneses', 'Accent drops: japoneses.', { isTrap: true }),
            fill('3-11-20', 'grammar', 'nationality-agreement', 'Alemania — the form missing from “alemán, alemana, alemanes, ___”: _____', 'alemanas', 'The four forms: alemán, alemana, alemanes, alemanas.'),
          ],
        }),
        g({
          id: 'u1-s3-g1',
          titleEs: 'Las nacionalidades',
          titleEn: 'Nationalities',
          explanation: [
            'Normally the masculine ends in -o or -és and the feminine in -a or -esa: argentino/argentina, cubano/cubana, italiano/italiana, inglés/inglesa, francés/francesa, portugués/portuguesa.',
            'Some have their own feminine: alemán/alemana, español/española, brasileño/brasileña.',
            'Some are invariable (same for men and women): estadounidense, belga (also marroquí).',
            'Plural: vowel → add -s (argentinos, belgas); consonant → add -es (españoles, alemanes, japoneses).',
            'Nationalities and languages are written in lower case: Soy español, hablo inglés.',
          ],
          table: {
            headers: ['Pattern', 'Masc. sing.', 'Fem. sing.', 'Masc. pl.', 'Fem. pl.'],
            rows: [
              ['-o / -a', 'argentino', 'argentina', 'argentinos', 'argentinas'],
              ['-és / -esa', 'francés', 'francesa', 'franceses', 'francesas'],
              ['-án / -ana', 'alemán', 'alemana', 'alemanes', 'alemanas'],
              ['-ol / -ola', 'español', 'española', 'españoles', 'españolas'],
              ['invariable -a', 'belga', 'belga', 'belgas', 'belgas'],
              ['invariable -e', 'estadounidense', 'estadounidense', 'estadounidenses', 'estadounidenses'],
            ],
          },
          tips: ['The written accent on -és / -án disappears in every other form: inglés → inglesa, ingleses; alemán → alemana, alemanes.'],
        }),
        ex({
          id: 'u1-s3-e2',
          number: '2',
          instructionEs: '¿De dónde eres? Completad las frases con el verbo y la nacionalidad adecuados.',
          instructionEn: 'Where are you from? Complete the sentences with the right form of ser (es, somos, soy, sois, eres, son) and the right nationality.',
          skills: ['grammar', 'writing'],
          explanation:
            'Each picture gives two sentences: «ser + de + country» (origin) and «ser + nationality» (no «de»). Make the nationality agree with the people: one woman → -a; several → plural.',
          answerKey: [
            '1 Yo soy de Cuba. Yo soy cubano.',
            '2 Tú eres de Japón. Tú eres japonesa.',
            '3 Ella es de España. Ella es española.',
            '4 Nosotros somos de Estados Unidos. Nosotros somos estadounidenses.',
            '5 Vosotras sois de Francia. Vosotras sois francesas.',
            '6 Ellos son de Egipto. Ellos son egipcios.',
          ],
          items: [
            fill('3-2-1', 'grammar', 'ser-nationality', 'A young man holding a map of Cuba: «Yo soy de Cuba. Yo _____.» (verb + nationality)', 'soy cubano', 'yo → soy; a man from Cuba → cubano.'),
            fill('3-2-2', 'grammar', 'ser-conjugation', 'A man points at a woman holding a map of Japan: «Tú _____ de Japón.»', 'eres', 'tú → eres.'),
            fill('3-2-3', 'grammar', 'ser-nationality', '«Tú eres de Japón. Tú _____.» (she is a woman — verb + nationality)', 'eres japonesa', 'japonés → japonesa (no accent in the feminine).', { isTrap: true }),
            fill('3-2-4', 'grammar', 'ser-conjugation', 'A man points at a woman holding a map of Spain: «Ella _____ de España.»', 'es', 'ella → es.'),
            fill('3-2-5', 'grammar', 'ser-nationality', '«Ella es de España. Ella _____.» (verb + nationality)', 'es española', 'español → española.'),
            fill('3-2-6', 'grammar', 'ser-conjugation', 'A man and a woman with a map of the USA: «Nosotros _____ de Estados Unidos.»', 'somos', 'nosotros → somos.'),
            fill('3-2-7', 'grammar', 'ser-nationality', '«Nosotros somos de Estados Unidos. Nosotros _____.» (verb + nationality)', 'somos estadounidenses', 'estadounidense is invariable; plural → estadounidenses.'),
            fill('3-2-8', 'grammar', 'ser-conjugation', 'A man talks to two women with a map of France: «Vosotras _____ de Francia.»', 'sois', 'vosotras → sois (no accent).', { isTrap: true }),
            fill('3-2-9', 'grammar', 'ser-nationality', '«Vosotras sois de Francia. Vosotras _____.» (verb + nationality)', 'sois francesas', 'francés → francesas (feminine plural, no accent).', { isTrap: true }),
            fill('3-2-10', 'grammar', 'ser-conjugation', 'A woman points at two men with a map of Egypt: «Ellos _____ de Egipto.»', 'son', 'ellos → son.'),
            fill('3-2-11', 'grammar', 'ser-nationality', '«Ellos son de Egipto. Ellos _____.» (verb + nationality)', 'son egipcios', 'egipcio → egipcios (masculine plural).'),
          ],
        }),
        ex({
          id: 'u1-s3-e3',
          number: '3',
          instructionEs: 'Fíjate en la conjugación del verbo ser, y comprueba las respuestas anteriores.',
          instructionEn: 'Look at the conjugation of ser and check your previous answers.',
          skills: ['grammar'],
          explanation: 'Ser is completely irregular — memorise the six forms. Fill in the table below.',
          items: [
            {
              id: 'u1-b-3-3-1',
              unit: 1,
              type: 'conjugation-grid',
              category: 'grammar',
              ruleTag: 'ser-conjugation',
              prompt: 'Complete the present tense of «ser».',
              answer: 'soy, eres, es, somos, sois, son',
              explanation: 'soy, eres, es, somos, sois, son. Usted → es; ustedes → son.',
              conjugation: {
                infinitive: 'ser',
                meaning: 'to be',
                stemChange: 'irregular',
                forms: { yo: 'soy', tu: 'eres', el: 'es', nosotros: 'somos', vosotros: 'sois', ellos: 'son' },
                targetPronouns: ['yo', 'tu', 'el', 'nosotros', 'vosotros', 'ellos'],
              },
              isTrap: true,
            },
          ],
        }),
        g({
          id: 'u1-s3-g2',
          titleEs: 'Presente de indicativo del verbo ser',
          titleEn: 'Present tense of ser (to be)',
          explanation: ['Ser is irregular. Usted shares the él/ella form (es) and ustedes the ellos/ellas form (son).'],
          table: {
            headers: ['Pronoun', 'ser', 'Example'],
            rows: [
              ['yo', 'soy', 'Soy cubano.'],
              ['tú', 'eres', 'Eres japonesa.'],
              ['él / ella / usted', 'es', 'Es española.'],
              ['nosotros / nosotras', 'somos', 'Somos estadounidenses.'],
              ['vosotros / vosotras', 'sois', 'Sois francesas.'],
              ['ellos / ellas / ustedes', 'son', 'Son egipcios.'],
            ],
          },
        }),
        ex({
          id: 'u1-s3-e3-1',
          number: '3.1',
          instructionEs: 'Leed los usos del verbo ser, observad los ejemplos y completad.',
          instructionEn: 'Read the uses of ser, look at the examples and complete [1]–[3] with: nombre del país/ciudad, nombre de persona, nacionalidad/origen.',
          skills: ['grammar'],
          explanation:
            'Look at what comes after ser in each example: a person’s name → identifying; an adjective of nationality → nationality; «de» + place → origin.',
          answerKey: ['[1] nombre de persona', '[2] nacionalidad/origen', '[3] nombre del país/ciudad'],
          items: [
            mc('3-31-1', 'grammar', 'ser-uses', 'To identify: Ser + [1] … (Soy Miriam Rubio. Es el señor Julio García. Somos Mario y Malena.)', ['nombre de persona', 'nacionalidad/origen', 'nombre del país/ciudad'], 'nombre de persona', 'After ser comes a person’s name → identifying someone.'),
            mc('3-31-2', 'grammar', 'ser-uses', 'Nationality/origin: Ser + [2] … (Soy mexicana. Eres catalán.)', ['nombre de persona', 'nacionalidad/origen', 'nombre del país/ciudad'], 'nacionalidad/origen', 'After ser comes a nationality adjective — no «de».'),
            mc('3-31-3', 'grammar', 'ser-uses', 'Origin: Ser + de + [3] … (Soy de Guanajuato, México.)', ['nombre de persona', 'nacionalidad/origen', 'nombre del país/ciudad'], 'nombre del país/ciudad', '«de» + the name of a country or city.'),
            mc('3-31-4', 'grammar', 'ser-uses', 'Which sentence is WRONG?', ['Soy de mexicana.', 'Soy mexicana.', 'Soy de México.', 'Soy Miriam.'], 'Soy de mexicana.', 'Never put «de» before a nationality.', { isTrap: true }),
          ],
        }),
        g({
          id: 'u1-s3-g3',
          titleEs: 'Usos del verbo ser',
          titleEn: 'Uses of ser',
          explanation: [
            '1. To identify: ser + person’s name — Soy Miriam Rubio. Es el señor Julio García. Somos Mario y Malena.',
            '2. To say nationality: ser + nationality — Soy mexicana. Eres catalán.',
            '3. To say origin: ser + de + country/city — Soy de Guanajuato, México.',
          ],
          tips: ['Titles take the article when you talk ABOUT someone: «Es el señor García» — but not when you talk TO them: «Buenos días, señor García».'],
        }),
        ex({
          id: 'u1-s3-e4',
          number: '4',
          instructionEs: 'Sensaciones. ¿Cómo te sientes con el español?',
          instructionEn: 'Feelings. How do you feel about Spanish? (nervioso/a, aburrido/a, contento/a, feliz, tranquilo/a)',
          skills: ['vocab', 'speaking'],
          explanation:
            'These adjectives agree with the person: -o for a man, -a for a woman (feliz doesn’t change). To say how you feel, use «Estoy + adjective» (estar is studied later in the course).',
          modelAnswer: [
            { es: 'Estoy contento, pero un poco nervioso.', en: 'I’m happy, but a little nervous. (man)' },
            { es: 'Estoy tranquila y feliz.', en: 'I’m calm and happy. (woman)' },
          ],
          items: [
            mc('3-4-1', 'vocab', 'sensaciones-vocab', 'Photo 1: a woman bites her nails and looks worried. How does she feel?', ['nerviosa', 'aburrida', 'contenta', 'tranquila'], 'nerviosa', 'nervioso/a = nervous.'),
            mc('3-4-2', 'vocab', 'sensaciones-vocab', 'Photo 2: a young man rests his head on his hands, eyes rolling. How does he feel?', ['aburrido', 'nervioso', 'feliz', 'tranquilo'], 'aburrido', 'aburrido/a = bored.'),
            mc('3-4-3', 'vocab', 'sensaciones-vocab', 'Photo 3: a smiling girl gives a thumbs up. How does she feel?', ['contenta, feliz', 'aburrida', 'nerviosa', 'tranquilo'], 'contenta, feliz', 'contento/a or feliz = happy.'),
            mc('3-4-4', 'vocab', 'sensaciones-vocab', 'Photo 4: a man with folded hands looks serene. How does he feel?', ['tranquilo', 'nervioso', 'aburrida', 'contenta'], 'tranquilo', 'tranquilo/a = calm.'),
            mc('3-4-5', 'vocab', 'sensaciones-vocab', 'Which adjective is the same for men and women?', ['feliz', 'contento', 'nervioso', 'tranquilo'], 'feliz', 'feliz is invariable in gender (plural: felices).'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 4. PRESENTACIONES, SALUDOS Y DESPEDIDAS                                */
    /* ===================================================================== */
    {
      id: 'u1-s4',
      number: '4',
      titleEs: 'Presentaciones, saludos y despedidas',
      titleEn: 'Introductions, greetings and goodbyes',
      pages: 'pp. 14–16',
      intro:
        'Formal vs informal: when to use tú or usted, how to introduce other people, how to respond, how to say goodbye, and the written abbreviations Sr., Sra., Dr., Prof.',
      blocks: [
        ex({
          id: 'u1-s4-e1',
          number: '1',
          instructionEs: 'Observa las fotografías, lee los diálogos y clasifícalos en formal o informal.',
          instructionEn: 'Look at the photos, read the dialogues and classify them as formal or informal.',
          skills: ['reading'],
          context: DIALOGUES_4_1,
          contextTitle: 'Los cuatro diálogos',
          explanation:
            'Look at the verbs and pronouns: tú/vosotros forms (estás, ¿y tú?, ¿y vosotros?, mira) = informal. Usted/ustedes forms (está usted, miren, les presento, están) = formal. Also the people: friends and young people vs a grandmother and school directors.',
          answerKey: ['Diálogo 1 informal', 'Diálogo 2 formal', 'Diálogo 3 formal', 'Diálogo 4 informal'],
          items: [
            mc('4-1-1', 'functional', 'formal-vs-informal-register', 'Diálogo 1: «Hola, Inés, ¿qué tal estás? — Muy bien, gracias. ¿Y tú? ¿Cómo estás?»', [FORMAL, INFORMAL], INFORMAL, '«estás» and «¿Y tú?» are tú forms → informal (two friends).', { passage: DIALOGUES_4_1 }),
            mc('4-1-2', 'functional', 'formal-vs-informal-register', 'Diálogo 2: «Buenos días, es usted la abuela de Marga, ¿verdad? … ¿Cómo está usted?»', [FORMAL, INFORMAL], FORMAL, '«usted», «es», «está» → formal (talking to an older person she doesn’t know).'),
            mc('4-1-3', 'functional', 'formal-vs-informal-register', 'Diálogo 3: «Miren, les presento a Claudia… — Hola, buenas tardes, mucho gusto, ¿cómo están?»', [FORMAL, INFORMAL], FORMAL, '«Miren», «les presento», «están» are ustedes forms → formal (the school directors).'),
            mc('4-1-4', 'functional', 'formal-vs-informal-register', 'Diálogo 4: «¡Hola, chicos! ¿Qué tal? — ¡Hola! ¡Muy bien! ¿Y vosotros?»', [FORMAL, INFORMAL], INFORMAL, '«chicos», «¿Qué tal?», «vosotros» → informal (group of young friends).'),
          ],
        }),
        ex({
          id: 'u1-s4-e1-1',
          number: '1.1',
          instructionEs: '¿En qué te has fijado para hacer la clasificación?',
          instructionEn: 'What did you pay attention to in order to classify them?',
          skills: ['grammar'],
          explanation:
            'The key clue is the verb form: usted/ustedes always take the 3rd-person verb (está, están, es, son), while tú/vosotros take 2nd-person forms (estás, sois…). Read the box below.',
          items: [
            mc('4-11-1', 'grammar', 'usted-third-person', 'Which verb form goes with «usted»?', ['¿Cómo está usted?', '¿Cómo estás usted?', '¿Cómo estáis usted?', '¿Cómo están usted?'], '¿Cómo está usted?', 'usted = 3rd-person singular (same as él/ella).', { isTrap: true }),
            mc('4-11-2', 'grammar', 'usted-third-person', 'Which sentence is correct?', ['Ustedes son la señora García y el señor Valbuena, ¿verdad?', 'Ustedes sois la señora García y el señor Valbuena, ¿verdad?', 'Ustedes eres la señora García, ¿verdad?', 'Vosotros son los directores, ¿verdad?'], 'Ustedes son la señora García y el señor Valbuena, ¿verdad?', 'ustedes = 3rd-person plural → son.', { isTrap: true }),
            mc('4-11-3', 'functional', 'tu-vs-usted', 'In Spain, who do you normally address with «usted»?', ['older people, strangers and in formal situations', 'friends and family', 'children', 'classmates'], 'older people, strangers and in formal situations', 'tú/vosotros for friends and family; usted/ustedes for older people, strangers, formal situations.'),
          ],
        }),
        g({
          id: 'u1-s4-g1',
          titleEs: 'Las formas de tratamiento',
          titleEn: 'Forms of address (tú vs usted)',
          explanation: [
            'In Peninsular Spanish, tú and vosotros/as are informal: used with friends and family.',
            'Usted and ustedes are used with older people, strangers or in more formal situations.',
            'Usted and ustedes take the verb in the 3rd person: ¿Usted es la abuela de Ana? / Ustedes son la señora García y el señor Valbuena, ¿verdad?',
          ],
          tips: ['Spain uses tú more readily than Latin America — even with shop assistants or a new colleague. When in doubt with an older person, start with usted.'],
        }),
        ex({
          id: 'u1-s4-e1-2',
          number: '1.2',
          instructionEs: 'Completad la información con las frases en negrita de los diálogos anteriores.',
          instructionEn: 'Complete the table with the bold phrases from the dialogues (¿Cómo estás?, ¿Qué tal?, Yo soy, Buenos días, mucho gusto).',
          skills: ['grammar', 'writing'],
          context: DIALOGUES_4_1,
          contextTitle: 'Los cuatro diálogos',
          explanation:
            'Informal greeting: «Hola, ¿qué tal estás? / ¿cómo estás? / ¿qué tal?». Formal greeting: «Buenos días, ¿qué tal está usted?». Responding to a formal introduction: «Encantado/a», «¿Cómo está?», «Mucho gusto».',
          answerKey: ['[1] ¿cómo estás?', '[2] ¿qué tal?', '[3] soy', '[4] Buenos días', '[5] Mucho gusto'],
          items: [
            fill('4-12-1', 'functional', 'greetings-table', 'Informal greeting: «Hola, ¿qué tal estás? / Hola, ¿_____ estás?»', 'cómo', '«¿Cómo estás?» (Diálogo 1).', { acceptedAnswers: ['como'] }),
            fill('4-12-2', 'functional', 'greetings-table', 'Informal greeting (Diálogo 4): «Hola, ¿qué _____?»', 'tal', '«¿Qué tal?» — the shortest informal greeting.'),
            fill('4-12-3', 'functional', 'greetings-table', 'Informal introduction: «Hola, _____ / me llamo Mercedes.»', 'soy', '«Yo soy Mercedes» (Diálogo 2) → soy.'),
            fill('4-12-4', 'functional', 'greetings-table', 'Formal greeting: «_____ _____, ¿qué tal está usted?» (good morning)', 'Buenos días', '«Buenos días» (Diálogo 2).', { acceptedAnswers: ['buenos dias'] }),
            fill('4-12-5', 'functional', 'greetings-table', 'Formal response to an introduction: «Encantado/a. / ¿Cómo está? / _____ _____.»', 'Mucho gusto', '«Mucho gusto» (Diálogo 3) = nice to meet you.'),
          ],
        }),
        g({
          id: 'u1-s4-g2',
          titleEs: 'Saludos, presentaciones y despedidas',
          titleEn: 'Greetings, introductions and goodbyes',
          explanation: [
            'Greeting and introducing yourself — informal: Hola, ¿qué tal estás? / ¿cómo estás? / ¿qué tal? · Hola, soy / me llamo Mercedes. Formal: Buenos días / Buenas tardes / Buenas noches, ¿qué tal está usted? / ¿cómo está usted? · Buenos días, soy / me llamo Claudia.',
            'Introducing someone — informal: Mira, este es el señor Valbuena. / Mira, estos son los señores García y el señor Valbuena. Formal: Mire, le presento a la señora García. / Miren, les presento a Claudia.',
            'Responding to an introduction — informal: Hola, ¿qué tal? Formal: Encantado/a. / ¿Cómo está? / Mucho gusto.',
            'Saying goodbye (same in both registers): Adiós. / Hasta luego / mañana / pronto.',
          ],
          table: {
            headers: ['Function', 'Informal', 'Formal'],
            rows: [
              ['Greet', 'Hola, ¿qué tal (estás)? / ¿cómo estás?', 'Buenos días / Buenas tardes, ¿cómo está usted?'],
              ['Introduce yourself', 'Hola, soy / me llamo Mercedes.', 'Buenos días, soy / me llamo Claudia.'],
              ['Introduce someone', 'Mira, este es… / estos son…', 'Mire, le presento a… / Miren, les presento a…'],
              ['Respond', 'Hola, ¿qué tal?', 'Encantado/a. / ¿Cómo está? / Mucho gusto.'],
              ['Say goodbye', 'Adiós. / Hasta luego.', 'Adiós. / Hasta mañana / pronto.'],
            ],
          },
          tips: [
            'mira (tú) → mire (usted) → miren (ustedes). le presento (to usted) → les presento (to ustedes).',
            'encantado if YOU are a man, encantada if YOU are a woman.',
          ],
        }),
        ex({
          id: 'u1-s4-e2',
          number: '2',
          instructionEs: 'Lee y completa los textos con las abreviaturas.',
          instructionEn: 'Read and complete the texts (a business card, a university card and a wedding invitation) with the abbreviations.',
          skills: ['reading', 'writing'],
          context:
            'Tarjeta 1: ___ Julián Sánchez Mateos — Jefe de Servicio de Odontología, Hospital Clínico Universitario.\n\nTarjeta 2: ___ Marta Martín Encinar — ___ titular, Departamento de lenguas extranjeras, Universidad de Salamanca.\n\nInvitación: Luis Carrasco Peláez y Carmen Valera Cruz / Martín Crespo Porras y Mercedes Castro Ramiro les invitan al enlace de sus hijos Elena y Enrique, el próximo 12 de julio en la iglesia de San Martín de Madrid. Se ruega confirmación. ___ Carrasco Valera (Tel. 619 234 523) · ___ Crespo Castro (Tel. 626 132 413).',
          contextTitle: 'Tarjetas e invitación',
          explanation:
            'A head of a hospital department is a doctor → Dr. A woman who is a tenured university professor → Dra. (or Sra.) and Profa. A married couple signing together → Sres. (señores).',
          answerKey: ['Tarjeta 1: Dr.', 'Tarjeta 2: Dra. (or Sra.) … Profa. titular', 'Invitación: Sres. Carrasco Valera · Sres. Crespo Castro'],
          items: [
            fill('4-2-1', 'orthography', 'abbreviations-titles', 'Card 1: «_____ Julián Sánchez Mateos, Jefe de Servicio de Odontología» (a male doctor)', 'Dr.', 'doctor → Dr. (capital + full stop).'),
            fill('4-2-2', 'orthography', 'abbreviations-titles', 'Card 2: «_____ Marta Martín Encinar» (a woman with a doctorate)', 'Dra.', 'doctora → Dra. «Sra.» would also be possible.', { acceptedAnswers: ['Sra.'] }),
            fill('4-2-3', 'orthography', 'abbreviations-titles', 'Card 2: «_____ titular, Departamento de lenguas extranjeras» (female professor)', 'Profa.', 'profesora → Profa.'),
            fill('4-2-4', 'orthography', 'abbreviations-titles', 'Invitation: «_____ Carrasco Valera» (Luis Carrasco and Carmen Valera, a couple)', 'Sres.', 'señores → Sres. (for a married couple).'),
            mc('4-2-5', 'reading', 'double-surname-culture', 'What are the bride Elena’s surnames? (Her parents are Luis Carrasco Peláez and Carmen Valera Cruz.)', ['Carrasco Valera', 'Peláez Cruz', 'Crespo Castro', 'Valera Carrasco'], 'Carrasco Valera', 'Father’s first surname + mother’s first surname.'),
            mc('4-2-6', 'reading', 'abbreviations-titles', 'What does «Se ruega confirmación» mean on the invitation?', ['Please confirm (RSVP)', 'Confirmed', 'No reply needed', 'Bring a gift'], 'Please confirm (RSVP)', 'A fixed formula = please let us know if you’re coming.'),
          ],
        }),
        g({
          id: 'u1-s4-g3',
          titleEs: 'Abreviaturas',
          titleEn: 'Abbreviations of titles',
          explanation: [
            'In speech we say señor and señora; in writing we can use Sr. (señor) / Sres. (señores) and Sra. (señora) / Sras. (señoras).',
            'Others: Dr. (doctor) / Dra. (doctora), Prof. (profesor) / Profa. (profesora).',
            'Abbreviations start with a capital and end with a full stop. Written in full, these words are lower case: el señor García.',
          ],
          table: {
            headers: ['Abbreviation', 'Full word', 'English'],
            rows: [
              ['Sr. / Sres.', 'señor / señores', 'Mr. / Messrs., Mr. & Mrs.'],
              ['Sra. / Sras.', 'señora / señoras', 'Mrs. / Mesdames'],
              ['Dr. / Dra.', 'doctor / doctora', 'Dr.'],
              ['Prof. / Profa.', 'profesor / profesora', 'Prof.'],
            ],
          },
        }),
        ex({
          id: 'u1-s4-e3',
          number: '3',
          instructionEs: 'Ahora, haced dos diálogos según las instrucciones, y representadlos delante de la clase.',
          instructionEn:
            'Now write two dialogues following the instructions and act them out in front of the class. A (formal): at a language school a student introduces two classmates (Klaus, a German boy, and Kate, an English girl) to the school director, Marta Jiménez; they greet each other and say goodbye. B (informal): in the street Klaus introduces Kate to two friends, Ana (Spanish) and Alejandro (Colombian); they greet each other and say goodbye.',
          skills: ['speaking', 'writing'],
          explanation:
            'Dialogue A is formal → usted: «Mire, le presento a…», «Encantado/a», «Mucho gusto», «¿Cómo está?». Dialogue B is informal → tú/vosotros: «Mira, esta es…», «Hola, ¿qué tal?». Remember nationalities agree: Klaus es alemán, Kate es inglesa, Ana es española, Alejandro es colombiano.',
          modelAnswer: [
            { es: 'A — Estudiante: Buenos días, señora Jiménez. Mire, le presento a Klaus y a Kate. Son compañeros de clase.', en: 'A — Student: Good morning, Mrs. Jiménez. Let me introduce Klaus and Kate. They’re classmates.' },
            { es: 'A — Marta Jiménez: Mucho gusto. ¿Cómo están?', en: 'A — Marta Jiménez: Nice to meet you. How are you?' },
            { es: 'A — Klaus: Encantado. Soy alemán, de Berlín.', en: 'A — Klaus: Delighted. I’m German, from Berlin.' },
            { es: 'A — Kate: Encantada. Yo soy inglesa.', en: 'A — Kate: Delighted. I’m English.' },
            { es: 'A — Marta Jiménez: Muy bien. Adiós, hasta mañana.', en: 'A — Marta Jiménez: Very good. Goodbye, see you tomorrow.' },
            { es: 'A — Todos: Adiós, hasta mañana.', en: 'A — All: Goodbye, see you tomorrow.' },
            { es: 'B — Klaus: ¡Hola, Ana! ¡Hola, Alejandro! ¿Qué tal? Mira, Ana, esta es Kate. Es inglesa.', en: 'B — Klaus: Hi Ana! Hi Alejandro! How’s it going? Look, Ana, this is Kate. She’s English.' },
            { es: 'B — Ana: Hola, Kate, ¿qué tal? Yo soy Ana, soy española.', en: 'B — Ana: Hi Kate, how are you? I’m Ana, I’m Spanish.' },
            { es: 'B — Alejandro: Hola, ¿qué tal? Me llamo Alejandro, soy colombiano.', en: 'B — Alejandro: Hi, how’s it going? My name is Alejandro, I’m Colombian.' },
            { es: 'B — Kate: Hola, ¿qué tal? … Bueno, ¡hasta luego!', en: 'B — Kate: Hi, how are you? … Well, see you later!' },
            { es: 'B — Ana y Alejandro: ¡Adiós! ¡Hasta pronto!', en: 'B — Ana and Alejandro: Bye! See you soon!' },
          ],
          items: [
            tiles('4-3-1', 'functional', 'formal-intro-dialogue', 'Dialogue A (formal): “Look, let me introduce you to Klaus and Kate.”', 'Mire, le presento a Klaus y a Kate.', 'To one person formally: «Mire, le presento a…». Repeat «a» before each person.'),
            tiles('4-3-2', 'functional', 'informal-intro-dialogue', 'Dialogue B (informal): “Look, this is Kate. She is English.”', 'Mira, esta es Kate. Es inglesa.', 'Informal: «Mira, esta es…» (esta for a woman).'),
            mc('4-3-3', 'functional', 'formal-intro-dialogue', 'In Dialogue A Klaus responds to the director. Which reply fits?', ['Encantado.', 'Encantada.', '¡Hola, chicos!', '¿Y vosotros?'], 'Encantado.', 'Klaus is a man → encantado. Kate would say encantada.'),
            mc('4-3-4', 'grammar', 'nationality-agreement', 'Which description of the four people is fully correct?', ['Klaus es alemán, Kate es inglesa, Ana es española y Alejandro es colombiano.', 'Klaus es Alemán, Kate es Inglesa, Ana es Española y Alejandro es Colombiano.', 'Klaus es alemana, Kate es inglés, Ana es español y Alejandro es colombiana.', 'Klaus es de alemán, Kate es de inglesa, Ana es de española y Alejandro es de colombiano.'], 'Klaus es alemán, Kate es inglesa, Ana es española y Alejandro es colombiano.', 'Lower case, agreement with the person, and no «de» before nationalities.'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 5. ¿PUEDES REPETIR, POR FAVOR?                                         */
    /* ===================================================================== */
    {
      id: 'u1-s5',
      number: '5',
      titleEs: '¿Puedes repetir, por favor?',
      titleEn: 'Can you repeat, please?',
      pages: 'pp. 16–17',
      intro: 'Survival phrases for class: asking for repetition, spelling, translation and confirmation.',
      blocks: [
        ex({
          id: 'u1-s5-e1',
          number: '1',
          instructionEs: 'Lee y relaciona.',
          instructionEn: 'Read and match each sentence (1–5) with the right reply (a–e).',
          skills: ['reading'],
          context:
            '1. ¿Puedes repetir tu correo electrónico, por favor?\n2. Tú eres de Argentina, ¿verdad?\n3. Mi nombre es Xiao Huang.\n4. ¿Cómo se dice en español «e-mail»?\n5. Hola, yo soy Marta, de Madrid y estudio inglés, francés…\n\na. ¡Buf, Marta! ¡Más despacio, por favor!\nb. Correo electrónico.\nc. Sí, claro. Raul@codmail.com.\nd. Sí, sí, de Buenos Aires.\ne. ¿Cómo? ¿Puedes deletrearlo, por favor?',
          contextTitle: 'Relaciona',
          explanation:
            'Think about what each speaker needs: a repeated email, a confirmation (¿verdad?), help with a difficult foreign name (spell it!), a translation, and someone talking too fast.',
          answerKey: ['1 – c', '2 – d', '3 – e', '4 – b', '5 – a'],
          items: [
            mc('5-1-1', 'functional', 'classroom-survival-pairs', '«¿Puedes repetir tu correo electrónico, por favor?»', ['Sí, claro. Raul@codmail.com.', 'Correo electrónico.', 'Sí, sí, de Buenos Aires.', '¡Más despacio, por favor!'], 'Sí, claro. Raul@codmail.com.', 'They ask you to repeat your email → you repeat it.'),
            mc('5-1-2', 'functional', 'classroom-survival-pairs', '«Tú eres de Argentina, ¿verdad?»', ['Sí, sí, de Buenos Aires.', 'Correo electrónico.', '¿Puedes deletrearlo, por favor?', 'Sí, claro. Raul@codmail.com.'], 'Sí, sí, de Buenos Aires.', '¿verdad? asks for confirmation → «Sí, sí…».'),
            mc('5-1-3', 'functional', 'classroom-survival-pairs', '«Mi nombre es Xiao Huang.»', ['¿Cómo? ¿Puedes deletrearlo, por favor?', 'Sí, sí, de Buenos Aires.', 'Correo electrónico.', '¡Más alto, por favor!'], '¿Cómo? ¿Puedes deletrearlo, por favor?', 'An unfamiliar name → ask them to spell it.'),
            mc('5-1-4', 'functional', 'classroom-survival-pairs', '«¿Cómo se dice en español “e-mail”?»', ['Correo electrónico.', 'Sí, claro.', '¿Cómo?', 'De Buenos Aires.'], 'Correo electrónico.', 'A translation question → give the Spanish word.'),
            mc('5-1-5', 'functional', 'classroom-survival-pairs', '«Hola, yo soy Marta, de Madrid y estudio inglés, francés…» (very fast)', ['¡Buf, Marta! ¡Más despacio, por favor!', 'Correo electrónico.', 'Sí, sí, de Buenos Aires.', 'Sí, claro.'], '¡Buf, Marta! ¡Más despacio, por favor!', 'She speaks too fast → «¡Más despacio, por favor!».'),
          ],
        }),
        ex({
          id: 'u1-s5-e1-1',
          number: '1.1',
          instructionEs: 'Ahora, leed los diálogos otra vez y completad.',
          instructionEn: 'Now read the dialogues again and complete the box «Preguntas de clase».',
          skills: ['grammar', 'writing'],
          explanation: 'Take the bold phrases from exercise 1 and put each one in the function it serves.',
          answerKey: ['[1] ¿Puedes deletrearlo, por favor?', '[2] ¿Cómo se dice en español…?', '[3] ¿Puedes repetir, por favor?'],
          items: [
            mc('5-11-1', 'functional', 'classroom-questions', 'To ask how a word is spelled: [1] … / ¿Cómo se deletrea?', ['¿Puedes deletrearlo, por favor?', '¿Cómo se dice en español…?', '¡Más alto, por favor!', '¿verdad?'], '¿Puedes deletrearlo, por favor?', 'deletrear = to spell; lo = it.'),
            mc('5-11-2', 'functional', 'classroom-questions', 'To ask how to say a word in a language: [2] …', ['¿Cómo se dice en español…?', '¿Puedes repetir, por favor?', '¿Cómo se escribe?', '¡Más despacio, por favor!'], '¿Cómo se dice en español…?', 'decir = to say → «¿Cómo se dice…?» = How do you say…?'),
            mc('5-11-3', 'functional', 'classroom-questions', 'To ask for repetition or clarification: [3] … / ¡Más despacio, por favor! / ¡Más alto, por favor!', ['¿Puedes repetir, por favor?', '¿Cómo se deletrea?', 'Tú eres Marta, ¿no?', '¿Cómo se dice…?'], '¿Puedes repetir, por favor?', 'repetir = to repeat.'),
            mc('5-11-4', 'functional', 'confirmation-tags', 'To ask for confirmation of information:', ['Tú eres Marta, ¿no? / ¿verdad?', '¿Cómo se escribe?', '¡Más alto!', '¿Cómo se dice?'], 'Tú eres Marta, ¿no? / ¿verdad?', 'Statement + ¿no? / ¿verdad? = right?'),
            dictate('5-11-5', 'orthography', 'classroom-questions', 'Listen and type the request.', '¿Puedes repetir, por favor?', '¿Puedes repetir, por favor?', 'Open with ¿, comma before «por favor».'),
          ],
        }),
        g({
          id: 'u1-s5-g1',
          titleEs: 'Preguntas de clase',
          titleEn: 'Classroom questions',
          explanation: [
            'How is a word spelled? → ¿Puedes deletrearlo, por favor? / ¿Cómo se deletrea? / ¿Cómo se escribe?',
            'How do you say a word in a language? → ¿Cómo se dice en español «e-mail»?',
            'Asking for repetition or clarification → ¿Puedes repetir, por favor? / ¡Más despacio, por favor! / ¡Más alto, por favor! / ¿Cómo?',
            'Asking for confirmation → Tú eres Marta, ¿no? / ¿verdad?',
          ],
          tips: ['To a teacher you address as usted, drop the -s: ¿Puede repetir, por favor?'],
        }),
        ex({
          id: 'u1-s5-e1-2',
          number: '1.2',
          instructionEs:
            'Escribe el nombre y apellido de tu compañero correctamente. Utiliza las expresiones del cuadro y representa este pequeño diálogo ante la clase.',
          instructionEn:
            'Write your partner’s first name and surname correctly. Use the expressions from the box and act out this short dialogue in front of the class.',
          skills: ['speaking', 'writing'],
          explanation:
            'Dialogue frame: A says the name (too fast/quietly) → B asks «¡Más despacio / alto, por favor!» → A repeats and asks B’s name → B answers → A asks «¿Cómo se escribe?» / «¿Puedes deletrearlo?» → B spells it.',
          modelAnswer: [
            { es: '— Me llamo Kate Wilson.', en: '— My name is Kate Wilson.' },
            { es: '— ¡Más despacio, por favor!', en: '— Slower, please!' },
            { es: '— Kate Wilson, ¿y tú?, ¿cómo te llamas?', en: '— Kate Wilson, and you? What’s your name?' },
            { es: '— Yo me llamo Xiao Huang.', en: '— My name is Xiao Huang.' },
            { es: '— ¿Puedes deletrearlo, por favor?', en: '— Can you spell it, please?' },
            { es: '— Equis, i, a, o… hache, u, a, ene, ge.', en: '— X, I, A, O… H, U, A, N, G.' },
          ],
          items: [
            tiles('5-12-1', 'functional', 'classroom-questions', 'Build the line: “Kate Wilson, and you? What’s your name?”', 'Kate Wilson, ¿y tú? ¿Cómo te llamas?', 'Repeat your name, then pass the turn.'),
            mc('5-12-2', 'functional', 'classroom-questions', 'Your partner says their name very quietly. What do you say?', ['¡Más alto, por favor!', '¡Más despacio, por favor!', '¿Cómo se dice en español?', 'Mucho gusto.'], '¡Más alto, por favor!', 'alto = loud(ly). Too fast → más despacio; too quiet → más alto.'),
            listen('5-12-3', 'spelling', 'Listen to the spelling. Which surname is it?', 'hache, u, a, ene, ge', ['Huang', 'Juan', 'Wang', 'Hung'], 'Huang', 'hache-u-a-ene-ge = H-U-A-N-G.'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* ¿QUÉ HE APRENDIDO?                                                      */
    /* ===================================================================== */
    {
      id: 'u1-s6',
      number: '✓',
      titleEs: '¿Qué he aprendido?',
      titleEn: 'What have I learned? (self-assessment)',
      pages: 'p. 17',
      intro: 'The end-of-unit review. Answer each question; open questions have a model answer.',
      blocks: [
        ex({
          id: 'u1-s6-e1',
          number: '1',
          instructionEs: '¿Cómo te llamas? ¿Puedes deletrear tu nombre?',
          instructionEn: 'What’s your name? Can you spell your name?',
          skills: ['review', 'speaking'],
          explanation: 'Say «Me llamo…» and then spell every letter with its Spanish name.',
          modelAnswer: [
            { es: 'Me llamo Ali. Se escribe a, ele, i.', en: 'My name is Ali. It’s spelled A, L, I.' },
            { es: 'Me llamo Sara: ese, a, erre, a.', en: 'My name is Sara: S, A, R, A.' },
          ],
          items: [
            listen('6-1-1', 'spelling', 'Listen to the spelling. Which name is it?', 'a, ele, i', ['Ali', 'Ely', 'Ari', 'Alí Ramos'], 'Ali', 'a-ele-i = A-L-I.'),
          ],
        }),
        ex({
          id: 'u1-s6-e2',
          number: '2',
          instructionEs: 'Escribe tres nombres y tres apellidos españoles.',
          instructionEn: 'Write three Spanish first names and three Spanish surnames.',
          skills: ['review', 'vocab'],
          explanation: 'Names from this unit: Silvia, Miguel, Beatriz, Alba, Ana, Vicente, Marta… Surnames: Santos, López, Navarro, Fernández, García, Jiménez…',
          modelAnswer: [
            { es: 'Nombres: Silvia, Miguel, Beatriz', en: 'First names' },
            { es: 'Apellidos: López, Navarro, Fernández', en: 'Surnames' },
          ],
          items: [
            mc('6-2-1', 'vocab', 'nombres-vs-apellidos', 'Which group contains three surnames?', ['García, Jiménez, Navarro', 'Ana, Marta, Alba', 'Miguel, Vicente, Santos', 'Beatriz, López, Silvia'], 'García, Jiménez, Navarro', 'García, Jiménez and Navarro are surnames.'),
          ],
        }),
        ex({
          id: 'u1-s6-e3',
          number: '3',
          instructionEs: '¿Qué pronombre personal no está en esta lista? tú • él • ella • nosotros • nosotras • ellos • ustedes • vosotros • ellas • yo • vosotras',
          instructionEn: 'Which personal pronoun is missing from this list?',
          skills: ['review', 'grammar'],
          explanation: 'Count the 12: yo, tú, él, ella, usted, nosotros, nosotras, vosotros, vosotras, ellos, ellas, ustedes.',
          answerKey: ['usted'],
          items: [
            mc('6-3-1', 'grammar', 'subject-pronouns-complete', 'tú • él • ella • nosotros • nosotras • ellos • ustedes • vosotros • ellas • yo • vosotras — which one is missing?', ['usted', 'vos', 'ustedes', 'nosotras'], 'usted', 'usted (formal singular “you”) is missing.'),
          ],
        }),
        ex({
          id: 'u1-s6-e4',
          number: '4',
          instructionEs: 'Presenta a tu compañero.',
          instructionEn: 'Introduce your classmate.',
          skills: ['review', 'speaking'],
          explanation: 'Informal: «Mira, este es / esta es…» + name + nationality/origin. Formal: «Le presento a…».',
          modelAnswer: [
            { es: 'Mira, esta es Kate. Es inglesa, de Londres.', en: 'Look, this is Kate. She’s English, from London.' },
            { es: 'Este es Klaus. Se llama Klaus Müller y es alemán.', en: 'This is Klaus. His name is Klaus Müller and he’s German.' },
          ],
          items: [
            tiles('6-4-1', 'functional', 'informal-intro-dialogue', 'Build: “Look, this is Klaus. He is German.”', 'Mira, este es Klaus. Es alemán.', '«este es» for a man; nationality in lower case with accent on alemán.'),
          ],
        }),
        ex({
          id: 'u1-s6-e5',
          number: '5',
          instructionEs: 'Completa. Los habitantes de Brasil se llaman ___, los de Colombia ___, los de Estados Unidos ___ y los de Japón, ___.',
          instructionEn: 'Complete: the inhabitants of Brazil are called…, those of Colombia…, of the United States… and of Japan….',
          skills: ['review', 'vocab'],
          explanation: 'Use the masculine plural (it covers mixed groups).',
          answerKey: ['brasileños', 'colombianos', 'estadounidenses', 'japoneses'],
          items: [
            fill('6-5-1', 'vocab', 'nationality-agreement', 'Los habitantes de Brasil se llaman _____.', 'brasileños', 'brasileño → brasileños.'),
            fill('6-5-2', 'vocab', 'nationality-agreement', 'Los habitantes de Colombia se llaman _____.', 'colombianos', 'colombiano → colombianos.'),
            fill('6-5-3', 'vocab', 'nationality-invariable', 'Los habitantes de Estados Unidos se llaman _____.', 'estadounidenses', 'estadounidense → estadounidenses.'),
            fill('6-5-4', 'vocab', 'nationality-accent-drop', 'Los habitantes de Japón se llaman _____.', 'japoneses', 'japonés → japoneses (no accent).', { isTrap: true }),
          ],
        }),
        ex({
          id: 'u1-s6-e6',
          number: '6',
          instructionEs:
            'Completa. Para hablar con amigos y familia usamos las formas ___, pero para hablar con personas mayores, desconocidas o situaciones más formales usamos las formas ___.',
          instructionEn: 'Complete: with friends and family we use the forms…, but with older people, strangers or in formal situations we use the forms….',
          skills: ['review', 'grammar'],
          explanation: 'Informal: tú / vosotros. Formal: usted / ustedes.',
          answerKey: ['tú / vosotros(as)', 'usted / ustedes'],
          items: [
            mc('6-6-1', 'functional', 'tu-vs-usted', 'Para hablar con amigos y familia usamos las formas…', ['tú / vosotros', 'usted / ustedes', 'él / ellos', 'yo / nosotros'], 'tú / vosotros', 'Informal register.'),
            mc('6-6-2', 'functional', 'tu-vs-usted', '…pero con personas mayores, desconocidas o en situaciones formales usamos las formas…', ['usted / ustedes', 'tú / vosotros', 'vos', 'ella / ellas'], 'usted / ustedes', 'Formal register (with 3rd-person verbs).'),
          ],
        }),
        ex({
          id: 'u1-s6-e7',
          number: '7',
          instructionEs: 'Reflexiona. De esta unidad lo más difícil de aprender es ___ y lo más fácil es ___.',
          instructionEn: 'Reflect: in this unit the hardest thing to learn is… and the easiest is….',
          skills: ['review', 'writing'],
          explanation: 'A personal reflection — no right answer. Write it in Spanish using the words from the unit.',
          modelAnswer: [
            { es: 'De esta unidad lo más difícil de aprender es el verbo ser y lo más fácil es el alfabeto.', en: 'From this unit the hardest thing to learn is the verb ser and the easiest is the alphabet.' },
            { es: 'Lo más difícil son las nacionalidades y lo más fácil es saludar.', en: 'The hardest thing is nationalities and the easiest is greeting people.' },
          ],
          items: [],
        }),
      ],
    },
  ],
};

/** All auto-graded items from the textbook walkthrough, flattened. */
export const unit1BookDrills: DrillItem[] = unit1Book.sections.flatMap((s) =>
  s.blocks.flatMap((b) => (b.kind === 'exercise' ? b.items : []))
);

// Silence unused-constant lint for the 12-pronoun list (kept for reference in the UI/tests)
export const UNIT1_PRONOUNS = PRONOUNS_12;
