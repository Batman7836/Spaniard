import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Globe2,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { CheatSheetTable, UnitData } from '../types/curriculum';
import { speakSpanish, type SpanishVoicePref } from '../lib/tts';

interface CheatSheetViewProps {
  unit: UnitData;
  isRead: boolean;
  preferredVoice: SpanishVoicePref;
  speechRate: number;
  onComplete: () => void;
  onStartVocab: () => void;
}

type CheatTab = 'grammar' | 'traps' | 'culture' | 'all';

/**
 * Pick the most speakable Spanish snippet from a cheat-sheet row so learners
 * can tap any grammar card to hear natural pronunciation.
 */
function extractSpeakableSpanish(row: string[]): string | null {
  // Prefer a cell containing Spanish punctuation or typical Spanish example text
  const candidates = row.slice(1).concat(row[0]);
  for (const raw of candidates) {
    const cleaned = raw.trim();
    if (!cleaned) continue;
    // Skip pure English meta labels or percentage strings
    if (/^\d+%/.test(cleaned) || /^(1\.ª|2\.ª|3\.ª)/.test(cleaned)) continue;
    // Take first concise chunk if separated by · so it doesn't read a huge list
    const firstChunk = cleaned.split('·')[0].trim();
    if (firstChunk.length >= 2 && firstChunk.length <= 120) {
      return firstChunk;
    }
  }
  return null;
}

/**
 * Render cell content cleanly: dot-separated lists become breathable pill chips
 * or clean stacked lines instead of a dense wall of text.
 */
const CellContent: React.FC<{ text: string }> = ({ text }) => {
  const parts = text
    .split(/\s*·\s*/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length >= 3) {
    const allShort = parts.every((p) => p.length <= 36);
    if (allShort) {
      return (
        <div className="flex flex-wrap gap-2 pt-0.5">
          {parts.map((part, i) => (
            <span
              key={i}
              className="inline-block px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700/80 text-slate-100 text-sm leading-snug"
            >
              {part}
            </span>
          ))}
        </div>
      );
    }
    return (
      <ul className="space-y-2 pt-0.5">
        {parts.map((part, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm sm:text-[15px] text-slate-100 leading-relaxed">
            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-amber-400/80 shrink-0" />
            <span>{part}</span>
          </li>
        ))}
      </ul>
    );
  }

  return <p className="text-sm sm:text-[15px] text-slate-100 leading-relaxed">{text}</p>;
};

const TopicCard: React.FC<{
  table: CheatSheetTable;
  index: number;
  expanded: boolean;
  onToggle: () => void;
  preferredVoice: SpanishVoicePref;
  speechRate: number;
}> = ({ table, index, expanded, onToggle, preferredVoice, speechRate }) => {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/85 overflow-hidden shadow-lg shadow-black/20">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-3 text-left bg-slate-900 hover:bg-slate-800/70 transition cursor-pointer"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-9 h-9 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-300 font-black text-sm flex items-center justify-center shrink-0">
            {index + 1}
          </div>
          <div className="min-w-0">
            <h3 className="font-extrabold text-white text-base sm:text-lg leading-snug">
              {table.title}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {table.rows.length} {table.rows.length === 1 ? 'item' : 'items'}
              {!expanded ? ' • Tap to open' : ''}
            </p>
          </div>
        </div>
        <div className="w-9 h-9 rounded-xl bg-slate-800/90 text-slate-300 flex items-center justify-center shrink-0">
          {expanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-5 pt-2 sm:px-6 sm:pb-6 space-y-3.5 border-t border-slate-800/80">
          {table.rows.map((row, rIdx) => {
            const speakSample = extractSpeakableSpanish(row);
            return (
              <div
                key={rIdx}
                className="rounded-2xl bg-slate-950/75 border border-slate-800/80 p-4 sm:p-5 space-y-3.5"
              >
                {/* Primary Row Heading */}
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    {table.headers[0] && (
                      <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        {table.headers[0]}
                      </div>
                    )}
                    <div className="text-base sm:text-lg font-extrabold text-amber-300 leading-snug">
                      {row[0]}
                    </div>
                  </div>
                  {speakSample && (
                    <button
                      type="button"
                      onClick={() =>
                        speakSpanish(speakSample, {
                          preferred: preferredVoice,
                          rate: speechRate,
                        })
                      }
                      className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-amber-500/20 border border-slate-700/80 text-slate-300 hover:text-amber-300 flex items-center justify-center shrink-0 transition cursor-pointer"
                      title="Listen to pronunciation"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Remaining Fields Stacked Cleanly */}
                {row.slice(1).map((cell, offset) => {
                  const colIdx = offset + 1;
                  if (!cell || !cell.trim()) return null;
                  return (
                    <div
                      key={colIdx}
                      className="pt-3 border-t border-slate-800/70 space-y-1.5"
                    >
                      {table.headers[colIdx] && (
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          {table.headers[colIdx]}
                        </div>
                      )}
                      <CellContent text={cell} />
                    </div>
                  );
                })}
              </div>
            );
          })}

          {table.note && (
            <div className="rounded-2xl p-4 sm:p-5 bg-amber-500/10 border border-amber-500/25 text-sm text-amber-100 leading-relaxed flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-1" />
              <div>
                <span className="font-extrabold text-amber-300">Key Tip: </span>
                {table.note}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const CheatSheetView: React.FC<CheatSheetViewProps> = ({
  unit,
  isRead,
  preferredVoice,
  speechRate,
  onComplete,
  onStartVocab,
}) => {
  const { cheatSheet } = unit;
  const [activeTab, setActiveTab] = useState<CheatTab>('grammar');
  const [openIndices, setOpenIndices] = useState<Record<number, boolean>>({ 0: true, 1: true });

  const toggleTopic = (idx: number) => {
    setOpenIndices((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const allExpanded = cheatSheet.tables.every((_, i) => Boolean(openIndices[i]));

  const toggleAllTopics = () => {
    if (allExpanded) {
      setOpenIndices({ 0: true });
    } else {
      const next: Record<number, boolean> = {};
      cheatSheet.tables.forEach((_, i) => {
        next[i] = true;
      });
      setOpenIndices(next);
    }
  };

  const showGrammar = activeTab === 'grammar' || activeTab === 'all';
  const showTraps = activeTab === 'traps' || activeTab === 'all';
  const showCulture = activeTab === 'culture' || activeTab === 'all';

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-10">
      {/* Breathable Unit Intro Card */}
      <div className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="inline-flex items-center gap-2 text-amber-400 text-xs font-extrabold uppercase tracking-widest">
            <BookOpen className="w-4 h-4" />
            Stage 1 • Study Guide
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 bg-slate-800/80 px-3 py-1.5 rounded-full">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            ~{cheatSheet.estimatedReadMinutes} min read
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
          Unit {unit.unit}: {unit.title}
        </h2>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          {cheatSheet.summary}
        </p>
      </div>

      {/* Mobile-Friendly Section Filter Pills */}
      <div className="sticky top-[4.25rem] z-30 -mx-1 px-1 py-2 bg-[#090d16]/95 backdrop-blur-md">
        <div className="grid grid-cols-4 gap-2 bg-slate-900/95 p-1.5 rounded-2xl border border-slate-800">
          {(
            [
              { id: 'grammar', label: 'Grammar', count: cheatSheet.tables.length },
              { id: 'traps', label: 'Traps', count: cheatSheet.redFlagTraps.length },
              { id: 'culture', label: 'Culture', count: cheatSheet.culturalHighlights.length },
              { id: 'all', label: 'All', count: null },
            ] as const
          ).map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`py-2.5 px-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer flex items-center justify-center gap-1.5 ${
                  active
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/80'
                }`}
              >
                <span>{t.label}</span>
                {t.count !== null && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-black ${
                      active ? 'bg-slate-950/20 text-slate-950' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {t.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Section 1: Grammar & Pattern Cards */}
      {showGrammar && (
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-2 px-1">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Core Grammar &amp; Expressions
            </h3>
            <button
              type="button"
              onClick={toggleAllTopics}
              className="text-xs font-bold text-amber-400 hover:text-amber-300 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 cursor-pointer"
            >
              {allExpanded ? 'Collapse Cards' : 'Expand All'}
            </button>
          </div>

          <div className="space-y-4">
            {cheatSheet.tables.map((table, idx) => (
              <TopicCard
                key={idx}
                table={table}
                index={idx}
                expanded={Boolean(openIndices[idx])}
                onToggle={() => toggleTopic(idx)}
                preferredVoice={preferredVoice}
                speechRate={speechRate}
              />
            ))}
          </div>

          {activeTab === 'grammar' && (
            <button
              type="button"
              onClick={() => setActiveTab('traps')}
              className="w-full py-3.5 px-5 rounded-2xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-rose-200 font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <AlertTriangle className="w-4 h-4" />
              Next: Check {cheatSheet.redFlagTraps.length} Red-Flag Traps
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </section>
      )}

      {/* Section 2: Red-Flag Traps */}
      {showTraps && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-1 text-rose-400 font-extrabold text-sm uppercase tracking-wider">
            <AlertTriangle className="w-4 h-4" />
            Common Mistakes to Avoid
          </div>

          <div className="space-y-4">
            {cheatSheet.redFlagTraps.map((trap, idx) => (
              <div
                key={idx}
                className="rounded-3xl bg-slate-900/90 border border-rose-500/25 p-5 sm:p-6 space-y-3.5 shadow-lg shadow-black/15"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-2.5 flex-1 min-w-0">
                    <div className="rounded-xl bg-rose-950/50 border border-rose-500/25 px-3.5 py-2.5 text-sm sm:text-[15px] text-rose-300 line-through decoration-rose-400/70 leading-snug">
                      ✗ {trap.wrong}
                    </div>
                    <div className="rounded-xl bg-emerald-950/45 border border-emerald-500/30 px-3.5 py-2.5 text-sm sm:text-[15px] text-emerald-300 font-bold leading-snug">
                      ✓ {trap.right}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      speakSpanish(trap.right, { preferred: preferredVoice, rate: speechRate })
                    }
                    className="w-11 h-11 rounded-2xl bg-slate-800 hover:bg-amber-500/20 border border-slate-700 text-slate-200 hover:text-amber-300 flex items-center justify-center shrink-0 transition cursor-pointer"
                    title="Listen to correct Spanish"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed pt-1">{trap.rule}</p>
              </div>
            ))}
          </div>

          {activeTab === 'traps' && (
            <button
              type="button"
              onClick={() => setActiveTab('culture')}
              className="w-full py-3.5 px-5 rounded-2xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/35 text-sky-200 font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Globe2 className="w-4 h-4" />
              Next: Explore {cheatSheet.culturalHighlights.length} Cultural Notes
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </section>
      )}

      {/* Section 3: Cultural Highlights */}
      {showCulture && (
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-1 text-sky-400 font-extrabold text-sm uppercase tracking-wider">
            <Globe2 className="w-4 h-4" />
            Cultural &amp; Regional Highlights
          </div>

          <div className="space-y-3.5">
            {cheatSheet.culturalHighlights.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3.5 rounded-3xl bg-slate-900/85 border border-sky-500/20 p-5 sm:p-6"
              >
                <span className="w-8 h-8 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-300 font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">{item}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Action Footer */}
      <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {!isRead ? (
          <button
            type="button"
            onClick={onComplete}
            className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm transition cursor-pointer shadow-lg shadow-amber-500/20"
          >
            <CheckCircle2 className="w-4 h-4" />
            Mark Guide Read (+30 XP)
          </button>
        ) : (
          <div className="flex items-center justify-center sm:justify-start gap-2 text-emerald-400 font-bold text-sm py-1">
            <CheckCircle2 className="w-5 h-5" />
            Study Guide Completed
          </div>
        )}
        <button
          type="button"
          onClick={() => {
            if (!isRead) onComplete();
            onStartVocab();
          }}
          className="flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold text-sm transition cursor-pointer"
        >
          Next: Vocab &amp; Pattern Forge
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
