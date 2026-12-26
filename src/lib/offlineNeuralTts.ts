/**
 * 100% Offline Neural Spanish TTS Engine powered by Piper VITS ONNX/WASM (@mintplex-labs/piper-tts-web).
 *
 * Models are downloaded once on user request and permanently cached in the browser's
 * Origin Private File System (OPFS), enabling natural native Spanish pronunciation
 * completely offline with zero API keys.
 */

export type PiperAccent = 'es-ES' | 'es-MX';

export interface OfflineNeuralVoicePack {
  accent: PiperAccent;
  voiceId: string;
  label: string;
  region: string;
  approxSizeMb: number;
}

export const OFFLINE_NEURAL_PACKS: OfflineNeuralVoicePack[] = [
  {
    accent: 'es-ES',
    voiceId: 'es_ES-davefx-medium',
    label: 'Castilian Spanish (Spain • Neural)',
    region: 'Spain (es-ES)',
    approxSizeMb: 60,
  },
  {
    accent: 'es-MX',
    voiceId: 'es_MX-ald-medium',
    label: 'Mexican / LatAm Spanish (Neural)',
    region: 'Mexico / LatAm (es-MX)',
    approxSizeMb: 60,
  },
];

export function getPackForAccent(accent: PiperAccent): OfflineNeuralVoicePack {
  return OFFLINE_NEURAL_PACKS.find((p) => p.accent === accent) ?? OFFLINE_NEURAL_PACKS[0];
}

// Keep cached object URLs for instant replay
const MAX_AUDIO_CACHE = 60;
const wavUrlCache = new Map<string, string>();
let activeAudioEl: HTMLAudioElement | null = null;
let cachedSessionVoiceId: string | null = null;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let cachedSession: any = null;
let storedVoicesCache: Set<string> = new Set();
let storedChecked = false;

function rememberWavUrl(key: string, url: string): void {
  if (wavUrlCache.has(key)) {
    wavUrlCache.delete(key);
  }
  wavUrlCache.set(key, url);
  if (wavUrlCache.size > MAX_AUDIO_CACHE) {
    const oldestKey = wavUrlCache.keys().next().value;
    if (oldestKey) {
      const oldUrl = wavUrlCache.get(oldestKey);
      if (oldUrl) URL.revokeObjectURL(oldUrl);
      wavUrlCache.delete(oldestKey);
    }
  }
}

export function isOfflineNeuralSupported(): boolean {
  if (typeof window === 'undefined') return false;
  return typeof WebAssembly === 'object' && typeof navigator !== 'undefined' && 'storage' in navigator;
}

export async function refreshStoredNeuralVoices(): Promise<string[]> {
  if (!isOfflineNeuralSupported()) return [];
  try {
    const piper = await import('@mintplex-labs/piper-tts-web');
    const list = await piper.stored();
    storedVoicesCache = new Set(list.map(String));
    storedChecked = true;
    return Array.from(storedVoicesCache);
  } catch {
    storedChecked = true;
    return [];
  }
}

export function isVoicePackDownloadedSync(accent: PiperAccent): boolean {
  const pack = getPackForAccent(accent);
  return storedVoicesCache.has(pack.voiceId);
}

export async function hasDownloadedNeuralVoice(accent: PiperAccent): Promise<boolean> {
  if (!storedChecked) {
    await refreshStoredNeuralVoices();
  }
  const pack = getPackForAccent(accent);
  if (storedVoicesCache.has(pack.voiceId)) return true;
  // Also allow fallback to the other Spanish neural voice if only one accent is downloaded
  return OFFLINE_NEURAL_PACKS.some((p) => storedVoicesCache.has(p.voiceId));
}

export function getBestDownloadedSpanishPack(accent: PiperAccent): OfflineNeuralVoicePack | null {
  const preferred = getPackForAccent(accent);
  if (storedVoicesCache.has(preferred.voiceId)) return preferred;
  return OFFLINE_NEURAL_PACKS.find((p) => storedVoicesCache.has(p.voiceId)) ?? null;
}

export async function downloadOfflineNeuralPack(
  voiceId: string,
  onProgress?: (pct: number) => void
): Promise<void> {
  const piper = await import('@mintplex-labs/piper-tts-web');
  await piper.download(voiceId, (prog) => {
    if (prog && prog.total > 0) {
      const pct = Math.min(100, Math.round((prog.loaded / prog.total) * 100));
      onProgress?.(pct);
    }
  });
  storedVoicesCache.add(voiceId);
  storedChecked = true;
  onProgress?.(100);
}

export async function removeOfflineNeuralPack(voiceId: string): Promise<void> {
  const piper = await import('@mintplex-labs/piper-tts-web');
  await piper.remove(voiceId);
  storedVoicesCache.delete(voiceId);
  if (cachedSessionVoiceId === voiceId) {
    cachedSession = null;
    cachedSessionVoiceId = null;
  }
}

export function stopOfflineNeuralAudio(): void {
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch {
      // ignore
    }
    activeAudioEl = null;
  }
}

export async function speakWithOfflineNeural(options: {
  text: string;
  accent: PiperAccent;
  rate: number;
  onStart?: () => void;
  onEnd?: () => void;
}): Promise<string> {
  if (!isOfflineNeuralSupported()) {
    throw new Error('Offline neural WASM TTS not supported in this browser');
  }
  if (!storedChecked) {
    await refreshStoredNeuralVoices();
  }

  const pack = getBestDownloadedSpanishPack(options.accent);
  if (!pack) {
    throw new Error('No offline neural Spanish voice pack downloaded yet');
  }

  stopOfflineNeuralAudio();

  const cacheKey = `${pack.voiceId}|${options.text}`;
  let audioUrl = wavUrlCache.get(cacheKey);

  if (!audioUrl) {
    const piper = await import('@mintplex-labs/piper-tts-web');
    if (!cachedSession || cachedSessionVoiceId !== pack.voiceId) {
      cachedSession = await piper.TtsSession.create({ voiceId: pack.voiceId });
      cachedSessionVoiceId = pack.voiceId;
    }
    const wavBlob: Blob = await cachedSession.predict(options.text);
    audioUrl = URL.createObjectURL(wavBlob);
    rememberWavUrl(cacheKey, audioUrl);
  }

  return new Promise<string>((resolve, reject) => {
    const audio = new Audio(audioUrl);
    audio.playbackRate = Math.max(0.65, Math.min(1.3, options.rate));
    activeAudioEl = audio;

    audio.onplay = () => {
      options.onStart?.();
    };
    audio.onended = () => {
      if (activeAudioEl === audio) activeAudioEl = null;
      options.onEnd?.();
      resolve(pack.voiceId);
    };
    audio.onerror = () => {
      if (activeAudioEl === audio) activeAudioEl = null;
      options.onEnd?.();
      reject(new Error('Offline neural audio playback failed'));
    };

    audio.play().catch((err) => {
      if (activeAudioEl === audio) activeAudioEl = null;
      options.onEnd?.();
      reject(err instanceof Error ? err : new Error('Playback blocked'));
    });
  });
}
