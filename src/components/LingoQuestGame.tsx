import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Crown,
  Flame,
  Heart,
  Play,
  RotateCcw,
  Sparkles,
  Star,
  Turtle,
  Volume2,
  X,
} from 'lucide-react';
import type { UnitData, UnitNumber } from '../types/curriculum';
import { speakSpanish, type SpanishVoicePref } from '../lib/tts';
import { playSound } from '../lib/sound';
import {
  CharacterAvatar,
  ConfettiBurst,
  LingoIllustration,
  PacoMascot,
  type AvatarId,
  type IllustrationId,
  type MascotMood,
} from './LingoGraphics';

export interface LingoQuestProgressRecord {
  stars: number;
  bestAccuracy: number;
  completions: number;
}

interface LingoQuestGameProps {
  units: UnitData[];
  completedMap: Record<string, LingoQuestProgressRecord>;
  preferredVoice: SpanishVoicePref;
  speechRate: number;
  soundEffects: boolean;
  initialUnit?: UnitNumber | 'all';
  onCompleteLesson: (params: {
    lessonId: string;
    unit: UnitNumber;
    xpEarned: number;
    stars: number;
    accuracyPct: number;
    bestCombo: number;
  }) => void;
  onExit: () => void;
}

type LessonStepKind =
  | {
      kind: 'picture-match';
      promptEs: string;
      audioText: string;
      questionLabel: string;
      choices: Array<{ labelEs: string; subEn: string; illustration: IllustrationId; correct?: boolean }>;
      explanation: string;
    }
  | {
      kind: 'dialogue-chat';
      speaker: AvatarId;
      speakerName: string;
      incomingEs: string;
      incomingEnHint: string;
      replyPrompt: string;
      options: string[];
      answer: string;
      explanation: string;
    }
  | {
      kind: 'listen-tiles';
      audioText: string;
      translationHint: string;
      correctTokens: string[];
      distractorTokens: string[];
      explanation: string;
    }
  | {
      kind: 'word-bank';
      speaker: AvatarId;
      promptEn: string;
      audioEs: string;
      correctTokens: string[];
      distractorTokens: string[];
      explanation: string;
    }
  | {
      kind: 'pair-match';
      pairs: Array<{ id: string; es: string; en: string }>;
      explanation: string;
    };

interface LessonNode {
  id: string;
  unit: UnitNumber;
  slot: 1 | 2 | 3;
  title: string;
  subtitle: string;
  icon: IllustrationId;
}

interface ChapterTheme {
  unit: UnitNumber;
  bannerBg: string;
  nodeBg: string;
  nodeBorder: string;
  ringColor: string;
  accentText: string;
  scenicLeft: IllustrationId;
  scenicRight: IllustrationId;
}

const CHAPTER_THEMES: Record<UnitNumber, ChapterTheme> = {
  1: {
    unit: 1,
    bannerBg: 'from-emerald-600 to-teal-700 border-emerald-400/40',
    nodeBg: 'bg-emerald-500 hover:bg-emerald-400',
    nodeBorder: 'border-emerald-700',
    ringColor: 'ring-emerald-400/50',
    accentText: 'text-emerald-300',
    scenicLeft: 'sun-morning',
    scenicRight: 'moon-night',
  },
  2: {
    unit: 2,
    bannerBg: 'from-sky-600 to-blue-700 border-sky-400/40',
    nodeBg: 'bg-sky-500 hover:bg-sky-400',
    nodeBorder: 'border-sky-700',
    ringColor: 'ring-sky-400/50',
    accentText: 'text-sky-300',
    scenicLeft: 'classroom-book',
    scenicRight: 'backpack',
  },
  3: {
    unit: 3,
    bannerBg: 'from-amber-500 to-orange-600 border-amber-300/50',
    nodeBg: 'bg-amber-500 hover:bg-amber-400',
    nodeBorder: 'border-amber-700',
    ringColor: 'ring-amber-400/50',
    accentText: 'text-amber-300',
    scenicLeft: 'hot-fan',
    scenicRight: 'water-thirst',
  },
  4: {
    unit: 4,
    bannerBg: 'from-violet-600 to-purple-700 border-violet-400/40',
    nodeBg: 'bg-violet-500 hover:bg-violet-400',
    nodeBorder: 'border-violet-700',
    ringColor: 'ring-violet-400/50',
    accentText: 'text-violet-300',
    scenicLeft: 'living-room',
    scenicRight: 'kitchen',
  },
  5: {
    unit: 5,
    bannerBg: 'from-pink-600 to-rose-700 border-pink-400/40',
    nodeBg: 'bg-pink-500 hover:bg-pink-400',
    nodeBorder: 'border-pink-700',
    ringColor: 'ring-pink-400/50',
    accentText: 'text-pink-300',
    scenicLeft: 'family',
    scenicRight: 'clothes-glasses',
  },
  6: {
    unit: 6,
    bannerBg: 'from-cyan-600 to-sky-700 border-cyan-400/40',
    nodeBg: 'bg-cyan-500 hover:bg-cyan-400',
    nodeBorder: 'border-cyan-700',
    ringColor: 'ring-cyan-400/50',
    accentText: 'text-cyan-300',
    scenicLeft: 'metro-train',
    scenicRight: 'beach',
  },
  7: {
    unit: 7,
    bannerBg: 'from-indigo-600 to-violet-700 border-indigo-400/40',
    nodeBg: 'bg-indigo-500 hover:bg-indigo-400',
    nodeBorder: 'border-indigo-700',
    ringColor: 'ring-indigo-400/50',
    accentText: 'text-indigo-300',
    scenicLeft: 'clock-8',
    scenicRight: 'shower',
  },
  8: {
    unit: 8,
    bannerBg: 'from-orange-600 to-red-600 border-orange-400/40',
    nodeBg: 'bg-orange-500 hover:bg-orange-400',
    nodeBorder: 'border-orange-800',
    ringColor: 'ring-orange-400/50',
    accentText: 'text-orange-300',
    scenicLeft: 'paella',
    scenicRight: 'guitar',
  },
};

interface CuratedVisualChallenge {
  picture: Extract<LessonStepKind, { kind: 'picture-match' }>;
  dialogue: Omit<Extract<LessonStepKind, { kind: 'dialogue-chat' }>, 'kind'>;
}

const CURATED_UNIT_VISUALS: Record<UnitNumber, CuratedVisualChallenge[]> = {
  1: [
    {
      picture: {
        kind: 'picture-match',
        promptEs: '¡Buenos días!',
        audioText: '¡Buenos días!',
        questionLabel: 'Tap the matching scene',
        choices: [
          { labelEs: '¡Buenos días!', subEn: 'Good morning', illustration: 'sun-morning', correct: true },
          { labelEs: '¡Buenas noches!', subEn: 'Good night', illustration: 'moon-night' },
          { labelEs: 'El libro', subEn: 'The book', illustration: 'classroom-book' },
          { labelEs: 'La playa', subEn: 'The beach', illustration: 'beach' },
        ],
        explanation: '«Día» is masculine, so we always say «¡Buenos días!» in the morning.',
      },
      dialogue: {
        speaker: 'sofia',
        speakerName: 'Sofía',
        incomingEs: '¡Hola! Me llamo Sofía. ¿Y tú? ¿Cómo te llamas?',
        incomingEnHint: 'Hi! My name is Sofía. And you? What is your name?',
        replyPrompt: 'Reply naturally in Spanish:',
        options: [
          'Hola, me llamo Mateo. ¡Encantado!',
          'Hola, me llamo es Mateo.',
          'Buenos noches, soy de español.',
          '¿Cómo se llamas usted?',
        ],
        answer: 'Hola, me llamo Mateo. ¡Encantado!',
        explanation: 'Use «Me llamo + name» (never *Me llamo es) and «¡Encantado/a!» (Nice to meet you).',
      },
    },
    {
      picture: {
        kind: 'picture-match',
        promptEs: '¡Buenas noches!',
        audioText: '¡Buenas noches!',
        questionLabel: 'Tap the matching scene',
        choices: [
          { labelEs: '¡Buenos días!', subEn: 'Good morning', illustration: 'sun-morning' },
          { labelEs: '¡Buenas noches!', subEn: 'Good evening / night', illustration: 'moon-night', correct: true },
          { labelEs: 'Tener calor', subEn: 'To be hot', illustration: 'hot-fan' },
          { labelEs: 'El cine', subEn: 'The cinema', illustration: 'cinema' },
        ],
        explanation: '«Noche» is feminine, so we always say «¡Buenas noches!» (never *buenos noches).',
      },
      dialogue: {
        speaker: 'carmen',
        speakerName: 'Sra. Carmen',
        incomingEs: 'Buenos días, ¿cómo está usted?',
        incomingEnHint: 'Good morning, how are you? (formal)',
        replyPrompt: 'Choose the polite formal reply:',
        options: [
          'Muy bien, gracias. ¿Y usted?',
          'Muy bien. ¿Y tú eres cómo?',
          'Me llamo bien, gracias.',
          'Hasta mañana, buenos días.',
        ],
        answer: 'Muy bien, gracias. ¿Y usted?',
        explanation: 'Match the formal register with «¿Y usted?» (3rd-person verb forms).',
      },
    },
  ],
  2: [
    {
      picture: {
        kind: 'picture-match',
        promptEs: 'El libro y el cuaderno',
        audioText: 'El libro y el cuaderno',
        questionLabel: 'Select the matching classroom item',
        choices: [
          { labelEs: 'El libro', subEn: 'Book & notebook', illustration: 'classroom-book', correct: true },
          { labelEs: 'La mochila', subEn: 'Backpack', illustration: 'backpack' },
          { labelEs: 'La cocina', subEn: 'Kitchen', illustration: 'kitchen' },
          { labelEs: 'El avión', subEn: 'Airplane', illustration: 'airplane' },
        ],
        explanation: 'Both «el libro» and «el cuaderno» are masculine nouns (-o) used daily in class.',
      },
      dialogue: {
        speaker: 'mateo',
        speakerName: 'Mateo',
        incomingEs: '¿A qué te dedicas?',
        incomingEnHint: 'What do you do for a living?',
        replyPrompt: 'Reply using the correct Spanish profession rule:',
        options: [
          'Soy profesora de español.',
          'Soy una profesora de español.',
          'Estoy profesora de español.',
          'Tengo profesora de español.',
        ],
        answer: 'Soy profesora de español.',
        explanation: 'In Spanish, omit the article «un/una» directly after «ser» + unmodified profession.',
      },
    },
    {
      picture: {
        kind: 'picture-match',
        promptEs: 'La mochila',
        audioText: 'La mochila',
        questionLabel: 'Select the matching classroom item',
        choices: [
          { labelEs: 'La mochila', subEn: 'Backpack', illustration: 'backpack', correct: true },
          { labelEs: 'El libro', subEn: 'Book', illustration: 'classroom-book' },
          { labelEs: 'La bicicleta', subEn: 'Bicycle', illustration: 'bicycle' },
          { labelEs: 'El dormitorio', subEn: 'Bedroom', illustration: 'bedroom' },
        ],
        explanation: '«La mochila» is feminine singular (-a) — plural: «las mochilas».',
      },
      dialogue: {
        speaker: 'sofia',
        speakerName: 'Sofía',
        incomingEs: '¿Cuál es tu libro preferido?',
        incomingEnHint: 'What is your favorite book?',
        replyPrompt: 'Answer and ask which color she prefers:',
        options: [
          'Mi libro preferido es Don Quijote. ¿Qué color prefieres?',
          'Mi libro preferido es Don Quijote. ¿Cuál color prefieres?',
          'Soy libro preferido. ¿Qué es tu color?',
          'Tengo libro preferido. ¿Quién color prefieres?',
        ],
        answer: 'Mi libro preferido es Don Quijote. ¿Qué color prefieres?',
        explanation: 'Use «¿Cuál + verbo...?» (¿Cuál es tu libro?) vs. «¿Qué + nombre...?» (¿Qué color prefieres?).',
      },
    },
  ],
  3: [
    {
      picture: {
        kind: 'picture-match',
        promptEs: 'Tengo mucho calor',
        audioText: 'Tengo mucho calor',
        questionLabel: 'Tap the matching sensation',
        choices: [
          { labelEs: 'Tener calor', subEn: 'To feel hot', illustration: 'hot-fan', correct: true },
          { labelEs: 'Tener frío', subEn: 'To feel cold', illustration: 'cold-coat' },
          { labelEs: 'Tener sed', subEn: 'To be thirsty', illustration: 'water-thirst' },
          { labelEs: 'Tener hambre', subEn: 'To be hungry', illustration: 'bread-hungry' },
        ],
        explanation: 'Physical sensations use «tener + noun» (tener calor, frío, sed, hambre, sueño) — NEVER «estar».',
      },
      dialogue: {
        speaker: 'diego',
        speakerName: 'Diego',
        incomingEs: '¿Cuántos años tienes?',
        incomingEnHint: 'How old are you?',
        replyPrompt: 'Reply naturally in Spanish:',
        options: [
          'Tengo veintidós años.',
          'Soy veintidós años.',
          'Estoy veintidós años.',
          'Hay veintidós años.',
        ],
        answer: 'Tengo veintidós años.',
        explanation: 'Age ALWAYS uses «tener» in Spanish, and remember the accent on «veintidós»!',
      },
    },
    {
      picture: {
        kind: 'picture-match',
        promptEs: 'Tengo mucha sed',
        audioText: 'Tengo mucha sed',
        questionLabel: 'Tap the matching sensation',
        choices: [
          { labelEs: 'Tener sed', subEn: 'To be thirsty', illustration: 'water-thirst', correct: true },
          { labelEs: 'Tener hambre', subEn: 'To be hungry', illustration: 'bread-hungry' },
          { labelEs: 'Tener frío', subEn: 'To be cold', illustration: 'cold-coat' },
          { labelEs: 'Tener calor', subEn: 'To be hot', illustration: 'hot-fan' },
        ],
        explanation: '«Sed» and «hambre» are feminine nouns, so say «mucha sed» and «mucha hambre».',
      },
      dialogue: {
        speaker: 'sofia',
        speakerName: 'Sofía',
        incomingEs: '¿Cuál es tu número de móvil?',
        incomingEnHint: 'What is your mobile phone number?',
        replyPrompt: 'Pick the natural Spanish response:',
        options: [
          'Es el seis, cinco, cuatro, treinta y dos, diez, cero ocho.',
          'Soy el seis, cinco, cuatro...',
          'Tengo el número es seis...',
          '¿Por qué tu número es móvil?',
        ],
        answer: 'Es el seis, cinco, cuatro, treinta y dos, diez, cero ocho.',
        explanation: 'Introduce phone numbers with «Es el...» and watch spelling of «treinta y dos» (3 words).',
      },
    },
  ],
  4: [
    {
      picture: {
        kind: 'picture-match',
        promptEs: 'La cocina',
        audioText: 'La cocina',
        questionLabel: 'Tap the matching room in the house',
        choices: [
          { labelEs: 'La cocina', subEn: 'The kitchen', illustration: 'kitchen', correct: true },
          { labelEs: 'El salón', subEn: 'The living room', illustration: 'living-room' },
          { labelEs: 'El dormitorio', subEn: 'The bedroom', illustration: 'bedroom' },
          { labelEs: 'La playa', subEn: 'The beach', illustration: 'beach' },
        ],
        explanation: 'In «la cocina» you find «la nevera, el fregadero, la lavadora y el lavavajillas».',
      },
      dialogue: {
        speaker: 'mateo',
        speakerName: 'Mateo',
        incomingEs: '¿Hay una farmacia cerca de tu casa?',
        incomingEnHint: 'Is there a pharmacy near your house?',
        replyPrompt: 'Answer using HAY (existence) then ESTAR (location):',
        options: [
          'Sí, hay una farmacia. La farmacia está al lado del banco.',
          'Sí, está una farmacia. La farmacia hay al lado de el banco.',
          'Sí, hay la farmacia. Una farmacia es al lado del banco.',
          'No, no está ninguna farmacia.',
        ],
        answer: 'Sí, hay una farmacia. La farmacia está al lado del banco.',
        explanation: '1st mention = «hay + un/una»; 2nd mention = «el/la + estar»; always contract «de + el = del».',
      },
    },
    {
      picture: {
        kind: 'picture-match',
        promptEs: 'El salón',
        audioText: 'El salón',
        questionLabel: 'Tap the matching room in the house',
        choices: [
          { labelEs: 'El salón', subEn: 'The living room', illustration: 'living-room', correct: true },
          { labelEs: 'El dormitorio', subEn: 'The bedroom', illustration: 'bedroom' },
          { labelEs: 'La cocina', subEn: 'The kitchen', illustration: 'kitchen' },
          { labelEs: 'El metro', subEn: 'The subway', illustration: 'metro-train' },
        ],
        explanation: '«El salón» (Spain) / «el living» (Argentina) has «el sofá, el sillón y la estantería».',
      },
      dialogue: {
        speaker: 'carmen',
        speakerName: 'Sra. Carmen',
        incomingEs: '¿Cómo es tu barrio?',
        incomingEnHint: 'What is your neighborhood like?',
        replyPrompt: 'Watch muy vs. mucho/mucha!',
        options: [
          'Es muy tranquilo y hay mucha gente simpática.',
          'Es mucho tranquilo y hay muy gente simpática.',
          'Está muy tranquilo y son muchas gentes.',
          'Tiene muy tranquilo y hay mucho gente.',
        ],
        answer: 'Es muy tranquilo y hay mucha gente simpática.',
        explanation: '«Muy» modifies adjectives (muy tranquilo); «mucha» agrees with feminine singular «gente».',
      },
    },
  ],
  5: [
    {
      picture: {
        kind: 'picture-match',
        promptEs: 'Mi familia',
        audioText: 'Mi familia',
        questionLabel: 'Select the matching picture',
        choices: [
          { labelEs: 'La familia', subEn: 'The family', illustration: 'family', correct: true },
          { labelEs: 'Llevar gafas', subEn: 'Wearing glasses & clothes', illustration: 'clothes-glasses' },
          { labelEs: 'El dormitorio', subEn: 'The bedroom', illustration: 'bedroom' },
          { labelEs: 'La guitarra', subEn: 'The guitar', illustration: 'guitar' },
        ],
        explanation: 'Possessives («mi/mis, tu/tus, su/sus, nuestro/a/os/as») agree with the possessed noun!',
      },
      dialogue: {
        speaker: 'sofia',
        speakerName: 'Sofía',
        incomingEs: '¿Cómo es tu hermano físicamente?',
        incomingEnHint: 'What does your brother look like?',
        replyPrompt: 'Use the ser / tener / llevar triad accurately:',
        options: [
          'Es alto y moreno, tiene los ojos verdes y lleva gafas.',
          'Tiene alto y moreno, es los ojos verdes y está gafas.',
          'Está alto y moreno, lleva simpático y tiene gafas.',
          'Es los ojos verdes y tiene bajo.',
        ],
        answer: 'Es alto y moreno, tiene los ojos verdes y lleva gafas.',
        explanation: 'SER + adjective (alto, moreno), TENER + noun (los ojos verdes), LLEVAR + accessories/clothes (gafas).',
      },
    },
    {
      picture: {
        kind: 'picture-match',
        promptEs: 'Lleva camiseta roja y gafas',
        audioText: 'Lleva camiseta roja y gafas',
        questionLabel: 'Select the matching picture',
        choices: [
          { labelEs: 'Ropa y gafas', subEn: 'Shirt & sunglasses', illustration: 'clothes-glasses', correct: true },
          { labelEs: 'La familia', subEn: 'Family', illustration: 'family' },
          { labelEs: 'La ducha', subEn: 'Shower', illustration: 'shower' },
          { labelEs: 'El fútbol', subEn: 'Soccer', illustration: 'soccer' },
        ],
        explanation: 'Use «llevar» for clothes and accessories («lleva gafas, lleva una camiseta roja»).',
      },
      dialogue: {
        speaker: 'mateo',
        speakerName: 'Mateo',
        incomingEs: '¿Tu prima está casada o soltera?',
        incomingEnHint: 'Is your cousin married or single?',
        replyPrompt: 'Watch SER vs. ESTAR for marital status:',
        options: [
          'Está casada y tiene dos hijos.',
          'Tiene casada y está dos hijos.',
          'Hay casada y son dos hijos.',
          'Lleva casada y es dos hijos.',
        ],
        answer: 'Está casada y tiene dos hijos.',
        explanation: 'Marital status ALWAYS uses «estar» (está casada, estoy soltero, está divorciada).',
      },
    },
  ],
  6: [
    {
      picture: {
        kind: 'picture-match',
        promptEs: 'Voy en metro',
        audioText: 'Voy en metro',
        questionLabel: 'Tap the matching transport',
        choices: [
          { labelEs: 'El metro', subEn: 'Subway / metro', illustration: 'metro-train', correct: true },
          { labelEs: 'El avión', subEn: 'Airplane', illustration: 'airplane' },
          { labelEs: 'La bicicleta', subEn: 'Bicycle', illustration: 'bicycle' },
          { labelEs: 'La playa', subEn: 'Beach', illustration: 'beach' },
        ],
        explanation: 'Use «ir en + vehicle» (voy en metro, en avión, en bici), EXCEPT «ir a pie» (on foot)!',
      },
      dialogue: {
        speaker: 'diego',
        speakerName: 'Diego',
        incomingEs: '¿Por qué prefieres viajar en avión?',
        incomingEnHint: 'Why do you prefer traveling by plane?',
        replyPrompt: 'Watch «porque» and irregular comparative «mejor»:',
        options: [
          'Porque es más rápido y es el mejor medio de transporte.',
          'Por qué es más rápido y es el más bueno transporte.',
          'Porque es más bueno y voy a avión.',
          '¿Por qué? Es el más mejor en pie.',
        ],
        answer: 'Porque es más rápido y es el mejor medio de transporte.',
        explanation: 'Answer with 1-word «Porque» (no accent), and NEVER say *más bueno — always use «mejor»!',
      },
    },
    {
      picture: {
        kind: 'picture-match',
        promptEs: 'Quiero ir a la playa',
        audioText: 'Quiero ir a la playa',
        questionLabel: 'Tap the matching vacation scene',
        choices: [
          { labelEs: 'La playa', subEn: 'The beach', illustration: 'beach', correct: true },
          { labelEs: 'El avión', subEn: 'Airplane', illustration: 'airplane' },
          { labelEs: 'La bicicleta', subEn: 'Bicycle', illustration: 'bicycle' },
          { labelEs: 'El metro', subEn: 'Metro', illustration: 'metro-train' },
        ],
        explanation: '«Querer» (e→ie: quiero, quieres, quiere, queremos) + infinitive («ir a la playa»).',
      },
      dialogue: {
        speaker: 'carmen',
        speakerName: 'Sra. Carmen',
        incomingEs: 'Oiga, por favor, ¿cómo puedo ir a la plaza?',
        incomingEnHint: 'Excuse me (formal), how can I get to the square?',
        replyPrompt: 'Keep the FORMAL (usted) register consistent:',
        options: [
          'Siga todo recto y gire a la izquierda.',
          'Sigue todo recto y gira a la izquierda.',
          'Siga todo recto y gira a la izquierda.',
          'Voy todo recto y coge a la izquierda.',
        ],
        answer: 'Siga todo recto y gire a la izquierda.',
        explanation: 'Formal usted commands: «Oiga, siga, gire, cruce, coja» — never mix with informal tú!',
      },
    },
  ],
  7: [
    {
      picture: {
        kind: 'picture-match',
        promptEs: 'Es la una y cuarto',
        audioText: 'Es la una y cuarto',
        questionLabel: 'Select the matching clock',
        choices: [
          { labelEs: 'Es la una y cuarto', subEn: '1:15', illustration: 'clock-115', correct: true },
          { labelEs: 'Son las ocho en punto', subEn: '8:00', illustration: 'clock-8' },
          { labelEs: 'Son las tres y media', subEn: '3:30', illustration: 'clock-330' },
          { labelEs: 'Me ducho', subEn: 'I take a shower', illustration: 'shower' },
        ],
        explanation: 'For 1:00–1:59 ALWAYS use singular «Es la una...» (for all other hours use «Son las...»).',
      },
      dialogue: {
        speaker: 'sofia',
        speakerName: 'Sofía',
        incomingEs: '¿A qué hora te levantas normalmente?',
        incomingEnHint: 'What time do you normally get up?',
        replyPrompt: 'Watch reflexive pronoun + «de la mañana»:',
        options: [
          'Me levanto a las siete y media de la mañana.',
          'Te levanto a las siete y media por la mañana.',
          'Levanto a las siete y media en la mañana.',
          'Me levantamos a la siete y media.',
        ],
        answer: 'Me levanto a las siete y media de la mañana.',
        explanation: 'With a specific hour use «de la mañana/tarde/noche» (not «por la...») + reflexive «me levanto».',
      },
    },
    {
      picture: {
        kind: 'picture-match',
        promptEs: 'Me ducho por la mañana',
        audioText: 'Me ducho por la mañana',
        questionLabel: 'Tap the matching daily routine',
        choices: [
          { labelEs: 'Ducharse', subEn: 'To take a shower', illustration: 'shower', correct: true },
          { labelEs: 'Son las tres y media', subEn: '3:30', illustration: 'clock-330' },
          { labelEs: 'Son las ocho', subEn: '8:00', illustration: 'clock-8' },
          { labelEs: 'La cama', subEn: 'Bedroom / bed', illustration: 'bedroom' },
        ],
        explanation: 'Without a specific clock time, say «por la mañana / por la tarde / por la noche».',
      },
      dialogue: {
        speaker: 'mateo',
        speakerName: 'Mateo',
        incomingEs: '¿Vas al cine con frecuencia?',
        incomingEnHint: 'Do you go to the cinema often?',
        replyPrompt: 'Watch Spanish double-negative rules!',
        options: [
          'No, nunca voy al cine. / No voy nunca al cine.',
          'No, no nunca voy al cine.',
          'No, voy nunca al cine.',
          'Sí, voy nunca siempre.',
        ],
        answer: 'No, nunca voy al cine. / No voy nunca al cine.',
        explanation: 'Place «nunca» BEFORE the verb with no «no» («nunca voy»), or AFTER the verb WITH «no» («no voy nunca»).',
      },
    },
  ],
  8: [
    {
      picture: {
        kind: 'picture-match',
        promptEs: 'Me encanta ir al cine',
        audioText: 'Me encanta ir al cine',
        questionLabel: 'Tap the matching free-time activity',
        choices: [
          { labelEs: 'Ir al cine', subEn: 'Going to the cinema', illustration: 'cinema', correct: true },
          { labelEs: 'Jugar al fútbol', subEn: 'Playing soccer', illustration: 'soccer' },
          { labelEs: 'Tocar la guitarra', subEn: 'Playing guitar', illustration: 'guitar' },
          { labelEs: 'Me duele la cabeza', subEn: 'I have a headache', illustration: 'headache' },
        ],
        explanation: '«Me encanta + infinitive» always uses singular «encanta» (never *me encantan ir).',
      },
      dialogue: {
        speaker: 'diego',
        speakerName: 'Diego',
        incomingEs: 'A mí no me gusta nada el gazpacho. ¿Y a ti?',
        incomingEnHint: 'I don’t like gazpacho at all. And you?',
        replyPrompt: 'Agree with a NEGATIVE statement in Spanish:',
        options: [
          'A mí tampoco.',
          'A mí también.',
          'A mí no me también.',
          'Yo tampoco gusto.',
        ],
        answer: 'A mí tampoco.',
        explanation: 'Agreeing with a negative uses «A mí tampoco» (never «también»); disagreeing uses «A mí sí».',
      },
    },
    {
      picture: {
        kind: 'picture-match',
        promptEs: 'Me duele la cabeza',
        audioText: 'Me duele la cabeza',
        questionLabel: 'Tap the matching health expression',
        choices: [
          { labelEs: 'Me duele la cabeza', subEn: 'My head hurts', illustration: 'headache', correct: true },
          { labelEs: 'La paella', subEn: 'Spanish paella', illustration: 'paella' },
          { labelEs: 'Jugar al fútbol', subEn: 'Playing soccer', illustration: 'soccer' },
          { labelEs: 'Tocar la guitarra', subEn: 'Playing guitar', illustration: 'guitar' },
        ],
        explanation: '«Doler» (o→ue) works like «gustar»: singular body part = «me duele»; plural = «me duelen los pies».',
      },
      dialogue: {
        speaker: 'sofia',
        speakerName: 'Sofía',
        incomingEs: 'El viernes por la tarde, ¿vamos al cine?',
        incomingEnHint: 'Friday afternoon, shall we go to the cinema?',
        replyPrompt: 'Make a polite counter-proposal in Spanish:',
        options: [
          'No, mejor, ¿vamos al teatro?',
          'No, más bueno, ¿voy a el teatro?',
          'Sí, tampoco vamos teatro.',
          'No me duele el teatro.',
        ],
        answer: 'No, mejor, ¿vamos al teatro?',
        explanation: 'Use «No, mejor, ¿vamos a...?» to politely suggest an alternative plan!',
      },
    },
  ],
};

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function tokenizeSpanish(sentence: string): string[] {
  return sentence
    .trim()
    .split(/\s+/)
    .filter(Boolean);
}

const DISTRACTOR_BANK = [
  'muy',
  'mucho',
  'está',
  'son',
  'hay',
  'para',
  'por',
  'con',
  'una',
  'los',
  'pero',
  'también',
  'nunca',
  'siempre',
];

function pickDistractors(correctTokens: string[], count = 3): string[] {
  const lowerSet = new Set(correctTokens.map((t) => t.toLowerCase().replace(/[¿?¡!.,]/g, '')));
  const pool = DISTRACTOR_BANK.filter((w) => !lowerSet.has(w));
  return shuffle(pool).slice(0, count);
}

function buildLessonSteps(unit: UnitData, slot: 1 | 2 | 3): LessonStepKind[] {
  const steps: LessonStepKind[] = [];
  const visuals = CURATED_UNIT_VISUALS[unit.unit];
  const visualChoice = visuals[(slot - 1) % visuals.length];

  // 1. Illustrated Picture Match
  steps.push({
    ...visualChoice.picture,
    choices: shuffle(visualChoice.picture.choices),
  });

  // 2. Pair-Match from real unit flashcards (4 pairs)
  const fcSlice = shuffle(unit.flashcards).slice(0, 4);
  if (fcSlice.length >= 4) {
    steps.push({
      kind: 'pair-match',
      pairs: fcSlice.map((fc) => ({
        id: fc.id,
        es: fc.es.length > 32 ? fc.es.split(/[·/]/)[0].trim() : fc.es,
        en: fc.en.length > 36 ? fc.en.split(/[;/]/)[0].trim() : fc.en,
      })),
      explanation: `Great job connecting Unit ${unit.unit} Spanish vocabulary with audio!`,
    });
  }

  // 3. Illustrated Character Chat Dialogue
  steps.push({
    kind: 'dialogue-chat',
    ...visualChoice.dialogue,
    options: shuffle(visualChoice.dialogue.options),
  });

  // 4. Word-Bank Translation (from unit tile-order drills)
  const tileDrills = shuffle(unit.drills.filter((d) => d.type === 'tile-order' && d.tiles && d.tiles.length >= 3 && d.tiles.length <= 10));
  const pickedTile = tileDrills[0];
  if (pickedTile && pickedTile.tiles) {
    const quoteMatch = pickedTile.prompt.match(/"([^"]+)"/);
    const promptEn = quoteMatch ? quoteMatch[1] : pickedTile.prompt;
    steps.push({
      kind: 'word-bank',
      speaker: (['sofia', 'mateo', 'carmen', 'diego'] as AvatarId[])[(unit.unit + slot) % 4],
      promptEn,
      audioEs: pickedTile.answer,
      correctTokens: pickedTile.tiles,
      distractorTokens: pickDistractors(pickedTile.tiles, 2),
      explanation: pickedTile.explanation,
    });
  }

  // 5. Listen & Tap Word Bank (from unit flashcards or dictation)
  const listenCandidates = unit.flashcards.filter(
    (fc) => fc.exampleEs && tokenizeSpanish(fc.exampleEs).length >= 3 && tokenizeSpanish(fc.exampleEs).length <= 8
  );
  const pickedListen = shuffle(listenCandidates)[0];
  if (pickedListen) {
    const tokens = tokenizeSpanish(pickedListen.exampleEs);
    steps.push({
      kind: 'listen-tiles',
      audioText: pickedListen.exampleEs,
      translationHint: pickedListen.exampleEn,
      correctTokens: tokens,
      distractorTokens: pickDistractors(tokens, 2),
      explanation: `«${pickedListen.exampleEs}» = "${pickedListen.exampleEn}"`,
    });
  }

  // 6. Second Visual / Dialogue or Second Word-Bank for Crown Challenge (slot 3 gets 7 steps, slots 1-2 get 6)
  const secondVisual = visuals[slot % visuals.length];
  if (slot === 1) {
    steps.push({
      ...secondVisual.picture,
      choices: shuffle(secondVisual.picture.choices),
    });
  } else if (slot === 2) {
    steps.push({
      kind: 'dialogue-chat',
      ...secondVisual.dialogue,
      options: shuffle(secondVisual.dialogue.options),
    });
  } else {
    steps.push({
      ...secondVisual.picture,
      choices: shuffle(secondVisual.picture.choices),
    });
    if (tileDrills[1] && tileDrills[1].tiles) {
      const qm = tileDrills[1].prompt.match(/"([^"]+)"/);
      steps.push({
        kind: 'word-bank',
        speaker: (['diego', 'carmen', 'sofia', 'mateo'] as AvatarId[])[unit.unit % 4],
        promptEn: qm ? qm[1] : tileDrills[1].prompt,
        audioEs: tileDrills[1].answer,
        correctTokens: tileDrills[1].tiles,
        distractorTokens: pickDistractors(tileDrills[1].tiles, 3),
        explanation: tileDrills[1].explanation,
      });
    }
  }

  return steps;
}

export const LingoQuestGame: React.FC<LingoQuestGameProps> = ({
  units,
  completedMap,
  preferredVoice,
  speechRate,
  soundEffects,
  initialUnit = 'all',
  onCompleteLesson,
  onExit,
}) => {
  const [unitFilter, setUnitFilter] = useState<UnitNumber | 'all'>(initialUnit);
  const [activeLesson, setActiveLesson] = useState<{
    node: LessonNode;
    unit: UnitData;
    steps: LessonStepKind[];
  } | null>(null);

  // Runner state
  const [stepIdx, setStepIdx] = useState(0);
  const [hearts, setHearts] = useState(5);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [lessonXp, setLessonXp] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [chosenTileIds, setChosenTileIds] = useState<number[]>([]);
  // Pair match state
  const [selectedEsId, setSelectedEsId] = useState<string | null>(null);
  const [selectedEnId, setSelectedEnId] = useState<string | null>(null);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [wrongPairKey, setWrongPairKey] = useState<string | null>(null);
  const [pairMistakes, setPairMistakes] = useState(0);

  const [feedback, setFeedback] = useState<{
    correct: boolean;
    solutionText?: string;
    explanation: string;
    xpGain: number;
  } | null>(null);
  const [lessonFinished, setLessonFinished] = useState<'won' | 'out-of-hearts' | null>(null);

  const visibleUnits =
    unitFilter === 'all' ? units : units.filter((u) => u.unit === unitFilter);

  const allNodesByUnit = useMemo(() => {
    const map: Record<number, LessonNode[]> = {};
    for (const u of units) {
      const theme = CHAPTER_THEMES[u.unit];
      map[u.unit] = [
        {
          id: `lq-u${u.unit}-1`,
          unit: u.unit,
          slot: 1,
          title: 'Visual & Vocab Sprint',
          subtitle: 'Illustrated cards, audio pairs & chats',
          icon: theme.scenicLeft,
        },
        {
          id: `lq-u${u.unit}-2`,
          unit: u.unit,
          slot: 2,
          title: 'Sentence & Chat Builder',
          subtitle: 'Word tiles, listening & dialogues',
          icon: theme.scenicRight,
        },
        {
          id: `lq-u${u.unit}-3`,
          unit: u.unit,
          slot: 3,
          title: `Unit ${u.unit} Crown Quest`,
          subtitle: 'Full mixed adventure for Gold Crown',
          icon: theme.scenicLeft,
        },
      ];
    }
    return map;
  }, [units]);

  // First uncompleted node gets the bouncing START badge + Paco standing beside it
  const nextRecommendedNodeId = useMemo(() => {
    for (const u of visibleUnits) {
      const nodes = allNodesByUnit[u.unit] ?? [];
      for (const n of nodes) {
        if (!completedMap[n.id]) return n.id;
      }
    }
    return visibleUnits[0] ? `lq-u${visibleUnits[0].unit}-1` : 'lq-u1-1';
  }, [visibleUnits, allNodesByUnit, completedMap]);

  const totalCrowns = Object.values(completedMap).filter((c) => c.stars >= 3).length;
  const totalCompletedNodes = Object.keys(completedMap).length;

  const startLesson = (unit: UnitData, node: LessonNode) => {
    const steps = buildLessonSteps(unit, node.slot);
    setActiveLesson({ node, unit, steps });
    setStepIdx(0);
    setHearts(5);
    setCombo(0);
    setBestCombo(0);
    setCorrectCount(0);
    setLessonXp(0);
    setSelectedChoice(null);
    setChosenTileIds([]);
    setSelectedEsId(null);
    setSelectedEnId(null);
    setMatchedPairIds([]);
    setWrongPairKey(null);
    setPairMistakes(0);
    setFeedback(null);
    setLessonFinished(null);
  };

  const currentStep = activeLesson ? activeLesson.steps[stepIdx] : null;

  // Shuffled token bank for tile-based steps
  const tokenBank = useMemo(() => {
    if (!currentStep) return [];
    if (currentStep.kind !== 'listen-tiles' && currentStep.kind !== 'word-bank') return [];
    const merged = [...currentStep.correctTokens, ...currentStep.distractorTokens];
    return shuffle(merged.map((text, idx) => ({ id: idx, text })));
  }, [currentStep]);

  // Shuffled columns for pair-match
  const pairColumns = useMemo(() => {
    if (!currentStep || currentStep.kind !== 'pair-match') return null;
    return {
      es: shuffle(currentStep.pairs),
      en: shuffle(currentStep.pairs),
    };
  }, [currentStep]);

  // Auto-play audio on listening & picture prompts
  useEffect(() => {
    if (!currentStep || lessonFinished) return;
    let toSpeak: string | null = null;
    if (currentStep.kind === 'listen-tiles') toSpeak = currentStep.audioText;
    else if (currentStep.kind === 'picture-match') toSpeak = currentStep.audioText;
    else if (currentStep.kind === 'dialogue-chat') toSpeak = currentStep.incomingEs;

    if (toSpeak) {
      const t = window.setTimeout(() => {
        speakSpanish(toSpeak!, { preferred: preferredVoice, rate: speechRate });
      }, 260);
      return () => window.clearTimeout(t);
    }
  }, [stepIdx, activeLesson?.node.id, lessonFinished]);

  const registerOutcome = (isCorrect: boolean, solutionText: string | undefined, explanation: string) => {
    const nextCombo = isCorrect ? combo + 1 : 0;
    const xpGain = isCorrect ? 15 + (nextCombo >= 3 ? 5 : 0) : 0;
    setCombo(nextCombo);
    setBestCombo((b) => Math.max(b, nextCombo));
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      setLessonXp((x) => x + xpGain);
      playSound(nextCombo >= 3 ? 'combo' : 'correct', soundEffects);
    } else {
      setHearts((h) => Math.max(0, h - 1));
      playSound('wrong', soundEffects);
    }
    setFeedback({
      correct: isCorrect,
      solutionText,
      explanation,
      xpGain,
    });
  };

  const handleCheck = () => {
    if (!currentStep || feedback) return;

    if (currentStep.kind === 'picture-match') {
      if (!selectedChoice) return;
      const right = currentStep.choices.find((c) => c.correct);
      const isCorrect = selectedChoice === right?.labelEs;
      registerOutcome(isCorrect, right?.labelEs, currentStep.explanation);
      return;
    }

    if (currentStep.kind === 'dialogue-chat') {
      if (!selectedChoice) return;
      const isCorrect = selectedChoice === currentStep.answer;
      registerOutcome(isCorrect, currentStep.answer, currentStep.explanation);
      return;
    }

    if (currentStep.kind === 'listen-tiles' || currentStep.kind === 'word-bank') {
      if (chosenTileIds.length === 0) return;
      const built = chosenTileIds
        .map((id) => tokenBank.find((t) => t.id === id)?.text ?? '')
        .join(' ')
        .trim();
      const target = currentStep.correctTokens.join(' ').trim();
      const normalize = (s: string) => s.toLowerCase().replace(/\s+/g, ' ').trim();
      const isCorrect = normalize(built) === normalize(target);
      registerOutcome(isCorrect, target, currentStep.explanation);
      if (isCorrect) {
        speakSpanish(target, { preferred: preferredVoice, rate: speechRate });
      }
    }
  };

  const handlePairTap = (side: 'es' | 'en', pairId: string, spanishText?: string) => {
    if (!currentStep || currentStep.kind !== 'pair-match' || feedback) return;
    if (matchedPairIds.includes(pairId)) return;

    if (side === 'es' && spanishText) {
      speakSpanish(spanishText, { preferred: preferredVoice, rate: speechRate });
    }

    const nextEs = side === 'es' ? pairId : selectedEsId;
    const nextEn = side === 'en' ? pairId : selectedEnId;
    setSelectedEsId(nextEs);
    setSelectedEnId(nextEn);

    if (nextEs && nextEn) {
      if (nextEs === nextEn) {
        playSound('correct', soundEffects);
        const nextMatched = [...matchedPairIds, nextEs];
        setMatchedPairIds(nextMatched);
        setSelectedEsId(null);
        setSelectedEnId(null);
        if (nextMatched.length === currentStep.pairs.length) {
          registerOutcome(true, undefined, currentStep.explanation);
        }
      } else {
        playSound('wrong', soundEffects);
        setWrongPairKey(`${nextEs}|${nextEn}`);
        setPairMistakes((m) => m + 1);
        setHearts((h) => Math.max(0, h - 1));
        window.setTimeout(() => {
          setWrongPairKey(null);
          setSelectedEsId(null);
          setSelectedEnId(null);
        }, 420);
      }
    }
  };

  const handleContinue = () => {
    if (!activeLesson) return;

    if (hearts <= 0) {
      setLessonFinished('out-of-hearts');
      return;
    }

    if (stepIdx + 1 >= activeLesson.steps.length) {
      const total = activeLesson.steps.length;
      const accuracyPct = Math.round((correctCount / Math.max(1, total)) * 100);
      const stars = accuracyPct >= 95 && pairMistakes === 0 ? 3 : accuracyPct >= 75 ? 2 : 1;
      const bonusXp = stars * 15;
      const finalXp = lessonXp + bonusXp;
      setLessonXp(finalXp);
      setLessonFinished('won');
      playSound('victory', soundEffects);
      onCompleteLesson({
        lessonId: activeLesson.node.id,
        unit: activeLesson.node.unit,
        xpEarned: finalXp,
        stars,
        accuracyPct,
        bestCombo,
      });
      return;
    }

    setStepIdx((i) => i + 1);
    setSelectedChoice(null);
    setChosenTileIds([]);
    setSelectedEsId(null);
    setSelectedEnId(null);
    setMatchedPairIds([]);
    setWrongPairKey(null);
    setFeedback(null);
  };

  // ==================== LESSON COMPLETE / OUT OF HEARTS ====================
  if (activeLesson && lessonFinished) {
    const won = lessonFinished === 'won';
    const accuracyPct = Math.round((correctCount / Math.max(1, activeLesson.steps.length)) * 100);
    const stars = won ? (accuracyPct >= 95 && pairMistakes === 0 ? 3 : accuracyPct >= 75 ? 2 : 1) : 0;

    return (
      <div className="max-w-lg mx-auto relative rounded-3xl border border-slate-800 bg-gradient-to-b from-slate-900 via-slate-900 to-emerald-950/30 p-6 sm:p-8 text-center space-y-6 shadow-2xl overflow-hidden">
        {won && <ConfettiBurst />}

        <div className="flex flex-col items-center gap-2 pt-2">
          <PacoMascot mood={won ? 'celebrate' : 'sad'} className="w-28 h-28" />
          {won && (
            <div className="flex items-center gap-2 mt-1">
              {[1, 2, 3].map((s) => (
                <Star
                  key={s}
                  className={`w-8 h-8 transition ${
                    s <= stars
                      ? 'text-amber-400 fill-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)] animate-pop'
                      : 'text-slate-700'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            {won ? '¡Lección completada!' : '¡Sin corazones!'}
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            {won
              ? `Unit ${activeLesson.unit.unit} • ${activeLesson.node.title}`
              : 'No worries — Paco believes in you! Refill hearts and try again.'}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl bg-amber-500/15 border border-amber-500/35 p-3.5">
            <div className="text-[11px] font-bold uppercase text-amber-300">Total XP</div>
            <div className="text-2xl font-black text-white mt-0.5">+{lessonXp}</div>
          </div>
          <div className="rounded-2xl bg-emerald-500/15 border border-emerald-500/35 p-3.5">
            <div className="text-[11px] font-bold uppercase text-emerald-300">Accuracy</div>
            <div className="text-2xl font-black text-white mt-0.5">{accuracyPct}%</div>
          </div>
          <div className="rounded-2xl bg-orange-500/15 border border-orange-500/35 p-3.5">
            <div className="text-[11px] font-bold uppercase text-orange-300">Combo</div>
            <div className="text-2xl font-black text-white mt-0.5">{bestCombo}x</div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            type="button"
            onClick={() => startLesson(activeLesson.unit, activeLesson.node)}
            className="flex-1 py-3.5 px-5 rounded-2xl bg-slate-800 hover:bg-slate-700 border-b-4 border-slate-950 active:border-b-0 active:translate-y-1 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            {won ? 'Replay Lesson' : 'Try Again'}
          </button>
          <button
            type="button"
            onClick={() => setActiveLesson(null)}
            className="flex-1 py-3.5 px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 text-slate-950 font-black text-sm transition cursor-pointer"
          >
            Back to Adventure Path
          </button>
        </div>
      </div>
    );
  }

  // ==================== ACTIVE DUOLINGO LESSON RUNNER ====================
  if (activeLesson && currentStep) {
    const progressPct = Math.round(
      ((stepIdx + (feedback ? 1 : 0)) / Math.max(1, activeLesson.steps.length)) * 100
    );

    const mascotMood: MascotMood = feedback
      ? feedback.correct
        ? 'happy'
        : 'sad'
      : combo >= 3
      ? 'happy'
      : 'thinking';

    const mascotLine = feedback
      ? feedback.correct
        ? combo >= 3
          ? `${combo} in a row! ¡Imparable!`
          : '¡Excelente trabajo!'
        : '¡Casi! Check the tip below.'
      : combo >= 3
      ? `${combo}x streak! Keep rolling!`
      : currentStep.kind === 'picture-match'
      ? 'Tap the picture that matches!'
      : currentStep.kind === 'listen-tiles'
      ? 'Listen closely and tap the words!'
      : currentStep.kind === 'pair-match'
      ? 'Match every Spanish pair!'
      : currentStep.kind === 'dialogue-chat'
      ? 'Pick the most natural reply!'
      : 'Build the Spanish sentence!';

    const canCheck =
      currentStep.kind === 'pair-match'
        ? false
        : currentStep.kind === 'picture-match' || currentStep.kind === 'dialogue-chat'
        ? Boolean(selectedChoice)
        : chosenTileIds.length > 0;

    return (
      <div className="max-w-2xl mx-auto flex flex-col min-h-[75vh] justify-between gap-5 pb-6">
        {/* Top Duolingo HUD */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveLesson(null)}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-white cursor-pointer"
              title="Exit lesson"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Glossy Progress Bar */}
            <div className="flex-1 h-4 rounded-full bg-slate-800 overflow-hidden p-0.5 border border-slate-700">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-lime-300 transition-all duration-300 relative"
                style={{ width: `${Math.max(6, progressPct)}%` }}
              >
                <div className="absolute inset-x-2 top-0.5 h-1 rounded-full bg-white/35" />
              </div>
            </div>

            {/* 5 Hearts */}
            <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-950/50 border border-rose-500/30">
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
              <span className="text-sm font-black text-rose-300 tabular-nums">{hearts}</span>
            </div>
          </div>

          {/* Paco Mascot & Speech Bubble */}
          <div className="flex items-center gap-3 px-1">
            <PacoMascot mood={mascotMood} className="w-16 h-16 shrink-0" />
            <div className="relative rounded-2xl bg-slate-900 border border-slate-700/80 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-100 shadow-md">
              <span>{mascotLine}</span>
              {combo >= 2 && (
                <span className="ml-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300 text-[11px] font-black">
                  <Flame className="w-3 h-3" /> {combo}x
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Main Exercise Stage */}
        <div className="flex-1 space-y-5">
          {/* 1. PICTURE MATCH */}
          {currentStep.kind === 'picture-match' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-900/90 border border-slate-800 p-4">
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400">
                    {currentStep.questionLabel}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                    {currentStep.promptEs}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    speakSpanish(currentStep.audioText, {
                      preferred: preferredVoice,
                      rate: speechRate,
                    })
                  }
                  className="w-12 h-12 rounded-2xl bg-sky-500 hover:bg-sky-400 border-b-4 border-sky-700 active:border-b-0 active:translate-y-1 text-slate-950 flex items-center justify-center shrink-0 transition cursor-pointer"
                  title="Play audio"
                >
                  <Volume2 className="w-6 h-6" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {currentStep.choices.map((ch) => {
                  const isPicked = selectedChoice === ch.labelEs;
                  const showRight = feedback && ch.correct;
                  const showWrong = feedback && isPicked && !ch.correct;
                  return (
                    <button
                      key={ch.labelEs}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() => {
                        setSelectedChoice(ch.labelEs);
                        speakSpanish(ch.labelEs, { preferred: preferredVoice, rate: speechRate });
                      }}
                      className={`rounded-3xl border-2 border-b-[5px] p-4 flex flex-col items-center text-center gap-2.5 transition cursor-pointer disabled:cursor-default ${
                        showRight
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                          : showWrong
                          ? 'bg-rose-500/20 border-rose-500 text-rose-200 animate-shake'
                          : isPicked
                          ? 'bg-sky-500/20 border-sky-400 text-white scale-[1.01]'
                          : 'bg-slate-900 border-slate-700 hover:border-slate-500 text-slate-100'
                      }`}
                    >
                      <LingoIllustration id={ch.illustration} className="w-20 h-20 sm:w-24 sm:h-24" />
                      <div>
                        <div className="text-sm sm:text-base font-extrabold leading-tight">
                          {ch.labelEs}
                        </div>
                        <div className="text-[11px] text-slate-400 mt-0.5">{ch.subEn}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 2. DIALOGUE CHAT */}
          {currentStep.kind === 'dialogue-chat' && (
            <div className="space-y-4">
              <div className="text-xs font-extrabold uppercase tracking-wider text-sky-400">
                Complete the Spanish conversation
              </div>

              {/* Incoming Character Bubble */}
              <div className="flex items-start gap-3">
                <CharacterAvatar id={currentStep.speaker} className="w-14 h-14" />
                <div className="flex-1 rounded-3xl rounded-tl-md bg-slate-900 border border-slate-700 p-4 space-y-2 shadow-lg">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-amber-300">
                      {currentStep.speakerName}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        speakSpanish(currentStep.incomingEs, {
                          preferred: preferredVoice,
                          rate: speechRate,
                        })
                      }
                      className="p-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-base sm:text-lg font-extrabold text-white leading-snug">
                    “{currentStep.incomingEs}”
                  </p>
                  <p className="text-xs text-slate-400">{currentStep.incomingEnHint}</p>
                </div>
              </div>

              <div className="text-xs font-bold text-slate-300 pt-1">{currentStep.replyPrompt}</div>

              <div className="space-y-2.5">
                {currentStep.options.map((opt) => {
                  const isPicked = selectedChoice === opt;
                  const showRight = feedback && opt === currentStep.answer;
                  const showWrong = feedback && isPicked && opt !== currentStep.answer;
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() => setSelectedChoice(opt)}
                      className={`w-full text-left px-4 py-3.5 rounded-2xl border-2 border-b-4 font-bold text-sm sm:text-base transition cursor-pointer disabled:cursor-default ${
                        showRight
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                          : showWrong
                          ? 'bg-rose-500/20 border-rose-500 text-rose-200 animate-shake'
                          : isPicked
                          ? 'bg-sky-500/20 border-sky-400 text-white'
                          : 'bg-slate-900 border-slate-700 hover:border-slate-500 text-slate-100'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. LISTEN & TAP WORD BANK / 4. WORD BANK TRANSLATION */}
          {(currentStep.kind === 'listen-tiles' || currentStep.kind === 'word-bank') && (
            <div className="space-y-4">
              {currentStep.kind === 'listen-tiles' ? (
                <div className="rounded-3xl bg-slate-900 border border-slate-800 p-5 flex flex-col items-center text-center gap-4">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-cyan-400">
                    Tap what you hear
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() =>
                        speakSpanish(currentStep.audioText, {
                          preferred: preferredVoice,
                          rate: speechRate,
                        })
                      }
                      className="w-20 h-20 rounded-3xl bg-sky-500 hover:bg-sky-400 border-b-[6px] border-sky-700 active:border-b-0 active:translate-y-1 text-slate-950 flex items-center justify-center shadow-xl shadow-sky-500/25 transition cursor-pointer"
                      title="Play normal speed"
                    >
                      <Volume2 className="w-9 h-9" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        speakSpanish(currentStep.audioText, {
                          preferred: preferredVoice,
                          rate: 0.7,
                        })
                      }
                      className="w-14 h-14 rounded-2xl bg-slate-800 hover:bg-slate-700 border-b-4 border-slate-950 active:border-b-0 active:translate-y-1 text-cyan-300 flex items-center justify-center transition cursor-pointer"
                      title="Play slow (0.7x)"
                    >
                      <Turtle className="w-6 h-6" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-400">
                    Meaning hint: <span className="text-slate-200 font-semibold">“{currentStep.translationHint}”</span>
                  </p>
                </div>
              ) : (
                <div className="flex items-start gap-3">
                  <CharacterAvatar id={currentStep.speaker} className="w-14 h-14" />
                  <div className="flex-1 rounded-3xl rounded-tl-md bg-slate-900 border border-slate-700 p-4 space-y-1.5">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                      Build this in Spanish
                    </div>
                    <p className="text-base sm:text-lg font-extrabold text-white leading-snug">
                      “{currentStep.promptEn}”
                    </p>
                  </div>
                </div>
              )}

              {/* Answer Sentence Tray */}
              <div className="min-h-[76px] rounded-2xl border-2 border-dashed border-slate-700 bg-slate-950/80 p-3.5 flex flex-wrap items-center gap-2">
                {chosenTileIds.length === 0 ? (
                  <span className="text-sm text-slate-500">Tap the word tiles below...</span>
                ) : (
                  chosenTileIds.map((tileId) => {
                    const tok = tokenBank.find((t) => t.id === tileId);
                    if (!tok) return null;
                    return (
                      <button
                        key={tileId}
                        type="button"
                        disabled={Boolean(feedback)}
                        onClick={() => setChosenTileIds((prev) => prev.filter((id) => id !== tileId))}
                        className="px-3.5 py-2 rounded-xl bg-sky-500/20 border-2 border-sky-400/70 border-b-4 text-white font-extrabold text-sm animate-pop cursor-pointer disabled:cursor-default"
                      >
                        {tok.text}
                      </button>
                    );
                  })
                )}
              </div>

              {/* Word Bank Pool */}
              <div className="flex flex-wrap justify-center gap-2.5 pt-1">
                {tokenBank.map((tok) => {
                  const used = chosenTileIds.includes(tok.id);
                  return (
                    <button
                      key={tok.id}
                      type="button"
                      disabled={used || Boolean(feedback)}
                      onClick={() => {
                        setChosenTileIds((prev) => [...prev, tok.id]);
                        playSound('correct', false);
                      }}
                      className={`px-4 py-2.5 rounded-2xl border-2 border-b-4 font-extrabold text-sm transition cursor-pointer ${
                        used
                          ? 'bg-slate-900/40 border-slate-800 text-transparent select-none cursor-default'
                          : 'bg-slate-900 border-slate-700 hover:border-amber-400 active:translate-y-0.5 text-slate-100'
                      }`}
                    >
                      {tok.text}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 5. MATCH PAIRS BLITZ */}
          {currentStep.kind === 'pair-match' && pairColumns && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                  Tap the matching Spanish &amp; English pairs
                </div>
                <span className="text-xs font-bold text-emerald-400">
                  {matchedPairIds.length} / {currentStep.pairs.length}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2.5">
                  {pairColumns.es.map((p) => {
                    const matched = matchedPairIds.includes(p.id);
                    const picked = selectedEsId === p.id;
                    const wrong = wrongPairKey?.startsWith(`${p.id}|`);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        disabled={matched}
                        onClick={() => handlePairTap('es', p.id, p.es)}
                        className={`w-full px-3.5 py-3.5 rounded-2xl border-2 border-b-4 text-left font-extrabold text-xs sm:text-sm flex items-center justify-between gap-2 transition cursor-pointer ${
                          matched
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400/50 cursor-default'
                            : wrong
                            ? 'bg-rose-500/20 border-rose-500 text-rose-200 animate-shake'
                            : picked
                            ? 'bg-sky-500/20 border-sky-400 text-white'
                            : 'bg-slate-900 border-slate-700 hover:border-slate-500 text-white'
                        }`}
                      >
                        <span className="leading-snug">{p.es}</span>
                        <Volume2 className="w-3.5 h-3.5 opacity-70 shrink-0" />
                      </button>
                    );
                  })}
                </div>
                <div className="space-y-2.5">
                  {pairColumns.en.map((p) => {
                    const matched = matchedPairIds.includes(p.id);
                    const picked = selectedEnId === p.id;
                    const wrong = wrongPairKey?.endsWith(`|${p.id}`);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        disabled={matched}
                        onClick={() => handlePairTap('en', p.id)}
                        className={`w-full px-3.5 py-3.5 rounded-2xl border-2 border-b-4 text-left font-bold text-xs sm:text-sm transition cursor-pointer ${
                          matched
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400/50 cursor-default'
                            : wrong
                            ? 'bg-rose-500/20 border-rose-500 text-rose-200 animate-shake'
                            : picked
                            ? 'bg-amber-500/20 border-amber-400 text-amber-100'
                            : 'bg-slate-900 border-slate-700 hover:border-slate-500 text-slate-200'
                        }`}
                      >
                        <span className="leading-snug">{p.en}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Sticky Action / Feedback Drawer */}
        {!feedback ? (
          currentStep.kind !== 'pair-match' && (
            <div className="pt-3 border-t border-slate-800/90 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  registerOutcome(
                    false,
                    currentStep.kind === 'picture-match'
                      ? currentStep.choices.find((c) => c.correct)?.labelEs
                      : currentStep.kind === 'dialogue-chat'
                      ? currentStep.answer
                      : currentStep.correctTokens.join(' '),
                    currentStep.explanation
                  )
                }
                className="px-4 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 border-2 border-slate-800 text-slate-400 font-extrabold text-xs sm:text-sm cursor-pointer"
              >
                SKIP
              </button>
              <button
                type="button"
                disabled={!canCheck}
                onClick={handleCheck}
                className="flex-1 sm:flex-none sm:min-w-[200px] py-3.5 px-6 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 disabled:border-slate-800 disabled:text-slate-500 border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 text-slate-950 font-black text-sm tracking-wide transition cursor-pointer"
              >
                CHECK
              </button>
            </div>
          )
        ) : (
          <div
            className={`rounded-3xl border-2 p-4 sm:p-5 space-y-3 animate-slide-up ${
              feedback.correct
                ? 'bg-emerald-950/85 border-emerald-500/60'
                : 'bg-rose-950/85 border-rose-500/60'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div
                  className={`text-base sm:text-lg font-black flex items-center gap-2 ${
                    feedback.correct ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {feedback.correct ? (
                    <>
                      <Check className="w-5 h-5" /> ¡Excelente! (+{feedback.xpGain} XP)
                    </>
                  ) : (
                    <>
                      <X className="w-5 h-5" /> Correct solution:
                    </>
                  )}
                </div>
                {!feedback.correct && feedback.solutionText && (
                  <p className="text-sm sm:text-base font-extrabold text-white">
                    {feedback.solutionText}
                  </p>
                )}
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {feedback.explanation}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleContinue}
              className={`w-full py-3.5 rounded-2xl border-b-4 active:border-b-0 active:translate-y-1 font-black text-sm tracking-wide transition cursor-pointer ${
                feedback.correct
                  ? 'bg-emerald-500 hover:bg-emerald-400 border-emerald-700 text-slate-950'
                  : 'bg-rose-500 hover:bg-rose-400 border-rose-700 text-white'
              }`}
            >
              CONTINUE
            </button>
          </div>
        )}
      </div>
    );
  }

  // ==================== WINDING DUOLINGO ADVENTURE PATH MAP ====================
  // Winding horizontal offsets to give an authentic S-curve stepping-stone trail
  const xOffsets = ['translate-x-0', '-translate-x-10 sm:-translate-x-14', 'translate-x-10 sm:translate-x-14'];

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-12">
      {/* Top Adventure Header */}
      <div className="rounded-3xl border border-emerald-500/35 bg-gradient-to-br from-slate-900 via-emerald-950/35 to-slate-900 p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-300 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Skill Arcade
          </button>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-300 text-xs font-black">
              <Crown className="w-4 h-4" /> {totalCrowns} Crowns
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-black">
              <Sparkles className="w-4 h-4" /> {totalCompletedNodes}/24
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <PacoMascot mood="idle" className="w-20 h-20 shrink-0" />
          <div>
            <div className="text-[11px] font-black uppercase tracking-widest text-emerald-400">
              Duolingo-Style Spanish Adventure
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Lingo Quest Path
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5 leading-relaxed">
              Play bite-sized illustrated lessons with Paco across all 8 units — picture cards,
              chat bubbles, audio tiles &amp; golden crowns!
            </p>
          </div>
        </div>

        {/* Unit Filter Strip */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          <button
            type="button"
            onClick={() => setUnitFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
              unitFilter === 'all'
                ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
            }`}
          >
            All 8 Chapters
          </button>
          {([1, 2, 3, 4, 5, 6, 7, 8] as UnitNumber[]).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnitFilter(u)}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                unitFilter === u
                  ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                  : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
              }`}
            >
              U{u}
            </button>
          ))}
        </div>
      </div>

      {/* Chapters + Winding Path Nodes */}
      <div className="space-y-8">
        {visibleUnits.map((unit) => {
          const theme = CHAPTER_THEMES[unit.unit];
          const nodes = allNodesByUnit[unit.unit] ?? [];
          const doneInChapter = nodes.filter((n) => Boolean(completedMap[n.id])).length;

          return (
            <section key={unit.unit} className="space-y-6">
              {/* Chapter Banner */}
              <div
                className={`rounded-3xl border bg-gradient-to-r p-5 flex items-center justify-between gap-4 shadow-xl ${theme.bannerBg}`}
              >
                <div>
                  <div className="text-[11px] font-black uppercase tracking-widest text-white/80">
                    Chapter {unit.unit} • {doneInChapter}/3 Lessons
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-white mt-0.5">
                    {unit.title}
                  </h2>
                  <p className="text-xs text-white/85 mt-1 line-clamp-2 max-w-md">
                    {unit.subtitle}
                  </p>
                </div>
                <div className="w-16 h-16 rounded-2xl bg-slate-950/25 p-1.5 shrink-0 hidden sm:flex items-center justify-center">
                  <LingoIllustration id={theme.scenicLeft} className="w-full h-full" />
                </div>
              </div>

              {/* Winding Stepping-Stone Trail */}
              <div className="relative py-4 flex flex-col items-center gap-7">
                {/* Decorative Scenic Left & Right Graphics */}
                <div className="pointer-events-none absolute left-2 sm:left-6 top-8 opacity-75">
                  <LingoIllustration id={theme.scenicLeft} className="w-16 h-16 sm:w-20 sm:h-20" />
                </div>
                <div className="pointer-events-none absolute right-2 sm:right-6 bottom-8 opacity-75">
                  <LingoIllustration id={theme.scenicRight} className="w-16 h-16 sm:w-20 sm:h-20" />
                </div>

                {/* Dotted Vertical Guide Line */}
                <div className="pointer-events-none absolute inset-y-8 left-1/2 -translate-x-1/2 w-1 border-l-4 border-dotted border-slate-800" />

                {nodes.map((node, nIdx) => {
                  const record = completedMap[node.id];
                  const isNext = node.id === nextRecommendedNodeId;
                  const offsetClass = xOffsets[nIdx % xOffsets.length];
                  const isCrownNode = node.slot === 3;

                  return (
                    <div
                      key={node.id}
                      className={`relative z-10 flex flex-col items-center ${offsetClass}`}
                    >
                      {/* Bouncing START Bubble on Next Active Node */}
                      {isNext && (
                        <div className="mb-2 px-3.5 py-1 rounded-xl bg-white text-slate-950 font-black text-xs tracking-wider shadow-lg animate-bounce">
                          START
                        </div>
                      )}

                      <div className="flex items-center gap-3">
                        {/* Paco stands right next to the current active lesson */}
                        {isNext && (
                          <div className="hidden sm:block -ml-20">
                            <PacoMascot mood="idle" className="w-16 h-16" />
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => startLesson(unit, node)}
                          className={`group relative w-20 h-20 sm:w-22 sm:h-22 rounded-full border-b-[7px] active:border-b-0 active:translate-y-1.5 flex items-center justify-center shadow-xl transition cursor-pointer ${
                            record
                              ? 'bg-amber-400 hover:bg-amber-300 border-amber-600 ring-4 ring-amber-400/30'
                              : isNext
                              ? `${theme.nodeBg} ${theme.nodeBorder} ring-4 ${theme.ringColor}`
                              : `${theme.nodeBg} ${theme.nodeBorder} opacity-90 hover:opacity-100`
                          }`}
                          title={`${node.title}: ${node.subtitle}`}
                        >
                          {record ? (
                            <Crown className="w-9 h-9 text-slate-950 fill-slate-950/20" />
                          ) : isCrownNode ? (
                            <Crown className="w-8 h-8 text-white" />
                          ) : (
                            <Play className="w-8 h-8 text-white fill-white ml-1" />
                          )}
                        </button>
                      </div>

                      {/* Node Label & Stars */}
                      <div className="mt-2 text-center max-w-[190px]">
                        <div className="text-xs sm:text-sm font-extrabold text-white leading-tight">
                          {node.title}
                        </div>
                        {record ? (
                          <div className="flex items-center justify-center gap-0.5 mt-1">
                            {[1, 2, 3].map((s) => (
                              <Star
                                key={s}
                                className={`w-3.5 h-3.5 ${
                                  s <= record.stars
                                    ? 'text-amber-400 fill-amber-400'
                                    : 'text-slate-700'
                                }`}
                              />
                            ))}
                            <span className="text-[10px] font-bold text-slate-400 ml-1">
                              {record.bestAccuracy}%
                            </span>
                          </div>
                        ) : (
                          <div className="text-[11px] text-slate-400 mt-0.5">{node.subtitle}</div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
