import { useId } from 'react';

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
 * and corners of BezzlePulse template shells.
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

  const isDark = variant === 'dark';
  const bananaLight = isDark ? '#58d673' : '#40c264';
  const bananaMid = isDark ? '#1fa055' : '#18934e';
  const bananaDeep = isDark ? '#0c5231' : '#0d6037';
  const monsteraLight = isDark ? '#32be7c' : '#25a86b';
  const monsteraDeep = isDark ? '#0d5b3e' : '#0a4c35';
  const palmHighlight = isDark ? '#8ae878' : '#73d462';
  const palmBase = isDark ? '#19864c' : '#127341';
  const veinStroke = isDark ? 'rgba(220, 255, 224, 0.42)' : 'rgba(232, 255, 232, 0.5)';
  const shadowColor = isDark ? 'rgba(2, 18, 16, 0.52)' : 'rgba(5, 42, 34, 0.28)';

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
          <stop offset="0%" stopColor={bananaDeep} />
          <stop offset="48%" stopColor={bananaMid} />
          <stop offset="100%" stopColor={bananaLight} />
        </linearGradient>
        <linearGradient id={`${uid}-mon-${suffix}`} x1="20" y1="10" x2="150" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={monsteraDeep} />
          <stop offset="55%" stopColor={monsteraLight} />
          <stop offset="100%" stopColor={palmHighlight} />
        </linearGradient>
        <linearGradient id={`${uid}-palm-${suffix}`} x1="0" y1="0" x2="190" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={palmBase} />
          <stop offset="100%" stopColor={palmHighlight} />
        </linearGradient>
      </defs>

      {/* Back split monstera leaf curving downward */}
      <g opacity="0.92">
        <path
          d="M18 14 C36 6, 86 24, 108 66 C118 85, 114 102, 102 108 L80 98 L94 122 C84 136, 70 152, 54 162 L44 134 L34 156 C22 146, 12 126, 10 100 L28 90 L8 74 C6 46, 10 24, 18 14 Z"
          fill={`url(#${uid}-mon-${suffix})`}
        />
        <path
          d="M18 18 C36 60, 48 106, 52 154"
          stroke={veinStroke}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path d="M28 48 C50 48, 72 56, 94 72" stroke={veinStroke} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M34 78 C54 78, 74 86, 90 102" stroke={veinStroke} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M40 108 C54 112, 66 122, 74 136" stroke={veinStroke} strokeWidth="1.1" strokeLinecap="round" />
      </g>

      {/* Graceful palm frond sweeping outward along the top rim */}
      <g opacity="0.95">
        <path
          d="M8 22 C74 12, 148 18, 224 44"
          stroke={palmHighlight}
          strokeWidth="2.1"
          strokeLinecap="round"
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
        {/* Banana leaf highlight midrib */}
        <path
          d="M6 10 C56 34, 122 72, 184 126"
          stroke={isDark ? '#d9ffd9' : '#e8ffe4'}
          strokeWidth="2.3"
          strokeLinecap="round"
          opacity="0.72"
        />
        {/* Parallel ribbed veins characteristic of real banana leaves */}
        <path d="M40 28 C58 22, 74 22, 88 26" stroke={veinStroke} strokeWidth="1" strokeLinecap="round" />
        <path d="M64 42 C84 36, 104 36, 120 42" stroke={veinStroke} strokeWidth="1" strokeLinecap="round" />
        <path d="M88 56 C108 52, 128 54, 142 62" stroke={veinStroke} strokeWidth="1" strokeLinecap="round" />
        <path d="M114 72 C134 68, 152 72, 166 82" stroke={veinStroke} strokeWidth="1" strokeLinecap="round" />
        <path d="M138 90 C156 88, 170 94, 180 104" stroke={veinStroke} strokeWidth="1" strokeLinecap="round" />
        <path d="M52 38 C48 52, 50 62, 56 70" stroke={veinStroke} strokeWidth="0.95" strokeLinecap="round" />
        <path d="M78 54 C74 68, 76 78, 82 86" stroke={veinStroke} strokeWidth="0.95" strokeLinecap="round" />
        <path d="M104 70 C102 84, 106 94, 114 102" stroke={veinStroke} strokeWidth="0.95" strokeLinecap="round" />
        <path d="M130 86 C130 100, 136 108, 146 116" stroke={veinStroke} strokeWidth="0.95" strokeLinecap="round" />
      </g>

      {/* Small bright baby shoot leaf tucked right at the corner */}
      <path
        d="M6 12 C28 12, 52 24, 68 46 C46 46, 22 36, 6 12 Z"
        fill={palmHighlight}
        opacity="0.65"
      />
      <path
        d="M8 14 C28 24, 48 34, 66 45"
        stroke="rgba(255,255,255,0.5)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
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
          <stop offset="0%" stopColor={bananaDeep} />
          <stop offset="55%" stopColor={bananaMid} />
          <stop offset="100%" stopColor={palmHighlight} />
        </linearGradient>
      </defs>
      <path
        d="M14 148 C18 96, 28 52, 56 10 C60 44, 52 84, 34 118 L48 112 C42 130, 28 144, 14 148 Z"
        fill={`url(#${uid}-edge-${side})`}
        opacity="0.9"
      />
      <path
        d="M16 144 C26 98, 40 54, 54 16"
        stroke={veinStroke}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M8 118 C6 88, 12 60, 26 36 C28 62, 24 88, 16 112 Z"
        fill={palmHighlight}
        opacity="0.58"
      />
    </svg>
  );

  return (
    <div className={`pointer-events-none select-none absolute inset-0 z-20 ${className}`} aria-hidden="true">
      {/* Top-Left Lush Corner */}
      {renderCornerCluster(dims.tl, '', 'tl')}
      {/* Top-Right Mirrored Corner */}
      {renderCornerCluster(dims.tr, 'scale-x-[-1]', 'tr')}
      {showBottom && (
        <>
          {/* Bottom-Left Mirrored Corner */}
          {renderCornerCluster(dims.bl, 'scale-y-[-1]', 'bl')}
          {/* Bottom-Right Rotated Corner */}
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
