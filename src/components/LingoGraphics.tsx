import React from 'react';

export type MascotMood = 'idle' | 'thinking' | 'happy' | 'sad' | 'celebrate';

/**
 * Paco the Spanish Owl — expressive custom SVG mascot for Lingo Quest.
 */
export const PacoMascot: React.FC<{ mood?: MascotMood; className?: string }> = ({
  mood = 'idle',
  className = 'w-20 h-20',
}) => {
  const isHappy = mood === 'happy' || mood === 'celebrate';
  const isSad = mood === 'sad';
  const isCelebrate = mood === 'celebrate';

  return (
    <svg
      viewBox="0 0 120 120"
      className={`${className} select-none ${mood === 'idle' || isCelebrate ? 'animate-float' : ''}`}
      aria-label="Paco mascot"
    >
      {/* Soft Glow */}
      <circle
        cx="60"
        cy="66"
        r="46"
        fill={isHappy ? '#10b981' : isSad ? '#f43f5e' : '#f59e0b'}
        opacity="0.16"
      />

      {/* Crown on Celebrate */}
      {isCelebrate && (
        <g transform="translate(38, 6)">
          <path
            d="M4 20 L8 4 L18 14 L22 2 L26 14 L36 4 L40 20 Z"
            fill="#fbbf24"
            stroke="#d97706"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <circle cx="22" cy="14" r="2.5" fill="#ef4444" />
        </g>
      )}

      {/* Ear Tufts */}
      <path d="M26 36 L34 18 L48 30 Z" fill="#10b981" />
      <path d="M94 36 L86 18 L72 30 Z" fill="#10b981" />
      <path d="M31 32 L36 22 L44 29 Z" fill="#34d399" />
      <path d="M89 32 L84 22 L76 29 Z" fill="#34d399" />

      {/* Wings */}
      <ellipse
        cx={isHappy ? '18' : '22'}
        cy={isHappy ? '60' : '72'}
        rx="13"
        ry="20"
        transform={isHappy ? 'rotate(-32 18 60)' : 'rotate(12 22 72)'}
        fill="#059669"
      />
      <ellipse
        cx={isHappy ? '102' : '98'}
        cy={isHappy ? '60' : '72'}
        rx="13"
        ry="20"
        transform={isHappy ? 'rotate(32 102 60)' : 'rotate(-12 98 72)'}
        fill="#059669"
      />

      {/* Main Body */}
      <ellipse cx="60" cy="68" rx="36" ry="38" fill="#10b981" />

      {/* Belly Patch */}
      <ellipse cx="60" cy="82" rx="22" ry="20" fill="#a7f3d0" />
      {/* Belly Feather Scallops */}
      <path
        d="M47 76 Q51 81 55 76 M56 76 Q60 81 64 76 M65 76 Q69 81 73 76"
        stroke="#34d399"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M51 85 Q55 90 59 85 M61 85 Q65 90 69 85"
        stroke="#34d399"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* Spanish Red & Gold Fiesta Scarf */}
      <path
        d="M32 72 Q60 84 88 72 Q86 80 60 87 Q34 80 32 72 Z"
        fill="#ef4444"
      />
      <path
        d="M36 75 Q60 85 84 75"
        stroke="#fbbf24"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />

      {/* Eye Masks */}
      <circle cx="46" cy="52" r="15" fill="#ecfdf5" />
      <circle cx="74" cy="52" r="15" fill="#ecfdf5" />

      {/* Eyes by Mood */}
      {isHappy ? (
        <>
          <path
            d="M38 53 Q46 43 54 53"
            stroke="#0f172a"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M66 53 Q74 43 82 53"
            stroke="#0f172a"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
        </>
      ) : isSad ? (
        <>
          <circle cx="47" cy="54" r="6.5" fill="#0f172a" />
          <circle cx="73" cy="54" r="6.5" fill="#0f172a" />
          <circle cx="49" cy="52" r="2.2" fill="#ffffff" />
          <circle cx="75" cy="52" r="2.2" fill="#ffffff" />
          {/* Sad brows */}
          <path d="M36 42 L53 46" stroke="#065f46" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M84 42 L67 46" stroke="#065f46" strokeWidth="3.2" strokeLinecap="round" />
          {/* Tear/sweat drop */}
          <path d="M90 42 Q94 49 90 52 Q86 49 90 42 Z" fill="#38bdf8" />
        </>
      ) : (
        <>
          <circle cx={mood === 'thinking' ? '49' : '47'} cy="52" r="7.5" fill="#0f172a" />
          <circle cx={mood === 'thinking' ? '77' : '73'} cy="52" r="7.5" fill="#0f172a" />
          <circle cx={mood === 'thinking' ? '51' : '49.5'} cy="49.5" r="2.6" fill="#ffffff" />
          <circle cx={mood === 'thinking' ? '79' : '75.5'} cy="49.5" r="2.6" fill="#ffffff" />
          {mood === 'thinking' && (
            <path d="M64 38 Q74 34 83 39" stroke="#065f46" strokeWidth="3" fill="none" strokeLinecap="round" />
          )}
        </>
      )}

      {/* Rosy Cheeks */}
      <ellipse cx="35" cy="62" rx="5" ry="3" fill="#fb7185" opacity={isHappy ? '0.65' : '0.35'} />
      <ellipse cx="85" cy="62" rx="5" ry="3" fill="#fb7185" opacity={isHappy ? '0.65' : '0.35'} />

      {/* Beak */}
      <path d="M54 59 L66 59 L60 69 Z" fill="#f59e0b" stroke="#d97706" strokeWidth="1.5" strokeLinejoin="round" />

      {/* Feet */}
      <ellipse cx="48" cy="105" rx="8" ry="4.5" fill="#f59e0b" />
      <ellipse cx="72" cy="105" rx="8" ry="4.5" fill="#f59e0b" />

      {/* Sparkles when happy */}
      {isHappy && (
        <g fill="#fbbf24">
          <path d="M12 28 L15 22 L18 28 L24 31 L18 34 L15 40 L12 34 L6 31 Z" />
          <path d="M104 20 L106 16 L108 20 L112 22 L108 24 L106 28 L104 24 L100 22 Z" />
        </g>
      )}
    </svg>
  );
};

export type AvatarId = 'sofia' | 'mateo' | 'carmen' | 'diego';

/**
 * Expressive illustrated cartoon character avatars for Spanish dialogue bubbles.
 */
export const CharacterAvatar: React.FC<{ id: AvatarId; className?: string }> = ({
  id,
  className = 'w-14 h-14',
}) => {
  const palette: Record<AvatarId, { bg: string; hair: string; skin: string; shirt: string; accent: string }> = {
    sofia: { bg: '#38bdf8', hair: '#451a03', skin: '#f5cfa0', shirt: '#ec4899', accent: '#f472b6' },
    mateo: { bg: '#a855f7', hair: '#1e1b4b', skin: '#e8b482', shirt: '#f59e0b', accent: '#fbbf24' },
    carmen: { bg: '#10b981', hair: '#cbd5e1', skin: '#f3d0a8', shirt: '#6366f1', accent: '#818cf8' },
    diego: { bg: '#f97316', hair: '#292524', skin: '#d89e6f', shirt: '#14b8a6', accent: '#2dd4bf' },
  };
  const c = palette[id];

  return (
    <svg viewBox="0 0 80 80" className={`${className} rounded-2xl shrink-0 shadow-md`} aria-label={id}>
      <rect width="80" height="80" rx="20" fill={c.bg} fillOpacity="0.22" />
      <circle cx="40" cy="40" r="34" fill={c.bg} fillOpacity="0.18" />
      {/* Shoulders */}
      <path d="M14 78 Q18 56 40 56 Q62 56 66 78 Z" fill={c.shirt} />
      {/* Hair back */}
      {id === 'sofia' && <ellipse cx="40" cy="36" rx="22" ry="23" fill={c.hair} />}
      {id === 'carmen' && <circle cx="40" cy="18" r="10" fill={c.hair} />}
      {/* Head */}
      <circle cx="40" cy="37" r="17" fill={c.skin} />
      {/* Hair front */}
      <path d="M23 35 Q25 18 40 18 Q55 18 57 35 Q49 26 40 27 Q31 26 23 35 Z" fill={c.hair} />
      {/* Glasses for Carmen */}
      {id === 'carmen' && (
        <g stroke="#334155" strokeWidth="2" fill="none">
          <circle cx="33" cy="38" r="5" />
          <circle cx="47" cy="38" r="5" />
          <line x1="38" y1="38" x2="42" y2="38" />
        </g>
      )}
      {/* Eyes */}
      <circle cx="33" cy="38" r="2.3" fill="#0f172a" />
      <circle cx="47" cy="38" r="2.3" fill="#0f172a" />
      {/* Smile */}
      <path d="M34 45 Q40 50 46 45" stroke="#7c2d12" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* Collar accent */}
      <path d="M32 58 L40 65 L48 58" stroke={c.accent} strokeWidth="3" fill="none" strokeLinecap="round" />
    </svg>
  );
};

export type IllustrationId =
  | 'sun-morning'
  | 'moon-night'
  | 'classroom-book'
  | 'backpack'
  | 'hot-fan'
  | 'cold-coat'
  | 'water-thirst'
  | 'bread-hungry'
  | 'living-room'
  | 'kitchen'
  | 'bedroom'
  | 'family'
  | 'clothes-glasses'
  | 'metro-train'
  | 'airplane'
  | 'bicycle'
  | 'beach'
  | 'clock-8'
  | 'clock-115'
  | 'clock-330'
  | 'shower'
  | 'cinema'
  | 'soccer'
  | 'paella'
  | 'guitar'
  | 'headache'
  | 'world-map'
  | 'colors-palette'
  | 'doctor-job'
  | 'numbers-math'
  | 'city-street'
  | 'bathroom'
  | 'suitcase'
  | 'compass-sign'
  | 'salad-diet'
  | 'tea-remedy';

/**
 * Custom crisp vector illustrations for Duolingo-style picture-choice cards.
 */
export const LingoIllustration: React.FC<{ id: IllustrationId; className?: string }> = ({
  id,
  className = 'w-20 h-20',
}) => {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      {id === 'sun-morning' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#fef3c7" fillOpacity="0.14" />
          <circle cx="50" cy="46" r="18" fill="#fbbf24" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="50"
              y1="20"
              x2="50"
              y2="13"
              stroke="#f59e0b"
              strokeWidth="4"
              strokeLinecap="round"
              transform={`rotate(${deg} 50 46)`}
            />
          ))}
          <path d="M12 78 Q50 62 88 78 L88 90 L12 90 Z" fill="#10b981" fillOpacity="0.8" />
        </g>
      )}

      {id === 'moon-night' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#312e81" fillOpacity="0.35" />
          <path d="M58 24 A24 24 0 1 0 76 66 A18 18 0 1 1 58 24 Z" fill="#fde047" />
          <circle cx="72" cy="28" r="3" fill="#ffffff" />
          <circle cx="30" cy="30" r="2.2" fill="#93c5fd" />
          <circle cx="78" cy="48" r="2" fill="#fde047" />
          <circle cx="26" cy="70" r="2.5" fill="#ffffff" />
        </g>
      )}

      {id === 'classroom-book' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#38bdf8" fillOpacity="0.14" />
          <rect x="20" y="24" width="29" height="52" rx="4" fill="#38bdf8" />
          <rect x="51" y="24" width="29" height="52" rx="4" fill="#0284c7" />
          <rect x="24" y="29" width="22" height="42" rx="2" fill="#f8fafc" />
          <rect x="54" y="29" width="22" height="42" rx="2" fill="#e2e8f0" />
          <line x1="28" y1="38" x2="42" y2="38" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="28" y1="46" x2="42" y2="46" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="58" y1="38" x2="72" y2="38" stroke="#94a3b8" strokeWidth="2.5" />
          <path d="M62 66 L78 50 L84 56 L68 72 L60 74 Z" fill="#f59e0b" />
        </g>
      )}

      {id === 'backpack' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#a855f7" fillOpacity="0.14" />
          <path d="M38 28 Q50 14 62 28" stroke="#c084fc" strokeWidth="5" fill="none" strokeLinecap="round" />
          <rect x="24" y="28" width="52" height="54" rx="16" fill="#8b5cf6" />
          <rect x="32" y="50" width="36" height="24" rx="8" fill="#a78bfa" />
          <line x1="36" y1="58" x2="64" y2="58" stroke="#fbbf24" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}

      {id === 'hot-fan' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#f97316" fillOpacity="0.16" />
          <circle cx="72" cy="28" r="13" fill="#fbbf24" />
          <path d="M18 66 Q50 28 82 66 L50 82 Z" fill="#f43f5e" />
          <path d="M26 65 Q50 40 74 65 L50 78 Z" fill="#fb7185" />
          <line x1="50" y1="82" x2="50" y2="45" stroke="#fef08a" strokeWidth="2.5" />
          <line x1="50" y1="82" x2="34" y2="54" stroke="#fef08a" strokeWidth="2" />
          <line x1="50" y1="82" x2="66" y2="54" stroke="#fef08a" strokeWidth="2" />
        </g>
      )}

      {id === 'cold-coat' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#38bdf8" fillOpacity="0.16" />
          <path d="M34 26 L66 26 L78 44 L68 50 L64 42 L64 80 L36 80 L36 42 L32 50 L22 44 Z" fill="#0284c7" />
          <rect x="36" y="24" width="28" height="10" rx="4" fill="#f43f5e" />
          <rect x="54" y="30" width="8" height="22" rx="3" fill="#fb7185" />
          <circle cx="24" cy="24" r="3" fill="#bae6fd" />
          <circle cx="78" cy="22" r="2.5" fill="#bae6fd" />
        </g>
      )}

      {id === 'water-thirst' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#06b6d4" fillOpacity="0.16" />
          <polygon points="30,22 70,22 63,82 37,82" fill="#e0f2fe" fillOpacity="0.25" stroke="#7dd3fc" strokeWidth="3" />
          <polygon points="33,42 67,42 62,79 38,79" fill="#38bdf8" />
          <rect x="42" y="48" width="10" height="10" rx="2" fill="#e0f2fe" opacity="0.85" transform="rotate(14 47 53)" />
          <path d="M56 16 Q62 24 56 28 Q50 24 56 16 Z" fill="#38bdf8" />
        </g>
      )}

      {id === 'bread-hungry' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#f59e0b" fillOpacity="0.16" />
          <ellipse cx="50" cy="68" rx="34" ry="12" fill="#cbd5e1" opacity="0.3" />
          <ellipse cx="50" cy="54" rx="32" ry="18" fill="#d97706" />
          <ellipse cx="50" cy="50" rx="29" ry="14" fill="#fbbf24" />
          <path d="M34 45 L40 53 M47 42 L53 51 M60 45 L66 53" stroke="#b45309" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}

      {id === 'living-room' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#f59e0b" fillOpacity="0.14" />
          <rect x="20" y="46" width="60" height="24" rx="8" fill="#f59e0b" />
          <rect x="14" y="54" width="12" height="20" rx="5" fill="#d97706" />
          <rect x="74" y="54" width="12" height="20" rx="5" fill="#d97706" />
          <rect x="28" y="34" width="20" height="16" rx="5" fill="#fde68a" />
          <rect x="52" y="34" width="20" height="16" rx="5" fill="#fde68a" />
          <line x1="24" y1="74" x2="24" y2="82" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
          <line x1="76" y1="74" x2="76" y2="82" stroke="#92400e" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {id === 'kitchen' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#10b981" fillOpacity="0.14" />
          <rect x="20" y="20" width="26" height="62" rx="6" fill="#cbd5e1" />
          <line x1="20" y1="44" x2="46" y2="44" stroke="#64748b" strokeWidth="2.5" />
          <line x1="40" y1="30" x2="40" y2="39" stroke="#475569" strokeWidth="3" strokeLinecap="round" />
          <rect x="52" y="42" width="30" height="40" rx="5" fill="#475569" />
          <rect x="57" y="54" width="20" height="16" rx="3" fill="#0f172a" />
          <rect x="57" y="30" width="20" height="10" rx="3" fill="#f43f5e" />
        </g>
      )}

      {id === 'bedroom' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#818cf8" fillOpacity="0.16" />
          <rect x="16" y="42" width="8" height="38" rx="3" fill="#92400e" />
          <rect x="76" y="52" width="8" height="28" rx="3" fill="#92400e" />
          <rect x="22" y="54" width="56" height="18" rx="5" fill="#6366f1" />
          <rect x="26" y="44" width="18" height="10" rx="4" fill="#f8fafc" />
          <rect x="44" y="48" width="32" height="14" rx="4" fill="#818cf8" />
        </g>
      )}

      {id === 'family' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#ec4899" fillOpacity="0.14" />
          <circle cx="32" cy="36" r="10" fill="#fbbf24" />
          <path d="M18 76 Q18 52 32 52 Q46 52 46 76 Z" fill="#38bdf8" />
          <circle cx="68" cy="36" r="10" fill="#fb923c" />
          <path d="M54 76 Q54 52 68 52 Q82 52 82 76 Z" fill="#ec4899" />
          <circle cx="50" cy="48" r="8" fill="#fde68a" />
          <path d="M39 78 Q39 60 50 60 Q61 60 61 78 Z" fill="#10b981" />
        </g>
      )}

      {id === 'clothes-glasses' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#f43f5e" fillOpacity="0.15" />
          <path d="M30 28 L42 22 L58 22 L70 28 L82 42 L72 52 L66 44 L66 80 L34 80 L34 44 L28 52 L18 42 Z" fill="#f43f5e" />
          <circle cx="42" cy="48" r="7" fill="#0f172a" stroke="#fbbf24" strokeWidth="2.5" />
          <circle cx="58" cy="48" r="7" fill="#0f172a" stroke="#fbbf24" strokeWidth="2.5" />
          <line x1="49" y1="48" x2="51" y2="48" stroke="#fbbf24" strokeWidth="2.5" />
        </g>
      )}

      {id === 'metro-train' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#ef4444" fillOpacity="0.15" />
          <rect x="24" y="20" width="52" height="54" rx="12" fill="#ef4444" />
          <rect x="31" y="28" width="38" height="20" rx="5" fill="#bae6fd" />
          <circle cx="36" cy="61" r="4.5" fill="#fde047" />
          <circle cx="64" cy="61" r="4.5" fill="#fde047" />
          <line x1="30" y1="78" x2="22" y2="88" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
          <line x1="70" y1="78" x2="78" y2="88" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {id === 'airplane' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#38bdf8" fillOpacity="0.15" />
          <path
            d="M18 58 L46 46 L52 20 L60 22 L58 44 L82 36 L84 44 L58 55 L56 76 L48 76 L47 58 L22 66 Z"
            fill="#f8fafc"
            stroke="#38bdf8"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>
      )}

      {id === 'bicycle' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#10b981" fillOpacity="0.15" />
          <circle cx="28" cy="64" r="14" fill="none" stroke="#34d399" strokeWidth="4.5" />
          <circle cx="72" cy="64" r="14" fill="none" stroke="#34d399" strokeWidth="4.5" />
          <path d="M28 64 L46 42 L68 42 L72 64 M46 42 L50 64 L28 64" stroke="#fbbf24" strokeWidth="3.5" fill="none" strokeLinejoin="round" />
          <line x1="40" y1="36" x2="50" y2="36" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" />
          <line x1="65" y1="34" x2="74" y2="34" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {id === 'beach' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#06b6d4" fillOpacity="0.16" />
          <circle cx="76" cy="24" r="10" fill="#fbbf24" />
          <path d="M12 68 Q50 56 88 68 L88 86 L12 86 Z" fill="#fde68a" />
          <path d="M12 62 Q35 55 58 62 Q75 68 88 62 L88 70 L12 70 Z" fill="#38bdf8" />
          <line x1="42" y1="74" x2="48" y2="36" stroke="#92400e" strokeWidth="3.5" />
          <path d="M22 40 Q48 16 74 40 Z" fill="#f43f5e" />
        </g>
      )}

      {(id === 'clock-8' || id === 'clock-115' || id === 'clock-330') && (
        <g>
          <rect width="100" height="100" rx="22" fill="#8b5cf6" fillOpacity="0.16" />
          <circle cx="50" cy="50" r="32" fill="#f8fafc" stroke="#8b5cf6" strokeWidth="5" />
          <circle cx="50" cy="50" r="3.5" fill="#0f172a" />
          {/* Tick marks */}
          <line x1="50" y1="23" x2="50" y2="28" stroke="#64748b" strokeWidth="2.5" />
          <line x1="50" y1="72" x2="50" y2="77" stroke="#64748b" strokeWidth="2.5" />
          <line x1="23" y1="50" x2="28" y2="50" stroke="#64748b" strokeWidth="2.5" />
          <line x1="72" y1="50" x2="77" y2="50" stroke="#64748b" strokeWidth="2.5" />
          {id === 'clock-8' && (
            <>
              <line x1="50" y1="50" x2="36" y2="58" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="50" y1="50" x2="50" y2="28" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
            </>
          )}
          {id === 'clock-115' && (
            <>
              <line x1="50" y1="50" x2="58" y2="36" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="50" y1="50" x2="71" y2="50" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
            </>
          )}
          {id === 'clock-330' && (
            <>
              <line x1="50" y1="50" x2="66" y2="55" stroke="#0f172a" strokeWidth="4.5" strokeLinecap="round" />
              <line x1="50" y1="50" x2="50" y2="72" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" />
            </>
          )}
        </g>
      )}

      {id === 'shower' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#0ea5e9" fillOpacity="0.16" />
          <path d="M22 80 L22 28 Q22 18 34 18 L52 18 Q62 18 62 28" stroke="#94a3b8" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M48 32 L76 32 L68 24 L56 24 Z" fill="#cbd5e1" />
          {[52, 62, 72].map((x) => (
            <g key={x} stroke="#38bdf8" strokeWidth="3" strokeLinecap="round">
              <line x1={x} y1="40" x2={x - 3} y2="50" />
              <line x1={x - 2} y1="58" x2={x - 5} y2="68" />
            </g>
          ))}
        </g>
      )}

      {id === 'cinema' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#f43f5e" fillOpacity="0.16" />
          <polygon points="30,44 70,44 63,82 37,82" fill="#ef4444" />
          <line x1="42" y1="44" x2="44" y2="82" stroke="#fef2f2" strokeWidth="4" />
          <line x1="58" y1="44" x2="56" y2="82" stroke="#fef2f2" strokeWidth="4" />
          <circle cx="38" cy="38" r="8" fill="#fef08a" />
          <circle cx="50" cy="34" r="9" fill="#fde047" />
          <circle cx="62" cy="38" r="8" fill="#fef08a" />
        </g>
      )}

      {id === 'soccer' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#10b981" fillOpacity="0.16" />
          <circle cx="50" cy="50" r="28" fill="#f8fafc" stroke="#1e293b" strokeWidth="3" />
          <polygon points="50,36 60,44 56,56 44,56 40,44" fill="#1e293b" />
          <line x1="50" y1="36" x2="50" y2="23" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="60" y1="44" x2="75" y2="40" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="40" y1="44" x2="25" y2="40" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="56" y1="56" x2="66" y2="71" stroke="#1e293b" strokeWidth="2.5" />
          <line x1="44" y1="56" x2="34" y2="71" stroke="#1e293b" strokeWidth="2.5" />
        </g>
      )}

      {id === 'paella' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#f59e0b" fillOpacity="0.16" />
          <circle cx="50" cy="54" r="30" fill="#1e293b" />
          <circle cx="50" cy="54" r="24" fill="#fbbf24" />
          <circle cx="40" cy="48" r="4" fill="#ef4444" />
          <circle cx="60" cy="58" r="4" fill="#ef4444" />
          <circle cx="54" cy="44" r="3.5" fill="#10b981" />
          <circle cx="44" cy="62" r="3.5" fill="#10b981" />
          <path d="M14 54 L22 54 M78 54 L86 54" stroke="#ef4444" strokeWidth="5" strokeLinecap="round" />
        </g>
      )}

      {id === 'guitar' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#f97316" fillOpacity="0.16" />
          <g transform="rotate(-35 50 50)">
            <rect x="46" y="12" width="8" height="34" rx="2" fill="#78350f" />
            <ellipse cx="50" cy="56" rx="14" ry="13" fill="#f59e0b" />
            <ellipse cx="50" cy="74" rx="18" ry="15" fill="#d97706" />
            <circle cx="50" cy="60" r="6" fill="#451a03" />
          </g>
        </g>
      )}

      {id === 'headache' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#f43f5e" fillOpacity="0.16" />
          <circle cx="50" cy="56" r="22" fill="#fde68a" />
          <path d="M39 54 L45 58 M45 54 L39 58" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M55 54 L61 58 M61 54 L55 58" stroke="#0f172a" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M43 66 Q50 61 57 66" stroke="#b91c1c" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M24 28 L34 34 L28 40 M76 28 L66 34 L72 40" stroke="#f43f5e" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </g>
      )}

      {id === 'world-map' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#0ea5e9" fillOpacity="0.16" />
          <circle cx="50" cy="50" r="30" fill="#0284c7" />
          <path d="M30 42 Q38 30 48 36 Q52 44 42 52 Q32 54 30 42 Z" fill="#34d399" />
          <path d="M54 30 Q68 32 72 46 Q64 56 56 50 Q50 40 54 30 Z" fill="#10b981" />
          <path d="M48 56 Q60 58 64 70 Q52 76 46 66 Z" fill="#34d399" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="#bae6fd" strokeWidth="2.5" />
        </g>
      )}

      {id === 'colors-palette' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#f59e0b" fillOpacity="0.15" />
          <path d="M50 20 C72 20 84 36 80 54 C77 66 64 62 62 72 C60 80 42 82 30 72 C18 62 18 36 34 25 C40 21 45 20 50 20 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
          <circle cx="36" cy="40" r="6" fill="#ef4444" />
          <circle cx="52" cy="33" r="6" fill="#fbbf24" />
          <circle cx="67" cy="42" r="6" fill="#10b981" />
          <circle cx="34" cy="57" r="6" fill="#38bdf8" />
          <circle cx="52" cy="64" r="5" fill="#0f172a" />
        </g>
      )}

      {id === 'doctor-job' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#14b8a6" fillOpacity="0.16" />
          <rect x="20" y="28" width="60" height="52" rx="12" fill="#f8fafc" stroke="#14b8a6" strokeWidth="3" />
          <path d="M40 28 V20 Q40 16 44 16 H56 Q60 16 60 20 V28" fill="none" stroke="#0d9488" strokeWidth="4" />
          <rect x="44" y="40" width="12" height="28" rx="3" fill="#ef4444" />
          <rect x="36" y="48" width="28" height="12" rx="3" fill="#ef4444" />
        </g>
      )}

      {id === 'numbers-math' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#8b5cf6" fillOpacity="0.16" />
          <rect x="18" y="18" width="28" height="28" rx="8" fill="#10b981" />
          <path d="M32 25 V39 M25 32 H39" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
          <rect x="54" y="18" width="28" height="28" rx="8" fill="#f43f5e" />
          <path d="M61 32 H75" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
          <rect x="18" y="54" width="28" height="28" rx="8" fill="#38bdf8" />
          <path d="M26 62 L38 74 M38 62 L26 74" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
          <rect x="54" y="54" width="28" height="28" rx="8" fill="#f59e0b" />
          <path d="M61 65 H75 M61 72 H75" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {id === 'city-street' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#6366f1" fillOpacity="0.16" />
          <rect x="16" y="34" width="22" height="48" rx="4" fill="#818cf8" />
          <rect x="40" y="20" width="24" height="62" rx="4" fill="#4f46e5" />
          <rect x="66" y="42" width="18" height="40" rx="4" fill="#38bdf8" />
          <rect x="45" y="28" width="5" height="6" rx="1" fill="#fde047" />
          <rect x="54" y="28" width="5" height="6" rx="1" fill="#fde047" />
          <rect x="45" y="40" width="5" height="6" rx="1" fill="#fde047" />
          <rect x="54" y="40" width="5" height="6" rx="1" fill="#fde047" />
          <rect x="21" y="42" width="5" height="6" rx="1" fill="#e0e7ff" />
          <rect x="28" y="42" width="5" height="6" rx="1" fill="#e0e7ff" />
        </g>
      )}

      {id === 'bathroom' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#06b6d4" fillOpacity="0.16" />
          <path d="M18 54 H82 V64 Q82 78 66 78 H34 Q18 78 18 64 Z" fill="#f8fafc" stroke="#38bdf8" strokeWidth="3" />
          <circle cx="34" cy="44" r="6" fill="#bae6fd" opacity="0.8" />
          <circle cx="46" cy="40" r="8" fill="#e0f2fe" opacity="0.85" />
          <circle cx="58" cy="44" r="6" fill="#bae6fd" opacity="0.8" />
          <line x1="28" y1="78" x2="25" y2="85" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
          <line x1="72" y1="78" x2="75" y2="85" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {id === 'suitcase' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#f97316" fillOpacity="0.16" />
          <path d="M38 30 V22 Q38 18 42 18 H58 Q62 18 62 22 V30" fill="none" stroke="#94a3b8" strokeWidth="4" />
          <rect x="20" y="30" width="60" height="50" rx="10" fill="#f97316" />
          <line x1="34" y1="30" x2="34" y2="80" stroke="#fbbf24" strokeWidth="4" />
          <line x1="66" y1="30" x2="66" y2="80" stroke="#fbbf24" strokeWidth="4" />
          <rect x="44" y="48" width="12" height="10" rx="2" fill="#fef3c7" />
        </g>
      )}

      {id === 'compass-sign' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#10b981" fillOpacity="0.16" />
          <rect x="46" y="20" width="8" height="64" rx="3" fill="#94a3b8" />
          <path d="M22 28 H68 L78 36 L68 44 H22 Z" fill="#10b981" />
          <path d="M78 52 H32 L22 60 L32 68 H78 Z" fill="#f59e0b" />
        </g>
      )}

      {id === 'salad-diet' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#22c55e" fillOpacity="0.16" />
          <path d="M18 52 H82 Q80 80 50 80 Q20 80 18 52 Z" fill="#f8fafc" stroke="#10b981" strokeWidth="3" />
          <circle cx="34" cy="46" r="10" fill="#22c55e" />
          <circle cx="50" cy="42" r="11" fill="#16a34a" />
          <circle cx="66" cy="46" r="10" fill="#4ade80" />
          <circle cx="42" cy="48" r="5" fill="#ef4444" />
          <circle cx="60" cy="46" r="5" fill="#fbbf24" />
        </g>
      )}

      {id === 'tea-remedy' && (
        <g>
          <rect width="100" height="100" rx="22" fill="#f59e0b" fillOpacity="0.16" />
          <path d="M24 44 H68 V64 Q68 80 46 80 Q24 80 24 64 Z" fill="#fbbf24" />
          <path d="M68 48 H76 Q82 48 82 56 Q82 64 76 64 H68" fill="none" stroke="#f59e0b" strokeWidth="5" />
          <path d="M36 34 Q39 26 36 20 M48 32 Q51 24 48 18 M60 34 Q63 26 60 20" stroke="#fde68a" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};

export const ConfettiBurst: React.FC = () => {
  const pieces = [
    { left: '8%', color: '#fbbf24', delay: '0s' },
    { left: '18%', color: '#10b981', delay: '0.1s' },
    { left: '28%', color: '#38bdf8', delay: '0.2s' },
    { left: '38%', color: '#f43f5e', delay: '0.05s' },
    { left: '50%', color: '#a855f7', delay: '0.15s' },
    { left: '62%', color: '#fbbf24', delay: '0.08s' },
    { left: '72%', color: '#10b981', delay: '0.22s' },
    { left: '82%', color: '#fb7185', delay: '0.12s' },
    { left: '92%', color: '#38bdf8', delay: '0.04s' },
  ];
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-44 overflow-hidden">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="absolute top-0 w-3 h-3 rounded-sm animate-confetti"
          style={{
            left: p.left,
            backgroundColor: p.color,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
};
