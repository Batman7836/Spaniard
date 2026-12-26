/**
 * Zero-API-Key Spanish Speech Synthesis helper.
 * Uses Web Speech API (preferring es-ES, falling back to es-MX, then any es-*),
 * and seamlessly bridges to Android native TTS if running inside our Capacitor APK.
 */

export type SpanishVoicePref = 'es-ES' | 'es-MX';

interface AndroidTTSBridge {
  speak?: (text: string, lang: string, rate: number) => void;
  stop?: () => void;
}

declare global {
  interface Window {
    AndroidTTS?: AndroidTTSBridge;
  }
}

let cachedVoices: SpeechSynthesisVoice[] = [];

function loadVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const list = window.speechSynthesis.getVoices();
  if (list.length > 0) {
    cachedVoices = list;
  }
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    loadVoices();
  };
}

export function isSpeechSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(window.AndroidTTS?.speak) || 'speechSynthesis' in window;
}

export function pickSpanishVoice(preferred: SpanishVoicePref = 'es-ES'): SpeechSynthesisVoice | null {
  const voices = loadVoices();
  if (voices.length === 0) return null;

  const fallbackOrder = preferred === 'es-ES' ? ['es-ES', 'es-MX', 'es'] : ['es-MX', 'es-ES', 'es'];

  for (const tag of fallbackOrder) {
    const exact = voices.find((v) => v.lang.toLowerCase().replace('_', '-') === tag.toLowerCase());
    if (exact) return exact;
    const prefix = voices.find((v) => v.lang.toLowerCase().startsWith(tag.toLowerCase()));
    if (prefix) return prefix;
  }
  return null;
}

export function stopSpanishSpeech(): void {
  if (typeof window === 'undefined') return;
  if (window.AndroidTTS?.stop) {
    window.AndroidTTS.stop();
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export function speakSpanish(
  text: string,
  options?: {
    preferred?: SpanishVoicePref;
    rate?: number;
    onStart?: () => void;
    onEnd?: () => void;
  }
): void {
  if (typeof window === 'undefined' || !text.trim()) return;
  const preferred = options?.preferred ?? 'es-ES';
  const rate = options?.rate ?? 0.92;

  // Use native Android TTS bridge when packaged as APK for 100% reliable offline audio
  if (window.AndroidTTS?.speak) {
    options?.onStart?.();
    window.AndroidTTS.speak(text, preferred, rate);
    window.setTimeout(() => options?.onEnd?.(), Math.max(800, text.length * 75));
    return;
  }

  if (!('speechSynthesis' in window)) {
    options?.onEnd?.();
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = pickSpanishVoice(preferred);
  if (voice) {
    utterance.voice = voice;
    utterance.lang = voice.lang;
  } else {
    utterance.lang = preferred;
  }
  utterance.rate = rate;
  utterance.pitch = 1.0;

  utterance.onstart = () => options?.onStart?.();
  utterance.onend = () => options?.onEnd?.();
  utterance.onerror = () => options?.onEnd?.();

  window.speechSynthesis.speak(utterance);
}
