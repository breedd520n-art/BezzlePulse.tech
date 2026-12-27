export interface PreviewResult {
  ok: true;
  previewUrl: string;
  artworkUrl: string;
  source: 'deezer' | 'itunes';
  matchedTitle: string;
  matchedArtist: string;
  durationSec: number;
  fallbackPreviews?: Array<{
    previewUrl: string;
    artworkUrl: string;
    source: 'deezer' | 'itunes';
    matchedTitle: string;
    matchedArtist: string;
  }>;
}

interface PreviewCacheEntry {
  expiresAt: number;
  payload: PreviewResult | { ok: false; error: string };
}

const previewCache = new Map<string, PreviewCacheEntry>();
const SUCCESS_CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const FAILURE_CACHE_TTL_MS = 30 * 1000;

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/\b(ft\.?|feat\.?|featuring)\b/g, ' ')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenOverlapScore(queryStr: string, candidateStr: string): number {
  const qTokens = normalizeText(queryStr).split(' ').filter(Boolean);
  const cNorm = normalizeText(candidateStr);
  if (qTokens.length === 0 || !cNorm) return 0;

  let hits = 0;
  for (const tok of qTokens) {
    if (cNorm.includes(tok)) hits += 1;
  }
  return hits / qTokens.length;
}

function isUnwantedKnockoff(reqTitle: string, candTitle: string, candArtist: string): boolean {
  const reqNorm = reqTitle.toLowerCase();
  const candNorm = `${candTitle} ${candArtist}`.toLowerCase();
  if (candNorm.includes('type beat') || candNorm.includes('karaoke') || candNorm.includes('ringtone')) {
    return true;
  }
  if (candNorm.includes('tribute to') && !reqNorm.includes('tribute')) {
    return true;
  }
  if (
    candNorm.includes('instrumental') &&
    !reqNorm.includes('instrumental') &&
    !reqNorm.includes('riddim')
  ) {
    return true;
  }
  return false;
}

function scoreCandidate(
  reqArtist: string,
  reqTitle: string,
  candArtist: string,
  candTitle: string,
): number {
  if (isUnwantedKnockoff(reqTitle, candTitle, candArtist)) return 0;

  const artistVariant = reqArtist
    .replace(/bishmeezy/gi, 'Bish Meezy')
    .replace(/shortghad/gi, 'Short Ghad')
    .replace(/\b(prod\.?\s*by|produced\s*by)\b.*$/gi, '')
    .replace(/\(.*?\)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const baseReqTitle = reqTitle
    .replace(/\s*\(.*?\)\s*/g, ' ')
    .replace(/\s*\[.*?\]\s*/g, ' ')
    .replace(/\s*—\s*.*$/, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const baseCandTitle = candTitle
    .replace(/\s*\(.*?\)\s*/g, ' ')
    .replace(/\s*\[.*?\]\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const baseCandNorm = normalizeText(baseCandTitle);
  const baseReqNorm = normalizeText(baseReqTitle);
  const slashParts = baseReqTitle
    .split('/')
    .map((p) => normalizeText(p))
    .filter((p) => p.length >= 3);

  const titleScore = Math.max(
    tokenOverlapScore(reqTitle, candTitle),
    tokenOverlapScore(baseReqTitle, candTitle),
    tokenOverlapScore(baseReqTitle, baseCandTitle),
    ...slashParts.map((part) => tokenOverlapScore(part, baseCandTitle)),
    normalizeText(candTitle) === normalizeText(reqTitle) ? 1.25 : 0,
    baseCandNorm === baseReqNorm ? 1.2 : 0,
    slashParts.includes(baseCandNorm) ? 1.15 : 0,
  );

  // Only credit artist appearing in candidate title if it genuinely matches the requested primary artist
  const reqArtistPrimary = normalizeText(
    artistVariant.split(/\b(?:ft\.?|feat\.?|featuring|x)\b|[&,]/i)[0] || artistVariant,
  );
  const candTitleNorm = normalizeText(candTitle);
  const candArtistNorm = normalizeText(candArtist);
  const exactArtistInTitle =
    reqArtistPrimary.length >= 4 && candTitleNorm.includes(reqArtistPrimary);

  const artistScore = Math.max(
    tokenOverlapScore(reqArtist, candArtist),
    tokenOverlapScore(artistVariant, candArtist),
    reqArtistPrimary ? tokenOverlapScore(reqArtistPrimary, candArtist) : 0,
    // Credit compact vs spaced spelling (e.g. "Bishmeezy" vs "Bish Meezy")
    reqArtistPrimary.replace(/\s+/g, '') === candArtistNorm.replace(/\s+/g, '') ? 1.0 : 0,
    exactArtistInTitle && candArtistNorm.length > 0 ? 0.65 : 0,
  );

  const reverseContains =
    artistScore >= 0.9 &&
    baseCandNorm.length >= 4 &&
    baseReqNorm.split(' ').includes(baseCandNorm);
  const effectiveTitleScore = reverseContains ? Math.max(titleScore, 0.7) : titleScore;

  if (effectiveTitleScore < 0.45 || artistScore < 0.45) return 0;

  // Mild preference for clean title matches without extra mashup features
  const exactTitleBonus = baseCandNorm === baseReqNorm ? 0.3 : 0;

  return effectiveTitleScore * 2.2 + artistScore * 1.9 + exactTitleBonus;
}

async function fetchWithTimeout(url: string, timeoutMs = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function querySources(
  queries: string[],
  reqArtist: string,
  reqTitle: string,
): Promise<Array<{ score: number; result: PreviewResult }>> {
  const candidates: Array<{ score: number; result: PreviewResult }> = [];

  await Promise.all(
    queries.map(async (q) => {
      const [dzRes, itRes] = await Promise.allSettled([
        fetchWithTimeout(
          `https://api.deezer.com/search?limit=8&q=${encodeURIComponent(q)}`,
        ).then((r) => (r.ok ? r.json() : null)),
        fetchWithTimeout(
          `https://itunes.apple.com/search?media=music&entity=song&limit=10&term=${encodeURIComponent(q)}`,
        ).then((r) => (r.ok ? r.json() : null)),
      ]);

      if (
        dzRes.status === 'fulfilled' &&
        dzRes.value &&
        typeof dzRes.value === 'object' &&
        'data' in dzRes.value &&
        Array.isArray(dzRes.value.data)
      ) {
        for (const item of dzRes.value.data) {
          if (!item?.preview) continue;
          const mArtist = String(item.artist?.name || '');
          const mTitle = String(item.title || '');
          const score = scoreCandidate(reqArtist, reqTitle, mArtist, mTitle);
          if (score > 0) {
            candidates.push({
              score,
              result: {
                ok: true,
                previewUrl: String(item.preview),
                artworkUrl: String(
                  item.album?.cover_medium || item.album?.cover || '',
                ),
                source: 'deezer',
                matchedTitle: mTitle,
                matchedArtist: mArtist,
                durationSec: 30,
              },
            });
          }
        }
      }

      if (
        itRes.status === 'fulfilled' &&
        itRes.value &&
        typeof itRes.value === 'object' &&
        'results' in itRes.value &&
        Array.isArray(itRes.value.results)
      ) {
        for (const item of itRes.value.results) {
          if (!item?.previewUrl) continue;
          const mArtist = String(item.artistName || '');
          const mTitle = String(item.trackName || '');
          const score = scoreCandidate(reqArtist, reqTitle, mArtist, mTitle);
          if (score > 0) {
            candidates.push({
              score: score + 0.15, // Prefer iTunes non-expiring HTTPS previews when tied
              result: {
                ok: true,
                previewUrl: String(item.previewUrl),
                artworkUrl: String(item.artworkUrl100 || ''),
                source: 'itunes',
                matchedTitle: mTitle,
                matchedArtist: mArtist,
                durationSec: 30,
              },
            });
          }
        }
      }
    }),
  );

  return candidates;
}

export async function resolveMusicPreview(
  artist: string,
  title: string,
): Promise<PreviewResult | { ok: false; error: string }> {
  const cleanArtist = artist
    .replace(/\b(ft\.?|feat\.?)\b.*$/i, '')
    .replace(/\(.*?\)/g, ' ')
    .replace(/&/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const normalizedArtist = cleanArtist
    .replace(/bishmeezy/gi, 'Bish Meezy')
    .replace(/shortghad/gi, 'Short Ghad');
  const cleanTitle = title
    .replace(/\s*\(.*?\)\s*/g, ' ')
    .replace(/\s*\[.*?\]\s*/g, ' ')
    .replace(/\s*—\s*.*$/, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const queries = Array.from(
    new Set([
      `${normalizedArtist} ${cleanTitle}`.trim(),
      `${cleanArtist} ${cleanTitle}`.trim(),
      `${normalizedArtist} ${title}`.trim(),
    ]),
  )
    .filter(Boolean)
    .slice(0, 3);

  // Query the single cleanest term first to avoid rate-limiting iTunes/Deezer
  let candidates = queries.length > 0 ? await querySources([queries[0]], artist, title) : [];

  // Only fire backup query terms if the primary search found no match
  if (candidates.length === 0 && queries.length > 1) {
    candidates = await querySources([queries[1]], artist, title);
  }

  // Fallback: some iTunes catalog artists (e.g. indie riddim producers) match best when queried by artist name
  if (candidates.length === 0 && normalizedArtist.length >= 3) {
    candidates = await querySources([normalizedArtist], artist, title);
  }

  candidates.sort((a, b) => b.score - a.score);

  const unique: PreviewResult[] = [];
  const seenUrls = new Set<string>();
  for (const c of candidates) {
    if (seenUrls.has(c.result.previewUrl)) continue;
    seenUrls.add(c.result.previewUrl);
    unique.push(c.result);
    if (unique.length >= 5) break;
  }

  if (unique.length > 0) {
    const primary = unique[0];
    const fallbackPreviews = unique.slice(1).map((item) => ({
      previewUrl: item.previewUrl,
      artworkUrl: item.artworkUrl,
      source: item.source,
      matchedTitle: item.matchedTitle,
      matchedArtist: item.matchedArtist,
    }));
    return {
      ...primary,
      fallbackPreviews,
    };
  }
  return { ok: false, error: 'No matching audio preview found' };
}

export async function lookupMusicPreviewCached(
  artist: string,
  title: string,
): Promise<PreviewResult | { ok: false; error: string }> {
  const cacheKey = `${artist.toLowerCase()}::${title.toLowerCase()}`;
  const cached = previewCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.payload;
  }

  const payload = await resolveMusicPreview(artist, title);
  if (previewCache.size > 200) {
    previewCache.clear();
  }
  previewCache.set(cacheKey, {
    expiresAt: Date.now() + (payload.ok ? SUCCESS_CACHE_TTL_MS : FAILURE_CACHE_TTL_MS),
    payload,
  });
  return payload;
}

export default async function handler(
  req: { query?: Record<string, string | string[] | undefined>; url?: string },
  res: {
    status: (code: number) => { json: (data: unknown) => void };
    json: (data: unknown) => void;
  },
) {
  let artist = '';
  let title = '';

  if (req.query) {
    artist = String(req.query.artist || '').trim();
    title = String(req.query.title || '').trim();
  } else if (req.url) {
    try {
      const parsedUrl = new URL(req.url, 'http://localhost');
      artist = (parsedUrl.searchParams.get('artist') || '').trim();
      title = (parsedUrl.searchParams.get('title') || '').trim();
    } catch {
      // url parse fallback
    }
  }

  if (!artist || !title) {
    res.status(400).json({ ok: false, error: 'artist and title are required' });
    return;
  }

  try {
    const payload = await lookupMusicPreviewCached(artist, title);
    res.json(payload);
  } catch {
    res.status(502).json({ ok: false, error: 'Music preview lookup failed' });
  }
}
