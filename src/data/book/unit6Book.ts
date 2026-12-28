import type {
  BookExerciseBlock,
  BookGrammarBlock,
  BookLesson,
  DrillItem,
  ExamCategory,
} from '../../types/curriculum';

/**
 * Unit 6 «¿Dónde vamos?» — textbook walkthrough (pages 58–67).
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
  return { id: `u6-b-${id}`, unit: 6, type: 'multiple-choice', category, ruleTag, prompt, options, answer, explanation, ...extra };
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
  return { id: `u6-b-${id}`, unit: 6, type: 'fill-blank', category, ruleTag, prompt, answer, explanation, ...extra };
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
    id: `u6-b-${id}`,
    unit: 6,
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
    id: `u6-b-${id}`,
    unit: 6,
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
  stemChange: 'irregular' | 'e>ie' | 'regular' = 'irregular'
): DrillItem {
  return {
    id: `u6-b-${id}`,
    unit: 6,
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

const BCN_DIALOGUES = [
  'Diálogo 1:\n— ¡Muchas gracias por tu ayuda! ¡Adiós!\n— ¡De nada! ¡Adiós!',
  'Diálogo 2:\n— Mira, aquí es. Coge la línea roja, dirección Hospital de Bellvitge. Son cuatro paradas.\n— ¿Sabes cuánto cuesta el billete?\n— El billete sencillo son dos euros, pero si vas a hacer más viajes, lo mejor es comprar el T-10, cuesta nueve euros con veinticinco y puedes hacer diez viajes.',
  'Diálogo 3:\n— Perdón, ¿cómo puedo ir desde aquí a Plaza de España? ¿Está muy lejos?\n— No, no está lejos; pero lo mejor es coger el metro aquí, en Plaza Cataluña.',
].join('\n\n');

const TRANSIT_EMAILS =
  'Correo de Ana (México D.F.):\nHola, Juan Carlos. ¿Cómo estás? Yo estoy muy contenta en México D.F. Es una ciudad muy bonita y muy grande. Vivo muy lejos de mi trabajo y todos los días tomo varios autobuses. Aquí hay muchos medios de transporte: el metro, el tren ligero, el metrobús, el trolebús, el microbús, los camiones y el ecobús, un transporte menos contaminante. Pero lo más extraño para mí son unos autobuses rosas, solo para mujeres. Pertenecen al «Programa Atenea», y son gratis para las mujeres embarazadas y las de la tercera edad. ¡Qué curioso!, ¿verdad? Un abrazo, Ana.\n\n' +
  'Correo de Juan Carlos (Barcelona):\n¡Hola, Ana! ¡Qué curioso el Programa Atenea! Aquí en Barcelona no hay nada similar… Yo voy al hospital en bicicleta. En Barcelona no tenemos ecobús, pero sí tenemos Bicing, es un medio de transporte público que permite ir por la ciudad en bicicleta. ¡Es genial! No contamina y además es bastante económico. Hay muchas estaciones Bicing por toda la ciudad, la mayoría está muy cerca de las estaciones del metro, de tren y de los aparcamientos públicos. Increíble, ¿no? ¡Yo practicando deporte! Un beso, Juan Carlos.';

const BROCHURES =
  'CABO DE GATA — ¡Disfruta de tus vacaciones en un entorno natural!\n¿Quieres disfrutar de unos días de descanso en plena naturaleza? ¿Prefieres las playas grandes o las calas? En Cabo de Gata hay playas grandes para disfrutar del mar, del sol y pasear, además de pequeñas calas de fina arena. ¿Quieres practicar submarinismo? Cabo de Gata te ofrece la oportunidad de explorar su maravilloso fondo marino. ¡Ven y repetirás!\n\n' +
  'MÁLAGA — La alegría del Mediterráneo\n¿Quieres pasar unas vacaciones en una ciudad maravillosa a orillas del mar Mediterráneo? Entonces, tu destino es Málaga, Andalucía. La ciudad te ofrece las bonitas playas de La Malagueta y La Caleta donde bañarte y disfrutar del aire libre. Si prefieres un turismo más cultural, puedes visitar la casa del pintor malagueño Pablo Ruiz Picasso y el museo Picasso de Málaga. En Málaga puedes disfrutar de una corrida de toros o de un espectáculo de flamenco. En su gastronomía puedes probar platos como el pescadito frito, la cazuela de fideos, el gazpacho… y sus famosos vinos tintos.\n\n' +
  'SAN SEBASTIÁN — El encanto del norte\n¿Quieres conocer el paisaje del norte de España? San Sebastián, en el País Vasco, es una ciudad con muchas posibilidades de ocio y tiempo libre, y a la vez una ciudad tranquila y agradable. Su playa más conocida es La Concha. Cuenta con varios festivales de cine y música: el Festival Internacional de Cine y el Festival de Jazz. En el barrio viejo puedes disfrutar en sus bares de los famosos «pintxos».';

const SANTIAGO_TEXT =
  'La capital de Chile está en el centro del país, entre la cordillera de los Andes y el océano Pacífico; es una de las ciudades más recomendadas para hacer turismo. Santiago tiene más de cinco millones de habitantes.\n' +
  'El lugar turístico más visitado es la Plaza de Armas; está en el centro de la ciudad y en ella hay muchos edificios conocidos, como la Catedral Metropolitana. Otro monumento nacional muy famoso es el Palacio de la Moneda, residencia del presidente de la República de Chile.\n' +
  'Los museos más visitados son el Museo Histórico Nacional y el Museo de Bellas Artes.\n' +
  'Santiago no tiene mar, pero sí un río que se llama Mapocho y que cruza toda la ciudad. En el centro hay un parque natural, el Cerro Santa Lucía, una pequeña montaña en el medio de la ciudad.';

const POS = 'Positivo (+)';
const NEG = 'Negativo (−)';

/* ============================== THE LESSON ============================== */

export const unit6Book: BookLesson = {
  bookTitle: 'nuevo PRISMA A1 — Unidad 6: ¿Dónde vamos?',
  pages: 'pp. 58–67',
  objectives: [
    {
      label: 'What you will be able to do (contenidos funcionales)',
      items: [
        'Express needs, wishes, and preferences (necesitar, querer, preferir)',
        'Ask and state prices (¿Cuánto cuesta?)',
        'Thank someone and respond to thanks (¡Muchas gracias! / ¡De nada!)',
        'Ask for and give spatial directions and public-transit instructions',
      ],
    },
    {
      label: 'Grammar (contenidos gramaticales)',
      items: [
        'The irregular verb ir (to go)',
        'Verbs necesitar, querer, preferir + infinitive / noun',
        'Prepositions a and en with verbs of motion (plus a pie / a caballo)',
      ],
    },
    {
      label: 'Vocabulary & text types',
      items: ['Transit registration form & tourist brochures', 'Means of transport & adjectives', 'Directions, travel items, mejor/peor'],
    },
    {
      label: 'Learning strategies',
      items: ['Extract key information using keywords (palabras clave)', 'Infer meaning from context or cognates without a dictionary'],
    },
    {
      label: 'Culture',
      items: ['Public transport in Barcelona & Mexico City', 'Destinations: Málaga, San Sebastián, Cabo de Gata', 'Santiago de Chile: map, landmarks, and Chilean Spanish'],
    },
    {
      label: 'Spelling & phonetics',
      items: ['Declarative vs. interrogative intonation', 'Spelling and stress differences: ¿por qué? vs. porque'],
    },
  ],
  sections: [
    /* ===================================================================== */
    /* 1. PERDIDO EN BARCELONA                                                */
    /* ===================================================================== */
    {
      id: 'u6-s1',
      number: '1',
      titleEs: 'Perdido en Barcelona',
      titleEn: 'Lost in Barcelona',
      pages: 'pp. 58–60',
      intro: 'Juan Carlos arrives in Barcelona to work at a hospital. Learn metro directions, ticket prices, transport prepositions (a vs. en), the verb ir, 16 transport adjectives, and mejor/peor.',
      blocks: [
        ex({
          id: 'u6-s1-e1',
          number: '1 & 1.1',
          instructionEs: 'Juan Carlos está en Barcelona y necesita llegar a su hotel. Lee los diálogos, relaciónalos con las imágenes (A–C) y ordénalos.',
          instructionEn: 'Match all 3 dialogues with photos A–C and place them in logical order (1st, 2nd, 3rd).',
          skills: ['reading', 'listening'],
          context: BCN_DIALOGUES,
          contextTitle: 'Tres diálogos en Barcelona',
          explanation: 'Order: first Juan Carlos asks how to get to Plaza de España (3), then at the metro entrance he asks about the line and ticket price (2), and finally he says thank you and goodbye (1).',
          audioReconstructed: true,
          answerKey: ['Photos: A Diálogo 3 · B Diálogo 2 · C Diálogo 1', 'Chronological order: Diálogo 3 → Diálogo 2 → Diálogo 1'],
          items: [
            mc('1-1-1', 'functional', 'bcn-dialogues', 'Which dialogue comes FIRST chronologically (asking how to get to Plaza de España)?', ['Diálogo 3', 'Diálogo 2', 'Diálogo 1'], 'Diálogo 3', 'In Diálogo 3 he asks «¿cómo puedo ir desde aquí a Plaza de España?».'),
            mc('1-1-2', 'functional', 'bcn-dialogues', 'Which dialogue comes SECOND (at the red metro sign, asking ticket prices)?', ['Diálogo 2', 'Diálogo 3', 'Diálogo 1'], 'Diálogo 2', 'In Diálogo 2 he learns about línea roja, billete sencillo (2 €), and T-10 (9,25 €).'),
            mc('1-1-3', 'functional', 'bcn-dialogues', 'Which dialogue matches Photo C (saying thank you and goodbye)?', ['Diálogo 1', 'Diálogo 2', 'Diálogo 3'], 'Diálogo 1', '«¡Muchas gracias por tu ayuda! ¡Adiós! — ¡De nada! ¡Adiós!»'),
          ],
        }),
        ex({
          id: 'u6-s1-e1-2',
          number: '1.2',
          instructionEs: 'Clasificad las expresiones en negrita de los diálogos anteriores [1]–[5].',
          instructionEn: 'Fill in the 5 blanks inside the «Pedir y dar información» box.',
          skills: ['speaking', 'writing'],
          context: BCN_DIALOGUES,
          contextTitle: 'Tres diálogos en Barcelona',
          explanation: 'Learn these exact functional chunks for transit instructions, prices, and thanking.',
          answerKey: [
            '[1] ¿Cómo puedo ir desde aquí a Plaza de España?',
            '[2] Lo mejor es coger el metro aquí.',
            '[3] ¿Sabes cuánto cuesta el billete?',
            '[4] Cuesta nueve euros con veinticinco.',
            '[5] ¡Muchas gracias por tu ayuda!',
          ],
          items: [
            mc('1-12-1', 'functional', 'transit-expressions', '[1] Asking for public-transit instructions:', ['¿Cómo puedo ir desde aquí a...?', '¿Sabes cuánto cuesta el billete?', '¡Muchas gracias por tu ayuda!', '¡De nada!'], '¿Cómo puedo ir desde aquí a...?', 'Exact question from Diálogo 3.'),
            mc('1-12-2', 'functional', 'transit-expressions', '[3] Asking the price of a ticket:', ['¿Sabes cuánto cuesta el billete?', '¿Cómo puedo ir desde aquí a...?', 'Coge la línea roja.', '¡De nada!'], '¿Sabes cuánto cuesta el billete?', 'Exact question from Diálogo 2.'),
            mc('1-12-3', 'functional', 'transit-expressions', '[5] Thanking someone for helping you:', ['¡Muchas gracias por tu ayuda!', '¡De nada!', 'Coge la línea roja.', 'El billete son dos euros.'], '¡Muchas gracias por tu ayuda!', 'Reply: «¡De nada!».'),
            fill('1-12-4', 'functional', 'transit-expressions', 'Price from Diálogo 2: «El T-10 cuesta _____ euros con veinticinco.» (9,25 €)', 'nueve', '9,25 € = nueve euros con veinticinco.'),
          ],
        }),
        ex({
          id: 'u6-s1-e1-3',
          number: '1.3, 1.4, 1.5 & 1.6',
          instructionEs: 'Relacionad los nombres con las fotografías (A–D). / ¿Cómo vas tú a los siguientes lugares?',
          instructionEn: 'Match the 4 transport photos (A–D) and practice saying how you commute.',
          skills: ['vocab', 'speaking'],
          explanation: 'Model: «¿Cómo vas a + lugar? — Voy en metro / autobús / coche… / a pie.»',
          answerKey: ['A 3 Ir en coche · B 1 Ir en avión · C 2 Ir en tren · D 4 Ir a pie'],
          modelAnswer: [
            { es: 'Yo voy a la escuela a pie y al trabajo en metro.', en: 'I go to school on foot and to work by metro.' },
          ],
          items: [
            mc('1-13-a', 'vocab', 'transport-modes', 'Photo A (black convertible car):', ['Ir en coche', 'Ir en avión', 'Ir en tren', 'Ir a pie'], 'Ir en coche', 'coche = car.'),
            mc('1-13-b', 'vocab', 'transport-modes', 'Photo B (airplane flying):', ['Ir en avión', 'Ir en coche', 'Ir en tren', 'Ir a pie'], 'Ir en avión', 'avión = airplane.'),
            mc('1-13-c', 'vocab', 'transport-modes', 'Photo C (passenger train):', ['Ir en tren', 'Ir en avión', 'Ir en coche', 'Ir a pie'], 'Ir en tren', 'tren = train.'),
            mc('1-13-d', 'vocab', 'transport-modes', 'Photo D (feet walking in sandals):', ['Ir a pie', 'Ir en tren', 'Ir en coche', 'Ir en avión'], 'Ir a pie', 'TRAP: walking is «a pie» (NEVER «en pie»).', { isTrap: true }),
          ],
        }),
        g({
          id: 'u6-s1-g1',
          titleEs: 'Usos del verbo ir (presente de indicativo)',
          titleEn: 'The verb ir (to go) and prepositions a vs. en',
          explanation: [
            'IR is completely irregular: voy, vas, va, vamos, vais, van (note: NO accent on vais!).',
            '• ir + a (+ place) = destination («Voy al trabajo esta tarde.» a + el = al!).',
            '• ir + en (+ vehicle) = mode of transport («Voy en metro / en tren / en coche.»).',
            '• EXCEPTION: walking and horseback use «a» («Voy a pie. / Vamos a caballo.»).',
          ],
          table: {
            headers: ['Pronoun', 'ir', 'Example'],
            rows: [
              ['yo', 'voy', 'Voy al trabajo en metro.'],
              ['tú', 'vas', 'Vas a la escuela a pie.'],
              ['él / ella / usted', 'va', 'Va en autobús.'],
              ['nosotros / nosotras', 'vamos', 'Vamos en tren.'],
              ['vosotros / vosotras', 'vais', 'Vais en coche (NO accent!).'],
              ['ellos / ellas / ustedes', 'van', 'Van a caballo.'],
            ],
          },
        }),
        ex({
          id: 'u6-s1-e2',
          number: '2',
          instructionEs: 'Lee la información del cuadro «Usos del verbo ir» y completa [1]–[3].',
          instructionEn: 'Fill in the 3 prepositions in the «Usos del verbo ir» rule box and conjugate ir.',
          skills: ['grammar', 'writing'],
          explanation: 'Destination → a · Vehicle → en · Walking/horseback exception → a.',
          answerKey: ['[1] a · [2] en · [3] a'],
          items: [
            fill('1-2-1', 'grammar', 'ir-prepositions', '[1] ir + _____ expresa dirección («Voy al trabajo»).', 'a', 'Destination takes a (a + el = al).'),
            fill('1-2-2', 'grammar', 'ir-prepositions', '[2] ir + _____ expresa el medio de transporte («Voy en metro»).', 'en', 'Vehicles take en (no article).'),
            fill('1-2-3', 'grammar', 'ir-a-pie-exception', '[3] Excepción: _____ pie / caballo.', 'a', 'TRAP: always «a pie» and «a caballo»!', { isTrap: true }),
            conj('1-2-4', 'verb-ir', 'ir', 'to go', { yo: 'voy', tu: 'vas', el: 'va', nosotros: 'vamos', vosotros: 'vais', ellos: 'van' }, 'voy, vas, va, vamos, vais, van (no accent on vais!).'),
          ],
        }),
        ex({
          id: 'u6-s1-e2-1',
          number: '2.1',
          instructionEs: 'Clasificad estos 16 adjetivos de medios de transporte en positivos (+) o negativos (−).',
          instructionEn: 'Classify all 16 transport adjectives as Positive (+) or Negative (−).',
          skills: ['vocab'],
          explanation: 'Number 1 (ecológico = +) is printed as the example. Learn the remaining 15!',
          answerKey: [
            'Positivos (+): ecológico, rápido, limpio, divertido, práctico, interesante, seguro, cómodo, económico, puntual, barato',
            'Negativos (−): lento, caro, peligroso, cansado, contaminante',
          ],
          items: [
            ['2. rápido', POS], ['3. lento', NEG], ['4. limpio', POS],
            ['5. caro', NEG], ['6. peligroso', NEG], ['7. divertido', POS],
            ['8. cansado', NEG], ['9. práctico', POS], ['10. interesante', POS],
            ['11. seguro', POS], ['12. cómodo', POS], ['13. económico', POS],
            ['14. puntual', POS], ['15. contaminante', NEG], ['16. barato', POS],
          ].map(([adj, sign], i) =>
            mc(`1-21-${i + 2}`, 'vocab', 'transport-adjectives', `${adj}:`, [POS, NEG], sign, `${adj} is ${sign === POS ? 'positive' : 'negative'}.`)
          ),
        }),
        ex({
          id: 'u6-s1-e2-2',
          number: '2.2 (Mejor / peor)',
          instructionEs: 'Hablad de las ventajas e inconvenientes de los medios de transporte. ¿Cuál es el mejor? ¿Y el peor?',
          instructionEn: 'Practice irregular comparatives: mejor (= más bueno) and peor (= más malo).',
          skills: ['grammar', 'speaking'],
          explanation: 'NEVER say «más bueno» or «más malo»! Use mejor/mejores and peor/peores.',
          modelAnswer: [
            { es: 'El avión es rápido, cómodo y seguro. Es el mejor medio de transporte.', en: 'The plane is fast, comfortable, and safe. It’s the best means of transport.' },
            { es: 'Para mí es el peor medio de transporte: es caro y contaminante.', en: 'For me it’s the worst: it’s expensive and polluting.' },
          ],
          items: [
            mc('1-22-1', 'grammar', 'mejor-peor', 'Choose the grammatically correct sentence:', ['El metro es el mejor medio de transporte.', 'El metro es el más bueno medio de transporte.', 'El coche viejo es el más malo.', 'Los trenes son más buenos.'], 'El metro es el mejor medio de transporte.', 'Always use mejor/peor instead of *más bueno / *más malo.', { isTrap: true }),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 2. VIAJANDO POR LA GRAN CIUDAD                                         */
    /* ===================================================================== */
    {
      id: 'u6-s2',
      number: '2',
      titleEs: 'Viajando por la gran ciudad',
      titleEn: 'Traveling around the big city',
      pages: 'pp. 60–62',
      intro: 'Emails comparing transit in Mexico City (Programa Atenea, ecobús) and Barcelona (Bicing), ordering a service dialogue, and filling out a Spanish registration form (DNI vs. NIE).',
      blocks: [
        ex({
          id: 'u6-s2-e1',
          number: '1, 1.1, 1.2 & 1.3',
          instructionEs: 'Lee los correos entre Ana (México D.F.) y Juan Carlos (Barcelona), elige las dos fotos mencionadas y di a qué ciudad pertenece cada afirmación (1–4).',
          instructionEn: 'Read both emails, spot the two pictured transports (A Bicing, C pink Programa Atenea bus), and assign all 4 facts to Barcelona or México D.F.',
          skills: ['reading'],
          context: TRANSIT_EMAILS,
          contextTitle: 'Correos: México D.F. y Barcelona',
          explanation: 'Strategy tip (Palabra clave): focus on keywords like ecobús, Bicing, Programa Atenea, gratis — you don’t need a dictionary for every word!',
          answerKey: [
            'Photos: A Bicing (Barcelona) · C autobuses rosas Programa Atenea (México D.F.)',
            '1 México D.F. · 2 Barcelona · 3 Barcelona · 4 México D.F.',
          ],
          items: [
            mc('2-12-1', 'reading', 'transit-emails', '1. El ecobús es uno de los transportes menos contaminantes de la ciudad.', ['México D.F.', 'Barcelona'], 'México D.F.', 'Ana mentions el ecobús in México D.F.'),
            mc('2-12-2', 'reading', 'transit-emails', '2. No existe el Programa Atenea ni nada similar.', ['Barcelona', 'México D.F.'], 'Barcelona', 'Juan Carlos writes: «Aquí en Barcelona no hay nada similar…».'),
            mc('2-12-3', 'reading', 'transit-emails', '3. Hay muchas estaciones de Bicing por toda la ciudad.', ['Barcelona', 'México D.F.'], 'Barcelona', 'Bicing is Barcelona’s public bike-share.'),
            mc('2-12-4', 'reading', 'transit-emails', '4. Hay autobuses solo para mujeres.', ['México D.F.', 'Barcelona'], 'México D.F.', 'The pink buses of Programa Atenea in Mexico City.'),
          ],
        }),
        ex({
          id: 'u6-s2-e2',
          number: '2 & 2.1',
          instructionEs: 'Juan Carlos quiere solicitar la tarjeta Bicing. Ordena el diálogo (A, B, C, D) y comprueba con el audio.',
          instructionEn: 'Put the 4 dialogue parts in order (B → A → D → C) and verify payment/fee details.',
          skills: ['reading', 'listening'],
          explanation: 'Flow: greeting & request (B) → website info (A) → required data (D) → annual fee & credit card payment + goodbye (C).',
          audioReconstructed: true,
          answerKey: ['Order: 1 B · 2 A · 3 D · 4 C'],
          items: [
            mc('2-2-1', 'functional', 'bicing-dialogue', 'Which card starts the conversation («Hola, buenos días… necesito información sobre la tarjeta Bicing»)?', ['B', 'A', 'C', 'D'], 'B', 'B opens the dialogue.'),
            mc('2-2-2', 'functional', 'bicing-dialogue', 'What is the full correct order of the 4 parts?', ['B → A → D → C', 'A → B → C → D', 'B → D → A → C', 'C → A → D → B'], 'B → A → D → C', 'Greeting (B) → website (A) → form data (D) → fee & goodbye (C).'),
            mc('2-2-3', 'reading', 'bicing-dialogue', 'How do you pay the annual Bicing fee (29,66 €)?', ['con tarjeta de crédito', 'en efectivo', 'con el T-10', 'es gratis'], 'con tarjeta de crédito', 'TRAP: Bicing must be paid by credit card, NOT cash (en efectivo)!', { isTrap: true }),
          ],
        }),
        ex({
          id: 'u6-s2-e2-2',
          number: '2.2 & 3 (Intercultura)',
          instructionEs: 'Ayuda a Juan Carlos a rellenar el formulario de registro de Bicing con sus datos.',
          instructionEn: 'Match Juan Carlos’s details to the Spanish registration form fields and learn DNI vs. NIE.',
          skills: ['reading', 'vocab'],
          explanation: 'DNI = Documento Nacional de Identidad (Spanish citizens). NIE = Número de Identidad Extranjero (foreign residents in Spain).',
          answerKey: [
            'Usuario: Jcarlos · Contraseña: Jc1974dZ · Nombre: Juan Carlos · Apellidos: Díaz Sepúlveda · Sexo: hombre',
            'DNI/NIE: 37654764D · Fecha de nacimiento: 05/06/1974 · Teléfono: 93.221.31.29 · Profesión: médico',
            'Dirección: c/ Urgell, 25 · Código postal: 08014 · Ciudad: Barcelona · País: España · E-mail: juancarlosdiaz@spmail.com',
          ],
          items: [
            mc('2-22-1', 'vocab', 'bicing-form', 'What does «código postal» correspond to in Juan Carlos’s data?', ['08014', '37654764D', '93.221.31.29', '05/06/1974'], '08014', 'Spanish postal codes have 5 digits (08xxx = Barcelona).'),
            mc('2-22-2', 'vocab', 'bicing-form', 'What does «NIE» stand for?', ['Número de Identidad Extranjero', 'Número Internacional de España', 'Nombre e Identidad Española', 'Nuevo Impuesto Extranjero'], 'Número de Identidad Extranjero', 'For foreign residents with permission to live in Spain.'),
            mc('2-22-3', 'vocab', 'bicing-form', 'What is «05/06/1974» on the form?', ['Fecha de nacimiento', 'Código postal', 'DNI/NIE', 'Teléfono de contacto'], 'Fecha de nacimiento', 'June 5, 1974 (in Spanish: day/month/year!).'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 3. ¡LLEGAN LAS VACACIONES!                                             */
    /* ===================================================================== */
    {
      id: 'u6-s3',
      number: '3',
      titleEs: '¡Llegan las vacaciones!',
      titleEn: 'Vacation is here!',
      pages: 'pp. 62–65',
      intro: 'Elena and Fran plan a trip, three Spanish travel brochures (Cabo de Gata, Málaga, San Sebastián), stem-changing verbs querer & preferir (e→ie), necesitar, and 8 essential travel items.',
      blocks: [
        ex({
          id: 'u6-s3-e1',
          number: '1',
          instructionEs: 'Elena y Fran quieren ir de vacaciones. Escucha el diálogo y selecciona las actividades que quiere hacer cada uno.',
          instructionEn: 'Listen to Elena and Fran talking about what they want to do on holiday (9 activities).',
          skills: ['listening', 'vocab'],
          explanation: 'Fran loves cities, concerts, nightlife, and meeting people. Elena loves nature, quiet beaches, and scuba diving.',
          audioReconstructed: true,
          items: [
            listen('3-1-1', 'vacation-prefs', 'Listen. Who wants to go scuba diving and see a nature park?', 'Elena: Yo prefiero descansar, estar en contacto con la naturaleza, ir a la playa, ver un parque natural y practicar submarinismo. Fran: Pues yo quiero ir a conciertos, salir de noche, pasear por las calles, conocer a mucha gente y visitar museos.', ['Elena', 'Fran'], 'Elena', 'Elena prefers nature, beach, and scuba diving (→ Cabo de Gata!).'),
            listen('3-1-2', 'vacation-prefs', 'Listen. Who wants concerts, nightlife, and museums?', 'Elena: Yo prefiero descansar, estar en contacto con la naturaleza, ir a la playa, ver un parque natural y practicar submarinismo. Fran: Pues yo quiero ir a conciertos, salir de noche, pasear por las calles, conocer a mucha gente y visitar museos.', ['Fran', 'Elena'], 'Fran', 'Fran prefers culture, concerts, and nightlife (→ Málaga or San Sebastián!).'),
          ],
        }),
        ex({
          id: 'u6-s3-e1-1',
          number: '1.1 (Cultura)',
          instructionEs: 'Lee los tres folletos turísticos y decide qué destino es mejor para Fran y Elena.',
          instructionEn: 'Read all three authentic Spanish brochures (Cabo de Gata, Málaga, San Sebastián) and answer 5 comprehension questions.',
          skills: ['reading'],
          context: BROCHURES,
          contextTitle: 'Tres destinos en España',
          explanation: 'Compare the three offers: pure nature/diving (Cabo de Gata), Mediterranean culture/flamenco/Picasso (Málaga), northern charm/festivals/pintxos (San Sebastián).',
          items: [
            mc('3-11-1', 'reading', 'travel-brochures', 'Which destination is best for Elena (nature, coves, scuba diving)?', ['Cabo de Gata', 'Málaga', 'San Sebastián'], 'Cabo de Gata', 'Cabo de Gata offers «pequeñas calas de fina arena» and «submarinismo».'),
            mc('3-11-2', 'reading', 'travel-brochures', 'Where can you visit the house and museum of Pablo Ruiz Picasso?', ['Málaga', 'Cabo de Gata', 'San Sebastián'], 'Málaga', 'Málaga (Andalucía) is Picasso’s birthplace.'),
            mc('3-11-3', 'reading', 'travel-brochures', 'Which city is famous for La Concha beach and its Film & Jazz Festivals?', ['San Sebastián', 'Málaga', 'Cabo de Gata'], 'San Sebastián', 'San Sebastián (País Vasco).'),
            mc('3-11-4', 'reading', 'travel-brochures', 'Where do you eat «pintxos» in the old town (barrio viejo)?', ['San Sebastián', 'Málaga', 'Cabo de Gata'], 'San Sebastián', 'Basque Country specialty: pintxos!'),
            mc('3-11-5', 'reading', 'travel-brochures', 'Which dish is a specialty of Málaga mentioned in the brochure?', ['pescadito frito / cazuela de fideos / gazpacho', 'pintxos', 'paella valenciana', 'fabada asturiana'], 'pescadito frito / cazuela de fideos / gazpacho', 'All three are listed in the Málaga brochure.'),
          ],
        }),
        g({
          id: 'u6-s3-g1',
          titleEs: 'Usos de los verbos querer, preferir y necesitar',
          titleEn: 'Expressing wishes, preferences & needs (e → ie stem-changers)',
          explanation: [
            'Querer (to want) and preferir (to prefer) both change the stressed e → ie in yo, tú, él/ella/usted, and ellos/ellas/ustedes — NEVER in nosotros or vosotros!',
            'Necesitar (to need) is regular (-ar).',
            'All three connect directly to an INFINITIVE or a NOUN — NO extra preposition (✗ quiere a ir → ✓ quiere ir; ✗ necesita de llevar → ✓ necesita llevar)!',
          ],
          table: {
            headers: ['Pronoun', 'querer (e→ie)', 'preferir (e→ie)', 'necesitar (reg.)'],
            rows: [
              ['yo', 'quiero', 'prefiero', 'necesito'],
              ['tú', 'quieres', 'prefieres', 'necesitas'],
              ['él / ella / usted', 'quiere', 'prefiere', 'necesita'],
              ['nosotros / nosotras', 'queremos (NO change)', 'preferimos (NO change)', 'necesitamos'],
              ['vosotros / vosotras', 'queréis (NO change)', 'preferís (NO change)', 'necesitáis'],
              ['ellos / ellas / ustedes', 'quieren', 'prefieren', 'necesitan'],
            ],
          },
        }),
        ex({
          id: 'u6-s3-e1-2-4',
          number: '1.2, 1.3 & 1.4',
          instructionEs: 'Completa con ejemplos y analiza la irregularidad de querer y preferir.',
          instructionEn: 'Conjugate both stem-changing verbs (querer & preferir) and check the e → ie rule.',
          skills: ['grammar', 'writing'],
          explanation: 'Remember: nosotros and vosotros keep the original «e» (queremos/queréis, preferimos/preferís)!',
          items: [
            conj('3-13-1', 'stem-change-querer', 'querer', 'to want', { yo: 'quiero', tu: 'quieres', el: 'quiere', nosotros: 'queremos', vosotros: 'queréis', ellos: 'quieren' }, 'e → ie except nosotros (queremos) & vosotros (queréis).', 'e>ie'),
            conj('3-13-2', 'stem-change-preferir', 'preferir', 'to prefer', { yo: 'prefiero', tu: 'prefieres', el: 'prefiere', nosotros: 'preferimos', vosotros: 'preferís', ellos: 'prefieren' }, 'Second e → ie except nosotros (preferimos) & vosotros (preferís).', 'e>ie'),
          ],
        }),
        ex({
          id: 'u6-s3-e1-5',
          number: '1.5',
          instructionEs: '¿Qué necesitan Elena y Fran para viajar? Relacionad las imágenes (A–H) con su palabra (1–8).',
          instructionEn: 'Match all 8 essential travel items to pictures A–H.',
          skills: ['vocab'],
          explanation: 'Note feminine «la guía de viajes» (guidebook) vs. «el guía» (person).',
          answerKey: ['A 8 sombrero · B 2 dinero · C 3 maletas · D 7 guía de viajes · E 6 toalla · F 5 libro · G 1 pasaporte · H 4 GPS'],
          items: [
            mc('3-15-a', 'vocab', 'travel-items', 'A (checkered sun hat):', ['sombrero', 'toalla', 'maletas', 'GPS'], 'sombrero', 'el sombrero = hat.'),
            mc('3-15-b', 'vocab', 'travel-items', 'B (euro coins and banknotes):', ['dinero', 'pasaporte', 'libro', 'guía de viajes'], 'dinero', 'el dinero = money.'),
            mc('3-15-c', 'vocab', 'travel-items', 'C (stack of colorful suitcases):', ['maletas', 'toalla', 'sombrero', 'GPS'], 'maletas', 'las maletas = suitcases.'),
            mc('3-15-d', 'vocab', 'travel-items', 'D («Descubrir España» book):', ['guía de viajes', 'libro', 'pasaporte', 'dinero'], 'guía de viajes', 'la guía de viajes = travel guidebook.'),
            mc('3-15-e', 'vocab', 'travel-items', 'E (pink folded beach towel):', ['toalla', 'sombrero', 'maletas', 'libro'], 'toalla', 'la toalla = towel.'),
            mc('3-15-f', 'vocab', 'travel-items', 'F (open hardcover novel):', ['libro', 'guía de viajes', 'pasaporte', 'toalla'], 'libro', 'el libro = book.'),
            mc('3-15-g', 'vocab', 'travel-items', 'G (burgundy Spain passport):', ['pasaporte', 'dinero', 'guía de viajes', 'GPS'], 'pasaporte', 'el pasaporte = passport.'),
            mc('3-15-h', 'vocab', 'travel-items', 'H (car navigation screen):', ['GPS', 'pasaporte', 'dinero', 'sombrero'], 'GPS', 'el GPS = GPS navigator.'),
          ],
        }),
        ex({
          id: 'u6-s3-e1-6-2',
          number: '1.6 & 2 (Grupo cooperativo)',
          instructionEs: 'Comparad las listas de cosas necesarias y planificad unas vacaciones en grupo.',
          instructionEn: 'Practice «necesitar + infinitive / noun» (no extra preposition!).',
          skills: ['speaking', 'writing'],
          explanation: 'Model: «Para viajar a Cabo de Gata, Elena necesita llevar un libro para leer en la playa.» / «También necesita una maleta grande.»',
          modelAnswer: [
            { es: 'Para viajar a Málaga necesito un sombrero, una toalla y una guía de viajes.', en: 'To travel to Málaga I need a hat, a towel, and a travel guide.' },
          ],
          items: [
            tiles('3-2-1', 'grammar', 'necesitar-usage', 'Build: “Elena needs to bring a book to read.”', 'Elena necesita llevar un libro para leer.', 'necesitar + infinitive (NO «de»!).'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 4. ¿POR QUÉ? / PORQUE                                                  */
    /* ===================================================================== */
    {
      id: 'u6-s4',
      number: '4',
      titleEs: '¿Por qué? / Porque',
      titleEn: 'Intonation & Why? / Because',
      pages: 'p. 65',
      intro: 'Declarative vs. interrogative intonation patterns and the classic exam trap: ¿por qué? (two words, accent) vs. porque (one word, no accent).',
      blocks: [
        g({
          id: 'u6-s4-g1',
          titleEs: 'La entonación enunciativa e interrogativa',
          titleEn: 'Statement vs. question intonation',
          explanation: [
            '• Declarative statement (enunciativa): gentle fall at the end — «Jaime quiere ir a la playa.» (↓)',
            '• Yes/no question (interrogativa ascendente): rises at the end — «¿Quieres algo?» (↑)',
            '• Wh-question (interrogativa descendente): starts high on the question word and falls — «¿Dónde vives?» (↓)',
          ],
        }),
        ex({
          id: 'u6-s4-e1-2',
          number: '1 & 2',
          instructionEs: 'Escucha y marca los enunciados interrogativos (I) y enunciativos (E).',
          instructionEn: 'Listen and distinguish questions (I) from statements (E).',
          skills: ['listening'],
          explanation: 'Listen carefully to the pitch curve — in Spanish, word order is often identical between statements and questions!',
          audioReconstructed: true,
          items: [
            listen('4-2-1', 'intonation', '1. Listen: Interrogativa (I) or Enunciativa (E)?', '¿Quieres ir a la playa?', ['Interrogativa (I)', 'Enunciativa (E)'], 'Interrogativa (I)', 'Rising question intonation: ¿Quieres ir a la playa?'),
            listen('4-2-2', 'intonation', '2. Listen: Interrogativa (I) or Enunciativa (E)?', 'Jaime quiere ir a la playa.', ['Enunciativa (E)', 'Interrogativa (I)'], 'Enunciativa (E)', 'Falling statement intonation.'),
            listen('4-2-3', 'intonation', '3. Listen: Interrogativa (I) or Enunciativa (E)?', '¿Dónde vives?', ['Interrogativa (I)', 'Enunciativa (E)'], 'Interrogativa (I)', 'Wh-question: starts high on ¿Dónde? and falls.'),
            listen('4-2-4', 'intonation', '4. Listen: Interrogativa (I) or Enunciativa (E)?', 'Necesito un pasaporte.', ['Enunciativa (E)', 'Interrogativa (I)'], 'Enunciativa (E)', 'Statement.'),
          ],
        }),
        g({
          id: 'u6-s4-g2',
          titleEs: '¿Por qué? / Porque',
          titleEn: 'Why? (question) vs. Because (answer)',
          explanation: [
            '• ¿Por qué? (to ask): written as TWO words, with stress and written accent on é.',
            '• Porque (to answer): written as ONE word, NO accent mark, with stress on o.',
          ],
          tips: ['Memory trick: Question = separated + tilde (¿por qué?); Answer = glued together + no tilde (porque).'],
        }),
        ex({
          id: 'u6-s4-e2-1',
          number: '2.1',
          instructionEs: 'Vamos a jugar a los disparates con ¿por qué? y porque.',
          instructionEn: 'Practice choosing between «por qué» and «porque» in Q&A pairs.',
          skills: ['writing', 'grammar'],
          explanation: 'Ask with «por qué» (2 words + accent); answer with «porque» (1 word, no accent).',
          items: [
            fill('4-21-1', 'orthography', 'porque-vs-por-que', '¿_____ _____ vas en metro?', 'Por qué', 'Question → two words + accent on é!', { acceptedAnswers: ['por qué'], isTrap: true }),
            fill('4-21-2', 'orthography', 'porque-vs-por-que', '_____ es más rápido y económico.', 'Porque', 'Answer → one word, no accent!', { acceptedAnswers: ['porque'], isTrap: true }),
            fill('4-21-3', 'orthography', 'porque-vs-por-que', '¿_____ _____ prefieres Cabo de Gata?', 'Por qué', 'Question → two words + accent on é!', { acceptedAnswers: ['por qué'], isTrap: true }),
            fill('4-21-4', 'orthography', 'porque-vs-por-que', '_____ quiero practicar submarinismo.', 'Porque', 'Answer → one word, no accent!', { acceptedAnswers: ['porque'], isTrap: true }),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 5. MI SANTIAGO QUERIDO (CULTURA)                                       */
    /* ===================================================================== */
    {
      id: 'u6-s5',
      number: '5',
      titleEs: 'Mi Santiago querido',
      titleEn: 'My beloved Santiago',
      pages: 'pp. 66–67',
      intro: 'Discover Santiago de Chile, learn Chilean words (harto/a, cuadra), and master formal vs. informal street directions.',
      blocks: [
        ex({
          id: 'u6-s5-e1',
          number: '1 & 2 (Cultura / Intercultura)',
          instructionEs: 'Lee el artículo sobre Santiago de Chile y completa la ficha informativa.',
          instructionEn: 'Read the travel article on Santiago de Chile and fill in its 6 fact-sheet fields.',
          skills: ['reading', 'writing'],
          context: SANTIAGO_TEXT,
          contextTitle: 'Viajes y turismo: Santiago de Chile',
          explanation: 'Chilean Spanish tip (p. 66): «harto/a» = mucho, demasiado; «cuadra» = calle o manzana (city block).',
          answerKey: [
            'Nombre: Santiago de Chile · Población: más de cinco millones de habitantes',
            'Ubicación: en el centro de Chile (entre los Andes y el océano Pacífico)',
            'Monumentos nacionales: Plaza de Armas (Catedral Metropolitana), Palacio de la Moneda',
            'Museos: Museo Histórico Nacional y Museo de Bellas Artes',
            'Lugares de interés turístico: el río Mapocho y el Cerro Santa Lucía',
          ],
          items: [
            fill('5-1-1', 'reading', 'santiago-chile', 'Nombre: _____ de Chile.', 'Santiago', 'Santiago de Chile.'),
            mc('5-1-2', 'reading', 'santiago-chile', 'Ubicación: ¿entre qué dos accidentes geográficos está Santiago?', ['la cordillera de los Andes y el océano Pacífico', 'el mar Mediterráneo y los Pirineos', 'el río Mapocho y el mar', 'el océano Atlántico y los Andes'], 'la cordillera de los Andes y el océano Pacífico', 'Santiago has NO sea — it sits between the Andes and the Pacific.'),
            mc('5-1-3', 'reading', 'santiago-chile', 'What is the Palacio de la Moneda?', ['residencia del presidente de la República de Chile', 'un museo de arte', 'la catedral', 'un parque natural'], 'residencia del presidente de la República de Chile', 'Famous national monument in Santiago.'),
            mc('5-1-4', 'vocab', 'chilean-spanish', 'In Chilean Spanish, what does «cuadra» mean?', ['calle o manzana (city block)', 'mucho / demasiado', 'bicicleta', 'plaza'], 'calle o manzana (city block)', '«harto/a» = mucho/demasiado; «cuadra» = city block.'),
          ],
        }),
        g({
          id: 'u6-s5-g1',
          titleEs: 'Pedir y dar información espacial (direcciones)',
          titleEn: 'Asking for and giving street directions',
          explanation: ['Match the verb ending to formal (usted) vs. informal (tú)!'],
          table: {
            headers: ['Function', 'Formal (usted)', 'Informal (tú)'],
            rows: [
              ['Get attention', 'Oiga, por favor…', 'Oye, por favor…'],
              ['Go straight', 'Siga todo recto.', 'Sigue todo recto.'],
              ['Turn right / left', 'Gire a la derecha / a la izquierda.', 'Gira a la derecha / a la izquierda.'],
              ['Cross', 'Cruce la plaza / la calle.', 'Cruza la plaza / la calle.'],
            ],
          },
        }),
        ex({
          id: 'u6-s5-e3',
          number: '3 & 3.1',
          instructionEs: 'Escucha el diálogo y señala el recorrido hasta el Cerro Santa Lucía. / Indica cómo llegar a la Universidad de Chile, Universidad Católica y Palacio de la Moneda.',
          instructionEn: 'Follow street directions on the downtown Santiago map and contrast usted vs. tú commands.',
          skills: ['listening', 'speaking'],
          explanation: 'Remember: never mix formal «Oiga» with informal «sigue / gira / cruza»!',
          audioReconstructed: true,
          modelAnswer: [
            { es: 'Oiga, por favor, siga todo recto por San Pablo, gire a la derecha en Santa Lucía y cruce la calle.', en: 'Excuse me, go straight on San Pablo, turn right onto Santa Lucía, and cross the street.' },
          ],
          items: [
            mc('5-3-1', 'functional', 'directions-register', 'Choose the consistently FORMAL (usted) set of directions:', ['Oiga, por favor: siga todo recto, gire a la derecha y cruce la calle.', 'Oye, por favor: siga todo recto, gira a la derecha y cruce la calle.', 'Oiga, por favor: sigue todo recto, gira a la derecha y cruza la calle.', 'Oye, por favor: sigue todo recto, gire a la izquierda y cruza.'], 'Oiga, por favor: siga todo recto, gire a la derecha y cruce la calle.', 'usted: Oiga, siga, gire, cruce!', { isTrap: true }),
            listen('5-3-2', 'directions-listening', 'Listen to Antonio’s directions. Which direction does he turn?', 'Siga todo recto dos cuadras y gire a la izquierda en la Plaza de Armas.', ['a la izquierda', 'a la derecha', 'todo recto sin girar', 'atrás'], 'a la izquierda', '«gire a la izquierda» = turn left.'),
            tiles('5-3-3', 'functional', 'directions-register', 'Build (informal tú): “Go straight ahead and turn right.”', 'Sigue todo recto y gira a la derecha.', 'tú: sigue + gira.'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* ✓. ¿QUÉ HE APRENDIDO?                                                  */
    /* ===================================================================== */
    {
      id: 'u6-s6',
      number: '✓',
      titleEs: '¿Qué he aprendido?',
      titleEn: 'What have I learned? (self-assessment)',
      pages: 'p. 67',
      intro: 'Unit 6 self-assessment covering transport, adjectives, destinations, packing lists, spatial/price expressions, and all cities in the unit.',
      blocks: [
        ex({
          id: 'u6-s6-e1-6',
          number: '1–6',
          instructionEs: 'Repasa los medios de transporte, adjetivos, destinos, objetos de viaje, expresiones espaciales/precio y ciudades de la unidad.',
          instructionEn: 'Quick self-test across all Unit 6 themes.',
          skills: ['review', 'vocab', 'speaking'],
          explanation: 'Cities appearing in Unit 6: Barcelona, Málaga, San Sebastián, Madrid (España); México D.F. (México); Santiago de Chile (Chile).',
          modelAnswer: [
            { es: 'Ciudades: Barcelona, Málaga, San Sebastián y Madrid (España); México D.F. (México); Santiago de Chile (Chile).', en: 'All cities in Unit 6' },
            { es: 'Precio: ¿Sabes cuánto cuesta el billete? — Cuesta dos euros.', en: 'Price exchange' },
          ],
          items: [
            mc('6-5-1', 'functional', 'unit6-review', 'Which expression asks for the price of a ticket?', ['¿Sabes cuánto cuesta el billete?', '¿Dónde está el museo?', '¿Por qué vas a pie?', '¡De nada!'], '¿Sabes cuánto cuesta el billete?', 'costar = to cost.'),
            mc('6-6-1', 'reading', 'unit6-review', 'Which city-country pair is WRONG?', ['Santiago de Chile — Argentina', 'Barcelona — España', 'México D.F. — México', 'San Sebastián — España'], 'Santiago de Chile — Argentina', 'Santiago is the capital of Chile!'),
          ],
        }),
        ex({
          id: 'u6-s6-e7-8',
          number: '7 & 8',
          instructionEs: 'Reflexiona sobre los contenidos de la unidad y sobre la comprensión de los textos.',
          instructionEn: 'Self-reflection on what felt easiest, hardest, and how the activities helped you understand the texts.',
          skills: ['review'],
          explanation: 'Mark complete once you have reviewed Unit 6.',
          items: [],
        }),
      ],
    },
  ],
};

/** All auto-graded items from the Unit 6 textbook walkthrough, flattened. */
export const unit6BookDrills: DrillItem[] = unit6Book.sections.flatMap((s) =>
  s.blocks.flatMap((b) => (b.kind === 'exercise' ? b.items : []))
);
