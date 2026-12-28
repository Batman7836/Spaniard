import type { AvatarId, IllustrationId } from '../components/LingoGraphics';
import type { UnitNumber } from '../types/curriculum';

export type LingoStep =
  | {
      kind: 'picture-match';
      promptEs: string;
      audioText: string;
      questionLabel: string;
      choices: Array<{
        labelEs: string;
        subEn: string;
        illustration: IllustrationId;
        correct?: boolean;
      }>;
      explanation: string;
    }
  | {
      kind: 'dialogue-chat';
      speaker: AvatarId;
      speakerName: string;
      incomingEs: string;
      incomingEnHint: string;
      replyPrompt: string;
      options: string[];
      answer: string;
      explanation: string;
    }
  | {
      kind: 'fill-gap';
      badge: string;
      sentenceBefore: string;
      sentenceAfter: string;
      translationHint: string;
      options: string[];
      answer: string;
      fullAudioEs: string;
      explanation: string;
    }
  | {
      kind: 'classify-tap';
      badge: string;
      prompt: string;
      highlightEs: string;
      audioText?: string;
      options: string[];
      answer: string;
      explanation: string;
    }
  | {
      kind: 'listen-tiles';
      audioText: string;
      translationHint: string;
      correctTokens: string[];
      distractorTokens: string[];
      explanation: string;
    }
  | {
      kind: 'word-bank';
      speaker: AvatarId;
      promptEn: string;
      audioEs: string;
      correctTokens: string[];
      distractorTokens: string[];
      explanation: string;
    }
  | {
      kind: 'pair-match';
      promptLabel?: string;
      pairs: Array<{ id: string; es: string; en: string }>;
      explanation: string;
    };

export interface LingoLessonDef {
  id: string;
  unit: UnitNumber;
  slot: 1 | 2 | 3;
  title: string;
  subtitle: string;
  icon: IllustrationId;
  steps: LingoStep[];
}
