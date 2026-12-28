import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Headphones,
  Info,
  KeyRound,
  Lightbulb,
  MessageSquare,
  Play,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type {
  BookExerciseBlock,
  BookGrammarBlock,
  BookLesson,
  BookSkill,
  DrillItem,
  GameMode,
  UnitNumber,
} from '../types/curriculum';
import { DrillEngine, type DrillSessionSummary } from './DrillEngine';
import { speakSpanish, type SpanishVoicePref } from '../lib/tts';

const COMPLETED_STORAGE_KEY = 'prisma20_book_completed_v1';

function loadCompletedExercises(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(COMPLETED_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
  } catch {
    return {};
  }
}

function saveCompletedExercises(map: Record<string, boolean>): void {
  try {
    localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

const SKILL_STYLES: Record<BookSkill, string> = {
  listening: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  reading: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
  speaking: 'bg-pink-500/15 text-pink-300 border-pink-500/30',
  writing: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
  grammar: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  vocab: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  review: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
};

interface BookLessonViewProps {
  unitNumber: UnitNumber;
  book: BookLesson;
  mode: GameMode;
  onModeChange: (mode: GameMode) => void;
  preferredVoice: SpanishVoicePref;
  speechRate: number;
  soundEffects: boolean;
  lenientAccents: boolean;
  onRecordDrillAnswer: (params: {
    drill: DrillItem;
    correct: boolean;
    xpDelta: number;
    combo: number;
  }) => void;
  onGoToVocab?: () => void;
}

const GrammarCard: React.FC<{
  block: BookGrammarBlock;
  preferredVoice: SpanishVoicePref;
  speechRate: number;
}> = ({ block, preferredVoice, speechRate }) => {
  return (
    <div className="rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/25 p-5 sm:p-6 space-y-4 shadow-lg shadow-black/20">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
            <BookOpen className="w-3 h-3" />
            Grammar & Reference
          </div>
          <h3 className="text-lg sm:text-xl font-extrabold text-white leading-snug">
            {block.titleEs}
          </h3>
          <p className="text-sm font-semibold text-emerald-300/90">{block.titleEn}</p>
        </div>
      </div>

      {/* Plain-English explanation */}
      <div className="space-y-2">
        {block.explanation.map((para, i) => (
          <p key={i} className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
            {para}
          </p>
        ))}
      </div>

      {/* Optional grammar table */}
      {block.table && (
        <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/80">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-900/90">
                {block.table.headers.map((h, i) => (
                  <th
                    key={i}
                    className="px-3 py-2.5 font-extrabold text-amber-300 whitespace-nowrap"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {block.table.rows.map((row, ri) => (
                <tr key={ri} className="hover:bg-slate-900/50">
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className={`px-3 py-2.5 leading-snug ${
                        ci === 0 ? 'font-bold text-white' : 'text-slate-200'
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Examples with TTS */}
      {block.examples && block.examples.length > 0 && (
        <div className="space-y-2">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Examples (tap to listen)
          </div>
          <div className="grid grid-cols-1 gap-2">
            {block.examples.map((ex, i) => (
              <button
                key={i}
                type="button"
                onClick={() =>
                  speakSpanish(ex.es, { preferred: preferredVoice, rate: speechRate })
                }
                className="w-full text-left rounded-2xl border border-slate-800 bg-slate-950/75 hover:border-emerald-500/40 p-3.5 flex items-start justify-between gap-3 transition cursor-pointer"
              >
                <div className="space-y-0.5 min-w-0">
                  <p className="text-sm font-bold text-white leading-snug">{ex.es}</p>
                  <p className="text-xs text-slate-400 leading-snug">{ex.en}</p>
                </div>
                <Volume2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Tips / watch-outs */}
      {block.tips && block.tips.length > 0 && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-3.5 space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-300">
            <Lightbulb className="w-3.5 h-3.5" />
            Tip
          </div>
          {block.tips.map((tip, i) => (
            <p key={i} className="text-xs sm:text-sm text-amber-100/95 leading-relaxed">
              {tip}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};

const ExerciseCard: React.FC<{
  block: BookExerciseBlock;
  completed: boolean;
  preferredVoice: SpanishVoicePref;
  speechRate: number;
  onStartPractice: (block: BookExerciseBlock) => void;
  onToggleDone: (blockId: string) => void;
}> = ({ block, completed, preferredVoice, speechRate, onStartPractice, onToggleDone }) => {
  const [showKey, setShowKey] = useState(false);
  const [showModel, setShowModel] = useState(false);

  return (
    <div
      className={`rounded-3xl border p-5 sm:p-6 space-y-4 transition ${
        completed
          ? 'border-emerald-500/40 bg-slate-900/90'
          : 'border-slate-800 bg-slate-900/85'
      }`}
    >
      {/* Top row: number badge + skills */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-black bg-amber-500/20 text-amber-300 border border-amber-500/35">
            Exercise {block.number}
          </span>
          {block.skills.map((skill) => (
            <span
              key={skill}
              className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${SKILL_STYLES[skill]}`}
            >
              {skill}
            </span>
          ))}
          {block.audioReconstructed && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/15 text-cyan-200 border border-cyan-500/30">
              <Headphones className="w-3 h-3" />
              TTS Audio
            </span>
          )}
        </div>

        {completed && (
          <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
            Done
          </span>
        )}
      </div>

      {/* Book instruction (ES + EN) */}
      <div className="space-y-1.5">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-base sm:text-lg font-extrabold text-white leading-snug">
            {block.instructionEs}
          </h4>
          <button
            type="button"
            onClick={() =>
              speakSpanish(block.instructionEs, { preferred: preferredVoice, rate: speechRate })
            }
            className="p-2 rounded-xl bg-slate-800 hover:bg-amber-500/20 text-amber-300 border border-slate-700 shrink-0 cursor-pointer"
            title="Listen to Spanish instruction"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-sky-200/90 leading-relaxed">{block.instructionEn}</p>
      </div>

      {/* English explanation of what the exercise trains */}
      <div className="rounded-2xl border border-slate-800 bg-slate-950/75 p-3.5 flex items-start gap-2.5">
        <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{block.explanation}</p>
      </div>

      {/* Optional context passage (dialogues, cards, invitation) */}
      {block.context && (
        <div className="rounded-2xl border border-indigo-500/30 bg-indigo-950/20 p-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-300">
              {block.contextTitle || 'Textbook Material'}
            </span>
            <button
              type="button"
              onClick={() =>
                speakSpanish(block.context!, { preferred: preferredVoice, rate: speechRate })
              }
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-200 text-xs font-bold cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" />
              Listen
            </button>
          </div>
          <p className="text-sm text-slate-100 leading-relaxed whitespace-pre-line">
            {block.context}
          </p>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        {block.items.length > 0 ? (
          <button
            type="button"
            onClick={() => onStartPractice(block)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm transition cursor-pointer shadow-md shadow-amber-500/15"
          >
            <Play className="w-4 h-4 fill-current" />
            {completed ? 'Practice Again' : 'Practice Exercise'} ({block.items.length}{' '}
            {block.items.length === 1 ? 'item' : 'items'})
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onToggleDone(block.id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm border transition cursor-pointer ${
              completed
                ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-white'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {completed ? 'Completed (tap to undo)' : 'Mark Reflection Done'}
          </button>
        )}

        {block.modelAnswer && block.modelAnswer.length > 0 && (
          <button
            type="button"
            onClick={() => setShowModel((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5 text-pink-300" />
            {showModel ? 'Hide Model Answer' : 'Model Answer'}
          </button>
        )}

        {block.answerKey && block.answerKey.length > 0 && (
          <button
            type="button"
            onClick={() => setShowKey((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition cursor-pointer"
          >
            {showKey ? (
              <EyeOff className="w-3.5 h-3.5 text-amber-300" />
            ) : (
              <Eye className="w-3.5 h-3.5 text-amber-300" />
            )}
            {showKey ? 'Hide Answer Key' : 'Answer Key'}
          </button>
        )}
      </div>

      {/* Expandable Model Answer */}
      {showModel && block.modelAnswer && (
        <div className="rounded-2xl border border-pink-500/30 bg-pink-950/20 p-4 space-y-2">
          <div className="text-xs font-extrabold uppercase tracking-wider text-pink-300">
            Model Answer (tap any line to hear it)
          </div>
          <div className="space-y-2">
            {block.modelAnswer.map((line, i) => (
              <button
                key={i}
                type="button"
                onClick={() =>
                  speakSpanish(line.es, { preferred: preferredVoice, rate: speechRate })
                }
                className="w-full text-left rounded-xl bg-slate-950/75 border border-slate-800 hover:border-pink-500/40 p-3 flex items-start justify-between gap-2 transition cursor-pointer"
              >
                <div className="space-y-0.5">
                  <p className="text-sm font-bold text-white">{line.es}</p>
                  <p className="text-xs text-slate-400">{line.en}</p>
                </div>
                <Volume2 className="w-4 h-4 text-pink-300 shrink-0 mt-0.5" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Expandable Answer Key */}
      {showKey && block.answerKey && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-950/20 p-4 space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-300">
            <KeyRound className="w-3.5 h-3.5" />
            Textbook Answer Key
          </div>
          <ul className="space-y-1 text-xs sm:text-sm text-amber-100">
            {block.answerKey.map((ans, i) => (
              <li key={i} className="leading-relaxed">
                • {ans}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export const BookLessonView: React.FC<BookLessonViewProps> = ({
  unitNumber,
  book,
  mode,
  onModeChange,
  preferredVoice,
  speechRate,
  soundEffects,
  lenientAccents,
  onRecordDrillAnswer,
  onGoToVocab,
}) => {
  const [sectionIdx, setSectionIdx] = useState(0);
  const [showObjectives, setShowObjectives] = useState(false);
  const [completedMap, setCompletedMap] = useState<Record<string, boolean>>(() =>
    loadCompletedExercises()
  );
  const [activeExercise, setActiveExercise] = useState<BookExerciseBlock | null>(null);
  const [drillSessionKey, setDrillSessionKey] = useState(0);

  useEffect(() => {
    saveCompletedExercises(completedMap);
  }, [completedMap]);

  const allExercises = useMemo(
    () =>
      book.sections.flatMap((s) =>
        s.blocks.filter((b): b is BookExerciseBlock => b.kind === 'exercise')
      ),
    [book]
  );

  const completedCount = useMemo(
    () => allExercises.filter((e) => completedMap[e.id]).length,
    [allExercises, completedMap]
  );

  const currentSection = book.sections[sectionIdx] ?? book.sections[0];

  const handleToggleDone = (id: string) => {
    setCompletedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleExerciseComplete = (_summary: DrillSessionSummary) => {
    if (!activeExercise) return;
    setCompletedMap((prev) => ({ ...prev, [activeExercise.id]: true }));
  };

  // Active Exercise Drill Engine Mode
  if (activeExercise) {
    return (
      <div className="space-y-4 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/90 p-3.5">
          <button
            type="button"
            onClick={() => setActiveExercise(null)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Textbook
          </button>
          <span className="text-xs font-bold text-amber-300">
            Unit {unitNumber} • Exercise {activeExercise.number}
          </span>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4 space-y-1">
          <p className="text-sm font-bold text-white">{activeExercise.instructionEs}</p>
          <p className="text-xs text-sky-200/90">{activeExercise.instructionEn}</p>
        </div>

        <DrillEngine
          key={`book-ex-${activeExercise.id}-${drillSessionKey}`}
          title={`Exercise ${activeExercise.number}`}
          subtitle={activeExercise.instructionEn}
          drills={activeExercise.items}
          mode={mode}
          onModeChange={onModeChange}
          preferredVoice={preferredVoice}
          speechRate={speechRate}
          soundEffects={soundEffects}
          lenientAccents={lenientAccents}
          onRecordAnswer={onRecordDrillAnswer}
          onComplete={handleExerciseComplete}
          onExit={() => setActiveExercise(null)}
        />
      </div>
    );
  }

  const pct =
    allExercises.length > 0 ? Math.round((completedCount / allExercises.length) * 100) : 0;

  return (
    <div className="space-y-5 pb-10">
      {/* Book Lesson Banner */}
      <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/25 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-amber-400">
              <BookMarked className="w-4 h-4" />
              Complete Textbook Walkthrough • {book.pages}
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white">{book.bookTitle}</h2>
            <p className="text-xs sm:text-sm text-slate-300">
              Every grammar box and every exercise from the book, in exact page order, with
              plain-English explanations.
            </p>
          </div>

          <div className="text-right shrink-0">
            <div className="text-xs font-bold text-slate-400">Exercises Done</div>
            <div className="text-lg font-black text-emerald-400">
              {completedCount} / {allExercises.length}
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        {/* Unit Objectives Toggle */}
        <button
          type="button"
          onClick={() => setShowObjectives((v) => !v)}
          className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl bg-slate-950/75 border border-slate-800 hover:border-slate-700 text-xs font-bold text-slate-200 transition cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            Unit Learning Objectives (Book Overview)
          </span>
          {showObjectives ? (
            <ChevronUp className="w-4 h-4 text-slate-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400" />
          )}
        </button>

        {showObjectives && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {book.objectives.map((obj, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-800 bg-slate-950/80 p-3.5 space-y-1.5"
              >
                <div className="text-xs font-extrabold text-amber-300">{obj.label}</div>
                <ul className="space-y-1 text-xs text-slate-300">
                  {obj.items.map((item, j) => (
                    <li key={j} className="leading-snug">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Section Navigation Pills */}
      <div className="flex flex-wrap gap-2">
        {book.sections.map((sec, idx) => {
          const secExercises = sec.blocks.filter(
            (b): b is BookExerciseBlock => b.kind === 'exercise'
          );
          const secDone =
            secExercises.length > 0 && secExercises.every((e) => completedMap[e.id]);
          const active = idx === sectionIdx;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => setSectionIdx(idx)}
              className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                active
                  ? 'bg-amber-500 border-amber-400 text-slate-950'
                  : secDone
                  ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/25'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600'
              }`}
            >
              <span className="font-black">{sec.number}.</span>
              <span className="truncate max-w-[160px] sm:max-w-none">{sec.titleEs}</span>
              {secDone && !active && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
            </button>
          );
        })}
      </div>

      {/* Active Section Header */}
      {currentSection && (
        <div className="space-y-4">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 space-y-1.5">
            <div className="flex items-center justify-between gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
              <span>Section {currentSection.number}</span>
              <span className="text-slate-400">{currentSection.pages}</span>
            </div>
            <h3 className="text-xl font-black text-white">{currentSection.titleEs}</h3>
            <p className="text-sm font-semibold text-sky-300">{currentSection.titleEn}</p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-1">
              {currentSection.intro}
            </p>
          </div>

          {/* Blocks in exact book order */}
          <div className="space-y-4">
            {currentSection.blocks.map((block) =>
              block.kind === 'grammar' ? (
                <GrammarCard
                  key={block.id}
                  block={block}
                  preferredVoice={preferredVoice}
                  speechRate={speechRate}
                />
              ) : (
                <ExerciseCard
                  key={block.id}
                  block={block}
                  completed={Boolean(completedMap[block.id])}
                  preferredVoice={preferredVoice}
                  speechRate={speechRate}
                  onStartPractice={(exBlock) => {
                    setActiveExercise(exBlock);
                    setDrillSessionKey((k) => k + 1);
                  }}
                  onToggleDone={handleToggleDone}
                />
              )
            )}
          </div>

          {/* Bottom Prev / Next Section bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              disabled={sectionIdx === 0}
              onClick={() => {
                setSectionIdx((i) => Math.max(0, i - 1));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-600 disabled:opacity-40 text-slate-200 text-xs font-bold transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous Section
            </button>

            {sectionIdx < book.sections.length - 1 ? (
              <button
                type="button"
                onClick={() => {
                  setSectionIdx((i) => Math.min(book.sections.length - 1, i + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold transition cursor-pointer"
              >
                Next: {book.sections[sectionIdx + 1].titleEs}
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              onGoToVocab && (
                <button
                  type="button"
                  onClick={onGoToVocab}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold transition cursor-pointer"
                >
                  Open Full Word List & Flashcards
                  <ArrowRight className="w-4 h-4" />
                </button>
              )
            )}
          </div>
        </div>
      )}
    </div>
  );
};
