import React from 'react';
import {
  AlertOctagon,
  CheckCircle2,
  Flame,
  ShieldAlert,
  Target,
  Zap,
} from 'lucide-react';
import type { DrillItem, UserState } from '../types/curriculum';
import { getCardRetrievability } from '../lib/srs';

interface MistakeVaultViewProps {
  userState: UserState;
  allDrillsById: Record<string, DrillItem>;
  onDrillWeaknesses: (drillIds: string[]) => void;
}

export const MistakeVaultView: React.FC<MistakeVaultViewProps> = ({
  userState,
  allDrillsById,
  onDrillWeaknesses,
}) => {
  const rankedMistakes = Object.values(userState.mistakes)
    .filter((m) => Boolean(allDrillsById[m.itemId]))
    .sort((a, b) => {
      if (a.resolved !== b.resolved) return a.resolved ? 1 : -1;
      if (b.missCount !== a.missCount) return b.missCount - a.missCount;
      return b.lastMissedIso.localeCompare(a.lastMissedIso);
    })
    .slice(0, 20);

  const unresolvedIds = rankedMistakes.filter((m) => !m.resolved).map((m) => m.itemId);
  const allVaultIds = rankedMistakes.map((m) => m.itemId);

  // Rule-level breakdown
  const ruleCounts: Record<string, number> = {};
  for (const m of Object.values(userState.mistakes)) {
    if (!m.resolved) {
      ruleCounts[m.ruleTag] = (ruleCounts[m.ruleTag] ?? 0) + m.missCount;
    }
  }
  const topRules = Object.entries(ruleCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  return (
    <div className="space-y-6 pb-8">
      {/* Banner */}
      <div className="rounded-2xl border border-rose-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-rose-950/25 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-widest">
            <ShieldAlert className="w-4 h-4" />
            Mistake Vault • Top 20 Weaknesses
          </div>
          <h2 className="text-2xl font-extrabold text-white">
            Eliminate Every Exam Trap Before Day 14
          </h2>
          <p className="text-sm text-slate-300 max-w-xl">
            Every missed drill or mock exam mistake is tracked here and boosted in your FSRS queue.
            Crush unresolved traps until this vault reads zero.
          </p>
        </div>

        <button
          type="button"
          disabled={allVaultIds.length === 0}
          onClick={() => onDrillWeaknesses(unresolvedIds.length > 0 ? unresolvedIds : allVaultIds)}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-rose-500 hover:bg-rose-400 disabled:bg-slate-800 disabled:text-slate-500 text-white font-bold text-sm transition shadow-lg shadow-rose-500/20 cursor-pointer"
        >
          <Zap className="w-4 h-4" />
          Drill My Weaknesses ({unresolvedIds.length > 0 ? unresolvedIds.length : allVaultIds.length})
        </button>
      </div>

      {/* Top Troubling Rules */}
      {topRules.length > 0 && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
            <Target className="w-3.5 h-3.5 text-amber-400" />
            Most Frequent Error Patterns
          </div>
          <div className="flex flex-wrap gap-2">
            {topRules.map(([rule, count]) => (
              <span
                key={rule}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-rose-500/10 border border-rose-500/30 text-rose-200"
              >
                <Flame className="w-3.5 h-3.5 text-rose-400" />
                {rule}
                <span className="px-1.5 py-0.5 rounded-full bg-rose-500/25 text-rose-100 text-[10px]">
                  {count}x
                </span>
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Vault List */}
      {rankedMistakes.length === 0 ? (
        <div className="rounded-2xl border border-emerald-500/25 bg-emerald-950/10 p-10 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
          <h3 className="text-xl font-bold text-white">Your Mistake Vault is Spotless!</h3>
          <p className="text-sm text-slate-400 max-w-md mx-auto">
            As you practice drills, boss battles, and 20-point mock exams, any missed rules or accent
            errors will automatically appear here for targeted remediation.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {rankedMistakes.map((m, idx) => {
            const fsrsCard = userState.fsrsCards[m.itemId];
            const retr = fsrsCard ? Math.round(getCardRetrievability(fsrsCard) * 100) : null;
            return (
              <div
                key={m.itemId}
                className={`rounded-2xl border p-4 transition ${
                  m.resolved
                    ? 'border-emerald-500/20 bg-slate-900/40 opacity-75'
                    : 'border-slate-800 bg-slate-900/90 hover:border-rose-500/40'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-black text-slate-500">#{idx + 1}</span>
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-slate-800 text-amber-300">
                      Unit {m.unit}
                    </span>
                    <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-rose-500/15 text-rose-300 border border-rose-500/25">
                      {m.ruleTag}
                    </span>
                    {m.resolved && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-bold bg-emerald-500/15 text-emerald-300">
                        Resolved ✓
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    {retr !== null && (
                      <span
                        className={`px-2 py-0.5 rounded-full font-semibold ${
                          retr < 90
                            ? 'bg-amber-500/15 text-amber-300'
                            : 'bg-emerald-500/15 text-emerald-300'
                        }`}
                      >
                        FSRS R: {retr}%
                      </span>
                    )}
                    <span className="flex items-center gap-1 text-rose-400 font-bold">
                      <AlertOctagon className="w-3.5 h-3.5" />
                      {m.missCount} {m.missCount === 1 ? 'miss' : 'misses'}
                    </span>
                  </div>
                </div>

                <p className="text-sm font-semibold text-white">{m.prompt}</p>
                <div className="mt-1.5 text-sm text-emerald-400 font-bold">
                  Answer: {m.correctAnswer}
                </div>
                <p className="mt-1 text-xs text-slate-400 leading-relaxed">{m.explanation}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
