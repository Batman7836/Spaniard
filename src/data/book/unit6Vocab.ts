import type { FlashcardItem } from '../../types/curriculum';

/**
 * Unit 6 (¿Dónde vamos?) — complete word list from textbook pages 58–67,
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
    id: `u6-v-${String(counter).padStart(3, '0')}`,
    unit: 6,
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

const T_TRANSIT = 'Public transit & vehicles';
const T_ADJ = 'Transport adjectives & comparatives';
const T_PAY = 'Prices, payments & forms';
const T_VAC = 'Vacations, activities & travel items';
const T_DEST = 'Spanish destinations & gastronomy';
const T_DIR = 'Directions & Santiago de Chile';
const T_VERBS = 'Core Unit 6 verbs';
const T_Q = 'Questions, intonation & por qué';
const T_STRAT = 'Reading strategies & instructions';

export const unit6Vocab: FlashcardItem[] = [
  /* ---------------- Public transit & vehicles ---------------- */
  w(T_TRANSIT, 'el medio de transporte', 'means of transport', 'El avión es el mejor medio de transporte.', 'The airplane is the best means of transport.'),
  w(T_TRANSIT, 'el metro', 'subway / metro', 'Lo mejor es coger el metro en Plaza Cataluña.', 'The best thing is to take the metro at Plaza Cataluña.'),
  w(T_TRANSIT, 'la línea roja', 'red line (metro)', 'Coge la línea roja, dirección Hospital de Bellvitge.', 'Take the red line toward Hospital de Bellvitge.'),
  w(T_TRANSIT, 'la parada', 'stop (metro / bus)', 'Son cuatro paradas.', 'It is four stops.'),
  w(T_TRANSIT, 'el billete sencillo', 'single / one-way ticket', 'El billete sencillo son dos euros.', 'A single ticket is two euros.'),
  w(T_TRANSIT, 'el T-10', '10-trip transit pass (Barcelona)', 'El T-10 cuesta nueve euros con veinticinco.', 'The T-10 costs 9.25 euros.', 'Allows 10 trips in Barcelona.', 'culture'),
  w(T_TRANSIT, 'el viaje', 'trip / journey', 'Puedes hacer diez viajes.', 'You can make ten trips.'),
  w(T_TRANSIT, 'el avión', 'airplane', 'Ir en avión es muy rápido.', 'Going by plane is very fast.', 'Plural: los aviones (drops accent).'),
  w(T_TRANSIT, 'el tren', 'train', 'Voy en tren.', 'I go by train.'),
  w(T_TRANSIT, 'el tren ligero', 'light rail / tram (MX)', 'En México D.F. hay tren ligero.', 'In Mexico City there is a light rail.'),
  w(T_TRANSIT, 'el coche', 'car', 'Ir en coche.', 'To go by car.'),
  w(T_TRANSIT, 'la bicicleta', 'bicycle / bike', 'Voy al hospital en bicicleta.', 'I go to the hospital by bike.'),
  w(T_TRANSIT, 'ir a pie / ir a caballo', 'to go on foot / on horseback', 'Voy a la escuela a pie.', 'I walk to school.', 'TRAP: Uses «a», NEVER «en»!', 'trap'),
  w(T_TRANSIT, 'el autobús', 'bus', 'Todos los días tomo varios autobuses.', 'Every day I take several buses.', 'Plural: los autobuses (drops accent).'),
  w(T_TRANSIT, 'el metrobús / trolebús / microbús / camión (MX)', 'BRT / trolleybus / minibus / bus (Mexico)', 'En México D.F. llaman camiones a los autobuses.', 'In Mexico City buses are called camiones.', 'Mexican transit terms.', 'culture'),
  w(T_TRANSIT, 'el ecobús', 'eco-friendly low-emission bus', 'El ecobús es un transporte menos contaminante.', 'The ecobús is a less polluting transport.', 'Also: Programa Atenea (pink women-only buses).', 'culture'),
  w(T_TRANSIT, 'Bicing', 'Barcelona public bike-share system', 'La tarifa anual de Bicing cuesta 29,66 euros.', 'The annual Bicing fee is 29.66 euros.', 'www.bicing.cat', 'culture'),
  w(T_TRANSIT, 'el aparcamiento público', 'public parking lot', 'Cerca de los aparcamientos públicos.', 'Near public parking lots.'),
  w(T_TRANSIT, 'el traslado', 'transfer / commute / trip', 'Instrucciones para traslados en transporte.', 'Instructions for transit transfers.'),

  /* ---------------- Transport adjectives & comparatives ---------------- */
  w(T_ADJ, 'ecológico / ecológica', 'eco-friendly', 'La bicicleta es ecológica.', 'The bicycle is eco-friendly.'),
  w(T_ADJ, 'rápido / rápida', 'fast / quick', 'El metro es rápido.', 'The metro is fast.'),
  w(T_ADJ, 'lento / lenta', 'slow', 'El tráfico es lento.', 'Traffic is slow.'),
  w(T_ADJ, 'limpio / limpia', 'clean', 'Un transporte limpio.', 'A clean mode of transport.'),
  w(T_ADJ, 'caro / cara', 'expensive', 'El taxi es caro.', 'Taxis are expensive.'),
  w(T_ADJ, 'peligroso / peligrosa', 'dangerous', 'Es peligroso ir sin casco.', 'It is dangerous to go without a helmet.'),
  w(T_ADJ, 'divertido / divertida', 'fun / enjoyable', 'Viajar en tren es divertido.', 'Traveling by train is fun.'),
  w(T_ADJ, 'cansado / cansada', 'tiring / tired', 'Ir a pie lejos es cansado.', 'Walking far is tiring.'),
  w(T_ADJ, 'práctico / práctica', 'practical', 'El metro es muy práctico.', 'The metro is very practical.'),
  w(T_ADJ, 'interesante', 'interesting', 'Un viaje interesante.', 'An interesting trip.', 'Invariable in gender (-e).'),
  w(T_ADJ, 'seguro / segura', 'safe / secure', 'El avión es rápido, cómodo y seguro.', 'The plane is fast, comfortable, and safe.'),
  w(T_ADJ, 'cómodo / cómoda', 'comfortable', 'El tren es muy cómodo.', 'The train is very comfortable.'),
  w(T_ADJ, 'económico / económica', 'economical / budget-friendly', 'Bicing es bastante económico.', 'Bicing is quite economical.'),
  w(T_ADJ, 'puntual', 'punctual / on time', 'El tren es puntual.', 'The train is on time.', 'Invariable in gender.'),
  w(T_ADJ, 'contaminante', 'polluting', 'El coche es contaminante.', 'Cars are polluting.', 'Invariable in gender (-e).'),
  w(T_ADJ, 'barato / barata', 'cheap / inexpensive', 'El billete es barato.', 'The ticket is cheap.'),
  w(T_ADJ, 'mejor / mejores', 'better / best', 'Es el mejor medio de transporte.', 'It is the best means of transport.', 'TRAP: NEVER say «más bueno»!', 'trap'),
  w(T_ADJ, 'peor / peores', 'worse / worst', 'Es el peor medio de transporte.', 'It is the worst means of transport.', 'TRAP: NEVER say «más malo»!', 'trap'),
  w(T_ADJ, 'la ventaja / el inconveniente', 'advantage / disadvantage', 'Hablad de las ventajas e inconvenientes.', 'Talk about the pros and cons.'),

  /* ---------------- Prices, payments & forms ---------------- */
  w(T_PAY, 'costar (cuesta / cuestan)', 'to cost', '¿Sabes cuánto cuesta el billete?', 'Do you know how much the ticket costs?', 'Stem change o→ue: cuesta (sg.), cuestan (pl.).', 'verb'),
  w(T_PAY, '¿cuánto cuesta?', 'how much does it cost?', '¿Cuánto cuesta el T-10? — Cuesta 9,25 €.', 'How much is the T-10? — €9.25.', undefined, 'phrase'),
  w(T_PAY, 'la tarifa (anual)', '(annual) fee / fare / rate', 'La tarifa es anual y cuesta 29,66 euros.', 'The fee is annual and costs €29.66.'),
  w(T_PAY, 'pagar', 'to pay', '¿Cómo se paga: en efectivo o con tarjeta?', 'How do you pay: cash or card?', undefined, 'verb'),
  w(T_PAY, 'en efectivo', 'in cash', 'No se paga en efectivo.', 'You don’t pay in cash.', undefined, 'phrase'),
  w(T_PAY, 'con tarjeta de crédito', 'by credit card', 'Se paga con tarjeta de crédito.', 'You pay by credit card.', undefined, 'phrase'),
  w(T_PAY, 'gratis', 'free (of charge)', 'Son gratis para las mujeres embarazadas.', 'They are free for pregnant women.'),
  w(T_PAY, 'solicitar', 'to apply for / request', 'Voy a solicitar la tarjeta.', 'I’m going to apply for the card.', undefined, 'verb'),
  w(T_PAY, 'abonarse', 'to subscribe / get a pass', 'Formulario para abonarse a un transporte.', 'Form to subscribe to a transport pass.', undefined, 'verb'),
  w(T_PAY, 'el formulario de registro', 'registration form', 'Rellena el formulario de registro.', 'Fill out the registration form.'),
  w(T_PAY, 'rellenar', 'to fill in / complete (a form)', 'Usted rellena el formulario en la web.', 'You fill out the form on the website.', undefined, 'verb'),
  w(T_PAY, 'el nombre de usuario', 'username', 'Nombre de usuario: Jcarlos.', 'Username: Jcarlos.'),
  w(T_PAY, 'la contraseña', 'password', 'Repita contraseña.', 'Repeat password.'),
  w(T_PAY, 'el sexo', 'sex / gender', 'Sexo: hombre.', 'Sex: male.'),
  w(T_PAY, 'el DNI / el NIE', 'Spanish National ID / Foreigner Resident ID', 'DNI = Documento Nacional de Identidad; NIE = Número de Identidad Extranjero.', 'Official ID numbers in Spain.', undefined, 'culture'),
  w(T_PAY, 'el permiso de residencia', 'residence permit', 'Personas de otro país con permiso de residencia.', 'Foreigners with a residence permit.'),
  w(T_PAY, 'la fecha de nacimiento', 'date of birth', 'Fecha de nacimiento: 05/06/1974.', 'Date of birth: June 5, 1974.'),
  w(T_PAY, 'el código postal', 'postal code / ZIP code', 'Código postal: 08014.', 'Postal code: 08014.'),
  w(T_PAY, 'el teléfono de contacto', 'contact phone number', 'Teléfono de contacto: 93.221.31.29.', 'Contact phone: 93.221.31.29.'),
  w(T_PAY, 'la página web', 'website / web page', '¿Cuál es la página web? — Es www.bicing.cat.', 'What’s the website? — www.bicing.cat.'),
  w(T_PAY, 'las indicaciones', 'instructions / directions', 'Usted solo debe seguir las indicaciones.', 'You just have to follow the instructions.'),
  w(T_PAY, 'la mujer embarazada', 'pregnant woman', 'Gratis para mujeres embarazadas.', 'Free for pregnant women.'),
  w(T_PAY, 'la tercera edad', 'senior citizens / elderly', 'Las mujeres de la tercera edad.', 'Senior women.', undefined, 'phrase'),

  /* ---------------- Vacations, activities & travel items ---------------- */
  w(T_VAC, 'las vacaciones', 'vacation / holidays', '¡Llegan las vacaciones!', 'Vacation is here!', 'Usually plural in Spanish.'),
  w(T_VAC, 'el destino', 'destination', 'Tu destino es Málaga.', 'Your destination is Málaga.'),
  w(T_VAC, 'el folleto turístico', 'tourist brochure', 'Lee estos tres folletos turísticos.', 'Read these three tourist brochures.'),
  w(T_VAC, 'practicar submarinismo', 'to go scuba diving', 'Cabo de Gata ofrece submarinismo.', 'Cabo de Gata offers scuba diving.', undefined, 'phrase'),
  w(T_VAC, 'el fondo marino', 'seabed / ocean floor', 'Explorar su maravilloso fondo marino.', 'Explore its wonderful seabed.'),
  w(T_VAC, 'ir a conciertos', 'to go to concerts', 'Fran quiere ir a conciertos.', 'Fran wants to go to concerts.', undefined, 'phrase'),
  w(T_VAC, 'salir de noche', 'to go out at night', 'Le gusta salir de noche.', 'He likes going out at night.', undefined, 'phrase'),
  w(T_VAC, 'pasear por las calles', 'to stroll through the streets', 'Pasear por las calles del barrio viejo.', 'Stroll through the streets of the old town.', undefined, 'phrase'),
  w(T_VAC, 'conocer a mucha gente', 'to meet lots of people', 'Quiere conocer a mucha gente.', 'He wants to meet lots of people.', undefined, 'phrase'),
  w(T_VAC, 'el parque natural', 'nature park / reserve', 'Ver un parque natural.', 'To see a nature park.'),
  w(T_VAC, 'estar en contacto con la naturaleza', 'to be in touch with nature', 'Prefiere estar en contacto con la naturaleza.', 'She prefers being in touch with nature.', undefined, 'phrase'),
  w(T_VAC, 'la cala (de fina arena)', 'cove (of fine sand)', '¿Prefieres las playas grandes o las calas?', 'Do you prefer big beaches or coves?'),
  w(T_VAC, 'bañarse', 'to swim / bathe', 'Donde bañarte y disfrutar del aire libre.', 'Where you can swim and enjoy the outdoors.', undefined, 'verb'),
  w(T_VAC, 'el aire libre', 'open air / outdoors', 'Disfrutar del aire libre.', 'To enjoy the outdoors.', undefined, 'phrase'),
  w(T_VAC, 'el turismo cultural', 'cultural tourism', 'Si prefieres un turismo más cultural…', 'If you prefer more cultural tourism…'),
  w(T_VAC, 'el museo', 'museum', 'El museo Picasso de Málaga.', 'The Picasso Museum in Málaga.'),
  w(T_VAC, 'el descanso', 'rest / relaxation', 'Unos días de descanso.', 'A few days of rest.'),
  w(T_VAC, 'el ocio / el tiempo libre', 'leisure / free time', 'Muchas posibilidades de ocio y tiempo libre.', 'Many options for leisure and free time.'),
  w(T_VAC, 'el paisaje', 'landscape / scenery', 'El paisaje del norte de España.', 'The scenery of northern Spain.'),
  w(T_VAC, 'el espectáculo', 'show / performance', 'Un espectáculo de flamenco.', 'A flamenco show.'),
  w(T_VAC, 'el pasaporte', 'passport', 'Necesito el pasaporte para viajar.', 'I need my passport to travel.'),
  w(T_VAC, 'el dinero', 'money', 'No tengo mucho dinero.', 'I don’t have much money.'),
  w(T_VAC, 'la maleta', 'suitcase', 'Necesita una maleta grande.', 'She needs a big suitcase.'),
  w(T_VAC, 'el GPS', 'GPS navigator', 'Llevo el GPS en el coche.', 'I have the GPS in the car.'),
  w(T_VAC, 'la toalla', 'towel', 'Una toalla para la playa.', 'A towel for the beach.'),
  w(T_VAC, 'la guía de viajes', 'travel guidebook', 'Necesito una guía de viajes.', 'I need a travel guide.', 'Feminine = guidebook (el guía = tour guide person).'),
  w(T_VAC, 'el sombrero', 'hat (with brim)', 'Un sombrero para el sol.', 'A hat for the sun.'),
  w(T_VAC, 'el lugar de vacaciones', 'vacation spot / destination', 'Seleccionad un lugar de vacaciones.', 'Choose a vacation spot.'),
  w(T_VAC, 'los locales de ocio', 'entertainment venues / nightlife spots', 'Voy a los locales de ocio en metro.', 'I go to nightlife venues by metro.'),

  /* ---------------- Spanish destinations & gastronomy ---------------- */
  w(T_DEST, 'Cabo de Gata', 'natural park & coast in Almería, Spain', 'En Cabo de Gata hay calas de fina arena.', 'In Cabo de Gata there are fine-sand coves.', undefined, 'culture'),
  w(T_DEST, 'Málaga (La Malagueta, La Caleta)', 'Mediterranean city & beaches in Andalusia', 'Málaga es la alegría del Mediterráneo.', 'Málaga is the joy of the Mediterranean.', undefined, 'culture'),
  w(T_DEST, 'la corrida de toros', 'bullfight', 'Una corrida de toros.', 'A bullfight.'),
  w(T_DEST, 'el flamenco', 'flamenco (music & dance)', 'Un espectáculo de flamenco.', 'A flamenco show.'),
  w(T_DEST, 'la gastronomía', 'gastronomy / local cuisine', 'Disfrutar de su gastronomía.', 'To enjoy its cuisine.'),
  w(T_DEST, 'el pescadito frito', 'fried small fish (Málaga specialty)', 'Probar el pescadito frito.', 'To try fried small fish.', undefined, 'culture'),
  w(T_DEST, 'la cazuela de fideos', 'noodle stew / casserole', 'La cazuela de fideos malagueña.', 'Málaga noodle stew.', undefined, 'culture'),
  w(T_DEST, 'el gazpacho', 'cold tomato & vegetable soup', 'El gazpacho andaluz.', 'Andalusian gazpacho.', undefined, 'culture'),
  w(T_DEST, 'el vino tinto', 'red wine', 'Sus famosos vinos tintos.', 'Its famous red wines.'),
  w(T_DEST, 'San Sebastián (La Concha)', 'coastal city & beach in the Basque Country', 'La playa de La Concha es muy famosa.', 'La Concha beach is very famous.', undefined, 'culture'),
  w(T_DEST, 'el Festival de Cine / de Jazz', 'Film Festival / Jazz Festival', 'El Festival Internacional de Cine de San Sebastián.', 'San Sebastián International Film Festival.', undefined, 'culture'),
  w(T_DEST, 'el barrio viejo', 'old town / historic quarter', 'Ven al barrio viejo de la ciudad.', 'Come to the old town of the city.'),
  w(T_DEST, 'los pintxos', 'Basque bar snacks / small bites', 'Disfruta en sus bares de los famosos pintxos.', 'Enjoy the famous pintxos in its bars.', undefined, 'culture'),
  w(T_DEST, 'la buena mesa', 'fine food / good dining', 'Te gusta la buena mesa.', 'You love good food.', undefined, 'phrase'),
  w(T_DEST, 'a orillas del mar', 'on the shores of the sea / by the sea', 'Una ciudad a orillas del mar Mediterráneo.', 'A city on the Mediterranean coast.', undefined, 'phrase'),

  /* ---------------- Directions & Santiago de Chile ---------------- */
  w(T_DIR, 'el plano', 'city map / street plan', 'Volved al plano del centro de Santiago.', 'Go back to the street map of downtown Santiago.'),
  w(T_DIR, 'el recorrido', 'route / itinerary', 'Señala en el mapa el recorrido.', 'Mark the route on the map.'),
  w(T_DIR, 'la dirección', 'direction / address', 'Dirección Hospital de Bellvitge.', 'Toward Hospital de Bellvitge.'),
  w(T_DIR, 'Oiga / Oye, por favor', 'Excuse me (formal usted / informal tú)', 'Oiga, por favor, ¿dónde está el Palacio de la Moneda?', 'Excuse me, where is La Moneda Palace?', 'Oiga = usted; Oye = tú.', 'phrase'),
  w(T_DIR, 'seguir todo recto (siga / sigue)', 'to go straight ahead', 'Siga todo recto dos cuadras.', 'Go straight ahead two blocks.', 'siga (usted) / sigue (tú).', 'phrase'),
  w(T_DIR, 'girar a la derecha / a la izquierda (gire / gira)', 'to turn right / left', 'Gire a la izquierda.', 'Turn left.', 'gire (usted) / gira (tú).', 'phrase'),
  w(T_DIR, 'cruzar (cruce / cruza)', 'to cross', 'Cruce la plaza.', 'Cross the square.', 'cruce (usted) / cruza (tú).', 'verb'),
  w(T_DIR, 'coger (el metro)', 'to take / catch (the metro — Spain)', 'Coge la línea roja.', 'Take the red line.', 'In LatAm, use «tomar» instead of «coger».', 'verb'),
  w(T_DIR, 'Perdón', 'Excuse me / Sorry', 'Perdón, ¿cómo puedo ir a Plaza de España?', 'Excuse me, how can I get to Plaza de España?', undefined, 'phrase'),
  w(T_DIR, 'la ayuda', 'help / assistance', '¡Muchas gracias por tu ayuda!', 'Thank you so much for your help!'),
  w(T_DIR, '¡Muchas gracias! / ¡De nada!', 'Thank you very much! / You’re welcome!', '¡Muchas gracias por la información! — De nada.', 'Thanks for the info! — You’re welcome!', undefined, 'phrase'),
  w(T_DIR, 'la cordillera de los Andes', 'Andes mountain range', 'Entre la cordillera de los Andes y el océano Pacífico.', 'Between the Andes and the Pacific Ocean.'),
  w(T_DIR, 'el océano Pacífico', 'Pacific Ocean', 'Cerca del océano Pacífico.', 'Near the Pacific Ocean.'),
  w(T_DIR, 'la población', 'population', 'Población: más de cinco millones.', 'Population: over five million.'),
  w(T_DIR, 'la catedral / el palacio / el monumento nacional', 'cathedral / palace / national monument', 'La Catedral Metropolitana y el Palacio de la Moneda.', 'The Metropolitan Cathedral and La Moneda Palace.'),
  w(T_DIR, 'el río / la montaña', 'river / mountain', 'El río Mapocho cruza toda la ciudad.', 'The Mapocho River crosses the whole city.'),
  w(T_DIR, 'harto / harta (Chile)', 'a lot / too much (Chilean Spanish)', 'En Santiago hay harta gente.', 'In Santiago there are lots of people.', 'Chilean equivalent of mucho/demasiado.', 'culture'),
  w(T_DIR, 'la cuadra (Chile/LatAm)', 'city block (calle o manzana)', 'Está a tres cuadras.', 'It is three blocks away.', undefined, 'culture'),

  /* ---------------- Core Unit 6 verbs ---------------- */
  w(T_VERBS, 'ir', 'to go', 'Voy al trabajo esta tarde.', 'I’m going to work this afternoon.', 'voy, vas, va, vamos, vais, van.', 'verb'),
  w(T_VERBS, 'querer', 'to want / love', 'Quiero un lugar tranquilo.', 'I want a quiet place.', 'e→ie: quiero, quieres, quiere, queremos, queréis, quieren.', 'verb'),
  w(T_VERBS, 'preferir', 'to prefer', '¿Prefieres las playas o las calas?', 'Do you prefer beaches or coves?', 'e→ie: prefiero, prefieres, prefiere, preferimos, preferís, prefieren.', 'verb'),
  w(T_VERBS, 'necesitar', 'to need', 'Necesita una maleta grande.', 'She needs a big suitcase.', 'Regular -ar + infinitive or noun (no «de»!).', 'verb'),
  w(T_VERBS, 'poder', 'to be able to / can', '¿Cómo puedo ir desde aquí?', 'How can I get from here?', 'Stem change o→ue: puedo, puedes, puede.', 'verb'),
  w(T_VERBS, 'saber', 'to know (a fact / how to)', '¿Sabes cuánto cuesta el billete?', 'Do you know how much the ticket costs?', 'Irregular yo: sé.', 'verb'),
  w(T_VERBS, 'comprar', 'to buy', 'Lo mejor es comprar el T-10.', 'The best thing is to buy the T-10.', undefined, 'verb'),
  w(T_VERBS, 'desplazarse', 'to get around / commute', '¿Cómo te desplazas?', 'How do you get around?', undefined, 'verb'),
  w(T_VERBS, 'despedirse', 'to say goodbye', 'Me despido ya, que me voy al hospital.', 'I’ll say bye now, I’m heading to the hospital.', undefined, 'verb'),
  w(T_VERBS, 'permitir', 'to allow / permit', 'Permite ir por la ciudad en bicicleta.', 'It lets you go around the city by bike.', undefined, 'verb'),
  w(T_VERBS, 'contaminar', 'to pollute', 'Bicing no contamina.', 'Bicing doesn’t pollute.', undefined, 'verb'),
  w(T_VERBS, 'disfrutar (de)', 'to enjoy', 'Disfruta de tus vacaciones.', 'Enjoy your vacation.', undefined, 'verb'),
  w(T_VERBS, 'explorar', 'to explore', 'Explorar el fondo marino.', 'To explore the seabed.', undefined, 'verb'),
  w(T_VERBS, 'probar', 'to try / taste', 'Puedes probar platos ricos.', 'You can try delicious dishes.', 'Stem change o→ue (prueba).', 'verb'),
  w(T_VERBS, 'ofrecer / informar / recomendar / visitar', 'to offer / inform / recommend / visit', 'La ciudad ofrece muchos museos.', 'The city offers many museums.', undefined, 'verb'),

  /* ---------------- Questions, intonation & por qué ---------------- */
  w(T_Q, '¿por qué?', 'why? (question)', '¿Por qué vas en metro?', 'Why do you go by metro?', 'TRAP: 2 words + tilde on é!', 'trap'),
  w(T_Q, 'porque', 'because (answer)', 'Porque es más rápido.', 'Because it is faster.', 'TRAP: 1 word, NO tilde, stress on o!', 'trap'),
  w(T_Q, '¿adónde? / ¿dónde?', 'where (to)? / where?', '¿Adónde vais de vacaciones?', 'Where are you going on vacation?'),
  w(T_Q, 'la entonación', 'intonation', 'La entonación enunciativa e interrogativa.', 'Declarative and interrogative intonation.'),
  w(T_Q, 'enunciativa / interrogativa', 'declarative / interrogative (question)', '¿Quieres algo? es interrogativa.', '“Do you want something?” is a question.'),
  w(T_Q, 'ascendente / descendente', 'rising / falling (intonation)', 'Entonación ascendente en preguntas de sí/no.', 'Rising intonation in yes/no questions.'),
  w(T_Q, 'el disparate', 'nonsense / silly sentence', 'Vamos a jugar a los disparates.', 'Let’s play the silly-answers game.'),
  w(T_Q, '¡Qué curioso! / ahora mismo', 'How interesting! / right now', 'Ahora mismo voy a solicitar la tarjeta.', 'I’ll apply for the card right now.', undefined, 'phrase'),

  /* ---------------- Reading strategies & instructions ---------------- */
  w(T_STRAT, 'la palabra clave', 'keyword', 'Es la palabra imprescindible para comprender.', 'It is the essential word for understanding.'),
  w(T_STRAT, 'imprescindible / el párrafo / la familia de palabras', 'essential / paragraph / word family', 'Aparcar → aparcamiento.', 'To park → parking lot.'),
  w(T_STRAT, 'el contexto / la similitud / la ficha informativa', 'context / similarity / fact sheet', 'Elabora una ficha informativa sobre tu ciudad.', 'Make a fact sheet about your city.'),
  w(T_STRAT, 'ordenar / seleccionar / argumentar / asimilar / la portadilla', 'to order / select / argue / absorb / unit opener page', 'Ordena los diálogos.', 'Put the dialogues in order.'),
  w(T_STRAT, 'la idea general / un abrazo / un beso', 'main idea / a hug / a kiss (email closings)', 'Un abrazo, Ana. / Un beso, Juan Carlos.', 'Hugs, Ana. / Kisses, Juan Carlos.', undefined, 'phrase'),
];
