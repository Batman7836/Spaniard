/**
 * Unified Spanish Speech Engine for Prisma 20.
 *
 * Tier 1 (Online, BYOK): Gemini Multimodal Live API (BidiGenerateContent) native 24kHz PCM audio.
 * Tier 2 (100% Offline, Studio Quality): Piper Neural ONNX/WASM Spanish Voice Packs (OPFS-cached).
 * Tier 3 (100% Offline, Instant Fallback): Upgraded Android Native TTS Bridge & Strictly-Ranked
 *          Web Speech API (never mispronounces Spanish with an English fallback voice).
 */

import type { GeminiVoiceName, UserState, VoiceEngineMode } from '../types/curriculum';
import {
  closeGeminiLiveSession,
  GEMINI_LIVE_MODELS,
  speakWithGeminiLive,
  stopGeminiLiveAudio,
} from './geminiLiveTts';
import {
  hasDownloadedNeuralVoice,
  refreshStoredNeuralVoices,
  speakWithOfflineNeural,
  stopOfflineNeuralAudio,
} from './offlineNeuralTts';

export type SpanishVoicePref = 'es-ES' | 'es-MX';

export interface OfflineSpanishVoiceOption {
  id: string;
  name: string;
  lang: string;
  source: 'android' | 'browser';
  offline: boolean;
}

export interface VoiceRuntimeStatus {
  lastEngineUsed: string;
  lastError: string | null;
  speaking: boolean;
}

interface AndroidTTSBridge {
  speak?: (text: string, lang: string, rate: number, voiceName?: string) => boolean | void;
  stop?: () => void;
  getSpanishVoicesJson?: () => string;
  getStatusJson?: () => string;
  openTtsSettings?: () => void;
}

declare global {
  interface Window {
    AndroidTTS?: AndroidTTSBridge;
    __onAndroidTtsEvent?: (kind: string, utteranceId: string) => void;
  }
}

export interface SpeechEngineConfig {
  voiceEngine: VoiceEngineMode;
  preferredVoice: SpanishVoicePref;
  speechRate: number;
  geminiApiKey: string;
  geminiVoiceName: GeminiVoiceName;
  geminiLiveModel: string;
  offlineVoiceUri: string;
}

let engineConfig: SpeechEngineConfig = {
  voiceEngine: 'auto',
  preferredVoice: 'es-ES',
  speechRate: 0.92,
  geminiApiKey: '',
  geminiVoiceName: 'Aoede',
  geminiLiveModel: GEMINI_LIVE_MODELS[0].id,
  offlineVoiceUri: '',
};

let runtimeStatus: VoiceRuntimeStatus = {
  lastEngineUsed: 'Ready',
  lastError: null,
  speaking: false,
};

const statusListeners = new Set<(status: VoiceRuntimeStatus) => void>();

function updateStatus(patch: Partial<VoiceRuntimeStatus>): void {
  runtimeStatus = { ...runtimeStatus, ...patch };
  statusListeners.forEach((fn) => fn(runtimeStatus));
}

export function getVoiceEngineStatus(): VoiceRuntimeStatus {
  return runtimeStatus;
}

export function subscribeVoiceStatus(listener: (status: VoiceRuntimeStatus) => void): () => void {
  statusListeners.add(listener);
  listener(runtimeStatus);
  return () => statusListeners.delete(listener);
}

export function configureSpeechEngine(settings: UserState['settings']): void {
  const keyChanged =
    engineConfig.geminiApiKey !== settings.geminiApiKey ||
    engineConfig.geminiVoiceName !== settings.geminiVoiceName ||
    engineConfig.geminiLiveModel !== settings.geminiLiveModel ||
    engineConfig.preferredVoice !== settings.preferredVoice;

  engineConfig = {
    voiceEngine: settings.voiceEngine ?? 'auto',
    preferredVoice: settings.preferredVoice ?? 'es-ES',
    speechRate: settings.speechRate ?? 0.92,
    geminiApiKey: settings.geminiApiKey ?? '',
    geminiVoiceName: settings.geminiVoiceName ?? 'Aoede',
    geminiLiveModel: settings.geminiLiveModel || GEMINI_LIVE_MODELS[0].id,
    offlineVoiceUri: settings.offlineVoiceUri ?? '',
  };

  if (keyChanged) {
    closeGeminiLiveSession();
  }
}

/**
 * Clean textbook notation, slashes, abbreviations, and blanks so EVERY speech engine
 * pronounces Spanish naturally instead of reading "slash", "underscore", or broken fragments.
 */
export function normalizeSpanishForSpeech(raw: string): string {
  let text = raw.trim();
  if (!text) return '';

  // Remove guillemets and markdown emphasis
  text = text.replace(/[«»*_`]/g, '');

  // Expand Spanish titles & abbreviations before slash processing
  text = text
    .replace(/\bSres\./g, 'señores')
    .replace(/\bSras\./g, 'señoras')
    .replace(/\bSr\./g, 'señor')
    .replace(/\bSra\./g, 'señora')
    .replace(/\bDra\./g, 'doctora')
    .replace(/\bDr\./g, 'doctor')
    .replace(/\bProfa\./g, 'profesora')
    .replace(/\bProf\./g, 'profesor')
    .replace(/\bUds\./g, 'ustedes')
    .replace(/\bUd\./g, 'usted')
    .replace(/\bDpto\./g, 'departamento');

  // Remove parenthetical grammar/English meta tags like (e > ie), (Spain), (1 word), (tú)
  text = text.replace(/\([^)]*(?:>|→|Spain|LatAm|word|informal|formal|pl\.|sing\.|masc\.|fem\.|↑|↓)[^)]*\)/gi, '');

  // Handle common Spanish gender-slash shorthands cleanly
  text = text
    .replace(/\b([a-záéíóúüñ]+)\/as\b/gi, '$1') // nosotros/as -> nosotros, chinos/as -> chinos
    .replace(/\b([a-záéíóúüñ]+)\/os\b/gi, '$1')
    .replace(/\b([a-záéíóúüñ]+)\/a\b/gi, '$1') // encantado/a -> encantado, guapo/a -> guapo
    .replace(/\bel\/la\b/gi, 'el o la')
    .replace(/\bun\/una\b/gi, 'un o una')
    .replace(/\s*\/\s*/g, ', ');

  // Replace currency, math, bullet dots, arrows, and blank underscores
  text = text
    .replace(/(\d+)\s*€/g, '$1 euros')
    .replace(/€/g, 'euros')
    .replace(/\s*·\s*/g, ', ')
    .replace(/\s*[→←↔]\s*/g, ', ')
    .replace(/_{2,}/g, ' ... ')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return text;
}

// --- Web Speech API management ---
let cachedWebVoices: SpeechSynthesisVoice[] = [];
let voicesReadyPromise: Promise<SpeechSynthesisVoice[]> | null = null;

function readWebVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const list = window.speechSynthesis.getVoices();
  if (list.length > 0) {
    cachedWebVoices = list;
  }
  return cachedWebVoices;
}

function waitForWebVoices(): Promise<SpeechSynthesisVoice[]> {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return Promise.resolve([]);
  }
  const existing = readWebVoices();
  if (existing.length > 0) return Promise.resolve(existing);

  if (!voicesReadyPromise) {
    voicesReadyPromise = new Promise((resolve) => {
      const done = () => resolve(readWebVoices());
      const timer = window.setTimeout(done, 900);
      window.speechSynthesis.onvoiceschanged = () => {
        window.clearTimeout(timer);
        done();
      };
    });
  }
  return voicesReadyPromise;
}

if (typeof window !== 'undefined') {
  if ('speechSynthesis' in window) {
    readWebVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      readWebVoices();
    };
  }
  // Pre-check cached offline neural voices quietly
  refreshStoredNeuralVoices().catch(() => {});
}

function scoreSpanishWebVoice(voice: SpeechSynthesisVoice, preferred: SpanishVoicePref): number {
  const lang = voice.lang.toLowerCase().replace('_', '-');
  if (!lang.startsWith('es')) return -1;

  let score = 100;
  const prefLower = preferred.toLowerCase();
  if (lang === prefLower) score += 300;
  else if (lang === 'es-es' || lang === 'es-mx' || lang === 'es-us') score += 160;

  // Prefer natural/neural/Google/Microsoft/Apple high-quality voices
  const name = voice.name.toLowerCase();
  if (/natural|neural|online|premium|enhanced|siri/i.test(name)) score += 120;
  if (/google español|microsoft (elvira|alvaro|dalia|jorge|paloma|helena)|mónica|monica|paulina|lucía|lucia|jorge|marisol/i.test(name)) {
    score += 100;
  }
  if (voice.localService) score += 45; // Reliable offline availability
  if (/espeak|compact/i.test(name)) score -= 60;
  return score;
}

export function getAvailableOfflineSpanishVoices(): OfflineSpanishVoiceOption[] {
  if (typeof window === 'undefined') return [];

  if (window.AndroidTTS?.getSpanishVoicesJson) {
    try {
      const parsed = JSON.parse(window.AndroidTTS.getSpanishVoicesJson()) as Array<{
        id: string;
        name: string;
        lang: string;
        offline: boolean;
      }>;
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((v) => ({
          id: v.id,
          name: v.name,
          lang: v.lang,
          source: 'android',
          offline: v.offline,
        }));
      }
    } catch {
      // fall through
    }
  }

  const voices = readWebVoices();
  return voices
    .filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith('es'))
    .sort((a, b) => scoreSpanishWebVoice(b, engineConfig.preferredVoice) - scoreSpanishWebVoice(a, engineConfig.preferredVoice))
    .map((v) => ({
      id: v.voiceURI,
      name: `${v.name} (${v.lang})`,
      lang: v.lang,
      source: 'browser' as const,
      offline: v.localService,
    }));
}

export function pickSpanishVoice(
  preferred: SpanishVoicePref = 'es-ES',
  requestedUri?: string
): SpeechSynthesisVoice | null {
  const voices = readWebVoices();
  const spanish = voices.filter((v) => v.lang.toLowerCase().replace('_', '-').startsWith('es'));
  if (spanish.length === 0) return null;

  if (requestedUri) {
    const manual = spanish.find((v) => v.voiceURI === requestedUri);
    if (manual) return manual;
  }

  spanish.sort((a, b) => scoreSpanishWebVoice(b, preferred) - scoreSpanishWebVoice(a, preferred));
  return spanish[0] ?? null;
}

export function isAndroidTtsAvailable(): boolean {
  return typeof window !== 'undefined' && Boolean(window.AndroidTTS?.speak);
}

export function openAndroidTtsInstaller(): void {
  if (typeof window !== 'undefined' && window.AndroidTTS?.openTtsSettings) {
    window.AndroidTTS.openTtsSettings();
  }
}

export function isSpeechSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean(
    engineConfig.geminiApiKey.trim() ||
      window.AndroidTTS?.speak ||
      'speechSynthesis' in window
  );
}

// Active Android callback wiring
let androidCallbacks: { onStart?: () => void; onEnd?: () => void; onNoVoice?: () => void } | null = null;
let androidFallbackTimer: number | null = null;

if (typeof window !== 'undefined') {
  window.__onAndroidTtsEvent = (kind: string) => {
    if (kind === 'start') {
      updateStatus({ speaking: true });
      androidCallbacks?.onStart?.();
    } else if (kind === 'end') {
      if (androidFallbackTimer) window.clearTimeout(androidFallbackTimer);
      updateStatus({ speaking: false });
      androidCallbacks?.onEnd?.();
      androidCallbacks = null;
    } else if (kind === 'no_spanish_voice') {
      if (androidFallbackTimer) window.clearTimeout(androidFallbackTimer);
      updateStatus({
        speaking: false,
        lastError: 'Android device has no Spanish TTS pack installed. Download an Offline Neural pack or install Android Spanish TTS in Settings.',
      });
      androidCallbacks?.onNoVoice?.();
      androidCallbacks = null;
    } else if (kind === 'error') {
      if (androidFallbackTimer) window.clearTimeout(androidFallbackTimer);
      updateStatus({ speaking: false, lastError: 'Android TTS playback error' });
      androidCallbacks?.onEnd?.();
      androidCallbacks = null;
    }
  };
}

let speakInvocationId = 0;

export function stopSpanishSpeech(): void {
  speakInvocationId++;
  stopGeminiLiveAudio();
  stopOfflineNeuralAudio();
  if (androidFallbackTimer) {
    window.clearTimeout(androidFallbackTimer);
    androidFallbackTimer = null;
  }
  androidCallbacks = null;
  if (typeof window !== 'undefined') {
    if (window.AndroidTTS?.stop) {
      window.AndroidTTS.stop();
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }
  updateStatus({ speaking: false });
}

async function speakWithSystemOffline(
  cleanedText: string,
  preferred: SpanishVoicePref,
  rate: number,
  token: number,
  onStart?: () => void,
  onEnd?: () => void
): Promise<boolean> {
  if (typeof window === 'undefined' || token !== speakInvocationId) return false;

  // 1. Native Android TTS bridge inside Capacitor APK
  if (window.AndroidTTS?.speak) {
    return new Promise<boolean>((resolve) => {
      androidCallbacks = {
        onStart,
        onEnd: () => {
          onEnd?.();
          resolve(true);
        },
        onNoVoice: () => {
          onEnd?.();
          resolve(false);
        },
      };
      updateStatus({ lastEngineUsed: `Android Offline TTS (${preferred})`, lastError: null });
      const accepted = window.AndroidTTS!.speak!(
        cleanedText,
        preferred,
        rate,
        engineConfig.offlineVoiceUri || ''
      );
      if (accepted === false) {
        androidCallbacks = null;
        resolve(false);
        return;
      }
      // Safety fallback in case an older APK build lacks UtteranceProgressListener callbacks
      androidFallbackTimer = window.setTimeout(() => {
        if (androidCallbacks) {
          updateStatus({ speaking: false });
          androidCallbacks.onEnd?.();
          androidCallbacks = null;
          resolve(true);
        }
      }, Math.max(2500, cleanedText.length * 110 + 1800));
    });
  }

  // 2. Upgraded Web Speech API (strictly Spanish voices, Chrome stall recovery)
  if (!('speechSynthesis' in window)) {
    updateStatus({ lastError: 'Browser speech synthesis unavailable', speaking: false });
    onEnd?.();
    return false;
  }

  await waitForWebVoices();
  if (token !== speakInvocationId) return false;

  const voice = pickSpanishVoice(preferred, engineConfig.offlineVoiceUri);

  // Guard against Chrome's silent/stalled queue bug
  window.speechSynthesis.cancel();
  if (window.speechSynthesis.paused) {
    window.speechSynthesis.resume();
  }

  return new Promise<boolean>((resolve) => {
    const utterance = new SpeechSynthesisUtterance(cleanedText);
    if (voice) {
      utterance.voice = voice;
      utterance.lang = voice.lang;
    } else {
      utterance.lang = preferred;
    }
    utterance.rate = Math.max(0.6, Math.min(1.3, rate));
    utterance.pitch = 1.0;

    let done = false;
    const finish = (ok: boolean) => {
      if (done) return;
      done = true;
      window.clearTimeout(watchdog);
      updateStatus({ speaking: false });
      onEnd?.();
      resolve(ok);
    };

    const watchdog = window.setTimeout(() => {
      finish(false);
    }, Math.max(4500, cleanedText.length * 130 + 3000));

    utterance.onstart = () => {
      updateStatus({
        speaking: true,
        lastEngineUsed: voice ? `Device TTS (${voice.name})` : `Device TTS (${preferred})`,
        lastError: voice
          ? null
          : 'No Spanish voice installed on this device — download an Offline Neural voice or add a Gemini API key in Settings for authentic Spanish pronunciation.',
      });
      onStart?.();
    };
    utterance.onend = () => finish(true);
    utterance.onerror = () => {
      updateStatus({
        lastError: 'Device TTS failed to play. Try downloading an Offline Neural pack or using Gemini Live in Settings.',
      });
      finish(false);
    };

    // Tiny delay after cancel() avoids a well-known Chrome/WebView dropped-utterance race
    window.setTimeout(() => {
      if (token !== speakInvocationId) {
        finish(false);
        return;
      }
      window.speechSynthesis.speak(utterance);
    }, 35);
  });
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

  const cleaned = normalizeSpanishForSpeech(text);
  if (!cleaned) return;

  stopSpanishSpeech();
  const token = speakInvocationId;
  const preferred = options?.preferred ?? engineConfig.preferredVoice ?? 'es-ES';
  const rate = options?.rate ?? engineConfig.speechRate ?? 0.92;
  const mode = engineConfig.voiceEngine;

  void (async () => {
    const hasKey = Boolean(engineConfig.geminiApiKey.trim());
    const isOnline = typeof navigator === 'undefined' || navigator.onLine !== false;

    // 1. Try BYOK Gemini Live API when selected or in auto mode with key & internet
    if ((mode === 'gemini-live' || (mode === 'auto' && hasKey)) && hasKey && isOnline) {
      try {
        updateStatus({
          speaking: true,
          lastEngineUsed: `Gemini Live (${engineConfig.geminiVoiceName} • ${preferred})`,
          lastError: null,
        });
        await speakWithGeminiLive({
          apiKey: engineConfig.geminiApiKey,
          text: cleaned,
          accent: preferred,
          voiceName: engineConfig.geminiVoiceName,
          model: engineConfig.geminiLiveModel,
          rate,
          onStart: options?.onStart,
          onEnd: () => {
            if (token === speakInvocationId) {
              updateStatus({ speaking: false });
              options?.onEnd?.();
            }
          },
        });
        return;
      } catch (err) {
        if (token !== speakInvocationId) return;
        const msg = err instanceof Error ? err.message : 'Gemini Live failed';
        updateStatus({
          speaking: false,
          lastError: `Gemini Live fallback → offline (${msg})`,
        });
        // Automatically fall through to the best offline engine!
      }
    } else if (mode === 'gemini-live' && !hasKey) {
      updateStatus({
        lastError: 'Add your Gemini API key in Settings to use Gemini Live. Falling back to offline voice.',
      });
    }

    if (token !== speakInvocationId) return;

    // 2. Try Offline Neural Spanish Voice Pack (Piper WASM) if downloaded
    if (mode === 'offline-neural' || mode === 'auto' || mode === 'gemini-live') {
      try {
        const hasNeural = await hasDownloadedNeuralVoice(preferred);
        if (hasNeural && token === speakInvocationId) {
          const usedId = await speakWithOfflineNeural({
            text: cleaned,
            accent: preferred,
            rate,
            onStart: () => {
              updateStatus({ speaking: true });
              options?.onStart?.();
            },
            onEnd: () => {
              if (token === speakInvocationId) {
                updateStatus({ speaking: false });
                options?.onEnd?.();
              }
            },
          });
          updateStatus({
            lastEngineUsed: `Offline Neural (${usedId})`,
            lastError: null,
          });
          return;
        }
      } catch (err) {
        if (token !== speakInvocationId) return;
        const msg = err instanceof Error ? err.message : 'Offline neural TTS error';
        updateStatus({ lastError: `Neural fallback → device TTS (${msg})` });
      }
    }

    if (token !== speakInvocationId) return;

    // 3. Upgraded Android Native TTS / Strictly-Ranked Web Speech API fallback
    await speakWithSystemOffline(cleaned, preferred, rate, token, options?.onStart, options?.onEnd);
  })();
}
