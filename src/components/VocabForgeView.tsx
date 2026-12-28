import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  List,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { Rating, type Grade } from 'ts-fsrs';
import type { FlashcardItem, UnitData } from '../types/curriculum';
import { speakSpanish, type SpanishVoicePref } from '../lib/tts';
import { playSound } from '../lib/sound';

interface VocabForgeViewProps {
  unit: UnitData;
  preferredVoice: SpanishVoicePref;
  speechRate: number;
  soundEffects: boolean;
  isCompleted: boolean;
  onRateFlashcard: (card: FlashcardItem, rating: Grade) => void;
  onCompleteStage: (bonusXp: number) => void;
  onNextStage: () => void;
}

function shuffleArr<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const VocabForgeView: React.FC<VocabForgeViewProps> = ({
  unit,
  preferredVoice,
  speechRate,
  soundEffects,
  isCompleted,
  onRateFlashcard,
  onCompleteStage,
  onNextStage,
}) => {
  const [subMode, setSubMode] = useState<'wordlist' | 'flashcards' | 'matching'>('wordlist');
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const topics = useMemo(() => {
    const seen = new Set<string>();
    const list: string[] = [];
    for (const c of unit.flashcards) {
      const t = c.topic || 'Core highlights';
      if (!seen.has(t)) {
        seen.add(t);
        list.push(t);
      }
    }
    return list;
  }, [unit.flashcards]);

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return unit.flashcards.filter((c) => {
      const cardTopic = c.topic || 'Core highlights';
      if (selectedTopic !== 'all' && cardTopic !== selectedTopic) return false;
      if (!q) return true;
      return (
        c.es.toLowerCase().includes(q) ||
        c.en.toLowerCase().includes(q) ||
        c.exampleEs.toLowerCase().includes(q) ||
        (c.genderOrNote?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [unit.flashcards, selectedTopic, searchQuery]);

  // Flashcards state
  const [deck, setDeck] = useState<FlashcardItem[]>(() => unit.flashcards);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);
  const [deckDone, setDeckDone] = useState(false);

  useEffect(() => {
    const pool =
      selectedTopic === 'all'
        ? unit.flashcards
        : unit.flashcards.filter((c) => (c.topic || 'Core highlights') === selectedTopic);
    setDeck(pool);
    setIndex(0);
    setFlipped(false);
    setDeckDone(false);
    setReviewedCount(0);
  }, [unit.flashcards, selectedTopic]);

  // Matching Blitz state
  const [matchRound, setMatchRound] = useState(0);
  const [selectedEs, setSelectedEs] = useState<string | null>(null);
  const [selectedEn, setSelectedEn] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);
  const [matchScore, setMatchScore] = useState(0);

  const currentCard = deck[index];

  const matchBatch = useMemo(() => {
    const start = (matchRound * 6) % unit.flashcards.length;
    const picked: FlashcardItem[] = [];
    for (let i = 0; i < Math.min(6, unit.flashcards.length); i++) {
      picked.push(unit.flashcards[(start + i) % unit.flashcards.length]);
    }
    return {
      esList: shuffleArr(picked),
      enList: shuffleArr(picked),
    };
  }, [unit.flashcards, matchRound]);

  const handleRate = (rating: Grade) => {
    if (!currentCard) return;
    onRateFlashcard(currentCard, rating);
    playSound(rating === Rating.Again ? 'wrong' : 'correct', soundEffects);

    // If rated Again, re-queue 3 cards later so user reinforces immediately
    if (rating === Rating.Again) {
      const updated = [...deck];
      const insertAt = Math.min(updated.length, index + 3);
      updated.splice(insertAt, 0, currentCard);
      setDeck(updated);
    }

    const nextReviewed = reviewedCount + 1;
    setReviewedCount(nextReviewed);
    setFlipped(false);

    if (index + 1 >= deck.length) {
      setDeckDone(true);
      playSound('victory', soundEffects);
      if (!isCompleted) {
        onCompleteStage(60);
      }
    } else {
      setIndex(index + 1);
    }
  };

  const resetDeck = (shouldShuffle: boolean) => {
    const pool =
      selectedTopic === 'all'
        ? unit.flashcards
        : unit.flashcards.filter((c) => (c.topic || 'Core highlights') === selectedTopic);
    setDeck(shouldShuffle ? shuffleArr(pool) : pool);
    setIndex(0);
    setFlipped(false);
    setDeckDone(false);
    setReviewedCount(0);
  };

  const tryMatch = (esId: string | null, enId: string | null) => {
    if (!esId || !enId) return;
    if (esId === enId) {
      playSound('correct', soundEffects);
      const nextMatched = [...matchedIds, esId];
      setMatchedIds(nextMatched);
      setSelectedEs(null);
      setSelectedEn(null);
      setMatchScore((s) => s + 1);
      if (nextMatched.length === matchBatch.esList.length) {
        playSound('combo', soundEffects);
        if (!isCompleted && matchScore + 1 >= 6) {
          onCompleteStage(50);
        }
      }
    } else {
      playSound('wrong', soundEffects);
      setWrongFlash(`${esId}|${enId}`);
      setTimeout(() => {
        setWrongFlash(null);
        setSelectedEs(null);
        setSelectedEn(null);
      }, 450);
    }
  };

  const handleSelectEs = (item: FlashcardItem) => {
    if (matchedIds.includes(item.id)) return;
    speakSpanish(item.audioText || item.es, { preferred: preferredVoice, rate: speechRate });
    setSelectedEs(item.id);
    if (selectedEn) tryMatch(item.id, selectedEn);
  };

  const handleSelectEn = (item: FlashcardItem) => {
    if (matchedIds.includes(item.id)) return;
    setSelectedEn(item.id);
    if (selectedEs) tryMatch(selectedEs, item.id);
  };

  const nextMatchRound = () => {
    setMatchedIds([]);
    setSelectedEs(null);
    setSelectedEn(null);
    setMatchRound((r) => r + 1);
  };

  return (
    <div className="space-y-5 pb-8">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/80 p-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-amber-400 flex items-center gap-1.5">
            <Layers className="w-4 h-4" />
            Stage 2 • Vocab & Pattern Forge
          </div>
          <h2 className="text-lg font-bold text-white mt-0.5">
            Unit {unit.unit} — {unit.flashcards.length} Core Cards (FSRS-Powered)
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            type="button"
            onClick={() => setSubMode('wordlist')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
              subMode === 'wordlist'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <List className="w-3.5 h-3.5" />
            Word List ({unit.flashcards.length})
          </button>
          <button
            type="button"
            onClick={() => setSubMode('flashcards')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              subMode === 'flashcards'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            FSRS Flashcards
          </button>
          <button
            type="button"
            onClick={() => setSubMode('matching')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              subMode === 'matching'
                ? 'bg-amber-500 text-slate-950'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Matching Blitz
          </button>
        </div>
      </div>

      {/* Topic filter pills when multiple topics exist */}
      {topics.length > 1 && subMode !== 'matching' && (
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedTopic('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
              selectedTopic === 'all'
                ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            All ({unit.flashcards.length})
          </button>
          {topics.map((t) => {
            const count = unit.flashcards.filter(
              (c) => (c.topic || 'Core highlights') === t
            ).length;
            return (
              <button
                key={t}
                type="button"
                onClick={() => setSelectedTopic(t)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  selectedTopic === t
                    ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {t} ({count})
              </button>
            );
          })}
        </div>
      )}

      {subMode === 'wordlist' ? (
        <div className="space-y-4">
          {/* Search box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Spanish word, English meaning, or example..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 focus:border-amber-400 focus:outline-none text-sm text-white placeholder:text-slate-500"
            />
          </div>

          <div className="text-xs text-slate-400 flex items-center justify-between">
            <span>
              Showing <strong className="text-white">{filteredCards.length}</strong> of{' '}
              {unit.flashcards.length} words • Tap any speaker to listen
            </span>
            <button
              type="button"
              onClick={() => setSubMode('flashcards')}
              className="text-amber-300 hover:text-amber-200 font-bold cursor-pointer"
            >
              Drill these as Flashcards →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredCards.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-800 bg-slate-900/85 hover:border-slate-700 p-4 space-y-2 transition"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-base font-extrabold text-white">{item.es}</span>
                      {item.topic && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-slate-300 border border-slate-700">
                          {item.topic}
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-amber-300 mt-0.5">{item.en}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      speakSpanish(item.audioText || item.es, {
                        preferred: preferredVoice,
                        rate: speechRate,
                      })
                    }
                    className="p-2 rounded-xl bg-slate-800 hover:bg-amber-500/20 text-amber-300 border border-slate-700 shrink-0 cursor-pointer"
                    title="Play Spanish pronunciation"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                {item.genderOrNote && (
                  <p className="text-xs text-sky-200/85 leading-snug">{item.genderOrNote}</p>
                )}

                <div className="rounded-xl bg-slate-950/75 border border-slate-800/80 p-2.5 flex items-start justify-between gap-2">
                  <div className="space-y-0.5 min-w-0">
                    <p className="text-xs font-semibold text-slate-100">“{item.exampleEs}”</p>
                    <p className="text-[11px] text-slate-400">{item.exampleEn}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      speakSpanish(item.exampleEs, {
                        preferred: preferredVoice,
                        rate: speechRate,
                      })
                    }
                    className="p-1.5 rounded-lg bg-slate-900 hover:bg-amber-500/20 text-slate-400 hover:text-amber-300 shrink-0 cursor-pointer"
                    title="Listen to example"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : subMode === 'flashcards' ? (
        deckDone ? (
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-8 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
            <h3 className="text-2xl font-extrabold text-white">Deck Forged!</h3>
            <p className="text-slate-300 text-sm max-w-md mx-auto">
              You reviewed {reviewedCount} cards and scheduled them into your 14-day FSRS cramming queue
              (94% target retention, 7-day max interval).
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => resetDeck(true)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm cursor-pointer"
              >
                <Shuffle className="w-4 h-4" />
                Shuffle & Replay
              </button>
              <button
                type="button"
                onClick={onNextStage}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm cursor-pointer"
              >
                Next: Trap Sniper & Drills
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          currentCard && (
            <div className="max-w-xl mx-auto space-y-4">
              {/* Progress Bar */}
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>
                  Card <strong className="text-white">{index + 1}</strong> / {deck.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => resetDeck(true)}
                    className="flex items-center gap-1 hover:text-amber-300 transition cursor-pointer"
                  >
                    <Shuffle className="w-3.5 h-3.5" /> Shuffle
                  </button>
                  <button
                    type="button"
                    onClick={() => resetDeck(false)}
                    className="flex items-center gap-1 hover:text-amber-300 transition cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>
                </div>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-orange-400 transition-all duration-300"
                  style={{ width: `${Math.round(((index + 1) / deck.length) * 100)}%` }}
                />
              </div>

              {/* 3D Flip Card */}
              <div
                className="perspective-1000 cursor-pointer select-none"
                onClick={() => setFlipped((f) => !f)}
              >
                <div
                  className={`relative min-h-[270px] w-full transition-transform duration-500 transform-style-3d ${
                    flipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front */}
                  <div className="absolute inset-0 backface-hidden rounded-3xl border border-slate-700/80 bg-gradient-to-br from-slate-900 to-slate-800/90 p-6 flex flex-col justify-between shadow-2xl">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-500/15 text-amber-300 border border-amber-500/30">
                        {currentCard.category}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakSpanish(currentCard.audioText || currentCard.es, {
                            preferred: preferredVoice,
                            rate: speechRate,
                          });
                        }}
                        className="p-2.5 rounded-xl bg-slate-800 hover:bg-amber-500/20 text-amber-300 border border-slate-700 transition cursor-pointer"
                        title="Play Spanish pronunciation"
                      >
                        <Volume2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="text-center my-4">
                      <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                        {currentCard.es}
                      </div>
                      {currentCard.genderOrNote && (
                        <div className="mt-2 inline-block px-3 py-1 rounded-full bg-slate-800/90 text-xs text-amber-200 border border-slate-700">
                          {currentCard.genderOrNote}
                        </div>
                      )}
                    </div>

                    <div className="text-center text-xs text-slate-400">
                      Tap card to reveal translation & example
                    </div>
                  </div>

                  {/* Back */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl border border-amber-500/40 bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/30 p-6 flex flex-col justify-between shadow-2xl">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                        Meaning & Context
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakSpanish(currentCard.exampleEs, {
                            preferred: preferredVoice,
                            rate: speechRate,
                          });
                        }}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-amber-500/20 text-amber-300 text-xs font-semibold border border-slate-700 cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                        Listen Example
                      </button>
                    </div>

                    <div className="text-center space-y-3 my-2">
                      <div className="text-xl sm:text-2xl font-extrabold text-amber-300">
                        {currentCard.en}
                      </div>
                      <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5 text-left space-y-1">
                        <p className="text-sm font-semibold text-white">“{currentCard.exampleEs}”</p>
                        <p className="text-xs text-slate-400">{currentCard.exampleEn}</p>
                      </div>
                    </div>

                    <div className="text-center text-xs text-slate-400">
                      Rate your recall below to schedule with FSRS
                    </div>
                  </div>
                </div>
              </div>

              {/* FSRS Rating Buttons */}
              <div className="grid grid-cols-4 gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => handleRate(Rating.Again)}
                  className="py-3 px-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/30 border border-rose-500/40 text-rose-300 font-bold text-xs sm:text-sm transition cursor-pointer"
                >
                  Again
                  <span className="block text-[10px] font-normal opacity-80">Soon</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRate(Rating.Hard)}
                  className="py-3 px-2 rounded-xl bg-orange-500/15 hover:bg-orange-500/30 border border-orange-500/40 text-orange-300 font-bold text-xs sm:text-sm transition cursor-pointer"
                >
                  Hard
                  <span className="block text-[10px] font-normal opacity-80">Short step</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRate(Rating.Good)}
                  className="py-3 px-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-bold text-xs sm:text-sm transition cursor-pointer"
                >
                  Good
                  <span className="block text-[10px] font-normal opacity-80">On track</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleRate(Rating.Easy)}
                  className="py-3 px-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 font-bold text-xs sm:text-sm transition cursor-pointer"
                >
                  Easy
                  <span className="block text-[10px] font-normal opacity-80">Mastered</span>
                </button>
              </div>
            </div>
          )
        )
      ) : (
        /* Matching Blitz */
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-300">
              Tap a <strong className="text-amber-300">Spanish</strong> tile (plays audio) and match its{' '}
              <strong className="text-sky-300">English</strong> pair.
            </span>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-800 text-emerald-300">
              Matched: {matchScore}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Español (Audio)
              </div>
              {matchBatch.esList.map((item) => {
                const isMatched = matchedIds.includes(item.id);
                const isSelected = selectedEs === item.id;
                const isWrong = wrongFlash?.startsWith(`${item.id}|`);
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleSelectEs(item)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border font-semibold text-sm flex items-center justify-between transition cursor-pointer ${
                      isMatched
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400/60 line-through'
                        : isWrong
                        ? 'bg-rose-500/20 border-rose-500 text-rose-200 animate-shake'
                        : isSelected
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                        : 'bg-slate-900 border-slate-800 hover:border-slate-600 text-white'
                    }`}
                  >
                    <span>{item.es}</span>
                    <Volume2 className="w-4 h-4 opacity-70 shrink-0" />
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-400">English</div>
              {matchBatch.enList.map((item) => {
                const isMatched = matchedIds.includes(item.id);
                const isSelected = selectedEn === item.id;
                const isWrong = wrongFlash?.endsWith(`|${item.id}`);
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => handleSelectEn(item)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border font-medium text-sm transition cursor-pointer ${
                      isMatched
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400/60 line-through'
                        : isWrong
                        ? 'bg-rose-500/20 border-rose-500 text-rose-200 animate-shake'
                        : isSelected
                        ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                        : 'bg-slate-900 border-slate-800 hover:border-slate-600 text-slate-200'
                    }`}
                  >
                    {item.en}
                  </button>
                );
              })}
            </div>
          </div>

          {matchedIds.length === matchBatch.esList.length && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 p-4">
              <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
                <Sparkles className="w-5 h-5" />
                Round Cleared! Keep going or jump into Drills.
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={nextMatchRound}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold cursor-pointer"
                >
                  Next 6 Cards
                </button>
                <button
                  type="button"
                  onClick={onNextStage}
                  className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
                >
                  Go to Drills →
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
