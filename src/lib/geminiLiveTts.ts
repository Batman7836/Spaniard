/**
 * BYOK Gemini Multimodal Live API (BidiGenerateContent) Native Audio Engine.
 *
 * Connects over WebSocket to Google's Gemini Live API using the user's own API key,
 * requests native 24kHz PCM16 Spanish speech with zero commentary, plays chunks smoothly
 * via Web Audio API, caches synthesized buffers in memory (LRU) for instant zero-quota replays,
 * and supports automatic model fallback if a preview model ID is unavailable.
 */

import type { GeminiVoiceName } from '../types/curriculum';

export type GeminiAccent = 'es-ES' | 'es-MX';

export interface GeminiLiveSpeakOptions {
  apiKey: string;
  text: string;
  accent: GeminiAccent;
  voiceName: GeminiVoiceName;
  model: string;
  rate: number;
  onStart?: () => void;
  onEnd?: () => void;
}

const LIVE_WS_BASE =
  'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent';

export const GEMINI_LIVE_MODELS = [
  {
    id: 'gemini-2.5-flash-native-audio-preview-12-2025',
    label: 'Gemini 2.5 Flash Native Audio (Default)',
  },
  {
    id: 'gemini-3.1-flash-live-preview',
    label: 'Gemini 3.1 Flash Live Preview',
  },
  {
    id: 'gemini-2.0-flash-live-001',
    label: 'Gemini 2.0 Flash Live',
  },
] as const;

export const GEMINI_VOICES: Array<{ name: GeminiVoiceName; vibe: string }> = [
  { name: 'Aoede', vibe: 'Warm & clear' },
  { name: 'Kore', vibe: 'Crisp & articulate' },
  { name: 'Puck', vibe: 'Upbeat & friendly' },
  { name: 'Charon', vibe: 'Deep & steady' },
  { name: 'Fenrir', vibe: 'Rich & expressive' },
  { name: 'Leda', vibe: 'Gentle & natural' },
  { name: 'Orus', vibe: 'Confident & clear' },
  { name: 'Zephyr', vibe: 'Bright & breezy' },
];

const PCM_SAMPLE_RATE = 24000;
const MAX_CACHE_ENTRIES = 80;
const SESSION_IDLE_MS = 90_000;

let sharedAudioCtx: AudioContext | null = null;
let activeSources: AudioBufferSourceNode[] = [];
let activePlaybackToken = 0;

// LRU cache storing raw Float32 PCM samples (24kHz mono) per phrase+voice+accent
const pcmCache = new Map<string, Float32Array>();

// Persistent live WebSocket session (reused across phrases with the same config)
let liveWs: WebSocket | null = null;
let liveSessionKey = '';
let liveSetupDone = false;
let idleCloseTimer: number | null = null;
let inFlightReject: ((err: Error) => void) | null = null;

function getAudioContext(): AudioContext {
  if (!sharedAudioCtx) {
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    sharedAudioCtx = new Ctor();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function cacheSet(key: string, samples: Float32Array): void {
  if (pcmCache.has(key)) {
    pcmCache.delete(key);
  }
  pcmCache.set(key, samples);
  if (pcmCache.size > MAX_CACHE_ENTRIES) {
    const oldest = pcmCache.keys().next().value;
    if (oldest) pcmCache.delete(oldest);
  }
}

function decodeBase64Pcm16ToFloat32(base64: string): Float32Array {
  const binary = atob(base64);
  const byteLen = binary.length;
  const bytes = new Uint8Array(byteLen);
  for (let i = 0; i < byteLen; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const sampleCount = Math.floor(bytes.byteLength / 2);
  const floats = new Float32Array(sampleCount);
  for (let i = 0; i < sampleCount; i++) {
    const int16 = view.getInt16(i * 2, true); // little-endian
    floats[i] = int16 / 32768;
  }
  return floats;
}

function concatFloat32(chunks: Float32Array[]): Float32Array {
  const total = chunks.reduce((sum, c) => sum + c.length, 0);
  const out = new Float32Array(total);
  let offset = 0;
  for (const c of chunks) {
    out.set(c, offset);
    offset += c.length;
  }
  return out;
}

function scheduleIdleClose(): void {
  if (idleCloseTimer !== null) {
    window.clearTimeout(idleCloseTimer);
  }
  idleCloseTimer = window.setTimeout(() => {
    closeGeminiLiveSession();
  }, SESSION_IDLE_MS);
}

export function closeGeminiLiveSession(): void {
  if (idleCloseTimer !== null) {
    window.clearTimeout(idleCloseTimer);
    idleCloseTimer = null;
  }
  if (inFlightReject) {
    inFlightReject(new Error('Session closed'));
    inFlightReject = null;
  }
  if (liveWs) {
    try {
      liveWs.close();
    } catch {
      // ignore
    }
    liveWs = null;
  }
  liveSessionKey = '';
  liveSetupDone = false;
}

export function stopGeminiLiveAudio(): void {
  activePlaybackToken++;
  for (const src of activeSources) {
    try {
      src.stop();
      src.disconnect();
    } catch {
      // ignore
    }
  }
  activeSources = [];
}

function buildSystemInstruction(accent: GeminiAccent): string {
  const accentDesc =
    accent === 'es-ES'
      ? 'native Castilian Spanish from Spain (es-ES), clearly distinguishing /θ/ (c before e/i, z) and /s/'
      : 'native Mexican / Latin American Spanish (es-MX), with clear natural seseo pronunciation';

  return (
    `You are a dedicated Spanish pronunciation voice engine speaking in ${accentDesc}. ` +
    'Whenever the user sends Spanish text wrapped in <speak>...</speak>, speak ONLY that exact Spanish text aloud clearly and naturally. ' +
    'Do not say "sure", do not greet, do not translate, do not explain, and do not add any extra words before or after the text.'
  );
}

async function ensureLiveSession(params: {
  apiKey: string;
  accent: GeminiAccent;
  voiceName: GeminiVoiceName;
  model: string;
}): Promise<WebSocket> {
  const normalizedModel = params.model.startsWith('models/')
    ? params.model
    : `models/${params.model}`;
  const sessionKey = `${params.apiKey.slice(-8)}|${params.accent}|${params.voiceName}|${normalizedModel}`;

  if (liveWs && liveWs.readyState === WebSocket.OPEN && liveSetupDone && liveSessionKey === sessionKey) {
    scheduleIdleClose();
    return liveWs;
  }

  closeGeminiLiveSession();

  return new Promise<WebSocket>((resolve, reject) => {
    const url = `${LIVE_WS_BASE}?key=${encodeURIComponent(params.apiKey.trim())}`;
    const ws = new WebSocket(url);
    let settled = false;

    const timeout = window.setTimeout(() => {
      if (!settled) {
        settled = true;
        try {
          ws.close();
        } catch {
          // ignore
        }
        reject(new Error('Gemini Live connection timed out'));
      }
    }, 8000);

    ws.onopen = () => {
      const setupPayload = {
        setup: {
          model: normalizedModel,
          generationConfig: {
            responseModalities: ['AUDIO'],
            temperature: 0.15,
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: {
                  voiceName: params.voiceName,
                },
              },
            },
          },
          systemInstruction: {
            parts: [{ text: buildSystemInstruction(params.accent) }],
          },
        },
      };
      ws.send(JSON.stringify(setupPayload));
    };

    ws.onmessage = async (event) => {
      try {
        const rawText = event.data instanceof Blob ? await event.data.text() : String(event.data);
        const msg = JSON.parse(rawText);
        if (msg.setupComplete && !settled) {
          settled = true;
          window.clearTimeout(timeout);
          liveWs = ws;
          liveSessionKey = sessionKey;
          liveSetupDone = true;
          scheduleIdleClose();
          resolve(ws);
        }
      } catch {
        // ignore parse noise during handshake
      }
    };

    ws.onerror = () => {
      if (!settled) {
        settled = true;
        window.clearTimeout(timeout);
        reject(new Error('Gemini Live WebSocket error (check API key & network)'));
      }
    };

    ws.onclose = (ev) => {
      if (!settled) {
        settled = true;
        window.clearTimeout(timeout);
        reject(new Error(`Gemini Live closed (${ev.code}${ev.reason ? `: ${ev.reason}` : ''})`));
      }
      if (liveWs === ws) {
        liveWs = null;
        liveSetupDone = false;
      }
    };
  });
}

function playFloat32Buffer(
  samples: Float32Array,
  rate: number,
  token: number,
  onStart?: () => void,
  onEnd?: () => void
): void {
  const ctx = getAudioContext();
  const buffer = ctx.createBuffer(1, samples.length, PCM_SAMPLE_RATE);
  buffer.copyToChannel(new Float32Array(samples), 0);

  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.playbackRate.value = Math.max(0.6, Math.min(1.35, rate));
  src.connect(ctx.destination);

  activeSources.push(src);
  onStart?.();
  src.onended = () => {
    activeSources = activeSources.filter((s) => s !== src);
    if (token === activePlaybackToken) {
      onEnd?.();
    }
  };
  src.start(0);
}

async function synthesizeAndStream(
  ws: WebSocket,
  text: string,
  rate: number,
  token: number,
  onStart?: () => void,
  onEnd?: () => void
): Promise<Float32Array> {
  return new Promise<Float32Array>((resolve, reject) => {
    const ctx = getAudioContext();
    const collected: Float32Array[] = [];
    let nextPlayTime = ctx.currentTime + 0.03;
    let started = false;
    let finished = false;
    let pendingSources = 0;
    let turnCompleted = false;
    const safeRate = Math.max(0.6, Math.min(1.35, rate));

    const cleanup = () => {
      ws.onmessage = null;
      if (inFlightReject === reject) {
        inFlightReject = null;
      }
    };

    inFlightReject = (err: Error) => {
      if (!finished) {
        finished = true;
        cleanup();
        reject(err);
      }
    };

    const timeout = window.setTimeout(() => {
      if (!finished) {
        finished = true;
        cleanup();
        reject(new Error('Gemini Live audio response timed out'));
      }
    }, 15_000);

    const maybeComplete = () => {
      if (turnCompleted && pendingSources === 0 && !finished) {
        finished = true;
        window.clearTimeout(timeout);
        cleanup();
        if (token === activePlaybackToken) {
          onEnd?.();
        }
        resolve(concatFloat32(collected));
      }
    };

    ws.onmessage = async (event) => {
      if (token !== activePlaybackToken) {
        if (!finished) {
          finished = true;
          window.clearTimeout(timeout);
          cleanup();
          resolve(new Float32Array(0));
        }
        return;
      }

      try {
        const rawText = event.data instanceof Blob ? await event.data.text() : String(event.data);
        const msg = JSON.parse(rawText);
        const sc = msg.serverContent;
        if (!sc) return;

        const parts = sc.modelTurn?.parts;
        if (Array.isArray(parts)) {
          for (const part of parts) {
            const inline = part?.inlineData;
            if (inline?.data && String(inline.mimeType || '').startsWith('audio/pcm')) {
              const floats = decodeBase64Pcm16ToFloat32(inline.data);
              if (floats.length === 0) continue;
              collected.push(floats);

              if (!started) {
                started = true;
                onStart?.();
              }

              const buf = ctx.createBuffer(1, floats.length, PCM_SAMPLE_RATE);
              buf.copyToChannel(new Float32Array(floats), 0);
              const src = ctx.createBufferSource();
              src.buffer = buf;
              src.playbackRate.value = safeRate;
              src.connect(ctx.destination);

              const startAt = Math.max(ctx.currentTime + 0.01, nextPlayTime);
              const duration = buf.duration / safeRate;
              nextPlayTime = startAt + duration;

              pendingSources++;
              activeSources.push(src);
              src.onended = () => {
                pendingSources--;
                activeSources = activeSources.filter((s) => s !== src);
                maybeComplete();
              };
              src.start(startAt);
            }
          }
        }

        if (sc.turnComplete) {
          turnCompleted = true;
          if (collected.length === 0 && !finished) {
            finished = true;
            window.clearTimeout(timeout);
            cleanup();
            reject(new Error('Gemini Live returned no audio chunks'));
            return;
          }
          maybeComplete();
        }
      } catch {
        // ignore non-JSON frame
      }
    };

    const prevOnClose = ws.onclose;
    ws.onclose = (ev) => {
      if (prevOnClose) prevOnClose.call(ws, ev);
      if (!finished) {
        finished = true;
        window.clearTimeout(timeout);
        cleanup();
        reject(new Error(`Gemini Live disconnected (${ev.code})`));
      }
    };

    // Send user text turn wrapped in <speak>...</speak>
    const clientContent = {
      clientContent: {
        turns: [
          {
            role: 'user',
            parts: [{ text: `<speak>${text}</speak>` }],
          },
        ],
        turnComplete: true,
      },
    };
    ws.send(JSON.stringify(clientContent));
    scheduleIdleClose();
  });
}

/**
 * Speak Spanish via BYOK Gemini Live API.
 * Resolves true if Gemini Live played audio successfully; throws on error so caller can fall back offline.
 */
export async function speakWithGeminiLive(options: GeminiLiveSpeakOptions): Promise<void> {
  const apiKey = options.apiKey.trim();
  if (!apiKey) {
    throw new Error('No Gemini API key configured');
  }
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    throw new Error('Offline — cannot reach Gemini Live API');
  }

  stopGeminiLiveAudio();
  const token = activePlaybackToken;

  const cacheKey = `${options.accent}|${options.voiceName}|${options.text}`;
  const cached = pcmCache.get(cacheKey);
  if (cached && cached.length > 0) {
    playFloat32Buffer(cached, options.rate, token, options.onStart, options.onEnd);
    return;
  }

  // Try configured model first, then automatic fallback models if handshake is rejected
  const candidateModels = Array.from(
    new Set([
      options.model || GEMINI_LIVE_MODELS[0].id,
      ...GEMINI_LIVE_MODELS.map((m) => m.id),
    ])
  );

  let lastError: Error = new Error('Gemini Live unavailable');

  for (const modelId of candidateModels) {
    if (token !== activePlaybackToken) return;
    try {
      const ws = await ensureLiveSession({
        apiKey,
        accent: options.accent,
        voiceName: options.voiceName,
        model: modelId,
      });
      const samples = await synthesizeAndStream(
        ws,
        options.text,
        options.rate,
        token,
        options.onStart,
        options.onEnd
      );
      if (samples.length > 0) {
        cacheSet(cacheKey, samples);
      }
      return;
    } catch (err) {
      lastError = err instanceof Error ? err : new Error(String(err));
      closeGeminiLiveSession();
      // If API key itself is invalid (401/403/API_KEY_INVALID), don't waste retries on other models
      if (/API_KEY|invalid|401|403|permission/i.test(lastError.message)) {
        throw lastError;
      }
    }
  }

  throw lastError;
}
