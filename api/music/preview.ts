interface PreviewResult {
  ok: true;
  previewUrl: string;
  artworkUrl: string;
  source: 'deezer' | 'itunes';
  matchedTitle: string;
  matchedArtist: string;
  durationSec: number;
}

interface PreviewCacheEntry {
  expiresAt: number;
  payload: PreviewResult | { ok: false; error: string };
}

const previewCache = new Map<string, PreviewCacheEntry>();
const CACHE_TTL_MS = 5 * 60 * 1000;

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

function scoreCandidate(
  reqArtist: string,
  reqTitle: string,
  candArtist: string,
  candTitle: string,
): number {
  const artistVariant = reqArtist
    .replace(/bishmeezy/gi, 'Bish Meezy')
    .replace(/shortghad/gi, 'Short Ghad');
  const baseReqTitle = reqTitle
    .replace(/\s*\(.*?\)\s*/g, ' ')
    .replace(/\s*\[.*?\]\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const titleScore = Math.max(
    tokenOverlapScore(reqTitle, candTitle),
    tokenOverlapScore(baseReqTitle, candTitle),
    normalizeText(candTitle) === normalizeText(reqTitle) ? 1.2 : 0,
    normalizeText(candTitle) === normalizeText(baseReqTitle) ? 1.2 : 0,
  );
  const candTitleNorm = normalizeText(candTitle);
  const reqArtistNorm = normalizeText(reqArtist);
  const artistInCandTitle =
    (reqArtistNorm && candTitleNorm.includes(reqArtistNorm)) ||
    candTitle.toLowerCase().includes('bishmeezy') ||
    candTitle.toLowerCase().includes('bish meezy') ||
    candTitle.toLowerCase().includes('short ghad') ||
    candTitle.toLowerCase().includes('shortghad') ||
    candTitle.toLowerCase().includes('money pallet');

  const artistScore = Math.max(
    tokenOverlapScore(reqArtist, candArtist),
    tokenOverlapScore(artistVariant, candArtist),
    artistInCandTitle ? 0.9 : 0,
  );

  if (titleScore < 0.35 || artistScore < 0.25) return 0;
  return titleScore * 2.2 + artistScore * 1.8;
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

async function resolveMusicPreview(
  artist: string,
  title: string,
): Promise<PreviewResult | { ok: false; error: string }> {
  const cleanArtist = artist
    .replace(/\b(ft\.?|feat\.?)\b.*$/i, '')
    .replace(/&/g, ' ')
    .trim();
  const bishNormalizedArtist = cleanArtist
    .replace(/bishmeezy/gi, 'Bish Meezy')
    .replace(/shortghad/gi, 'Short Ghad');
  const cleanTitle = title
    .replace(/\s*\(.*?\)\s*/g, ' ')
    .replace(/\s*\[.*?\]\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const queries = Array.from(
    new Set([
      `${bishNormalizedArtist} ${cleanTitle}`.trim(),
      `${bishNormalizedArtist} ${title}`.trim(),
      `${cleanArtist} ${cleanTitle}`.trim(),
      `${cleanArtist} ${title}`.trim(),
    ]),
  ).filter(Boolean).slice(0, 3);

  type Candidate = {
    score: number;
    result: PreviewResult;
  };
  const candidates: Candidate[] = [];

  await Promise.all(
    queries.map(async (q) => {
      const [dzRes, itRes] = await Promise.allSettled([
        fetchWithTimeout(
          `https://api.deezer.com/search?limit=6&q=${encodeURIComponent(q)}`,
        ).then((r) => (r.ok ? r.json() : null)),
        fetchWithTimeout(
          `https://itunes.apple.com/search?media=music&entity=song&limit=6&term=${encodeURIComponent(q)}`,
        ).then((r) => (r.ok ? r.json() : null)),
      ]);

      if (dzRes.status === 'fulfilled' && dzRes.value && typeof dzRes.value === 'object' && 'data' in dzRes.value && Array.isArray(dzRes.value.data)) {
        for (const item of dzRes.value.data) {
          if (!item?.preview) continue;
          const mArtist = String(item.artist?.name || '');
          const mTitle = String(item.title || '');
          const score = scoreCandidate(artist, title, mArtist, mTitle);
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

      if (itRes.status === 'fulfilled' && itRes.value && typeof itRes.value === 'object' && 'results' in itRes.value && Array.isArray(itRes.value.results)) {
        for (const item of itRes.value.results) {
          if (!item?.previewUrl) continue;
          const mArtist = String(item.artistName || '');
          const mTitle = String(item.trackName || '');
          const score = scoreCandidate(artist, title, mArtist, mTitle);
          if (score > 0) {
            candidates.push({
              score: score + 0.05,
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

  candidates.sort((a, b) => b.score - a.score);
  if (candidates.length > 0) {
    return candidates[0].result;
  }
  return { ok: false, error: 'No matching audio preview found' };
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

  const cacheKey = `${artist.toLowerCase()}::${title.toLowerCase()}`;
  const cached = previewCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    res.json(cached.payload);
    return;
  }

  try {
    const payload = await resolveMusicPreview(artist, title);
    if (previewCache.size > 200) {
      previewCache.clear();
    }
    previewCache.set(cacheKey, {
      expiresAt: Date.now() + CACHE_TTL_MS,
      payload,
    });
    res.json(payload);
  } catch {
    res.status(502).json({ ok: false, error: 'Music preview lookup failed' });
  }
}
