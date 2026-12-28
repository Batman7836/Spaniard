import type { Card as FSRSCard } from 'ts-fsrs';

export type UnitNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type ExamCategory =
  | 'grammar'      // Grammar & Conjugation (6 pts)
  | 'vocab'        // Vocabulary & Collocations (4 pts)
  | 'functional'   // Functional Communication & Dialogues (4 pts)
  | 'orthography'  // Orthography, Numbers & Time (3 pts)
  | 'reading';     // Reading Comprehension & Cultural Trivia (3 pts)

export type ArenaId = 'arenaA' | 'arenaB' | 'arenaC';

export type DrillType =
  | 'multiple-choice'
  | 'fill-blank'
  | 'tile-order'
  | 'conjugation-grid'
  | 'dictation'
  | 'reading-cloze';

export interface CheatSheetTable {
  title: string;
  headers: string[];
  rows: string[][];
  note?: string;
}

export interface RedFlagTrap {
  wrong: string;
  right: string;
  rule: string;
}

export interface CheatSheet {
  summary: string;
  estimatedReadMinutes: number;
  tables: CheatSheetTable[];
  redFlagTraps: RedFlagTrap[];
  culturalHighlights: string[];
}

export interface FlashcardItem {
  id: string;
  unit: UnitNumber;
  es: string;
  en: string;
  category: 'vocab' | 'phrase' | 'verb' | 'trap' | 'culture';
  exampleEs: string;
  exampleEn: string;
  genderOrNote?: string;
  audioText?: string;
  /** Topic group used by the Word List / topic filter (e.g. 'Countries') */
  topic?: string;
}

export interface ConjugationVerbData {
  infinitive: string;
  meaning: string;
  stemChange?: 'e>ie' | 'o>ue' | 'irregular-yo' | 'irregular' | 'reflexive' | 'regular';
  reflexive?: boolean;
  forms: {
    yo: string;
    tu: string;
    el: string;
    nosotros: string;
    vosotros: string;
    ellos: string;
  };
  /** Which pronouns are blanked out for the drill (2 to 6) */
  targetPronouns?: Array<'yo' | 'tu' | 'el' | 'nosotros' | 'vosotros' | 'ellos'>;
}

export interface DrillItem {
  id: string;
  unit: UnitNumber;
  type: DrillType;
  category: ExamCategory;
  arenas?: ArenaId[];
  /** Short rule tag used in Mistake Vault grouping */
  ruleTag: string;
  prompt: string;
  hint?: string;
  explanation: string;
  /** For multiple-choice, fill-blank, reading-cloze */
  options?: string[];
  /** Primary canonical answer */
  answer: string;
  /** Additional accepted typed answers */
  acceptedAnswers?: string[];
  /** For tile-order: ordered tokens (will be shuffled at runtime) */
  tiles?: string[];
  /** For dictation: spoken Spanish text */
  audioText?: string;
  /** Optional slower playback rate for dictation */
  audioRate?: number;
  /** For reading-cloze: short passage or dialogue context */
  passage?: string;
  passageTitle?: string;
  /** For conjugation-grid */
  conjugation?: ConjugationVerbData;
  /** Whether this is a high-value exam trap */
  isTrap?: boolean;
}

/* ------------------------------------------------------------------ */
/* Textbook walkthrough (book order: sections → grammar boxes + exercises) */
/* ------------------------------------------------------------------ */

export interface BookExample {
  es: string;
  en: string;
}

export interface BookGrammarBlock {
  kind: 'grammar';
  id: string;
  /** Spanish box title as printed in the book */
  titleEs: string;
  titleEn: string;
  /** Plain-English explanation paragraphs */
  explanation: string[];
  table?: { headers: string[]; rows: string[][] };
  examples?: BookExample[];
  /** Extra tips / watch-outs in English */
  tips?: string[];
}

export type BookSkill = 'listening' | 'reading' | 'speaking' | 'writing' | 'grammar' | 'vocab' | 'review';

export interface BookExerciseBlock {
  kind: 'exercise';
  id: string;
  /** Exercise number as printed (e.g. "1.1") */
  number: string;
  instructionEs: string;
  instructionEn: string;
  skills: BookSkill[];
  /** What the exercise trains and how to solve it (English) */
  explanation: string;
  /** Optional context text (dialogues, cards…) shown above the items */
  context?: string;
  contextTitle?: string;
  /** Auto-graded items (rendered with the drill engine) */
  items: DrillItem[];
  /** Answer key for the book exercise in a compact form */
  answerKey?: string[];
  /** For open speaking / writing tasks: a model answer to imitate */
  modelAnswer?: BookExample[];
  /** True when the book version needs the class audio CD; items here are TTS reconstructions */
  audioReconstructed?: boolean;
}

export type BookBlock = BookGrammarBlock | BookExerciseBlock;

export interface BookSection {
  id: string;
  /** Section number in the unit (0 = overview, 99 = self-assessment) */
  number: string;
  titleEs: string;
  titleEn: string;
  pages: string;
  intro: string;
  blocks: BookBlock[];
}

export interface BookLesson {
  bookTitle: string;
  pages: string;
  objectives: { label: string; items: string[] }[];
  sections: BookSection[];
}

export interface UnitData {
  unit: UnitNumber;
  title: string;
  subtitle: string;
  themeColor: string;
  iconName: string;
  cheatSheet: CheatSheet;
  flashcards: FlashcardItem[];
  drills: DrillItem[];
  /** Full textbook walkthrough (grammar boxes + every exercise, in book order) */
  book?: BookLesson;
}

export interface StoredFSRSCard {
  id: string;
  unit: UnitNumber;
  kind: 'flashcard' | 'drill';
  ruleTag?: string;
  card: FSRSCard;
  lapsesCount: number;
  lastMissedAt?: string;
  highPriority?: boolean;
}

export interface UnitProgress {
  cheatSheetRead: boolean;
  vocabForgeCompleted: boolean;
  drillsCompleted: boolean;
  bossBestScore: number; // percentage 0-100
  bossGoldUnlocked: boolean;
  bossAttempts: number;
}

export interface ArenaProgress {
  bestScore: number;
  completed: boolean;
  attempts: number;
}

export interface MockExamAnswerRecord {
  drillId: string;
  unit: UnitNumber;
  category: ExamCategory;
  ruleTag: string;
  prompt: string;
  userAnswer: string;
  correctAnswer: string;
  isExactCorrect: boolean;
  isAccentOnlyError: boolean;
  accentDiffs: string[];
  pointsAwarded: number;
  maxPoints: number;
  explanation: string;
}

export interface MockExamReport {
  id: string;
  dateIso: string;
  durationSeconds: number;
  lenientAccents: boolean;
  totalScore: number; // 0 to 20
  strictScore: number; // 0 to 20 (with 0.25 deduction per accent error)
  lenientScore: number; // 0 to 20 (accent errors forgiven)
  categoryScores: Record<ExamCategory, { earned: number; max: number }>;
  answers: MockExamAnswerRecord[];
}

export interface MistakeRecord {
  itemId: string;
  unit: UnitNumber;
  ruleTag: string;
  prompt: string;
  correctAnswer: string;
  explanation: string;
  missCount: number;
  lastMissedIso: string;
  resolved: boolean;
}

export type RankTitle =
  | 'Turista'
  | 'Estudiante'
  | 'Bilingüe'
  | 'Maestro A1 (20/20)';

export type GameMode = 'practice' | 'hardcore';

export type VoiceEngineMode = 'auto' | 'gemini-live' | 'offline-neural' | 'offline-system';

export type GeminiVoiceName =
  | 'Aoede'
  | 'Kore'
  | 'Puck'
  | 'Charon'
  | 'Fenrir'
  | 'Leda'
  | 'Orus'
  | 'Zephyr';

export interface UserState {
  startDateIso: string;
  examDateIso: string;
  xp: number;
  dailyStreak: number;
  lastStudyDate: string; // YYYY-MM-DD
  bestCombo: number;
  totalAnswered: number;
  totalCorrect: number;
  unitProgress: Record<UnitNumber, UnitProgress>;
  arenaProgress: Record<ArenaId, ArenaProgress>;
  fsrsCards: Record<string, StoredFSRSCard>;
  mistakes: Record<string, MistakeRecord>;
  mockExams: MockExamReport[];
  seenMockDrillIds: string[];
  day14Cleared: boolean;
  lingoQuestCompleted?: Record<string, { stars: number; bestAccuracy: number; completions: number }>;
  settings: {
    preferredVoice: 'es-ES' | 'es-MX';
    speechRate: number;
    lenientAccentsDefault: boolean;
    soundEffects: boolean;
    voiceEngine: VoiceEngineMode;
    geminiApiKey: string;
    geminiVoiceName: GeminiVoiceName;
    geminiLiveModel: string;
    offlineVoiceUri: string;
  };
}
