import type {
  BookExerciseBlock,
  BookGrammarBlock,
  BookLesson,
  DrillItem,
  ExamCategory,
} from '../../types/curriculum';

/**
 * Unit 4 «¡Bienvenidos a casa!» — textbook walkthrough (pages 38–47).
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
  return { id: `u4-b-${id}`, unit: 4, type: 'multiple-choice', category, ruleTag, prompt, options, answer, explanation, ...extra };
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
  return { id: `u4-b-${id}`, unit: 4, type: 'fill-blank', category, ruleTag, prompt, answer, explanation, ...extra };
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
    id: `u4-b-${id}`,
    unit: 4,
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
    id: `u4-b-${id}`,
    unit: 4,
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
  stemChange: 'regular' | 'reflexive' | 'irregular' = 'irregular'
): DrillItem {
  return {
    id: `u4-b-${id}`,
    unit: 4,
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

const STREETS_TEXT =
  'Madrid — Alberto:\nYo vivo en la Gran Vía de Madrid. Es una calle muy grande y muy famosa, especialmente por sus cines y teatros. Cerca de mi casa hay (1) un teatro, (2) un cine, (3) un hotel, (4) una farmacia y también (5) restaurantes.\n\n' +
  'Buenos Aires — María:\nYo también vivo en una calle muy popular; se llama calle Florida y es la calle peatonal más conocida de Buenos Aires. Al lado de mi casa hay (1) un banco, (2) una tienda de ropa, (3) una librería, (4) una tienda de electrodomésticos y (5) una zapatería.';

const REAL_ESTATE_TEXT =
  'Piso de 70 m² en Madrid:\nSe vende un piso con una superficie de 70 m², tres habitaciones, una cocina y un baño. Situado en el centro de la ciudad. Precio: 210 000 euros.\n\n' +
  'Casa en venta o alquiler, La Alameda Zona Norte de Buenos Aires:\nCasa en venta o en alquiler tipo chalé en barrio cerrado, a las afueras de la ciudad. Está en la zona norte de Buenos Aires, a 30 km del centro. La casa tiene un terreno de 800 m² y 180 m² de vivienda. Tres dormitorios, cocina americana, living, comedor, baño, cochera, jardín con pileta y parrilla. La Alameda ofrece instalaciones deportivas y un entorno natural.';

const ALMUDENA_TEXT =
  'Vivo en un ático con una pequeña terraza. Solo tiene setenta y cinco metros cuadrados pero es muy bonito y yo estoy muy contenta de vivir aquí. El ático está lejos del centro, es un edificio nuevo y solo hay un vecino por planta. El barrio tiene mucho movimiento. En mi barrio hay tiendas de ropa y también hay dos farmacias, una pastelería y un hospital. La parada del metro está al lado del mercado de San Antón. Los restaurantes y bares más importantes están en la plaza de Chueca. En el barrio hay un ambiente muy intercultural porque se mezclan personas de diferentes provincias.';

/* ============================== THE LESSON ============================== */

export const unit4Book: BookLesson = {
  bookTitle: 'nuevo PRISMA A1 — Unidad 4: ¡Bienvenidos a casa!',
  pages: 'pp. 38–47',
  objectives: [
    {
      label: 'What you will be able to do (contenidos funcionales)',
      items: [
        'Talk about the existence of something or someone, and about quantity',
        'Ask for and give spatial information: locate objects and people',
      ],
    },
    {
      label: 'Grammar (contenidos gramaticales)',
      items: [
        'The indefinite article (un, una, unos, unas)',
        '(No) hay + indefinite article + noun',
        'Contractions: del (de + el) and al (a + el)',
        'Spatial markers & the verb estar',
        'Contrast: hay vs. está(n)',
        'Mucho/a/os/as, poco/a/os/as + noun vs. muy + adjective',
        'Interrogatives: ¿Dónde?, ¿Qué?, ¿Cuántos/as?',
      ],
    },
    {
      label: 'Vocabulary & text types',
      items: [
        'Descriptive text & property listing card (ficha de datos)',
        'Rooms and objects of the house',
        'Street and neighborhood vocabulary',
      ],
    },
    {
      label: 'Learning strategies',
      items: [
        'Acquire vocabulary by associating words with concepts',
        'Preview vocabulary/cards before reading a text',
      ],
    },
    {
      label: 'Culture',
      items: [
        'Two iconic streets: Gran Vía (Madrid) & Calle Florida (Buenos Aires)',
        'Housing types in Spain and Argentina',
        'The Chueca neighborhood in Madrid',
      ],
    },
    {
      label: 'Pronunciation & phonetics',
      items: ['Vowels and diphthongs (vocales y diptongos)'],
    },
  ],
  sections: [
    /* ===================================================================== */
    /* 1. EN MI CALLE HAY DE TODO                                             */
    /* ===================================================================== */
    {
      id: 'u4-s1',
      number: '1',
      titleEs: 'En mi calle hay de todo',
      titleEn: 'There’s everything on my street',
      pages: 'pp. 38–40',
      intro:
        'Alberto (Gran Vía, Madrid) and María (Calle Florida, Buenos Aires), indefinite articles (un/una/unos/unas), 1st vs. 2nd mention, and talking about existence and quantity with hay.',
      blocks: [
        ex({
          id: 'u4-s1-e1',
          number: '1',
          instructionEs: 'Alberto y María viven en dos calles muy famosas: la Gran Vía de Madrid y la calle Florida de Buenos Aires. Leed y relacionad con las imágenes.',
          instructionEn: 'Read the two texts and match all 10 numbered shops/places with photos A–E for Madrid and A–E for Buenos Aires.',
          skills: ['reading', 'vocab'],
          context: STREETS_TEXT,
          contextTitle: 'Gran Vía (Madrid) y Calle Florida (Buenos Aires)',
          explanation: 'Remember the false friend: «la librería» = bookshop (NOT library = la biblioteca)!',
          answerKey: [
            'Madrid: A (3) un hotel · B (4) una farmacia · C (5) restaurantes · D (2) un cine · E (1) un teatro',
            'Buenos Aires: A (5) una zapatería · B (3) una librería · C (1) un banco · D (4) una tienda de electrodomésticos · E (2) una tienda de ropa',
          ],
          items: [
            mc('1-1-m1', 'vocab', 'street-places', 'Madrid Photo A (bedroom with wooden headboard and lamps):', ['un hotel', 'un cine', 'un teatro', 'una farmacia'], 'un hotel', '(3) un hotel.'),
            mc('1-1-m2', 'vocab', 'street-places', 'Madrid Photo B (pharmacist helping a customer beside medicine shelves):', ['una farmacia', 'un hotel', 'restaurantes', 'un teatro'], 'una farmacia', '(4) una farmacia.'),
            mc('1-1-m3', 'vocab', 'street-places', 'Madrid Photo C (tables set for dining):', ['restaurantes', 'un hotel', 'un cine', 'una farmacia'], 'restaurantes', '(5) restaurantes.'),
            mc('1-1-m4', 'vocab', 'street-places', 'Madrid Photo D (modern cinema screening room):', ['un cine', 'un teatro', 'un hotel', 'restaurantes'], 'un cine', '(2) un cine.'),
            mc('1-1-m5', 'vocab', 'street-places', 'Madrid Photo E (grand red-velvet stage auditorium):', ['un teatro', 'un cine', 'un hotel', 'una farmacia'], 'un teatro', '(1) un teatro.'),
            mc('1-1-b1', 'vocab', 'street-places', 'Buenos Aires Photo A (rows of shoes and boots):', ['una zapatería', 'una librería', 'una tienda de ropa', 'un banco'], 'una zapatería', '(5) una zapatería.'),
            mc('1-1-b2', 'vocab', 'street-places', 'Buenos Aires Photo B (shelves packed with books for sale):', ['una librería', 'un banco', 'una zapatería', 'una tienda de ropa'], 'una librería', '(3) una librería (false friend: bookshop!).', { isTrap: true }),
            mc('1-1-b3', 'vocab', 'street-places', 'Buenos Aires Photo C (ATM machine in a storefront):', ['un banco', 'una librería', 'una zapatería', 'una tienda de electrodomésticos'], 'un banco', '(1) un banco.'),
            mc('1-1-b4', 'vocab', 'street-places', 'Buenos Aires Photo D (washing machines and gas stoves):', ['una tienda de electrodomésticos', 'una tienda de ropa', 'una zapatería', 'un banco'], 'una tienda de electrodomésticos', '(4) una tienda de electrodomésticos.'),
            mc('1-1-b5', 'vocab', 'street-places', 'Buenos Aires Photo E (racks of shirts, dresses, and coats):', ['una tienda de ropa', 'una zapatería', 'una librería', 'un banco'], 'una tienda de ropa', '(2) una tienda de ropa.'),
          ],
        }),
        ex({
          id: 'u4-s1-e1-1',
          number: '1.1',
          instructionEs: '¿Qué hay y qué no hay en tu calle? ¿A cuál se parece más: a la de Alberto o a la de María?',
          instructionEn: 'What is and isn’t on your street? Which street is it more similar to, Alberto’s or María’s?',
          skills: ['speaking'],
          explanation: 'Use «En mi calle hay…», «No hay…», and «Mi calle se parece más a la de…».',
          modelAnswer: [
            { es: 'Mi calle se parece más a la de María porque hay un banco, una tienda de ropa y una librería.', en: 'My street is more like María’s because there is a bank, a clothing shop, and a bookshop.' },
            { es: 'No hay cines ni teatros, pero hay una farmacia.', en: 'There are no cinemas or theaters, but there is a pharmacy.' },
          ],
          items: [
            tiles('1-11-1', 'functional', 'hay-existence', 'Build: “Near my house there is a pharmacy.”', 'Cerca de mi casa hay una farmacia.', 'cerca de + mi casa + hay + una farmacia.'),
            tiles('1-11-2', 'functional', 'hay-existence', 'Build: “My street is more like María’s.”', 'Mi calle se parece más a la de María.', 'parecerse a = to look like / be similar to.'),
          ],
        }),
        g({
          id: 'u4-s1-g1',
          titleEs: 'El artículo indeterminado',
          titleEn: 'The indefinite article (a / an / some)',
          explanation: [
            'Use un / una / unos / unas to mention a person or thing for the FIRST time, or when you don’t want to specify which one.',
            'Once it has been introduced, switch to the definite article (el / la / los / las) on the SECOND mention!',
            'With «hay» + plural noun, unos/unas is usually dropped: «En mi calle hay (unos) restaurantes.»',
          ],
          table: {
            headers: ['', 'Masculine', 'Feminine'],
            rows: [
              ['Singular', 'un hotel', 'una librería'],
              ['Plural', 'unos restaurantes', 'unas tiendas'],
            ],
          },
          examples: [
            { es: 'En mi ciudad hay una calle peatonal famosa. La calle se llama Florida.', en: 'In my city there is a famous pedestrian street. The street is called Florida.' },
          ],
        }),
        ex({
          id: 'u4-s1-e2',
          number: '2',
          instructionEs: 'Ahora, lee la información y completa las frases.',
          instructionEn: 'Complete the 4 sentences (9 blanks) choosing between indefinite (un/una/unos/unas) and definite (el/la/los/las) articles.',
          skills: ['grammar', 'writing'],
          explanation: 'Rule of thumb: 1st mention with «hay» → un/una/unos/unas. 2nd mention with «está/están» → el/la/los/las.',
          answerKey: [
            '1 una / La', '2 un / una / La', '3 unos / Los', '4 La / unas',
          ],
          items: [
            fill('1-2-1a', 'grammar', 'articles-first-second-mention', '1a. En mi calle hay _____ librería.', 'una', 'First mention with hay → una.', { isTrap: true }),
            fill('1-2-1b', 'grammar', 'articles-first-second-mention', '1b. _____ librería está al fondo de la calle.', 'La', 'Second mention → La.', { isTrap: true }),
            fill('1-2-2a', 'grammar', 'articles-first-second-mention', '2a. Aquí hay _____ restaurante y una cafetería.', 'un', 'First mention of masculine singular → un.'),
            fill('1-2-2b', 'grammar', 'articles-first-second-mention', '2b. Aquí hay un restaurante y _____ cafetería.', 'una', 'First mention of feminine singular → una.'),
            fill('1-2-2c', 'grammar', 'articles-first-second-mention', '2c. _____ cafetería está al lado del hotel.', 'La', 'Second mention → La.'),
            fill('1-2-3a', 'grammar', 'articles-first-second-mention', '3a. En la terraza hay _____ chicos que toman café.', 'unos', 'First mention of a specific plural group → unos.'),
            fill('1-2-3b', 'grammar', 'articles-first-second-mention', '3b. _____ chicos están hablando.', 'Los', 'Second mention → Los.'),
            fill('1-2-4a', 'grammar', 'articles-first-second-mention', '4a. _____ profesora explica la diferencia entre el y un...', 'La', 'Specific known teacher → La.'),
            fill('1-2-4b', 'grammar', 'articles-first-second-mention', '4b. ...porque hay _____ alumnas que no entienden bien esta diferencia.', 'unas', 'First mention of an unspecified group of female students → unas.'),
          ],
        }),
        g({
          id: 'u4-s1-g2',
          titleEs: 'Hablar de la existencia de cosas y personas y su cantidad',
          titleEn: 'Talking about existence and quantity (hay)',
          explanation: [
            'Existence (singular): Hay + un/una + noun → «En mi calle hay una farmacia y un quiosco de revistas.»',
            'Existence (plural): usually drop the article → «¿Hay restaurantes japoneses en tu calle? — No, no hay restaurantes japoneses, solo hay restaurantes chinos e italianos.»',
            'Asking about quantity: ¿cuántos / cuántas + plural noun + hay? → «¿Cuántas farmacias hay en tu calle?»',
            'Stating quantity: Hay + number + noun → «En mi calle hay dos farmacias.»',
          ],
        }),
        ex({
          id: 'u4-s1-e3',
          number: '3',
          instructionEs: 'Leed la información y completad observando los ejemplos.',
          instructionEn: 'Complete the 3 blanks in the grammar box above ([1] Hay, [2] cuántas, [3] Hay) plus 2 quick application checks.',
          skills: ['grammar'],
          explanation: 'Notice «no hay» drops ALL articles (never «no hay unos restaurantes»).',
          answerKey: ['[1] Hay', '[2] cuántas', '[3] Hay'],
          items: [
            fill('1-3-1', 'grammar', 'hay-existence', '[1] _____ + un/una/unos/unas + nombre.', 'Hay', 'Invariable verb form for both singular and plural.'),
            fill('1-3-2', 'grammar', 'cuantos-cuantas', '[2] ¿cuántos / _____ + nombre plural?', 'cuántas', 'Feminine plural question word: cuántas.', { acceptedAnswers: ['cuantas'] }),
            fill('1-3-3', 'grammar', 'hay-existence', '[3] Para indicar la cantidad: _____ + numeral + nombre.', 'Hay', '«En mi calle hay dos farmacias.»'),
            mc('1-3-4', 'grammar', 'no-hay-no-article', 'Choose the correct negative sentence:', ['No hay restaurantes japoneses.', 'No hay unos restaurantes japoneses.', 'No están restaurantes japoneses.', 'No hay los restaurantes japoneses.'], 'No hay restaurantes japoneses.', 'After «no hay», omit ALL articles!', { isTrap: true }),
            mc('1-3-5', 'grammar', 'cuantos-cuantas', 'Choose the right question word: «¿_____ farmacias hay en tu calle?»', ['Cuántas', 'Cuántos', 'Cuánto', 'Cuánta'], 'Cuántas', 'farmacias is feminine plural → Cuántas.'),
          ],
        }),
        ex({
          id: 'u4-s1-e3-1',
          number: '3.1, 3.2 & 3.3 (Intercultura)',
          instructionEs: 'Describe a tu compañero los establecimientos de una imagen. / ¿Cómo es la calle más famosa de tu ciudad y de una ciudad de Hispanoamérica?',
          instructionEn: 'Practice describing streets from memory and comparing famous avenues in the Hispanic world.',
          skills: ['speaking'],
          explanation: 'Iconic avenues: Gran Vía (Madrid), Las Ramblas (Barcelona), Calle Florida / Avenida 9 de Julio (Buenos Aires), Paseo de la Reforma (Mexico City).',
          modelAnswer: [
            { es: 'La calle más famosa de Madrid es la Gran Vía. Hay muchos cines, teatros, hoteles y tiendas.', en: 'Madrid’s most famous street is Gran Vía. There are many cinemas, theaters, hotels, and shops.' },
          ],
          items: [
            mc('1-33-1', 'reading', 'famous-streets', 'Which iconic street is the most famous pedestrian street in Buenos Aires?', ['calle Florida', 'Gran Vía', 'plaza de Chueca', 'mercado de San Antón'], 'calle Florida', 'María lives on calle Florida in Buenos Aires.'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 2. ¡BIENVENIDOS A LA REPÚBLICA DE MI CASA!                             */
    /* ===================================================================== */
    {
      id: 'u4-s2',
      number: '2',
      titleEs: '¡Bienvenidos a la república de mi casa!',
      titleEn: 'Welcome to the republic of my home!',
      pages: 'pp. 40–43',
      intro: 'Nieves & Javi’s apartment, rooms and furniture, all 10 spatial markers, mandatory contractions (del / al), and the verb estar for location.',
      blocks: [
        ex({
          id: 'u4-s2-e1',
          number: '1',
          instructionEs: 'Nieves y Javi son una pareja joven que envía fotos de su casa a la revista Mi casa. Escribe las palabras del recuadro debajo de la foto correspondiente.',
          instructionEn: 'Match the 6 rooms (cocina, dormitorio, estudio, terraza, cuarto de baño, salón) to photos 1–6.',
          skills: ['vocab'],
          explanation: 'Notice the magazine subtitle: «Un piso joven y contemporáneo».',
          answerKey: ['1 cocina · 2 cuarto de baño · 3 dormitorio · 4 terraza · 5 estudio · 6 salón'],
          items: [
            mc('2-1-1', 'vocab', 'house-rooms', 'Photo 1 (stove, pots, cabinets):', ['cocina', 'dormitorio', 'salón', 'estudio'], 'cocina', 'la cocina = kitchen.'),
            mc('2-1-2', 'vocab', 'house-rooms', 'Photo 2 (shower, sink, mirror, toilet):', ['cuarto de baño', 'cocina', 'terraza', 'salón'], 'cuarto de baño', 'el cuarto de baño = bathroom.'),
            mc('2-1-3', 'vocab', 'house-rooms', 'Photo 3 (large bed and lamps):', ['dormitorio', 'salón', 'estudio', 'terraza'], 'dormitorio', 'el dormitorio = bedroom.'),
            mc('2-1-4', 'vocab', 'house-rooms', 'Photo 4 (outdoor patio with plants and chairs):', ['terraza', 'salón', 'cocina', 'estudio'], 'terraza', 'la terraza = terrace.'),
            mc('2-1-5', 'vocab', 'house-rooms', 'Photo 5 (desk, office chair, sofa):', ['estudio', 'dormitorio', 'cocina', 'cuarto de baño'], 'estudio', 'el estudio = study / home office.'),
            mc('2-1-6', 'vocab', 'house-rooms', 'Photo 6 (bright living room with white sofa):', ['salón', 'dormitorio', 'cocina', 'terraza'], 'salón', 'el salón = living room (Argentina: el living).'),
          ],
        }),
        ex({
          id: 'u4-s2-e2',
          number: '2 & 2.1',
          instructionEs: 'Agrupad estas palabras según el lugar de la casa en donde se pueden encontrar. Ahora, colocad el léxico anterior en su lugar correspondiente [1]–[11].',
          instructionEn: 'Group and place all 11 furniture/appliance words into the 4 rooms: Salón, Cocina, Dormitorio, Cuarto de baño.',
          skills: ['vocab'],
          explanation: 'Pre-labeled words on p. 41: Salón (mueble, silla, sillón); Cocina (vitrocerámica, lavavajillas); Dormitorio (armario); Baño (bañera, espejo). Now place the other 11!',
          answerKey: [
            'Salón: [1] televisor, [2] mesa, [3] sofá',
            'Cocina: [4] nevera o frigorífico, [5] fregadero, [6] lavadora',
            'Dormitorio: [7] cama, [8] mesilla de noche',
            'Cuarto de baño: [9] ducha, [10] lavabo, [11] inodoro',
          ],
          items: [
            mc('2-21-1', 'vocab', 'house-furniture', 'Salón [1] (TV screen on a cabinet):', ['televisor', 'lavadora', 'inodoro', 'ducha'], 'televisor', 'el televisor = TV set.'),
            mc('2-21-2', 'vocab', 'house-furniture', 'Salón [2] (dining table next to chairs):', ['mesa', 'cama', 'ducha', 'fregadero'], 'mesa', 'la mesa = table.'),
            mc('2-21-3', 'vocab', 'house-furniture', 'Salón [3] (couch facing the coffee table):', ['sofá', 'sillón', 'armario', 'lavabo'], 'sofá', 'el sofá = sofa (masculine despite -a!).'),
            mc('2-21-4', 'vocab', 'house-furniture', 'Cocina [4] (tall appliance for keeping food cold):', ['nevera o frigorífico', 'lavadora', 'fregadero', 'ducha'], 'nevera o frigorífico', 'Both nevera and frigorífico mean refrigerator.'),
            mc('2-21-5', 'vocab', 'house-furniture', 'Cocina [5] (sink where you wash dishes):', ['fregadero', 'lavabo', 'inodoro', 'bañera'], 'fregadero', 'Kitchen sink = el fregadero (bathroom sink = el lavabo!).', { isTrap: true }),
            mc('2-21-6', 'vocab', 'house-furniture', 'Cocina [6] (appliance for washing clothes):', ['lavadora', 'nevera', 'vitrocerámica', 'mesa'], 'lavadora', 'la lavadora = washing machine (in Spain often placed in the kitchen!).'),
            mc('2-21-7', 'vocab', 'house-furniture', 'Dormitorio [7] (for sleeping):', ['cama', 'sofá', 'bañera', 'armario'], 'cama', 'la cama = bed.'),
            mc('2-21-8', 'vocab', 'house-furniture', 'Dormitorio [8] (small table beside the bed):', ['mesilla de noche', 'mesa', 'mueble', 'fregadero'], 'mesilla de noche', 'la mesilla de noche = nightstand.'),
            mc('2-21-9', 'vocab', 'house-furniture', 'Cuarto de baño [9] (above the bathtub):', ['ducha', 'bañera', 'espejo', 'lavabo'], 'ducha', 'la ducha = shower.'),
            mc('2-21-10', 'vocab', 'house-furniture', 'Cuarto de baño [10] (sink under the mirror):', ['lavabo', 'fregadero', 'inodoro', 'ducha'], 'lavabo', 'Bathroom sink = el lavabo.'),
            mc('2-21-11', 'vocab', 'house-furniture', 'Cuarto de baño [11] (toilet):', ['inodoro', 'lavabo', 'ducha', 'nevera'], 'inodoro', 'el inodoro = toilet.'),
          ],
        }),
        ex({
          id: 'u4-s2-e2-2',
          number: '2.2',
          instructionEs: '¿Qué habitación es mejor para colocar… un microondas, una plancha, un segundo televisor, un ordenador, una foto de boda, un recuerdo de España?',
          instructionEn: 'Discuss which room is best for these 6 extra household items.',
          skills: ['vocab', 'speaking'],
          explanation: 'Model: «Yo creo que la mejor habitación es… — No, para mí es…»',
          modelAnswer: [
            { es: 'Yo creo que la mejor habitación para un microondas es la cocina.', en: 'I think the best room for a microwave is the kitchen.' },
            { es: 'Para mí, la mejor habitación para un ordenador es el estudio.', en: 'For me, the best room for a computer is the study.' },
          ],
          items: [
            mc('2-22-1', 'vocab', 'house-objects', 'Which room is best for «un microondas» (microwave)?', ['la cocina', 'el dormitorio', 'el cuarto de baño', 'la terraza'], 'la cocina', 'el microondas goes in the kitchen (note: masculine singular!).'),
            mc('2-22-2', 'vocab', 'house-objects', 'Which room is best for «un ordenador» (computer)?', ['el estudio', 'el cuarto de baño', 'la cocina', 'la terraza'], 'el estudio', 'el ordenador = computer (Spain).'),
            mc('2-22-3', 'vocab', 'house-objects', 'What does «una plancha» mean?', ['a clothes iron', 'a fridge', 'a plant', 'a mirror'], 'a clothes iron', 'la plancha = iron.'),
          ],
        }),
        ex({
          id: 'u4-s2-e3',
          number: '3',
          instructionEs: 'Nieves y Javi tienen un perro. Escucha con atención y relaciona las expresiones de localización con la imagen correspondiente (A–J).',
          instructionEn: 'Listen and match all 10 spatial markers with the dog pictures A–J.',
          skills: ['listening', 'vocab'],
          explanation: 'Key question: «¿Dónde está el perro?». Watch the contractions «del» (de + el) and «al» (a + el)!',
          audioReconstructed: true,
          answerKey: [
            'A a la izquierda de · B a la derecha de · C lejos de · D al lado de · E encima de',
            'F detrás de · G entre… y… · H cerca de · I delante de · J debajo de',
          ],
          items: [
            listen('2-3-a', 'spatial-markers', 'A (dog to the left of the TV):', 'El perro está a la izquierda del televisor', ['a la izquierda de', 'a la derecha de', 'delante de', 'detrás de'], 'a la izquierda de', 'a la izquierda de = to the left of.'),
            listen('2-3-b', 'spatial-markers', 'B (dog to the right of the vacuum):', 'El perro está a la derecha del aspirador', ['a la derecha de', 'a la izquierda de', 'debajo de', 'encima de'], 'a la derecha de', 'a la derecha de = to the right of.'),
            listen('2-3-c', 'spatial-markers', 'C (dog far from the flowerpot):', 'El perro está lejos de la planta', ['lejos de', 'cerca de', 'al lado de', 'encima de'], 'lejos de', 'lejos de = far from.'),
            listen('2-3-d', 'spatial-markers', 'D (dog right next to the trash bin):', 'El perro está al lado del cubo de basura', ['al lado de', 'detrás de', 'lejos de', 'debajo de'], 'al lado de', 'al lado de = next to.'),
            listen('2-3-e', 'spatial-markers', 'E (dog lying on top of the bed):', 'El perro está encima de la cama', ['encima de', 'debajo de', 'delante de', 'detrás de'], 'encima de', 'encima de = on top of.'),
            listen('2-3-f', 'spatial-markers', 'F (dog peeking behind the green armchair):', 'El perro está detrás del sillón', ['detrás de', 'delante de', 'encima de', 'debajo de'], 'detrás de', 'detrás de = behind.'),
            listen('2-3-g', 'spatial-markers', 'G (dog between the ball and the sneakers):', 'El perro está entre la pelota y las zapatillas', ['entre… y…', 'al lado de', 'cerca de', 'delante de'], 'entre… y…', 'entre… y… = between… and… (NEVER add «de»!).'),
            listen('2-3-h', 'spatial-markers', 'H (dog close to the washing machine):', 'El perro está cerca de la lavadora', ['cerca de', 'lejos de', 'encima de', 'detrás de'], 'cerca de', 'cerca de = near / close to.'),
            listen('2-3-i', 'spatial-markers', 'I (dog standing in front of the green sofa):', 'El perro está delante del sofá', ['delante de', 'detrás de', 'debajo de', 'encima de'], 'delante de', 'delante de = in front of.'),
            listen('2-3-j', 'spatial-markers', 'J (dog sitting under the chair):', 'El perro está debajo de la silla', ['debajo de', 'encima de', 'detrás de', 'al lado de'], 'debajo de', 'debajo de = underneath / under.'),
          ],
        }),
        g({
          id: 'u4-s2-g1',
          titleEs: 'Del y al (artículos contractos)',
          titleEn: 'Mandatory contractions: del and al',
          explanation: [
            'Spanish has ONLY TWO mandatory contractions:',
            '• de + el → del («El baño está a la derecha del estudio.»)',
            '• a + el → al («Está al lado de la habitación.»)',
            'NEVER contract feminine «de la» or plurals «de los / de las».',
          ],
        }),
        g({
          id: 'u4-s2-g2',
          titleEs: 'Presente de indicativo del verbo estar',
          titleEn: 'Present tense of estar (for location)',
          explanation: [
            'Use estar to locate people and things in space: «El ordenador está a la derecha de la ventana, encima de la mesa de estudio.»',
            'Watch the 4 written accents: estás, está, estáis, están. (Nosotros «estamos» has NO accent!)',
          ],
          table: {
            headers: ['Pronoun', 'estar', 'Accent?'],
            rows: [
              ['yo', 'estoy', 'No (irregular -oy)'],
              ['tú', 'estás', 'YES (á)'],
              ['él / ella / usted', 'está', 'YES (á)'],
              ['nosotros / nosotras', 'estamos', 'NO'],
              ['vosotros / vosotras', 'estáis', 'YES (á)'],
              ['ellos / ellas / ustedes', 'están', 'YES (á)'],
            ],
          },
        }),
        ex({
          id: 'u4-s2-e3-1',
          number: '3.1',
          instructionEs: 'Completa las frases sobre la habitación de Nicolás con las expresiones de localización. Luego, completa el cuadro del verbo estar.',
          instructionEn: 'Fill in the blanks for Nicolás’s room (note contractions del/al and entre… y…!) and conjugate estar.',
          skills: ['grammar', 'writing'],
          explanation: 'Remember: plural items (los lápices y los cuadernos) take «están», while singular takes «está».',
          answerKey: [
            'Table: [1] está · [2] están',
            'Sample sentences: Encima de la mesa están los lápices y los cuadernos. La mesilla de noche está entre la ventana y la cama. El póster de Pocoyó está encima de la cama.',
          ],
          items: [
            conj('2-31-0', 'verb-estar-location', 'estar', 'to be (location)', { yo: 'estoy', tu: 'estás', el: 'está', nosotros: 'estamos', vosotros: 'estáis', ellos: 'están' }, 'estoy, estás, está, estamos, estáis, están.'),
            fill('2-31-1', 'grammar', 'spatial-markers', '_____ de la mesa están los lápices y los cuadernos. (on top of)', 'Encima', 'Encima de la mesa = on top of the desk.', { acceptedAnswers: ['encima'] }),
            fill('2-31-2', 'grammar', 'spatial-markers', 'La mesilla de noche está _____ la ventana y la cama. (between)', 'entre', 'entre… y… (never add «de»!).', { isTrap: true }),
            fill('2-31-3', 'grammar', 'contractions-del-al', 'El baño está a la derecha _____ estudio. (de + el)', 'del', 'Mandatory contraction: de + el = del.', { isTrap: true }),
            fill('2-31-4', 'grammar', 'contractions-del-al', 'La cama está _____ lado de la puerta. (a + el)', 'al', 'Mandatory contraction: a + el = al.', { isTrap: true }),
            fill('2-31-5', 'grammar', 'estar-conjugation', 'Los lápices y los cuadernos _____ encima de la mesa. (estar)', 'están', 'Plural subject → están (with accent on á!).', { acceptedAnswers: ['estan'] }),
          ],
        }),
        ex({
          id: 'u4-s2-e3-2',
          number: '3.2 & 4',
          instructionEs: 'Adivina el objeto haciéndole preguntas de sí o no. / Escribe un texto para describir tu casa.',
          instructionEn: 'Guessing game (¿Está en el baño? ¿Está al lado del lavabo?) and writing a description of your own home.',
          skills: ['speaking', 'writing'],
          explanation: 'Combine «hay» (what exists in each room) with «está/están» (where each item is).',
          modelAnswer: [
            { es: 'Mi casa tiene dos dormitorios, un salón, una cocina y un cuarto de baño.', en: 'My house has two bedrooms, a living room, a kitchen, and a bathroom.' },
            { es: 'En el salón hay un sofá y un televisor. El sofá está delante del televisor.', en: 'In the living room there is a sofa and a TV. The sofa is in front of the TV.' },
          ],
          items: [
            tiles('2-4-1', 'functional', 'estar-location', 'Build: “Is it next to the bathroom sink?”', '¿Está al lado del lavabo?', 'al lado del = a + el lado de + el.'),
            tiles('2-4-2', 'functional', 'estar-location', 'Build: “The sofa is in front of the television.”', 'El sofá está delante del televisor.', 'del = de + el.'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 3. ¿Y TÚ? ¿DÓNDE VIVES?                                                */
    /* ===================================================================== */
    {
      id: 'u4-s3',
      number: '3',
      titleEs: '¿Y tú? ¿Dónde vives?',
      titleEn: 'And you? Where do you live?',
      pages: 'pp. 43–46',
      intro: 'Madrid vs. Buenos Aires real estate listings, Spain vs. Argentina housing terms, Almudena’s flat in Chueca, hay vs. está(n), and mucho/muy/poco.',
      blocks: [
        ex({
          id: 'u4-s3-e1',
          number: '1, 1.1 & 1.2',
          instructionEs: 'Lee las fichas y los anuncios de vivienda en Madrid y Buenos Aires. / Elige la opción mejor según tu experiencia de lectura.',
          instructionEn: 'Compare the Madrid and Buenos Aires property listings, complete the data cards, and reflect on reading strategies (1.1).',
          skills: ['reading', 'vocab'],
          context: REAL_ESTATE_TEXT,
          contextTitle: 'Anuncios de vivienda: Madrid y Buenos Aires',
          explanation: 'Previewing the data-card labels BEFORE reading helps you scan for key info quickly without needing to understand every single word.',
          answerKey: [
            'España: piso · 3 habitaciones, cocina, baño · 70 m² · en el centro de la ciudad',
            'Argentina: casa tipo chalé · 3 dormitorios, cocina americana, living, comedor, baño, cochera · 180 m² vivienda / 800 m² terreno · zona norte de Buenos Aires, a 30 km del centro',
          ],
          items: [
            fill('3-1-1', 'reading', 'housing-ads', 'España — Tipo de vivienda: _____', 'piso', '«Se vende un piso con una superficie de 70 m².»'),
            fill('3-1-2', 'reading', 'housing-ads', 'España — Metros cuadrados (m²): _____', '70', '70 m².', { acceptedAnswers: ['70 m²', '70 m2'] }),
            fill('3-1-3', 'reading', 'housing-ads', 'Argentina — Metros cuadrados de vivienda (m²): _____', '180', '180 m² de vivienda (on an 800 m² plot).', { acceptedAnswers: ['180 m²', '180 m2'] }),
            mc('3-1-4', 'reading', 'housing-ads', 'Argentina — Localización:', ['a las afueras, zona norte, a 30 km del centro', 'en el centro de la ciudad', 'en la calle Florida', 'en el barrio de Chueca'], 'a las afueras, zona norte, a 30 km del centro', 'La Alameda is in a gated community 30 km north of downtown.'),
            mc('3-1-5', 'vocab', 'spain-vs-argentina', 'What is the Argentine word for «la piscina» (swimming pool)?', ['la pileta', 'la cochera', 'el living', 'la parrilla'], 'la pileta', 'ES → AR: piscina → pileta.'),
            mc('3-1-6', 'vocab', 'spain-vs-argentina', 'What is the Argentine word for «el garaje» (garage)?', ['la cochera', 'el living', 'la pileta', 'la parrilla'], 'la cochera', 'ES → AR: garaje → cochera.'),
          ],
        }),
        g({
          id: 'u4-s3-g1',
          titleEs: 'Fíjate: España vs. Argentina (vivienda)',
          titleEn: 'Vocabulary differences: Spain vs. Argentina',
          explanation: ['Same language, different everyday words for parts of the house:'],
          table: {
            headers: ['Spain (ES)', 'Argentina (AR)', 'English'],
            rows: [
              ['salón', 'living', 'living room'],
              ['garaje', 'cochera', 'garage'],
              ['piscina', 'pileta', 'swimming pool'],
              ['barbacoa', 'parrilla', 'barbecue grill'],
            ],
          },
        }),
        ex({
          id: 'u4-s3-e2',
          number: '2 (Intercultura)',
          instructionEs: '¿Cómo es la vivienda en vuestros países?',
          instructionEn: 'Compare typical housing in your country with Spain or Argentina.',
          skills: ['speaking'],
          explanation: 'Use the orange-box prompts: «En mi país la vivienda preferida es…», «La gente mayoritariamente vive en el campo / la ciudad / el centro / los alrededores…».',
          modelAnswer: [
            { es: 'En mi país la vivienda preferida es un piso o un apartamento en la ciudad.', en: 'In my country the preferred housing is a flat or apartment in the city.' },
            { es: 'Normalmente tiene dos o tres dormitorios, una cocina, un salón y una terraza.', en: 'It usually has two or three bedrooms, a kitchen, a living room, and a terrace.' },
          ],
          items: [],
        }),
        ex({
          id: 'u4-s3-e3',
          number: '3 & 3.1',
          instructionEs: 'Almudena vive en el barrio de Chueca en Madrid. Escucha y ordena las imágenes (A–F), corrige el texto y completa el cuadro con está, están y hay.',
          instructionEn: 'Read and listen to Almudena’s description of Chueca (notice the planted error: Chueca is IN the center, NOT far from it!), then fill the 5 blanks in the Existencia y ubicación grammar box.',
          skills: ['listening', 'reading', 'grammar'],
          context: ALMUDENA_TEXT,
          contextTitle: 'El barrio de Chueca (Almudena)',
          explanation: 'Watch the contrast: «hay» introduces existence/quantity (unknown or plural); «está» locates one known thing; «están» locates several known things.',
          audioReconstructed: true,
          answerKey: [
            'Box blanks: [1] Hay · [2] Está · [3] está · [4] Están · [5] están',
            'Text check: Chueca is EN el centro (not lejos del centro!).',
          ],
          items: [
            fill('3-31-1', 'grammar', 'hay-vs-estar', '[1] _____ se usa para hablar de la existencia o cantidad (forma única).', 'Hay', 'Hay is invariable for singular and plural.'),
            fill('3-31-2', 'grammar', 'hay-vs-estar', '[2] _____ se usa para localizar UNA cosa o persona.', 'Está', 'Singular known subject → Está.', { acceptedAnswers: ['Esta'] }),
            fill('3-31-3', 'grammar', 'hay-vs-estar', '[3] El/La + nombre en singular + _____ (la parada del metro...).', 'está', 'La parada del metro está al lado del mercado de San Antón.', { acceptedAnswers: ['esta'] }),
            fill('3-31-4', 'grammar', 'hay-vs-estar', '[4] _____ se usa para localizar VARIAS cosas o personas.', 'Están', 'Plural known subject → Están.', { acceptedAnswers: ['Estan'] }),
            fill('3-31-5', 'grammar', 'hay-vs-estar', '[5] Los/Las + nombre en plural + _____ (los restaurantes y bares...).', 'están', 'Los restaurantes y bares están en la plaza de Chueca.', { acceptedAnswers: ['estan'] }),
            listen('3-31-6', 'hay-vs-estar', 'Listen. Where are the main restaurants and bars according to Almudena?', ALMUDENA_TEXT, ['en la plaza de Chueca', 'en el mercado de San Antón', 'en la calle Florida', 'lejos del centro'], 'en la plaza de Chueca', '«Los restaurantes y bares más importantes están en la plaza de Chueca.»'),
          ],
        }),
        g({
          id: 'u4-s3-g2',
          titleEs: 'Existencia y ubicación (hay vs. está / están)',
          titleEn: 'Existence vs. location: hay vs. está / están',
          explanation: [
            'Use HAY to say something exists or how many there are (never with el/la/los/las, mi/tu, or names!).',
            'Use ESTÁ (singular) or ESTÁN (plural) to say WHERE a specific, known person or thing is.',
          ],
          table: {
            headers: ['Verb', 'Goes with', 'Example'],
            rows: [
              ['hay', 'un/una, numbers, bare plural, mucho/poco', 'Hay un vecino por planta. Hay tiendas de ropa. Hay dos farmacias.'],
              ['está', 'el/la + singular, mi/tu, proper name', 'La parada del metro está al lado del mercado de San Antón.'],
              ['están', 'los/las + plural', 'Los restaurantes y bares están en la plaza de Chueca.'],
            ],
          },
        }),
        ex({
          id: 'u4-s3-e4',
          number: '4',
          instructionEs: 'Observa las fotografías y relaciónalas con las frases correspondientes.',
          instructionEn: 'Match the 5 photos (A–E) on p. 45 to the 5 sentences (1–5).',
          skills: ['vocab', 'grammar'],
          explanation: 'Notice which word follows each quantifier: muy + adjective (alto, pequeñas) vs. mucho/a/os/as or poco/a/os/as + noun (personas, ambiente, bancos).',
          answerKey: ['A 1 · B 4 · C 3 · D 5 · E 2'],
          items: [
            mc('3-4-a', 'grammar', 'muy-vs-mucho', 'Photo A (a very tall skyscraper):', ['Es muy alto.', 'Hay pocas personas.', 'Son muy pequeñas.', 'Hay mucho ambiente.'], 'Es muy alto.', 'muy + adjective (alto).'),
            mc('3-4-b', 'grammar', 'muy-vs-mucho', 'Photo B (a crowded lively outdoor café street):', ['Hay mucho ambiente.', 'Hay pocas personas.', 'Tiene muchos bancos.', 'Es muy alto.'], 'Hay mucho ambiente.', 'mucho + masculine singular noun (ambiente).'),
            mc('3-4-c', 'grammar', 'muy-vs-mucho', 'Photo C (two tiny houses):', ['Son muy pequeñas.', 'Es muy alto.', 'Hay pocas personas.', 'Tiene muchos bancos.'], 'Son muy pequeñas.', 'muy (invariable!) + adjective (pequeñas).', { isTrap: true }),
            mc('3-4-d', 'grammar', 'muy-vs-mucho', 'Photo D (a park path lined with benches):', ['Tiene muchos bancos.', 'Hay pocas personas.', 'Hay mucho ambiente.', 'Son muy pequeñas.'], 'Tiene muchos bancos.', 'muchos + masculine plural noun (bancos). Here banco = bench!'),
            mc('3-4-e', 'grammar', 'muy-vs-mucho', 'Photo E (a nearly empty park with two people):', ['Hay pocas personas.', 'Hay mucho ambiente.', 'Tiene muchos bancos.', 'Es muy alto.'], 'Hay pocas personas.', 'pocas + feminine plural noun (personas).'),
          ],
        }),
        g({
          id: 'u4-s3-g3',
          titleEs: 'Mucho (muy) / poco',
          titleEn: 'Quantifiers & intensifiers: mucho, poco, and muy',
          explanation: [
            'Before a NOUN → use mucho/mucha/muchos/muchas or poco/poca/pocos/pocas, and AGREE with the noun: mucha gente, mucho ambiente, muchos bancos, pocas personas.',
            'Before an ADJECTIVE → use INVARIABLE muy or poco: Es muy alto, Son muy pequeñas, El barrio es poco tranquilo.',
          ],
          tips: ['TRAP: «gente» is singular feminine → mucha gente (NEVER «muchas gentes» or «muy gente»).'],
        }),
        ex({
          id: 'u4-s3-e4-1',
          number: '4.1',
          instructionEs: 'Lee la información y construye frases como en el ejemplo («En mi casa hay muchas plantas.»).',
          instructionEn: 'Choose the correctly agreeing quantifier (muy, mucho/a/os/as, poco/a/os/as) in each sentence.',
          skills: ['grammar', 'writing'],
          explanation: 'Step 1: Is the next word a noun or an adjective? Step 2: If it’s a noun, match its gender and number!',
          items: [
            fill('3-41-1', 'grammar', 'muy-vs-mucho', 'En mi casa hay _____ plantas. (many)', 'muchas', 'plantas is feminine plural → muchas.'),
            fill('3-41-2', 'grammar', 'muy-vs-mucho', 'En mi barrio hay _____ gente. (a lot of)', 'mucha', 'TRAP: gente is feminine singular → mucha gente.', { isTrap: true }),
            fill('3-41-3', 'grammar', 'muy-vs-mucho', 'La calle es _____ tranquila. (very)', 'muy', 'tranquila is an adjective → invariable muy.', { isTrap: true }),
            fill('3-41-4', 'grammar', 'muy-vs-mucho', 'El parque tiene _____ árboles. (many)', 'muchos', 'árboles is masculine plural → muchos.'),
            fill('3-41-5', 'grammar', 'muy-vs-mucho', 'Mi ciudad es _____ grande. (not very)', 'poco', 'Before an adjective, poco is invariable («poco grande»).', { isTrap: true }),
            fill('3-41-6', 'grammar', 'muy-vs-mucho', 'En mi calle hay _____ tiendas. (few)', 'pocas', 'tiendas is feminine plural → pocas.'),
          ],
        }),
        ex({
          id: 'u4-s3-e5-6',
          number: '5 & 6',
          instructionEs: '¿Qué características tiene vuestra casa ideal? / Ahora vives en un barrio nuevo, escribe un e-mail a tus amigos describiendo cómo es tu barrio.',
          instructionEn: 'Describe your ideal home and neighborhood, then write an email to friends about your new neighborhood.',
          skills: ['speaking', 'writing'],
          explanation: 'Combine hay, está/están, muy, mucho/a/os/as, and spatial markers in your email.',
          modelAnswer: [
            { es: 'Mi casa ideal es un piso muy alto, si es posible, un ático, en un barrio del centro donde hay mucha gente.', en: 'My ideal home is a very high flat, if possible a penthouse, in a central neighborhood with lots of people.' },
            { es: 'Hola amigos, ahora vivo en un barrio muy bonito. Hay dos farmacias y un parque grande. Mi piso está al lado del metro.', en: 'Hi friends, now I live in a very nice neighborhood. There are two pharmacies and a big park. My flat is next to the metro.' },
          ],
          items: [
            tiles('3-6-1', 'functional', 'muy-vs-mucho', 'Build: “My ideal home is a very tall penthouse.”', 'Mi casa ideal es un ático muy alto.', 'muy + adjective (alto).'),
            tiles('3-6-2', 'functional', 'hay-vs-estar', 'Build: “My flat is next to the metro stop.”', 'Mi piso está al lado del metro.', 'Location of known flat → está + al lado del.'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 4. VOCALES Y DIPTONGOS                                                 */
    /* ===================================================================== */
    {
      id: 'u4-s4',
      number: '4',
      titleEs: 'Vocales y diptongos',
      titleEn: 'Vowels and diphthongs',
      pages: 'pp. 46–47',
      intro: 'The 5 pure Spanish vowels, all 14 diphthongs, and the 6 minimal pairs where dropping one vowel changes the meaning completely.',
      blocks: [
        g({
          id: 'u4-s4-g1',
          titleEs: 'La pronunciación de los diptongos',
          titleEn: 'How to pronounce Spanish diphthongs',
          explanation: [
            'Spanish has 5 clear, pure vowels: a, e, o (strong/open) and i, u (weak/closed).',
            'A diphthong joins strong + weak (bailar, Europa), weak + strong (magia, huevo), or weak + weak (cuidar, ciudad) in ONE syllable.',
            'Always pronounce BOTH vowels clearly — skipping one changes the word (vida vs. viuda, mido vs. miedo)!',
          ],
          table: {
            headers: ['Type', 'Textbook Examples (all 14)'],
            rows: [
              ['Strong + Weak (falling)', 'AI bailar · AU Aurora · EI peine · EU Europa · OI oigo · OU estadounidense'],
              ['Weak + Strong (rising)', 'IA magia · IE hielo · IO Mario · UA guapo · UE huevo · UO monstruo'],
              ['Weak + Weak', 'UI cuidar · IU ciudad'],
            ],
          },
        }),
        ex({
          id: 'u4-s4-e1-2',
          number: '1 & 2',
          instructionEs: 'Escucha y repite (a, e, i, o, u). / Escucha y clasifica las palabras según la vocal que contienen.',
          instructionEn: 'Train your ear to distinguish the 5 crisp Spanish vowels (never reduced like English schwa!).',
          skills: ['listening', 'speaking'],
          explanation: 'Each Spanish vowel always keeps the same pure sound regardless of stress.',
          audioReconstructed: true,
          items: [
            listen('4-1-1', 'spanish-vowels', 'Listen. Which pure vowel repeats in «cama, casa, mapa»?', 'cama, casa, mapa', ['A', 'E', 'O', 'U'], 'A', 'Pure open /a/.'),
            listen('4-1-2', 'spanish-vowels', 'Listen. Which pure vowel repeats in «piso, libro, cinco»?', 'piso, libro, cinco', ['I', 'E', 'U', 'A'], 'I', 'Pure closed /i/ (like English “ee”).'),
            listen('4-1-3', 'spanish-vowels', 'Listen. Which pure vowel repeats in «solo, ojo, poco»?', 'solo, ojo, poco', ['O', 'U', 'A', 'E'], 'O', 'Pure rounded /o/.'),
          ],
        }),
        ex({
          id: 'u4-s4-e3',
          number: '3',
          instructionEs: 'Escucha los siguientes ejemplos de palabras que contienen diptongos en español.',
          instructionEn: 'Identify the diphthong in the textbook’s 14 example words.',
          skills: ['listening', 'vocab'],
          explanation: 'Remember all 14 examples: bailar, Aurora, peine, Europa, oigo, estadounidense, magia, hielo, Mario, guapo, huevo, monstruo, cuidar, ciudad.',
          audioReconstructed: true,
          items: [
            mc('4-3-1', 'orthography', 'diphthongs', 'Which diphthong appears in «bailar»?', ['ai', 'ia', 'ei', 'au'], 'ai', 'b-AI-lar (falling diphthong).'),
            mc('4-3-2', 'orthography', 'diphthongs', 'Which diphthong appears in «ciudad»?', ['iu', 'ui', 'ia', 'io'], 'iu', 'c-IU-dad (weak + weak diphthong).'),
            mc('4-3-3', 'orthography', 'diphthongs', 'Which diphthong appears in «cuidar»?', ['ui', 'iu', 'ue', 'ua'], 'ui', 'c-UI-dar (weak + weak diphthong).'),
            mc('4-3-4', 'orthography', 'diphthongs', 'Which diphthong appears in «huevo»?', ['ue', 'eu', 'uo', 'ua'], 'ue', 'h-UE-vo (silent h!).'),
            mc('4-3-5', 'orthography', 'diphthongs', 'Which diphthong appears in «monstruo»?', ['uo', 'ou', 'ue', 'au'], 'uo', 'monstr-UO.'),
            mc('4-3-6', 'orthography', 'diphthongs', 'Which diphthong appears in «estadounidense»?', ['ou', 'uo', 'oi', 'eu'], 'ou', 'estad-OU-nidense.'),
          ],
        }),
        ex({
          id: 'u4-s4-e3-1',
          number: '3.1',
          instructionEs: 'Lee el cuadro y, luego, escucha estos pares de palabras.',
          instructionEn: 'Listen to the 6 vowel vs. diphthong minimal pairs: vida/viuda, huevo/hubo, mido/miedo, piano/pino, luego/Lugo, lavo/labio.',
          skills: ['listening'],
          explanation: 'Don’t swallow the weak vowel (i or u) inside a diphthong!',
          audioReconstructed: true,
          items: [
            listen('4-31-1', 'diphthong-pairs', 'Listen. Which word did you hear?', 'viuda', ['vida', 'viuda'], 'viuda', 'viuda has the diphthong iu (vida = life, viuda = widow).'),
            listen('4-31-2', 'diphthong-pairs', 'Listen. Which word did you hear?', 'huevo', ['huevo', 'hubo'], 'huevo', 'huevo has the diphthong ue (egg); hubo = there was.'),
            listen('4-31-3', 'diphthong-pairs', 'Listen. Which word did you hear?', 'miedo', ['mido', 'miedo'], 'miedo', 'miedo has the diphthong ie (fear); mido = I measure.'),
            listen('4-31-4', 'diphthong-pairs', 'Listen. Which word did you hear?', 'piano', ['piano', 'pino'], 'piano', 'piano has the diphthong ia; pino = pine tree.'),
            listen('4-31-5', 'diphthong-pairs', 'Listen. Which word did you hear?', 'luego', ['luego', 'Lugo'], 'luego', 'luego has the diphthong ue (then/later); Lugo is a city in Galicia.'),
            listen('4-31-6', 'diphthong-pairs', 'Listen. Which word did you hear?', 'labio', ['lavo', 'labio'], 'labio', 'labio has the diphthong io (lip); lavo = I wash.'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* ✓. ¿QUÉ HE APRENDIDO?                                                  */
    /* ===================================================================== */
    {
      id: 'u4-s5',
      number: '✓',
      titleEs: '¿Qué he aprendido?',
      titleEn: 'What have I learned? (self-assessment)',
      pages: 'p. 47',
      intro: 'Unit 4 self-assessment: odd-one-out sets, vocab recall, verbs, hay vs. está/están, diphthongs, and vocabulary learning strategies.',
      blocks: [
        ex({
          id: 'u4-s5-e1',
          number: '1',
          instructionEs: 'Tacha el intruso y luego justifica tu elección.',
          instructionEn: 'Pick the odd one out in each set (1–4) and understand why it doesn’t fit.',
          skills: ['review', 'vocab'],
          explanation: 'Check the grammar category: quantifiers, city nouns, spatial markers, and rooms of the house.',
          answerKey: [
            '1 banco (noun; others are quantifiers/intensifiers)',
            '2 a la izquierda (spatial marker; others are city/street nouns)',
            '3 muy (intensifier; others are spatial markers)',
            '4 silla (piece of furniture; others are rooms)',
          ],
          items: [
            mc('5-1-1', 'vocab', 'unit4-review', '1. muy, poco, banco, mucha — odd one out:', ['banco', 'muy', 'poco', 'mucha'], 'banco', '«banco» is a noun (bank/bench); the others express quantity/degree.'),
            mc('5-1-2', 'vocab', 'unit4-review', '2. barrio, ciudad, a la izquierda, calle — odd one out:', ['a la izquierda', 'barrio', 'ciudad', 'calle'], 'a la izquierda', '«a la izquierda» is a spatial marker; the others are places in a city.'),
            mc('5-1-3', 'vocab', 'unit4-review', '3. a la izquierda, muy, a la derecha, al lado de — odd one out:', ['muy', 'a la izquierda', 'a la derecha', 'al lado de'], 'muy', '«muy» is an intensifier; the others are spatial markers.'),
            mc('5-1-4', 'vocab', 'unit4-review', '4. silla, baño, cocina, salón — odd one out:', ['silla', 'baño', 'cocina', 'salón'], 'silla', '«silla» is furniture; baño, cocina, and salón are rooms of the house.'),
          ],
        }),
        ex({
          id: 'u4-s5-e2-3-4',
          number: '2, 3 & 4',
          instructionEs: 'Escribe dos palabras de cada grupo / tres masc. y tres fem. con artículo indeterminado / ¿qué verbos has aprendido?',
          instructionEn: 'Recall city, quantity, and kitchen words; masculine/feminine nouns with un/una; and the core verbs of Unit 4.',
          skills: ['review', 'vocab'],
          explanation: 'Core verbs of Unit 4: haber (hay) for existence, estar for location, vivir, vender, entender, explicar.',
          modelAnswer: [
            { es: 'Ciudad: calle, barrio · Cantidad: mucho, poco · Cocina: nevera, fregadero', en: 'City, quantity, kitchen' },
            { es: 'Masculinas: un hotel, un sofá, un banco · Femeninas: una librería, una cama, una terraza', en: 'Indefinite articles' },
            { es: 'Verbos: haber (hay), estar, vivir, entender', en: 'Core verbs' },
          ],
          items: [
            mc('5-3-1', 'grammar', 'noun-gender', 'Which group has THREE correctly matched indefinite articles?', ['un sofá, un mapa, una foto', 'una sofá, un foto, un mano', 'un cama, una banco, un terraza', 'una hotel, un farmacia, un librería'], 'un sofá, un mapa, una foto', 'Remember: sofá and mapa are masculine; foto is feminine!', { isTrap: true }),
          ],
        }),
        ex({
          id: 'u4-s5-e5',
          number: '5',
          instructionEs: 'Escribe está / están / hay según corresponda.',
          instructionEn: 'Complete all 4 sentences with está, están, or hay.',
          skills: ['review', 'grammar', 'writing'],
          explanation: 'Existence / bare plural / ¿cuántos? → hay. Specific known singular → está. Specific known plural → están.',
          answerKey: ['1 hay · 2 están · 3 está · 4 hay'],
          items: [
            fill('5-5-1', 'grammar', 'hay-vs-estar', '1. En mi clase _____ alumnos de todas las nacionalidades.', 'hay', 'Existence + bare plural → hay.', { isTrap: true }),
            fill('5-5-2', 'grammar', 'hay-vs-estar', '2. Las plantas _____ en la terraza.', 'están', 'Specific plural (las plantas) → están (accent on á!).', { acceptedAnswers: ['estan'], isTrap: true }),
            fill('5-5-3', 'grammar', 'hay-vs-estar', '3. ¿Dónde _____ Maribel?', 'está', 'Proper name (Maribel) → está (never hay!).', { acceptedAnswers: ['esta'], isTrap: true }),
            fill('5-5-4', 'grammar', 'hay-vs-estar', '4. ¿Cuántos dormitorios _____ en tu casa?', 'hay', 'Quantity question (¿Cuántos…?) → hay.'),
          ],
        }),
        ex({
          id: 'u4-s5-e6-7',
          number: '6 & 7',
          instructionEs: 'Busca diez palabras con un diptongo y escríbelas. / Para mejorar el aprendizaje del léxico, puedo…',
          instructionEn: 'Review words containing diphthongs and reflect on which vocabulary strategies work best for you.',
          skills: ['review'],
          explanation: 'Examples with diphthongs from Unit 4: barrio, vivienda, puerta, mueble, cuarto, baño, terraza, ciudad, huevo, miedo, piano, cuidar.',
          modelAnswer: [
            { es: 'barrio, puerta, mueble, cuarto, ciudad, baile, peine, hielo, guapo, huevo', en: '10 words with diphthongs' },
          ],
          items: [],
        }),
      ],
    },
  ],
};

/** All auto-graded items from the Unit 4 textbook walkthrough, flattened. */
export const unit4BookDrills: DrillItem[] = unit4Book.sections.flatMap((s) =>
  s.blocks.flatMap((b) => (b.kind === 'exercise' ? b.items : []))
);
