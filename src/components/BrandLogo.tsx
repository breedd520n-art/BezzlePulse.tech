import { useState } from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  subtitle?: string;
}

const SIZE_MAP = {
  sm: 'w-7 h-7 rounded-lg',
  md: 'w-9 h-9 rounded-xl',
  lg: 'w-11 h-11 rounded-xl',
};

export function BrandLogo({
  size = 'md',
  showWordmark = true,
  subtitle,
}: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className={`${SIZE_MAP[size]} overflow-hidden border border-[#E3DAC9] bg-[#FAF7F0] shadow-xs flex items-center justify-center shrink-0`}
      >
        {!imgFailed ? (
          <img
            src="/src/assets/images/terrapulse_tropical_logo_1797167164825.jpg"
            alt="BezzlePulse tropical emblem"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover scale-125"
          />
        ) : (
          <svg
            viewBox="0 0 64 64"
            className="w-full h-full"
            aria-hidden="true"
          >
            <rect width="64" height="64" fill="#FAF7F0" />
            <circle cx="32" cy="27" r="15" fill="#F59E0B" />
            <path
              d="M14 36 C21 28, 30 28, 35 35 C40 42, 48 40, 52 32 C49 44, 38 49, 27 47 C19 45, 15 41, 14 36 Z"
              fill="#0F766E"
            />
            <path
              d="M44 37 C48 29, 49 21, 44 14"
              stroke="#071A18"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M24 51 v4 M28 49 v8 M32 47 v12 M36 49 v8 M40 51 v4"
              stroke="#D97706"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </svg>
        )}
      </span>

      {showWordmark && (
        <span className="flex flex-col text-left leading-none">
          <span className="font-display text-xl font-semibold tracking-tight text-[#0B2523]">
            BezzlePulse
          </span>
          {subtitle && (
            <span className="text-[11px] font-medium text-[#0F766E] mt-0.5">
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
