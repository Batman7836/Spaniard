import React from 'react';
import {
  Award,
  BookMarked,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Crown,
  FileCheck2,
  Flame,
  Layers,
  ShieldCheck,
  Sparkles,
  Swords,
  Target,
  Zap,
} from 'lucide-react';
import type { ArenaId, UnitData, UnitNumber, UserState } from '../types/curriculum';
import {
  computeSprintDay,
  getArenaLabel,
  getBestMockScore,
  getDay14WeaknessIds,
  getDueCards,
} from '../lib/srs';

import type { UnitStage } from './UnitWorkspace';

interface CampaignDashboardProps {
  units: UnitData[];
  userState: UserState;
  onOpenUnit: (unit: UnitNumber, stage?: UnitStage) => void;
  onStartDailyReview: () => void;
  onStartArena: (arenaId: ArenaId) => void;
  onOpenMockExam: () => void;
  onStartDay14Polish: () => void;
}

export const CampaignDashboard: React.FC<CampaignDashboardProps> = ({
  units,
  userState,
  onOpenUnit,
  onStartDailyReview,
  onStartArena,
  onOpenMockExam,
  onStartDay14Polish,
}) => {
  const { currentDay, daysLeft } = computeSprintDay(userState);
  const dueCards = getDueCards(userState);
  const day14WeaknessIds = getDay14WeaknessIds(userState);
  const bestMock = getBestMockScore(userState.mockExams);

  const goldBadges = Object.values(userState.unitProgress).filter(
    (u) => u.bossGoldUnlocked
  ).length;

  return (
    <div className="space-y-6 pb-10">
      {/* Hero Sprint Header */}
      <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/35 p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold">
              <Calendar className="w-3.5 h-3.5" />
              Day {currentDay} of 14 • {daysLeft} {daysLeft === 1 ? 'day' : 'days'} until Exam Day
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              The 14-Day “20/20” Campaign Map
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl">
              Nuevo Prisma Nivel A1 (Units 1–8) • FSRS Cram Mode (94% retention, 7-day max interval).
              Conquer 1 unit per day, survive the Cross-Unit Arenas, and crush 20/20 mocks.
            </p>
          </div>

          {/* Key KPI pills */}
          <div className="grid grid-cols-3 gap-2.5 w-full sm:w-auto">
            <div className="rounded-2xl bg-slate-950/80 border border-slate-800 px-3.5 py-2.5 text-center">
              <div className="text-xl font-black text-amber-400">{goldBadges}/8</div>
              <div className="text-[11px] text-slate-400">Gold Badges</div>
            </div>
            <div className="rounded-2xl bg-slate-950/80 border border-slate-800 px-3.5 py-2.5 text-center">
              <div className="text-xl font-black text-emerald-400">{bestMock}/20</div>
              <div className="text-[11px] text-slate-400">Best Mock</div>
            </div>
            <div className="rounded-2xl bg-slate-950/80 border border-slate-800 px-3.5 py-2.5 text-center">
              <div className="text-xl font-black text-rose-400">{day14WeaknessIds.length}</div>
              <div className="text-[11px] text-slate-400">Weak Cards</div>
            </div>
          </div>
        </div>

        {/* 14-Day Visual Timeline Strip */}
        <div className="mt-5 grid grid-cols-7 sm:grid-cols-14 gap-1.5">
          {Array.from({ length: 14 }, (_, i) => i + 1).map((day) => {
            const isToday = day === currentDay;
            let done = false;
            if (day <= 8) {
              done = userState.unitProgress[day as UnitNumber]?.bossGoldUnlocked;
            } else if (day === 9) {
              done = userState.arenaProgress.arenaA.completed;
            } else if (day === 10) {
              done = userState.arenaProgress.arenaB.completed;
            } else if (day === 11) {
              done = userState.arenaProgress.arenaC.completed;
            } else if (day === 12) {
              done = userState.mockExams.length >= 1;
            } else if (day === 13) {
              done = userState.mockExams.length >= 2;
            } else {
              done = userState.day14Cleared;
            }

            return (
              <div
                key={day}
                title={`Day ${day}`}
                className={`rounded-lg py-1.5 text-center text-[11px] font-bold border transition ${
                  done
                    ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-300'
                    : isToday
                    ? 'bg-amber-500 border-amber-400 text-slate-950 shadow-md shadow-amber-500/25'
                    : 'bg-slate-950/60 border-slate-800 text-slate-500'
                }`}
              >
                D{day}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mandatory FSRS Daily Review Queue Banner */}
      <div
        className={`rounded-2xl border p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 ${
          dueCards.length > 0
            ? 'border-orange-500/40 bg-gradient-to-r from-orange-950/35 via-slate-900 to-slate-900'
            : 'border-emerald-500/25 bg-emerald-950/10'
        }`}
      >
        <div className="flex items-start gap-3.5">
          <div
            className={`p-2.5 rounded-xl shrink-0 ${
              dueCards.length > 0
                ? 'bg-orange-500/20 text-orange-400'
                : 'bg-emerald-500/20 text-emerald-400'
            }`}
          >
            <Flame className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-orange-400">
              Daily FSRS Spaced Repetition Queue (Day 2+ Warm-Up)
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-white">
              {dueCards.length > 0
                ? `${dueCards.length} Due / High-Priority Cards Ready to Defend`
                : 'All Scheduled FSRS Reviews Up to Date!'}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Pulls due cards &amp; missed exam traps from previous units at 94% target retention.
            </p>
          </div>
        </div>
        <button
          type="button"
          disabled={dueCards.length === 0}
          onClick={onStartDailyReview}
          className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-black text-sm transition cursor-pointer"
        >
          {dueCards.length > 0 ? `Start Daily Review (${dueCards.length})` : 'Queue Clear ✓'}
        </button>
      </div>

      {/* PHASE 1: DAYS 1–8 UNIT CONQUEST */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-amber-400" />
            Days 1–8 • Unit Conquest (4 Stages per Unit)
          </h2>
          <span className="text-xs text-slate-500">Score ≥85% on Boss Battle for Gold</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {units.map((u) => {
            const prog = userState.unitProgress[u.unit];
            const isTodayUnit = currentDay === u.unit;
            const stagesDone =
              Number(prog.cheatSheetRead) +
              Number(prog.vocabForgeCompleted) +
              Number(prog.drillsCompleted) +
              Number(prog.bossGoldUnlocked);

            return (
              <div
                key={u.unit}
                className={`rounded-2xl border p-4 sm:p-5 transition flex flex-col justify-between gap-4 ${
                  prog.bossGoldUnlocked
                    ? 'border-amber-500/45 bg-gradient-to-br from-slate-900 to-amber-950/20'
                    : isTodayUnit
                    ? 'border-sky-500/50 bg-slate-900/95 ring-1 ring-sky-500/20'
                    : 'border-slate-800 bg-slate-900/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-black bg-slate-800 text-amber-300">
                        DAY {u.unit}
                      </span>
                      {isTodayUnit && (
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-black bg-sky-500/20 text-sky-300 border border-sky-500/30">
                          TODAY’S TARGET
                        </span>
                      )}
                      {prog.bossGoldUnlocked && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-black bg-amber-500/20 text-amber-300 border border-amber-500/40">
                          <Crown className="w-3 h-3" /> GOLD
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-extrabold text-white mt-1.5">
                      Unit {u.unit}: {u.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">{u.subtitle}</p>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-xs font-bold text-slate-400">{stagesDone}/4 stages</div>
                    {prog.bossBestScore > 0 && (
                      <div className="text-xs font-bold text-emerald-400 mt-0.5">
                        Boss: {prog.bossBestScore}%
                      </div>
                    )}
                  </div>
                </div>

                {/* Full Textbook Walkthrough Quick-Launch (when available) */}
                {u.book && (
                  <button
                    type="button"
                    onClick={() => onOpenUnit(u.unit, 'book')}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-amber-500/40 bg-amber-500/15 hover:bg-amber-500/25 text-amber-200 text-xs font-extrabold flex items-center justify-between gap-2 transition cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <BookMarked className="w-4 h-4 text-amber-400 shrink-0" />
                      Full Textbook Lesson ({u.book.pages} • All Grammar &amp; Exercises)
                    </span>
                    <ChevronRight className="w-4 h-4 text-amber-300 shrink-0" />
                  </button>
                )}

                {/* 4 Progressive Stage Quick-Launch Buttons */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenUnit(u.unit, 'cheat')}
                    className={`px-2.5 py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      prog.cheatSheetRead
                        ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                        : 'bg-slate-950 border-slate-800 hover:border-amber-500/40 text-slate-200'
                    }`}
                  >
                    {prog.cheatSheetRead ? (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <BookOpen className="w-3.5 h-3.5 shrink-0 text-amber-400" />
                    )}
                    Cheat Sheet
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenUnit(u.unit, 'vocab')}
                    className={`px-2.5 py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      prog.vocabForgeCompleted
                        ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                        : 'bg-slate-950 border-slate-800 hover:border-amber-500/40 text-slate-200'
                    }`}
                  >
                    {prog.vocabForgeCompleted ? (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <Layers className="w-3.5 h-3.5 shrink-0 text-sky-400" />
                    )}
                    Vocab ({u.flashcards.length})
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenUnit(u.unit, 'drills')}
                    className={`px-2.5 py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      prog.drillsCompleted
                        ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
                        : 'bg-slate-950 border-slate-800 hover:border-amber-500/40 text-slate-200'
                    }`}
                  >
                    {prog.drillsCompleted ? (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <Target className="w-3.5 h-3.5 shrink-0 text-violet-400" />
                    )}
                    Drills ({u.drills.length})
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenUnit(u.unit, 'boss')}
                    className={`px-2.5 py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      prog.bossGoldUnlocked
                        ? 'bg-amber-500/20 border-amber-400/50 text-amber-300'
                        : 'bg-rose-950/30 border-rose-500/30 hover:border-rose-400 text-rose-200'
                    }`}
                  >
                    <Swords className="w-3.5 h-3.5 shrink-0" />
                    Boss (15)
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* PHASE 2: DAYS 9–11 CROSS-UNIT EXAM TRAP MIXERS */}
      <section className="space-y-3">
        <h2 className="text-sm font-extrabold uppercase tracking-widest text-slate-400 flex items-center gap-2">
          <Swords className="w-4 h-4 text-violet-400" />
          Days 9–11 • Cross-Unit Exam Trap Mixers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {(['arenaA', 'arenaB', 'arenaC'] as ArenaId[]).map((arenaId) => {
            const info = getArenaLabel(arenaId);
            const prog = userState.arenaProgress[arenaId];
            return (
              <div
                key={arenaId}
                className="rounded-2xl border border-violet-500/25 bg-gradient-to-br from-slate-900 to-violet-950/20 p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-black bg-violet-500/20 text-violet-300">
                      DAY {info.day}
                    </span>
                    {prog.completed && (
                      <span className="text-xs font-bold text-emerald-400">
                        Best: {prog.bestScore}% ✓
                      </span>
                    )}
                  </div>
                  <h3 className="text-base font-extrabold text-white">{info.title}</h3>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{info.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onStartArena(arenaId)}
                  className="w-full py-2.5 rounded-xl bg-violet-500/20 hover:bg-violet-500 hover:text-slate-950 border border-violet-500/40 text-violet-200 font-bold text-xs transition cursor-pointer"
                >
                  Enter Gauntlet (20 Traps) →
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* PHASE 3 & 4: DAYS 12–13 MOCK EXAMS & DAY 14 FINAL POLISH */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Days 12–13 */}
        <div className="rounded-2xl border border-amber-500/35 bg-gradient-to-br from-slate-900 to-amber-950/25 p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="px-2.5 py-0.5 rounded-md text-[11px] font-black bg-amber-500/20 text-amber-300">
                DAYS 12–13
              </span>
              <span className="text-xs font-bold text-amber-300">
                {userState.mockExams.length} exams taken • Best: {bestMock}/20
              </span>
            </div>
            <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-amber-400" />
              Full Timed 20-Point Mock Exams
            </h3>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
              Randomized university-weighted 20/20 tests (Grammar 6, Vocab 4, Functional 4,
              Orthography 3, Reading 3) with Strict -0.25 Accent Grading &amp; Mistake Autopsy.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenMockExam}
            className="w-full py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm transition cursor-pointer"
          >
            Launch 20/20 Mock Simulator
          </button>
        </div>

        {/* Day 14 */}
        <div className="rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-slate-900 to-emerald-950/25 p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="px-2.5 py-0.5 rounded-md text-[11px] font-black bg-emerald-500/20 text-emerald-300">
                DAY 14 • FINAL POLISH
              </span>
              <span className="text-xs font-bold text-emerald-300">
                Weakness Queue: {day14WeaknessIds.length}
              </span>
            </div>
            <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              Zero-Weakness Final Polish
            </h3>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
              Dynamically pulls every card with FSRS Retrievability &lt; 90% and every unresolved
              exam trap until your Weakness Queue hits <strong>0</strong>.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartDay14Polish}
            className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm transition flex items-center justify-center gap-2 cursor-pointer"
          >
            {day14WeaknessIds.length === 0 ? (
              <>
                <Sparkles className="w-4 h-4" />
                Weakness Queue at 0 — Run Final Victory Lap
              </>
            ) : (
              <>
                <Zap className="w-4 h-4" />
                Eliminate {day14WeaknessIds.length} Weak Items
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
