/**
 * Lightweight zero-asset Web Audio API synthesizer for crisp tactile feedback.
 */

let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    audioCtx = new Ctor();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq: number, duration: number, type: OscillatorType, gainPeak = 0.08, delay = 0) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playSound(kind: 'correct' | 'wrong' | 'combo' | 'victory', enabled = true) {
  if (!enabled) return;
  try {
    if (kind === 'correct') {
      playTone(587.33, 0.12, 'triangle', 0.07, 0);
      playTone(880, 0.18, 'triangle', 0.07, 0.07);
    } else if (kind === 'combo') {
      playTone(523.25, 0.1, 'triangle', 0.08, 0);
      playTone(659.25, 0.1, 'triangle', 0.08, 0.06);
      playTone(783.99, 0.14, 'triangle', 0.09, 0.12);
      playTone(1046.5, 0.22, 'sine', 0.09, 0.18);
    } else if (kind === 'wrong') {
      playTone(220, 0.15, 'sawtooth', 0.05, 0);
      playTone(174.61, 0.22, 'sawtooth', 0.05, 0.1);
    } else if (kind === 'victory') {
      playTone(523.25, 0.14, 'triangle', 0.09, 0);
      playTone(659.25, 0.14, 'triangle', 0.09, 0.1);
      playTone(783.99, 0.14, 'triangle', 0.09, 0.2);
      playTone(1046.5, 0.35, 'triangle', 0.1, 0.3);
    }
  } catch {
    // Ignore autoplay errors
  }
}
