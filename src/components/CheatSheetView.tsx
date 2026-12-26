import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Globe2,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { UnitData } from '../types/curriculum';
import { speakSpanish, type SpanishVoicePref } from '../lib/tts';

interface CheatSheetViewProps {
  unit: UnitData;
  isRead: boolean;
  preferredVoice: SpanishVoicePref;
  speechRate: number;
  onComplete: () => void;
  onStartVocab: () => void;
}

export const CheatSheetView: React.FC<CheatSheetViewProps> = ({
  unit,
  isRead,
  preferredVoice,
  speechRate,
  onComplete,
  onStartVocab,
}) => {
  const { cheatSheet } = unit;

  return (
    <div className="space-y-6 pb-8">
      {/* Header Banner */}
      <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-widest">
            <BookOpen className="w-4 h-4" />
            Stage 1 • Quick Cheat Sheet
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-400 bg-slate-800/80 px-3 py-1 rounded-full">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            ~{cheatSheet.estimatedReadMinutes} min exam brief
          </div>
        </div>
        <h2 className="text-2xl font-extrabold text-white tracking-tight">
          Unit {unit.unit}: {unit.title}
        </h2>
        <p className="text-slate-300 mt-2 text-sm sm:text-base leading-relaxed">
          {cheatSheet.summary}
        </p>
      </div>

      {/* Grammar & Reference Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {cheatSheet.tables.map((table, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-slate-800 bg-slate-900/80 overflow-hidden flex flex-col"
          >
            <div className="px-4 py-3 bg-slate-800/70 border-b border-slate-800 font-bold text-slate-100 text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              {table.title}
            </div>
            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 bg-slate-900/60">
                    {table.headers.map((h, i) => (
                      <th key={i} className="px-3.5 py-2.5 font-semibold whitespace-nowrap">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {table.rows.map((row, rIdx) => (
                    <tr key={rIdx} className="hover:bg-slate-800/30 transition">
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-3.5 py-2.5 ${
                            cIdx === 0 ? 'font-semibold text-amber-200' : 'text-slate-200'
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
            {table.note && (
              <div className="px-4 py-2.5 bg-amber-500/10 border-t border-amber-500/20 text-xs text-amber-200">
                <strong>Tip:</strong> {table.note}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Red-Flag Exam Traps */}
      <div className="rounded-2xl border border-rose-500/30 bg-rose-950/15 p-5">
        <div className="flex items-center gap-2 text-rose-400 font-bold text-base mb-4">
          <AlertTriangle className="w-5 h-5" />
          Red-Flag Exam Traps (Professor Favorites)
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {cheatSheet.redFlagTraps.map((trap, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-slate-900/90 border border-slate-800 p-3.5 space-y-1.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-1 text-sm">
                  <div className="text-rose-400 line-through decoration-rose-500/70">
                    ✗ {trap.wrong}
                  </div>
                  <div className="text-emerald-400 font-semibold">✓ {trap.right}</div>
                </div>
                <button
                  type="button"
                  onClick={() => speakSpanish(trap.right, { preferred: preferredVoice, rate: speechRate })}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-amber-300 shrink-0 cursor-pointer"
                  title="Listen to correct Spanish"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{trap.rule}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Cultural Highlights */}
      <div className="rounded-2xl border border-sky-500/25 bg-sky-950/15 p-5">
        <div className="flex items-center gap-2 text-sky-400 font-bold text-base mb-3">
          <Globe2 className="w-5 h-5" />
          Cultural & Exam Trivia Highlights
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-sm text-slate-200">
          {cheatSheet.culturalHighlights.map((item, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 bg-slate-900/70 border border-slate-800/80 rounded-xl p-3"
            >
              <span className="text-sky-400 font-bold">•</span>
              <span className="leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Action Footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {!isRead ? (
          <button
            type="button"
            onClick={onComplete}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition cursor-pointer shadow-lg shadow-amber-500/20"
          >
            <CheckCircle2 className="w-4 h-4" />
            Mark Cheat Sheet Mastered (+30 XP)
          </button>
        ) : (
          <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
            <CheckCircle2 className="w-5 h-5" />
            Cheat Sheet Completed
          </div>
        )}
        <button
          type="button"
          onClick={() => {
            if (!isRead) onComplete();
            onStartVocab();
          }}
          className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-semibold text-sm transition cursor-pointer"
        >
          Next: Vocab & Pattern Forge
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
