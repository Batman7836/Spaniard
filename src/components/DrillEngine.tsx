import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  Heart,
  HelpCircle,
  RotateCcw,
  Shield,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import type { DrillItem, GameMode } from '../types/curriculum';
import { SpanishCharBar } from './SpanishCharBar';
import { gradeSpanishAnswer, type GradeResult } from '../lib/textCheck';
import { speakSpanish, type SpanishVoicePref } from '../lib/tts';
import { calculateAnswerXp, getComboMultiplier } from '../lib/srs';
import { playSound } from '../lib/sound';

export interface DrillSessionSummary {
  total: number;
  correct: number;
  accuracyPct: number;
  xpEarned: number;
  bestCombo: number;
  heartsLeft: number;
  passed: boolean;
  missedIds: string[];
}

interface DrillEngineProps {
  title: string;
  subtitle?: string;
  drills: DrillItem[];
  mode: GameMode;
  onModeChange?: (mode: GameMode) => void;
  allowModeToggle?: boolean;
  /** Boss Battle / Arena / Timed challenge settings */
  isBossBattle?: boolean;
  passThresholdPct?: number; // default 85 for boss
  timeLimitSeconds?: number; // total timer for boss, or per-question in hardcore
  preferredVoice: SpanishVoicePref;
  speechRate: number;
  soundEffects: boolean;
  lenientAccents?: boolean;
  onRecordAnswer: (params: {
    drill: DrillItem;
    correct: boolean;
    xpDelta: number;
    combo: number;
  }) => void;
  onComplete: (summary: DrillSessionSummary) => void;
  onExit: () => void;
}

const PRONOUN_META = [
  { key: 'yo', label: 'yo', inBoot: true },
  { key: 'tu', label: 'tú', inBoot: true },
  { key: 'el', label: 'él / ella / usted', inBoot: true },
  { key: 'nosotros', label: 'nosotros/as', inBoot: false },
  { key: 'vosotros', label: 'vosotros/as', inBoot: false },
  { key: 'ellos', label: 'ellos / ellas / ustedes', inBoot: true },
] as const;

type PronounKey = (typeof PRONOUN_META)[number]['key'];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const DrillEngine: React.FC<DrillEngineProps> = ({
  title,
  subtitle,
  drills,
  mode,
  onModeChange,
  allowModeToggle = true,
  isBossBattle = false,
  passThresholdPct = 85,
  timeLimitSeconds,
  preferredVoice,
  speechRate,
  soundEffects,
  lenientAccents = false,
  onRecordAnswer,
  onComplete,
  onExit,
}) => {
  const [idx, setIdx] = useState(0);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [missedIds, setMissedIds] = useState<string[]>([]);
  const [hearts, setHearts] = useState(3);
  const [showHint, setShowHint] = useState(false);

  // Per-item input state
  const [typedAnswer, setTypedAnswer] = useState('');
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [chosenTiles, setChosenTiles] = useState<number[]>([]);
  const [gridInputs, setGridInputs] = useState<Record<PronounKey, string>>({
    yo: '',
    tu: '',
    el: '',
    nosotros: '',
    vosotros: '',
    ellos: '',
  });
  const [activeGridKey, setActiveGridKey] = useState<PronounKey>('yo');

  // Feedback state
  const [submitted, setSubmitted] = useState(false);
  const [lastCorrect, setLastCorrect] = useState(false);
  const [lastGrade, setLastGrade] = useState<GradeResult | null>(null);
  const [gridResults, setGridResults] = useState<Record<PronounKey, boolean> | null>(null);
  const [finished, setFinished] = useState(false);
  const [failedOutOfHearts, setFailedOutOfHearts] = useState(false);

  // Timers
  const itemStartRef = useRef<number>(Date.now());
  const textInputRef = useRef<HTMLInputElement | null>(null);
  const gridInputRefs = useRef<Partial<Record<PronounKey, HTMLInputElement | null>>>({});

  const totalTimerInit = timeLimitSeconds ?? (isBossBattle ? 300 : undefined);
  const [secondsLeft, setSecondsLeft] = useState<number | null>(
    totalTimerInit ?? (mode === 'hardcore' ? 25 : null)
  );

  const current = drills[idx];

  // Shuffled tiles for tile-order drills
  const shuffledTiles = useMemo(() => {
    if (!current || current.type !== 'tile-order' || !current.tiles) return [];
    const indexed = current.tiles.map((text, i) => ({ text, origIndex: i }));
    return shuffle(indexed);
  }, [current]);

  // Reset per-question state when index changes
  useEffect(() => {
    itemStartRef.current = Date.now();
    setTypedAnswer('');
    setSelectedOption(null);
    setChosenTiles([]);
    setShowHint(false);
    setSubmitted(false);
    setLastCorrect(false);
    setLastGrade(null);
    setGridResults(null);

    if (current?.type === 'conjugation-grid' && current.conjugation) {
      const targets = current.conjugation.targetPronouns ?? ['yo', 'tu', 'el', 'nosotros', 'vosotros', 'ellos'];
      const initial: Record<PronounKey, string> = {
        yo: targets.includes('yo') ? '' : current.conjugation.forms.yo,
        tu: targets.includes('tu') ? '' : current.conjugation.forms.tu,
        el: targets.includes('el') ? '' : current.conjugation.forms.el,
        nosotros: targets.includes('nosotros') ? '' : current.conjugation.forms.nosotros,
        vosotros: targets.includes('vosotros') ? '' : current.conjugation.forms.vosotros,
        ellos: targets.includes('ellos') ? '' : current.conjugation.forms.ellos,
      };
      setGridInputs(initial);
      setActiveGridKey(targets[0] ?? 'yo');
    }

    if (!totalTimerInit) {
      setSecondsLeft(mode === 'hardcore' ? 25 : null);
    }

    // Auto-play audio for dictation drills
    if (current?.type === 'dictation' && current.audioText) {
      const t = window.setTimeout(() => {
        speakSpanish(current.audioText!, {
          preferred: preferredVoice,
          rate: current.audioRate ?? speechRate,
        });
      }, 250);
      return () => window.clearTimeout(t);
    }
  }, [idx, current, mode, totalTimerInit, preferredVoice, speechRate]);

  // Countdown tick
  useEffect(() => {
    if (finished || secondsLeft === null) return;
    if (submitted && !totalTimerInit) return; // pause per-question timer after answering

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev === null) return null;
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [finished, submitted, secondsLeft === null, totalTimerInit]);

  // Handle timer reaching 0
  useEffect(() => {
    if (secondsLeft !== 0 || finished) return;
    if (totalTimerInit) {
      // Total exam/boss timer expired
      finalizeSession(correctCount, sessionXp, bestCombo, hearts, missedIds);
    } else if (!submitted) {
      // Hardcore per-question timer expired -> count as wrong
      commitOutcome(false, null);
    }
  }, [secondsLeft]);

  const finalizeSession = (
    finalCorrect: number,
    finalXp: number,
    finalBestCombo: number,
    finalHearts: number,
    finalMissed: string[]
  ) => {
    setFinished(true);
    const total = Math.max(1, drills.length);
    const accuracyPct = Math.round((finalCorrect / total) * 100);
    const passed = isBossBattle
      ? accuracyPct >= passThresholdPct && finalHearts > 0
      : finalHearts > 0;
    if (passed) {
      playSound('victory', soundEffects);
    }
    onComplete({
      total: drills.length,
      correct: finalCorrect,
      accuracyPct,
      xpEarned: finalXp,
      bestCombo: finalBestCombo,
      heartsLeft: finalHearts,
      passed,
      missedIds: finalMissed,
    });
  };

  const commitOutcome = (isCorrect: boolean, grade: GradeResult | null) => {
    if (!current || submitted) return;
    const responseMs = Date.now() - itemStartRef.current;
    const nextCombo = isCorrect ? combo + 1 : 0;
    const nextBest = Math.max(bestCombo, nextCombo);
    const xpDelta = calculateAnswerXp({
      correct: isCorrect,
      combo: nextCombo,
      responseMs,
      hardcore: mode === 'hardcore' || isBossBattle,
    });

    setSubmitted(true);
    setLastCorrect(isCorrect);
    setLastGrade(grade);
    setCombo(nextCombo);
    setBestCombo(nextBest);
    setSessionXp((x) => x + xpDelta);

    const nextCorrect = isCorrect ? correctCount + 1 : correctCount;
    const nextMissed = isCorrect ? missedIds : [...missedIds, current.id];
    const nextHearts = !isCorrect && mode === 'hardcore' ? Math.max(0, hearts - 1) : hearts;

    setCorrectCount(nextCorrect);
    setMissedIds(nextMissed);
    setHearts(nextHearts);

    if (isCorrect) {
      playSound(nextCombo >= 3 && nextCombo % 3 === 0 ? 'combo' : 'correct', soundEffects);
    } else {
      playSound('wrong', soundEffects);
    }

    onRecordAnswer({
      drill: current,
      correct: isCorrect,
      xpDelta,
      combo: nextCombo,
    });

    if (nextHearts === 0 && mode === 'hardcore') {
      setFailedOutOfHearts(true);
    }
  };

  const handleSubmit = (overrideChoice?: string) => {
    if (!current || submitted) return;

    if (
      current.type === 'multiple-choice' ||
      current.type === 'reading-cloze' ||
      (current.type === 'dictation' && current.options && current.options.length > 0)
    ) {
      const picked = overrideChoice ?? selectedOption;
      if (!picked) return;
      setSelectedOption(picked);
      const isCorrect = picked === current.answer;
      commitOutcome(isCorrect, null);
      return;
    }

    if (current.type === 'fill-blank' || current.type === 'dictation') {
      if (!typedAnswer.trim()) return;
      const grade = gradeSpanishAnswer(
        typedAnswer,
        current.answer,
        current.acceptedAnswers ?? [],
        lenientAccents
      );
      commitOutcome(grade.isCorrect, grade);
      return;
    }

    if (current.type === 'tile-order') {
      const built = chosenTiles.map((i) => shuffledTiles[i]?.text ?? '').join(' ');
      if (!built.trim()) return;
      const grade = gradeSpanishAnswer(built, current.answer, current.acceptedAnswers ?? [], false);
      commitOutcome(grade.isCorrect, grade);
      return;
    }

    if (current.type === 'conjugation-grid' && current.conjugation) {
      const targets = current.conjugation.targetPronouns ?? [
        'yo',
        'tu',
        'el',
        'nosotros',
        'vosotros',
        'ellos',
      ];
      const results = {} as Record<PronounKey, boolean>;
      let allRight = true;
      for (const p of PRONOUN_META) {
        if (!targets.includes(p.key)) {
          results[p.key] = true;
          continue;
        }
        const g = gradeSpanishAnswer(
          gridInputs[p.key] ?? '',
          current.conjugation.forms[p.key],
          [],
          lenientAccents
        );
        results[p.key] = g.isCorrect;
        if (!g.isCorrect) allRight = false;
      }
      setGridResults(results);
      commitOutcome(allRight, null);
    }
  };

  const handleNext = () => {
    if (failedOutOfHearts) {
      finalizeSession(correctCount, sessionXp, bestCombo, hearts, missedIds);
      return;
    }
    if (idx + 1 >= drills.length) {
      finalizeSession(correctCount, sessionXp, bestCombo, hearts, missedIds);
    } else {
      setIdx(idx + 1);
    }
  };

  const insertCharIntoMainInput = (ch: string) => {
    const el = textInputRef.current;
    if (!el) {
      setTypedAnswer((prev) => prev + ch);
      return;
    }
    const start = el.selectionStart ?? typedAnswer.length;
    const end = el.selectionEnd ?? typedAnswer.length;
    const next = typedAnswer.slice(0, start) + ch + typedAnswer.slice(end);
    setTypedAnswer(next);
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + ch.length, start + ch.length);
    });
  };

  const insertCharIntoGrid = (ch: string) => {
    const key = activeGridKey;
    const el = gridInputRefs.current[key];
    const val = gridInputs[key] ?? '';
    if (!el) {
      setGridInputs((prev) => ({ ...prev, [key]: val + ch }));
      return;
    }
    const start = el.selectionStart ?? val.length;
    const end = el.selectionEnd ?? val.length;
    const next = val.slice(0, start) + ch + val.slice(end);
    setGridInputs((prev) => ({ ...prev, [key]: next }));
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + ch.length, start + ch.length);
    });
  };

  if (drills.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center space-y-4">
        <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
        <h3 className="text-xl font-bold text-white">Nothing Due Right Now!</h3>
        <p className="text-sm text-slate-400">Your queue is completely clear.</p>
        <button
          type="button"
          onClick={onExit}
          className="px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm cursor-pointer"
        >
          Back to Campaign
        </button>
      </div>
    );
  }

  if (finished) {
    const accuracyPct = Math.round((correctCount / Math.max(1, drills.length)) * 100);
    const passed = isBossBattle ? accuracyPct >= passThresholdPct && hearts > 0 : !failedOutOfHearts;
    return (
      <div className="max-w-xl mx-auto rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/25 p-6 sm:p-8 text-center space-y-5 shadow-2xl">
        <div
          className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center ${
            passed
              ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
              : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
          }`}
        >
          {passed ? <Award className="w-9 h-9" /> : <AlertTriangle className="w-9 h-9" />}
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">
            {failedOutOfHearts
              ? 'Out of Hearts!'
              : isBossBattle
              ? passed
                ? 'Boss Defeated — Gold Badge Unlocked!'
                : `Boss Survived (${accuracyPct}% / ${passThresholdPct}% needed)`
              : 'Session Complete!'}
          </h2>
          <p className="text-sm text-slate-400 mt-1">{title}</p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5">
            <div className="text-xs text-slate-400">Accuracy</div>
            <div
              className={`text-2xl font-black mt-0.5 ${
                accuracyPct >= 85 ? 'text-emerald-400' : 'text-amber-300'
              }`}
            >
              {accuracyPct}%
            </div>
            <div className="text-[11px] text-slate-500">
              {correctCount}/{drills.length}
            </div>
          </div>
          <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5">
            <div className="text-xs text-slate-400">XP Earned</div>
            <div className="text-2xl font-black text-amber-400 mt-0.5">+{sessionXp}</div>
            <div className="text-[11px] text-slate-500">
              {mode === 'hardcore' || isBossBattle ? '2x Hardcore' : 'Practice'}
            </div>
          </div>
          <div className="rounded-2xl bg-slate-950/80 border border-slate-800 p-3.5">
            <div className="text-xs text-slate-400">Best Combo</div>
            <div className="text-2xl font-black text-orange-400 mt-0.5">{bestCombo}x</div>
            <div className="text-[11px] text-slate-500">
              {missedIds.length > 0 ? `${missedIds.length} → Vault` : 'Flawless!'}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={onExit}
            className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition cursor-pointer"
          >
            Continue Campaign
          </button>
        </div>
      </div>
    );
  }

  const miniGameBadge = (() => {
    switch (current.type) {
      case 'conjugation-grid':
        return { label: 'Conjugation Forge', color: 'text-violet-300 bg-violet-500/15 border-violet-500/30' };
      case 'tile-order':
        return { label: 'Sentence & Dialogue Builder', color: 'text-sky-300 bg-sky-500/15 border-sky-500/30' };
      case 'dictation':
        return { label: 'Audio Dictation & Spelling Blitz', color: 'text-cyan-300 bg-cyan-500/15 border-cyan-500/30' };
      case 'reading-cloze':
        return { label: 'Cloze Reading & Culture', color: 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30' };
      default:
        return { label: 'Trap Sniper', color: 'text-amber-300 bg-amber-500/15 border-amber-500/30' };
    }
  })();

  const mult = getComboMultiplier(combo);
  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="max-w-3xl mx-auto space-y-4 pb-8">
      {/* Top HUD */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">{title}</div>
            {subtitle && <div className="text-xs text-slate-500">{subtitle}</div>}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Mode Toggle */}
            {allowModeToggle && !isBossBattle && onModeChange && (
              <div className="flex items-center bg-slate-950 rounded-lg p-0.5 border border-slate-800 text-xs">
                <button
                  type="button"
                  onClick={() => onModeChange('practice')}
                  className={`px-2.5 py-1 rounded-md font-bold transition cursor-pointer ${
                    mode === 'practice'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Practice
                </button>
                <button
                  type="button"
                  onClick={() => onModeChange('hardcore')}
                  className={`px-2.5 py-1 rounded-md font-bold transition cursor-pointer ${
                    mode === 'hardcore'
                      ? 'bg-rose-500/25 text-rose-300'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Hardcore 2x
                </button>
              </div>
            )}

            {/* Hearts in Hardcore */}
            {mode === 'hardcore' && (
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-950/40 border border-rose-500/30">
                {[0, 1, 2].map((h) => (
                  <Heart
                    key={h}
                    className={`w-4 h-4 ${
                      h < hearts ? 'text-rose-500 fill-rose-500' : 'text-slate-700'
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Timer */}
            {secondsLeft !== null && (
              <div
                className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-bold tabular-nums ${
                  secondsLeft <= 10
                    ? 'bg-rose-500/20 border-rose-500/50 text-rose-300 animate-pulse'
                    : 'bg-slate-800 border-slate-700 text-slate-200'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                {formatTime(secondsLeft)}
              </div>
            )}

            {/* Combo */}
            {combo >= 2 && (
              <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-orange-500/20 border border-orange-500/40 text-orange-300 text-xs font-black">
                <Flame className="w-3.5 h-3.5" />
                {combo} ({mult}x)
              </div>
            )}

            <div className="px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold">
              +{sessionXp} XP
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-emerald-400 transition-all duration-300"
              style={{ width: `${Math.round(((idx + (submitted ? 1 : 0)) / drills.length) * 100)}%` }}
            />
          </div>
          <span className="text-xs font-bold text-slate-400 tabular-nums">
            {idx + 1} / {drills.length}
          </span>
        </div>
      </div>

      {/* Main Drill Card */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-5 sm:p-7 space-y-5 shadow-2xl">
        {/* Badges Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold border ${miniGameBadge.color}`}>
              {miniGameBadge.label}
            </span>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-800 text-slate-300">
              Unit {current.unit} • {current.ruleTag}
            </span>
            {current.isTrap && (
              <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-500/15 text-rose-300 border border-rose-500/30 flex items-center gap-1">
                <Shield className="w-3 h-3" /> Exam Trap
              </span>
            )}
          </div>

          {mode === 'practice' && !isBossBattle && current.hint && !submitted && (
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="flex items-center gap-1 text-xs font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
              {showHint ? 'Hide Hint' : 'Hint'}
            </button>
          )}
        </div>

        {/* Reading Passage if reading-cloze */}
        {current.type === 'reading-cloze' && current.passage && (
          <div className="rounded-2xl border border-emerald-500/25 bg-slate-950/90 p-4 sm:p-5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <BookOpen className="w-4 h-4" />
                {current.passageTitle || 'Lectura A1'}
              </div>
              <button
                type="button"
                onClick={() =>
                  speakSpanish(current.passage!, { preferred: preferredVoice, rate: speechRate })
                }
                className="flex items-center gap-1 text-xs font-semibold text-slate-300 hover:text-amber-300 bg-slate-800 px-2.5 py-1 rounded-lg cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Read Aloud
              </button>
            </div>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed whitespace-pre-line">
              {current.passage}
            </p>
          </div>
        )}

        {/* Prompt */}
        <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">{current.prompt}</h3>

        {/* Hint Box */}
        {showHint && current.hint && !submitted && (
          <div className="rounded-xl bg-amber-500/10 border border-amber-500/30 px-4 py-2.5 text-xs sm:text-sm text-amber-200">
            <strong>Hint:</strong> {current.hint}
          </div>
        )}

        {/* Dictation Audio Controls */}
        {current.type === 'dictation' && current.audioText && (
          <div className="flex flex-wrap items-center gap-3 p-4 rounded-2xl bg-slate-950/80 border border-cyan-500/30">
            <button
              type="button"
              onClick={() =>
                speakSpanish(current.audioText!, {
                  preferred: preferredVoice,
                  rate: current.audioRate ?? speechRate,
                })
              }
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition cursor-pointer"
            >
              <Volume2 className="w-5 h-5" />
              Play Audio ({preferredVoice})
            </button>
            <button
              type="button"
              onClick={() =>
                speakSpanish(current.audioText!, {
                  preferred: preferredVoice,
                  rate: 0.7,
                })
              }
              className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-cyan-400" />
              Slow (0.7x)
            </button>
          </div>
        )}

        {/* INTERACTION BODY BY DRILL TYPE */}

        {/* 1. Multiple Choice / Reading Cloze / Minimal Pair Dictation */}
        {(current.type === 'multiple-choice' ||
          current.type === 'reading-cloze' ||
          (current.type === 'dictation' && current.options && current.options.length > 0)) &&
          current.options && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {current.options.map((opt, oIdx) => {
                const isSelected = selectedOption === opt;
                const isAnswer = opt === current.answer;
                let style =
                  'bg-slate-950/70 border-slate-800 hover:border-amber-500/50 text-slate-100';
                if (submitted) {
                  if (isAnswer) {
                    style = 'bg-emerald-500/20 border-emerald-400 text-emerald-100';
                  } else if (isSelected && !isAnswer) {
                    style = 'bg-rose-500/20 border-rose-500 text-rose-200';
                  } else {
                    style = 'bg-slate-950/40 border-slate-800/60 text-slate-500';
                  }
                } else if (isSelected) {
                  style = 'bg-amber-500/20 border-amber-400 text-amber-100';
                }

                return (
                  <button
                    key={oIdx}
                    type="button"
                    disabled={submitted}
                    onClick={() => handleSubmit(opt)}
                    className={`text-left px-4 py-3.5 rounded-2xl border font-semibold text-sm sm:text-base transition flex items-center gap-3 cursor-pointer disabled:cursor-default ${style}`}
                  >
                    <span className="w-6 h-6 rounded-lg bg-slate-800/90 text-xs font-bold flex items-center justify-center shrink-0 text-slate-300">
                      {String.fromCharCode(65 + oIdx)}
                    </span>
                    <span className="flex-1">{opt}</span>
                    {submitted && isAnswer && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    )}
                    {submitted && isSelected && !isAnswer && (
                      <XCircle className="w-5 h-5 text-rose-400 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

        {/* 2. Fill-in-the-blank & Typed Dictation */}
        {(current.type === 'fill-blank' ||
          (current.type === 'dictation' && (!current.options || current.options.length === 0))) && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSubmit();
            }}
            className="space-y-2"
          >
            <input
              ref={textInputRef}
              type="text"
              value={typedAnswer}
              disabled={submitted}
              autoComplete="off"
              spellCheck={false}
              onChange={(e) => setTypedAnswer(e.target.value)}
              placeholder="Type your exact Spanish answer (use the character bar below)..."
              className="w-full px-4 py-3.5 rounded-2xl bg-slate-950 border border-slate-700 focus:border-amber-400 focus:outline-none text-white text-base font-semibold placeholder:text-slate-500"
            />
            <SpanishCharBar onInsert={insertCharIntoMainInput} disabled={submitted} />
            {!submitted && (
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={!typedAnswer.trim()}
                  className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold text-sm transition cursor-pointer"
                >
                  Check Answer
                </button>
              </div>
            )}
          </form>
        )}

        {/* 3. Sentence & Dialogue Builder (Tile Order) */}
        {current.type === 'tile-order' && current.tiles && (
          <div className="space-y-4">
            {/* Constructed sentence tray */}
            <div className="min-h-[64px] rounded-2xl border-2 border-dashed border-slate-700 bg-slate-950/80 p-3 flex flex-wrap items-center gap-2">
              {chosenTiles.length === 0 ? (
                <span className="text-sm text-slate-500 px-1">
                  Tap word tiles below in the right Spanish order...
                </span>
              ) : (
                chosenTiles.map((tileIdx, pos) => (
                  <button
                    key={`${tileIdx}-${pos}`}
                    type="button"
                    disabled={submitted}
                    onClick={() =>
                      setChosenTiles((prev) => prev.filter((_, i) => i !== pos))
                    }
                    className="px-3.5 py-2 rounded-xl bg-sky-500/20 border border-sky-400/50 text-sky-100 font-bold text-sm hover:bg-rose-500/20 hover:border-rose-400 transition cursor-pointer"
                  >
                    {shuffledTiles[tileIdx]?.text}
                  </button>
                ))
              )}
            </div>

            {/* Available word tiles */}
            <div className="flex flex-wrap gap-2">
              {shuffledTiles.map((tile, sIdx) => {
                const used = chosenTiles.includes(sIdx);
                return (
                  <button
                    key={sIdx}
                    type="button"
                    disabled={used || submitted}
                    onClick={() => setChosenTiles((prev) => [...prev, sIdx])}
                    className={`px-3.5 py-2 rounded-xl border font-semibold text-sm transition cursor-pointer ${
                      used
                        ? 'bg-slate-900 border-slate-800 text-slate-600 opacity-40 cursor-default'
                        : 'bg-slate-800 border-slate-700 hover:border-amber-400 hover:text-amber-200 text-white active:scale-95'
                    }`}
                  >
                    {tile.text}
                  </button>
                );
              })}
            </div>

            {!submitted && (
              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  disabled={chosenTiles.length === 0}
                  onClick={() => handleSubmit()}
                  className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-bold text-sm transition cursor-pointer"
                >
                  Verify Sentence
                </button>
                <button
                  type="button"
                  disabled={chosenTiles.length === 0}
                  onClick={() => setChosenTiles([])}
                  className="flex items-center gap-1.5 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Clear
                </button>
              </div>
            )}
          </div>
        )}

        {/* 4. Conjugation Forge with Visual BOOT Highlight */}
        {current.type === 'conjugation-grid' && current.conjugation && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-950/90 border border-violet-500/30 px-4 py-3">
              <div>
                <span className="text-xl font-black text-violet-300">
                  {current.conjugation.infinitive}
                </span>
                <span className="text-sm text-slate-400 ml-2">
                  ({current.conjugation.meaning})
                </span>
              </div>
              {current.conjugation.stemChange && (
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  Pattern: {current.conjugation.stemChange}
                </span>
              )}
            </div>

            {(current.conjugation.stemChange === 'e>ie' ||
              current.conjugation.stemChange === 'o>ue') && (
              <div className="text-xs text-amber-200/90 bg-amber-500/10 border border-amber-500/25 rounded-xl px-3.5 py-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <span>
                  <strong>BOOT RULE:</strong> Pronouns outlined in{' '}
                  <span className="text-amber-300 font-bold">gold</span> sit inside the stem-changing
                  boot. <strong>nosotros</strong> &amp; <strong>vosotros</strong> stay outside — NO
                  stem change!
                </span>
              </div>
            )}

            {/* 2-Column Conjugation Grid (Singular left, Plural right -> forms the classic Boot shape!) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Singular column: yo, tu, el (ALL inside boot) */}
              <div className="space-y-2.5">
                {(['yo', 'tu', 'el'] as PronounKey[]).map((key) => {
                  const meta = PRONOUN_META.find((m) => m.key === key)!;
                  const isBoot =
                    current.conjugation?.stemChange === 'e>ie' ||
                    current.conjugation?.stemChange === 'o>ue';
                  const targets = current.conjugation?.targetPronouns ?? [
                    'yo',
                    'tu',
                    'el',
                    'nosotros',
                    'vosotros',
                    'ellos',
                  ];
                  const isEditable = targets.includes(key);
                  const res = gridResults?.[key];

                  return (
                    <div
                      key={key}
                      className={`rounded-xl p-2.5 border transition ${
                        isBoot
                          ? 'border-amber-500/45 bg-amber-500/5'
                          : 'border-slate-800 bg-slate-950/60'
                      }`}
                    >
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        {meta.label}{' '}
                        {isBoot && <span className="text-amber-400">• BOOT</span>}
                      </label>
                      <input
                        ref={(el) => {
                          gridInputRefs.current[key] = el;
                        }}
                        type="text"
                        disabled={!isEditable || submitted}
                        value={gridInputs[key]}
                        onFocus={() => setActiveGridKey(key)}
                        onChange={(e) =>
                          setGridInputs((prev) => ({ ...prev, [key]: e.target.value }))
                        }
                        placeholder={isEditable ? 'Conjugate...' : ''}
                        className={`w-full px-3 py-2 rounded-lg text-sm font-bold focus:outline-none border ${
                          !isEditable
                            ? 'bg-slate-900/60 border-slate-800 text-slate-400'
                            : submitted
                            ? res
                              ? 'bg-emerald-500/15 border-emerald-500 text-emerald-200'
                              : 'bg-rose-500/15 border-rose-500 text-rose-200'
                            : 'bg-slate-950 border-slate-700 focus:border-amber-400 text-white'
                        }`}
                      />
                      {submitted && res === false && (
                        <div className="text-xs text-emerald-400 font-bold mt-1">
                          ✓ {current.conjugation?.forms[key]}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Plural column: nosotros, vosotros (outside boot), ellos (inside boot toe!) */}
              <div className="space-y-2.5">
                {(['nosotros', 'vosotros', 'ellos'] as PronounKey[]).map((key) => {
                  const meta = PRONOUN_META.find((m) => m.key === key)!;
                  const isBootVerb =
                    current.conjugation?.stemChange === 'e>ie' ||
                    current.conjugation?.stemChange === 'o>ue';
                  const inBoot = isBootVerb && meta.inBoot;
                  const outsideBoot = isBootVerb && !meta.inBoot;
                  const targets = current.conjugation?.targetPronouns ?? [
                    'yo',
                    'tu',
                    'el',
                    'nosotros',
                    'vosotros',
                    'ellos',
                  ];
                  const isEditable = targets.includes(key);
                  const res = gridResults?.[key];

                  return (
                    <div
                      key={key}
                      className={`rounded-xl p-2.5 border transition ${
                        inBoot
                          ? 'border-amber-500/45 bg-amber-500/5'
                          : outsideBoot
                          ? 'border-sky-500/35 bg-sky-500/5'
                          : 'border-slate-800 bg-slate-950/60'
                      }`}
                    >
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                        {meta.label}{' '}
                        {inBoot && <span className="text-amber-400">• BOOT TOE</span>}
                        {outsideBoot && (
                          <span className="text-sky-400">• NO STEM CHANGE</span>
                        )}
                      </label>
                      <input
                        ref={(el) => {
                          gridInputRefs.current[key] = el;
                        }}
                        type="text"
                        disabled={!isEditable || submitted}
                        value={gridInputs[key]}
                        onFocus={() => setActiveGridKey(key)}
                        onChange={(e) =>
                          setGridInputs((prev) => ({ ...prev, [key]: e.target.value }))
                        }
                        placeholder={isEditable ? 'Conjugate...' : ''}
                        className={`w-full px-3 py-2 rounded-lg text-sm font-bold focus:outline-none border ${
                          !isEditable
                            ? 'bg-slate-900/60 border-slate-800 text-slate-400'
                            : submitted
                            ? res
                              ? 'bg-emerald-500/15 border-emerald-500 text-emerald-200'
                              : 'bg-rose-500/15 border-rose-500 text-rose-200'
                            : 'bg-slate-950 border-slate-700 focus:border-amber-400 text-white'
                        }`}
                      />
                      {submitted && res === false && (
                        <div className="text-xs text-emerald-400 font-bold mt-1">
                          ✓ {current.conjugation?.forms[key]}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <SpanishCharBar onInsert={insertCharIntoGrid} disabled={submitted} compact />

            {!submitted && (
              <button
                type="button"
                onClick={() => handleSubmit()}
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition cursor-pointer"
              >
                Forge Conjugation
              </button>
            )}
          </div>
        )}

        {/* Instant Explanation Feedback Banner */}
        {submitted && (
          <div
            className={`rounded-2xl border p-4 space-y-2 ${
              lastCorrect
                ? 'bg-emerald-500/10 border-emerald-500/40'
                : 'bg-rose-500/10 border-rose-500/40'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-extrabold text-sm sm:text-base">
                {lastCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span className="text-emerald-300">¡Excelente! Correct.</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-400" />
                    <span className="text-rose-300">
                      {lastGrade?.isAccentOnlyError
                        ? 'Accent / Punctuation Trap!'
                        : 'Not quite — added to FSRS high-priority queue.'}
                    </span>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() =>
                  speakSpanish(current.audioText || current.answer, {
                    preferred: preferredVoice,
                    rate: speechRate,
                  })
                }
                className="flex items-center gap-1 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 px-2.5 py-1.5 rounded-lg cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5 text-amber-300" /> Listen
              </button>
            </div>

            {/* Exact Accent Diff Alert */}
            {lastGrade?.isAccentOnlyError && lastGrade.accentDiffs.length > 0 && (
              <div className="text-xs font-semibold text-rose-300 bg-rose-950/60 border border-rose-500/30 rounded-lg px-3 py-2">
                Accent check: {lastGrade.accentDiffs.join(' • ')}
              </div>
            )}

            {!lastCorrect && current.type !== 'conjugation-grid' && (
              <div className="text-sm text-white">
                Correct answer:{' '}
                <strong className="text-emerald-300">{current.answer}</strong>
              </div>
            )}

            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              {current.explanation}
            </p>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={handleNext}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white hover:bg-amber-300 text-slate-950 font-extrabold text-sm transition cursor-pointer"
              >
                {failedOutOfHearts
                  ? 'View Results'
                  : idx + 1 >= drills.length
                  ? 'Finish Session'
                  : 'Next Question'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
