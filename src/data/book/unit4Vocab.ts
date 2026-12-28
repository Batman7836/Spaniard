import type { FlashcardItem } from '../../types/curriculum';

/**
 * Unit 4 (¡Bienvenidos a casa!) — complete word list from textbook pages 38–47,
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
    id: `u4-v-${String(counter).padStart(3, '0')}`,
    unit: 4,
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

const T_CITY = 'City, streets & shops';
const T_HOUSING = 'Housing & real estate (ES & AR)';
const T_ROOMS = 'Rooms of the house';
const T_ITEMS = 'Furniture, appliances & objects';
const T_SPACE = 'Spatial markers & contractions';
const T_QTY = 'Existence, quantity & intensifiers';
const T_DIPH = 'Diphthongs & minimal pairs';
const T_VERBS = 'Unit 4 verbs';
const T_INSTR = 'Grammar & instructions';

export const unit4Vocab: FlashcardItem[] = [
  /* ---------------- City, streets & shops ---------------- */
  w(T_CITY, 'el barrio', 'neighborhood / district', 'Vivo en el barrio de Chueca en Madrid.', 'I live in the Chueca neighborhood in Madrid.'),
  w(T_CITY, 'la calle', 'street', 'En mi calle hay de todo.', 'On my street there is everything.', 'Feminine noun ending in -e.'),
  w(T_CITY, 'la calle peatonal', 'pedestrian street', 'La calle Florida es una calle peatonal.', 'Calle Florida is a pedestrian street.'),
  w(T_CITY, 'el centro (de la ciudad)', 'city center / downtown', 'El piso está en el centro de la ciudad.', 'The flat is in the city center.'),
  w(T_CITY, 'las afueras / los alrededores', 'outskirts / surroundings', 'La casa está a las afueras de la ciudad.', 'The house is on the outskirts of the city.'),
  w(T_CITY, 'el campo', 'countryside', 'Mucha gente vive en el campo.', 'Many people live in the countryside.'),
  w(T_CITY, 'el teatro', 'theater', 'La Gran Vía es famosa por sus teatros.', 'Gran Vía is famous for its theaters.'),
  w(T_CITY, 'el cine', 'cinema / movie theater', 'Cerca de mi casa hay un cine.', 'Near my house there is a cinema.'),
  w(T_CITY, 'el hotel', 'hotel', 'La cafetería está al lado del hotel.', 'The café is next to the hotel.', 'Silent h!'),
  w(T_CITY, 'la farmacia', 'pharmacy', 'En mi barrio hay dos farmacias.', 'In my neighborhood there are two pharmacies.'),
  w(T_CITY, 'el restaurante', 'restaurant', 'En mi calle hay restaurantes chinos e italianos.', 'On my street there are Chinese and Italian restaurants.'),
  w(T_CITY, 'el banco', 'bank / park bench', 'Hay un banco en la calle. El parque tiene muchos bancos.', 'There is a bank on the street. The park has many benches.', 'Dual meaning in Unit 4: bank AND park bench!'),
  w(T_CITY, 'la tienda de ropa', 'clothing store', 'Hay tiendas de ropa cerca de la plaza.', 'There are clothing stores near the square.'),
  w(T_CITY, 'la librería', 'bookshop / bookstore', 'La librería está al fondo de la calle.', 'The bookshop is at the end of the street.', 'False friend trap: NOT library (= la biblioteca)!', 'trap'),
  w(T_CITY, 'la tienda de electrodomésticos', 'appliance store', 'Hay una tienda de electrodomésticos.', 'There is an appliance store.'),
  w(T_CITY, 'la zapatería', 'shoe shop', 'En la calle Florida hay una zapatería.', 'On Calle Florida there is a shoe shop.'),
  w(T_CITY, 'el quiosco de revistas', 'magazine stand / newsstand', 'En la esquina hay un quiosco de revistas.', 'On the corner there is a newsstand.'),
  w(T_CITY, 'la pastelería', 'pastry shop / bakery', 'En mi barrio hay una pastelería.', 'In my neighborhood there is a pastry shop.'),
  w(T_CITY, 'el mercado', 'market', 'Al lado del mercado de San Antón.', 'Next to the San Antón market.'),
  w(T_CITY, 'la parada del metro', 'metro / subway stop', 'La parada del metro está cerca.', 'The metro stop is nearby.'),
  w(T_CITY, 'la plaza', 'square / plaza', 'Los bares están en la plaza de Chueca.', 'The bars are in the Plaza de Chueca.'),
  w(T_CITY, 'el parque', 'park', 'El parque tiene muchos bancos.', 'The park has many benches.'),
  w(T_CITY, 'el establecimiento', 'shop / business / establishment', '¿Qué establecimientos hay en tu calle?', 'What businesses are there on your street?'),
  w(T_CITY, 'el edificio', 'building', 'Es un edificio nuevo.', 'It is a new building.'),
  w(T_CITY, 'la planta', 'floor, story / plant', 'Un vecino por planta. Las plantas están en la terraza.', 'One neighbor per floor. The plants are on the terrace.', 'Dual meaning in Unit 4: floor/story AND plant!'),
  w(T_CITY, 'el vecino / la vecina', 'neighbor', 'Solo hay un vecino por planta.', 'There is only one neighbor per floor.'),
  w(T_CITY, 'el ambiente', 'atmosphere / vibe', 'Hay mucho ambiente en el barrio.', 'There is a great atmosphere in the neighborhood.'),
  w(T_CITY, 'el movimiento', 'activity / bustle', 'El barrio tiene mucho movimiento.', 'The neighborhood is very lively.'),
  w(T_CITY, 'intercultural', 'intercultural / multicultural', 'Un ambiente muy intercultural.', 'A very intercultural atmosphere.'),
  w(T_CITY, 'popular / conocido / famoso', 'popular / well-known / famous', 'La calle peatonal más conocida de Buenos Aires.', 'The best-known pedestrian street in Buenos Aires.'),

  /* ---------------- Housing & real estate (ES & AR) ---------------- */
  w(T_HOUSING, 'la vivienda', 'home / dwelling / housing', '¿Cuál es el tipo de vivienda?', 'What is the type of housing?'),
  w(T_HOUSING, 'la casa', 'house', '¡Bienvenidos a casa!', 'Welcome home!'),
  w(T_HOUSING, 'el piso', 'apartment / flat (Spain)', 'Se vende un piso de 70 m² en Madrid.', 'A 70 m² apartment is for sale in Madrid.'),
  w(T_HOUSING, 'el apartamento', 'apartment', 'Vivo en un apartamento pequeño.', 'I live in a small apartment.'),
  w(T_HOUSING, 'el ático', 'attic flat / penthouse', 'Almudena vive en un ático con terraza.', 'Almudena lives in a penthouse with a terrace.', 'Accent on á.'),
  w(T_HOUSING, 'el chalé', 'villa / detached house', 'Casa tipo chalé en barrio cerrado.', 'Detached-style house in a gated community.'),
  w(T_HOUSING, 'el barrio cerrado', 'gated community (AR)', 'Un chalé en barrio cerrado.', 'A house in a gated community.', 'Common Argentine housing term.', 'culture'),
  w(T_HOUSING, 'en venta / se vende', 'for sale', 'Se vende un piso en el centro.', 'An apartment is for sale in the center.', undefined, 'phrase'),
  w(T_HOUSING, 'en alquiler', 'for rent', 'Casa en venta o en alquiler.', 'House for sale or for rent.', undefined, 'phrase'),
  w(T_HOUSING, 'la superficie', 'surface area / floor area', 'Con una superficie de 70 m².', 'With a floor area of 70 m².', 'Feminine noun.'),
  w(T_HOUSING, 'el metro cuadrado (m²)', 'square meter', 'Tiene setenta y cinco metros cuadrados.', 'It has seventy-five square meters.'),
  w(T_HOUSING, 'el terreno', 'plot of land / lot', 'Un terreno de 800 m².', 'An 800 m² plot of land.'),
  w(T_HOUSING, 'el precio', 'price', 'Precio: 210 000 euros.', 'Price: 210,000 euros.'),
  w(T_HOUSING, 'el euro', 'euro', 'Cuesta doscientos diez mil euros.', 'It costs two hundred ten thousand euros.'),
  w(T_HOUSING, 'la cocina americana', 'open-plan kitchen', 'Tres dormitorios y cocina americana.', 'Three bedrooms and an open-plan kitchen.'),
  w(T_HOUSING, 'el comedor', 'dining room', 'Living, comedor y baño.', 'Living room, dining room, and bathroom.'),
  w(T_HOUSING, 'el salón / el living (AR)', 'living room (Spain / Argentina)', 'En España se dice salón; en Argentina, living.', 'In Spain: salón; in Argentina: living.', 'Regional contrast ES → AR.', 'culture'),
  w(T_HOUSING, 'el garaje / la cochera (AR)', 'garage (Spain / Argentina)', 'En España: garaje; en Argentina: cochera.', 'In Spain: garaje; in Argentina: cochera.', 'Regional contrast ES → AR.', 'culture'),
  w(T_HOUSING, 'la piscina / la pileta (AR)', 'swimming pool (Spain / Argentina)', 'Un jardín con pileta.', 'A garden with a swimming pool.', 'Regional contrast ES → AR.', 'culture'),
  w(T_HOUSING, 'la barbacoa / la parrilla (AR)', 'barbecue grill (Spain / Argentina)', 'Jardín con pileta y parrilla.', 'Garden with pool and barbecue.', 'Regional contrast ES → AR.', 'culture'),
  w(T_HOUSING, 'el jardín', 'garden / yard', 'La casa tiene un jardín grande.', 'The house has a big garden.', 'Plural: jardines (drops accent).'),
  w(T_HOUSING, 'las instalaciones deportivas', 'sports facilities', 'La Alameda ofrece instalaciones deportivas.', 'La Alameda offers sports facilities.'),
  w(T_HOUSING, 'el entorno natural', 'natural surroundings', 'Un entorno natural tranquilo.', 'A quiet natural setting.'),
  w(T_HOUSING, 'joven y contemporáneo', 'young and contemporary', 'Un piso joven y contemporáneo.', 'A young, contemporary apartment.'),
  w(T_HOUSING, 'bonito / nuevo', 'pretty / new', 'El piso es muy bonito y nuevo.', 'The apartment is very pretty and new.'),

  /* ---------------- Rooms of the house ---------------- */
  w(T_ROOMS, 'la estancia / la habitación', 'room (of a house)', '¿Cuántas habitaciones tiene tu casa?', 'How many rooms does your house have?', 'Plural: habitaciones (drops accent).'),
  w(T_ROOMS, 'la cocina', 'kitchen', 'En la cocina está la nevera.', 'The fridge is in the kitchen.'),
  w(T_ROOMS, 'el dormitorio', 'bedroom', '¿Cuántos dormitorios hay en tu casa?', 'How many bedrooms are in your house?'),
  w(T_ROOMS, 'el estudio', 'study / home office', 'El baño está a la derecha del estudio.', 'The bathroom is to the right of the study.'),
  w(T_ROOMS, 'la terraza', 'terrace / balcony', 'Las plantas están en la terraza.', 'The plants are on the terrace.'),
  w(T_ROOMS, 'el cuarto de baño (el baño)', 'bathroom', 'En el baño hay una ducha.', 'In the bathroom there is a shower.'),
  w(T_ROOMS, 'el salón', 'living room', 'El sofá está en el salón.', 'The sofa is in the living room.'),
  w(T_ROOMS, 'la puerta', 'door', 'Delante de la puerta está la cama.', 'In front of the door is the bed.'),
  w(T_ROOMS, 'la ventana', 'window', 'A la derecha de la ventana está la mesa.', 'To the right of the window is the table.'),

  /* ---------------- Furniture, appliances & objects ---------------- */
  w(T_ITEMS, 'el mueble', 'piece of furniture / cabinet', 'En el salón hay un mueble.', 'In the living room there is a cabinet.'),
  w(T_ITEMS, 'el sofá', 'sofa / couch', 'El perro está delante del sofá.', 'The dog is in front of the sofa.', 'Masculine despite ending in -a! Accent on á.', 'trap'),
  w(T_ITEMS, 'el sillón', 'armchair', 'El perro está detrás del sillón.', 'The dog is behind the armchair.', 'Plural: sillones (drops accent).'),
  w(T_ITEMS, 'la silla', 'chair', 'La silla está al lado de la mesa.', 'The chair is next to the table.'),
  w(T_ITEMS, 'la mesa (de estudio)', 'table / study desk', 'Encima de la mesa están los lápices.', 'On top of the desk are the pencils.'),
  w(T_ITEMS, 'el televisor', 'television set (TV)', 'El televisor está en el salón.', 'The TV is in the living room.'),
  w(T_ITEMS, 'la lavadora', 'washing machine', 'El perro está cerca de la lavadora.', 'The dog is near the washing machine.'),
  w(T_ITEMS, 'el lavavajillas', 'dishwasher', 'El lavavajillas está en la cocina.', 'The dishwasher is in the kitchen.', 'Masculine singular despite ending in -s.', 'trap'),
  w(T_ITEMS, 'la vitrocerámica', 'ceramic cooktop / stove', 'La cocina tiene vitrocerámica.', 'The kitchen has a ceramic cooktop.'),
  w(T_ITEMS, 'la nevera / el frigorífico', 'refrigerator / fridge', 'En la cocina está la nevera o frigorífico.', 'In the kitchen is the fridge.'),
  w(T_ITEMS, 'el fregadero', 'kitchen sink', 'El fregadero está en la cocina.', 'The sink is in the kitchen.', 'Kitchen sink = fregadero; bathroom sink = lavabo.'),
  w(T_ITEMS, 'la cama', 'bed', 'El perro está encima de la cama.', 'The dog is on top of the bed.'),
  w(T_ITEMS, 'la mesilla de noche', 'nightstand / bedside table', 'La mesilla de noche está entre la ventana y la cama.', 'The nightstand is between the window and the bed.'),
  w(T_ITEMS, 'el armario', 'wardrobe / closet', 'El armario está en el dormitorio.', 'The wardrobe is in the bedroom.'),
  w(T_ITEMS, 'la ducha', 'shower', 'En el baño hay ducha y bañera.', 'In the bathroom there is a shower and bathtub.'),
  w(T_ITEMS, 'la bañera', 'bathtub', 'La bañera está en el cuarto de baño.', 'The bathtub is in the bathroom.'),
  w(T_ITEMS, 'el lavabo', 'bathroom sink / washbasin', '¿Está al lado del lavabo?', 'Is it next to the sink?'),
  w(T_ITEMS, 'el inodoro', 'toilet', 'El inodoro está en el baño.', 'The toilet is in the bathroom.'),
  w(T_ITEMS, 'el espejo', 'mirror', 'El espejo está encima del lavabo.', 'The mirror is above the sink.'),
  w(T_ITEMS, 'el microondas', 'microwave', 'El microondas está en la cocina.', 'The microwave is in the kitchen.', 'Masculine singular despite ending in -s.', 'trap'),
  w(T_ITEMS, 'la plancha', 'clothes iron', '¿Qué habitación es mejor para una plancha?', 'Which room is best for an iron?'),
  w(T_ITEMS, 'el ordenador', 'computer (Spain)', 'El ordenador está en mi habitación.', 'The computer is in my room.'),
  w(T_ITEMS, 'la foto de boda', 'wedding photo', 'Tenemos una foto de boda en el salón.', 'We have a wedding photo in the living room.'),
  w(T_ITEMS, 'el recuerdo (de España)', 'souvenir (from Spain)', 'Un recuerdo de España.', 'A souvenir from Spain.'),
  w(T_ITEMS, 'el póster', 'poster', 'El póster de Pocoyó está encima de la cama.', 'The Pocoyó poster is above the bed.'),
  w(T_ITEMS, 'el aspirador', 'vacuum cleaner', 'El perro está a la derecha del aspirador.', 'The dog is to the right of the vacuum cleaner.'),
  w(T_ITEMS, 'la pelota / las zapatillas', 'ball / sneakers', 'El perro está entre la pelota y las zapatillas.', 'The dog is between the ball and the sneakers.'),
  w(T_ITEMS, 'el cubo de basura', 'trash can / bin', 'El perro está al lado del cubo de basura.', 'The dog is next to the trash can.'),

  /* ---------------- Spatial markers & contractions ---------------- */
  w(T_SPACE, 'delante de', 'in front of', 'El perro está delante del sofá.', 'The dog is in front of the sofa.'),
  w(T_SPACE, 'detrás de', 'behind', 'El perro está detrás del sillón.', 'The dog is behind the armchair.'),
  w(T_SPACE, 'al lado de', 'next to / beside', 'La cafetería está al lado del hotel.', 'The café is next to the hotel.'),
  w(T_SPACE, 'cerca de', 'near / close to', 'Cerca de mi casa hay un cine.', 'Near my house there is a cinema.'),
  w(T_SPACE, 'lejos de', 'far from', 'Está lejos del centro.', 'It is far from the center.'),
  w(T_SPACE, 'a la izquierda de', 'to the left of', 'Está a la izquierda del televisor.', 'It is to the left of the TV.'),
  w(T_SPACE, 'a la derecha de', 'to the right of', 'El baño está a la derecha del estudio.', 'The bathroom is to the right of the study.'),
  w(T_SPACE, 'encima de', 'on top of / above', 'Encima de la mesa están los lápices.', 'On top of the table are the pencils.'),
  w(T_SPACE, 'debajo de', 'under / underneath', 'El perro está debajo de la silla.', 'The dog is under the chair.'),
  w(T_SPACE, 'entre… y…', 'between… and…', 'Entre la ventana y la cama.', 'Between the window and the bed.', 'TRAP: Never add «de» after entre!', 'trap'),
  w(T_SPACE, 'al fondo de', 'at the far end / back of', 'La librería está al fondo de la calle.', 'The bookshop is at the end of the street.', undefined, 'phrase'),
  w(T_SPACE, 'del (de + el)', 'of the / from the (contraction)', 'A la derecha del estudio.', 'To the right of the study.', 'Mandatory contraction! Only with masc. sg. «el».', 'trap'),
  w(T_SPACE, 'al (a + el)', 'to the (contraction)', 'Está al lado de la habitación.', 'It is next to the room.', 'Mandatory contraction! Only with masc. sg. «el».', 'trap'),
  w(T_SPACE, 'la ubicación / la localización', 'location / placement', 'Expresiones de localización.', 'Location expressions.'),
  w(T_SPACE, 'ubicar / situar / localizar', 'to locate / place', 'El verbo estar sirve para situar objetos.', 'The verb estar is used to locate objects.', undefined, 'verb'),
  w(T_SPACE, '¿dónde?', 'where?', '¿Dónde está Maribel?', 'Where is Maribel?', 'Mandatory accent in questions!'),

  /* ---------------- Existence, quantity & intensifiers ---------------- */
  w(T_QTY, 'hay / no hay', 'there is, there are / there isn’t, aren’t', 'No hay restaurantes japoneses.', 'There are no Japanese restaurants.', 'Invariable; no article after «no hay»!', 'trap'),
  w(T_QTY, 'estar', 'to be (location / state)', 'Las plantas están en la terraza.', 'The plants are on the terrace.', 'estoy, estás, está, estamos, estáis, están.', 'verb'),
  w(T_QTY, 'mucho / mucha / muchos / muchas', 'a lot of / much / many (+ noun)', 'Hay mucha gente y muchos bancos.', 'There are many people and many benches.', 'Agrees in gender & number with the noun!', 'trap'),
  w(T_QTY, 'poco / poca / pocos / pocas', 'little / few (+ noun)', 'Hay pocas personas.', 'There are few people.', 'Agrees with the noun.', 'trap'),
  w(T_QTY, 'muy', 'very (+ adjective)', 'Son muy pequeñas. Es muy alto.', 'They are very small. It is very tall.', 'INVARIABLE! Never use «muy» before a noun.', 'trap'),
  w(T_QTY, 'poco (+ adjetivo)', 'not very (+ adjective)', 'El barrio es poco tranquilo.', 'The neighborhood is not very quiet.', 'INVARIABLE before an adjective!', 'trap'),
  w(T_QTY, 'la gente', 'people', 'Hay mucha gente en el centro.', 'There are a lot of people downtown.', 'Grammatically SINGULAR feminine (mucha gente)!', 'trap'),
  w(T_QTY, 'la cantidad', 'quantity / amount', 'Expresar la cantidad.', 'To express quantity.'),
  w(T_QTY, 'la existencia', 'existence', 'Hablar de la existencia de algo.', 'To talk about the existence of something.'),
  w(T_QTY, '¿cuántos? / ¿cuántas?', 'how many?', '¿Cuántas farmacias hay en tu calle?', 'How many pharmacies are there on your street?'),
  w(T_QTY, 'solo', 'only', 'Solo hay un vecino por planta.', 'There is only one neighbor per floor.'),
  w(T_QTY, 'de todo', 'a bit of everything / everything', 'En mi calle hay de todo.', 'On my street there is everything.', undefined, 'phrase'),
  w(T_QTY, 'alto / alta', 'tall / high', 'El edificio es muy alto.', 'The building is very tall.'),
  w(T_QTY, 'pequeño / pequeña', 'small', 'Las casas son muy pequeñas.', 'The houses are very small.'),
  w(T_QTY, 'tranquilo / tranquila', 'quiet / calm', 'El barrio es poco tranquilo.', 'The neighborhood is not very quiet.'),

  /* ---------------- Diphthongs & minimal pairs ---------------- */
  w(T_DIPH, 'la vocal / el diptongo', 'vowel / diphthong', 'Siempre debes pronunciar las dos vocales del diptongo.', 'You must always pronounce both vowels of a diphthong.'),
  w(T_DIPH, 'bailar · peine · oigo', 'to dance · comb · I hear', 'Diptongos AI, EI, OI.', 'Diphthongs AI, EI, OI.', 'Falling diphthongs (strong + weak vowel).'),
  w(T_DIPH, 'Aurora · Europa · estadounidense', 'Aurora · Europe · American', 'Diptongos AU, EU, OU.', 'Diphthongs AU, EU, OU.', 'Falling diphthongs.'),
  w(T_DIPH, 'magia · hielo · Mario', 'magic · ice · Mario', 'Diptongos IA, IE, IO.', 'Diphthongs IA, IE, IO.', 'Rising diphthongs (weak + strong vowel).'),
  w(T_DIPH, 'guapo · huevo · monstruo', 'handsome · egg · monster', 'Diptongos UA, UE, UO.', 'Diphthongs UA, UE, UO.', 'Rising diphthongs.'),
  w(T_DIPH, 'cuidar · ciudad', 'to take care of · city', 'Diptongos UI, IU.', 'Diphthongs UI, IU.', 'Weak + weak diphthongs.'),
  w(T_DIPH, 'vida / viuda', 'life / widow', 'Sin diptongo: vida. Con diptongo: viuda.', 'Without vs. with diphthong.', 'Minimal pair (p. 47).'),
  w(T_DIPH, 'huevo / hubo', 'egg / there was', 'Huevo (diphthong ue) vs. hubo (u).', 'Egg vs. there was.', 'Minimal pair (p. 47).'),
  w(T_DIPH, 'mido / miedo', 'I measure / fear', 'Mido (i) vs. miedo (ie).', 'I measure vs. fear.', 'Minimal pair (p. 47).'),
  w(T_DIPH, 'piano / pino', 'piano / pine tree', 'Piano (ia) vs. pino (i).', 'Piano vs. pine tree.', 'Minimal pair (p. 47).'),
  w(T_DIPH, 'luego / Lugo', 'then, later / Lugo (city)', 'Luego (ue) vs. Lugo (u).', 'Later vs. Lugo.', 'Minimal pair (p. 47).'),
  w(T_DIPH, 'lavo / labio', 'I wash / lip', 'Lavo (a) vs. labio (io).', 'I wash vs. lip.', 'Minimal pair (p. 47).'),

  /* ---------------- Unit 4 verbs ---------------- */
  w(T_VERBS, 'parecerse a', 'to look like / be similar to', 'Mi calle se parece más a la de María.', 'My street is more like María’s.', undefined, 'verb'),
  w(T_VERBS, 'explicar', 'to explain', 'La profesora explica la diferencia.', 'The teacher explains the difference.', undefined, 'verb'),
  w(T_VERBS, 'entender / comprender', 'to understand', 'Las alumnas no entienden bien.', 'The students don’t understand well.', 'entender changes e→ie (entiendo).', 'verb'),
  w(T_VERBS, 'enviar', 'to send', 'Envía fotos de su casa a la revista.', 'She sends photos of her house to the magazine.', undefined, 'verb'),
  w(T_VERBS, 'creer', 'to believe / think', 'Yo creo que la mejor habitación es la cocina.', 'I think the best room is the kitchen.', undefined, 'verb'),
  w(T_VERBS, 'colocar', 'to place / put', '¿Dónde colocas el microondas?', 'Where do you put the microwave?', undefined, 'verb'),
  w(T_VERBS, 'adivinar', 'to guess', 'Deben adivinar de qué objeto se trata.', 'They must guess which object it is.', undefined, 'verb'),
  w(T_VERBS, 'contestar', 'to answer / reply', 'Solo puedes contestar sí o no.', 'You can only answer yes or no.', undefined, 'verb'),
  w(T_VERBS, 'vender', 'to sell', 'Se vende un piso de 70 m².', 'A 70 m² flat is for sale.', undefined, 'verb'),
  w(T_VERBS, 'ofrecer', 'to offer', 'Ofrece instalaciones deportivas.', 'It offers sports facilities.', undefined, 'verb'),
  w(T_VERBS, 'mezclarse', 'to mix / mingle', 'Se mezclan personas de diferentes provincias.', 'People from different provinces mingle.', undefined, 'verb'),
  w(T_VERBS, 'graduar', 'to grade / express degree of', 'Mucho y poco gradúan la cantidad.', 'Mucho and poco express degrees of quantity.', undefined, 'verb'),
  w(T_VERBS, 'encargarse de', 'to be in charge of', 'Cada uno se encarga de un aspecto.', 'Each person takes charge of one aspect.', undefined, 'verb'),
  w(T_VERBS, 'colgar', 'to hang up / display', 'Colgad el póster en la clase.', 'Hang the poster up in class.', undefined, 'verb'),
  w(T_VERBS, 'justificar', 'to justify / give a reason', 'Justifica tu elección.', 'Justify your choice.', undefined, 'verb'),
  w(T_VERBS, 'mejorar', 'to improve', 'Mejorar el aprendizaje del léxico.', 'To improve vocabulary learning.', undefined, 'verb'),

  /* ---------------- Grammar & instructions ---------------- */
  w(T_INSTR, 'el artículo indeterminado', 'indefinite article (un, una, unos, unas)', 'Un hotel, una librería, unos restaurantes.', 'A hotel, a bookshop, some restaurants.'),
  w(T_INSTR, 'el artículo contracto', 'contracted article (del, al)', 'Del y al son artículos contractos.', 'Del and al are contracted articles.'),
  w(T_INSTR, 'el marcador espacial', 'spatial marker / location phrase', '«Encima de» es un marcador espacial.', '“On top of” is a spatial marker.'),
  w(T_INSTR, 'el lector / la lectora', 'reader', 'La casa de los lectores.', 'The readers’ home.'),
  w(T_INSTR, 'la revista', 'magazine', 'La revista Mi casa.', 'The magazine Mi casa.'),
  w(T_INSTR, 'la pareja', 'couple / pair', 'Nieves y Javi son una pareja joven.', 'Nieves and Javi are a young couple.'),
  w(T_INSTR, 'la diferencia', 'difference', 'La diferencia entre el y un.', 'The difference between el and un.'),
  w(T_INSTR, 'desaparecer', 'to disappear', 'A veces desaparece el artículo.', 'Sometimes the article disappears.', undefined, 'verb'),
  w(T_INSTR, 'especificar', 'to specify', 'Cuando no queremos especificar.', 'When we don’t want to specify.', undefined, 'verb'),
  w(T_INSTR, 'la característica', 'feature / characteristic', '¿Qué características tiene tu casa ideal?', 'What features does your ideal house have?'),
  w(T_INSTR, 'mayoritariamente', 'mostly / predominantly', 'La gente mayoritariamente vive en pisos.', 'People mostly live in apartments.'),
  w(T_INSTR, 'si es posible', 'if possible', 'Un ático, si es posible.', 'A penthouse, if possible.', undefined, 'phrase'),
  w(T_INSTR, 'en voz alta', 'out loud / aloud', 'Repetir las palabras nuevas en voz alta.', 'Repeat new words out loud.', undefined, 'phrase'),
  w(T_INSTR, 'la propuesta / el contexto / la audición / la opinión', 'proposal / context / audio track / opinion', 'Aprender las palabras dentro de un contexto.', 'Learn words in context.'),
];
