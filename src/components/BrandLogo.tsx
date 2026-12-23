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
      <span className="relative inline-flex items-center justify-center shrink-0">
        <span
          aria-hidden="true"
          className={`bezzle-neon-ring pointer-events-none absolute -inset-1 ${
            size === 'sm' ? 'rounded-[10px]' : 'rounded-[14px]'
          } blur-[5px] opacity-80`}
        />
        <span
          className={`bezzle-neon-emblem relative z-10 ${SIZE_MAP[size]} overflow-hidden border bg-[#FAF7F0] flex items-center justify-center shrink-0`}
        >
          {!imgFailed ? (
            <img
              src="/assets/aistudio/logo_dd1cb3d5.png"
              alt="BezzlePulse AI emblem"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-contain p-0.5 mix-blend-multiply"
            />
          ) : (
            <svg
              viewBox="0 0 64 64"
              className="w-full h-full"
              aria-hidden="true"
            >
              <rect width="64" height="64" rx="14" fill="#071A14" />
              <circle cx="32" cy="32" r="24" fill="none" stroke="#F5C542" strokeWidth="3" />
              <circle cx="32" cy="32" r="20" fill="#FAF7F0" />
              <path
                d="M16 32 H22 L26 24 L30 40 L34 21 L38 42 L42 28 L45 32 H48"
                stroke="#EF4444"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <text
                x="32"
                y="38"
                textAnchor="middle"
                fontFamily="system-ui, sans-serif"
                fontWeight="900"
                fontSize="20"
                fill="#0A1F14"
              >
                ZZ
              </text>
            </svg>
          )}
        </span>
      </span>

      {showWordmark && (
        <span className="flex flex-col text-left leading-none min-w-0">
          <span className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#0B2523]">
            BezzlePulse
          </span>
          {subtitle && (
            <span className="hidden sm:inline text-[11px] font-medium text-[#0F766E] mt-0.5 truncate">
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
