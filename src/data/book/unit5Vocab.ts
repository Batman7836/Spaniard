import type { FlashcardItem } from '../../types/curriculum';

/**
 * Unit 5 (¡Qué guapo!) — complete word list from textbook pages 48–57,
 * grouped by topic. Every entry has an English definition and an example.
 */

type Cat = FlashcardItem['category'];

let counter = 0;
function w(
  topic: string,
  es: string,
  en: string,
  exampleEs: string,
  exampleEn: string,
  note?: string,
  category: Cat = 'vocab',
  audioText?: string
): FlashcardItem {
  counter += 1;
  return {
    id: `u5-v-${String(counter).padStart(3, '0')}`,
    unit: 5,
    es,
    en,
    category,
    exampleEs,
    exampleEn,
    genderOrNote: note,
    audioText,
    topic,
  };
}

const T_FAM = 'Family & relationships';
const T_POSS = 'Possessive adjectives';
const T_PHYS = 'Physical appearance';
const T_CHAR = 'Character & personality';
const T_CLOTHES = 'Clothing & LatAm variants';
const T_CELEB = 'Celebrities, arts & biographies';
const T_PHON = 'Phonetics & g/gu/j spelling';
const T_VERBS = 'Unit 5 verbs';
const T_INSTR = 'Opinion, social media & instructions';

export const unit5Vocab: FlashcardItem[] = [
  /* ---------------- Family & relationships ---------------- */
  w(T_FAM, 'la familia', 'family', 'Daniela presenta a su familia en Facebook.', 'Daniela introduces her family on Facebook.'),
  w(T_FAM, 'el árbol genealógico', 'family tree', 'Completa el árbol genealógico de Daniela.', 'Complete Daniela’s family tree.'),
  w(T_FAM, 'el parentesco', 'kinship / family relationship', 'Establece la relación de parentesco.', 'Establish the family relationship.'),
  w(T_FAM, 'el padre / la madre', 'father / mother', 'Mis padres son María Eugenia y Manuel.', 'My parents are María Eugenia and Manuel.', 'los padres = parents (both mother & father).'),
  w(T_FAM, 'el hermano / la hermana', 'brother / sister', 'Mi hermano Juan Carlos vive en Medellín.', 'My brother Juan Carlos lives in Medellín.'),
  w(T_FAM, 'el hermano mayor', 'older brother', 'Mi hermano mayor se llama Jairo.', 'My older brother’s name is Jairo.'),
  w(T_FAM, 'el abuelo / la abuela', 'grandfather / grandmother', 'Mis abuelos María y Ricardo viven en Bogotá.', 'My grandparents María and Ricardo live in Bogotá.'),
  w(T_FAM, 'el nieto / la nieta', 'grandson / granddaughter', 'Vuestra nieta tiene diez años.', 'Your granddaughter is ten years old.'),
  w(T_FAM, 'el hijo / la hija', 'son / daughter', 'Su hija Claudia es pequeña.', 'Her daughter Claudia is little.', 'los hijos = children (sons & daughters).'),
  w(T_FAM, 'hijo único / hija única', 'only child (son / daughter)', 'No tengo hermanos, soy hija única.', 'I have no siblings, I’m an only child.', 'Note accent on único/única.', 'phrase'),
  w(T_FAM, 'el tío / la tía', 'uncle / aunt', 'Mi tía es la hermana de mi madre.', 'My aunt is my mother’s sister.', 'Mandatory accent on í.'),
  w(T_FAM, 'el sobrino / la sobrina', 'nephew / niece', 'Mi sobrino es el hijo de mi hermano.', 'My nephew is my brother’s son.'),
  w(T_FAM, 'el primo / la prima', 'cousin (male / female)', 'Mi prima Carolina tiene novio.', 'My cousin Carolina has a boyfriend.'),
  w(T_FAM, 'el marido / el exmarido', 'husband / ex-husband', 'Yesenia y su marido Luis Fernando.', 'Yesenia and her husband Luis Fernando.'),
  w(T_FAM, 'la mujer', 'wife / woman', 'Su mujer es arquitecta.', 'His wife is an architect.'),
  w(T_FAM, 'la pareja', 'partner (romantic)', 'Mi hermano mayor Jairo y su pareja Liliana.', 'My older brother Jairo and his partner Liliana.', 'Always feminine grammatically (even for a man).'),
  w(T_FAM, 'el novio / la novia', 'boyfriend / girlfriend', 'No estoy casado, pero tengo novia.', 'I’m not married, but I have a girlfriend.'),
  w(T_FAM, 'el mejor amigo / la mejor amiga', 'best friend', 'Ella es mi mejor amiga, Andrea.', 'She is my best friend, Andrea.'),
  w(T_FAM, 'el compañero de trabajo', 'coworker / colleague', 'Ellos son mis compañeros de trabajo.', 'They are my coworkers.'),
  w(T_FAM, 'el familiar', 'relative / family member', 'Una foto con un familiar o un amigo.', 'A photo with a relative or a friend.'),
  w(T_FAM, 'el estado civil', 'marital status', '¿Cuál es tu estado civil?', 'What is your marital status?', 'Always takes ESTAR, never ser!', 'trap'),
  w(T_FAM, 'casado / casada', 'married', 'Penélope Cruz está casada con Javier Bardem.', 'Penélope Cruz is married to Javier Bardem.', 'estar casado/a CON.'),
  w(T_FAM, 'soltero / soltera', 'single (unmarried)', 'No, no estoy soltera.', 'No, I am not single.', 'estar soltero/a.'),
  w(T_FAM, 'divorciado / divorciada', 'divorced', 'Estoy divorciada de Luis.', 'I am divorced from Luis.', 'estar divorciado/a DE.'),
  w(T_FAM, 'viudo / viuda', 'widowed', 'Mi vecino está viudo.', 'My neighbor is widowed.'),
  w(T_FAM, 'las relaciones sociales', 'social relationships', 'Preguntar por las relaciones sociales.', 'Ask about social relationships.'),
  w(T_FAM, 'el pueblo', 'village / small town', 'De un pueblo de Orense.', 'From a village in Orense.'),

  /* ---------------- Possessive adjectives ---------------- */
  w(T_POSS, 'mi / mis', 'my (sing. / pl.)', 'Mi hermana Ana. Mis hermanos.', 'My sister Ana. My siblings.', 'Never add el/la before possessives!', 'trap'),
  w(T_POSS, 'tu / tus', 'your (informal, sing. / pl.)', 'Tu padre es español. Tus primos.', 'Your father is Spanish. Your cousins.', 'No accent (tú = you has an accent).', 'trap'),
  w(T_POSS, 'su / sus', 'his, her, their, your (formal)', 'Sus hermanos viven en Costa Rica.', 'His/her/their siblings live in Costa Rica.', 'Agrees with possessed noun, NOT owner!'),
  w(T_POSS, 'nuestro / nuestra / nuestros / nuestras', 'our', 'Nuestro abuelo y nuestra abuela.', 'Our grandfather and our grandmother.', 'Changes for BOTH gender and number!', 'trap'),
  w(T_POSS, 'vuestro / vuestra / vuestros / vuestras', 'your (plural informal, Spain)', 'Vuestra nieta tiene diez años.', 'Your granddaughter is ten years old.', 'Changes for BOTH gender and number!', 'trap'),
  w(T_POSS, 'el poseedor / lo poseído', 'the owner / what is possessed', 'Concuerda con lo poseído.', 'It agrees with what is possessed.'),

  /* ---------------- Physical appearance ---------------- */
  w(T_PHYS, 'el aspecto físico', 'physical appearance', 'Léxico sobre el aspecto físico.', 'Vocabulary for physical appearance.'),
  w(T_PHYS, 'la descripción física', 'physical description', 'Clasifica las palabras de descripción física.', 'Classify physical description words.'),
  w(T_PHYS, 'alto / alta', 'tall', 'Antonia es alta y delgada.', 'Antonia is tall and slim.'),
  w(T_PHYS, 'bajo / baja (bajito/a)', 'short (in height)', 'Soy bajito, 1,69 m.', 'I am rather short, 1.69 m.', 'Diminutive -ito/a softens the tone.'),
  w(T_PHYS, 'delgado / delgada', 'slim / thin', 'Es moreno y delgado.', 'He is dark-haired and slim.'),
  w(T_PHYS, 'gordo / gorda (gordito/a)', 'fat / chubby (softened)', 'Es gordito. Es un poco gordo.', 'He is chubby / a bit fat.', 'Soften with un poco or -ito/a!', 'trap'),
  w(T_PHYS, 'guapo / guapa', 'handsome / pretty / good-looking', '¡Qué guapo!', 'How handsome!'),
  w(T_PHYS, 'moreno / morena', 'dark-haired / dark-skinned', 'Jorge es moreno.', 'Jorge is dark-haired.'),
  w(T_PHYS, 'rubio / rubia', 'blonde', 'Antonia es rubia.', 'Antonia is blonde.'),
  w(T_PHYS, 'castaño / castaña', 'brown (hair)', 'Tengo el pelo castaño.', 'I have brown hair.'),
  w(T_PHYS, 'pelirrojo / pelirroja', 'red-haired / ginger', 'Marc es pelirrojo.', 'Marc is red-haired.'),
  w(T_PHYS, 'el pelo', 'hair', 'Llevo el pelo muy corto.', 'I wear my hair very short.'),
  w(T_PHYS, 'pelo largo / corto', 'long / short hair', 'Tiene el pelo largo.', 'He has long hair.'),
  w(T_PHYS, 'pelo rizado', 'curly hair', 'Tiene el pelo largo y rizado.', 'She has long curly hair.'),
  w(T_PHYS, 'los ojos', 'eyes', 'Tengo los ojos negros.', 'I have black eyes.', 'Use tener + los ojos + color!'),
  w(T_PHYS, 'ojos negros / claros / celestes', 'black / light / sky-blue eyes', 'Marc tiene los ojos celestes.', 'Marc has sky-blue eyes.'),
  w(T_PHYS, 'el bigote', 'mustache', 'Llevo bigote y barba.', 'I have a mustache and beard.', 'Takes LLEVAR (no article)!', 'trap'),
  w(T_PHYS, 'la barba', 'beard', 'Jorge lleva barba.', 'Jorge has a beard.', 'Takes LLEVAR (no article)!', 'trap'),
  w(T_PHYS, 'las gafas', 'glasses / eyeglasses', 'Siempre lleva gafas de colores.', 'She always wears colorful glasses.', 'Feminine plural; takes LLEVAR.', 'trap'),
  w(T_PHYS, 'un poco (+ adjetivo)', 'a little / a bit', 'Es un poco tímido.', 'He is a little shy.', 'Softens negative descriptions.', 'phrase'),
  w(T_PHYS, 'el diminutivo (-ito/a)', 'diminutive suffix (-ito/-ita)', 'Gordo → gordito; bajo → bajito.', 'Makes adjectives sound warmer/softer.'),

  /* ---------------- Character & personality ---------------- */
  w(T_CHAR, 'el carácter / la personalidad', 'character / personality', '¿Qué personalidad tiene?', 'What personality does he/she have?'),
  w(T_CHAR, 'alegre', 'cheerful / happy', 'Son alegres y simpáticos.', 'They are cheerful and friendly.', 'Invariable in gender (-e).'),
  w(T_CHAR, 'cariñoso / cariñosa', 'affectionate / caring', 'Son muy cariñosos.', 'They are very affectionate.'),
  w(T_CHAR, 'agradable', 'pleasant / nice', 'Es simpático y agradable.', 'He is friendly and pleasant.', 'Invariable in gender (-e).'),
  w(T_CHAR, 'tímido / tímida', 'shy', 'Es un poco tímido.', 'He is a bit shy.'),
  w(T_CHAR, 'amable', 'kind / polite', 'Es una persona amable.', 'He/she is a kind person.', 'Invariable in gender (-e).'),
  w(T_CHAR, 'creativo / creativa', 'creative', 'Es un jugador muy creativo.', 'He is a very creative player.'),
  w(T_CHAR, 'divertido / divertida', 'fun / funny', 'Es muy joven y divertido.', 'He is very young and fun.'),
  w(T_CHAR, 'buena persona', 'good person', 'María es buena persona.', 'María is a good person.', 'persona is ALWAYS feminine.', 'phrase'),
  w(T_CHAR, 'simpático / simpática', 'nice / friendly', 'Es un chico muy simpático.', 'He is a very friendly guy.'),
  w(T_CHAR, 'antipático / antipática', 'unfriendly / unpleasant', 'Antónimo de simpático.', 'Opposite of friendly.'),
  w(T_CHAR, 'tranquilo / tranquila', 'calm / relaxed', 'Mi padre es tranquilo.', 'My father is calm.'),
  w(T_CHAR, 'nervioso / nerviosa', 'nervous / anxious', 'Un poco nervioso.', 'A little nervous.'),
  w(T_CHAR, 'abierto / abierta', 'open / outgoing', 'Una persona muy abierta.', 'A very outgoing person.'),
  w(T_CHAR, 'cerrado / cerrada', 'closed / reserved', 'Antónimo de abierto.', 'Opposite of open.'),
  w(T_CHAR, 'torpe', 'clumsy / slow', 'Torpe ≠ inteligente.', 'Clumsy ≠ intelligent.', 'Invariable in gender (-e).'),
  w(T_CHAR, 'inteligente', 'intelligent / smart', 'Es muy inteligente.', 'She is very intelligent.', 'Invariable in gender (-e).'),
  w(T_CHAR, 'aburrido / aburrida', 'boring / bored', 'Aburrido ≠ interesante.', 'Boring ≠ interesting.'),
  w(T_CHAR, 'interesante', 'interesting', 'Un libro muy interesante.', 'A very interesting book.', 'Invariable in gender (-e).'),
  w(T_CHAR, 'sincero / sincera', 'sincere / honest', 'Sincero ≠ mentiroso.', 'Honest ≠ dishonest.'),
  w(T_CHAR, 'mentiroso / mentirosa', 'dishonest / liar', 'Una persona mentirosa.', 'A dishonest person.'),
  w(T_CHAR, 'vago / vaga', 'lazy', 'Vago ≠ trabajador.', 'Lazy ≠ hard-working.'),
  w(T_CHAR, 'trabajador / trabajadora', 'hard-working', 'Shakira es muy trabajadora.', 'Shakira is very hard-working.', 'Adds -a in feminine: trabajadora.'),
  w(T_CHAR, 'tacaño / tacaña', 'stingy / cheap', 'Un poco tacaña.', 'A bit stingy.'),
  w(T_CHAR, 'generoso / generosa', 'generous', 'Tacaño ≠ generoso.', 'Stingy ≠ generous.'),
  w(T_CHAR, 'discreto / discreta', 'understated / discreet', 'Lleva ropa discreta.', 'He/she wears understated clothes.'),

  /* ---------------- Clothing & LatAm variants ---------------- */
  w(T_CLOTHES, 'la ropa / la vestimenta', 'clothing / clothes', 'Para describir la ropa usamos llevar.', 'To describe clothes we use llevar.'),
  w(T_CLOTHES, 'la prenda de vestir', 'garment / item of clothing', 'Las diez prendas de ropa favorita.', 'The ten favorite items of clothing.'),
  w(T_CLOTHES, 'el armario', 'wardrobe / closet', '¡Muéstrame tu armario!', 'Show me your wardrobe!'),
  w(T_CLOTHES, 'la camisa', 'shirt (button-up)', 'Una camisa blanca.', 'A white shirt.'),
  w(T_CLOTHES, 'el pantalón / los pantalones', 'trousers / pants', 'Un pantalón negro.', 'A pair of black trousers.'),
  w(T_CLOTHES, 'el traje de chaqueta pantalón', 'pantsuit (jacket & trousers)', 'Un traje de chaqueta pantalón en gris.', 'A gray pantsuit.'),
  w(T_CLOTHES, 'la chaqueta', 'jacket', 'Traje de chaqueta.', 'Suit jacket.'),
  w(T_CLOTHES, 'la falda / la pollera (AR)', 'skirt (Spain / Argentina)', 'Una falda recta oscura.', 'A dark straight skirt.', 'ES → AR: falda → pollera.', 'culture'),
  w(T_CLOTHES, 'la falda recta', 'straight skirt', 'Una falda recta oscura.', 'A dark straight skirt.'),
  w(T_CLOTHES, 'la gabardina', 'trench coat', 'Una gabardina marrón.', 'A brown trench coat.'),
  w(T_CLOTHES, 'marrón', 'brown', 'Una gabardina marrón.', 'A brown trench coat.', 'Invariable in gender; plural: marrones.'),
  w(T_CLOTHES, 'oscuro / claro', 'dark / light (in shade)', 'Un vestido azul oscuro. Tonos claros.', 'A dark blue dress. Light tones.'),
  w(T_CLOTHES, 'el jersey / el pulóver (AR)', 'sweater / jumper (Spain / Arg.)', 'Un jersey de tonos claros.', 'A light-toned sweater.', 'ES → AR: jersey → pulóver.', 'culture'),
  w(T_CLOTHES, 'de tonos claros', 'light-colored / in light shades', 'Un jersey de tonos claros.', 'A light-colored sweater.', undefined, 'phrase'),
  w(T_CLOTHES, 'los zapatos de tacón', 'high-heeled shoes / heels', 'Un par de zapatos negros de tacón.', 'A pair of black high heels.'),
  w(T_CLOTHES, 'las zapatillas', 'flat shoes / sneakers', 'Unas zapatillas claras, planas y clásicas.', 'Light, flat, classic shoes/sneakers.'),
  w(T_CLOTHES, 'plano / clásico', 'flat / classic', 'Zapatillas planas y clásicas.', 'Flat, classic shoes.'),
  w(T_CLOTHES, 'el vestido', 'dress', 'Un vestido azul oscuro.', 'A dark blue dress.'),
  w(T_CLOTHES, 'el collar de perlas', 'pearl necklace', 'Un collar de perlas.', 'A pearl necklace.'),
  w(T_CLOTHES, 'el broche', 'brooch', 'O un broche bonito.', 'Or a pretty brooch.'),
  w(T_CLOTHES, 'el chándal', 'tracksuit', 'Lleva un chándal gris.', 'She is wearing a gray tracksuit.'),
  w(T_CLOTHES, 'la camiseta / remera / playera / franela / polera', 'T-shirt (ES / AR-UY / MX / VE / CL-BO)', 'Juan lleva una camiseta blanca.', 'Juan wears a white T-shirt.', 'Key LatAm variants!', 'culture'),
  w(T_CLOTHES, 'el delantal', 'apron', 'El jardinero lleva un delantal.', 'The gardener wears an apron.'),
  w(T_CLOTHES, 'las botas', 'boots', 'Lleva botas de trabajo.', 'He wears work boots.'),
  w(T_CLOTHES, 'los vaqueros / tejanos', 'jeans (Spain)', 'Unos pantalones vaqueros.', 'A pair of jeans.'),
  w(T_CLOTHES, 'el cinturón', 'belt', 'Lleva un cinturón negro.', 'He is wearing a black belt.', 'Plural: cinturones.'),
  w(T_CLOTHES, 'el decálogo', 'top-10 list / set of 10 rules', 'Un decálogo de ropa.', 'A top-10 wardrobe list.'),
  w(T_CLOTHES, 'la moda', 'fashion', 'El blog de la moda.', 'The fashion blog.'),
  w(T_CLOTHES, 'la mujer empresaria', 'businesswoman', 'Ropa para una mujer empresaria.', 'Clothing for a businesswoman.'),
  w(T_CLOTHES, 'el viajero / el motorista / el rapero', 'traveler / motorcyclist / rapper', 'Elige un perfil: un viajero, un motorista…', 'Choose a profile: a traveler, a biker…'),

  /* ---------------- Celebrities, arts & biographies ---------------- */
  w(T_CELEB, 'fanático / fanática', 'big fan / fanatic', 'Thiago es fanático de Jennifer López.', 'Thiago is a big fan of Jennifer Lopez.'),
  w(T_CELEB, 'el alias', 'nickname / stage name / alias', 'Alias: J.Lo.', 'Alias: J.Lo.'),
  w(T_CELEB, 'el programador de computadora', 'computer programmer', 'David es programador de computadora.', 'David is a computer programmer.'),
  w(T_CELEB, 'la bailarina', 'dancer (female)', 'Mónica es bailarina y actriz.', 'Mónica is a dancer and actress.'),
  w(T_CELEB, 'el músico', 'musician', 'Eduardo es cantante y músico.', 'Eduardo is a singer and musician.'),
  w(T_CELEB, 'el comercial', 'salesperson / sales rep', 'Su padre es comercial.', 'Her father is a salesperson.'),
  w(T_CELEB, 'el / la protagonista', 'lead actor / main character', 'Es protagonista de numerosas películas.', 'She stars in numerous films.'),
  w(T_CELEB, 'el premio', 'award / prize', 'Ha ganado tres premios Goya.', 'She has won three Goya awards.'),
  w(T_CELEB, 'la compositora', 'songwriter / composer (fem.)', 'Shakira es compositora.', 'Shakira is a songwriter.'),
  w(T_CELEB, 'la productora discográfica', 'record producer (fem.)', 'Productora discográfica.', 'Record producer.'),
  w(T_CELEB, 'el representante', 'manager / agent', 'Su hermano Tonino es su representante.', 'Her brother Tonino is her manager.'),
  w(T_CELEB, 'el disco', 'album / record', 'Su primer disco se titula Magia.', 'Her first album is titled Magia.'),
  w(T_CELEB, 'el himno', 'anthem', 'El himno del Mundial de Fútbol.', 'The World Cup anthem.'),
  w(T_CELEB, 'el Mundial de Fútbol', 'Football World Cup', 'Celebrado en Sudáfrica en 2010.', 'Held in South Africa in 2010.'),
  w(T_CELEB, 'el delantero derecho', 'right forward (soccer)', 'Juego como delantero derecho.', 'I play as right forward.'),
  w(T_CELEB, 'la diosa de la luz / llena de gracia', 'goddess of light / full of grace', 'Shakira significa «Diosa de la luz».', 'Shakira means “Goddess of light”.', undefined, 'culture'),
  w(T_CELEB, 'el blog / el perfil personal / la cita', 'blog / personal profile / date', 'La web de 7citas7.', 'The website 7citas7.'),

  /* ---------------- Phonetics & g/gu/j spelling ---------------- */
  w(T_PHON, 'casa / gasa', 'house / gauze', '/k/ vs. /g/ minimal pair.', 'Minimal pair (p. 56).'),
  w(T_PHON, 'mago / majo', 'magician / nice (Spain)', '/g/ vs. /x/ minimal pair.', 'Minimal pair (p. 56).'),
  w(T_PHON, 'coco / cojo', 'coconut / limping (or I take)', '/k/ vs. /x/ minimal pair.', 'Minimal pair (p. 56).'),
  w(T_PHON, 'goma / coma', 'eraser / comma', '/g/ vs. /k/ minimal pair.', 'Minimal pair (p. 56).'),
  w(T_PHON, 'lijar / ligar', 'to sand / to flirt (or tie)', '/x/ vs. /g/ minimal pair.', 'Minimal pair (p. 56).'),
  w(T_PHON, 'rasgar / rascar', 'to tear / to scratch', '/g/ vs. /k/ minimal pair.', 'Minimal pair (p. 56).'),
  w(T_PHON, 'gato / cato', 'cat / I taste', '/g/ vs. /k/ minimal pair.', 'Minimal pair (p. 56).'),
  w(T_PHON, 'cota / jota', 'altitude, fee / letter J', '/k/ vs. /x/ minimal pair.', 'Minimal pair (p. 56).'),
  w(T_PHON, 'miga / mica', 'crumb / mica', '/g/ vs. /k/ minimal pair.', 'Minimal pair (p. 56).'),
  w(T_PHON, 'gente · girasol · mágico · gema · coge · imagen', 'words with /x/ spelled with g (+ e/i)', 'La gente mira el girasol mágico.', 'People look at the magic sunflower.', 'g + e/i = throaty /x/ sound!'),
  w(T_PHON, 'jamón · jefe · jirafa · joven · jueves · cajón · ojo · juntos · monja', 'words with /x/ spelled with j', 'Un joven jefe come jamón el jueves.', 'A young boss eats ham on Thursday.', 'j + any vowel = throaty /x/ sound!'),
  w(T_PHON, 'galleta · guitarra · gorro · guerrero · águila · gusano · guía · gazpacho', 'words with /g/ spelled g or gu', 'El guerrero toca la guitarra y mira el águila.', 'The warrior plays guitar and watches the eagle.', 'Silent u in gue/gui keeps /g/ hard!'),

  /* ---------------- Unit 5 verbs ---------------- */
  w(T_VERBS, 'viajar', 'to travel', 'Daniela viaja mucho.', 'Daniela travels a lot.', undefined, 'verb'),
  w(T_VERBS, 'colgar (fotos)', 'to post / upload / hang', 'Cuelga sus fotos en Facebook.', 'She posts her photos on Facebook.', 'Stem change o→ue (cuelga).', 'verb'),
  w(T_VERBS, 'comentar', 'to comment', 'Daniela comenta las fotos.', 'Daniela comments on the photos.', undefined, 'verb'),
  w(T_VERBS, 'compartir', 'to share', 'Me gusta · Comentar · Compartir.', 'Like · Comment · Share.', undefined, 'verb'),
  w(T_VERBS, 'nacer', 'to be born', 'Nació el 28 de abril de 1974.', 'She was born on April 28, 1974.', undefined, 'verb'),
  w(T_VERBS, 'ganar', 'to win', 'Ha ganado tres premios Goya.', 'She has won three Goya awards.', undefined, 'verb'),
  w(T_VERBS, 'significar', 'to mean', '¿Qué significa tu nombre?', 'What does your name mean?', undefined, 'verb'),
  w(T_VERBS, 'titularse', 'to be titled', 'Su primer disco se titula Magia.', 'Her first album is titled Magia.', undefined, 'verb'),
  w(T_VERBS, 'inscribirse', 'to sign up / register', 'Se han inscrito en 7citas7.', 'They have signed up on 7citas7.', undefined, 'verb'),
  w(T_VERBS, 'llevar', 'to wear / carry / have (hair, beard, glasses)', 'Lleva gafas y una camiseta blanca.', 'She wears glasses and a white T-shirt.', 'llevo, llevas, lleva, llevamos, lleváis, llevan.', 'verb'),
  w(T_VERBS, 'sonreír', 'to smile', 'Porque lleva ropa discreta y sonríe.', 'Because he/she wears understated clothes and smiles.', undefined, 'verb'),
  w(T_VERBS, 'mostrar', 'to show', '¡Muéstrame tu armario!', 'Show me your wardrobe!', 'Stem change o→ue (muestra).', 'verb'),
  w(T_VERBS, 'dibujar', 'to draw', 'Tiene que dibujar tu descripción.', 'He has to draw your description.', undefined, 'verb'),
  w(T_VERBS, 'rectificar', 'to correct / fix', 'Instrucciones para rectificar el dibujo.', 'Instructions to fix the drawing.', undefined, 'verb'),
  w(T_VERBS, 'razonar', 'to explain / justify reasoning', 'Imaginad el carácter razonando las respuestas.', 'Imagine their character explaining your reasons.', undefined, 'verb'),
  w(T_VERBS, 'escoger', 'to choose / pick', 'Escoge una de las dos fichas.', 'Choose one of the two cards.', undefined, 'verb'),
  w(T_VERBS, 'enseñar', 'to show / teach', 'Enseñaos los dibujos.', 'Show each other the drawings.', undefined, 'verb'),
  w(T_VERBS, 'identificarse', 'to identify (with)', '¿Con qué perfil te identificas más?', 'Which profile do you identify with most?', undefined, 'verb'),
  w(T_VERBS, 'atenuar', 'to soften (tone / speech)', 'Mecanismos para atenuar el discurso.', 'Ways to soften your speech.', undefined, 'verb'),

  /* ---------------- Opinion, social media & instructions ---------------- */
  w(T_INSTR, 'Me gusta / Comentar / Compartir', 'Like / Comment / Share', 'Botones de Facebook.', 'Facebook buttons.', undefined, 'phrase'),
  w(T_INSTR, 'hace 35 minutos', '35 minutes ago', 'Publicado hace 35 minutos.', 'Posted 35 minutes ago.', undefined, 'phrase'),
  w(T_INSTR, 'desde hace más de…', 'for more than… (time)', 'Viven en Bogotá desde hace más de sesenta años.', 'They have lived in Bogotá for over 60 years.', undefined, 'phrase'),
  w(T_INSTR, 'por orden de aparición', 'in order of appearance', 'Comenta las fotos por orden de aparición.', 'She comments on the photos in order of appearance.', undefined, 'phrase'),
  w(T_INSTR, 'creo que / me parece que', 'I think that / it seems to me that', 'Creo que es una persona amable.', 'I think he/she is a kind person.', undefined, 'phrase'),
  w(T_INSTR, 'según', 'according to', 'Según El blog de la moda.', 'According to The Fashion Blog.'),
  w(T_INSTR, 'la transcripción / en caso necesario', 'transcript / if necessary', 'Corregidla en caso necesario.', 'Correct it if necessary.'),
  w(T_INSTR, 'el recorte de revista', 'magazine clipping', 'Con recortes de revistas.', 'With magazine clippings.'),
  w(T_INSTR, 'el sentido general / la grafía', 'general meaning / spelling (letter form)', 'Para entender el sentido general.', 'To understand the general meaning.'),
];
