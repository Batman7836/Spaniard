import type {
  BookExerciseBlock,
  BookGrammarBlock,
  BookLesson,
  DrillItem,
  ExamCategory,
} from '../../types/curriculum';

/**
 * Unit 5 «¡Qué guapo!» — textbook walkthrough (pages 48–57).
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
  return { id: `u5-b-${id}`, unit: 5, type: 'multiple-choice', category, ruleTag, prompt, options, answer, explanation, ...extra };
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
  return { id: `u5-b-${id}`, unit: 5, type: 'fill-blank', category, ruleTag, prompt, answer, explanation, ...extra };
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
    id: `u5-b-${id}`,
    unit: 5,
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
    id: `u5-b-${id}`,
    unit: 5,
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
  explanation: string
): DrillItem {
  return {
    id: `u5-b-${id}`,
    unit: 5,
    type: 'conjugation-grid',
    category: 'grammar',
    ruleTag,
    prompt: `Conjugate «${infinitive}» (${meaning}) in the present indicative.`,
    answer: `${forms.yo}, ${forms.tu}, ${forms.el}, ${forms.nosotros}, ${forms.vosotros}, ${forms.ellos}`,
    explanation,
    conjugation: {
      infinitive,
      meaning,
      stemChange: 'regular',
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

const DANIELA_ALBUM = [
  'A. Mi hermano Juan Carlos. Él ahora vive en Medellín.',
  'B. Mi hermano mayor Jairo y su pareja Liliana.',
  'C. Mis padres, María Eugenia y Manuel.',
  'D. Es mi hermana Yesenia y su marido Luis Fernando con su hija Claudia.',
  'E. Es mi prima Carolina y su novio, David.',
  'F. Él es Alexander, el hijo de la pareja de Jairo.',
  'G. Mis abuelos, María y Ricardo.',
  'H. Ella es mi mejor amiga, Andrea.',
  'I. Ellos son mis compañeros de trabajo, Alejandro y Patricia.',
].join('\n');

const GRANDPARENTS_POST =
  'Nuestra foto favorita es la de nuestros abuelos, María y Ricardo, en el jardín. Son los padres de nuestra madre. María tiene sesenta y cinco años y Ricardo sesenta y seis. Nuestro abuelo es español, de un pueblo de Orense y nuestra abuela es colombiana, de Medellín, pero los dos viven en Bogotá desde hace más de sesenta años. Son alegres, simpáticos y muy cariñosos.';

const JLO_AUDIO =
  'Jennifer Lynn López, conocida como J.Lo, es estadounidense de origen puertorriqueño. Es actriz, cantante y bailarina, y vive en Estados Unidos. Sus padres se llaman David y Guadalupe; los dos son de Puerto Rico. David es programador de computadora y Guadalupe es profesora. Su hermana se llama Lynda y es DJ. Su último exmarido es Marc Anthony, también de origen puertorriqueño y cantante. Tienen dos hijos gemelos.';

const PENELOPE_SHAKIRA =
  'FICHA A — Penélope Cruz Sánchez:\nPenélope Cruz Sánchez, conocida como Pe, nació el 28 de abril de 1974 en Madrid. Su madre, Encarna, es peluquera y su padre, Eduardo, es comercial. Penélope tiene una hermana y un hermano; su hermana, Mónica, es bailarina y actriz, y su hermano, Eduardo, es cantante y músico. Es protagonista de numerosas películas en España y en el extranjero: Abre tus ojos, Lluvia en los zapatos, All the Pretty Horses, La mandolina del capitán Corelli, Elegy, Volver… Entre otros premios, ha ganado tres premios Goya del cine español, y un Oscar en 2008 por su papel en Vicky Cristina Barcelona, de Woody Allen. Penélope está casada con el actor Javier Bardem. Tienen dos hijos.\n\n' +
  'FICHA B — Shakira Isabel Mebarak Ripoll:\nShakira Isabel Mebarak Ripoll nació el 2 de febrero de 1977 en Barranquilla, Colombia. Su nombre, Shakira, significa «Diosa de la luz» en hindú y «Mujer llena de gracia» en árabe. Es la hija única de William (estadounidense de origen libanés) y Nidia del Carmen (colombiana de origen italiano y español). Su hermano Tonino es su representante. Además de cantante, Shakira es compositora, productora discográfica, bailarina y actriz. Su primer disco se titula Magia, del año 1991. Años después se publican sus discos más famosos: Pies descalzos, ¿Dónde están los ladrones?, Servicio de lavandería, Fijación oral, Loba… En el año 2010, su canción Waka Waka es el himno del Mundial de Fútbol celebrado en Sudáfrica. Shakira no está casada y tiene un hijo.';

const MESSI_BLOG =
  'Sobre mí (16 de abril):\nMe llamo Lionel Andrés Messi y nací un 24 de junio del año 1987 al sur de Rosario, en la provincia de Santa Fe, Argentina. Actualmente juego como delantero derecho en el Fútbol Club Barcelona y también en la selección de mi país, Argentina.\n\n' +
  'Perfil personal (4 de abril):\nDicen que soy un jugador diferente, muy creativo. Soy bajito, 1,69 m, moreno y delgado. Tengo los ojos negros y llevo el pelo largo. Soy simpático, agradable y un poco tímido.';

const POS = 'Positiva';
const NEG = 'Negativa';

/* ============================== THE LESSON ============================== */

export const unit5Book: BookLesson = {
  bookTitle: 'nuevo PRISMA A1 — Unidad 5: ¡Qué guapo!',
  pages: 'pp. 48–57',
  objectives: [
    {
      label: 'What you will be able to do (contenidos funcionales)',
      items: [
        'Talk and ask about personal and family relationships',
        'Ask for and give personal information (marital status, siblings, children)',
        'Express possession (mi, tu, su, nuestro, vuestro)',
        'Describe people: physical appearance, character, and clothing',
      ],
    },
    {
      label: 'Grammar (contenidos gramaticales)',
      items: [
        'Possessive adjectives (mi/mis, tu/tus, su/sus, nuestro/a/os/as, vuestro/a/os/as)',
        'Adjectives for physical description and character',
        'The description triad: ser, tener, llevar',
      ],
    },
    {
      label: 'Vocabulary & text types',
      items: ['Facebook profile & news/blog texts', 'Family & social relationships', 'Physical appearance & character', 'Clothing & LatAm variants'],
    },
    {
      label: 'Learning strategies',
      items: ['Ways to soften speech (un poco, diminutives -ito/a, creo que / me parece que)'],
    },
    {
      label: 'Culture',
      items: ['Family concept and structure', 'Famous Hispanic icons: Jennifer López, Penélope Cruz, Shakira, Leo Messi'],
    },
    {
      label: 'Spelling & phonetics',
      items: ['Sound contrasts /g/, /x/, /k/', 'Spelling rules for g / gu / j'],
    },
  ],
  sections: [
    /* ===================================================================== */
    /* 1. EN FAMILIA                                                          */
    /* ===================================================================== */
    {
      id: 'u5-s1',
      number: '1',
      titleEs: 'En familia',
      titleEn: 'In the family',
      pages: 'pp. 48–51',
      intro: 'Daniela’s Facebook album and family tree, possessive adjectives (always agreeing with what is possessed!), and kinship terms.',
      blocks: [
        ex({
          id: 'u5-s1-e1',
          number: '1 & 1.1',
          instructionEs: 'Daniela cuelga sus fotos en Facebook. Relacionad cada foto (1–9) con su comentario (A–I). Después, escucha y comprueba.',
          instructionEn: 'Match Daniela’s 9 Facebook photos with captions A–I.',
          skills: ['reading', 'listening', 'vocab'],
          context: DANIELA_ALBUM,
          contextTitle: 'Facebook — Álbum de Daniela',
          explanation: 'Use family vocabulary clues: abuelos (grandparents), padres (parents), pareja (partner), marido (husband), hija (daughter), prima (cousin), mejor amiga (best friend).',
          audioReconstructed: true,
          answerKey: ['1 G · 2 I · 3 B · 4 F · 5 A · 6 D · 7 E · 8 H · 9 C'],
          items: [
            mc('1-1-1', 'vocab', 'family-album', 'Photo 1 (older couple smiling together):', ['G — Mis abuelos, María y Ricardo.', 'C — Mis padres, María Eugenia y Manuel.', 'B — Jairo y su pareja Liliana.', 'E — Mi prima Carolina y su novio.'], 'G — Mis abuelos, María y Ricardo.', 'G = grandparents.'),
            mc('1-1-2', 'vocab', 'family-album', 'Photo 2 (young man and woman working at a desk):', ['I — Mis compañeros de trabajo, Alejandro y Patricia.', 'H — Mi mejor amiga, Andrea.', 'B — Jairo y Liliana.', 'E — Carolina y David.'], 'I — Mis compañeros de trabajo, Alejandro y Patricia.', 'I = coworkers.'),
            mc('1-1-3', 'vocab', 'family-album', 'Photo 3 (smiling couple in white shirts):', ['B — Mi hermano mayor Jairo y su pareja Liliana.', 'D — Yesenia, Luis Fernando y Claudia.', 'E — Carolina y David.', 'G — María y Ricardo.'], 'B — Mi hermano mayor Jairo y su pareja Liliana.', 'B = older brother Jairo & partner Liliana.'),
            mc('1-1-4', 'vocab', 'family-album', 'Photo 4 (young smiling boy):', ['F — Alexander, el hijo de la pareja de Jairo.', 'A — Mi hermano Juan Carlos.', 'D — Claudia.', 'C — Manuel.'], 'F — Alexander, el hijo de la pareja de Jairo.', 'F = Alexander, Liliana’s son.'),
            mc('1-1-5', 'vocab', 'family-album', 'Photo 5 (portrait of a young man):', ['A — Mi hermano Juan Carlos.', 'F — Alexander.', 'H — Andrea.', 'B — Jairo y Liliana.'], 'A — Mi hermano Juan Carlos.', 'A = brother Juan Carlos.'),
            mc('1-1-6', 'vocab', 'family-album', 'Photo 6 (couple holding a little girl):', ['D — Mi hermana Yesenia, su marido Luis Fernando y su hija Claudia.', 'C — María Eugenia y Manuel.', 'G — María y Ricardo.', 'E — Carolina y David.'], 'D — Mi hermana Yesenia, su marido Luis Fernando y su hija Claudia.', 'D = sister Yesenia, husband, and daughter.'),
            mc('1-1-7', 'vocab', 'family-album', 'Photo 7 (young couple leaning together):', ['E — Mi prima Carolina y su novio, David.', 'B — Jairo y Liliana.', 'I — Alejandro y Patricia.', 'G — María y Ricardo.'], 'E — Mi prima Carolina y su novio, David.', 'E = cousin Carolina & boyfriend David.'),
            mc('1-1-8', 'vocab', 'family-album', 'Photo 8 (two young women chatting on a sofa):', ['H — Mi mejor amiga, Andrea.', 'I — Alejandro y Patricia.', 'D — Yesenia y Claudia.', 'E — Carolina y David.'], 'H — Mi mejor amiga, Andrea.', 'H = Daniela with best friend Andrea.'),
            mc('1-1-9', 'vocab', 'family-album', 'Photo 9 (three adults: parents in middle-age portrait):', ['C — Mis padres, María Eugenia y Manuel.', 'G — María y Ricardo.', 'D — Yesenia y Luis Fernando.', 'I — Alejandro y Patricia.'], 'C — Mis padres, María Eugenia y Manuel.', 'C = parents.'),
          ],
        }),
        ex({
          id: 'u5-s1-e1-2',
          number: '1.2',
          instructionEs: 'Con toda la información que conocéis de Daniela, completad el siguiente árbol.',
          instructionEn: 'Verify key relationships on Daniela’s family tree (nodes 1–17 on p. 49).',
          skills: ['vocab', 'reading'],
          explanation: 'Trace the lines carefully: María & Ricardo are Daniela’s maternal grandparents; María Eugenia & Manuel are her parents; Jairo, Juan Carlos, and Yesenia are her siblings.',
          answerKey: [
            '1 María (abuela) · 2 Ricardo (abuelo) · 3 María Eugenia (madre) · 4 Manuel (padre)',
            '5 Liliana (su pareja) · 6 Jairo (hermano) · 7 Daniela (yo) · 8 Juan Carlos (hermano) · 9 Yesenia (hermana) · 10 Luis Fernando (su marido)',
            '11 Alexander (el hijo de Liliana) · 12 Andrea (mejor amiga) · 13 Claudia (su hija) · 14–15 Patricia y Alejandro (compañeros de trabajo) · 16–17 Carolina y David (prima y novio)',
          ],
          items: [
            fill('1-12-1', 'vocab', 'family-tree', 'Node 2: Ricardo es _____ de Daniela. (mi...)', 'abuelo', 'María and Ricardo are Daniela’s grandparents.'),
            fill('1-12-2', 'vocab', 'family-tree', 'Node 11: Alexander es el _____ de Liliana.', 'hijo', '«Él es Alexander, el hijo de la pareja de Jairo.»'),
            mc('1-12-3', 'vocab', 'family-tree', 'Node 13: Claudia is Yesenia and Luis Fernando’s daughter. What is she to Daniela?', ['su sobrina', 'su prima', 'su hermana', 'su nieta'], 'su sobrina', 'Daughter of your sister = sobrina (niece).'),
            mc('1-12-4', 'vocab', 'family-tree', 'Nodes 14 & 15: Patricia and Alejandro are Daniela’s:', ['compañeros de trabajo', 'padres', 'abuelos', 'primos'], 'compañeros de trabajo', 'From comment I.'),
          ],
        }),
        ex({
          id: 'u5-s1-e1-3',
          number: '1.3',
          instructionEs: 'Leed el comentario sobre sus abuelos. Comprobad si la información de los cuadros es correcta y corregidla.',
          instructionEn: 'Read Daniela’s post about María & Ricardo and fix the false statements from p. 50.',
          skills: ['reading'],
          context: GRANDPARENTS_POST,
          contextTitle: 'Facebook — María y Ricardo',
          explanation: 'Only ONE of the 8 bullet points on p. 50 is true as written (Ricardo vive en Bogotá)! Spot the others.',
          answerKey: [
            'María: madre de la madre de Daniela (no Silvia) · de Medellín (no Bogotá) · 65 años (no 85) · vive en Bogotá (no Orense)',
            'Ricardo: padre de la madre de Daniela (no padre del padre) · de Orense (no Medellín) · 66 años (no 64) · vive en Bogotá (TRUE)',
          ],
          items: [
            mc('1-13-1', 'reading', 'grandparents-post', 'How old is María actually (NOT 85)?', ['65 años', '66 años', '64 años', '75 años'], '65 años', '«María tiene sesenta y cinco años y Ricardo sesenta y seis.»'),
            mc('1-13-2', 'reading', 'grandparents-post', 'Where is Ricardo from originally (NOT Medellín)?', ['de un pueblo de Orense (España)', 'de Bogotá (Colombia)', 'de Medellín (Colombia)', 'de Madrid (España)'], 'de un pueblo de Orense (España)', 'He is Spanish, from a village in Orense.'),
            mc('1-13-3', 'reading', 'grandparents-post', 'Where do BOTH María and Ricardo live now?', ['en Bogotá', 'en Orense', 'en Medellín', 'en Madrid'], 'en Bogotá', '«los dos viven en Bogotá desde hace más de sesenta años.»'),
          ],
        }),
        ex({
          id: 'u5-s1-e1-4',
          number: '1.4',
          instructionEs: 'Piensa en una foto en la que estás con un familiar o un amigo y escribe un pequeño texto siguiendo el modelo.',
          instructionEn: 'Write a short post about a photo with a relative or friend.',
          skills: ['writing'],
          explanation: 'Include: name, origin, age, where they live, and 2–3 character adjectives.',
          modelAnswer: [
            { es: 'Mi foto favorita es la de mi hermano Carlos. Es de Madrid y tiene veinticinco años. Es muy simpático, alegre y trabajador.', en: 'My favorite photo is of my brother Carlos. He is from Madrid and is 25 years old. He is very friendly, cheerful, and hard-working.' },
          ],
          items: [
            tiles('1-14-1', 'functional', 'family-post', 'Build: “Our favorite photo is of our grandparents.”', 'Nuestra foto favorita es la de nuestros abuelos.', 'Nuestra (fem. sg.) agrees with foto; nuestros (masc. pl.) agrees with abuelos.'),
          ],
        }),
        ex({
          id: 'u5-s1-e2',
          number: '2',
          instructionEs: '¿A quién se refieren las palabras en negrita? Relaciona las columnas.',
          instructionEn: 'Match each possessive (1–5) with its owner pronoun (a–e).',
          skills: ['grammar'],
          explanation: 'Remember: the possessive word points to the owner, while its singular/plural/gender ending matches what is owned!',
          answerKey: ['1 Sus → c él/ella', '2 Mi → d yo', '3 Tu → a tú', '4 Nuestro → b nosotros/as', '5 Vuestra → e vosotros/as'],
          items: [
            mc('1-2-1', 'grammar', 'possessive-agreement', '1. «Sus hermanos viven en Costa Rica.» → owner:', ['él / ella (or ellos/ustedes)', 'yo', 'tú', 'nosotros'], 'él / ella (or ellos/ustedes)', 'su/sus → él/ella/usted/ellos/ellas/ustedes.'),
            mc('1-2-2', 'grammar', 'possessive-agreement', '2. «Mi hermana se llama Ana.» → owner:', ['yo', 'tú', 'nosotros', 'vosotros'], 'yo', 'mi/mis → yo.'),
            mc('1-2-3', 'grammar', 'possessive-agreement', '3. «Tu padre es español.» → owner:', ['tú', 'yo', 'él/ella', 'vosotros'], 'tú', 'tu/tus → tú.'),
            mc('1-2-4', 'grammar', 'possessive-agreement', '4. «Nuestro abuelo es muy simpático.» → owner:', ['nosotros/nosotras', 'vosotros/vosotras', 'ellos', 'yo'], 'nosotros/nosotras', 'nuestro/a/os/as → nosotros/as.'),
            mc('1-2-5', 'grammar', 'possessive-agreement', '5. «Vuestra nieta tiene diez años.» → owner:', ['vosotros/vosotras', 'nosotros/nosotras', 'él/ella', 'tú'], 'vosotros/vosotras', 'vuestro/a/os/as → vosotros/as.'),
          ],
        }),
        g({
          id: 'u5-s1-g1',
          titleEs: 'Adjetivos posesivos (adjetivo + nombre)',
          titleEn: 'Possessive adjectives',
          explanation: [
            'Possessive adjectives ALWAYS agree in number (and gender for nuestro/vuestro) with the thing/person POSSESSED — NEVER with the owner!',
            'NEVER put a definite article before a possessive (✗ la mi madre → ✓ mi madre).',
          ],
          table: {
            headers: ['Owner', 'Singular', 'Plural'],
            rows: [
              ['yo', 'mi', 'mis'],
              ['tú', 'tu', 'tus'],
              ['él / ella / usted', 'su', 'sus'],
              ['nosotros / nosotras', 'nuestro / nuestra', 'nuestros / nuestras'],
              ['vosotros / vosotras', 'vuestro / vuestra', 'vuestros / vuestras'],
              ['ellos / ellas / ustedes', 'su', 'sus'],
            ],
          },
        }),
        ex({
          id: 'u5-s1-e2-1',
          number: '2.1',
          instructionEs: 'Lee la información y completa los espacios en blanco [1]–[5] con el posesivo correspondiente.',
          instructionEn: 'Complete the 5 blanks inside the possessive adjective table.',
          skills: ['grammar', 'writing'],
          explanation: 'Check whether the noun right after the blank is singular or plural, and masculine or feminine for nuestro/vuestro.',
          answerKey: ['[1] Mi', '[2] Tu', '[3] Nuestro', '[4] vuestra', '[5] Sus'],
          items: [
            fill('1-21-1', 'grammar', 'possessive-agreement', '[1] yo: _____ padre', 'Mi', 'Singular possessed noun → Mi.'),
            fill('1-21-2', 'grammar', 'possessive-agreement', '[2] tú: _____ madre', 'Tu', 'Singular → Tu (no accent!).'),
            fill('1-21-3', 'grammar', 'possessive-agreement', '[3] nosotros/as: _____ / nuestra hijo/a', 'Nuestro', 'Masculine singular → Nuestro.'),
            fill('1-21-4', 'grammar', 'possessive-agreement', '[4] vosotros/as: Vuestro / _____ hermano/a', 'vuestra', 'Feminine singular → vuestra.', { isTrap: true }),
            fill('1-21-5', 'grammar', 'possessive-agreement', '[5] ellos/ellas/ustedes: _____ amigos/as', 'Sus', 'Plural → Sus.'),
          ],
        }),
        ex({
          id: 'u5-s1-e2-2',
          number: '2.2 & 2.3',
          instructionEs: 'Observad y estableced la relación de parentesco con su adjetivo posesivo (1–4).',
          instructionEn: 'Match the reciprocal family relationship with the right possessive (su/sus).',
          skills: ['vocab', 'grammar'],
          explanation: 'Yellow kinship box: tío/a = sibling of parent; sobrino/a = child of sibling; primo/a = child of aunt/uncle.',
          answerKey: ['1 Su tío (example)', '2 Sus primos', '3 Su hijo', '4 Su nieta'],
          items: [
            fill('1-22-2', 'grammar', 'family-kinship', '2. La prima → _____ _____ (two male cousins)', 'Sus primos', 'Plural → Sus primos.', { acceptedAnswers: ['sus primos'] }),
            fill('1-22-3', 'grammar', 'family-kinship', '3. La madre → _____ _____ (one son)', 'Su hijo', 'Singular → Su hijo.', { acceptedAnswers: ['su hijo'] }),
            fill('1-22-4', 'grammar', 'family-kinship', '4. La abuela y el abuelo → Su _____ (one granddaughter)', 'nieta', 'Granddaughter = nieta.'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 2. FAMOSOS Y FAMILIA (CULTURA)                                         */
    /* ===================================================================== */
    {
      id: 'u5-s2',
      number: '2',
      titleEs: 'Famosos y familia',
      titleEn: 'Celebrities and family',
      pages: 'pp. 51–52',
      intro: 'Biographies of Jennifer López, Penélope Cruz, and Shakira, plus asking and talking about marital status (estar) and siblings/children (tener).',
      blocks: [
        ex({
          id: 'u5-s2-e1',
          number: '1, 1.1 & 1.2',
          instructionEs: '¿Conocéis a Jennifer López? Escucha lo que dice Thiago (Puerto Rico) y completa la ficha.',
          instructionEn: 'Listen to Thiago’s fan profile of Jennifer Lynn López ("J.Lo") and check her personal, family, and marital details.',
          skills: ['listening', 'reading'],
          explanation: 'Note that «Jennifer López» is American of Puerto Rican origin; parents David (programmer) & Guadalupe; sister Lynda (DJ); 2 children.',
          audioReconstructed: true,
          items: [
            listen('2-1-1', 'jlo-bio', 'Listen. What is Jennifer López’s origin and alias?', JLO_AUDIO, ['J.Lo — estadounidense de origen puertorriqueño', 'Pe — española de Madrid', 'Shakira — colombiana', 'Messi — argentino'], 'J.Lo — estadounidense de origen puertorriqueño', 'Alias: J.Lo; American of Puerto Rican origin.'),
            listen('2-1-2', 'jlo-bio', 'Listen. What is her sister Lynda’s job?', JLO_AUDIO, ['DJ', 'actriz', 'médica', 'programadora'], 'DJ', 'Lynda es DJ.'),
            listen('2-1-3', 'jlo-bio', 'Listen. How many children does she have?', JLO_AUDIO, ['dos hijos', 'un hijo', 'tres hijos', 'no tiene hijos'], 'dos hijos', 'Tienen dos hijos gemelos.'),
          ],
        }),
        ex({
          id: 'u5-s2-e2',
          number: '2 & 2.1',
          instructionEs: 'Lee las biografías de Penélope Cruz (Ficha A) y Shakira (Ficha B) y anota la información más relevante.',
          instructionEn: 'Read both celebrity biographies and answer 6 comprehension questions.',
          skills: ['reading'],
          context: PENELOPE_SHAKIRA,
          contextTitle: 'Fichas A y B: Penélope Cruz y Shakira',
          explanation: 'Notice how both use «estar casado/a con» (or «no está casada») for marital status and «tener» for children/siblings.',
          items: [
            mc('2-2-1', 'reading', 'penelope-shakira', 'What is Penélope Cruz’s nickname?', ['Pe', 'J.Lo', 'Shakira', 'Encarna'], 'Pe', '«Penélope Cruz Sánchez, conocida como Pe».'),
            mc('2-2-2', 'reading', 'penelope-shakira', 'What does Penélope Cruz’s mother, Encarna, do?', ['peluquera', 'comercial', 'bailarina', 'música'], 'peluquera', '«Su madre, Encarna, es peluquera.»'),
            mc('2-2-3', 'reading', 'penelope-shakira', 'Who is Penélope Cruz married to?', ['Javier Bardem', 'Woody Allen', 'Eduardo', 'Tonino'], 'Javier Bardem', '«Penélope está casada con el actor Javier Bardem.»'),
            mc('2-2-4', 'reading', 'penelope-shakira', 'Where was Shakira born?', ['Barranquilla, Colombia', 'Madrid, España', 'Rosario, Argentina', 'Medellín, Colombia'], 'Barranquilla, Colombia', '«nació el 2 de febrero de 1977 en Barranquilla, Colombia.»'),
            mc('2-2-5', 'reading', 'penelope-shakira', 'What does «Shakira» mean in Hindi?', ['Diosa de la luz', 'Mujer llena de gracia', 'Estrella de oro', 'Música libre'], 'Diosa de la luz', '«Diosa de la luz» in Hindi; «Mujer llena de gracia» in Arabic.'),
            mc('2-2-6', 'reading', 'penelope-shakira', 'Which Shakira song was the 2010 World Cup anthem?', ['Waka Waka', 'Magia', 'Loba', 'Pies descalzos'], 'Waka Waka', '«su canción Waka Waka es el himno del Mundial de Fútbol celebrado en Sudáfrica.»'),
          ],
        }),
        g({
          id: 'u5-s2-g1',
          titleEs: 'Pedir y dar información personal (estado civil y familia)',
          titleEn: 'Asking about marital status and family',
          explanation: [
            'Marital status ALWAYS uses ESTAR (never ser!): ¿Estás casado/a? — Sí, estoy casado con Marta. / No, estoy divorciada de Luis.',
            'Asking about children/siblings uses «tener» + masculine plural: ¿Tienes hijos? ¿Tienes hermanos? ¿Cuántos hijos tienes?',
            'If you have no siblings: «No, no tengo hermanos, soy hijo único / hija única.»',
          ],
          tips: ['Prepositions: casado/a CON (someone), divorciado/a DE (someone).'],
        }),
        ex({
          id: 'u5-s2-e2-2',
          number: '2.2 & 2.3',
          instructionEs: 'Escoged a un personaje famoso de origen hispano y escribid una ficha.',
          instructionEn: 'Write and present a bio card for a famous Hispanic person using estar + marital status and tener + family.',
          skills: ['writing', 'speaking'],
          explanation: 'Follow the structure of Fichas A and B.',
          modelAnswer: [
            { es: 'Está casada con Javier Bardem y tienen dos hijos.', en: 'She is married to Javier Bardem and they have two children.' },
            { es: 'No, no tengo hermanos, soy hija única.', en: 'No, I have no siblings, I am an only child.' },
          ],
          items: [
            tiles('2-22-1', 'grammar', 'estar-marital-status', 'Build: “She is married to Javier Bardem.”', 'Está casada con Javier Bardem.', 'Marital status uses estar + casada con.', { isTrap: true }),
            tiles('2-22-2', 'functional', 'family-info', 'Build: “No, I have no siblings, I am an only child (fem.).”', 'No tengo hermanos, soy hija única.', 'hija única = only daughter.'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 3. SOMOS COMO SOMOS                                                    */
    /* ===================================================================== */
    {
      id: 'u5-s3',
      number: '3',
      titleEs: 'Somos como somos',
      titleEn: 'We are who we are',
      pages: 'pp. 53–54',
      intro: 'Lionel Messi’s blog, polite softening (-ito / un poco), 7citas7 dating profiles, the description triad (ser, tener, llevar), and the 8 character antonym pairs.',
      blocks: [
        ex({
          id: 'u5-s3-e1',
          number: '1, 1.1 & 1.2 (Intercultura)',
          instructionEs: 'Lee la presentación de Leo Messi y clasifica las frases de aspecto físico y carácter.',
          instructionEn: 'Read Messi’s blog post and sort his traits into physical appearance vs. character.',
          skills: ['reading', 'vocab'],
          context: MESSI_BLOG,
          contextTitle: 'El blog de Lionel Messi',
          explanation: 'Notice how Messi softens two traits: «bajito» (diminutive of bajo) and «un poco tímido»!',
          answerKey: [
            'Aspecto físico: bajito, 1,69 m, moreno, delgado, los ojos negros, el pelo largo',
            'Carácter: diferente, muy creativo, simpático, agradable, un poco tímido',
          ],
          items: [
            mc('3-1-1', 'reading', 'messi-blog', 'Which list contains ONLY physical appearance traits from Messi’s blog?', ['bajito, moreno, delgado, ojos negros, pelo largo', 'creativo, simpático, agradable, tímido', 'delgado, creativo, simpático', 'bajito, agradable, tímido'], 'bajito, moreno, delgado, ojos negros, pelo largo', 'Those are all physical features.'),
            mc('3-1-2', 'reading', 'messi-blog', 'How does Messi soften the potentially negative trait «tímido»?', ['un poco tímido', 'muy tímido', 'nada tímido', 'timidísimo'], 'un poco tímido', 'Using «un poco» softens negative adjectives.'),
          ],
        }),
        g({
          id: 'u5-s3-g1',
          titleEs: 'Fíjate: atenuar el discurso',
          titleEn: 'Softening negative descriptions politely',
          explanation: [
            'To avoid sounding blunt when describing someone, Spanish uses diminutives (-ito/a), «un poco», or BOTH:',
            'Es gordo → Es gordito. / Es un poco gordo. / Es un poco gordito.',
          ],
        }),
        ex({
          id: 'u5-s3-e1-3',
          number: '1.3',
          instructionEs: 'Completa los perfiles de www.7citas7.com con las palabras del recuadro (largo, claros, castaño, moreno, bajita, bigote, pelirrojo, barba, gafas, delgada).',
          instructionEn: 'Fill in all 10 blanks across the 4 dating profiles (Antonia, Jorge, Marta, Marc).',
          skills: ['vocab', 'writing'],
          explanation: 'Match gender and meaning: Antonia (fem.) → delgada; Jorge (masc.) → moreno, bigote, barba; Marta (fem.) → bajita; Marc (masc.) → pelirrojo.',
          answerKey: [
            'Antonia: [1] delgada, [2] claros, [3] largo',
            'Jorge: [4] moreno, [5] bigote, [6] barba',
            'Marta: [7] bajita, [8] castaño, [9] gafas',
            'Marc: [10] pelirrojo',
          ],
          items: [
            fill('3-13-1', 'vocab', 'physical-description', 'Antonia [1]: «soy alta y _____»', 'delgada', 'Feminine singular: delgada.'),
            fill('3-13-2', 'vocab', 'physical-description', 'Antonia [2]: «tengo los ojos _____» (light)', 'claros', 'ojos claros = light eyes.'),
            fill('3-13-3', 'vocab', 'physical-description', 'Antonia [3]: «tengo el pelo _____ y rizado» (long)', 'largo', 'pelo largo = long hair.'),
            fill('3-13-4', 'vocab', 'physical-description', 'Jorge [4]: «Soy _____» (dark-haired)', 'moreno', 'Masculine singular: moreno.'),
            fill('3-13-5', 'vocab', 'physical-description', 'Jorge [5]: «llevo _____ y barba» (mustache)', 'bigote', 'llevo bigote y barba.', { acceptedAnswers: ['barba'] }),
            fill('3-13-6', 'vocab', 'physical-description', 'Jorge [6]: «llevo bigote y _____» (beard)', 'barba', 'llevo bigote y barba.', { acceptedAnswers: ['bigote'] }),
            fill('3-13-7', 'vocab', 'physical-description', 'Marta [7]: «soy un poco _____» (short, fem.)', 'bajita', 'Softened feminine diminutive: bajita.'),
            fill('3-13-8', 'vocab', 'physical-description', 'Marta [8]: «Tengo el pelo _____» (brown)', 'castaño', 'pelo castaño = brown hair.', { acceptedAnswers: ['castano'] }),
            fill('3-13-9', 'vocab', 'physical-description', 'Marta [9]: «Siempre llevo _____ de colores» (glasses)', 'gafas', 'llevar gafas = to wear glasses.'),
            fill('3-13-10', 'vocab', 'physical-description', 'Marc [10]: «Soy _____ y llevo el pelo muy corto» (red-haired)', 'pelirrojo', 'pelirrojo = red-haired.'),
          ],
        }),
        g({
          id: 'u5-s3-g2',
          titleEs: 'Describir el aspecto físico (ser, tener, llevar)',
          titleEn: 'The description triad: ser vs. tener vs. llevar',
          explanation: [
            '• SER + adjective: height, build, skin/hair label (Es bajito, es moreno, es delgado).',
            '• TENER / LLEVAR + noun + adjective: eyes and hair (Tiene los ojos negros, lleva el pelo muy corto). NEVER *tener + adjective!',
            '• LLEVAR: changeable features, glasses, beard/mustache, clothing (Llevo el pelo rubio, llevo bigote y barba, llevo gafas).',
          ],
          table: {
            headers: ['Pronoun', 'llevar (present tense)'],
            rows: [
              ['yo', 'llevo'],
              ['tú', 'llevas'],
              ['él / ella / usted', 'lleva'],
              ['nosotros / nosotras', 'llevamos'],
              ['vosotros / vosotras', 'lleváis'],
              ['ellos / ellas / ustedes', 'llevan'],
            ],
          },
        }),
        ex({
          id: 'u5-s3-e1-4',
          number: '1.4',
          instructionEs: 'Completad la información del cuadro «Describir el aspecto físico».',
          instructionEn: 'Fill the 3 blanks in the description box and conjugate «llevar».',
          skills: ['grammar'],
          explanation: 'ser + adjetivo · tener/llevar + nombre + adjetivo · llevar for accessories and changeable traits.',
          answerKey: ['[1] adjetivo', '[2] Tener / Llevar', '[3] llevar'],
          items: [
            fill('3-14-1', 'grammar', 'description-triad', '[1] Ser + _____ (Es bajito, es moreno).', 'adjetivo', 'ser + adjective.'),
            fill('3-14-2', 'grammar', 'description-triad', '[2] _____ / llevar + nombre + adjetivo (Tiene los ojos negros).', 'Tener', 'tener / llevar + noun + adjective.', { acceptedAnswers: ['tener'] }),
            fill('3-14-3', 'grammar', 'description-triad', '[3] Con el verbo _____ indicamos características que cambian o accesorios.', 'llevar', 'llevar gafas, barba, bigote, pelo largo.'),
            conj('3-14-4', 'verb-llevar', 'llevar', 'to wear / carry', { yo: 'llevo', tu: 'llevas', el: 'lleva', nosotros: 'llevamos', vosotros: 'lleváis', ellos: 'llevan' }, 'Regular -ar verb: llevo, llevas, lleva, llevamos, lleváis, llevan.'),
          ],
        }),
        ex({
          id: 'u5-s3-e1-5',
          number: '1.5',
          instructionEs: 'Clasificad la primera palabra de cada pareja según sea positiva o negativa.',
          instructionEn: 'Learn all 8 character antonym pairs and classify the FIRST word in each pair as Positive or Negative.',
          skills: ['vocab'],
          explanation: 'Grammar box «Describir el carácter»: use SER + adjective (and «un poco» to soften negatives: «María es buena persona pero un poco tacaña»).',
          answerKey: [
            '1 simpático/a (+) · 2 tranquilo/a (+) · 3 abierto/a (+) · 4 torpe (−)',
            '5 aburrido/a (−) · 6 sincero/a (+) · 7 vago/a (−) · 8 tacaño/a (−)',
          ],
          items: [
            mc('3-15-1', 'vocab', 'character-antonyms', '1. simpático/a (≠ antipático/a):', [POS, NEG], POS, 'simpático = friendly/nice (positive).'),
            mc('3-15-2', 'vocab', 'character-antonyms', '2. tranquilo/a (≠ nervioso/a):', [POS, NEG], POS, 'tranquilo = calm (positive).'),
            mc('3-15-3', 'vocab', 'character-antonyms', '3. abierto/a (≠ cerrado/a):', [POS, NEG], POS, 'abierto = open/outgoing (positive).'),
            mc('3-15-4', 'vocab', 'character-antonyms', '4. torpe (≠ inteligente):', [POS, NEG], NEG, 'torpe = clumsy/slow (negative).'),
            mc('3-15-5', 'vocab', 'character-antonyms', '5. aburrido/a (≠ interesante):', [POS, NEG], NEG, 'aburrido = boring (negative).'),
            mc('3-15-6', 'vocab', 'character-antonyms', '6. sincero/a (≠ mentiroso/a):', [POS, NEG], POS, 'sincero = honest (positive).'),
            mc('3-15-7', 'vocab', 'character-antonyms', '7. vago/a (≠ trabajador/ora):', [POS, NEG], NEG, 'vago = lazy (negative).'),
            mc('3-15-8', 'vocab', 'character-antonyms', '8. tacaño/a (≠ generoso/a):', [POS, NEG], NEG, 'tacaño = stingy (negative).'),
          ],
        }),
        ex({
          id: 'u5-s3-e2-3',
          number: '2, 2.1 & 3',
          instructionEs: 'Escribe el perfil de un compañero sin decir su nombre. / ¿A qué famosos se parecen tus compañeros?',
          instructionEn: 'Practice writing and speaking profiles combining physical appearance and character.',
          skills: ['writing', 'speaking'],
          explanation: 'Remember feminine agreement with «trabajadora» and invariability with «inteligente, interesante, torpe».',
          modelAnswer: [
            { es: 'Es alto y delgado, tiene el pelo castaño y lleva gafas. Es muy inteligente y un poco tímido.', en: 'He is tall and slim, has brown hair, and wears glasses. He is very smart and a bit shy.' },
          ],
          items: [
            mc('3-2-1', 'grammar', 'character-agreement', 'Choose the correct feminine sentence:', ['Mi hermana es trabajadora e inteligente.', 'Mi hermana es trabajador e inteligenta.', 'Mi hermana es trabajadora y inteligenta.', 'Mi hermana tiene trabajadora.'], 'Mi hermana es trabajadora e inteligente.', '-or adds -a (trabajadora); -e is invariable (inteligente).', { isTrap: true }),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 4. ¡MUÉSTRAME TU ARMARIO Y TE DIRÉ QUIÉN ERES!                         */
    /* ===================================================================== */
    {
      id: 'u5-s4',
      number: '4',
      titleEs: '¡Muéstrame tu armario y te diré quién eres!',
      titleEn: 'Show me your wardrobe and I’ll tell you who you are!',
      pages: 'pp. 55–56',
      intro: 'Capsule wardrobe items from El blog de la moda, casual clothing, Latin American clothing variants, describing clothes with llevar, and giving opinions.',
      blocks: [
        ex({
          id: 'u5-s4-e1',
          number: '1',
          instructionEs: 'Este es el decálogo de ropa para una mujer empresaria, según El blog de la moda. Relaciona las imágenes (A–J) con su frase (1–10).',
          instructionEn: 'Match all 10 wardrobe items in the fashion blog to pictures A–J.',
          skills: ['vocab', 'reading'],
          explanation: 'Use color and clothing clues: marrón (brown), azul oscuro (dark blue), negro (black), gris (gray), blanco (white).',
          answerKey: [
            'A 3 · B 4 · C 9 · D 6 · E 5 · F 7 · G 10 · H 8 · I 1 · J 2',
          ],
          items: [
            mc('4-1-a', 'vocab', 'clothing-blog', 'A (model wearing a gray jacket & trousers suit):', ['3. Un traje de chaqueta pantalón en gris.', '1. Una camisa blanca.', '2. Un pantalón negro.', '9. Un vestido azul oscuro.'], '3. Un traje de chaqueta pantalón en gris.', 'A = gray pantsuit.'),
            mc('4-1-b', 'vocab', 'clothing-blog', 'B (dark straight skirt):', ['4. Una falda recta oscura.', '9. Un vestido azul oscuro.', '2. Un pantalón negro.', '5. Una gabardina marrón.'], '4. Una falda recta oscura.', 'B = dark straight skirt (Argentina: pollera).'),
            mc('4-1-c', 'vocab', 'clothing-blog', 'C (dark blue belted dress):', ['9. Un vestido azul oscuro.', '4. Una falda recta oscura.', '1. Una camisa blanca.', '6. Un jersey de tonos claros.'], '9. Un vestido azul oscuro.', 'C = dark blue dress.'),
            mc('4-1-d', 'vocab', 'clothing-blog', 'D (light turquoise sweater):', ['6. Un jersey de tonos claros.', '1. Una camisa blanca.', '5. Una gabardina marrón.', '9. Un vestido azul oscuro.'], '6. Un jersey de tonos claros.', 'D = light sweater (Argentina: pulóver).'),
            mc('4-1-e', 'vocab', 'clothing-blog', 'E (brown belted trench coat):', ['5. Una gabardina marrón.', '3. Un traje de chaqueta pantalón en gris.', '6. Un jersey de tonos claros.', '2. Un pantalón negro.'], '5. Una gabardina marrón.', 'E = brown trench coat.'),
            mc('4-1-f', 'vocab', 'clothing-blog', 'F (pair of black high-heeled shoes):', ['7. Un par de zapatos negros de tacón.', '8. Unas zapatillas claras, planas y clásicas.', '10. Un collar de perlas.', '2. Un pantalón negro.'], '7. Un par de zapatos negros de tacón.', 'F = black high heels.'),
            mc('4-1-g', 'vocab', 'clothing-blog', 'G (pearl necklace):', ['10. Un collar de perlas, o un broche bonito.', '8. Unas zapatillas claras.', '7. Un par de zapatos negros de tacón.', '1. Una camisa blanca.'], '10. Un collar de perlas, o un broche bonito.', 'G = pearl necklace.'),
            mc('4-1-h', 'vocab', 'clothing-blog', 'H (light flat classic shoes):', ['8. Unas zapatillas claras, planas y clásicas.', '7. Un par de zapatos negros de tacón.', '10. Un collar de perlas.', '4. Una falda recta oscura.'], '8. Unas zapatillas claras, planas y clásicas.', 'H = flat classic shoes.'),
            mc('4-1-i', 'vocab', 'clothing-blog', 'I (white button-up shirt):', ['1. Una camisa blanca.', '6. Un jersey de tonos claros.', '5. Una gabardina marrón.', '9. Un vestido azul oscuro.'], '1. Una camisa blanca.', 'I = white shirt.'),
            mc('4-1-j', 'vocab', 'clothing-blog', 'J (black trousers):', ['2. Un pantalón negro.', '4. Una falda recta oscura.', '3. Un traje de chaqueta pantalón en gris.', '5. Una gabardina marrón.'], '2. Un pantalón negro.', 'J = black trousers.'),
          ],
        }),
        ex({
          id: 'u5-s4-e1-1',
          number: '1.1',
          instructionEs: 'Escribid las palabras del recuadro (chándal, camiseta, zapatillas, delantal, botas, vaqueros/tejanos, cinturón) en el lugar correspondiente [1]–[7].',
          instructionEn: 'Label all 7 clothing items on photos A–D.',
          skills: ['vocab', 'writing'],
          explanation: 'Photos: A (sporty woman), B (man in office shirt), C (woman in jeans & striped tee), D (gardener in apron & boots).',
          answerKey: ['[1] camiseta · [2] chándal · [3] zapatillas · [4] cinturón · [5] vaqueros / tejanos · [6] delantal · [7] botas'],
          items: [
            fill('4-11-1', 'vocab', 'clothing-extra', '[1] Woman A’s yellow top (T-shirt): _____', 'camiseta', 'camiseta = T-shirt (remera/playera/franela/polera in LatAm).'),
            fill('4-11-2', 'vocab', 'clothing-extra', '[2] Woman A’s gray sporty pants (tracksuit): _____', 'chándal', 'chándal = tracksuit.', { acceptedAnswers: ['chandal'] }),
            fill('4-11-3', 'vocab', 'clothing-extra', '[3] Woman A’s sports shoes (sneakers): _____', 'zapatillas', 'zapatillas = sneakers / trainers.'),
            fill('4-11-4', 'vocab', 'clothing-extra', '[4] Man B’s waist accessory (belt): _____', 'cinturón', 'cinturón = belt.', { acceptedAnswers: ['cinturon'] }),
            fill('4-11-5', 'vocab', 'clothing-extra', '[5] Woman C’s blue denim pants (jeans): _____', 'vaqueros', 'vaqueros or tejanos = jeans (Spain).', { acceptedAnswers: ['tejanos', 'pantalones vaqueros', 'vaqueros/tejanos'] }),
            fill('4-11-6', 'vocab', 'clothing-extra', '[6] Gardener D’s protective cloth (apron): _____', 'delantal', 'delantal = apron.'),
            fill('4-11-7', 'vocab', 'clothing-extra', '[7] Gardener D’s green rubber footwear (boots): _____', 'botas', 'botas = boots.'),
          ],
        }),
        g({
          id: 'u5-s4-g1',
          titleEs: 'Fíjate: ropa en España vs. Hispanoamérica',
          titleEn: 'Clothing variants across Spanish-speaking countries',
          explanation: ['Keep these high-frequency regional pairs in mind:'],
          table: {
            headers: ['Spain', 'Latin America'],
            rows: [
              ['falda', 'pollera (Argentina)'],
              ['jersey', 'pulóver (Argentina)'],
              ['camiseta', 'remera (Arg./Uru.) · playera (México) · franela (Venezuela) · polera (Chile/Bolivia)'],
            ],
          },
        }),
        g({
          id: 'u5-s4-g2',
          titleEs: 'Describir la ropa y expresar la opinión',
          titleEn: 'Describing clothes (llevar) & giving opinions',
          explanation: [
            'To describe what someone is wearing, use LLEVAR: «Juan lleva unos pantalones vaqueros y una camiseta blanca.»',
            'To give your opinion about someone’s character, use «creo que» or «me parece que»: «Creo que es una persona amable y tímida porque lleva ropa discreta y sonríe.»',
          ],
        }),
        ex({
          id: 'u5-s4-e1-2-5',
          number: '1.2, 1.3, 2, 3, 4 & 5',
          instructionEs: 'Describid la ropa de las fotografías y su profesión. / Expresad vuestra opinión con creo que / me parece que. / Describe a tu español como una persona (Sensaciones).',
          instructionEn: 'Practice combining clothes (llevar), opinions (creo que), and regional variants.',
          skills: ['listening', 'speaking', 'writing'],
          explanation: 'Remember: «Mi español es un poco delgado, no tengo mucho vocabulario.» / «Es muy joven y divertido, estudio hace un mes.»',
          audioReconstructed: true,
          modelAnswer: [
            { es: 'Creo que es una persona amable y tímida porque lleva ropa discreta y sonríe.', en: 'I think he/she is a kind, shy person because they wear understated clothes and smile.' },
            { es: 'Mi español es un poco delgado, no tengo mucho vocabulario.', en: 'My Spanish is a bit thin — I don’t have much vocabulary yet.' },
          ],
          items: [
            listen('4-13-1', 'clothing-description', 'Listen. What is Juan wearing?', 'Juan lleva unos pantalones vaqueros y una camiseta blanca.', ['vaqueros y camiseta blanca', 'traje gris y corbata', 'chándal y botas', 'falda y jersey'], 'vaqueros y camiseta blanca', 'Exact model sentence from p. 56!'),
            mc('4-13-2', 'vocab', 'latam-clothing', 'How do people say «camiseta» (T-shirt) in Mexico?', ['playera', 'remera', 'franela', 'polera'], 'playera', 'Mexico = playera; Arg./Uru. = remera; Ven. = franela; Chile/Bol. = polera.'),
            mc('4-13-3', 'vocab', 'latam-clothing', 'How do people say «falda» (skirt) in Argentina?', ['pollera', 'pulóver', 'remera', 'playera'], 'pollera', 'Argentina: falda → pollera; jersey → pulóver.'),
          ],
        }),
      ],
    },

    /* ===================================================================== */
    /* 5. LOS SONIDOS /g/, /x/, /k/ Y LAS LETRAS g/j                          */
    /* ===================================================================== */
    {
      id: 'u5-s5',
      number: '5',
      titleEs: 'Los sonidos /g/, /x/, /k/ y las letras g/j',
      titleEn: 'Sounds /g/, /x/, /k/ and letters g / j',
      pages: 'pp. 56–57',
      intro: 'All 9 minimal pairs distinguishing /g/, /x/, /k/, the complete g/gu/j spelling rule, and all 21 spelling words from p. 57.',
      blocks: [
        ex({
          id: 'u5-s5-e1-2',
          number: '1 & 2',
          instructionEs: 'Escucha estos pares mínimos y marca cuál de las dos palabras escuchas primero.',
          instructionEn: 'Listen to all 9 minimal pairs from p. 56 and pick the word you hear.',
          skills: ['listening'],
          explanation: 'Contrast hard /g/ (g+a/o/u), throaty /x/ (j or g+e/i), and /k/ (c+a/o/u or qu+e/i).',
          audioReconstructed: true,
          items: [
            listen('5-2-1', 'gxk-pairs', 'Pair 1: Listen and pick the word:', 'gasa', ['casa', 'gasa'], 'gasa', '/g/ vs. /k/.'),
            listen('5-2-2', 'gxk-pairs', 'Pair 2: Listen and pick the word:', 'majo', ['mago', 'majo'], 'majo', '/x/ (j) vs. /g/ (g).'),
            listen('5-2-3', 'gxk-pairs', 'Pair 3: Listen and pick the word:', 'cojo', ['coco', 'cojo'], 'cojo', '/x/ (j) vs. /k/ (c).'),
            listen('5-2-4', 'gxk-pairs', 'Pair 4: Listen and pick the word:', 'goma', ['goma', 'coma'], 'goma', '/g/ vs. /k/.'),
            listen('5-2-5', 'gxk-pairs', 'Pair 5: Listen and pick the word:', 'ligar', ['lijar', 'ligar'], 'ligar', '/g/ vs. /x/.'),
            listen('5-2-6', 'gxk-pairs', 'Pair 6: Listen and pick the word:', 'rasgar', ['rasgar', 'rascar'], 'rasgar', '/g/ vs. /k/.'),
            listen('5-2-7', 'gxk-pairs', 'Pair 7: Listen and pick the word:', 'gato', ['gato', 'cato'], 'gato', '/g/ vs. /k/.'),
            listen('5-2-8', 'gxk-pairs', 'Pair 8: Listen and pick the word:', 'jota', ['cota', 'jota'], 'jota', '/x/ vs. /k/.'),
            listen('5-2-9', 'gxk-pairs', 'Pair 9: Listen and pick the word:', 'miga', ['miga', 'mica'], 'miga', '/g/ vs. /k/.'),
          ],
        }),
        g({
          id: 'u5-s5-g1',
          titleEs: 'Las letras G / J',
          titleEn: 'Spelling rules for G, GU, and J',
          explanation: [
            'SOUND /x/ (strong throat h): g + e, i (gente, girasol) · j + a, e, i, o, u (jamón, jefe, jirafa, joven, jueves).',
            'SOUND /g/ (hard "go"): g + a, o, u (galleta, gordo, guapo) · gu + e, i with SILENT u (Miguel, guitarra).',
          ],
        }),
        ex({
          id: 'u5-s5-e3',
          number: '3 & 3.1',
          instructionEs: 'Completa las siguientes palabras con g, gu o j (1–21).',
          instructionEn: 'Fill in g, gu, or j for all 21 words on p. 57! (You can type either the missing letters OR the whole word.)',
          skills: ['writing', 'listening'],
          explanation: 'Remember: before e/i, use «gu» for hard /g/ (guerrero, águila, guía) and «g» or «j» for /x/ (gema, girasol, jersey)!',
          answerKey: [
            '1 cajón (j) · 2 ojo (j) · 3 mágico (g) · 4 gema (g) · 5 girasol (g) · 6 coge (g) · 7 juntos (j)',
            '8 monja (j) · 9 imagen (g) · 10 trabajo (j) · 11 gato (g) · 12 gorro (g) · 13 guerrero (gu) · 14 águila (gu)',
            '15 gusano (g) · 16 gafas (g) · 17 guía (gu) · 18 gazpacho (g) · 19 jersey (j) · 20 abrigo (g) · 21 agua (g)',
          ],
          items: [
            ['1. ca_ón', 'j', ['cajón', 'cajon'], 'Before o, /x/ is spelled j: cajón.'],
            ['2. o_o', 'j', ['ojo'], 'Before o, /x/ is spelled j: ojo.'],
            ['3. má_ico', 'g', ['mágico', 'magico'], 'mágico (g + i = /x/).'],
            ['4. _ema', 'g', ['gema'], 'gema (g + e = /x/).'],
            ['5. _irasol', 'g', ['girasol'], 'girasol (g + i = /x/).'],
            ['6. co_e', 'g', ['coge'], 'coge (from coger; g + e = /x/).'],
            ['7. _untos', 'j', ['juntos'], 'Before u, /x/ is spelled j: juntos.'],
            ['8. mon_a', 'j', ['monja'], 'Before a, /x/ is spelled j: monja.'],
            ['9. ima_en', 'g', ['imagen'], 'imagen (g + e = /x/).'],
            ['10. traba_o', 'j', ['trabajo'], 'Before o, /x/ is spelled j: trabajo.'],
            ['11. _ato', 'g', ['gato'], 'g + a = hard /g/: gato.'],
            ['12. _orro', 'g', ['gorro'], 'g + o = hard /g/: gorro.'],
            ['13. _errero', 'gu', ['guerrero'], 'Hard /g/ before e needs silent u: guerrero!'],
            ['14. á_ila', 'gu', ['águila', 'aguila'], 'Hard /g/ before i needs silent u: águila!'],
            ['15. _usano', 'g', ['gusano'], 'g + u = hard /g/: gusano.'],
            ['16. _afas', 'g', ['gafas'], 'g + a = hard /g/: gafas.'],
            ['17. _ía', 'gu', ['guía', 'guia'], 'Hard /g/ before i needs silent u: guía!'],
            ['18. _azpacho', 'g', ['gazpacho'], 'g + a = hard /g/: gazpacho.'],
            ['19. _ersey', 'j', ['jersey'], 'jersey is spelled with j (/x/)!'],
            ['20. abri_o', 'g', ['abrigo'], 'g + o = hard /g/: abrigo.'],
            ['21. a_ua', 'g', ['agua'], 'g + u = hard /g/: agua.'],
          ].map(([prompt, letter, full, why], i) =>
            fill(
              `5-31-${i + 1}`,
              'orthography',
              'g-gu-j-spelling',
              `${prompt} (type g, gu, or j)`,
              letter as string,
              why as string,
              { acceptedAnswers: full as string[], isTrap: letter === 'gu' || i === 18 }
            )
          ),
        }),
      ],
    },

    /* ===================================================================== */
    /* ✓. ¿QUÉ HE APRENDIDO?                                                  */
    /* ===================================================================== */
    {
      id: 'u5-s6',
      number: '✓',
      titleEs: '¿Qué he aprendido?',
      titleEn: 'What have I learned? (self-assessment)',
      pages: 'p. 57',
      intro: 'Unit 5 review: family riddles, the description triad trap, classifying vocabulary, and listening/self-reflection checklists.',
      blocks: [
        ex({
          id: 'u5-s6-e1',
          number: '1',
          instructionEs: '¿Cómo se dice…?',
          instructionEn: 'Answer all 6 family-relationship riddles.',
          skills: ['review', 'vocab'],
          explanation: 'Check gender (el/la) and accents (tía).',
          answerKey: ['1 abuelo · 2 abuela · 3 tía · 4 primo · 5 nieto · 6 hermano'],
          items: [
            fill('6-1-1', 'vocab', 'family-kinship', '1. El padre de mi padre: mi _____.', 'abuelo', 'Father’s father = abuelo.'),
            fill('6-1-2', 'vocab', 'family-kinship', '2. La madre de mi padre: mi _____.', 'abuela', 'Father’s mother = abuela.'),
            fill('6-1-3', 'vocab', 'family-kinship', '3. La hermana de mi madre: mi _____.', 'tía', 'Mother’s sister = tía (accent on í!).', { acceptedAnswers: ['tia'] }),
            fill('6-1-4', 'vocab', 'family-kinship', '4. El hijo de mi tío: mi _____.', 'primo', 'Uncle’s son = primo.'),
            fill('6-1-5', 'vocab', 'family-kinship', '5. El hijo de mi hija: mi _____.', 'nieto', 'Daughter’s son = nieto.'),
            fill('6-1-6', 'vocab', 'family-kinship', '6. El hijo de mi madre: mi _____.', 'hermano', 'Mother’s son = hermano.'),
          ],
        }),
        ex({
          id: 'u5-s6-e2',
          number: '2',
          instructionEs: 'Tacha lo que no corresponda. Para describir a una persona usamos…',
          instructionEn: 'Spot the ONE structure that is NOT valid for describing a person.',
          skills: ['review', 'grammar'],
          explanation: 'NEVER say *tener + adjective (e.g., *tiene rubio)! Use ser + adj., tener/llevar + noun + adj., or llevar + garment.',
          answerKey: ['WRONG: tener + adjetivo'],
          items: [
            mc('6-2-1', 'grammar', 'description-triad', 'Which structure is INCORRECT when describing a person?', ['tener + adjetivo', 'ser + adjetivo', 'tener + nombre + adjetivo', 'llevar + prenda de vestir'], 'tener + adjetivo', 'NEVER use tener + adjective! Say «es rubio» or «tiene el pelo rubio».', { isTrap: true }),
          ],
        }),
        ex({
          id: 'u5-s6-e3',
          number: '3',
          instructionEs: 'Escucha las siguientes palabras y clasifícalas (Descripción física / Descripción de carácter / Ropa).',
          instructionEn: 'Listen and sort each word into physical appearance, character, or clothing.',
          skills: ['listening', 'vocab'],
          explanation: 'Listen to each word and sort it into physical description, character, or clothing.',
          audioReconstructed: true,
          items: [
            listen('6-3-1', 'unit5-review', 'Classify «delgado»:', 'delgado', ['Descripción física', 'Descripción de carácter', 'Ropa'], 'Descripción física', 'delgado = slim (physical).'),
            listen('6-3-2', 'unit5-review', 'Classify «tacaño»:', 'tacaño', ['Descripción de carácter', 'Descripción física', 'Ropa'], 'Descripción de carácter', 'tacaño = stingy (character).'),
            listen('6-3-3', 'unit5-review', 'Classify «gabardina»:', 'gabardina', ['Ropa', 'Descripción física', 'Descripción de carácter'], 'Ropa', 'gabardina = trench coat (clothing).'),
            listen('6-3-4', 'unit5-review', 'Classify «pelirrojo»:', 'pelirrojo', ['Descripción física', 'Descripción de carácter', 'Ropa'], 'Descripción física', 'pelirrojo = red-haired (physical).'),
            listen('6-3-5', 'unit5-review', 'Classify «sincero»:', 'sincero', ['Descripción de carácter', 'Descripción física', 'Ropa'], 'Descripción de carácter', 'sincero = honest (character).'),
            listen('6-3-6', 'unit5-review', 'Classify «vaqueros»:', 'vaqueros', ['Ropa', 'Descripción física', 'Descripción de carácter'], 'Ropa', 'vaqueros = jeans (clothing).'),
          ],
        }),
        ex({
          id: 'u5-s6-e4-5',
          number: '4 & 5',
          instructionEs: 'En las audiciones… / En esta unidad ya puedo…',
          instructionEn: 'Self-assessment checklist for listening strategies and Unit 5 can-do goals.',
          skills: ['review'],
          explanation: 'Reflect on how you approach Spanish audio (read instructions first, listen twice: gist then details).',
          items: [],
        }),
      ],
    },
  ],
};

/** All auto-graded items from the Unit 5 textbook walkthrough, flattened. */
export const unit5BookDrills: DrillItem[] = unit5Book.sections.flatMap((s) =>
  s.blocks.flatMap((b) => (b.kind === 'exercise' ? b.items : []))
);
