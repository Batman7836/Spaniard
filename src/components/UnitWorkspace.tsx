import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookMarked,
  BookOpen,
  CheckCircle2,
  Crown,
  Layers,
  Swords,
  Target,
} from 'lucide-react';
import type { Grade } from 'ts-fsrs';
import type {
  DrillItem,
  FlashcardItem,
  GameMode,
  UnitData,
  UnitProgress,
} from '../types/curriculum';
import { CheatSheetView } from './CheatSheetView';
import { BookLessonView } from './BookLessonView';
import { VocabForgeView } from './VocabForgeView';
import { DrillEngine, type DrillSessionSummary } from './DrillEngine';
import type { SpanishVoicePref } from '../lib/tts';

export type UnitStage = 'cheat' | 'book' | 'vocab' | 'drills' | 'boss';

interface UnitWorkspaceProps {
  unit: UnitData;
  progress: UnitProgress;
  initialStage: UnitStage;
  mode: GameMode;
  onModeChange: (mode: GameMode) => void;
  preferredVoice: SpanishVoicePref;
  speechRate: number;
  soundEffects: boolean;
  lenientAccents: boolean;
  onBack: () => void;
  onMarkCheatSheet: () => void;
  onRateFlashcard: (card: FlashcardItem, rating: Grade) => void;
  onCompleteVocab: (bonusXp: number) => void;
  onRecordDrillAnswer: (params: {
    drill: DrillItem;
    correct: boolean;
    xpDelta: number;
    combo: number;
  }) => void;
  onCompleteDrills: (summary: DrillSessionSummary) => void;
  onCompleteBoss: (summary: DrillSessionSummary) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const UnitWorkspace: React.FC<UnitWorkspaceProps> = ({
  unit,
  progress,
  initialStage,
  mode,
  onModeChange,
  preferredVoice,
  speechRate,
  soundEffects,
  lenientAccents,
  onBack,
  onMarkCheatSheet,
  onRateFlashcard,
  onCompleteVocab,
  onRecordDrillAnswer,
  onCompleteDrills,
  onCompleteBoss,
}) => {
  const [stage, setStage] = useState<UnitStage>(initialStage);
  const [drillSubset, setDrillSubset] = useState<'all' | 'traps' | 'verbs' | 'audio' | 'reading'>('all');
  const [sessionKey, setSessionKey] = useState(0);

  const stageDrills = useMemo(() => {
    let pool = unit.drills;
    if (drillSubset === 'traps') {
      pool = unit.drills.filter((d) => d.isTrap || d.type === 'multiple-choice' || d.type === 'fill-blank');
    } else if (drillSubset === 'verbs') {
      pool = unit.drills.filter((d) => d.type === 'conjugation-grid' || d.category === 'grammar');
    } else if (drillSubset === 'audio') {
      pool = unit.drills.filter((d) => d.type === 'dictation' || d.category === 'orthography');
    } else if (drillSubset === 'reading') {
      pool = unit.drills.filter((d) => d.type === 'reading-cloze' || d.type === 'tile-order');
    }
    return shuffle(pool).slice(0, 15);
  }, [unit.drills, drillSubset, sessionKey]);

  const bossDrills = useMemo(() => {
    const traps = shuffle(unit.drills.filter((d) => d.isTrap));
    const others = shuffle(unit.drills.filter((d) => !d.isTrap));
    return [...traps, ...others].slice(0, 15);
  }, [unit.drills, sessionKey]);

  const tabs: Array<{
    id: UnitStage;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    done: boolean;
  }> = [
    ...(unit.book
      ? [{ id: 'book' as const, label: 'Textbook', icon: BookMarked, done: false }]
      : []),
    { id: 'cheat', label: 'Cheat Sheet', icon: BookOpen, done: progress.cheatSheetRead },
    { id: 'vocab', label: `Vocab (${unit.flashcards.length})`, icon: Layers, done: progress.vocabForgeCompleted },
    { id: 'drills', label: 'Trap & Drills', icon: Target, done: progress.drillsCompleted },
    { id: 'boss', label: 'Boss Battle', icon: Swords, done: progress.bossGoldUnlocked },
  ];

  return (
    <div className="space-y-5">
      {/* Unit Header & 4-Stage Stepper */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition cursor-pointer"
              title="Back to Campaign"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-black uppercase tracking-wider text-amber-400">
                  Day {unit.unit} • Unit {unit.unit}
                </span>
                {progress.bossGoldUnlocked && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black bg-amber-500/20 text-amber-300 border border-amber-500/40">
                    <Crown className="w-3 h-3" /> GOLD MASTERED
                  </span>
                )}
              </div>
              <h1 className="text-lg sm:text-xl font-black text-white">{unit.title}</h1>
            </div>
          </div>
        </div>

        <div className={`grid grid-cols-2 ${unit.book ? 'sm:grid-cols-5' : 'sm:grid-cols-4'} gap-2`}>
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = stage === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setStage(t.id);
                  setSessionKey((k) => k + 1);
                }}
                className={`px-3 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  active
                    ? 'bg-amber-500 border-amber-400 text-slate-950'
                    : t.done
                    ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/25'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
                }`}
              >
                {t.done && !active ? (
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Body */}
      {stage === 'book' && unit.book && (
        <BookLessonView
          unitNumber={unit.unit}
          book={unit.book}
          mode={mode}
          onModeChange={onModeChange}
          preferredVoice={preferredVoice}
          speechRate={speechRate}
          soundEffects={soundEffects}
          lenientAccents={lenientAccents}
          onRecordDrillAnswer={onRecordDrillAnswer}
          onGoToVocab={() => setStage('vocab')}
        />
      )}

      {stage === 'cheat' && (
        <CheatSheetView
          unit={unit}
          isRead={progress.cheatSheetRead}
          preferredVoice={preferredVoice}
          speechRate={speechRate}
          onComplete={onMarkCheatSheet}
          onStartVocab={() => setStage('vocab')}
        />
      )}

      {stage === 'vocab' && (
        <VocabForgeView
          unit={unit}
          preferredVoice={preferredVoice}
          speechRate={speechRate}
          soundEffects={soundEffects}
          isCompleted={progress.vocabForgeCompleted}
          onRateFlashcard={onRateFlashcard}
          onCompleteStage={onCompleteVocab}
          onNextStage={() => {
            setStage('drills');
            setSessionKey((k) => k + 1);
          }}
        />
      )}

      {stage === 'drills' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ['all', 'Mixed 15'],
                ['traps', 'Exam Traps'],
                ['verbs', 'Grammar & Verbs'],
                ['audio', 'Audio & Spelling'],
                ['reading', 'Reading & Dialogues'],
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setDrillSubset(k);
                  setSessionKey((s) => s + 1);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  drillSubset === k
                    ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {lbl}
              </button>
            ))}
          </div>

          <DrillEngine
            key={`drills-${unit.unit}-${drillSubset}-${sessionKey}`}
            title={`Unit ${unit.unit} • Trap Sniper & Drills`}
            subtitle={unit.title}
            drills={stageDrills}
            mode={mode}
            onModeChange={onModeChange}
            preferredVoice={preferredVoice}
            speechRate={speechRate}
            soundEffects={soundEffects}
            lenientAccents={lenientAccents}
            onRecordAnswer={onRecordDrillAnswer}
            onComplete={onCompleteDrills}
            onExit={() => {
              setStage('boss');
              setSessionKey((k) => k + 1);
            }}
          />
        </div>
      )}

      {stage === 'boss' && (
        <DrillEngine
          key={`boss-${unit.unit}-${sessionKey}`}
          title={`Unit ${unit.unit} Boss Battle`}
          subtitle="15 Timed Questions • Score ≥ 85% to unlock Gold Badge"
          drills={bossDrills}
          mode="hardcore"
          allowModeToggle={false}
          isBossBattle
          passThresholdPct={85}
          timeLimitSeconds={360}
          preferredVoice={preferredVoice}
          speechRate={speechRate}
          soundEffects={soundEffects}
          lenientAccents={lenientAccents}
          onRecordAnswer={onRecordDrillAnswer}
          onComplete={onCompleteBoss}
          onExit={onBack}
        />
      )}
    </div>
  );
};
