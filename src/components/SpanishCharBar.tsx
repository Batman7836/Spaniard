import React from 'react';

export const SPANISH_CHARS = ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡'] as const;

interface SpanishCharBarProps {
  onInsert: (char: string) => void;
  disabled?: boolean;
  compact?: boolean;
}

export const SpanishCharBar: React.FC<SpanishCharBarProps> = ({
  onInsert,
  disabled = false,
  compact = false,
}) => {
  return (
    <div
      className={`flex flex-wrap items-center gap-1.5 ${compact ? 'mt-1.5' : 'mt-2.5'}`}
      role="toolbar"
      aria-label="Spanish special characters"
    >
      <span className="text-[11px] font-medium uppercase tracking-wider text-slate-400 mr-1 hidden sm:inline">
        Acentos:
      </span>
      {SPANISH_CHARS.map((ch) => (
        <button
          key={ch}
          type="button"
          disabled={disabled}
          onMouseDown={(e) => {
            // Keep focus inside the active input when clicking a character button
            e.preventDefault();
          }}
          onClick={() => onInsert(ch)}
          className={`${
            compact ? 'h-8 min-w-[32px] text-sm px-2' : 'h-9 min-w-[38px] text-base px-2.5'
          } rounded-lg bg-slate-800/90 hover:bg-amber-500/20 hover:text-amber-300 border border-slate-700 hover:border-amber-500/50 font-semibold text-slate-100 transition active:scale-95 disabled:opacity-40 cursor-pointer`}
          title={`Insert "${ch}"`}
        >
          {ch}
        </button>
      ))}
    </div>
  );
};
