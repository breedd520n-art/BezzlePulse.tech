export interface LiveSearchVideoItem {
  id: string;
  videoId: string;
  title: string;
  channelName: string;
  durationLabel: string;
  viewsLabel: string;
  publishedLabel: string;
  posterUrl: string;
  isShort: boolean;
}

const VALID_YT_ID = /^[a-zA-Z0-9_-]{11}$/;

const MODE_DEFAULT_QUERIES: Record<string, string> = {
  all: 'trending music videos dancehall afrobeats hip hop 2026',
  shorts: 'trending music dancehall comedy #shorts',
  dancehall: 'jamaica dancehall reggae official music video 2026',
  afrobeats: 'afrobeats official music video 2026',
  hiphop: 'hip hop r&b official music video 2026',
  music: 'official music video new release',
  movies: 'free full movie official full length',
  cartoons: 'full cartoon episodes animated movie',
  docs: 'full documentary nature history travel',
  live: 'live dj set concert festival dancehall reggae',
  sports: 'sports highlights track field football cricket',
};

const MODE_SUFFIX: Record<string, string> = {
  all: '',
  shorts: ' #shorts',
  dancehall: ' dancehall reggae',
  afrobeats: ' afrobeats',
  hiphop: ' music video',
  music: ' official music video',
  movies: ' full movie',
  cartoons: ' cartoon',
  docs: ' documentary',
  live: ' live performance',
  sports: ' highlights',
};

const cache = new Map<
  string,
  { expiresAt: number; items: LiveSearchVideoItem[] }
>();
const CACHE_TTL_MS = 5 * 60 * 1000;

function readRunsText(obj: unknown): string {
  if (!obj || typeof obj !== 'object') return '';
  const record = obj as { runs?: Array<{ text?: string }>; simpleText?: string };
  if (typeof record.simpleText === 'string') return record.simpleText;
  if (Array.isArray(record.runs)) {
    return record.runs.map((r) => String(r?.text || '')).join('');
  }
  return '';
}

function parseDurationSeconds(label: string): number | null {
  const parts = label.split(':').map((p) => Number(p.trim()));
  if (parts.some((n) => !Number.isFinite(n) || n < 0)) return null;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return null;
}

function extractVideosFromYtData(
  ytData: unknown,
  preferShorts: boolean,
): LiveSearchVideoItem[] {
  const items: LiveSearchVideoItem[] = [];
  const seen = new Set<string>();

  const pickBestThumb = (vr: Record<string, unknown> | undefined, videoId: string): string => {
    const thumbObj = vr?.thumbnail as
      | { thumbnails?: Array<{ url?: string; width?: number }> }
      | undefined;
    const list = Array.isArray(thumbObj?.thumbnails) ? thumbObj.thumbnails : [];
    const sorted = [...list]
      .filter((t) => typeof t?.url === 'string' && t.url.startsWith('https://'))
      .sort((a, b) => Number(b.width || 0) - Number(a.width || 0));
    if (sorted.length > 0 && Number(sorted[0].width || 0) >= 640 && sorted[0].url) {
      return sorted[0].url;
    }
    return `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
  };

  const pushItem = (candidate: LiveSearchVideoItem) => {
    if (!VALID_YT_ID.test(candidate.videoId)) return;
    if (seen.has(candidate.videoId)) return;
    const cleanTitle = candidate.title.trim();
    if (!cleanTitle) return;
    seen.add(candidate.videoId);
    items.push({
      ...candidate,
      title: cleanTitle.slice(0, 140),
      channelName: (candidate.channelName || 'Creator Channel').trim().slice(0, 80),
      posterUrl: candidate.posterUrl || `https://i.ytimg.com/vi/${candidate.videoId}/maxresdefault.jpg`,
    });
  };

  try {
    const root = ytData as {
      contents?: {
        twoColumnSearchResultsRenderer?: {
          primaryContents?: {
            sectionListRenderer?: { contents?: Array<Record<string, unknown>> };
          };
        };
      };
    };
    const sections =
      root?.contents?.twoColumnSearchResultsRenderer?.primaryContents
        ?.sectionListRenderer?.contents || [];

    for (const sec of sections) {
      const sectionRenderer = sec?.itemSectionRenderer as
        | { contents?: Array<Record<string, unknown>> }
        | undefined;
      const list = sectionRenderer?.contents || [];

      for (const entry of list) {
        // Standard Videos (Music Videos, Full Movies, Cartoons, Docs, Live)
        const vr = entry?.videoRenderer as Record<string, unknown> | undefined;
        if (vr && typeof vr.videoId === 'string') {
          const durationLabel =
            readRunsText(vr.lengthText) || (vr.badges ? 'LIVE' : 'VIDEO');
          const secs = parseDurationSeconds(durationLabel);
          const title = readRunsText(vr.title);
          const isShort =
            preferShorts ||
            /#shorts?\b/i.test(title) ||
            (secs !== null && secs > 0 && secs <= 62);
          pushItem({
            id: `yt-live-${vr.videoId}`,
            videoId: vr.videoId,
            title,
            channelName: readRunsText(vr.ownerText) || readRunsText(vr.longBylineText),
            durationLabel: isShort && durationLabel === 'VIDEO' ? 'SHORT' : durationLabel,
            viewsLabel:
              readRunsText(vr.shortViewCountText) ||
              readRunsText(vr.viewCountText) ||
              'Trending',
            publishedLabel: readRunsText(vr.publishedTimeText) || 'YouTube',
            posterUrl: pickBestThumb(vr, vr.videoId),
            isShort,
          });
        }

        // Modern Shorts shelf (gridShelfViewModel -> shortsLockupViewModel)
        const gridShelf = entry?.gridShelfViewModel as
          | { contents?: Array<Record<string, unknown>> }
          | undefined;
        if (gridShelf && Array.isArray(gridShelf.contents)) {
          for (const s of gridShelf.contents) {
            const sl = s?.shortsLockupViewModel as
              | {
                  onTap?: {
                    innertubeCommand?: {
                      reelWatchEndpoint?: { videoId?: string };
                    };
                  };
                  overlayMetadata?: {
                    primaryText?: { content?: string };
                    secondaryText?: { content?: string };
                  };
                }
              | undefined;
            const vid = sl?.onTap?.innertubeCommand?.reelWatchEndpoint?.videoId;
            if (typeof vid === 'string') {
              pushItem({
                id: `yt-short-${vid}`,
                videoId: vid,
                title: String(sl?.overlayMetadata?.primaryText?.content || ''),
                channelName: 'Shorts Creator',
                durationLabel: 'SHORT',
                viewsLabel:
                  String(sl?.overlayMetadata?.secondaryText?.content || '').trim() ||
                  'Short',
                publishedLabel: 'Short',
                posterUrl: '',
                isShort: true,
              });
            }
          }
        }

        // Legacy Shorts shelf (reelShelfRenderer)
        const reelShelf = entry?.reelShelfRenderer as
          | { items?: Array<{ reelItemRenderer?: Record<string, unknown> }> }
          | undefined;
        if (reelShelf && Array.isArray(reelShelf.items)) {
          for (const s of reelShelf.items) {
            const ri = s?.reelItemRenderer;
            if (ri && typeof ri.videoId === 'string') {
              pushItem({
                id: `yt-short-${ri.videoId}`,
                videoId: ri.videoId,
                title: readRunsText(ri.headline),
                channelName: 'Shorts Creator',
                durationLabel: 'SHORT',
                viewsLabel: readRunsText(ri.viewCountText) || 'Short',
                publishedLabel: 'Short',
                posterUrl: '',
                isShort: true,
              });
            }
          }
        }
      }
    }
  } catch {
    // Return whatever valid items were parsed
  }

  return items;
}

export async function searchLiveVideos(
  rawQuery: string,
  rawMode: string,
): Promise<{
  ok: true;
  query: string;
  mode: string;
  items: LiveSearchVideoItem[];
}> {
  const mode = Object.prototype.hasOwnProperty.call(MODE_DEFAULT_QUERIES, rawMode)
    ? rawMode
    : 'all';
  const cleanedInput = rawQuery.replace(/\s+/g, ' ').trim().slice(0, 100);
  const query = cleanedInput
    ? `${cleanedInput}${cleanedInput.toLowerCase().includes('#short') ? '' : MODE_SUFFIX[mode] || ''}`.trim()
    : MODE_DEFAULT_QUERIES[mode];

  const cacheKey = `${mode}::${query.toLowerCase()}`;
  const cached = cache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return { ok: true, query, mode, items: cached.items };
  }

  const targetUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6500);

  try {
    const response = await fetch(targetUrl, {
      signal: controller.signal,
      headers: {
        'User-Agent':
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    });
    if (!response.ok) {
      throw new Error(`Upstream status ${response.status}`);
    }
    const html = await response.text();
    const match = html.match(/var ytInitialData = (\{[\s\S]*?\});<\/script>/);
    if (!match) {
      return { ok: true, query, mode, items: [] };
    }
    const ytData = JSON.parse(match[1]);
    let items = extractVideosFromYtData(ytData, mode === 'shorts');
    if (mode === 'shorts') {
      const onlyShorts = items.filter((v) => v.isShort);
      if (onlyShorts.length > 0) items = onlyShorts;
    }
    const capped = items.slice(0, 32);

    if (cache.size > 120) {
      cache.clear();
    }
    cache.set(cacheKey, { expiresAt: Date.now() + CACHE_TTL_MS, items: capped });

    return { ok: true, query, mode, items: capped };
  } finally {
    clearTimeout(timer);
  }
}

export default async function handler(
  req: { query?: { q?: string; mode?: string } },
  res: {
    status: (code: number) => { json: (data: unknown) => void };
    setHeader?: (k: string, v: string) => void;
  },
) {
  const q = String(req.query?.q || '');
  const mode = String(req.query?.mode || 'all');
  try {
    const payload = await searchLiveVideos(q, mode);
    res.setHeader?.('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    res.status(200).json(payload);
  } catch {
    res.status(502).json({
      ok: false,
      error: 'Live video search is temporarily busy. Please try again.',
      items: [],
    });
  }
}
