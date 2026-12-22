import { useState } from 'react';

export const ORIZEN_OFFICIAL_LOGO_SRC =
  '/assets/aistudio/Orizen-Global-Official-Logo_bba5b238.png';

interface OrizenGlobalLogoProps {
  size?: 'xs' | 'sm' | 'md' | 'lg';
  jointLabel?: string;
  className?: string;
  href?: string;
}

const SIZE_CLASSES: Record<NonNullable<OrizenGlobalLogoProps['size']>, string> = {
  xs: 'h-6 max-w-[116px]',
  sm: 'h-7 sm:h-8 max-w-[144px]',
  md: 'h-9 sm:h-10 max-w-[176px]',
  lg: 'h-12 sm:h-14 max-w-[230px]',
};

const WRAPPER_PADDING: Record<NonNullable<OrizenGlobalLogoProps['size']>, string> = {
  xs: 'px-2 py-1 rounded-lg',
  sm: 'px-2.5 py-1.5 rounded-xl',
  md: 'px-3 py-1.5 rounded-xl',
  lg: 'px-4 py-2.5 rounded-2xl',
};

export function OrizenGlobalLogo({
  size = 'sm',
  jointLabel,
  className = '',
  href = 'https://orizenglobal.com',
}: OrizenGlobalLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const inner = (
    <span
      className={`inline-flex items-center gap-2.5 bg-white text-[#071D49] border border-amber-300/75 shadow-[0_6px_20px_-6px_rgba(245,158,11,0.45)] shrink-0 ${WRAPPER_PADDING[size]} ${className}`}
    >
      {!imgFailed ? (
        <img
          src={ORIZEN_OFFICIAL_LOGO_SRC}
          alt="Orize’n Global Official Logo"
          onError={() => setImgFailed(true)}
          className={`${SIZE_CLASSES[size]} w-auto object-contain block`}
        />
      ) : (
        <span className="font-display font-black tracking-tight text-sm text-[#071D49] whitespace-nowrap">
          ORIZE&apos;N GLOBAL
        </span>
      )}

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
        title="Orize’n Global — We Create Opportunity (orizenglobal.com)"
        className="inline-flex items-center transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 rounded-xl shrink-0"
      >
        {inner}
      </a>
    );
  }

  return inner;
}
