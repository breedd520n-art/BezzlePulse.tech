import { useId, useSyncExternalStore } from 'react';

interface TropicalLeafCornersProps {
  /** 'dark' adds slightly richer backlit contrast; 'light' keeps fresh sunlit emerald tones. */
  variant?: 'dark' | 'light';
  /** Controls overall scale of the corner botanical clusters. */
  size?: 'sm' | 'md' | 'lg';
  /** Also drape subtle side-edge palm/banana fronds along the left & right outer rims. */
  edges?: boolean;
  /** Render bottom corners too (default true). */
  showBottom?: boolean;
  className?: string;
}

interface LeafPalette {
  name: string;
  bananaLight: string;
  bananaMid: string;
  bananaDeep: string;
  monsteraLight: string;
  monsteraDeep: string;
  palmHighlight: string;
  palmBase: string;
  veinStroke: string;
  midrib: string;
}

const DARK_LEAF_PALETTES: LeafPalette[] = [
  {
    name: 'Sunlit Emerald Banana',
    bananaLight: '#58d673',
    bananaMid: '#1fa055',
    bananaDeep: '#0c5231',
    monsteraLight: '#32be7c',
    monsteraDeep: '#0d5b3e',
    palmHighlight: '#8ae878',
    palmBase: '#19864c',
    veinStroke: 'rgba(220, 255, 224, 0.44)',
    midrib: '#d9ffd9',
  },
  {
    name: 'Golden Island Palm',
    bananaLight: '#a3e635',
    bananaMid: '#22a04b',
    bananaDeep: '#104927',
    monsteraLight: '#4ade80',
    monsteraDeep: '#14532d',
    palmHighlight: '#fde047',
    palmBase: '#1f7a3e',
    veinStroke: 'rgba(254, 249, 195, 0.46)',
    midrib: '#fef08a',
  },
  {
    name: 'Turquoise Reef Foliage',
    bananaLight: '#2dd4bf',
    bananaMid: '#0d9488',
    bananaDeep: '#064e49',
    monsteraLight: '#34d399',
    monsteraDeep: '#065f46',
    palmHighlight: '#5eead4',
    palmBase: '#0f766e',
    veinStroke: 'rgba(204, 251, 241, 0.46)',
    midrib: '#ccfbf1',
  },
  {
    name: 'Hibiscus Sunset Mist',
    bananaLight: '#4ade80',
    bananaMid: '#16a34a',
    bananaDeep: '#0b472b',
    monsteraLight: '#2dd4bf',
    monsteraDeep: '#115e59',
    palmHighlight: '#fbbf24',
    palmBase: '#15803d',
    veinStroke: 'rgba(254, 243, 199, 0.45)',
    midrib: '#fde68a',
  },
  {
    name: 'Fresh Morning Dew',
    bananaLight: '#6bff3e',
    bananaMid: '#1db954',
    bananaDeep: '#0a4a2c',
    monsteraLight: '#38ef7d',
    monsteraDeep: '#0c5236',
    palmHighlight: '#bef264',
    palmBase: '#177c45',
    veinStroke: 'rgba(236, 253, 245, 0.5)',
    midrib: '#ecfdf5',
  },
];

const LIGHT_LEAF_PALETTES: LeafPalette[] = [
  {
    name: 'Sunlit Emerald Banana',
    bananaLight: '#40c264',
    bananaMid: '#18934e',
    bananaDeep: '#0d6037',
    monsteraLight: '#25a86b',
    monsteraDeep: '#0a4c35',
    palmHighlight: '#73d462',
    palmBase: '#127341',
    veinStroke: 'rgba(232, 255, 232, 0.52)',
    midrib: '#e8ffe4',
  },
  {
    name: 'Golden Island Palm',
    bananaLight: '#84cc16',
    bananaMid: '#16a34a',
    bananaDeep: '#14532d',
    monsteraLight: '#22c55e',
    monsteraDeep: '#0f5132',
    palmHighlight: '#facc15',
    palmBase: '#15803d',
    veinStroke: 'rgba(254, 249, 195, 0.54)',
    midrib: '#fef08a',
  },
  {
    name: 'Turquoise Reef Foliage',
    bananaLight: '#14b8a6',
    bananaMid: '#0f766e',
    bananaDeep: '#115e59',
    monsteraLight: '#10b981',
    monsteraDeep: '#065f46',
    palmHighlight: '#2dd4bf',
    palmBase: '#0d9488',
    veinStroke: 'rgba(240, 253, 250, 0.54)',
    midrib: '#ccfbf1',
  },
  {
    name: 'Hibiscus Sunset Mist',
    bananaLight: '#22c55e',
    bananaMid: '#15803d',
    bananaDeep: '#064e3b',
    monsteraLight: '#14b8a6',
    monsteraDeep: '#0f766e',
    palmHighlight: '#f59e0b',
    palmBase: '#166534',
    veinStroke: 'rgba(255, 251, 235, 0.52)',
    midrib: '#fde68a',
  },
  {
    name: 'Fresh Morning Dew',
    bananaLight: '#4ade80',
    bananaMid: '#16a34a',
    bananaDeep: '#0d5736',
    monsteraLight: '#34d399',
    monsteraDeep: '#094d34',
    palmHighlight: '#a3e635',
    palmBase: '#15803d',
    veinStroke: 'rgba(240, 253, 244, 0.54)',
    midrib: '#dcfce7',
  },
];

// Single shared autopilot timer so all tropical leaves update smoothly in sync
let currentPaletteStep = 0;
const listeners = new Set<() => void>();
let autopilotStarted = false;

function ensureLeafAutopilotStarted() {
  if (autopilotStarted || typeof window === 'undefined') return;
  autopilotStarted = true;
  window.setInterval(() => {
    currentPaletteStep = (currentPaletteStep + 1) % DARK_LEAF_PALETTES.length;
    listeners.forEach((cb) => cb());
  }, 7500);
}

function subscribeLeafPalette(callback: () => void): () => void {
  ensureLeafAutopilotStarted();
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getLeafPaletteSnapshot(): number {
  return currentPaletteStep;
}

const SIZE_CLASSES: Record<
  NonNullable<TropicalLeafCornersProps['size']>,
  { tl: string; tr: string; bl: string; br: string; edgeLeft: string; edgeRight: string }
> = {
  sm: {
    tl: 'w-28 h-24 sm:w-36 sm:h-28 -top-5 -left-5 sm:-top-6 sm:-left-6',
    tr: 'w-28 h-24 sm:w-36 sm:h-28 -top-5 -right-5 sm:-top-6 sm:-right-6',
    bl: 'w-28 h-24 sm:w-36 sm:h-28 -bottom-5 -left-5 sm:-bottom-6 sm:-left-6',
    br: 'w-28 h-24 sm:w-36 sm:h-28 -bottom-5 -right-5 sm:-bottom-6 sm:-right-6',
    edgeLeft: 'w-14 h-24 -left-4',
    edgeRight: 'w-14 h-24 -right-4',
  },
  md: {
    tl: 'w-36 h-28 sm:w-48 sm:h-36 -top-6 -left-6 sm:-top-8 sm:-left-8',
    tr: 'w-36 h-28 sm:w-48 sm:h-36 -top-6 -right-6 sm:-top-8 sm:-right-8',
    bl: 'w-36 h-28 sm:w-48 sm:h-36 -bottom-6 -left-6 sm:-bottom-8 sm:-left-8',
    br: 'w-36 h-28 sm:w-48 sm:h-36 -bottom-6 -right-6 sm:-bottom-8 sm:-right-8',
    edgeLeft: 'w-16 h-28 -left-5',
    edgeRight: 'w-16 h-28 -right-5',
  },
  lg: {
    tl: 'w-40 h-32 sm:w-56 sm:h-44 -top-7 -left-6 sm:-top-9 sm:-left-9',
    tr: 'w-40 h-32 sm:w-56 sm:h-44 -top-7 -right-6 sm:-top-9 sm:-right-9',
    bl: 'w-40 h-32 sm:w-56 sm:h-44 -bottom-7 -left-6 sm:-bottom-9 sm:-left-9',
    br: 'w-40 h-32 sm:w-56 sm:h-44 -bottom-7 -right-6 sm:-bottom-9 sm:-right-9',
    edgeLeft: 'w-20 h-36 -left-6',
    edgeRight: 'w-20 h-36 -right-6',
  },
};

/**
 * Reusable organic SVG botanical cluster that drapes lush banana leaves,
 * split monstera fronds, and sunlit palm blades outside the outer edges
 * and corners of BezzlePulse template shells, continuously updating palettes
 * and swaying gently on autopilot.
 */
export function TropicalLeafCorners({
  variant = 'dark',
  size = 'md',
  edges = false,
  showBottom = true,
  className = '',
}: TropicalLeafCornersProps) {
  const uid = useId().replace(/:/g, '');
  const dims = SIZE_CLASSES[size];
  const paletteIndex = useSyncExternalStore(
    subscribeLeafPalette,
    getLeafPaletteSnapshot,
    () => 0,
  );

  const isDark = variant === 'dark';
  const palettes = isDark ? DARK_LEAF_PALETTES : LIGHT_LEAF_PALETTES;
  const palette = palettes[paletteIndex % palettes.length];
  const shadowColor = isDark ? 'rgba(2, 18, 16, 0.52)' : 'rgba(5, 42, 34, 0.28)';

  const swayClassForSuffix = (suffix: string) => {
    if (suffix === 'tl') return 'tropical-leaf-sway-tl';
    if (suffix === 'tr') return 'tropical-leaf-sway-tr';
    if (suffix === 'bl') return 'tropical-leaf-sway-bl';
    return 'tropical-leaf-sway-br';
  };

  const renderCornerCluster = (positionClass: string, transformClass: string, suffix: string) => (
    <svg
      viewBox="0 0 240 190"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none absolute z-20 overflow-visible ${positionClass} ${transformClass}`}
      style={{ filter: `drop-shadow(0 8px 14px ${shadowColor})` }}
    >
      <defs>
        <linearGradient id={`${uid}-ban-${suffix}`} x1="0" y1="0" x2="210" y2="155" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.bananaDeep} style={{ transition: 'stop-color 1400ms ease' }} />
          <stop offset="48%" stopColor={palette.bananaMid} style={{ transition: 'stop-color 1400ms ease' }} />
          <stop offset="100%" stopColor={palette.bananaLight} style={{ transition: 'stop-color 1400ms ease' }} />
        </linearGradient>
        <linearGradient id={`${uid}-mon-${suffix}`} x1="20" y1="10" x2="150" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.monsteraDeep} style={{ transition: 'stop-color 1400ms ease' }} />
          <stop offset="55%" stopColor={palette.monsteraLight} style={{ transition: 'stop-color 1400ms ease' }} />
          <stop offset="100%" stopColor={palette.palmHighlight} style={{ transition: 'stop-color 1400ms ease' }} />
        </linearGradient>
        <linearGradient id={`${uid}-palm-${suffix}`} x1="0" y1="0" x2="190" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.palmBase} style={{ transition: 'stop-color 1400ms ease' }} />
          <stop offset="100%" stopColor={palette.palmHighlight} style={{ transition: 'stop-color 1400ms ease' }} />
        </linearGradient>
      </defs>

      <g className={swayClassForSuffix(suffix)}>
        {/* Back split monstera leaf curving downward */}
        <g opacity="0.92">
          <path
            d="M18 14 C36 6, 86 24, 108 66 C118 85, 114 102, 102 108 L80 98 L94 122 C84 136, 70 152, 54 162 L44 134 L34 156 C22 146, 12 126, 10 100 L28 90 L8 74 C6 46, 10 24, 18 14 Z"
            fill={`url(#${uid}-mon-${suffix})`}
          />
          <path
            d="M18 18 C36 60, 48 106, 52 154"
            stroke={palette.veinStroke}
            strokeWidth="1.8"
            strokeLinecap="round"
            style={{ transition: 'stroke 1400ms ease' }}
          />
          <path d="M28 48 C50 48, 72 56, 94 72" stroke={palette.veinStroke} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M34 78 C54 78, 74 86, 90 102" stroke={palette.veinStroke} strokeWidth="1.2" strokeLinecap="round" />
          <path d="M40 108 C54 112, 66 122, 74 136" stroke={palette.veinStroke} strokeWidth="1.1" strokeLinecap="round" />
        </g>

        {/* Graceful palm frond sweeping outward along the top rim */}
        <g opacity="0.95">
          <path
            d="M8 22 C74 12, 148 18, 224 44"
            stroke={palette.palmHighlight}
            strokeWidth="2.1"
            strokeLinecap="round"
            style={{ transition: 'stroke 1400ms ease' }}
          />
          <path
            d="M42 18 C58 2, 78 0, 96 4 C76 10, 60 15, 42 18 Z"
            fill={`url(#${uid}-palm-${suffix})`}
          />
          <path
            d="M72 17 C92 -2, 118 0, 138 7 C114 13, 92 17, 72 17 Z"
            fill={`url(#${uid}-palm-${suffix})`}
          />
          <path
            d="M108 19 C132 4, 158 6, 178 16 C152 21, 130 22, 108 19 Z"
            fill={`url(#${uid}-palm-${suffix})`}
          />
          <path
            d="M144 24 C170 12, 194 18, 212 30 C186 30, 164 28, 144 24 Z"
            fill={`url(#${uid}-palm-${suffix})`}
          />
          <path
            d="M178 31 C200 28, 218 35, 232 46 C208 42, 192 38, 178 31 Z"
            fill={`url(#${uid}-palm-${suffix})`}
          />
        </g>

        {/* Primary broad sunlit banana leaf arching diagonally */}
        <g>
          <path
            d="M4 8 C38 8, 92 22, 136 52 L116 58 L148 70 C166 86, 180 106, 190 130 C160 126, 134 116, 112 102 L110 86 L92 92 C60 72, 28 46, 4 8 Z"
            fill={`url(#${uid}-ban-${suffix})`}
          />
          <path
            d="M6 10 C56 34, 122 72, 184 126"
            stroke={palette.midrib}
            strokeWidth="2.3"
            strokeLinecap="round"
            opacity="0.72"
            style={{ transition: 'stroke 1400ms ease' }}
          />
          <path d="M40 28 C58 22, 74 22, 88 26" stroke={palette.veinStroke} strokeWidth="1" strokeLinecap="round" />
          <path d="M64 42 C84 36, 104 36, 120 42" stroke={palette.veinStroke} strokeWidth="1" strokeLinecap="round" />
          <path d="M88 56 C108 52, 128 54, 142 62" stroke={palette.veinStroke} strokeWidth="1" strokeLinecap="round" />
          <path d="M114 72 C134 68, 152 72, 166 82" stroke={palette.veinStroke} strokeWidth="1" strokeLinecap="round" />
          <path d="M138 90 C156 88, 170 94, 180 104" stroke={palette.veinStroke} strokeWidth="1" strokeLinecap="round" />
          <path d="M52 38 C48 52, 50 62, 56 70" stroke={palette.veinStroke} strokeWidth="0.95" strokeLinecap="round" />
          <path d="M78 54 C74 68, 76 78, 82 86" stroke={palette.veinStroke} strokeWidth="0.95" strokeLinecap="round" />
          <path d="M104 70 C102 84, 106 94, 114 102" stroke={palette.veinStroke} strokeWidth="0.95" strokeLinecap="round" />
          <path d="M130 86 C130 100, 136 108, 146 116" stroke={palette.veinStroke} strokeWidth="0.95" strokeLinecap="round" />
        </g>

        {/* Small bright baby shoot leaf tucked right at the corner */}
        <path
          d="M6 12 C28 12, 52 24, 68 46 C46 46, 22 36, 6 12 Z"
          fill={palette.palmHighlight}
          opacity="0.68"
          style={{ transition: 'fill 1400ms ease' }}
        />
        <path
          d="M8 14 C28 24, 48 34, 66 45"
          stroke="rgba(255,255,255,0.5)"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );

  const renderEdgeFrond = (side: 'left' | 'right') => (
    <svg
      viewBox="0 0 90 160"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none hidden md:block absolute z-20 top-1/2 -translate-y-1/2 overflow-visible ${
        side === 'left' ? dims.edgeLeft : `${dims.edgeRight} scale-x-[-1]`
      }`}
      style={{ filter: `drop-shadow(0 6px 10px ${shadowColor})` }}
    >
      <defs>
        <linearGradient id={`${uid}-edge-${side}`} x1="0" y1="0" x2="70" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palette.bananaDeep} style={{ transition: 'stop-color 1400ms ease' }} />
          <stop offset="55%" stopColor={palette.bananaMid} style={{ transition: 'stop-color 1400ms ease' }} />
          <stop offset="100%" stopColor={palette.palmHighlight} style={{ transition: 'stop-color 1400ms ease' }} />
        </linearGradient>
      </defs>
      <g className="tropical-leaf-sway-edge">
        <path
          d="M14 148 C18 96, 28 52, 56 10 C60 44, 52 84, 34 118 L48 112 C42 130, 28 144, 14 148 Z"
          fill={`url(#${uid}-edge-${side})`}
          opacity="0.9"
        />
        <path
          d="M16 144 C26 98, 40 54, 54 16"
          stroke={palette.veinStroke}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M8 118 C6 88, 12 60, 26 36 C28 62, 24 88, 16 112 Z"
          fill={palette.palmHighlight}
          opacity="0.58"
          style={{ transition: 'fill 1400ms ease' }}
        />
      </g>
    </svg>
  );

  return (
    <div
      className={`pointer-events-none select-none absolute inset-0 z-20 ${className}`}
      aria-hidden="true"
      data-leaf-season={palette.name}
    >
      {renderCornerCluster(dims.tl, '', 'tl')}
      {renderCornerCluster(dims.tr, 'scale-x-[-1]', 'tr')}
      {showBottom && (
        <>
          {renderCornerCluster(dims.bl, 'scale-y-[-1]', 'bl')}
          {renderCornerCluster(dims.br, 'scale-[-1]', 'br')}
        </>
      )}
      {edges && (
        <>
          {renderEdgeFrond('left')}
          {renderEdgeFrond('right')}
        </>
      )}
    </div>
  );
}
