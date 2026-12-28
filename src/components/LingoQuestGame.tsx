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
import {
  LINGO_LESSONS_BY_UNIT,
  type LingoLessonDef,
  type LingoStep,
} from '../data/lingoQuestData';
import { speakSpanish, type SpanishVoicePref } from '../lib/tts';
import { playSound } from '../lib/sound';
import {
  CharacterAvatar,
  ConfettiBurst,
  LingoIllustration,
  PacoMascot,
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

interface ChapterTheme {
  unit: UnitNumber;
  bannerBg: string;
  nodeBg: string;
  nodeBorder: string;
  ringColor: string;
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
    scenicLeft: 'sun-morning',
    scenicRight: 'world-map',
  },
  2: {
    unit: 2,
    bannerBg: 'from-sky-600 to-blue-700 border-sky-400/40',
    nodeBg: 'bg-sky-500 hover:bg-sky-400',
    nodeBorder: 'border-sky-700',
    ringColor: 'ring-sky-400/50',
    scenicLeft: 'classroom-book',
    scenicRight: 'colors-palette',
  },
  3: {
    unit: 3,
    bannerBg: 'from-amber-500 to-orange-600 border-amber-300/50',
    nodeBg: 'bg-amber-500 hover:bg-amber-400',
    nodeBorder: 'border-amber-700',
    ringColor: 'ring-amber-400/50',
    scenicLeft: 'numbers-math',
    scenicRight: 'hot-fan',
  },
  4: {
    unit: 4,
    bannerBg: 'from-violet-600 to-purple-700 border-violet-400/40',
    nodeBg: 'bg-violet-500 hover:bg-violet-400',
    nodeBorder: 'border-violet-700',
    ringColor: 'ring-violet-400/50',
    scenicLeft: 'city-street',
    scenicRight: 'living-room',
  },
  5: {
    unit: 5,
    bannerBg: 'from-pink-600 to-rose-700 border-pink-400/40',
    nodeBg: 'bg-pink-500 hover:bg-pink-400',
    nodeBorder: 'border-pink-700',
    ringColor: 'ring-pink-400/50',
    scenicLeft: 'family',
    scenicRight: 'clothes-glasses',
  },
  6: {
    unit: 6,
    bannerBg: 'from-cyan-600 to-sky-700 border-cyan-400/40',
    nodeBg: 'bg-cyan-500 hover:bg-cyan-400',
    nodeBorder: 'border-cyan-700',
    ringColor: 'ring-cyan-400/50',
    scenicLeft: 'metro-train',
    scenicRight: 'compass-sign',
  },
  7: {
    unit: 7,
    bannerBg: 'from-indigo-600 to-violet-700 border-indigo-400/40',
    nodeBg: 'bg-indigo-500 hover:bg-indigo-400',
    nodeBorder: 'border-indigo-700',
    ringColor: 'ring-indigo-400/50',
    scenicLeft: 'clock-8',
    scenicRight: 'shower',
  },
  8: {
    unit: 8,
    bannerBg: 'from-orange-600 to-red-600 border-orange-400/40',
    nodeBg: 'bg-orange-500 hover:bg-orange-400',
    nodeBorder: 'border-orange-800',
    ringColor: 'ring-orange-400/50',
    scenicLeft: 'salad-diet',
    scenicRight: 'headache',
  },
};

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Prepare a lesson's 10 unique steps by shuffling answer option order inside each step
 * without altering the curated non-repeating sequence.
 */
function prepareLessonSteps(lesson: LingoLessonDef): LingoStep[] {
  return lesson.steps.map((step) => {
    if (step.kind === 'picture-match') {
      return { ...step, choices: shuffle(step.choices) };
    }
    if (step.kind === 'dialogue-chat' || step.kind === 'fill-gap' || step.kind === 'classify-tap') {
      return { ...step, options: shuffle(step.options) };
    }
    return step;
  });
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
    lesson: LingoLessonDef;
    unit: UnitData;
    steps: LingoStep[];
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

  const nextRecommendedNodeId = useMemo(() => {
    for (const u of visibleUnits) {
      const lessons = LINGO_LESSONS_BY_UNIT[u.unit] ?? [];
      for (const l of lessons) {
        if (!completedMap[l.id]) return l.id;
      }
    }
    return visibleUnits[0] ? `lq-u${visibleUnits[0].unit}-1` : 'lq-u1-1';
  }, [visibleUnits, completedMap]);

  const totalCrowns = Object.values(completedMap).filter((c) => c.stars >= 3).length;
  const totalCompletedNodes = Object.keys(completedMap).length;

  const startLesson = (unit: UnitData, lesson: LingoLessonDef) => {
    const steps = prepareLessonSteps(lesson);
    setActiveLesson({ lesson, unit, steps });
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

  // Auto-play audio on listening, picture, dialogue & audio-tagged classify prompts
  useEffect(() => {
    if (!currentStep || lessonFinished) return;
    let toSpeak: string | null = null;
    if (currentStep.kind === 'listen-tiles') toSpeak = currentStep.audioText;
    else if (currentStep.kind === 'picture-match') toSpeak = currentStep.audioText;
    else if (currentStep.kind === 'dialogue-chat') toSpeak = currentStep.incomingEs;
    else if (currentStep.kind === 'classify-tap' && currentStep.audioText) {
      toSpeak = currentStep.audioText;
    }

    if (toSpeak) {
      const t = window.setTimeout(() => {
        speakSpanish(toSpeak!, { preferred: preferredVoice, rate: speechRate });
      }, 260);
      return () => window.clearTimeout(t);
    }
  }, [stepIdx, activeLesson?.lesson.id, lessonFinished]);

  const registerOutcome = (
    isCorrect: boolean,
    solutionText: string | undefined,
    explanation: string
  ) => {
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

  const getStepSolutionText = (step: LingoStep): string | undefined => {
    if (step.kind === 'picture-match') {
      return step.choices.find((c) => c.correct)?.labelEs;
    }
    if (step.kind === 'dialogue-chat' || step.kind === 'fill-gap' || step.kind === 'classify-tap') {
      return step.answer;
    }
    if (step.kind === 'listen-tiles' || step.kind === 'word-bank') {
      return step.correctTokens.join(' ');
    }
    return undefined;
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

    if (currentStep.kind === 'dialogue-chat' || currentStep.kind === 'classify-tap') {
      if (!selectedChoice) return;
      const isCorrect = selectedChoice === currentStep.answer;
      registerOutcome(isCorrect, currentStep.answer, currentStep.explanation);
      return;
    }

    if (currentStep.kind === 'fill-gap') {
      if (!selectedChoice) return;
      const isCorrect = selectedChoice === currentStep.answer;
      registerOutcome(isCorrect, currentStep.answer, currentStep.explanation);
      speakSpanish(currentStep.fullAudioEs, { preferred: preferredVoice, rate: speechRate });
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
      const stars = accuracyPct >= 90 && pairMistakes === 0 ? 3 : accuracyPct >= 70 ? 2 : 1;
      const bonusXp = stars * 20;
      const finalXp = lessonXp + bonusXp;
      setLessonXp(finalXp);
      setLessonFinished('won');
      playSound('victory', soundEffects);
      onCompleteLesson({
        lessonId: activeLesson.lesson.id,
        unit: activeLesson.lesson.unit,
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
    const stars = won ? (accuracyPct >= 90 && pairMistakes === 0 ? 3 : accuracyPct >= 70 ? 2 : 1) : 0;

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
              ? `Unit ${activeLesson.unit.unit} • ${activeLesson.lesson.title} (${activeLesson.steps.length} steps)`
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
            onClick={() => startLesson(activeLesson.unit, activeLesson.lesson)}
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
    const totalSteps = activeLesson.steps.length;
    const progressPct = Math.round(((stepIdx + (feedback ? 1 : 0)) / Math.max(1, totalSteps)) * 100);

    const mascotMood: MascotMood = feedback
      ? feedback.correct
        ? 'happy'
        : 'sad'
      : combo >= 3
      ? 'happy'
      : 'thinking';

    const mascotLine = feedback
      ? feedback.correct
        ? combo >= 4
          ? `${combo} in a row! ¡Imparable!`
          : '¡Excelente trabajo!'
        : '¡Casi! Check the grammar tip below.'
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
      : currentStep.kind === 'fill-gap'
      ? 'Tap the word that fits the gap!'
      : currentStep.kind === 'classify-tap'
      ? 'Spot the right Spanish rule!'
      : 'Build the Spanish sentence!';

    const canCheck =
      currentStep.kind === 'pair-match'
        ? false
        : currentStep.kind === 'listen-tiles' || currentStep.kind === 'word-bank'
        ? chosenTileIds.length > 0
        : Boolean(selectedChoice);

    return (
      <div className="max-w-2xl mx-auto flex flex-col min-h-[76vh] justify-between gap-5 pb-6">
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
                style={{ width: `${Math.max(5, progressPct)}%` }}
              >
                <div className="absolute inset-x-2 top-0.5 h-1 rounded-full bg-white/35" />
              </div>
            </div>

            <span className="text-xs font-black text-slate-400 tabular-nums shrink-0">
              {stepIdx + 1}/{totalSteps}
            </span>

            {/* 5 Hearts */}
            <div className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-950/50 border border-rose-500/30 shrink-0">
              <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
              <span className="text-sm font-black text-rose-300 tabular-nums">{hearts}</span>
            </div>
          </div>

          {/* Paco Mascot & Speech Bubble */}
          <div className="flex items-center gap-3 px-1">
            <PacoMascot mood={mascotMood} className="w-16 h-16 shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 truncate">
                Unit {activeLesson.unit.unit} • {activeLesson.lesson.title}
              </div>
              <div className="mt-1 inline-flex flex-wrap items-center gap-2 rounded-2xl bg-slate-900 border border-slate-700/80 px-4 py-2 text-xs sm:text-sm font-bold text-slate-100 shadow-md">
                <span>{mascotLine}</span>
                {combo >= 2 && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-500/20 text-orange-300 text-[11px] font-black">
                    <Flame className="w-3 h-3" /> {combo}x
                  </span>
                )}
              </div>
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

          {/* 2. FILL-GAP (INLINE SENTENCE COMPLETION) */}
          {currentStep.kind === 'fill-gap' && (
            <div className="space-y-5">
              <div className="rounded-3xl bg-slate-900 border border-slate-800 p-5 sm:p-6 space-y-3 shadow-lg">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-300 text-[11px] font-extrabold uppercase tracking-wider">
                    {currentStep.badge}
                  </span>
                  {feedback && (
                    <button
                      type="button"
                      onClick={() =>
                        speakSpanish(currentStep.fullAudioEs, {
                          preferred: preferredVoice,
                          rate: speechRate,
                        })
                      }
                      className="p-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 cursor-pointer"
                      title="Listen to full sentence"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <p className="text-lg sm:text-xl font-extrabold text-white leading-relaxed">
                  <span>{currentStep.sentenceBefore}</span>
                  <span
                    className={`inline-block mx-1 px-3 py-0.5 rounded-xl border-2 align-baseline transition ${
                      feedback
                        ? feedback.correct
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                          : 'bg-rose-500/20 border-rose-400 text-rose-200'
                        : selectedChoice
                        ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                        : 'bg-slate-950 border-dashed border-amber-400/60 text-amber-400/70'
                    }`}
                  >
                    {selectedChoice || '______'}
                  </span>
                  <span>{currentStep.sentenceAfter}</span>
                </p>

                <p className="text-xs sm:text-sm text-slate-400">{currentStep.translationHint}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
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
                      className={`px-4 py-4 rounded-2xl border-2 border-b-4 font-extrabold text-sm sm:text-base text-center transition cursor-pointer disabled:cursor-default ${
                        showRight
                          ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                          : showWrong
                          ? 'bg-rose-500/20 border-rose-500 text-rose-200 animate-shake'
                          : isPicked
                          ? 'bg-sky-500/20 border-sky-400 text-white'
                          : 'bg-slate-900 border-slate-700 hover:border-amber-400/70 text-slate-100'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* 3. CLASSIFY-TAP (GRAMMAR / PHONETICS / CULTURE CONTRAST) */}
          {currentStep.kind === 'classify-tap' && (
            <div className="space-y-4">
              <div className="rounded-3xl bg-slate-900 border border-slate-800 p-5 space-y-3 shadow-lg">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-full bg-violet-500/15 border border-violet-500/35 text-violet-300 text-[11px] font-extrabold uppercase tracking-wider">
                    {currentStep.badge}
                  </span>
                  {currentStep.audioText && (
                    <button
                      type="button"
                      onClick={() =>
                        speakSpanish(currentStep.audioText!, {
                          preferred: preferredVoice,
                          rate: speechRate,
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 text-xs font-bold cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" /> Listen
                    </button>
                  )}
                </div>

                <div className="rounded-2xl bg-slate-950/85 border border-slate-800 px-4 py-3 text-base sm:text-lg font-black text-amber-300 text-center">
                  {currentStep.highlightEs}
                </div>

                <p className="text-sm sm:text-base font-bold text-white leading-snug">
                  {currentStep.prompt}
                </p>
              </div>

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

          {/* 4. DIALOGUE CHAT */}
          {currentStep.kind === 'dialogue-chat' && (
            <div className="space-y-4">
              <div className="text-xs font-extrabold uppercase tracking-wider text-sky-400">
                Complete the Spanish conversation
              </div>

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

          {/* 5. LISTEN & TAP WORD BANK / 6. WORD BANK TRANSLATION */}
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
                    Meaning hint:{' '}
                    <span className="text-slate-200 font-semibold">
                      “{currentStep.translationHint}”
                    </span>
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
                        onClick={() =>
                          setChosenTileIds((prev) => prev.filter((id) => id !== tileId))
                        }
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
                      onClick={() => setChosenTileIds((prev) => [...prev, tok.id])}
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

          {/* 7. MATCH PAIRS BLITZ */}
          {currentStep.kind === 'pair-match' && pairColumns && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-extrabold uppercase tracking-wider text-amber-400">
                  {currentStep.promptLabel || 'Tap the matching Spanish & English pairs'}
                </div>
                <span className="text-xs font-bold text-emerald-400 shrink-0">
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
                  registerOutcome(false, getStepSolutionText(currentStep), currentStep.explanation)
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
  const xOffsets = [
    'translate-x-0',
    '-translate-x-10 sm:-translate-x-14',
    'translate-x-10 sm:translate-x-14',
  ];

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
              240 Unique Steps • Nuevo Prisma A1
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Lingo Quest Path
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5 leading-relaxed">
              24 non-repeating 10-step lessons matching every section of Units 1–8 — picture cards,
              gap fills, chats, listening tiles, grammar contrasts &amp; pair matching!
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
          const lessons = LINGO_LESSONS_BY_UNIT[unit.unit] ?? [];
          const doneInChapter = lessons.filter((l) => Boolean(completedMap[l.id])).length;

          return (
            <section key={unit.unit} className="space-y-6">
              {/* Chapter Banner */}
              <div
                className={`rounded-3xl border bg-gradient-to-r p-5 flex items-center justify-between gap-4 shadow-xl ${theme.bannerBg}`}
              >
                <div>
                  <div className="text-[11px] font-black uppercase tracking-widest text-white/80">
                    Chapter {unit.unit} • {doneInChapter}/{lessons.length} Lessons (30 unique steps)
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
                <div className="pointer-events-none absolute left-2 sm:left-6 top-8 opacity-75">
                  <LingoIllustration id={theme.scenicLeft} className="w-16 h-16 sm:w-20 sm:h-20" />
                </div>
                <div className="pointer-events-none absolute right-2 sm:right-6 bottom-8 opacity-75">
                  <LingoIllustration id={theme.scenicRight} className="w-16 h-16 sm:w-20 sm:h-20" />
                </div>

                <div className="pointer-events-none absolute inset-y-8 left-1/2 -translate-x-1/2 w-1 border-l-4 border-dotted border-slate-800" />

                {lessons.map((lesson, nIdx) => {
                  const record = completedMap[lesson.id];
                  const isNext = lesson.id === nextRecommendedNodeId;
                  const offsetClass = xOffsets[nIdx % xOffsets.length];
                  const isCrownNode = lesson.slot === 3;

                  return (
                    <div
                      key={lesson.id}
                      className={`relative z-10 flex flex-col items-center ${offsetClass}`}
                    >
                      {isNext && (
                        <div className="mb-2 px-3.5 py-1 rounded-xl bg-white text-slate-950 font-black text-xs tracking-wider shadow-lg animate-bounce">
                          START
                        </div>
                      )}

                      <div className="flex items-center gap-3">
                        {isNext && (
                          <div className="hidden sm:block -ml-20">
                            <PacoMascot mood="idle" className="w-16 h-16" />
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => startLesson(unit, lesson)}
                          className={`group relative w-20 h-20 rounded-full border-b-[7px] active:border-b-0 active:translate-y-1.5 flex items-center justify-center shadow-xl transition cursor-pointer ${
                            record
                              ? 'bg-amber-400 hover:bg-amber-300 border-amber-600 ring-4 ring-amber-400/30'
                              : isNext
                              ? `${theme.nodeBg} ${theme.nodeBorder} ring-4 ${theme.ringColor}`
                              : `${theme.nodeBg} ${theme.nodeBorder} opacity-90 hover:opacity-100`
                          }`}
                          title={`${lesson.title} (${lesson.steps.length} unique steps)`}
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

                      <div className="mt-2 text-center max-w-[220px]">
                        <div className="text-xs sm:text-sm font-extrabold text-white leading-tight">
                          {lesson.title}
                        </div>
                        <div className="text-[10px] font-bold text-emerald-400/90 mt-0.5">
                          {lesson.steps.length} unique steps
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
                          <div className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                            {lesson.subtitle}
                          </div>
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
