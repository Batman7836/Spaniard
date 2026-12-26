import React, { useState } from 'react';
import {
  BookOpen,
  Crosshair,
  Crown,
  Gamepad2,
  Grid3X3,
  MessageSquare,
  ShieldAlert,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { DrillItem, DrillType, UnitNumber } from '../types/curriculum';
import { PacoMascot } from './LingoGraphics';

interface MiniGameHubProps {
  allDrills: DrillItem[];
  unresolvedMistakesCount: number;
  lingoQuestCrowns: number;
  lingoQuestCompletedCount: number;
  onLaunchDrills: (title: string, subtitle: string, drills: DrillItem[]) => void;
  onLaunchLingoQuest: (unitFilter: 'all' | UnitNumber) => void;
  onOpenVault: () => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const MiniGameHub: React.FC<MiniGameHubProps> = ({
  allDrills,
  unresolvedMistakesCount,
  lingoQuestCrowns,
  lingoQuestCompletedCount,
  onLaunchDrills,
  onLaunchLingoQuest,
  onOpenVault,
}) => {
  const [unitFilter, setUnitFilter] = useState<'all' | UnitNumber>('all');

  const filtered =
    unitFilter === 'all' ? allDrills : allDrills.filter((d) => d.unit === unitFilter);

  const launchByTypes = (title: string, subtitle: string, types: DrillType[], limit = 15) => {
    const pool = filtered.filter((d) => types.includes(d.type));
    const chosen = shuffle(pool).slice(0, limit);
    onLaunchDrills(title, subtitle, chosen);
  };

  const games = [
    {
      title: '2. Conjugation Forge',
      desc: 'Rapid-fire verb grids with visual BOOT highlighting showing why nosotros & vosotros never stem-change.',
      icon: Grid3X3,
      accent: 'border-violet-500/35 from-slate-900 to-violet-950/30',
      badge: 'text-violet-300',
      count: filtered.filter((d) => d.type === 'conjugation-grid').length,
      onClick: () =>
        launchByTypes(
          'Conjugation Forge',
          unitFilter === 'all' ? 'All Units • Boot & Irregular Verbs' : `Unit ${unitFilter} Verbs`,
          ['conjugation-grid'],
          10
        ),
    },
    {
      title: '3. Trap Sniper',
      desc: 'Fast 2–4 option contrasts & fill-in-the-blank exam traps with instant 1-line grammar explanations.',
      icon: Crosshair,
      accent: 'border-amber-500/35 from-slate-900 to-amber-950/30',
      badge: 'text-amber-300',
      count: filtered.filter((d) => d.type === 'multiple-choice' || d.type === 'fill-blank').length,
      onClick: () =>
        launchByTypes(
          'Trap Sniper',
          unitFilter === 'all' ? 'All Units • High-Yield Exam Traps' : `Unit ${unitFilter} Traps`,
          ['multiple-choice', 'fill-blank'],
          16
        ),
    },
    {
      title: '4. Sentence & Dialogue Builder',
      desc: 'Clickable word-tile ordering for introductions, directions, routines, and también/tampoco dialogues.',
      icon: MessageSquare,
      accent: 'border-sky-500/35 from-slate-900 to-sky-950/30',
      badge: 'text-sky-300',
      count: filtered.filter((d) => d.type === 'tile-order').length,
      onClick: () =>
        launchByTypes(
          'Sentence & Dialogue Builder',
          unitFilter === 'all' ? 'All Units • Syntax & Dialogues' : `Unit ${unitFilter} Dialogues`,
          ['tile-order'],
          12
        ),
    },
    {
      title: '5. Audio Dictation & Spelling Blitz',
      desc: 'Gemini Live or Offline Neural Spanish audio speaks numbers, times, minimal pairs & spelling traps.',
      icon: Volume2,
      accent: 'border-cyan-500/35 from-slate-900 to-cyan-950/30',
      badge: 'text-cyan-300',
      count: filtered.filter((d) => d.type === 'dictation').length,
      onClick: () =>
        launchByTypes(
          'Audio Dictation & Spelling Blitz',
          unitFilter === 'all' ? 'All Units • Listening & Orthography' : `Unit ${unitFilter} Audio`,
          ['dictation'],
          12
        ),
    },
    {
      title: '6. Cloze Reading & Cultural Cards',
      desc: 'Self-contained Spanish passages on daily routines, neighborhoods, Hispanic food, and culture.',
      icon: BookOpen,
      accent: 'border-emerald-500/35 from-slate-900 to-emerald-950/30',
      badge: 'text-emerald-300',
      count: filtered.filter((d) => d.type === 'reading-cloze').length,
      onClick: () =>
        launchByTypes(
          'Cloze Reading & Cultural Cards',
          unitFilter === 'all' ? 'All Units • Comprehension & Culture' : `Unit ${unitFilter} Reading`,
          ['reading-cloze'],
          10
        ),
    },
    {
      title: '7. Mistake Vault',
      desc: 'Inspect your top 20 most-missed rules & launch a 1-click weakness-crushing drill.',
      icon: ShieldAlert,
      accent: 'border-rose-500/35 from-slate-900 to-rose-950/30',
      badge: 'text-rose-300',
      count: unresolvedMistakesCount,
      onClick: onOpenVault,
      isVault: true,
    },
  ];

  return (
    <div className="space-y-6 pb-8">
      <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-amber-400 flex items-center gap-1.5">
            <Gamepad2 className="w-4 h-4" />
            7 Interactive Mini-Games
          </div>
          <h2 className="text-2xl font-black text-white mt-0.5">Skill Arcade</h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Filter by any Unit (1–8) or mix the entire {allDrills.length}-item A1 bank.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setUnitFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
              unitFilter === 'all'
                ? 'bg-amber-500 border-amber-400 text-slate-950'
                : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
            }`}
          >
            All Units
          </button>
          {([1, 2, 3, 4, 5, 6, 7, 8] as UnitNumber[]).map((u) => (
            <button
              key={u}
              type="button"
              onClick={() => setUnitFilter(u)}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                unitFilter === u
                  ? 'bg-amber-500 border-amber-400 text-slate-950'
                  : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-600'
              }`}
            >
              U{u}
            </button>
          ))}
        </div>
      </div>

      {/* FEATURED #1 MINI-GAME: DUOLINGO-STYLE LINGO QUEST */}
      <button
        type="button"
        onClick={() => onLaunchLingoQuest(unitFilter)}
        className="w-full text-left rounded-3xl border-2 border-emerald-400/45 bg-gradient-to-br from-emerald-950/60 via-slate-900 to-teal-950/50 p-5 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 hover:scale-[1.005] transition shadow-xl shadow-emerald-950/30 cursor-pointer"
      >
        <div className="flex items-center gap-4 sm:gap-5">
          <PacoMascot mood="happy" className="w-20 h-20 sm:w-24 sm:h-24 shrink-0" />
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-black uppercase tracking-wider">
                <Sparkles className="w-3 h-3" /> NEW • Duolingo Style
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[11px] font-bold">
                <Crown className="w-3 h-3" /> {lingoQuestCrowns} Crowns • {lingoQuestCompletedCount}/24
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-white">
              1. Lingo Quest — Illustrated Adventure Path
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 max-w-xl leading-relaxed">
              Travel a winding 24-lesson Spanish map with Paco the Owl! Play custom illustrated
              picture cards, character chat dialogues, audio word-bank tiles, pair matching &amp;
              5-heart crown quests.
            </p>
          </div>
        </div>
        <div className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 border-b-4 border-emerald-700 text-slate-950 font-black text-sm text-center shrink-0">
          Play Lingo Quest →
        </div>
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {games.map((g) => {
          const Icon = g.icon;
          return (
            <button
              key={g.title}
              type="button"
              disabled={!g.isVault && g.count === 0}
              onClick={g.onClick}
              className={`text-left rounded-2xl border bg-gradient-to-br p-5 flex flex-col justify-between gap-4 hover:scale-[1.01] transition cursor-pointer disabled:opacity-40 ${g.accent}`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Icon className={`w-6 h-6 ${g.badge}`} />
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-950/70 text-slate-300 border border-slate-800">
                    {g.isVault ? `${g.count} active` : `${g.count} items`}
                  </span>
                </div>
                <h3 className="text-base font-extrabold text-white">{g.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{g.desc}</p>
              </div>
              <div className={`text-xs font-extrabold ${g.badge}`}>Play Now →</div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
