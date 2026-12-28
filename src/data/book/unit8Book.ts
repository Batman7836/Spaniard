import type {
  BookExerciseBlock,
  BookGrammarBlock,
  BookLesson,
  ConjugationVerbData,
  DrillItem,
  ExamCategory,
} from '../../types/curriculum';

/**
 * Unit 8 «¿A cenar o al cine?» — textbook walkthrough (pages 78–87).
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
  return { id: `u8-b-${id}`, unit: 8, type: 'multiple-choice', category, ruleTag, prompt, options, answer, explanation, ...extra };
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
  return { id: `u8-b-${id}`, unit: 8, type: 'fill-blank', category, ruleTag, prompt, answer, explanation, ...extra };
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
    id: `u8-b-${id}`,
    unit: 8,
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
    id: `u8-b-${id}`,
    unit: 8,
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
  stemChange: ConjugationVerbData['stemChange'] = 'irregular',
  reflexive = false
): DrillItem {
  return {
    id: `u8-b-${id}`,
    unit: 8,
    type: 'conjugation-grid',
    category: 'grammar',
    ruleTag,
    prompt: `Conjugate «${infinitive}» (${meaning}) using indirect object pronouns.`,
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

const ANA_BLOG_POST =
  'www.gustosycolores.blog.net — Parejas de diferente nacionalidad: él y ella. ¿Es fácil o difícil?\n\n' +
  'Ana dice…\n' +
  'Me llamo Ana, soy española y llevo un tiempo saliendo con un chico colombiano. Nos llevamos muy bien y nos reímos mucho juntos pero… venimos de culturas muy distintas y nuestros gustos son muchas veces opuestos. ' +
  'A Luis Felipe le gusta el fútbol y navegar por Internet horas y horas. A mí, en cambio, [1] _____ las series en televisión y las películas en 3D. ' +
  'A los dos nos gusta muchísimo salir a bailar los sábados por la noche, así que ahí no tenemos problemas. Lo más difícil es con la comida. ' +
  'A Luis Felipe [2] _____ y la comida colombiana en general. A mí, en cambio, me resulta un poco pesada. ' +
  'De todos modos, los dos nos adaptamos: a él [3] _____ y a mí me encanta la bandeja paisa. [4] _____ y no lo tomamos nunca. ' +
  'Bueno…, como veis, somos muy diferentes, pero lo que hay entre nosotros es muy bonito y creo que los dos aprendemos de la cultura del otro.';

const MADRID_RADIO_RECONSTRUCTED =
  'Programa de radio — Encuesta a jóvenes universitarios madrileños (reconstrucción TTS):\n' +
  '1. Ir a conciertos de música moderna: 74% (les encanta).\n' +
  '2. Hacer deporte: 68% (les encanta).\n' +
  '3. Salir con amigos / tomar unas copas: 64%.\n' +
  '4. Ir al cine: 58%.\n' +
  '5. Viajar: 55%.\n' +
  '6. Navegar por Internet: 52%.\n' +
  '7. Ver la televisión: 36%.\n' +
  '8. Leer libros o periódicos: 28%.\n' +
  '9. Escuchar la radio para informarse: 8% (odian escuchar la radio para informarse).';

const MED_DIET_DEF =
  'La dieta mediterránea es una dieta equilibrada y sana basada en los alimentos tradicionales de España, Francia, Italia, Grecia, Malta y otros países del mar Mediterráneo. ' +
  'Consiste en tomar frutas, verduras, legumbres, aceite de oliva como grasa esencial, pescado y un consumo bajo de carne y lácteos. ' +
  'La dieta mediterránea es Patrimonio Cultural Inmaterial de la Humanidad.';

const BANDEJA_PAISA_RADIO =
  'Radio Caracol — Hoy por hoy (reconstrucción TTS):\n' +
  'La bandeja paisa es un plato tradicional de COLOMBIA (NO de Venezuela), concretamente de la región de Antioquia. ' +
  'Sus ingredientes típicos son: arroz, huevo frito, fríjoles, arepa, aguacate, carne molida, chicharrón, chorizo y plátano maduro — ' +
  'NO lleva manzana ni pescado. Por su alto contenido en carne y fritos, no se considera cocina mediterránea.';

const SPAIN_MEALS_TEXT =
  'En España la primera comida del día –el desayuno– no es muy abundante. La mayoría de la gente toma café con leche, tostadas, algún bollo o galletas. El horario depende de la hora de levantarse: puede ir desde las 6 hasta las 9 de la mañana. En cambio, en muchos países de Latinoamérica el desayuno es la comida más importante y abundante del día.\n\n' +
  'El almuerzo es la comida entre el desayuno y la comida del mediodía. Aproximadamente a las 10:30h, muchas personas suelen tomar otra vez un café con leche, un pequeño bocadillo, una pieza de fruta, etc. En muchos países hispanoamericanos y en algunas zonas de España, se utiliza la palabra almorzar para hablar de la comida del mediodía.\n\n' +
  'La comida, en España, es la comida principal del día. Se toma un primer plato: verduras, legumbres, arroz… y un segundo plato: carne o pescado. A continuación se toma el postre: algo de fruta o algún dulce. Es costumbre acompañar la comida con vino y tomar café después del postre. El horario de la comida suele ser entre las 14:00h y las 16:00h. Para los españoles es muy importante disfrutar de la comida y lo usual es utilizar una hora para comer.\n\n' +
  'La merienda es a media tarde, pero muy pocas personas meriendan. Entre los niños es frecuente tomar un bocadillo, un bollo o zumo de fruta al salir de la escuela. La hora de la merienda suele ser entre las 17:00h y las 18:00h.\n\n' +
  'La última comida del día es la cena. Se toma algo ligero como sopa, verduras, huevos, queso, fruta… El horario depende de la hora de salida del trabajo. Algunas personas cenan sobre las 20:30h, pero lo más habitual es después de las 21:00h y los fines de semana, más tarde.';

/* ---------------------------- lesson data ---------------------------- */

export const unit8Book: BookLesson = {
  bookTitle: 'nuevo PRISMA A1 · Unidad 8 — ¿A cenar o al cine?',
  pages: 'pp. 78–87',
  objectives: [
    {
      label: 'Contenidos funcionales (What you will do)',
      items: [
        'Express likes, dislikes, and preferences',
        'Ask others about their likes and preferences',
        'Express agreement and disagreement (también / tampoco / sí / no)',
        'Express physical pain, symptoms, and discomfort',
      ],
    },
    {
      label: 'Contenidos gramaticales (Grammar)',
      items: [
        'Verbs like gustar and encantar (interesar, importar, parecer)',
        'Doler (o > ue) and tener dolor de…',
        'Indirect object pronouns (me, te, le, nos, os, les)',
        'Quantity adjectives (agree) and adverbs (invariable): nada, poco, demasiado, bastante, mucho…',
        'Agreement markers: también / tampoco',
      ],
    },
    {
      label: 'Tipos de texto y léxico (Vocabulary)',
      items: [
        'Building a statistical preference chart',
        'Leisure and free-time activities (collocations)',
        'Eating habits vocabulary, foods, and Spain’s 5 daily meals',
        'Parts of the human body & home remedies for pain',
      ],
    },
    {
      label: 'El componente estratégico (Learning strategies)',
      items: ['Strategies for overcoming difficulties while learning Spanish (word families, visual memory, remedies)'],
    },
    {
      label: 'Contenidos culturales (Culture)',
      items: [
        'Eating habits in Spain and Latin America',
        'The Mediterranean diet (UNESCO Intangible Cultural Heritage)',
        'La bandeja paisa: a traditional dish of Antioquia, Colombia',
      ],
    },
    {
      label: 'Ortografía / Fonética (Spelling & sounds)',
      items: ['Contrast of /l/, /r/, and /rr/, and the spelling rules for r / rr'],
    },
  ],
  sections: [
    /* =========================== SECTION 1 =========================== */
    {
      id: 'u8-s1',
      number: '1',
      titleEs: 'Disfruta de tu tiempo libre',
      titleEn: 'Enjoy your free time',
      pages: 'pp. 78–79',
      intro: 'Master exact Spanish verb collocations for sports, games, music, outings, and weekend plans.',
      blocks: [
        ex({
          id: 'u8-s1-e1',
          number: '1 & 1.1',
          instructionEs: 'Observad las imágenes. Completad las frases con los verbos del recuadro: tomar, ver, ir, jugar, tocar, salir.',
          instructionEn: 'Match the 6 leisure verbs to photos A–H (p. 78).',
          skills: ['vocab', 'speaking'],
          contextTitle: 'Photos A–H (p. 78)',
          context:
            'A: Men playing soccer — _____ al fútbol / al baloncesto / a la pelota.\n' +
            'B: Smiling woman having coffee — _____ un café / unas copas.\n' +
            'C: Two people watching a movie on TV — _____ una película / una obra de teatro.\n' +
            'D: Couple sunbathing at the beach — _____ el sol.\n' +
            'E: Shopping in a supermarket aisle — _____ / _____ de compras / de tapas / a un concierto.\n' +
            'F: Man playing an electric guitar — _____ la guitarra / el piano.\n' +
            'G: Family packed into car for vacation — _____ / _____ de vacaciones / al campo / a comer.\n' +
            'H: Couple playing chess — _____ a las cartas / al ajedrez.',
          explanation: 'All photos show free-time activities! Watch the two classic English-speaker traps: sports/games use «jugar A + article» (jugar al fútbol), while musical instruments use «tocar + article» with NO «a» (tocar la guitarra).',
          answerKey: [
            'A: jugar (al fútbol / al baloncesto / a la pelota)',
            'B: tomar (un café / unas copas)',
            'C: ver (una película / una obra de teatro)',
            'D: tomar (el sol)',
            'E: ir / salir (de compras / de tapas / a un concierto)',
            'F: tocar (la guitarra / el piano)',
            'G: ir / salir (de vacaciones / al campo / a comer)',
            'H: jugar (a las cartas / al ajedrez)',
          ],
          items: [
            fill('1-1-a', 'vocab', 'u8-colloc-jugar', 'A: _____ al fútbol / al baloncesto / a la pelota.', 'jugar', 'Sports and games always take «jugar a + article».', { acceptedAnswers: ['jugar', 'Jugar'] }),
            fill('1-1-b', 'vocab', 'u8-colloc-tomar', 'B & D: _____ un café / unas copas / el sol.', 'tomar', '«Tomar el sol» = to sunbathe; «tomar un café / unas copas» = to have coffee/drinks.', { acceptedAnswers: ['tomar', 'Tomar'] }),
            fill('1-1-c', 'vocab', 'u8-colloc-ver', 'C: _____ una película / una obra de teatro.', 'ver', 'Use «ver» for films, TV series, and plays.', { acceptedAnswers: ['ver', 'Ver'] }),
            fill('1-1-f', 'vocab', 'u8-colloc-tocar', 'F: _____ la guitarra / el piano.', 'tocar', 'TRAP: Musical instruments use «tocar» (NEVER jugar) and NO «a»!', { acceptedAnswers: ['tocar', 'Tocar'], isTrap: true }),
            mc('1-1-e', 'vocab', 'u8-colloc-irsalir', 'E & G: Which pair fits «de compras / de tapas / de vacaciones / al campo / a comer»?', ['tomar / ver', 'ir / salir', 'jugar / tocar', 'hacer / leer'], 'ir / salir', 'Both «ir» and «salir» pair naturally with these outings.'),
            mc('1-1-h', 'grammar', 'u8-colloc-trap', 'Pick the CORRECT sentence:', ['Juego la guitarra y toco fútbol.', 'Toco la guitarra y juego al fútbol.', 'Juego a la guitarra y juego fútbol.', 'Toco al piano y juego a ajedrez.'], 'Toco la guitarra y juego al fútbol.', 'tocar + instrument (no a); jugar + a + el/la + sport/game.', { isTrap: true }),
          ],
        }),
        g({
          id: 'u8-g-leisure',
          titleEs: 'Recuerda: otros verbos de ocio',
          titleEn: 'Leisure collocation table & extra verbs (p. 79)',
          explanation: ['Keep each verb paired with its exact noun partners — memorize collocations as chunks rather than single words.'],
          table: {
            headers: ['Verb', 'Book Collocations', 'Extra Examples'],
            rows: [
              ['TOMAR', 'un café, unas copas, el sol', 'una infusión, un zumo'],
              ['VER', 'una película, una obra de teatro', 'una serie, un partido'],
              ['IR / SALIR', 'de compras, de tapas, a un concierto, de vacaciones, al campo, a comer', 'al cine, a bailar'],
              ['TOCAR', 'la guitarra, el piano', 'el violín, la batería'],
              ['JUGAR (u > ue)', 'al fútbol, al baloncesto, a la pelota, a las cartas, al ajedrez', 'al tenis, a videojuegos'],
              ['Otros (Recuerda)', 'escuchar música, leer un libro/periódico, hacer deporte, navegar por Internet/la Red', 'pasear, viajar'],
            ],
          },
        }),
        ex({
          id: 'u8-s1-e1-2',
          number: '1.2',
          instructionEs: 'Colocad las actividades anteriores en la tabla (TOMAR, VER, IR/SALIR, TOCAR, JUGAR) y añadid dos ejemplos más a cada columna.',
          instructionEn: 'Sort the collocations into the 5-column chart (p. 79) plus the 6-step Grupo cooperativo classification task.',
          skills: ['vocab', 'writing', 'speaking'],
          explanation: 'Notice some activities (like «a comer» or «de tapas») involve going out, while «tomar el sol» uses tomar rather than *hacer el sol.',
          answerKey: [
            'TOMAR (5): un café, unas copas, el sol + 2 (un refresco, el aire)',
            'VER (4): una película, una obra de teatro + 2 (la televisión, un concierto)',
            'IR/SALIR (8): de compras, de tapas, a un concierto, de vacaciones, al campo, a comer + 2 (al cine, a bailar)',
            'TOCAR (4): la guitarra, el piano + 2 (el violín, la flauta)',
            'JUGAR (7): al fútbol, al baloncesto, a la pelota, a las cartas, al ajedrez + 2 (al tenis, al póker)',
          ],
          items: [
            mc('1-2-1', 'vocab', 'u8-sort-colloc', 'Which phrase belongs in the «TOMAR» column?', ['al ajedrez', 'el sol', 'una obra de teatro', 'el piano'], 'el sol', '«Tomar el sol» = to sunbathe.'),
            mc('1-2-2', 'vocab', 'u8-sort-colloc', 'Which phrase belongs in the «JUGAR» column?', ['a las cartas', 'de tapas', 'el piano', 'unas copas'], 'a las cartas', '«Jugar a las cartas» = to play cards.'),
          ],
        }),
        ex({
          id: 'u8-s1-e2',
          number: '2 & 2.1',
          instructionEs: 'Este fin de semana vais a pasarlo juntos. Elaborad una agenda de actividades de ocio (Viernes, Sábado, Domingo).',
          instructionEn: 'Negotiate and build a weekend leisure planner (Friday–Sunday: morning, afternoon, night).',
          skills: ['speaking', 'writing'],
          contextTitle: 'Useful dialogue (p. 79)',
          context: '— El viernes por la tarde, ¿vamos al cine?\n— Sí, buena idea. / No, mejor, ¿vamos al teatro?\n— Vale, perfecto.',
          explanation: 'Use «¿vamos al…?», accept with «Sí, buena idea» / «Vale, perfecto», or counter-propose with «No, mejor…».',
          modelAnswer: [
            { es: 'Viernes noche: ir de tapas y tomar unas copas. Sábado tarde: ir de compras y ver una película. Domingo mañana: salir al campo y jugar a las cartas.', en: 'Sample weekend itinerary combining Unit 8 collocations.' },
          ],
          items: [
            tiles('1-2p-1', 'functional', 'u8-plans', 'Order the words to propose a Friday plan:', 'El viernes por la tarde, ¿vamos al cine?', 'Time expression first, then «¿vamos a + place?».'),
            mc('1-2p-2', 'functional', 'u8-plans', 'How do you politely reject a plan and suggest an alternative?', ['No, mejor, ¿vamos al teatro?', 'A mí tampoco.', 'Me duele la cabeza.', 'Odio el teatro.'], 'No, mejor, ¿vamos al teatro?', '«No, mejor…» means "No, better yet… / let’s … instead."'),
          ],
        }),
      ],
    },

    /* =========================== SECTION 2 =========================== */
    {
      id: 'u8-s2',
      number: '2',
      titleEs: 'Para gustos, los colores',
      titleEn: 'Different strokes for different folks',
      pages: 'pp. 80–82',
      intro: 'Learn gustar and encantar with indirect object pronouns, the 7-step intensity scale, the Madrid university survey, and the 4-way agreement matrix.',
      blocks: [
        ex({
          id: 'u8-s2-e1',
          number: '1',
          instructionEs: 'Lee el comentario de Ana en el foro y coloca las frases del recuadro en su lugar correspondiente.',
          instructionEn: 'Read Ana’s blog post about her Colombian boyfriend Luis Felipe (p. 80) and fill the 4 blanks.',
          skills: ['reading', 'grammar'],
          contextTitle: 'www.gustosycolores.blog.net (p. 80)',
          context: ANA_BLOG_POST,
          explanation: 'Look at whether the noun after each blank is singular (gusta: la tortilla de patatas, el gazpacho) or plural (gustan: las series, las arepas), and check the crossed-out food photos (gazpacho crossed out for both!).',
          answerKey: [
            '[1] me gustan',
            '[2] le gustan las arepas',
            '[3] le gusta la tortilla de patatas',
            '[4] No nos gusta nada el gazpacho',
          ],
          items: [
            fill('2-1-1', 'grammar', 'u8-ana-blog', '[1] A mí, en cambio, _____ las series en televisión y las películas en 3D.', 'me gustan', 'Plural subject «las series y las películas» → me gustan.', { acceptedAnswers: ['me gustan'] }),
            fill('2-1-2', 'grammar', 'u8-ana-blog', '[2] A Luis Felipe _____ y la comida colombiana en general.', 'le gustan las arepas', '«las arepas» is plural → le gustan las arepas.', { acceptedAnswers: ['le gustan las arepas'] }),
            fill('2-1-3', 'grammar', 'u8-ana-blog', '[3] De todos modos, los dos nos adaptamos: a él _____ y a mí me encanta la bandeja paisa.', 'le gusta la tortilla de patatas', '«la tortilla de patatas» is singular → le gusta.', { acceptedAnswers: ['le gusta la tortilla de patatas'] }),
            fill('2-1-4', 'grammar', 'u8-ana-blog', '[4] _____ y no lo tomamos nunca.', 'No nos gusta nada el gazpacho', '«el gazpacho» is singular and masculine («lo»!).', { acceptedAnswers: ['No nos gusta nada el gazpacho', 'no nos gusta nada el gazpacho'] }),
          ],
        }),
        g({
          id: 'u8-g-gustar',
          titleEs: 'El verbo gustar y grados de intensidad',
          titleEn: 'gustar, encantar, indirect pronouns & intensity scale (pp. 80–81)',
          explanation: [
            'The thing you like is the SUBJECT of the verb: use «gusta» before a singular noun OR one/more infinitives; use «gustan» before a plural noun.',
            'Indirect object pronouns (me, te, le, nos, os, les) tell WHO likes it. Optional «a mí / a ti / a él…» adds emphasis or contrast.',
            'Verbs that work just like gustar: encantar, interesar, importar, doler, parecer.',
          ],
          table: {
            headers: ['Intensity', 'Example', 'Note'],
            rows: [
              ['Max (+)', 'Amo / Adoro los dulces.', 'Normal conjugation (yo, tú, él…).'],
              ['Very high (+)', '(A mí) me encanta viajar al extranjero.', 'Same degree as gustar muchísimo!'],
              ['Very high (+)', '(A ti) te gusta muchísimo el cine.', 'Singular noun / infinitive → gusta.'],
              ['High (+)', '(A él/ella/Ud.) le gusta mucho bailar.', 'Infinitive → ALWAYS singular gusta.'],
              ['Mid (+)', '(A nosotros/as) nos gustan bastante los pasteles.', 'Plural noun → gustan.'],
              ['Low (−)', '(A vosotros/as) no os gusta demasiado ver el fútbol.', 'demasiado = not very much / too much.'],
              ['Zero (−)', '(A ellos/as/Uds.) no les gusta nada viajar en coche.', 'no … nada = not at all.'],
              ['Min (−)', 'Odio hacer deporte.', 'Normal conjugation (yo odio).'],
            ],
          },
          tips: [
            'TRAP: Never use «se» instead of «le/les» with gustar, and never say *«me gusta las series»!',
            'Two infinitives still take singular «gusta»: «Me gusta bailar y cantar» (NOT *gustan!).',
          ],
        }),
        ex({
          id: 'u8-s2-e1-1',
          number: '1.1, 1.2 & 1.3',
          instructionEs: 'Relaciona las tres columnas (gusta / gustan), compara encantar con gustar y escribe una respuesta a Ana en el foro.',
          instructionEn: 'Match the gustar grammar rule (p. 80), compare encantar vs. gustar muchísimo (p. 80), drill full pronoun grids, and write a forum reply (p. 81).',
          skills: ['grammar', 'writing'],
          explanation: 'Remember: encantar = gustar muchísimo (so never say *«me encanta mucho»!).',
          answerKey: [
            '1. Le gusta → a. + nombre singular (C. el fútbol) Y b. + verbo en infinitivo (A. navegar por Internet)',
            '2. Le gustan → c. + nombre en plural (B. las series)',
            '1.2 — Me encanta el cine = Me gusta muchísimo el cine',
          ],
          modelAnswer: [
            { es: 'Hola, Ana: Yo también tengo una pareja de otro país. A él le encantan las tapas y a mí me gusta mucho la comida mexicana. ¡Lo importante es adaptarse!', en: 'Model forum reply to Ana.' },
          ],
          items: [
            conj('2-11-g1', 'u8-gustar-sg', 'gustar (+ singular/infinitivo)', 'to like something singular / verb', { yo: 'me gusta', tu: 'te gusta', el: 'le gusta', nosotros: 'nos gusta', vosotros: 'os gusta', ellos: 'les gusta' }, 'Always indirect pronoun + singular «gusta».', 'irregular', false),
            conj('2-11-g2', 'u8-gustar-pl', 'gustar (+ plural)', 'to like plural things', { yo: 'me gustan', tu: 'te gustan', el: 'le gustan', nosotros: 'nos gustan', vosotros: 'os gustan', ellos: 'les gustan' }, 'Always indirect pronoun + plural «gustan».', 'irregular', false),
            mc('2-11-1', 'grammar', 'u8-gustar-inf', 'Pick the CORRECT sentence with two infinitives:', ['A Luis le gustan nadar y leer.', 'A Luis le gusta nadar y leer.', 'A Luis se gusta nadar y leer.', 'A Luis gusto nadar y leer.'], 'A Luis le gusta nadar y leer.', 'Infinitives ALWAYS take singular «gusta», even when there are two!', { isTrap: true }),
            mc('2-12-1', 'vocab', 'u8-encantar', 'Which sentence expresses the SAME intensity as «Me encanta viajar»?', ['Me gusta bastante viajar.', 'Me gusta muchísimo viajar.', 'Me gusta un poco viajar.', 'Odio viajar.'], 'Me gusta muchísimo viajar.', 'encantar ≈ gustar muchísimo.'),
          ],
        }),
        ex({
          id: 'u8-s2-e2',
          number: '2, 2.1 & 2.2',
          instructionEs: 'Escucha el programa de radio sobre los universitarios madrileños, completa las actividades y porcentajes y elabora el cuadro estadístico.',
          instructionEn: 'Listening survey on Madrid university students’ free-time habits (Track 36 reconstruction, pp. 81–82).',
          skills: ['listening', 'reading', 'writing'],
          audioReconstructed: true,
          contextTitle: 'Madrid university survey — reconstructed transcript (pp. 81–82)',
          context: MADRID_RADIO_RECONSTRUCTED,
          explanation: 'The top and bottom facts are printed directly in the book: 74% love going to modern music concerts (and doing sports), while students hate listening to the radio for news.',
          answerKey: [
            '1. Ir a conciertos de música moderna — 74% (printed)',
            '9. Escuchar la radio para informarse — mínimo (odian, printed on p. 82)',
          ],
          items: [
            listen('2-2-1', 'reading', 'u8-madrid-survey', 'What percentage of Madrid students go to modern music concerts?', 'Un setenta y cuatro por ciento va a conciertos de música moderna.', ['47%', '64%', '74%', '84%'], '74%', 'Printed directly in row 1 of the p. 81 table: 74%.'),
            mc('2-2-2', 'reading', 'u8-madrid-survey', 'What activity do Madrid university students HATE according to p. 82?', ['Ir a conciertos de música moderna', 'Hacer deporte', 'Escuchar la radio para informarse', 'Ir al cine'], 'Escuchar la radio para informarse', 'Printed at the bottom of the p. 82 chart: «Odian escuchar la radio para informarse.»'),
          ],
        }),
        ex({
          id: 'u8-s2-e2-3',
          number: '2.3 & 2.4',
          instructionEs: 'Intercultura: elaborad un cuadro sobre los gustos de los jóvenes en vuestro país y comparadlo con los universitarios madrileños.',
          instructionEn: 'Compare young people’s free-time preferences in your country with Madrid students (p. 82).',
          skills: ['speaking', 'writing'],
          explanation: 'Use the intensity scale («les encanta», «les gusta muchísimo», «no les gusta nada», «odian») to summarize your chart.',
          modelAnswer: [
            { es: 'En mi país a los jóvenes también les encanta salir con amigos y escuchar música. En cambio, muy pocos escuchan la radio.', en: 'Sample intercultural comparison.' },
          ],
          items: [],
        }),
        g({
          id: 'u8-g-agree',
          titleEs: 'Preguntar y responder sobre gustos (también / tampoco / sí / no)',
          titleEn: 'The 4-way agreement & disagreement matrix (p. 82)',
          explanation: [
            'Your short response depends on TWO things: (1) is the first statement positive or negative? and (2) do you share the same opinion or the opposite?',
          ],
          table: {
            headers: ['Statement', 'Same taste (Agree)', 'Different taste (Disagree)'],
            rows: [
              ['Me gusta(n)… (+)', 'A mí, también. (+)', 'A mí, no. (−)'],
              ['No me gusta(n)… (−)', 'A mí, tampoco. (−)', 'A mí, sí. (+)'],
            ],
          },
          examples: [
            { es: '—No me gustan nada los deportes de riesgo, la verdad… —¿No? A mí, sí. Me encantan. Especialmente el puenting.', en: '—I don’t like extreme sports at all, honestly… —No? I do! I love them. Especially bungee jumping.' },
          ],
          tips: ['TRAP: NEVER answer *«A mí, también» to a negative statement like «No me gusta…» — always use «A mí, tampoco»!'],
        }),
        ex({
          id: 'u8-s2-e3',
          number: '3',
          instructionEs: 'Comenta tus actividades de tiempo libre a tu compañero para que reaccione usando el cuadro.',
          instructionEn: 'Practice all 4 quadrants of agreeing and disagreeing about likes and dislikes (p. 82).',
          skills: ['speaking', 'grammar'],
          explanation: 'Check the polarity first: positive → también / no; negative → tampoco / sí.',
          items: [
            mc('2-3-1', 'functional', 'u8-agree-matrix', '—Me encanta el puenting. —_____ (you ALSO love it!)', ['A mí, tampoco.', 'A mí, también.', 'A mí, sí.', 'A mí, no.'], 'A mí, también.', 'Positive + agree = «A mí, también.»'),
            mc('2-3-2', 'functional', 'u8-agree-matrix', '—No me gusta nada el fútbol. —_____ (you DON’T like it either!)', ['A mí, también.', 'A mí, tampoco.', 'A mí, sí.', 'Yo tampoco no.'], 'A mí, tampoco.', 'Negative + agree = «A mí, tampoco.»', { isTrap: true }),
            mc('2-3-3', 'functional', 'u8-agree-matrix', '—No me gustan los deportes de riesgo. —¿No? _____ Me encantan.', ['A mí, también.', 'A mí, tampoco.', 'A mí, sí.', 'A mí, no.'], 'A mí, sí.', 'Negative + disagree = «A mí, sí.»'),
            mc('2-3-4', 'functional', 'u8-agree-matrix', '—Me gusta muchísimo el gazpacho. —_____ (you DO NOT like it.)', ['A mí, no.', 'A mí, tampoco.', 'A mí, sí.', 'A mí, también.'], 'A mí, no.', 'Positive + disagree = «A mí, no.»'),
          ],
        }),
      ],
    },

    /* =========================== SECTION 3 =========================== */
    {
      id: 'u8-s3',
      number: '3',
      titleEs: '¿Somos lo que comemos?',
      titleEn: 'Are we what we eat?',
      pages: 'pp. 83–85',
      intro: 'Explore the UNESCO Mediterranean diet, correct facts about Colombia’s bandeja paisa, master quantity adjectives vs. invariable adverbs, and read about Spain’s 5 daily meals.',
      blocks: [
        ex({
          id: 'u8-s3-e1',
          number: '1, 1.1 & 1.2',
          instructionEs: '¿Qué países y qué alimentos están relacionados con la dieta mediterránea? Lee la definición y comprueba.',
          instructionEn: 'Identify the 5 core Mediterranean-diet countries and typical foods, then read the UNESCO definition (p. 83).',
          skills: ['reading', 'vocab'],
          contextTitle: 'Definición — La dieta mediterránea (p. 83)',
          context: MED_DIET_DEF,
          explanation: 'From the 10 listed countries (Portugal, España, México, Italia, Gran Bretaña, Francia, Grecia, Malta, Bélgica, Sudáfrica), the definition explicitly names España, Francia, Italia, Grecia, and Malta. Pastries (bollería) and sodas (refrescos) are NOT core elements.',
          answerKey: [
            'Países: España, Francia, Italia, Grecia y Malta',
            'Alimentos clave: fruta, verdura, legumbre, aceite de oliva, pescado (+ consumo bajo de carne y lácteos)',
            'NO típicos: bollería, refrescos',
          ],
          items: [
            mc('3-1-1', 'reading', 'u8-med-diet', 'Which 5 countries are named in the p. 83 Mediterranean diet definition?', ['España, Francia, Italia, Grecia, Malta', 'España, México, Italia, Bélgica, Malta', 'Portugal, España, Francia, Sudáfrica, Gran Bretaña', 'Italia, Grecia, Gran Bretaña, México, Francia'], 'España, Francia, Italia, Grecia, Malta', 'All five border the Mediterranean Sea and appear verbatim in Ex 1.2.'),
            mc('3-1-2', 'vocab', 'u8-med-diet', 'Which two foods from p. 83 are NOT part of the traditional Mediterranean diet?', ['fruta y verdura', 'bollería y refrescos', 'legumbre y pescado', 'aceite de oliva y fruta'], 'bollería y refrescos', 'Sweet pastries and soft drinks are outside the healthy Mediterranean core.'),
            mc('3-1-3', 'reading', 'u8-med-diet', 'What is the essential fat (grasa esencial) of the Mediterranean diet?', ['la bollería', 'el aceite de oliva', 'los refrescos', 'la carne'], 'el aceite de oliva', 'Olive oil is the defining fat of Mediterranean cooking.'),
          ],
        }),
        ex({
          id: 'u8-s3-e2',
          number: '2',
          instructionEs: 'Escucha Radio Caracol (Hoy por hoy), lee la ficha de la bandeja paisa y corrige la información incorrecta.',
          instructionEn: 'Spot and correct the printed errors about Colombia’s bandeja paisa (Track 37 reconstruction, p. 83).',
          skills: ['listening', 'reading'],
          audioReconstructed: true,
          contextTitle: 'Printed card vs. radio correction (p. 83)',
          context:
            'Printed card (contains errors!):\nNombre: Bandeja paisa · País: Venezuela · Región: Antioquia · Ingredientes: manzana, arroz, huevo, pescado, fríjoles, arepa y aguacate.\n\n' +
            BANDEJA_PAISA_RADIO,
          explanation: 'Three corrections: País is COLOMBIA (NOT Venezuela); remove manzana and pescado — authentic bandeja paisa features meat (carne molida, chicharrón, chorizo) and plátano maduro alongside arroz, huevo, fríjoles, arepa, and aguacate.',
          answerKey: [
            'País: Colombia (NOT Venezuela)',
            'Región: Antioquia (correct!)',
            'Eliminar: manzana, pescado',
            'Ingredientes reales: arroz, huevo, fríjoles, arepa, aguacate, carne molida, chicharrón, chorizo, plátano maduro',
          ],
          items: [
            fill('3-2-1', 'reading', 'u8-bandeja', 'Error 1: Bandeja paisa is NOT from Venezuela. What country is it from?', 'Colombia', 'Antioquia is a region of Colombia.', { acceptedAnswers: ['Colombia', 'colombia'] }),
            mc('3-2-2', 'reading', 'u8-bandeja', 'Which two printed ingredients do NOT belong in a traditional bandeja paisa?', ['arroz y huevo', 'fríjoles y arepa', 'manzana y pescado', 'aguacate y fríjoles'], 'manzana y pescado', 'Bandeja paisa is a hearty meat platter — no apple, no fish!'),
          ],
        }),
        g({
          id: 'u8-g-quant-adj',
          titleEs: 'Adjetivos y adverbios de cantidad + Fíjate (demasiado)',
          titleEn: 'Agreeing adjectives vs. invariable adverbs (p. 84)',
          explanation: [
            'When poco/mucho/bastante/demasiado sits BEFORE a NOUN, it acts as an adjective and agrees in number (and gender, except bastante!).',
            'When it modifies a VERB, it acts as an adverb and stays STRICTLY INVARIABLE (ends in -o / bastante).',
          ],
          table: {
            headers: ['Grammar Role', 'Forms', 'Book Examples'],
            rows: [
              ['Uncountable singular + noun', 'poco-a / mucho-a / bastante / demasiado-a', 'demasiado café · bastante agua · demasiada grasa'],
              ['Countable plural + noun', 'pocos-as / muchos-as / bastantes / demasiados-as', 'muchas hamburguesas · bastantes yogures · pocos espaguetis'],
              ['Verb + ADVERB (invariable!)', 'poco / mucho / bastante / demasiado', 'bebo poco · como demasiado'],
            ],
          },
          tips: [
            'Fíjate: «demasiado» ALWAYS has a negative sense ("in excess" / too much): «Me gusta mucho la bollería, pero tiene demasiada grasa, no se debe comer.»',
            '«bastante» NEVER changes for gender (bastante agua, bastante café), only for plural (bastantes yogures).',
          ],
        }),
        ex({
          id: 'u8-s3-e3',
          number: '3 & 3.1',
          instructionEs: 'Clasifica los alimentos de más a menos sanos y justifica usando adjetivos y adverbios de cantidad.',
          instructionEn: 'Rank foods from healthiest (+ SANO) to least healthy (− SANO) and drill quantity agreement (p. 84).',
          skills: ['grammar', 'speaking', 'writing'],
          explanation: 'Remember: after a verb, «demasiado» and «mucho» NEVER change to feminine or plural!',
          modelAnswer: [
            { es: 'Para mí el pescado es muy sano; yo como bastante pescado, cuatro veces a la semana. Yo creo que beber un poco de vino es sano y comer muchos dulces es malo.', en: 'Textbook model answer (p. 84).' },
          ],
          items: [
            fill('3-3-1', 'grammar', 'u8-quant-agree', 'La bollería tiene _____ (demasiado) grasa.', 'demasiada', '«grasa» is feminine singular → demasiada.', { acceptedAnswers: ['demasiada'] }),
            fill('3-3-2', 'grammar', 'u8-quant-agree', 'Mi hermano come _____ (demasiado) después de cenar.', 'demasiado', 'TRAP: Modifies the verb «come» → INVARIABLE «demasiado»!', { acceptedAnswers: ['demasiado'], isTrap: true }),
            mc('3-3-3', 'grammar', 'u8-quant-agree', 'Which form completes «Bebo _____ agua y como _____ yogures»?', ['bastanta / bastantes', 'bastante / bastantes', 'bastante / bastante', 'bastantes / bastante'], 'bastante / bastantes', '«bastante» never takes -a for gender, only -s for plural!', { isTrap: true }),
            mc('3-3-4', 'vocab', 'u8-demasiado-tone', 'What nuance does «demasiado» always carry?', ['Positive ("a wonderful amount")', 'Negative ("in excess / too much")', 'Neutral ("exact amount")', 'Tiny ("almost zero")'], 'Negative ("in excess / too much")', 'Per Fíjate box p. 84, demasiado means «en exceso».'),
          ],
        }),
        ex({
          id: 'u8-s3-e4',
          number: '4, 4.1 & 4.2',
          instructionEs: 'Lee el texto sobre los hábitos alimentarios de los españoles y completa el cuadro (Horario, Nombre, Verbo, Alimentos).',
          instructionEn: 'Read about Spain’s 5 daily meals (pp. 84–85), review the completed table, and compare with your own country.',
          skills: ['reading', 'writing'],
          contextTitle: 'Los hábitos alimentarios de los españoles (p. 84)',
          context: SPAIN_MEALS_TEXT,
          explanation: 'Notice the regional vocabulary trap: in Spain «el almuerzo» is a light ~10:30 snack and «la comida» is the main midday lunch (14:00–16:00). In much of Latin America, «almorzar» IS the main midday lunch!',
          answerKey: [
            '1. Desayuno (desayunar) · 6:00–9:00 / por la mañana · café con leche, tostadas, bollo, galletas',
            '2. Almuerzo (almorzar) · ~10:30 / por la mañana · café con leche, pequeño bocadillo, pieza de fruta',
            '3. Comida (comer) · 14:00–16:00 / al mediodía · 1.º verduras/legumbres/arroz, 2.º carne/pescado, postre, vino y café',
            '4. Merienda (merendar) · 17:00–18:00 / por la tarde · bocadillo pequeño, bollo, zumo (sobre todo niños)',
            '5. Cena (cenar) · desde las 20:30 (>21:00) / por la noche · sopa, verduras, huevos, queso, fruta',
          ],
          modelAnswer: [
            { es: 'En mi país hacemos tres comidas principales. El desayuno es abundante, almorzamos sobre las 12:30 y cenamos más pronto que en España, sobre las 19:00.', en: 'Sample comparison text for Ex 4.1–4.2.' },
          ],
          items: [
            mc('3-4-1', 'reading', 'u8-5-meals', 'Which meal is the MAIN meal of the day in Spain (14:00–16:00)?', ['el desayuno', 'el almuerzo', 'la comida', 'la merienda'], 'la comida', 'In Spain, «la comida» has 1st course, 2nd course, dessert, wine & coffee (~1 hour).'),
            mc('3-4-2', 'reading', 'u8-5-meals', 'In much of Latin America, what does «almorzar» refer to?', ['A late dinner after 21:00', 'The midday lunch', 'A children’s afternoon snack', 'A light morning toast'], 'The midday lunch', 'Key regional difference noted in the p. 84 reading!', { isTrap: true }),
            mc('3-4-3', 'reading', 'u8-5-meals', 'Which meal between 17:00 and 18:00 is mostly eaten by children?', ['el desayuno', 'el almuerzo', 'la merienda', 'la cena'], 'la merienda', 'Very few Spanish adults have merienda; children eat bocadillo, bollo, or zumo.'),
            mc('3-4-4', 'reading', 'u8-5-meals', 'When do most Spaniards usually eat dinner (la cena)?', ['Before 19:00', 'Exactly at 18:00', 'After 21:00 (later on weekends)', 'Between 14:00 and 16:00'], 'After 21:00 (later on weekends)', 'Some eat around 20:30, but «lo más habitual es después de las 21:00h».'),
          ],
        }),
      ],
    },

    /* =========================== SECTION 4 =========================== */
    {
      id: 'u8-s4',
      number: '4',
      titleEs: 'Hoy tengo mal cuerpo',
      titleEn: 'I feel awful today',
      pages: 'pp. 85–86',
      intro: 'Learn parts of the body with definite articles, match María’s symptoms, master doler vs. tener dolor de, and explore 8 home remedies and study strategies.',
      blocks: [
        ex({
          id: 'u8-s4-e1',
          number: '1 & 1.1',
          instructionEs: '¿Cómo se llaman en español las partes del cuerpo? Escribe el artículo determinado (el/la/los/las).',
          instructionEn: 'Learn core body parts with gender and plural forms (p. 85).',
          skills: ['vocab', 'grammar'],
          explanation: 'Memorize gender traps: «la mano» is FEMININE (ends in -o!), «el pie → los pies» (no -es!), and «el síntoma» is masculine.',
          items: [
            mc('4-1-1', 'grammar', 'u8-body-gender', 'Which article-noun pair is CORRECT?', ['el mano / los manos', 'la mano / las manos', 'la pie / las pies', 'el cabeza / los cabezas'], 'la mano / las manos', '«la mano» is a classic feminine noun ending in -o!', { isTrap: true }),
            fill('4-1-2', 'grammar', 'u8-body-plural', 'Write the plural of «el pie» (with article):', 'los pies', 'Just add -s: el pie → los pies.', { acceptedAnswers: ['los pies'] }),
            mc('4-1-3', 'grammar', 'u8-body-gender', 'Which noun means «throat» (with its article)?', ['el garganta', 'la garganta', 'la espalda', 'el estómago'], 'la garganta', '«la garganta» = throat; «la espalda» = back; «el estómago» = stomach.'),
          ],
        }),
        ex({
          id: 'u8-s4-e2',
          number: '2',
          instructionEs: 'Te presentamos a María: muy simpática pero muy hipocondriaca. Relaciona las frases con los dibujos A–D.',
          instructionEn: 'Match María’s 4 symptoms to drawings A–D (p. 85).',
          skills: ['vocab', 'reading'],
          contextTitle: 'Drawings A–D (p. 85)',
          context:
            'A: Woman with ice bag on head and thermometer in mouth\n' +
            'B: Woman touching forehead with stars spinning around her head\n' +
            'C: Woman pressing both hands to her temples with pain lines\n' +
            'D: Woman holding her aching foot/ankle with pain lines',
          explanation: 'Match each visual cue: thermometer + ice bag = fever; spinning stars = dizzy; squeezing temples = headache; holding foot = feet hurt.',
          answerKey: [
            'A → 3. Tengo fiebre.',
            'B → 4. Estoy mareada.',
            'C → 1. Me duele la cabeza.',
            'D → 2. Me duelen los pies.',
          ],
          items: [
            mc('4-2-a', 'vocab', 'u8-maria-symptoms', 'Drawing A (ice bag & thermometer):', ['Me duele la cabeza.', 'Me duelen los pies.', 'Tengo fiebre.', 'Estoy mareada.'], 'Tengo fiebre.', 'Thermometer indicates fever (tener fiebre).'),
            mc('4-2-b', 'vocab', 'u8-maria-symptoms', 'Drawing B (stars spinning around her head):', ['Me duele la cabeza.', 'Me duelen los pies.', 'Tengo fiebre.', 'Estoy mareada.'], 'Estoy mareada.', 'Spinning stars show dizziness (estar mareada).'),
            mc('4-2-c', 'vocab', 'u8-maria-symptoms', 'Drawing C (holding her temples):', ['Me duele la cabeza.', 'Me duelen los pies.', 'Tengo fiebre.', 'Estoy mareada.'], 'Me duele la cabeza.', 'Headache (singular: duele la cabeza).'),
            mc('4-2-d', 'vocab', 'u8-maria-symptoms', 'Drawing D (holding her foot):', ['Me duele la cabeza.', 'Me duelen los pies.', 'Tengo fiebre.', 'Estoy mareada.'], 'Me duelen los pies.', 'Plural body part (los pies) → «duelen»!'),
          ],
        }),
        g({
          id: 'u8-g-doler',
          titleEs: 'Fíjate: doler (o > ue) y tener dolor de…',
          titleEn: 'Expressing pain accurately (p. 86)',
          explanation: [
            '«Doler» is an o > ue stem-changer that conjugates just like «gustar»: indirect object pronoun (me, te, le, nos, os, les) + duele (singular) or duelen (plural).',
            'You can also say «tener dolor de + body part» with NO article in between: «Tengo dolor de garganta.»',
          ],
          examples: [
            { es: 'Tengo dolor de garganta. = Me duele la garganta.', en: 'I have a sore throat. = My throat hurts.' },
            { es: 'Me duele la cabeza. (NOT *Me duele mi cabeza)', en: 'My head hurts.' },
            { es: 'Me duelen los pies.', en: 'My feet hurt.' },
          ],
          tips: ['TRAP: With «doler», ALWAYS use the definite article (el/la/los/las), NEVER possessives (mi/tu/su)!'],
        }),
        ex({
          id: 'u8-s4-e3',
          number: '3',
          instructionEs: '¿Conocéis remedios contra los dolores? Decide para qué sirven estos 8 remedios caseros.',
          instructionEn: 'Match the 8 home remedies (p. 86) to symptoms and drill the doler pronoun grid.',
          skills: ['grammar', 'speaking', 'vocab'],
          contextTitle: '8 home remedies (p. 86)',
          context: 'agua fría · agua con sal · hacer ejercicio · hacer yoga · un té · dormir mucho · un masaje · leche con miel',
          explanation: 'Practice both «doler» conjugation and matching everyday remedies (e.g., leche con miel / agua con sal for sore throat; masaje for backache; infusión relajante + dormir mucho for headache).',
          modelAnswer: [
            { es: 'Tomar una infusión relajante y dormir mucho es un remedio contra el dolor de cabeza.', en: 'Textbook model answer (p. 86).' },
            { es: 'Tomar leche con miel o hacer gárgaras con agua con sal es un remedio contra el dolor de garganta.', en: 'Extra remedy example.' },
          ],
          items: [
            conj('4-3-doler', 'u8-doler-grid', 'doler (+ singular: la cabeza)', 'to hurt / ache', { yo: 'me duele', tu: 'te duele', el: 'le duele', nosotros: 'nos duele', vosotros: 'os duele', ellos: 'les duele' }, 'Like gustar: indirect pronoun + duele (o > ue).', 'o>ue', false),
            mc('4-3-1', 'grammar', 'u8-doler-trap', 'Pick the CORRECT sentence:', ['Me duele mi cabeza y mis pies.', 'Me duele la cabeza y me duelen los pies.', 'Me duelen la cabeza y me duele los pies.', 'Tengo dolor de la garganta.'], 'Me duele la cabeza y me duelen los pies.', 'Use definite articles with doler (NEVER *mi cabeza) and match singular/plural!', { isTrap: true }),
            mc('4-3-2', 'vocab', 'u8-remedies', 'Which remedy is traditionally best for a sore throat (dolor de garganta)?', ['un masaje', 'leche con miel / agua con sal', 'hacer ejercicio', 'agua fría'], 'leche con miel / agua con sal', 'Warm milk with honey or salt water soothes a sore throat.'),
          ],
        }),
        ex({
          id: 'u8-s4-e4',
          number: '4 & 4.1',
          instructionEs: 'Sensaciones: piensa que tu español es como tu cuerpo, ¿qué parte te duele? Pensad remedios (estrategias).',
          instructionEn: 'Creative reflection on Spanish learning difficulties and study remedies (p. 86).',
          skills: ['speaking', 'writing'],
          explanation: 'Turn weak spots into concrete strategies — e.g., vocabulary → word families; verb conjugations → daily flashcards and visual charts.',
          modelAnswer: [
            { es: 'A mí me duele el vocabulario, es muy difícil recordar las palabras. → Para recordar el vocabulario es recomendable hacer familias de palabras.', en: 'Textbook model answer (p. 86).' },
          ],
          items: [],
        }),
      ],
    },

    /* =========================== SECTION 5 =========================== */
    {
      id: 'u8-s5',
      number: '5',
      titleEs: 'Contraste /l/, /r/ y /rr/',
      titleEn: 'The /l/, /r/, and /rr/ contrast & r/rr rules',
      pages: 'pp. 86–87',
      intro: 'Distinguish lateral /l/, soft tap /r/, and strong trill /rr/, and master the 4 ironclad Spanish spelling rules for r vs. rr.',
      blocks: [
        g({
          id: 'u8-g-rrr',
          titleEs: 'Para escribir r o rr',
          titleEn: 'The 4 spelling rules for r vs. rr (p. 87)',
          explanation: ['Double «rr» is ONLY ever written BETWEEN TWO VOWELS! Everywhere else — even when strongly trilled — Spanish writes a single «r».'],
          table: {
            headers: ['Position in word', 'Soft sound /r/', 'Strong trill /rr/'],
            rows: [
              ['Start of word', 'Does not exist.', 'Single r: rama, rojo, rubia'],
              ['Between vowels', 'Single r: hora, Uruguay, amarillo', 'Double rr: carro, perro, parra'],
              ['End of word or syllable', 'Single r: amar, partir, esconder', 'Does not exist.'],
              ['After l, n, or s', 'Does not exist.', 'Single r: Enrique, Israel, alrededor'],
            ],
          },
          tips: ['TRAP: Never write *Enrrique, *Isrrael, *alrrededor, or *rrojo!'],
        }),
        ex({
          id: 'u8-s5-e1-2',
          number: '1 & 2',
          instructionEs: 'Escucha y repite (/l/, /r/, /rr/). Practica los 7 pares mínimos en voz alta.',
          instructionEn: 'Practice the 15 contrast words (Track 38 reconstruction) and all 7 minimal pairs (p. 86).',
          skills: ['listening', 'speaking'],
          audioReconstructed: true,
          contextTitle: 'Sound chart & 7 minimal pairs (p. 86)',
          context:
            '/l/: luna, ulular, miel, limón, alcalde\n' +
            '/r/: pera, mirar, arado, permitir, oro\n' +
            '/rr/: hierro, rabia, roto, carroña, rústico\n\n' +
            '7 minimal pairs: para/parra · pelo/perro · celo/cero · bola/borra · rima/lima · mira/mirra · suero/suelo',
          explanation: 'Contrast the single tongue tap (/r/) with the trilled (/rr/) and side-air (/l/).',
          items: [
            listen('5-1-1', 'orthography', 'u8-lrrr-pair', 'Listen and select the word you hear:', 'perro', ['pelo', 'pero', 'perro', 'parra'], 'perro', 'Strong trill between vowels = rr (perro = dog).'),
            listen('5-1-2', 'orthography', 'u8-lrrr-pair', 'Listen and select the word you hear:', 'suero', ['suelo', 'suero', 'cero', 'celo'], 'suero', 'Tap /r/ = suero (serum); /l/ = suelo (floor).'),
            listen('5-1-3', 'orthography', 'u8-lrrr-pair', 'Listen and select the word you hear:', 'parra', ['para', 'parra', 'pera', 'perra'], 'parra', 'Strong trill between vowels = parra (grapevine).'),
          ],
        }),
        ex({
          id: 'u8-s5-e3-4',
          number: '3 & 4',
          instructionEs: 'Une con líneas las palabras que se dicen (Track 39) y escribe las palabras que escuchas con r o rr (Track 40).',
          instructionEn: 'Word-maze listening recognition and r/rr spelling dictation (pp. 86–87).',
          skills: ['listening', 'writing'],
          audioReconstructed: true,
          contextTitle: 'Word maze & dictation check (pp. 86–87)',
          context: 'Maze pairs (p. 86): ropa, moral/mal, ramo, raro, mar, suelo/suero, perro/perra/pera, lila, lima, lata, rima, lapa, hiela, celo, churro, careta, lisa, ala, vara, coro/corro, ahorra, caro, labio, carro, barra, ahora.',
          explanation: 'Apply the 4-row rule strictly: word-initial = single r; after l/n/s = single r; strong between vowels = rr.',
          items: [
            listen('5-3-1', 'orthography', 'u8-rrr-dict', 'Dictation: select the word you hear.', 'ahorra', ['ahora', 'ahorra', 'barra', 'vara'], 'ahorra', '«ahorra» (saves money) has strong rr; «ahora» (now) has soft r.'),
            fill('5-4-1', 'orthography', 'u8-rrr-spell', 'Spell correctly with r or rr: En___ique (proper name, after n)', 'Enrique', 'TRAP: After l, n, s ALWAYS write a single r!', { acceptedAnswers: ['Enrique', 'enrique'], isTrap: true }),
            fill('5-4-2', 'orthography', 'u8-rrr-spell', 'Spell correctly with r or rr: al___ededor (around, after l)', 'alrededor', 'TRAP: After l, ALWAYS write a single r!', { acceptedAnswers: ['alrededor'], isTrap: true }),
            fill('5-4-3', 'orthography', 'u8-rrr-spell', 'Spell correctly with r or rr: Is___ael (country, after s)', 'Israel', 'TRAP: After s, ALWAYS write a single r!', { acceptedAnswers: ['Israel', 'israel'], isTrap: true }),
            fill('5-4-4', 'orthography', 'u8-rrr-spell', 'Spell correctly with r or rr: ca___o (car/cart, strong between vowels)', 'carro', 'Strong /rr/ between two vowels = double rr.', { acceptedAnswers: ['carro'] }),
            mc('5-4-5', 'orthography', 'u8-rrr-spell', 'Which group has ZERO spelling mistakes?', ['rrojo, Enrrique, carro', 'rojo, Enrique, carro', 'alrrededor, perro, Isrrael', 'amarrillo, hora, Uruguay'], 'rojo, Enrique, carro', 'Initial r, post-n r, and intervocalic rr.', { isTrap: true }),
          ],
        }),
      ],
    },

    /* =========================== SECTION 6 (REVIEW) =========================== */
    {
      id: 'u8-s6',
      number: '✓',
      titleEs: '¿Qué he aprendido?',
      titleEn: 'Self-assessment & final Unit 8 review',
      pages: 'p. 87',
      intro: 'Review gustar pronouns, gustar-like verbs, agreement, food & meal customs, pain structures, and rr words across all of Unit 8.',
      blocks: [
        ex({
          id: 'u8-s6-e1-4',
          number: '1–4',
          instructionEs: 'Repasa los pronombres de gustar, los verbos que funcionan igual y las respuestas de acuerdo/desacuerdo.',
          instructionEn: 'Check gustar pronouns, identify the 4 gustar-type verbs, and react to «Me encanta el café.»',
          skills: ['review', 'grammar'],
          explanation: 'Of the 8 verbs in Ex 3 (encantar, importar, jugar, doler, interesar, comer, necesitar, preferir), exactly 4 work like gustar: encantar, importar, doler, and interesar.',
          answerKey: [
            'Ex 2 — Pronombres de gustar: me, te, le, nos, os, les',
            'Ex 3 — Como gustar (4): encantar, importar, doler, interesar (NOT jugar, comer, necesitar, preferir)',
            'Ex 4 — Me encanta el café: Acuerdo → A mí, también. / Desacuerdo → A mí, no.',
          ],
          items: [
            fill('6-2-1', 'grammar', 'u8-rev-pron', 'List the 6 indirect object pronouns for gustar in order:', 'me, te, le, nos, os, les', 'me, te, le, nos, os, les (never se!).', { acceptedAnswers: ['me te le nos os les', 'me, te, le, nos, os, les'] }),
            mc('6-3-1', 'grammar', 'u8-rev-verbs', 'Which set contains ONLY verbs conjugated like gustar (Ex 3)?', ['encantar, importar, doler, interesar', 'jugar, comer, necesitar, preferir', 'encantar, jugar, doler, comer', 'importar, preferir, interesar, necesitar'], 'encantar, importar, doler, interesar', 'All 4 take indirect pronouns + 3rd-person singular/plural agreement.'),
            mc('6-4-1', 'functional', 'u8-rev-agree', 'Acuerdo / desacuerdo para «Me encanta el café.»:', ['A mí, tampoco. / A mí, sí.', 'A mí, también. / A mí, no.', 'A mí, sí. / A mí, tampoco.', 'A mí, no. / A mí, también.'], 'A mí, también. / A mí, no.', 'Positive statement: agree = también, disagree = no.'),
          ],
        }),
        ex({
          id: 'u8-s6-e5-10',
          number: '5–10',
          instructionEs: 'Resume tus alimentos preferidos, comidas diarias, un plato típico, hábitos saludables, estructuras de dolor y tres palabras con rr.',
          instructionEn: 'Open-ended self-test across food, health, and spelling (p. 87).',
          skills: ['writing', 'review'],
          explanation: 'Check that your dish card names country, region, and ingredients, your pain examples use definite articles («Me duele la cabeza»), and all 3 rr words put rr strictly between vowels.',
          modelAnswer: [
            { es: 'Alimentos y hábitos saludables: tomar fruta, verduras y aceite de oliva; beber mucha agua; no comer demasiada bollería.', en: 'Healthy habits model.' },
            { es: 'Dolor: Me duele la cabeza. Me duelen los pies. Tengo dolor de garganta. Tengo fiebre. Estoy mareada.', en: 'Pain structures model.' },
            { es: 'Tres palabras con rr: carro, perro, parra (o churro, hierro, ahorrar).', en: 'Three rr words between vowels.' },
          ],
          items: [
            mc('6-10-1', 'orthography', 'u8-rev-rr', 'Which list has 3 CORRECT «rr» words?', ['carro, perro, parra', 'Enrrique, perro, carro', 'rrojo, alrrededor, parra', 'Isrrael, churro, hierro'], 'carro, perro, parra', 'Double rr appears ONLY between two vowels!'),
          ],
        }),
        ex({
          id: 'u8-s6-e11',
          number: '11',
          instructionEs: 'Completa según tu opinión (Sí / Bastante / Un poco): hablar de gustos, acuerdo/desacuerdo, hábitos alimentarios, comidas típicas y dolor.',
          instructionEn: 'Final 5-statement can-do checklist for Unit 8 (and all of nuevo PRISMA A1!).',
          skills: ['review'],
          explanation: 'Mark complete once you feel comfortable across all 5 Unit 8 objectives. ¡Enhorabuena — you have finished Units 1–8!',
          items: [],
        }),
      ],
    },
  ],
};

/** All auto-graded items from the Unit 8 textbook walkthrough, flattened. */
export const unit8BookDrills: DrillItem[] = unit8Book.sections.flatMap((s) =>
  s.blocks.flatMap((b) => (b.kind === 'exercise' ? b.items : []))
);
