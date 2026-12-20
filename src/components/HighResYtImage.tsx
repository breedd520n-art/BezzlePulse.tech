import { useEffect, useState, type ImgHTMLAttributes } from 'react';

interface HighResYtImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

const YT_THUMB_RE =
  /^https:\/\/(?:i\d?\.ytimg\.com|img\.youtube\.com)\/(?:vi|vi_webp)\/([a-zA-Z0-9_-]{11})\/([a-zA-Z0-9_]+)\.(?:jpg|webp)/i;

const FALLBACK_CHAIN = [
  'maxresdefault',
  'hq720',
  'sddefault',
  'hqdefault',
  'mqdefault',
] as const;

type ThumbVariant = (typeof FALLBACK_CHAIN)[number];

// Verified highest available thumbnail tier for older/standard-def YouTube videos
// so we never trigger 404 console errors or slow multi-step fallback waterfalls.
const KNOWN_MAX_TIER: Record<string, ThumbVariant> = {
  O8ubqL0acXY: 'sddefault',
  '9PH3FE3_Ih0': 'sddefault',
  qzH8rwklVSI: 'sddefault',
  '3XZjjxtOdIo': 'sddefault',
  jaeXGTq6LaQ: 'sddefault',
  athJV1ljjIs: 'sddefault',
  tMPP1F45ptM: 'hqdefault',
  WA0_9mJquEw: 'hqdefault',
  'WI-xQ7IksUc': 'hqdefault',
  '3-XxzRIyI_U': 'hqdefault',
  kd4K_9WwbsI: 'hqdefault',
  '9ile4LXk5js': 'hqdefault',
  MtUkJXve7K4: 'sddefault',
  hF9j2ysD5rg: 'sddefault',
};

function buildCandidates(src: string): string[] {
  const match = src.match(YT_THUMB_RE);
  if (!match) return [src];
  const [, videoId] = match;
  const known = KNOWN_MAX_TIER[videoId];
  const startIndex = known ? FALLBACK_CHAIN.indexOf(known) : 0;
  return FALLBACK_CHAIN.slice(Math.max(0, startIndex)).map(
    (variant) => `https://i.ytimg.com/vi/${videoId}/${variant}.jpg`,
  );
}

/**
 * Renders the highest-resolution available YouTube thumbnail (1280x720 maxresdefault / hq720 first),
 * stripping compressed query strings and automatically stepping down only if YouTube returns an
 * error or its 120x90 grey placeholder frame. Non-YouTube images render crisply as-is.
 */
export function HighResYtImage({
  src,
  alt,
  className,
  onError,
  onLoad,
  ...rest
}: HighResYtImageProps) {
  const candidates = buildCandidates(src);
  const [tierIndex, setTierIndex] = useState(0);

  useEffect(() => {
    setTierIndex(0);
  }, [src]);

  const currentSrc =
    candidates[Math.min(tierIndex, candidates.length - 1)] || src;

  const advanceTier = () => {
    setTierIndex((prev) => (prev + 1 < candidates.length ? prev + 1 : prev));
  };

  return (
    <img
      {...rest}
      src={currentSrc}
      alt={alt}
      className={`video-hd-crisp ${className || ''}`.trim()}
      referrerPolicy={rest.referrerPolicy ?? 'no-referrer'}
      decoding={rest.decoding ?? 'async'}
      onLoad={(e) => {
        // YouTube serves a 120x90 grey placeholder with HTTP 200 when maxresdefault is missing.
        if (
          candidates.length > 1 &&
          tierIndex < candidates.length - 1 &&
          e.currentTarget.naturalWidth > 0 &&
          e.currentTarget.naturalWidth <= 120
        ) {
          advanceTier();
          return;
        }
        onLoad?.(e);
      }}
      onError={(e) => {
        if (tierIndex < candidates.length - 1) {
          advanceTier();
          return;
        }
        onError?.(e);
      }}
    />
  );
}
