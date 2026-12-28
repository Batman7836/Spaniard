import { unit1 } from './unit1';
import { unit2 } from './unit2';
import { unit3 } from './unit3';
import { unit4 } from './unit4';
import { unit5 } from './unit5';
import { unit6 } from './unit6';
import { unit7 } from './unit7';
import { unit8 } from './unit8';
import type { ArenaId, DrillItem, FlashcardItem, UnitData, UnitNumber } from '../types/curriculum';

export const ALL_UNITS: UnitData[] = [
  unit1,
  unit2,
  unit3,
  unit4,
  unit5,
  unit6,
  unit7,
  unit8,
];

export const UNITS_BY_NUMBER: Record<UnitNumber, UnitData> = {
  1: unit1,
  2: unit2,
  3: unit3,
  4: unit4,
  5: unit5,
  6: unit6,
  7: unit7,
  8: unit8,
};

export const ALL_FLASHCARDS: FlashcardItem[] = ALL_UNITS.flatMap((u) => u.flashcards);
export const ALL_DRILLS: DrillItem[] = ALL_UNITS.flatMap((u) => u.drills);
export const ALL_BOOK_DRILLS: DrillItem[] = ALL_UNITS.flatMap((u) =>
  (u.book?.sections ?? []).flatMap((s) =>
    s.blocks.flatMap((b) => (b.kind === 'exercise' ? b.items : []))
  )
);

export const DRILLS_BY_ID: Record<string, DrillItem> = Object.fromEntries(
  [...ALL_DRILLS, ...ALL_BOOK_DRILLS].map((d) => [d.id, d])
);

export const FLASHCARDS_BY_ID: Record<string, FlashcardItem> = Object.fromEntries(
  ALL_FLASHCARDS.map((f) => [f.id, f])
);

export function getArenaDrills(arenaId: ArenaId): DrillItem[] {
  const tagged = ALL_DRILLS.filter((d) => d.arenas?.includes(arenaId));
  if (tagged.length >= 20) return tagged;
  // Fallback category supplement if needed
  const fallback = ALL_DRILLS.filter((d) => {
    if (arenaId === 'arenaA') return d.category === 'grammar' || d.type === 'conjugation-grid';
    if (arenaId === 'arenaB') return d.category === 'grammar' || d.category === 'vocab';
    return d.category === 'orthography' || d.category === 'functional';
  });
  const seen = new Set(tagged.map((d) => d.id));
  return [...tagged, ...fallback.filter((d) => !seen.has(d.id))];
}
