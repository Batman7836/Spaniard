import {
  createEmptyCard,
  fsrs,
  generatorParameters,
  Rating,
  State,
  type Card as FSRSCard,
  type Grade,
} from 'ts-fsrs';
import type {
  ArenaId,
  MockExamReport,
  RankTitle,
  StoredFSRSCard,
  UnitNumber,
  UserState,
} from '../types/curriculum';

const STORAGE_KEY = 'prisma20_user_state_v1';

/**
 * Configured for a 14-day cramming horizon:
 * - desiredRetention (request_retention): 0.94
 * - maximumInterval (maximum_interval): 7 days
 * - short-term learning steps enabled (enable_short_term: true)
 */
const fsrsParams = generatorParameters({
  request_retention: 0.94,
  maximum_interval: 7,
  enable_fuzz: false,
  enable_short_term: true,
});

export const fsrsScheduler = fsrs(fsrsParams);

export function todayDateKey(now = new Date()): string {
  return now.toISOString().slice(0, 10);
}

function addDaysIso(days: number, from = new Date()): string {
  const d = new Date(from);
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

export function createInitialUserState(): UserState {
  const now = new Date();
  const unitProgress = {} as UserState['unitProgress'];
  ([1, 2, 3, 4, 5, 6, 7, 8] as UnitNumber[]).forEach((u) => {
    unitProgress[u] = {
      cheatSheetRead: false,
      vocabForgeCompleted: false,
      drillsCompleted: false,
      bossBestScore: 0,
      bossGoldUnlocked: false,
      bossAttempts: 0,
    };
  });

  return {
    startDateIso: now.toISOString(),
    examDateIso: addDaysIso(14, now),
    xp: 0,
    dailyStreak: 1,
    lastStudyDate: todayDateKey(now),
    bestCombo: 0,
    totalAnswered: 0,
    totalCorrect: 0,
    unitProgress,
    arenaProgress: {
      arenaA: { bestScore: 0, completed: false, attempts: 0 },
      arenaB: { bestScore: 0, completed: false, attempts: 0 },
      arenaC: { bestScore: 0, completed: false, attempts: 0 },
    },
    fsrsCards: {},
    mistakes: {},
    mockExams: [],
    seenMockDrillIds: [],
    day14Cleared: false,
    lingoQuestCompleted: {},
    settings: {
      preferredVoice: 'es-ES',
      speechRate: 0.92,
      lenientAccentsDefault: false,
      soundEffects: true,
      voiceEngine: 'auto',
      geminiApiKey: '',
      geminiVoiceName: 'Aoede',
      geminiLiveModel: 'gemini-2.5-flash-native-audio-preview-12-2025',
      offlineVoiceUri: '',
    },
  };
}

function reviveCardDates(card: FSRSCard): FSRSCard {
  return {
    ...card,
    due: new Date(card.due),
    last_review: card.last_review ? new Date(card.last_review) : undefined,
  };
}

export function loadUserState(): UserState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialUserState();
    const parsed = JSON.parse(raw) as UserState;
    const base = createInitialUserState();
    const revivedCards: Record<string, StoredFSRSCard> = {};
    if (parsed.fsrsCards) {
      for (const [k, v] of Object.entries(parsed.fsrsCards)) {
        revivedCards[k] = {
          ...v,
          card: reviveCardDates(v.card),
        };
      }
    }
    return {
      ...base,
      ...parsed,
      unitProgress: { ...base.unitProgress, ...parsed.unitProgress },
      arenaProgress: { ...base.arenaProgress, ...parsed.arenaProgress },
      settings: { ...base.settings, ...parsed.settings },
      fsrsCards: revivedCards,
      mistakes: parsed.mistakes ?? {},
      mockExams: parsed.mockExams ?? [],
      seenMockDrillIds: parsed.seenMockDrillIds ?? [],
    };
  } catch {
    return createInitialUserState();
  }
}

export function saveUserState(state: UserState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota error ignored gracefully
  }
}

export function exportUserStateJson(state: UserState): string {
  // Never leak personal BYOK API keys inside exported progress backup files
  const sanitizedState: UserState = {
    ...state,
    settings: {
      ...state.settings,
      geminiApiKey: '',
    },
  };
  return JSON.stringify(
    {
      app: 'Prisma 20',
      version: 2,
      exportedAt: new Date().toISOString(),
      state: sanitizedState,
    },
    null,
    2
  );
}

export function parseImportedUserState(jsonText: string): UserState | null {
  try {
    const parsed = JSON.parse(jsonText);
    const candidate: UserState = parsed?.state ?? parsed;
    if (!candidate || typeof candidate.xp !== 'number' || !candidate.unitProgress) {
      return null;
    }
    const base = createInitialUserState();
    const revivedCards: Record<string, StoredFSRSCard> = {};
    if (candidate.fsrsCards) {
      for (const [k, v] of Object.entries(candidate.fsrsCards)) {
        revivedCards[k] = {
          ...v,
          card: reviveCardDates(v.card),
        };
      }
    }
    return {
      ...base,
      ...candidate,
      unitProgress: { ...base.unitProgress, ...candidate.unitProgress },
      arenaProgress: { ...base.arenaProgress, ...candidate.arenaProgress },
      settings: { ...base.settings, ...candidate.settings },
      fsrsCards: revivedCards,
    };
  } catch {
    return null;
  }
}

export function getOrCreateStoredCard(
  state: UserState,
  id: string,
  unit: UnitNumber,
  kind: 'flashcard' | 'drill',
  ruleTag?: string
): StoredFSRSCard {
  const existing = state.fsrsCards[id];
  if (existing) {
    return {
      ...existing,
      card: reviveCardDates(existing.card),
    };
  }
  return {
    id,
    unit,
    kind,
    ruleTag,
    card: createEmptyCard(new Date()),
    lapsesCount: 0,
  };
}

export function reviewFSRSItem(
  state: UserState,
  params: {
    id: string;
    unit: UnitNumber;
    kind: 'flashcard' | 'drill';
    ruleTag?: string;
    rating: Grade;
    highPriority?: boolean;
  }
): Record<string, StoredFSRSCard> {
  const now = new Date();
  const stored = getOrCreateStoredCard(state, params.id, params.unit, params.kind, params.ruleTag);
  const recordLog = fsrsScheduler.repeat(stored.card, now);
  const nextCard = recordLog[params.rating].card;
  const isMiss = params.rating === Rating.Again;

  const updated: StoredFSRSCard = {
    ...stored,
    card: nextCard,
    lapsesCount: isMiss ? stored.lapsesCount + 1 : stored.lapsesCount,
    lastMissedAt: isMiss ? now.toISOString() : stored.lastMissedAt,
    highPriority: isMiss ? true : params.highPriority ?? false,
  };

  return {
    ...state.fsrsCards,
    [params.id]: updated,
  };
}

/**
 * Inject a missed exam question directly into the FSRS high-priority queue (due immediately).
 */
export function injectHighPriorityMiss(
  cards: Record<string, StoredFSRSCard>,
  id: string,
  unit: UnitNumber,
  ruleTag: string
): Record<string, StoredFSRSCard> {
  const now = new Date();
  const existing = cards[id];
  const baseCard = existing ? reviveCardDates(existing.card) : createEmptyCard(now);
  const recordLog = fsrsScheduler.repeat(baseCard, now);
  const againCard = recordLog[Rating.Again].card;
  againCard.due = now; // resurface immediately in FSRS queue

  return {
    ...cards,
    [id]: {
      id,
      unit,
      kind: 'drill',
      ruleTag,
      card: againCard,
      lapsesCount: (existing?.lapsesCount ?? 0) + 1,
      lastMissedAt: now.toISOString(),
      highPriority: true,
    },
  };
}

/**
 * Compute current FSRS retrievability (0 to 1) for a stored card.
 */
export function getCardRetrievability(stored: StoredFSRSCard, now = new Date()): number {
  const card = reviveCardDates(stored.card);
  if (card.state === State.New) return 0;
  try {
    const r = fsrsScheduler.get_retrievability(card, now, false);
    return typeof r === 'number' && !Number.isNaN(r) ? r : 0.5;
  } catch {
    return card.due <= now ? 0.6 : 0.95;
  }
}

export function getDueCards(
  state: UserState,
  options?: { maxUnit?: UnitNumber; onlyWeak?: boolean }
): StoredFSRSCard[] {
  const now = new Date();
  const list = Object.values(state.fsrsCards)
    .map((c) => ({ ...c, card: reviveCardDates(c.card) }))
    .filter((c) => {
      if (options?.maxUnit && c.unit > options.maxUnit) return false;
      if (options?.onlyWeak) {
        const r = getCardRetrievability(c, now);
        return r < 0.9 || c.highPriority || c.lapsesCount > 0 && c.card.due <= now;
      }
      return c.highPriority || c.card.due <= now;
    });

  // Sort high-priority & lowest retrievability first
  return list.sort((a, b) => {
    if (Boolean(a.highPriority) !== Boolean(b.highPriority)) {
      return a.highPriority ? -1 : 1;
    }
    return getCardRetrievability(a, now) - getCardRetrievability(b, now);
  });
}

export function getDay14WeaknessIds(state: UserState): string[] {
  const now = new Date();
  const weakSet = new Set<string>();

  for (const stored of Object.values(state.fsrsCards)) {
    const r = getCardRetrievability(stored, now);
    if (r < 0.9 || stored.highPriority) {
      weakSet.add(stored.id);
    }
  }

  for (const m of Object.values(state.mistakes)) {
    if (!m.resolved) {
      weakSet.add(m.itemId);
    }
  }

  return Array.from(weakSet);
}

export function computeRank(xp: number, bestMockScore: number, goldCount: number): {
  rank: RankTitle;
  nextRank: RankTitle | null;
  progressPct: number;
  nextThreshold: number;
} {
  if (xp >= 4000 || (bestMockScore >= 19 && goldCount >= 6)) {
    return { rank: 'Maestro A1 (20/20)', nextRank: null, progressPct: 100, nextThreshold: 4000 };
  }
  if (xp >= 2000) {
    return {
      rank: 'Bilingüe',
      nextRank: 'Maestro A1 (20/20)',
      progressPct: Math.min(100, Math.round(((xp - 2000) / 2000) * 100)),
      nextThreshold: 4000,
    };
  }
  if (xp >= 600) {
    return {
      rank: 'Estudiante',
      nextRank: 'Bilingüe',
      progressPct: Math.min(100, Math.round(((xp - 600) / 1400) * 100)),
      nextThreshold: 2000,
    };
  }
  return {
    rank: 'Turista',
    nextRank: 'Estudiante',
    progressPct: Math.min(100, Math.round((xp / 600) * 100)),
    nextThreshold: 600,
  };
}

export function getComboMultiplier(combo: number): number {
  if (combo >= 10) return 3;
  if (combo >= 6) return 2;
  if (combo >= 3) return 1.5;
  return 1;
}

export function calculateAnswerXp(params: {
  correct: boolean;
  combo: number;
  responseMs: number;
  hardcore: boolean;
}): number {
  if (!params.correct) return 0;
  const base = 15;
  const speedBonus = params.responseMs < 5000 ? 8 : params.responseMs < 9000 ? 4 : 0;
  const mult = getComboMultiplier(params.combo);
  const modeMult = params.hardcore ? 2 : 1;
  return Math.round((base + speedBonus) * mult * modeMult);
}

export function computeSprintDay(state: UserState): {
  currentDay: number;
  daysLeft: number;
} {
  const now = new Date();
  const start = new Date(state.startDateIso);
  const exam = new Date(state.examDateIso);
  const elapsedDays = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  const daysLeft = Math.max(0, Math.ceil((exam.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
  const currentDay = Math.min(14, Math.max(1, elapsedDays + 1));
  return { currentDay, daysLeft };
}

export function updateDailyStreak(state: UserState): Pick<UserState, 'dailyStreak' | 'lastStudyDate'> {
  const today = todayDateKey();
  if (state.lastStudyDate === today) {
    return { dailyStreak: state.dailyStreak, lastStudyDate: today };
  }
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  if (state.lastStudyDate === todayDateKey(yesterday)) {
    return { dailyStreak: state.dailyStreak + 1, lastStudyDate: today };
  }
  return { dailyStreak: 1, lastStudyDate: today };
}

export function getCompletedUnitsCount(state: UserState): number {
  return Object.values(state.unitProgress).filter((u) => u.bossGoldUnlocked).length;
}

export function getBestMockScore(mockExams: MockExamReport[]): number {
  if (mockExams.length === 0) return 0;
  return Math.max(...mockExams.map((m) => m.totalScore));
}

export function getArenaLabel(arenaId: ArenaId): {
  title: string;
  subtitle: string;
  day: number;
} {
  if (arenaId === 'arenaA') {
    return {
      title: 'Arena A — Verb & Agreement Chaos',
      subtitle: 'ser vs estar vs hay, boot verbs (e>ie, o>ue), irregular yo, reflexives, gustar/doler pronouns',
      day: 9,
    };
  }
  if (arenaId === 'arenaB') {
    return {
      title: 'Arena B — Determiners, Quantifiers & Gender Traps',
      subtitle: 'el/la/un/una, el mapa/la mano/el problema, muy vs mucho/a/os/as, del/al, possessives',
      day: 10,
    };
  }
  return {
    title: 'Arena C — Orthography, Time, Numbers & Functions',
    subtitle: 'g/gu/j, c/z/s, r/rr, ¿por qué? vs porque, ¿? ¡!, numbers 0–101, telling time, directions, registers',
    day: 11,
  };
}

export { Rating, State };
