import React, { useEffect, useState } from 'react';
import {
  FileCheck2,
  Flame,
  Gamepad2,
  Map,
  Settings,
  ShieldAlert,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { Rating, type Grade } from 'ts-fsrs';
import type {
  ArenaId,
  DrillItem,
  FlashcardItem,
  GameMode,
  MockExamReport,
  UnitNumber,
  UserState,
} from './types/curriculum';
import {
  ALL_DRILLS,
  ALL_UNITS,
  DRILLS_BY_ID,
  FLASHCARDS_BY_ID,
  getArenaDrills,
  UNITS_BY_NUMBER,
} from './data';
import {
  computeRank,
  createInitialUserState,
  getArenaLabel,
  getBestMockScore,
  getCompletedUnitsCount,
  getDay14WeaknessIds,
  getDueCards,
  injectHighPriorityMiss,
  loadUserState,
  reviewFSRSItem,
  saveUserState,
  updateDailyStreak,
} from './lib/srs';
import { CampaignDashboard } from './components/CampaignDashboard';
import { UnitWorkspace, type UnitStage } from './components/UnitWorkspace';
import { DrillEngine, type DrillSessionSummary } from './components/DrillEngine';
import { MockExamView } from './components/MockExamView';
import { MistakeVaultView } from './components/MistakeVaultView';
import { MiniGameHub } from './components/MiniGameHub';
import { LingoQuestGame } from './components/LingoQuestGame';
import { SettingsBackupModal } from './components/SettingsBackupModal';
import { configureSpeechEngine } from './lib/tts';

type ActiveTab = 'campaign' | 'arcade' | 'mock' | 'vault';

type ActiveOverlay =
  | null
  | { kind: 'unit'; unit: UnitNumber; stage: UnitStage }
  | { kind: 'lingo-quest'; unitFilter: 'all' | UnitNumber }
  | {
      kind: 'session';
      title: string;
      subtitle: string;
      drills: DrillItem[];
      arenaId?: ArenaId;
      isDay14?: boolean;
      isDailyReview?: boolean;
    };

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function App() {
  const [userState, setUserState] = useState<UserState>(() => loadUserState());
  const [tab, setTab] = useState<ActiveTab>('campaign');
  const [overlay, setOverlay] = useState<ActiveOverlay>(null);
  const [gameMode, setGameMode] = useState<GameMode>('practice');
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    saveUserState(userState);
    configureSpeechEngine(userState.settings);
  }, [userState]);

  const goldCount = getCompletedUnitsCount(userState);
  const bestMock = getBestMockScore(userState.mockExams);
  const rankInfo = computeRank(userState.xp, bestMock, goldCount);
  const unresolvedMistakesCount = Object.values(userState.mistakes).filter((m) => !m.resolved).length;

  const handleRecordDrillAnswer = (params: {
    drill: DrillItem;
    correct: boolean;
    xpDelta: number;
    combo: number;
  }) => {
    setUserState((prev) => {
      const streakPatch = updateDailyStreak(prev);
      const nextFsrs = reviewFSRSItem(prev, {
        id: params.drill.id,
        unit: params.drill.unit,
        kind: 'drill',
        ruleTag: params.drill.ruleTag,
        rating: params.correct ? Rating.Good : Rating.Again,
      });

      const nextMistakes = { ...prev.mistakes };
      if (!params.correct) {
        const existing = nextMistakes[params.drill.id];
        nextMistakes[params.drill.id] = {
          itemId: params.drill.id,
          unit: params.drill.unit,
          ruleTag: params.drill.ruleTag,
          prompt: params.drill.prompt,
          correctAnswer: params.drill.answer,
          explanation: params.drill.explanation,
          missCount: (existing?.missCount ?? 0) + 1,
          lastMissedIso: new Date().toISOString(),
          resolved: false,
        };
      } else if (nextMistakes[params.drill.id]) {
        nextMistakes[params.drill.id] = {
          ...nextMistakes[params.drill.id],
          resolved: true,
        };
      }

      return {
        ...prev,
        ...streakPatch,
        xp: prev.xp + params.xpDelta,
        bestCombo: Math.max(prev.bestCombo, params.combo),
        totalAnswered: prev.totalAnswered + 1,
        totalCorrect: prev.totalCorrect + (params.correct ? 1 : 0),
        fsrsCards: nextFsrs,
        mistakes: nextMistakes,
      };
    });
  };

  const handleRateFlashcard = (card: FlashcardItem, rating: Grade) => {
    setUserState((prev) => {
      const streakPatch = updateDailyStreak(prev);
      const nextFsrs = reviewFSRSItem(prev, {
        id: card.id,
        unit: card.unit,
        kind: 'flashcard',
        ruleTag: card.category,
        rating,
      });
      return {
        ...prev,
        ...streakPatch,
        xp: prev.xp + (rating === Rating.Again ? 2 : 8),
        fsrsCards: nextFsrs,
      };
    });
  };

  const handleCompleteMockExam = (report: MockExamReport, usedDrillIds: string[]) => {
    setUserState((prev) => {
      const streakPatch = updateDailyStreak(prev);
      let nextFsrs = { ...prev.fsrsCards };
      const nextMistakes = { ...prev.mistakes };

      for (const ans of report.answers) {
        if (!ans.isExactCorrect) {
          nextFsrs = injectHighPriorityMiss(nextFsrs, ans.drillId, ans.unit, ans.ruleTag);
          const existing = nextMistakes[ans.drillId];
          nextMistakes[ans.drillId] = {
            itemId: ans.drillId,
            unit: ans.unit,
            ruleTag: ans.ruleTag,
            prompt: ans.prompt,
            correctAnswer: ans.correctAnswer,
            explanation: ans.explanation,
            missCount: (existing?.missCount ?? 0) + 1,
            lastMissedIso: new Date().toISOString(),
            resolved: false,
          };
        } else {
          nextFsrs = reviewFSRSItem(
            { ...prev, fsrsCards: nextFsrs },
            {
              id: ans.drillId,
              unit: ans.unit,
              kind: 'drill',
              ruleTag: ans.ruleTag,
              rating: Rating.Good,
            }
          );
        }
      }

      const seenMerged = Array.from(new Set([...prev.seenMockDrillIds, ...usedDrillIds]));
      // Reset seen pool gracefully once user has seen nearly the whole bank
      const nextSeen = seenMerged.length > ALL_DRILLS.length - 30 ? usedDrillIds : seenMerged;

      return {
        ...prev,
        ...streakPatch,
        xp: prev.xp + Math.round(report.strictScore * 15),
        mockExams: [report, ...prev.mockExams],
        seenMockDrillIds: nextSeen,
        fsrsCards: nextFsrs,
        mistakes: nextMistakes,
      };
    });
  };

  const buildDrillsFromIds = (ids: string[]): DrillItem[] => {
    const result: DrillItem[] = [];
    for (const id of ids) {
      if (DRILLS_BY_ID[id]) {
        result.push(DRILLS_BY_ID[id]);
      } else if (FLASHCARDS_BY_ID[id]) {
        const fc = FLASHCARDS_BY_ID[id];
        // Convert due flashcard into a crisp dictation/recall fill-blank drill
        result.push({
          id: fc.id,
          unit: fc.unit,
          type: 'fill-blank',
          category: 'vocab',
          ruleTag: `Vocab Recall (${fc.category})`,
          prompt: `Translate into Spanish: "${fc.en}"`,
          hint: fc.genderOrNote || `Example: ${fc.exampleEn}`,
          explanation: `${fc.es} — Example: "${fc.exampleEs}" (${fc.exampleEn})`,
          answer: fc.es,
          audioText: fc.audioText || fc.es,
        });
      }
    }
    return result;
  };

  const startDailyReview = () => {
    const due = getDueCards(userState).slice(0, 20);
    const drills = buildDrillsFromIds(due.map((d) => d.id));
    setOverlay({
      kind: 'session',
      title: 'FSRS Daily Review Queue',
      subtitle: 'High-priority spaced repetition (94% target retention)',
      drills,
      isDailyReview: true,
    });
  };

  const startArena = (arenaId: ArenaId) => {
    const info = getArenaLabel(arenaId);
    const pool = shuffle(getArenaDrills(arenaId)).slice(0, 20);
    setOverlay({
      kind: 'session',
      title: info.title,
      subtitle: info.subtitle,
      drills: pool,
      arenaId,
    });
  };

  const startDay14Polish = () => {
    const weakIds = getDay14WeaknessIds(userState);
    let drills = buildDrillsFromIds(weakIds).slice(0, 25);
    if (drills.length === 0) {
      // Victory lap of toughest traps across Units 1–8
      drills = shuffle(ALL_DRILLS.filter((d) => d.isTrap)).slice(0, 15);
    }
    setOverlay({
      kind: 'session',
      title: 'Day 14 • Zero-Weakness Final Polish',
      subtitle:
        weakIds.length > 0
          ? `Drilling ${drills.length} cards with Retrievability < 90% or unresolved traps`
          : 'Weakness Queue is 0! Final 20/20 Victory Lap',
      drills,
      isDay14: true,
    });
  };

  const handleSessionComplete = (summary: DrillSessionSummary) => {
    if (!overlay || overlay.kind !== 'session') return;
    setUserState((prev) => {
      const next = { ...prev };
      if (overlay.arenaId) {
        const cur = prev.arenaProgress[overlay.arenaId];
        next.arenaProgress = {
          ...prev.arenaProgress,
          [overlay.arenaId]: {
            bestScore: Math.max(cur.bestScore, summary.accuracyPct),
            completed: cur.completed || summary.accuracyPct >= 75,
            attempts: cur.attempts + 1,
          },
        };
      }
      if (overlay.isDay14) {
        const remaining = getDay14WeaknessIds(next);
        if (remaining.length === 0 || summary.accuracyPct >= 90) {
          next.day14Cleared = true;
        }
      }
      return next;
    });
  };

  const openWeaknessDrills = (drillIds: string[]) => {
    const drills = buildDrillsFromIds(drillIds);
    setOverlay({
      kind: 'session',
      title: 'Mistake Vault Sniper',
      subtitle: `Targeting your ${drills.length} highest-priority missed rules`,
      drills,
    });
  };

  const navItems: Array<{
    id: ActiveTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }> = [
    { id: 'campaign', label: '14-Day Map', icon: Map },
    { id: 'arcade', label: 'Mini-Games', icon: Gamepad2 },
    { id: 'mock', label: '20/20 Exam', icon: FileCheck2 },
    { id: 'vault', label: 'Mistake Vault', icon: ShieldAlert, badge: unresolvedMistakesCount },
  ];

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#090d16]/90 backdrop-blur-md pt-[env(safe-area-inset-top)]">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            type="button"
            onClick={() => {
              setOverlay(null);
              setTab('campaign');
            }}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center font-black text-slate-950 text-base shadow-lg shadow-amber-500/20">
              20
            </div>
            <div>
              <div className="font-black text-white leading-none tracking-tight text-base">
                Prisma <span className="text-amber-400">20</span>
              </div>
              <div className="text-[10px] font-bold text-slate-400 tracking-wider uppercase">
                A1 Exam Sprint
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/90 p-1 rounded-2xl border border-slate-800">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = !overlay && tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setOverlay(null);
                    setTab(item.id);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                    active
                      ? 'bg-amber-500 text-slate-950'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                        active ? 'bg-slate-950 text-amber-300' : 'bg-rose-500 text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Status Pills */}
          <div className="flex items-center gap-2">
            {/* Rank & XP */}
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800">
              <Trophy className="w-4 h-4 text-amber-400" />
              <div className="leading-tight">
                <div className="text-[11px] font-black text-amber-300">{rankInfo.rank}</div>
                <div className="text-[10px] text-slate-400 font-semibold">{userState.xp} XP</div>
              </div>
            </div>

            {/* Daily Streak */}
            <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs font-black">
              <Flame className="w-4 h-4 fill-orange-400 text-orange-400" />
              {userState.dailyStreak}d
            </div>

            {/* Settings & Backup */}
            <button
              type="button"
              onClick={() => setShowSettings(true)}
              className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-amber-300 transition cursor-pointer"
              title="Settings & JSON Backup"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 pt-5 pb-24 md:pb-10">
        {overlay?.kind === 'unit' ? (
          <UnitWorkspace
            unit={UNITS_BY_NUMBER[overlay.unit]}
            progress={userState.unitProgress[overlay.unit]}
            initialStage={overlay.stage}
            mode={gameMode}
            onModeChange={setGameMode}
            preferredVoice={userState.settings.preferredVoice}
            speechRate={userState.settings.speechRate}
            soundEffects={userState.settings.soundEffects}
            lenientAccents={userState.settings.lenientAccentsDefault}
            onBack={() => setOverlay(null)}
            onMarkCheatSheet={() =>
              setUserState((prev) => {
                const cur = prev.unitProgress[overlay.unit];
                return {
                  ...prev,
                  ...updateDailyStreak(prev),
                  xp: cur.cheatSheetRead ? prev.xp : prev.xp + 30,
                  unitProgress: {
                    ...prev.unitProgress,
                    [overlay.unit]: { ...cur, cheatSheetRead: true },
                  },
                };
              })
            }
            onRateFlashcard={handleRateFlashcard}
            onCompleteVocab={(bonusXp) =>
              setUserState((prev) => {
                const cur = prev.unitProgress[overlay.unit];
                return {
                  ...prev,
                  ...updateDailyStreak(prev),
                  xp: prev.xp + bonusXp,
                  unitProgress: {
                    ...prev.unitProgress,
                    [overlay.unit]: { ...cur, vocabForgeCompleted: true },
                  },
                };
              })
            }
            onRecordDrillAnswer={handleRecordDrillAnswer}
            onCompleteDrills={() =>
              setUserState((prev) => {
                const cur = prev.unitProgress[overlay.unit];
                return {
                  ...prev,
                  unitProgress: {
                    ...prev.unitProgress,
                    [overlay.unit]: { ...cur, drillsCompleted: true },
                  },
                };
              })
            }
            onCompleteBoss={(summary) =>
              setUserState((prev) => {
                const cur = prev.unitProgress[overlay.unit];
                const unlockedGold = cur.bossGoldUnlocked || summary.passed;
                return {
                  ...prev,
                  xp: prev.xp + (summary.passed && !cur.bossGoldUnlocked ? 150 : 0),
                  unitProgress: {
                    ...prev.unitProgress,
                    [overlay.unit]: {
                      ...cur,
                      bossBestScore: Math.max(cur.bossBestScore, summary.accuracyPct),
                      bossGoldUnlocked: unlockedGold,
                      bossAttempts: cur.bossAttempts + 1,
                    },
                  },
                };
              })
            }
          />
        ) : overlay?.kind === 'lingo-quest' ? (
          <LingoQuestGame
            units={ALL_UNITS}
            completedMap={userState.lingoQuestCompleted ?? {}}
            preferredVoice={userState.settings.preferredVoice}
            speechRate={userState.settings.speechRate}
            soundEffects={userState.settings.soundEffects}
            initialUnit={overlay.unitFilter}
            onCompleteLesson={({ lessonId, xpEarned, stars, accuracyPct, bestCombo }) =>
              setUserState((prev) => {
                const prevMap = prev.lingoQuestCompleted ?? {};
                const cur = prevMap[lessonId];
                return {
                  ...prev,
                  ...updateDailyStreak(prev),
                  xp: prev.xp + xpEarned,
                  bestCombo: Math.max(prev.bestCombo, bestCombo),
                  lingoQuestCompleted: {
                    ...prevMap,
                    [lessonId]: {
                      stars: Math.max(cur?.stars ?? 0, stars),
                      bestAccuracy: Math.max(cur?.bestAccuracy ?? 0, accuracyPct),
                      completions: (cur?.completions ?? 0) + 1,
                    },
                  },
                };
              })
            }
            onExit={() => setOverlay(null)}
          />
        ) : overlay?.kind === 'session' ? (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => setOverlay(null)}
              className="text-xs font-bold text-slate-400 hover:text-amber-300 cursor-pointer"
            >
              ← Back to Prisma 20
            </button>
            <DrillEngine
              title={overlay.title}
              subtitle={overlay.subtitle}
              drills={overlay.drills}
              mode={gameMode}
              onModeChange={setGameMode}
              preferredVoice={userState.settings.preferredVoice}
              speechRate={userState.settings.speechRate}
              soundEffects={userState.settings.soundEffects}
              lenientAccents={userState.settings.lenientAccentsDefault}
              onRecordAnswer={handleRecordDrillAnswer}
              onComplete={handleSessionComplete}
              onExit={() => setOverlay(null)}
            />
          </div>
        ) : tab === 'campaign' ? (
          <CampaignDashboard
            units={ALL_UNITS}
            userState={userState}
            onOpenUnit={(unit, stage = 'cheat') => setOverlay({ kind: 'unit', unit, stage })}
            onStartDailyReview={startDailyReview}
            onStartArena={startArena}
            onOpenMockExam={() => setTab('mock')}
            onStartDay14Polish={startDay14Polish}
          />
        ) : tab === 'arcade' ? (
          <MiniGameHub
            allDrills={ALL_DRILLS}
            unresolvedMistakesCount={unresolvedMistakesCount}
            lingoQuestCrowns={
              Object.values(userState.lingoQuestCompleted ?? {}).filter((c) => c.stars >= 3).length
            }
            lingoQuestCompletedCount={Object.keys(userState.lingoQuestCompleted ?? {}).length}
            onLaunchDrills={(title, subtitle, drills) =>
              setOverlay({ kind: 'session', title, subtitle, drills })
            }
            onLaunchLingoQuest={(unitFilter) =>
              setOverlay({ kind: 'lingo-quest', unitFilter })
            }
            onOpenVault={() => setTab('vault')}
          />
        ) : tab === 'mock' ? (
          <MockExamView
            allDrills={ALL_DRILLS}
            seenMockDrillIds={userState.seenMockDrillIds}
            pastExams={userState.mockExams}
            preferredVoice={userState.settings.preferredVoice}
            speechRate={userState.settings.speechRate}
            soundEffects={userState.settings.soundEffects}
            defaultLenientAccents={userState.settings.lenientAccentsDefault}
            onCompleteExam={handleCompleteMockExam}
            onDrillMissedFromExam={openWeaknessDrills}
          />
        ) : (
          <MistakeVaultView
            userState={userState}
            allDrillsById={DRILLS_BY_ID}
            onDrillWeaknesses={openWeaknessDrills}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation Bar (APK-ready) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-slate-800 bg-[#090d16]/95 backdrop-blur-md px-2 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = !overlay && tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setOverlay(null);
                setTab(item.id);
              }}
              className={`relative flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl text-[10px] font-bold transition cursor-pointer ${
                active ? 'text-amber-400' : 'text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute top-0.5 right-1 px-1.5 py-0.2 rounded-full bg-rose-500 text-white text-[9px] font-black">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Settings & JSON Backup Modal */}
      {showSettings && (
        <SettingsBackupModal
          userState={userState}
          onUpdateSettings={(patch) =>
            setUserState((prev) => ({
              ...prev,
              settings: { ...prev.settings, ...patch },
            }))
          }
          onUpdateExamDate={(isoDate) =>
            setUserState((prev) => ({ ...prev, examDateIso: isoDate }))
          }
          onImportState={(imported) => setUserState(imported)}
          onResetProgress={() => setUserState(createInitialUserState())}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}

export default App;
