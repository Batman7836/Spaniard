import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Clock,
  FileCheck2,
  Play,
  ShieldAlert,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  DrillItem,
  ExamCategory,
  MockExamAnswerRecord,
  MockExamReport,
} from '../types/curriculum';
import { SpanishCharBar } from './SpanishCharBar';
import { gradeSpanishAnswer } from '../lib/textCheck';
import { speakSpanish, type SpanishVoicePref } from '../lib/tts';
import { playSound } from '../lib/sound';

interface MockExamViewProps {
  allDrills: DrillItem[];
  seenMockDrillIds: string[];
  pastExams: MockExamReport[];
  preferredVoice: SpanishVoicePref;
  speechRate: number;
  soundEffects: boolean;
  defaultLenientAccents: boolean;
  onCompleteExam: (report: MockExamReport, usedDrillIds: string[]) => void;
  onDrillMissedFromExam: (drillIds: string[]) => void;
}

const EXAM_WEIGHTS: Record<ExamCategory, { label: string; points: number }> = {
  grammar: { label: 'Grammar & Conjugation', points: 6 },
  vocab: { label: 'Vocabulary & Collocations', points: 4 },
  functional: { label: 'Functional Communication & Dialogues', points: 4 },
  orthography: { label: 'Orthography, Numbers & Time', points: 3 },
  reading: { label: 'Reading Comprehension & Cultural Trivia', points: 3 },
};

const EXAM_DURATION_SECONDS = 25 * 60; // 25 minutes for 20 university-style questions

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generateWeightedExam(allDrills: DrillItem[], seenIds: string[]): DrillItem[] {
  const seenSet = new Set(seenIds);
  // Exclude conjugation-grid from single-point quick mock slots or include MC/fill-blank/dictation/reading/tile-order
  const eligible = allDrills.filter((d) => d.type !== 'conjugation-grid');
  const picked: DrillItem[] = [];
  const usedIds = new Set<string>();

  const categories: ExamCategory[] = ['grammar', 'vocab', 'functional', 'orthography', 'reading'];
  for (const cat of categories) {
    const needed = EXAM_WEIGHTS[cat].points;
    const pool = eligible.filter((d) => d.category === cat);
    const unseen = shuffle(pool.filter((d) => !seenSet.has(d.id)));
    const seen = shuffle(pool.filter((d) => seenSet.has(d.id)));
    const ordered = [...unseen, ...seen];

    let count = 0;
    for (const item of ordered) {
      if (count >= needed) break;
      if (!usedIds.has(item.id)) {
        usedIds.add(item.id);
        picked.push(item);
        count++;
      }
    }
  }
  return picked;
}

export const MockExamView: React.FC<MockExamViewProps> = ({
  allDrills,
  seenMockDrillIds,
  pastExams,
  preferredVoice,
  speechRate,
  soundEffects,
  defaultLenientAccents,
  onCompleteExam,
  onDrillMissedFromExam,
}) => {
  const [phase, setPhase] = useState<'lobby' | 'running' | 'report'>('lobby');
  const [examQuestions, setExamQuestions] = useState<DrillItem[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [responses, setResponses] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(EXAM_DURATION_SECONDS);
  const [lenientAccents, setLenientAccents] = useState(defaultLenientAccents);
  const [activeReport, setActiveReport] = useState<MockExamReport | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const startExam = () => {
    const qs = generateWeightedExam(allDrills, seenMockDrillIds);
    setExamQuestions(qs);
    setResponses({});
    setCurrentIdx(0);
    setSecondsLeft(EXAM_DURATION_SECONDS);
    setActiveReport(null);
    setPhase('running');
  };

  // Timer
  useEffect(() => {
    if (phase !== 'running') return;
    const t = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) return 0;
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [phase]);

  useEffect(() => {
    if (phase === 'running' && secondsLeft === 0) {
      submitExam();
    }
  }, [secondsLeft, phase]);

  const currentQ = examQuestions[currentIdx];

  const shuffledTiles = useMemo(() => {
    if (!currentQ || currentQ.type !== 'tile-order' || !currentQ.tiles) return [];
    return shuffle(currentQ.tiles);
  }, [currentQ]);

  const submitExam = () => {
    const durationSeconds = EXAM_DURATION_SECONDS - secondsLeft;
    let strictTotal = 0;
    let lenientTotal = 0;

    const categoryScores: Record<ExamCategory, { earned: number; max: number }> = {
      grammar: { earned: 0, max: 6 },
      vocab: { earned: 0, max: 4 },
      functional: { earned: 0, max: 4 },
      orthography: { earned: 0, max: 3 },
      reading: { earned: 0, max: 3 },
    };

    const answers: MockExamAnswerRecord[] = examQuestions.map((q) => {
      const userAnswer = (responses[q.id] ?? '').trim();
      const isObjective =
        q.type === 'multiple-choice' ||
        q.type === 'reading-cloze' ||
        (q.type === 'dictation' && Boolean(q.options && q.options.length > 0));

      let isExactCorrect = false;
      let isAccentOnlyError = false;
      let accentDiffs: string[] = [];
      let strictPts = 0;
      let lenientPts = 0;

      if (isObjective) {
        isExactCorrect = userAnswer === q.answer;
        strictPts = isExactCorrect ? 1 : 0;
        lenientPts = strictPts;
      } else {
        const g = gradeSpanishAnswer(userAnswer, q.answer, q.acceptedAnswers ?? [], true);
        isExactCorrect = g.isExactCorrect;
        isAccentOnlyError = g.isAccentOnlyError;
        accentDiffs = g.accentDiffs;
        if (g.isExactCorrect) {
          strictPts = 1;
          lenientPts = 1;
        } else if (g.isAccentOnlyError) {
          // Strict professor deducts 0.25 pts per accent mistake!
          strictPts = Math.max(0, Number((1 - g.accentErrorCount * 0.25).toFixed(2)));
          lenientPts = 1;
        }
      }

      strictTotal += strictPts;
      lenientTotal += lenientPts;

      const awarded = lenientAccents ? lenientPts : strictPts;
      categoryScores[q.category].earned = Number(
        (categoryScores[q.category].earned + awarded).toFixed(2)
      );

      return {
        drillId: q.id,
        unit: q.unit,
        category: q.category,
        ruleTag: q.ruleTag,
        prompt: q.prompt,
        userAnswer,
        correctAnswer: q.answer,
        isExactCorrect,
        isAccentOnlyError,
        accentDiffs,
        pointsAwarded: awarded,
        maxPoints: 1,
        explanation: q.explanation,
      };
    });

    strictTotal = Number(strictTotal.toFixed(2));
    lenientTotal = Number(lenientTotal.toFixed(2));

    const report: MockExamReport = {
      id: `exam-${Date.now()}`,
      dateIso: new Date().toISOString(),
      durationSeconds,
      lenientAccents,
      totalScore: lenientAccents ? lenientTotal : strictTotal,
      strictScore: strictTotal,
      lenientScore: lenientTotal,
      categoryScores,
      answers,
    };

    setActiveReport(report);
    setPhase('report');
    playSound(report.totalScore >= 16 ? 'victory' : 'correct', soundEffects);
    onCompleteExam(
      report,
      examQuestions.map((q) => q.id)
    );
  };

  const insertChar = (ch: string) => {
    if (!currentQ) return;
    const val = responses[currentQ.id] ?? '';
    const el = inputRef.current;
    if (!el) {
      setResponses((prev) => ({ ...prev, [currentQ.id]: val + ch }));
      return;
    }
    const start = el.selectionStart ?? val.length;
    const end = el.selectionEnd ?? val.length;
    const next = val.slice(0, start) + ch + val.slice(end);
    setResponses((prev) => ({ ...prev, [currentQ.id]: next }));
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + ch.length, start + ch.length);
    });
  };

  // LOBBY
  if (phase === 'lobby') {
    return (
      <div className="space-y-6 pb-8">
        <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-widest text-amber-400 flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4" />
                Days 12–13 • Official 0–20 Exam Simulator
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">
                Timed 20/20 University A1 Mock Exam
              </h2>
              <p className="text-sm text-slate-300 max-w-2xl">
                Non-repeating randomized 20-point exams weighted exactly like real Nuevo Prisma A1
                finals. Missed questions are automatically injected into your FSRS high-priority
                queue after the Mistake Autopsy.
              </p>
            </div>
            <button
              type="button"
              onClick={startExam}
              className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-base transition shadow-xl shadow-amber-500/20 cursor-pointer"
            >
              <Play className="w-5 h-5 fill-slate-950" />
              Start 20-Point Exam (25m)
            </button>
          </div>

          {/* Weighting Breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-2">
            {(Object.entries(EXAM_WEIGHTS) as Array<[ExamCategory, { label: string; points: number }]>).map(
              ([k, meta]) => (
                <div
                  key={k}
                  className="rounded-xl bg-slate-950/80 border border-slate-800 p-3 text-center"
                >
                  <div className="text-xl font-black text-amber-400">{meta.points} pts</div>
                  <div className="text-[11px] text-slate-300 font-medium mt-0.5 leading-tight">
                    {meta.label}
                  </div>
                </div>
              )
            )}
          </div>

          {/* Grading Policy Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-slate-950/70 border border-slate-800 p-4">
            <div className="text-xs sm:text-sm text-slate-300">
              <strong className="text-white">Accent Grading Mode:</strong>{' '}
              {lenientAccents
                ? 'Lenient (shows red accent warnings without deducting points)'
                : 'Strict Professor (-0.25 pts per accent or ¿/¡ error)'}
            </div>
            <button
              type="button"
              onClick={() => setLenientAccents((l) => !l)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                lenientAccents
                  ? 'bg-sky-500/20 border-sky-400/50 text-sky-200'
                  : 'bg-rose-500/20 border-rose-500/50 text-rose-200'
              }`}
            >
              {lenientAccents ? 'Lenient Accents: ON' : 'Strict Professor (-0.25): ON'}
            </button>
          </div>
        </div>

        {/* Past Exam History */}
        {pastExams.length > 0 && (
          <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">
              Mock Exam History ({pastExams.length} completed)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {pastExams.slice(0, 6).map((ex) => (
                <div
                  key={ex.id}
                  onClick={() => {
                    setActiveReport(ex);
                    setLenientAccents(ex.lenientAccents);
                    setPhase('report');
                  }}
                  className="rounded-xl bg-slate-950/80 border border-slate-800 hover:border-amber-500/40 p-4 flex items-center justify-between cursor-pointer transition"
                >
                  <div>
                    <div className="text-sm font-bold text-white">
                      {new Date(ex.dateIso).toLocaleDateString()} •{' '}
                      {Math.floor(ex.durationSeconds / 60)}m {ex.durationSeconds % 60}s
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      Strict: {ex.strictScore}/20 • Lenient: {ex.lenientScore}/20
                    </div>
                  </div>
                  <div
                    className={`text-2xl font-black ${
                      ex.strictScore >= 18
                        ? 'text-emerald-400'
                        : ex.strictScore >= 14
                        ? 'text-amber-400'
                        : 'text-rose-400'
                    }`}
                  >
                    {ex.strictScore}/20
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  // REPORT / MISTAKE AUTOPSY
  if (phase === 'report' && activeReport) {
    const displayedScore = lenientAccents ? activeReport.lenientScore : activeReport.strictScore;
    const missedItems = activeReport.answers.filter((a) => !a.isExactCorrect);

    return (
      <div className="space-y-6 pb-8">
        <div className="rounded-3xl border border-amber-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/25 p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
                <Award className="w-9 h-9 text-amber-400" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-amber-400">
                  Mock Exam Graded
                </div>
                <div className="text-4xl font-black text-white">
                  {displayedScore} <span className="text-xl text-slate-400">/ 20</span>
                </div>
                <div className="text-xs text-slate-400 mt-0.5">
                  Strict Score: <strong className="text-white">{activeReport.strictScore}/20</strong>{' '}
                  • Lenient Score:{' '}
                  <strong className="text-white">{activeReport.lenientScore}/20</strong>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setLenientAccents((l) => !l)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  lenientAccents
                    ? 'bg-sky-500/20 border-sky-400/50 text-sky-200'
                    : 'bg-rose-500/20 border-rose-500/50 text-rose-200'
                }`}
              >
                {lenientAccents ? 'Viewing: Lenient Accents' : 'Viewing: Strict (-0.25/accent)'}
              </button>
              <button
                type="button"
                onClick={startExam}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs cursor-pointer"
              >
                New Mock Exam
              </button>
              <button
                type="button"
                onClick={() => setPhase('lobby')}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs cursor-pointer"
              >
                Exam Lobby
              </button>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {(Object.entries(EXAM_WEIGHTS) as Array<[ExamCategory, { label: string; points: number }]>).map(
              ([cat, meta]) => {
                const catAnswers = activeReport.answers.filter((a) => a.category === cat);
                const earned = catAnswers.reduce((acc, a) => {
                  if (a.isExactCorrect) return acc + 1;
                  if (a.isAccentOnlyError) {
                    return acc + (lenientAccents ? 1 : Math.max(0, 1 - a.accentDiffs.length * 0.25));
                  }
                  return acc;
                }, 0);
                return (
                  <div
                    key={cat}
                    className="rounded-xl bg-slate-950/80 border border-slate-800 p-3"
                  >
                    <div className="text-lg font-black text-white">
                      {Number(earned.toFixed(2))}/{meta.points}
                    </div>
                    <div className="text-[11px] text-slate-400 leading-tight mt-0.5">
                      {meta.label}
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </div>

        {/* Mistake Autopsy */}
        <div className="rounded-2xl border border-rose-500/30 bg-slate-900/90 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-400" />
                Post-Exam Mistake Autopsy ({missedItems.length} items flagged)
              </h3>
              <p className="text-xs text-slate-400">
                Every missed question has been automatically injected into your FSRS high-priority
                review queue.
              </p>
            </div>
            {missedItems.length > 0 && (
              <button
                type="button"
                onClick={() => onDrillMissedFromExam(missedItems.map((m) => m.drillId))}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-bold text-xs cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                Drill These {missedItems.length} Mistakes Now
              </button>
            )}
          </div>

          <div className="space-y-3">
            {activeReport.answers.map((ans, idx) => (
              <div
                key={ans.drillId}
                className={`rounded-xl border p-4 ${
                  ans.isExactCorrect
                    ? 'border-emerald-500/20 bg-emerald-950/10'
                    : ans.isAccentOnlyError
                    ? 'border-amber-500/35 bg-amber-950/15'
                    : 'border-rose-500/35 bg-rose-950/15'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-black text-slate-400">Q{idx + 1}</span>
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-semibold">
                      Unit {ans.unit} • {ans.ruleTag}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 font-bold">
                    {ans.isExactCorrect ? (
                      <span className="text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> +1.00 pt
                      </span>
                    ) : ans.isAccentOnlyError ? (
                      <span className="text-amber-300 flex items-center gap-1">
                        <AlertTriangle className="w-4 h-4" /> Accent Error (
                        {lenientAccents
                          ? '+1.00 lenient'
                          : `+${Math.max(0, 1 - ans.accentDiffs.length * 0.25).toFixed(2)} strict`}
                        )
                      </span>
                    ) : (
                      <span className="text-rose-400 flex items-center gap-1">
                        <XCircle className="w-4 h-4" /> 0 pts
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-sm font-semibold text-white">{ans.prompt}</p>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs sm:text-sm">
                  <span>
                    Your answer:{' '}
                    <strong className={ans.isExactCorrect ? 'text-emerald-300' : 'text-rose-300'}>
                      {ans.userAnswer || '(blank)'}
                    </strong>
                  </span>
                  {!ans.isExactCorrect && (
                    <span>
                      Correct: <strong className="text-emerald-300">{ans.correctAnswer}</strong>
                    </span>
                  )}
                </div>

                {ans.isAccentOnlyError && ans.accentDiffs.length > 0 && (
                  <div className="mt-2 text-xs font-bold text-rose-300 bg-rose-950/60 border border-rose-500/30 rounded-lg px-3 py-1.5">
                    Red-Pen Accent Check: {ans.accentDiffs.join(' • ')}
                  </div>
                )}

                <p className="mt-1.5 text-xs text-slate-300 leading-relaxed">{ans.explanation}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // RUNNING EXAM
  const answeredCount = examQuestions.filter((q) => Boolean(responses[q.id]?.trim())).length;
  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="max-w-3xl mx-auto space-y-4 pb-8">
      {/* Top Bar */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900/95 p-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
            Mock Exam • {EXAM_WEIGHTS[currentQ.category].label}
          </div>
          <div className="text-sm text-slate-300">
            Question <strong className="text-white">{currentIdx + 1}</strong> of {examQuestions.length}{' '}
            ({answeredCount} answered)
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-black text-sm tabular-nums ${
              secondsLeft <= 120
                ? 'bg-rose-500/20 border-rose-500 text-rose-300 animate-pulse'
                : 'bg-slate-800 border-slate-700 text-white'
            }`}
          >
            <Clock className="w-4 h-4 text-amber-400" />
            {formatTime(secondsLeft)}
          </div>
          <button
            type="button"
            onClick={submitExam}
            className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs transition cursor-pointer"
          >
            Submit Exam
          </button>
        </div>
      </div>

      {/* Question Navigator Pills */}
      <div className="flex flex-wrap gap-1.5">
        {examQuestions.map((q, i) => {
          const isAnswered = Boolean(responses[q.id]?.trim());
          const isCurrent = i === currentIdx;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setCurrentIdx(i)}
              className={`w-8 h-8 rounded-lg text-xs font-bold border transition cursor-pointer ${
                isCurrent
                  ? 'bg-amber-500 border-amber-400 text-slate-950'
                  : isAnswered
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-600'
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      {/* Active Question Card */}
      {currentQ && (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/95 p-5 sm:p-7 space-y-5">
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-full bg-slate-800 text-amber-300 font-bold">
              1.0 pt
            </span>
            <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 font-semibold">
              Unit {currentQ.unit} • {currentQ.ruleTag}
            </span>
          </div>

          {currentQ.passage && (
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 text-sm text-slate-200 leading-relaxed whitespace-pre-line">
              <div className="text-xs font-bold text-emerald-400 mb-1.5">
                {currentQ.passageTitle || 'Lectura'}
              </div>
              {currentQ.passage}
            </div>
          )}

          {currentQ.type === 'dictation' && currentQ.audioText && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  speakSpanish(currentQ.audioText!, {
                    preferred: preferredVoice,
                    rate: currentQ.audioRate ?? speechRate,
                  })
                }
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm cursor-pointer"
              >
                <Volume2 className="w-4 h-4" /> Play Dictation Audio
              </button>
              <button
                type="button"
                onClick={() =>
                  speakSpanish(currentQ.audioText!, { preferred: preferredVoice, rate: 0.7 })
                }
                className="px-3 py-2.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold cursor-pointer"
              >
                Slow 0.7x
              </button>
            </div>
          )}

          <h3 className="text-lg font-bold text-white">{currentQ.prompt}</h3>

          {currentQ.options && currentQ.options.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentQ.options.map((opt, idx) => {
                const selected = responses[currentQ.id] === opt;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setResponses((prev) => ({ ...prev, [currentQ.id]: opt }))
                    }
                    className={`text-left px-4 py-3.5 rounded-2xl border font-semibold text-sm transition cursor-pointer ${
                      selected
                        ? 'bg-amber-500/20 border-amber-400 text-amber-100'
                        : 'bg-slate-950/70 border-slate-800 hover:border-slate-600 text-slate-200'
                    }`}
                  >
                    <span className="inline-block w-6 font-bold text-slate-400">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
          ) : (
            <div>
              {currentQ.type === 'tile-order' && shuffledTiles.length > 0 && (
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {shuffledTiles.map((tile, tIdx) => (
                    <button
                      key={tIdx}
                      type="button"
                      onClick={() => {
                        const prev = responses[currentQ.id] ?? '';
                        const next = prev ? `${prev} ${tile}` : tile;
                        setResponses((r) => ({ ...r, [currentQ.id]: next }));
                      }}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-amber-500/20 border border-slate-700 text-xs font-bold text-slate-200 cursor-pointer"
                    >
                      + {tile}
                    </button>
                  ))}
                </div>
              )}
              <input
                ref={inputRef}
                type="text"
                value={responses[currentQ.id] ?? ''}
                onChange={(e) =>
                  setResponses((prev) => ({ ...prev, [currentQ.id]: e.target.value }))
                }
                placeholder="Type exact Spanish answer..."
                className="w-full px-4 py-3.5 rounded-2xl bg-slate-950 border border-slate-700 focus:border-amber-400 focus:outline-none text-white font-semibold"
              />
              <SpanishCharBar onInsert={insertChar} />
            </div>
          )}

          <div className="flex items-center justify-between pt-3 border-t border-slate-800">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-white text-xs font-bold cursor-pointer"
            >
              ← Previous
            </button>
            {currentIdx < examQuestions.length - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1))}
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black cursor-pointer"
              >
                Next Question →
              </button>
            ) : (
              <button
                type="button"
                onClick={submitExam}
                className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black cursor-pointer"
              >
                Finish &amp; Grade (0–20)
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
