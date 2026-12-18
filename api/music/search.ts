export interface LiveMusicSearchItem {
  id: string;
  artist: string;
  title: string;
  album: string;
  genre: string;
  previewUrl: string;
  artworkUrl: string;
  durationSec: number;
  source: 'itunes' | 'deezer';
  listenUrl: string;
}

const cache = new Map<
  string,
  { expiresAt: number; items: LiveMusicSearchItem[] }
>();
const CACHE_TTL_MS = 5 * 60 * 1000;

function isSafeHttpsUrl(raw: unknown): raw is string {
  if (typeof raw !== 'string') return false;
  try {
    const parsed = new URL(raw);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function normKey(artist: string, title: string): string {
  return `${artist}::${title}`
    .toLowerCase()
    .replace(/\b(ft\.?|feat\.?|featuring)\b/g, '')
    .replace(/[^a-z0-9:]/g, '')
    .slice(0, 120);
}

async function fetchJsonWithTimeout(url: string, timeoutMs = 5000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const r = await fetch(url, { signal: controller.signal });
    if (!r.ok) return null;
    return await r.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function searchWorldwideMusic(
  rawQuery: string,
): Promise<{ ok: true; query: string; items: LiveMusicSearchItem[] }> {
  const query = rawQuery.replace(/\s+/g, ' ').trim().slice(0, 100);
  if (!query) {
    return { ok: true, query: '', items: [] };
  }

  const cacheKey = query.toLowerCase();
  const cached = cache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return { ok: true, query, items: cached.items };
  }

  const [itData, dzData] = await Promise.all([
    fetchJsonWithTimeout(
      `https://itunes.apple.com/search?media=music&entity=song&limit=25&term=${encodeURIComponent(query)}`,
    ),
    fetchJsonWithTimeout(
      `https://api.deezer.com/search?limit=25&q=${encodeURIComponent(query)}`,
    ),
  ]);

  const items: LiveMusicSearchItem[] = [];
  const seen = new Set<string>();

  const pushItem = (item: LiveMusicSearchItem) => {
    if (!isSafeHttpsUrl(item.previewUrl)) return;
    const key = normKey(item.artist, item.title);
    if (!key || seen.has(key)) return;
    seen.add(key);
    items.push(item);
  };

  // Prefer iTunes CDN URLs first (non-expiring HTTPS previews)
  const itResults = (itData as { results?: Array<Record<string, unknown>> } | null)?.results || [];
  for (const r of itResults) {
    const artist = String(r.artistName || '').trim().slice(0, 90);
    const title = String(r.trackName || '').trim().slice(0, 120);
    const previewUrl = r.previewUrl;
    if (!artist || !title || !isSafeHttpsUrl(previewUrl)) continue;
    const artworkRaw = String(r.artworkUrl100 || '').replace('100x100bb', '300x300bb');
    pushItem({
      id: `live-it-${String(r.trackId || `${artist}-${title}`).replace(/[^a-zA-Z0-9_-]/g, '')}`,
      artist,
      title,
      album: String(r.collectionName || 'Single').trim().slice(0, 100),
      genre: String(r.primaryGenreName || 'Worldwide Music').trim().slice(0, 50),
      previewUrl,
      artworkUrl: isSafeHttpsUrl(artworkRaw) ? artworkRaw : '',
      durationSec: Math.round(Number(r.trackTimeMillis || 30000) / 1000) || 30,
      source: 'itunes',
      listenUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${artist} ${title}`)}`,
    });
  }

  // Merge Deezer results for even wider global & Caribbean/Afrobeats coverage
  const dzResults = (dzData as { data?: Array<Record<string, unknown>> } | null)?.data || [];
  for (const d of dzResults) {
    const artistObj = (d.artist || {}) as { name?: string };
    const albumObj = (d.album || {}) as { title?: string; cover_medium?: string; cover?: string };
    const artist = String(artistObj.name || '').trim().slice(0, 90);
    const title = String(d.title || '').trim().slice(0, 120);
    const previewUrl = d.preview;
    if (!artist || !title || !isSafeHttpsUrl(previewUrl)) continue;
    const artworkRaw = albumObj.cover_medium || albumObj.cover || '';
    pushItem({
      id: `live-dz-${String(d.id || `${artist}-${title}`).replace(/[^a-zA-Z0-9_-]/g, '')}`,
      artist,
      title,
      album: String(albumObj.title || 'Single').trim().slice(0, 100),
      genre: 'Worldwide Music',
      previewUrl,
      artworkUrl: isSafeHttpsUrl(artworkRaw) ? artworkRaw : '',
      durationSec: Number(d.duration || 30) || 30,
      source: 'deezer',
      listenUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${artist} ${title}`)}`,
    });
  }

  const capped = items.slice(0, 30);
  if (cache.size > 120) {
    cache.clear();
  }
  cache.set(cacheKey, { expiresAt: Date.now() + CACHE_TTL_MS, items: capped });

  return { ok: true, query, items: capped };
}

export default async function handler(
  req: { query?: { q?: string } },
  res: {
    status: (code: number) => { json: (data: unknown) => void };
    setHeader?: (k: string, v: string) => void;
  },
) {
  const q = String(req.query?.q || '');
  try {
    const payload = await searchWorldwideMusic(q);
    res.setHeader?.('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    res.status(200).json(payload);
  } catch {
    res.status(502).json({
      ok: false,
      error: 'Worldwide music search is temporarily busy. Please try again.',
      items: [],
    });
  }
}
