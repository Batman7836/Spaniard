import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  KeyRound,
  Radio,
  RotateCcw,
  Settings,
  Smartphone,
  Sparkles,
  Trash2,
  Upload,
  Volume2,
  WifiOff,
  X,
} from 'lucide-react';
import type { GeminiVoiceName, UserState, VoiceEngineMode } from '../types/curriculum';
import { exportUserStateJson, parseImportedUserState } from '../lib/srs';
import {
  getAvailableOfflineSpanishVoices,
  getVoiceEngineStatus,
  isAndroidTtsAvailable,
  openAndroidTtsInstaller,
  speakSpanish,
  subscribeVoiceStatus,
  type OfflineSpanishVoiceOption,
  type VoiceRuntimeStatus,
} from '../lib/tts';
import { GEMINI_LIVE_MODELS, GEMINI_VOICES } from '../lib/geminiLiveTts';
import {
  downloadOfflineNeuralPack,
  isOfflineNeuralSupported,
  OFFLINE_NEURAL_PACKS,
  refreshStoredNeuralVoices,
  removeOfflineNeuralPack,
} from '../lib/offlineNeuralTts';

interface SettingsBackupModalProps {
  userState: UserState;
  onUpdateSettings: (patch: Partial<UserState['settings']>) => void;
  onUpdateExamDate: (isoDate: string) => void;
  onImportState: (nextState: UserState) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

export const SettingsBackupModal: React.FC<SettingsBackupModalProps> = ({
  userState,
  onUpdateSettings,
  onUpdateExamDate,
  onImportState,
  onResetProgress,
  onClose,
}) => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const [voiceStatus, setVoiceStatus] = useState<VoiceRuntimeStatus>(() => getVoiceEngineStatus());
  const [localVoices, setLocalVoices] = useState<OfflineSpanishVoiceOption[]>(() =>
    getAvailableOfflineSpanishVoices()
  );
  const [downloadedPacks, setDownloadedPacks] = useState<string[]>([]);
  const [downloadProgress, setDownloadProgress] = useState<Record<string, number | null>>({});
  const [packError, setPackError] = useState<string | null>(null);

  useEffect(() => {
    const unsub = subscribeVoiceStatus(setVoiceStatus);
    refreshStoredNeuralVoices().then(setDownloadedPacks).catch(() => {});
    const t = window.setTimeout(() => {
      setLocalVoices(getAvailableOfflineSpanishVoices());
    }, 450);
    return () => {
      unsub();
      window.clearTimeout(t);
    };
  }, []);

  const handleDownloadPack = async (voiceId: string) => {
    setPackError(null);
    setDownloadProgress((prev) => ({ ...prev, [voiceId]: 1 }));
    try {
      await downloadOfflineNeuralPack(voiceId, (pct) => {
        setDownloadProgress((prev) => ({ ...prev, [voiceId]: pct }));
      });
      const updated = await refreshStoredNeuralVoices();
      setDownloadedPacks(updated);
      setDownloadProgress((prev) => ({ ...prev, [voiceId]: null }));
    } catch (err) {
      setDownloadProgress((prev) => ({ ...prev, [voiceId]: null }));
      setPackError(
        err instanceof Error
          ? `Could not download pack: ${err.message}`
          : 'Download failed. Check your internet connection.'
      );
    }
  };

  const handleRemovePack = async (voiceId: string) => {
    try {
      await removeOfflineNeuralPack(voiceId);
      const updated = await refreshStoredNeuralVoices();
      setDownloadedPacks(updated);
    } catch {
      // ignore
    }
  };

  const handleExport = () => {
    const json = exportUserStateJson(userState);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prisma20-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Backup JSON downloaded! (Your Gemini API key is excluded for safety.)');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseImportedUserState(String(reader.result ?? ''));
      if (parsed) {
        // Preserve existing local Gemini API key if backup didn't include one
        if (!parsed.settings.geminiApiKey && userState.settings.geminiApiKey) {
          parsed.settings.geminiApiKey = userState.settings.geminiApiKey;
        }
        onImportState(parsed);
        setStatusMsg('Backup imported successfully!');
      } else {
        setStatusMsg('Invalid Prisma 20 backup file.');
      }
    };
    reader.readAsText(file);
  };

  const engineModes: Array<{
    id: VoiceEngineMode;
    label: string;
    desc: string;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    { id: 'auto', label: 'Smart Auto', desc: 'Gemini Live → Offline Neural → Device', icon: Sparkles },
    { id: 'gemini-live', label: 'Gemini Live', desc: 'BYOK Native Audio API', icon: Radio },
    { id: 'offline-neural', label: 'Offline Neural', desc: 'Piper ONNX (No Internet)', icon: Cpu },
    { id: 'offline-system', label: 'Device TTS', desc: 'Android / Browser Built-in', icon: Smartphone },
  ];

  const hasGeminiKey = Boolean(userState.settings.geminiApiKey?.trim());

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-xl rounded-3xl border border-slate-800 bg-slate-900 p-5 sm:p-6 space-y-5 shadow-2xl max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
            <Settings className="w-5 h-5 text-amber-400" />
            Voice Engine, Settings &amp; Backup
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* VOICE ENGINE SECTION */}
        <div className="rounded-2xl border border-amber-500/30 bg-slate-950/75 p-4 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-extrabold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <Volume2 className="w-4 h-4" />
              Spanish Voice Engine
            </div>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 truncate max-w-[200px]">
              {voiceStatus.speaking ? 'Speaking…' : voiceStatus.lastEngineUsed}
            </span>
          </div>

          {/* Engine Mode Selector */}
          <div className="grid grid-cols-2 gap-2">
            {engineModes.map((m) => {
              const Icon = m.icon;
              const active = userState.settings.voiceEngine === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onUpdateSettings({ voiceEngine: m.id })}
                  className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                    active
                      ? 'bg-amber-500/20 border-amber-400 text-amber-100'
                      : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-xs font-extrabold">
                    <Icon className={`w-3.5 h-3.5 ${active ? 'text-amber-300' : 'text-slate-400'}`} />
                    {m.label}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-0.5 leading-snug">{m.desc}</div>
                </button>
              );
            })}
          </div>

          {/* Accent & Speed */}
          <div className="space-y-2.5 pt-1">
            <div className="grid grid-cols-2 gap-2">
              {(['es-ES', 'es-MX'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => onUpdateSettings({ preferredVoice: v })}
                  className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                    userState.settings.preferredVoice === v
                      ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  {v === 'es-ES' ? 'Spain (es-ES)' : 'Mexico / LatAm (es-MX)'}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <span className="text-xs text-slate-400">
                Speed: <strong className="text-white">{userState.settings.speechRate}x</strong>
              </span>
              <input
                type="range"
                min={0.65}
                max={1.15}
                step={0.05}
                value={userState.settings.speechRate}
                onChange={(e) => onUpdateSettings({ speechRate: parseFloat(e.target.value) })}
                className="w-36 accent-amber-400"
              />
              <button
                type="button"
                onClick={() =>
                  speakSpanish('¡Hola! ¿Qué tal? Vamos a practicar español con pronunciación nativa.', {
                    preferred: userState.settings.preferredVoice,
                    rate: userState.settings.speechRate,
                  })
                }
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Test Voice
              </button>
            </div>
          </div>

          {voiceStatus.lastError && (
            <div className="rounded-xl bg-rose-950/60 border border-rose-500/35 px-3 py-2 text-xs text-rose-200 leading-relaxed">
              {voiceStatus.lastError}
            </div>
          )}

          {/* BYOK Gemini Live API Configuration */}
          <div className="rounded-xl bg-slate-900/95 border border-slate-800 p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-extrabold text-sky-300 flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5" />
                BYOK Gemini Live API (Native Spanish Audio)
              </div>
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noreferrer"
                className="text-[11px] font-bold text-sky-400 hover:text-sky-300 inline-flex items-center gap-1"
              >
                Get Key <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Stored only on this device in local storage. Uses real-time WebSocket 24kHz native
              Spanish speech with instant replay caching and automatic offline fallback.
            </p>
            <div className="relative flex items-center gap-1.5">
              <input
                type={showApiKey ? 'text' : 'password'}
                value={userState.settings.geminiApiKey}
                onChange={(e) => onUpdateSettings({ geminiApiKey: e.target.value.trim() })}
                placeholder="Paste your Gemini API key (AIza...)"
                autoComplete="off"
                spellCheck={false}
                className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 focus:border-sky-400 focus:outline-none text-xs font-mono text-white placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={() => setShowApiKey((s) => !s)}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                title={showApiKey ? 'Hide API key' : 'Show API key'}
              >
                {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
              {hasGeminiKey && (
                <button
                  type="button"
                  onClick={() => onUpdateSettings({ geminiApiKey: '' })}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 cursor-pointer"
                  title="Clear API key"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Gemini Voice
                </label>
                <select
                  value={userState.settings.geminiVoiceName}
                  onChange={(e) =>
                    onUpdateSettings({ geminiVoiceName: e.target.value as GeminiVoiceName })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-semibold text-white"
                >
                  {GEMINI_VOICES.map((v) => (
                    <option key={v.name} value={v.name}>
                      {v.name} — {v.vibe}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Live API Model
                </label>
                <select
                  value={userState.settings.geminiLiveModel}
                  onChange={(e) => onUpdateSettings({ geminiLiveModel: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-semibold text-white"
                >
                  {GEMINI_LIVE_MODELS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Offline Neural Spanish Voice Packs (Piper WASM) */}
          {isOfflineNeuralSupported() && (
            <div className="rounded-xl bg-slate-900/95 border border-slate-800 p-3.5 space-y-2.5">
              <div className="text-xs font-extrabold text-emerald-300 flex items-center gap-1.5">
                <WifiOff className="w-3.5 h-3.5" />
                Offline Neural Spanish Voices (Piper ONNX • Zero API Key)
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Download a studio-quality neural Spanish voice once (~60 MB) to get authentic native
                pronunciation completely offline even on airplane mode.
              </p>

              <div className="space-y-2">
                {OFFLINE_NEURAL_PACKS.map((pack) => {
                  const isDownloaded = downloadedPacks.includes(pack.voiceId);
                  const pct = downloadProgress[pack.voiceId];
                  const isDownloading = typeof pct === 'number';
                  return (
                    <div
                      key={pack.voiceId}
                      className="rounded-xl bg-slate-950 border border-slate-800 px-3 py-2.5 flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">{pack.label}</div>
                        <div className="text-[11px] text-slate-400">
                          {isDownloaded
                            ? 'Saved offline in device storage ✓'
                            : isDownloading
                            ? `Downloading… ${pct}%`
                            : `~${pack.approxSizeMb} MB one-time download`}
                        </div>
                      </div>
                      {isDownloaded ? (
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-[11px] font-bold">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Ready
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemovePack(pack.voiceId)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 cursor-pointer"
                            title="Remove offline voice pack"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          disabled={isDownloading}
                          onClick={() => handleDownloadPack(pack.voiceId)}
                          className="px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-200 text-xs font-bold flex items-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-60"
                        >
                          <Download className="w-3.5 h-3.5" />
                          {isDownloading ? `${pct}%` : 'Download'}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {packError && <div className="text-xs text-rose-300 font-semibold">{packError}</div>}
            </div>
          )}

          {/* Device Built-in Offline Spanish Voice Selector */}
          <div className="rounded-xl bg-slate-900/95 border border-slate-800 p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <label className="text-xs font-bold text-slate-300">
                Device Fallback Spanish Voice ({localVoices.length} detected)
              </label>
              {isAndroidTtsAvailable() && (
                <button
                  type="button"
                  onClick={openAndroidTtsInstaller}
                  className="text-[11px] font-bold text-amber-300 hover:text-amber-200 underline cursor-pointer"
                >
                  Install Android Spanish Pack
                </button>
              )}
            </div>
            {localVoices.length > 0 ? (
              <select
                value={userState.settings.offlineVoiceUri}
                onChange={(e) => onUpdateSettings({ offlineVoiceUri: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-xs font-semibold text-white"
              >
                <option value="">Auto-pick highest quality Spanish voice</option>
                {localVoices.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name} {v.offline ? '• Offline' : '• Online'}
                  </option>
                ))}
              </select>
            ) : (
              <p className="text-[11px] text-slate-400">
                No built-in Spanish voice detected on this device. Use a Gemini Live API key or
                download an Offline Neural voice pack above for authentic Spanish audio.
              </p>
            )}
          </div>
        </div>

        {/* Exam Countdown Date */}
        <div className="space-y-1.5">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Target Exam Date
          </label>
          <input
            type="date"
            value={userState.examDateIso.slice(0, 10)}
            onChange={(e) => {
              if (e.target.value) {
                onUpdateExamDate(new Date(`${e.target.value}T09:00:00`).toISOString());
              }
            }}
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-sm font-semibold"
          />
        </div>

        {/* Toggles */}
        <div className="space-y-2">
          <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer">
            <span className="text-sm text-slate-200 font-medium">Sound Effects</span>
            <input
              type="checkbox"
              checked={userState.settings.soundEffects}
              onChange={(e) => onUpdateSettings({ soundEffects: e.target.checked })}
              className="w-4 h-4 accent-amber-400"
            />
          </label>
          <label className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer">
            <span className="text-sm text-slate-200 font-medium">
              Lenient Accent Grading by Default
            </span>
            <input
              type="checkbox"
              checked={userState.settings.lenientAccentsDefault}
              onChange={(e) => onUpdateSettings({ lenientAccentsDefault: e.target.checked })}
              className="w-4 h-4 accent-amber-400"
            />
          </label>
        </div>

        {/* JSON Export / Import */}
        <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
            1-Click JSON Backup (FSRS, XP, Streaks, Exams)
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleExport}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 font-bold text-xs cursor-pointer"
            >
              <Download className="w-4 h-4" /> Export JSON
            </button>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 font-bold text-xs cursor-pointer"
            >
              <Upload className="w-4 h-4" /> Import JSON
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />
          </div>
          {statusMsg && <div className="text-xs font-semibold text-amber-300">{statusMsg}</div>}
        </div>

        {/* Danger Zone */}
        <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="flex items-center gap-1.5 text-xs font-bold text-rose-400 hover:text-rose-300 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset All Progress
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs text-rose-300 font-semibold">Erase everything?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                  setStatusMsg('Progress reset.');
                }}
                className="px-3 py-1 rounded-lg bg-rose-500 text-white text-xs font-bold cursor-pointer"
              >
                Yes, Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
