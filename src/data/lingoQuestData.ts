import type { UnitNumber } from '../types/curriculum';
import type { LingoLessonDef } from './lingoQuestTypes';
import { LINGO_LESSONS_UNITS_1_TO_4 } from './lingoQuestUnits1to4';
import { LINGO_LESSONS_UNITS_5_TO_8 } from './lingoQuestUnits5to8';

export type { LingoLessonDef, LingoStep } from './lingoQuestTypes';

export const ALL_LINGO_LESSONS: LingoLessonDef[] = [
  ...LINGO_LESSONS_UNITS_1_TO_4,
  ...LINGO_LESSONS_UNITS_5_TO_8,
];

export const LINGO_LESSONS_BY_UNIT: Record<UnitNumber, LingoLessonDef[]> = {
  1: ALL_LINGO_LESSONS.filter((l) => l.unit === 1),
  2: ALL_LINGO_LESSONS.filter((l) => l.unit === 2),
  3: ALL_LINGO_LESSONS.filter((l) => l.unit === 3),
  4: ALL_LINGO_LESSONS.filter((l) => l.unit === 4),
  5: ALL_LINGO_LESSONS.filter((l) => l.unit === 5),
  6: ALL_LINGO_LESSONS.filter((l) => l.unit === 6),
  7: ALL_LINGO_LESSONS.filter((l) => l.unit === 7),
  8: ALL_LINGO_LESSONS.filter((l) => l.unit === 8),
};
