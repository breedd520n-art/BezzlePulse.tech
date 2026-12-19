import { useEffect, useState, type ImgHTMLAttributes } from 'react';

interface HighResYtImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

const YT_THUMB_RE = /^https:\/\/i\.ytimg\.com\/vi\/([a-zA-Z0-9_-]{11})\/([a-zA-Z0-9_]+)\.jpg/;

const FALLBACK_CHAIN = ['maxresdefault', 'sddefault', 'hqdefault', 'mqdefault'] as const;

function buildCandidates(src: string): string[] {
  const match = src.match(YT_THUMB_RE);
  if (!match) return [src];
  const [, videoId] = match;
  return FALLBACK_CHAIN.map((variant) => `https://i.ytimg.com/vi/${videoId}/${variant}.jpg`);
}

/**
 * Renders the highest-resolution available YouTube thumbnail (1280x720 maxresdefault first),
 * automatically stepping down to sddefault -> hqdefault if YouTube returns an error or its
 * 120x90 grey placeholder frame. Non-YouTube images render as-is.
 */
export function HighResYtImage({ src, alt, onError, onLoad, ...rest }: HighResYtImageProps) {
  const candidates = buildCandidates(src);
  const [tierIndex, setTierIndex] = useState(0);

  useEffect(() => {
    setTierIndex(0);
  }, [src]);

  const currentSrc = candidates[Math.min(tierIndex, candidates.length - 1)] || src;

  const advanceTier = () => {
    setTierIndex((prev) => (prev + 1 < candidates.length ? prev + 1 : prev));
  };

  return (
    <img
      {...rest}
      src={currentSrc}
      alt={alt}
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
