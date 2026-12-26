/**
 * Spanish text grading & accent error inspection utility.
 * Detects exact matches vs accent/punctuation-only mistakes so we can
 * show red accent highlights and apply a strict 0.25 pt penalty when configured.
 */

export interface GradeResult {
  isExactCorrect: boolean;
  isAccentOnlyError: boolean;
  isCorrect: boolean; // depends on lenientAccents
  accentErrorCount: number;
  accentDiffs: string[];
  matchedTarget: string;
}

const DIACRITIC_MAP: Record<string, string> = {
  á: 'a',
  é: 'e',
  í: 'i',
  ó: 'o',
  ú: 'u',
  ü: 'u',
  Á: 'a',
  É: 'e',
  Í: 'i',
  Ó: 'o',
  Ú: 'u',
  Ü: 'u',
};

export function normalizeBasic(input: string): string {
  return input
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/[“”"]/g, '')
    .replace(/\s+([?.!,;:])/g, '$1')
    .replace(/([¿¡])\s+/g, '$1')
    .toLowerCase();
}

/**
 * Strips Spanish vocalic accents (á é í ó ú ü) and optional trailing periods,
 * while keeping ñ distinct from n (since ñ is a distinct letter in Spanish,
 * though we also report ñ mistakes clearly).
 */
export function stripAccentsAndPunct(input: string): string {
  return normalizeBasic(input)
    .replace(/[áéíóúü]/g, (ch) => DIACRITIC_MAP[ch] ?? ch)
    .replace(/[¿?¡!.,;:]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function stripAllDiacriticsAndPunct(input: string): string {
  return stripAccentsAndPunct(input).replace(/ñ/g, 'n');
}

function findWordAccentDiffs(userRaw: string, targetRaw: string): string[] {
  const userNorm = normalizeBasic(userRaw);
  const targetNorm = normalizeBasic(targetRaw);
  const diffs: string[] = [];

  // Check inverted punctuation traps (¿? ¡!)
  if (targetNorm.includes('¿') && !userNorm.includes('¿')) {
    diffs.push('Missing opening question mark "¿"');
  }
  if (targetNorm.includes('¡') && !userNorm.includes('¡')) {
    diffs.push('Missing opening exclamation mark "¡"');
  }

  const uWords = userNorm.replace(/[¿?¡!.,;:]/g, '').split(/\s+/).filter(Boolean);
  const tWords = targetNorm.replace(/[¿?¡!.,;:]/g, '').split(/\s+/).filter(Boolean);

  const len = Math.min(uWords.length, tWords.length);
  for (let i = 0; i < len; i++) {
    if (uWords[i] !== tWords[i]) {
      if (stripAllDiacriticsAndPunct(uWords[i]) === stripAllDiacriticsAndPunct(tWords[i])) {
        diffs.push(`"${uWords[i]}" → "${tWords[i]}"`);
      }
    }
  }
  return diffs;
}

export function gradeSpanishAnswer(
  userInput: string,
  canonicalAnswer: string,
  acceptedAnswers: string[] = [],
  lenientAccents = false
): GradeResult {
  const candidates = [canonicalAnswer, ...acceptedAnswers];
  const userNorm = normalizeBasic(userInput);

  if (!userNorm) {
    return {
      isExactCorrect: false,
      isAccentOnlyError: false,
      isCorrect: false,
      accentErrorCount: 0,
      accentDiffs: [],
      matchedTarget: canonicalAnswer,
    };
  }

  // 1. Check exact match (ignoring trailing period difference unless target has ¿¡)
  for (const target of candidates) {
    const targetNorm = normalizeBasic(target);
    const targetNoDot = targetNorm.replace(/\.$/, '');
    const userNoDot = userNorm.replace(/\.$/, '');
    if (userNorm === targetNorm || userNoDot === targetNoDot) {
      return {
        isExactCorrect: true,
        isAccentOnlyError: false,
        isCorrect: true,
        accentErrorCount: 0,
        accentDiffs: [],
        matchedTarget: target,
      };
    }
  }

  // 2. Check accent / punctuation-only mismatch
  const userStripped = stripAllDiacriticsAndPunct(userInput);
  for (const target of candidates) {
    const targetStripped = stripAllDiacriticsAndPunct(target);
    if (userStripped === targetStripped) {
      const diffs = findWordAccentDiffs(userInput, target);
      const errorCount = Math.max(1, diffs.length);
      return {
        isExactCorrect: false,
        isAccentOnlyError: true,
        isCorrect: lenientAccents,
        accentErrorCount: errorCount,
        accentDiffs: diffs.length > 0 ? diffs : [`Expected exact spelling: "${target}"`],
        matchedTarget: target,
      };
    }
  }

  return {
    isExactCorrect: false,
    isAccentOnlyError: false,
    isCorrect: false,
    accentErrorCount: 0,
    accentDiffs: [],
    matchedTarget: canonicalAnswer,
  };
}
