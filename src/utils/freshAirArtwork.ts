const DEFAULT_OWNAGUN_COVER = '/assets/aistudio/IMG-20261220-WA0002_71015b13.jpg';
const CONTRA_RIDDIM_COVER = '/assets/freshair/contra_riddim_cover.jpg';
const HARDOUGH_BREAD_COVER = '/assets/freshair/hardough_bread_cover.jpg';
const SPVZO_WICKED_COVER = '/assets/freshair/spvzo_wicked_and_bad_cover.jpg';

const RECOVERED_COVER_BY_ID: Record<string, string> = {
  V6jUM3GHxa5m5UxeDKnV: SPVZO_WICKED_COVER,
  EBbQCVfjjUHLN8B9lHzY: HARDOUGH_BREAD_COVER,
  cMKHbzgl160mXUvhVjbD: CONTRA_RIDDIM_COVER,
  q3fXlvrSoCTn9IwnVPse: CONTRA_RIDDIM_COVER,
};

export function isFreshAirLogoUrl(url?: string): boolean {
  return Boolean(url && url.includes('IMG-20261220-WA0008_50e2814d'));
}

export function isSafeMediaUrl(url?: string): boolean {
  const trimmed = (url || '').trim();
  if (!trimmed) return false;
  if (
    trimmed.startsWith('data:audio/') ||
    trimmed.startsWith('data:video/') ||
    trimmed.startsWith('data:image/')
  ) {
    return true;
  }
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Earlier uploads sliced JPEG data URLs at 68,000 characters, corrupting base64 alignment
 * and stripping the JPEG EOI marker. Detect those truncated strings so we can render
 * the repaired uploaded artwork cleanly.
 */
export function isTruncatedDataImageUrl(url?: string): boolean {
  if (!url || !url.startsWith('data:image/')) return false;
  const commaIdx = url.indexOf(',');
  if (commaIdx === -1) return true;
  const b64 = url.slice(commaIdx + 1).trim();
  if (!b64) return true;
  if (url.length === 68000 || b64.length % 4 === 1) return true;
  return false;
}

export function getRecoveredFreshAirCover(id?: string, title?: string): string {
  if (id && RECOVERED_COVER_BY_ID[id]) {
    return RECOVERED_COVER_BY_ID[id];
  }
  const t = (title || '').toLowerCase();
  if (/\bsp[av]z+o\b|trapaneur|wicked\s+and\s+bad/.test(t)) {
    return SPVZO_WICKED_COVER;
  }
  if (/hardough|bread/.test(t)) {
    return HARDOUGH_BREAD_COVER;
  }
  if (/contra/.test(t)) {
    return CONTRA_RIDDIM_COVER;
  }
  return DEFAULT_OWNAGUN_COVER;
}

export function resolveFreshAirSongCover(item: {
  id?: string;
  title?: string;
  coverUrl?: string;
  isBroken?: boolean;
}): { src: string; hasCustomOrRecovered: boolean } {
  const raw = (item.coverUrl || '').trim();
  if (
    !item.isBroken &&
    raw &&
    !isFreshAirLogoUrl(raw) &&
    !isTruncatedDataImageUrl(raw) &&
    isSafeMediaUrl(raw)
  ) {
    return { src: raw, hasCustomOrRecovered: true };
  }

  const recovered = getRecoveredFreshAirCover(item.id, item.title);
  return {
    src: recovered,
    hasCustomOrRecovered: recovered !== DEFAULT_OWNAGUN_COVER,
  };
}
