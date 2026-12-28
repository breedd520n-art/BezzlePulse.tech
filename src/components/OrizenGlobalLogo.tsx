import { useState } from 'react';

export const ORIZEN_OFFICIAL_LOGO_SRC =
  '/assets/aistudio/logo_dd1cb3d5.png';

interface OrizenGlobalLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  jointLabel?: string;
  className?: string;
  href?: string;
}

const SIZE_CLASSES: Record<NonNullable<OrizenGlobalLogoProps['size']>, string> = {
  xs: 'h-6 w-6',
  sm: 'h-7 w-7 sm:h-8 sm:w-8',
  md: 'h-9 w-9 sm:h-10 sm:w-10',
  lg: 'h-12 w-12 sm:h-14 sm:w-14',
};

const TEXT_CLASSES: Record<NonNullable<OrizenGlobalLogoProps['size']>, string> = {
  xs: 'text-xs sm:text-sm',
  sm: 'text-sm sm:text-base',
  md: 'text-base sm:text-lg',
  lg: 'text-lg sm:text-xl',
};

const WRAPPER_PADDING: Record<NonNullable<OrizenGlobalLogoProps['size']>, string> = {
  xs: 'px-2.5 py-1 rounded-xl',
  sm: 'px-2.5 py-1.5 rounded-xl',
  md: 'px-3 py-1.5 rounded-xl',
  lg: 'px-4 py-2 rounded-2xl',
};

export function OrizenGlobalLogo({
  size = 'sm',
  jointLabel,
  className = '',
  href = 'https://bezzlepulse.tech',
}: OrizenGlobalLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const inner = (
    <span
      className={`inline-flex items-center gap-2 bg-[#FAF7F0] text-[#0B2523] border border-amber-300/80 shadow-[0_6px_20px_-6px_rgba(245,158,11,0.45)] shrink-0 ${WRAPPER_PADDING[size]} ${className}`}
    >
      {!imgFailed ? (
        <img
          src={ORIZEN_OFFICIAL_LOGO_SRC}
          alt="BezzlePulse Official Logo"
          onError={() => setImgFailed(true)}
          className={`${SIZE_CLASSES[size]} object-contain mix-blend-multiply block shrink-0`}
        />
      ) : null}

      <span className={`font-display font-extrabold tracking-tight text-[#0B2523] whitespace-nowrap ${TEXT_CLASSES[size]}`}>
        BezzlePulse
      </span>

      {jointLabel && (
        <span className="border-l border-slate-300 pl-2 text-[10px] font-bold uppercase tracking-wider text-[#0F766E] whitespace-nowrap">
          {jointLabel}
        </span>
      )}
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        title="BezzlePulse — Music, Merch & Diaspora Hub"
        className="inline-flex items-center transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 rounded-xl shrink-0"
      >
        {inner}
      </a>
    );
  }

  return inner;
}
