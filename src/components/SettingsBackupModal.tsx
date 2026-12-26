import React, { useRef, useState } from 'react';
import {
  Download,
  RotateCcw,
  Settings,
  Upload,
  Volume2,
  X,
} from 'lucide-react';
import type { UserState } from '../types/curriculum';
import { exportUserStateJson, parseImportedUserState } from '../lib/srs';
import { speakSpanish } from '../lib/tts';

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

  const handleExport = () => {
    const json = exportUserStateJson(userState);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prisma20-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Backup JSON downloaded!');
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseImportedUserState(String(reader.result ?? ''));
      if (parsed) {
        onImportState(parsed);
        setStatusMsg('Backup imported successfully!');
      } else {
        setStatusMsg('Invalid Prisma 20 backup file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-3xl border border-slate-800 bg-slate-900 p-6 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
            <Settings className="w-5 h-5 text-amber-400" />
            Settings &amp; Offline Backup
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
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

        {/* Voice Preference */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Spanish TTS Accent (Web Speech API)
          </label>
          <div className="grid grid-cols-2 gap-2">
            {(['es-ES', 'es-MX'] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => onUpdateSettings({ preferredVoice: v })}
                className={`py-2.5 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                  userState.settings.preferredVoice === v
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                {v === 'es-ES' ? 'Spain (es-ES)' : 'Mexico / LatAm (es-MX)'}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-3 pt-1">
            <span className="text-xs text-slate-400">
              Speech Rate: <strong className="text-white">{userState.settings.speechRate}x</strong>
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
                speakSpanish('¡Hola! Vamos a sacar un veinte sobre veinte en español.', {
                  preferred: userState.settings.preferredVoice,
                  rate: userState.settings.speechRate,
                })
              }
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-amber-300 cursor-pointer"
            >
              <Volume2 className="w-3.5 h-3.5" /> Test
            </button>
          </div>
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
