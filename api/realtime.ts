import type express from 'express';

export interface LiveMarketsSnapshot {
  btcUsd: number;
  btc24hPct: number;
  ethUsd: number;
  eth24hPct: number;
  solUsd: number;
  sol24hPct: number;
  jmdPerUsd: number;
  eurPerUsd: number;
  gbpPerUsd: number;
  cadPerUsd: number;
  updatedAtIso: string;
  fxDateLabel: string;
  source: string;
}

export interface LiveRssNewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  category: 'Jamaica & Diaspora' | 'Football & Reggae Boyz' | 'World & Markets';
  externalUrl: string;
  imageUrl: string;
  publishedAtMs: number;
  publishedAtLabel: string;
}

export interface LivePresenceSnapshot {
  activeUsers: number;
  ogRadioListeners: number;
  activeTabs: Record<string, number>;
  serverTimeIso: string;
  uptimeSec: number;
}

export interface RealtimePulsePayload {
  markets: LiveMarketsSnapshot;
  news: LiveRssNewsItem[];
  presence: LivePresenceSnapshot;
}

interface SessionPresenceEntry {
  sessionId: string;
  currentTab: string;
  playingOgRadio: boolean;
  trackTitle: string;
  uid: string;
  lastSeenMs: number;
}

const SESSION_TTL_MS = 45_000;
const MARKETS_TTL_MS = 45_000;
const NEWS_TTL_MS = 120_000;

const activeSessions = new Map<string, SessionPresenceEntry>();
const sseClients = new Set<express.Response>();

let cachedMarkets: LiveMarketsSnapshot = {
  btcUsd: 0,
  btc24hPct: 0,
  ethUsd: 0,
  eth24hPct: 0,
  solUsd: 0,
  sol24hPct: 0,
  jmdPerUsd: 159.06,
  eurPerUsd: 0.92,
  gbpPerUsd: 0.79,
  cadPerUsd: 1.43,
  updatedAtIso: new Date().toISOString(),
  fxDateLabel: '',
  source: 'Live API Sync Pending',
};
let lastMarketsFetchMs = 0;
let marketsFetchPromise: Promise<LiveMarketsSnapshot> | null = null;

let cachedNews: LiveRssNewsItem[] = [];
let lastNewsFetchMs = 0;
let newsFetchPromise: Promise<LiveRssNewsItem[]> | null = null;

function pruneExpiredSessions(nowMs = Date.now()): void {
  for (const [id, entry] of activeSessions.entries()) {
    if (nowMs - entry.lastSeenMs > SESSION_TTL_MS) {
      activeSessions.delete(id);
    }
  }
}

export function getPresenceSnapshot(): LivePresenceSnapshot {
  pruneExpiredSessions();
  const activeTabs: Record<string, number> = {};
  let ogRadioListeners = 0;

  for (const entry of activeSessions.values()) {
    const tab = entry.currentTab || 'scenes';
    activeTabs[tab] = (activeTabs[tab] || 0) + 1;
    if (entry.playingOgRadio) {
      ogRadioListeners += 1;
    }
  }

  // Ensure SSE connections are counted if a client hasn't sent its first heartbeat yet
  const activeUsers = Math.max(activeSessions.size, sseClients.size, 1);

  return {
    activeUsers,
    ogRadioListeners,
    activeTabs,
    serverTimeIso: new Date().toISOString(),
    uptimeSec: Math.round(process.uptime()),
  };
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&#39;|&apos;/g, "'")
    .replace(/&#8217;|&#8216;/g, "'")
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&#8211;|&#8212;/g, '—')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractXmlTag(block: string, tag: string): string {
  const re = new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const match = block.match(re);
  return match ? decodeHtmlEntities(match[1]) : '';
}

function extractRssImage(block: string, fallbackUrl: string): string {
  const mediaMatch = block.match(/<(?:media:content|enclosure)[^>]+url=["']([^"']+)["']/i);
  if (mediaMatch && /^https?:\/\//i.test(mediaMatch[1])) {
    return mediaMatch[1];
  }
  const imgTag = block.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (imgTag && /^https?:\/\//i.test(imgTag[1])) {
    return imgTag[1];
  }
  return fallbackUrl;
}

function formatRelativeTime(ms: number): string {
  const diffSec = Math.max(1, Math.floor((Date.now() - ms) / 1000));
  if (diffSec < 60) return 'Just now · Live RSS';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago · Live RSS`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago · Live RSS`;
  return `${Math.floor(diffHr / 24)}d ago · Live RSS`;
}

export async function fetchLiveMarkets(force = false): Promise<LiveMarketsSnapshot> {
  const now = Date.now();
  if (!force && cachedMarkets.btcUsd > 0 && now - lastMarketsFetchMs < MARKETS_TTL_MS) {
    return cachedMarkets;
  }
  if (marketsFetchPromise) return marketsFetchPromise;

  marketsFetchPromise = (async () => {
    try {
      const [cgRes, fxRes] = await Promise.allSettled([
        fetch(
          'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd&include_24hr_change=true',
          { signal: AbortSignal.timeout(6000) },
        ),
        fetch('https://open.er-api.com/v6/latest/USD', {
          signal: AbortSignal.timeout(6000),
        }),
      ]);

      const next: LiveMarketsSnapshot = {
        ...cachedMarkets,
        updatedAtIso: new Date().toISOString(),
      };
      const sources: string[] = [];

      if (cgRes.status === 'fulfilled' && cgRes.value.ok) {
        const cg = (await cgRes.value.json()) as {
          bitcoin?: { usd?: number; usd_24h_change?: number };
          ethereum?: { usd?: number; usd_24h_change?: number };
          solana?: { usd?: number; usd_24h_change?: number };
        };
        if (typeof cg.bitcoin?.usd === 'number') {
          next.btcUsd = cg.bitcoin.usd;
          next.btc24hPct = Number((cg.bitcoin.usd_24h_change || 0).toFixed(2));
        }
        if (typeof cg.ethereum?.usd === 'number') {
          next.ethUsd = cg.ethereum.usd;
          next.eth24hPct = Number((cg.ethereum.usd_24h_change || 0).toFixed(2));
        }
        if (typeof cg.solana?.usd === 'number') {
          next.solUsd = cg.solana.usd;
          next.sol24hPct = Number((cg.solana.usd_24h_change || 0).toFixed(2));
        }
        sources.push('CoinGecko');
      }

      if (fxRes.status === 'fulfilled' && fxRes.value.ok) {
        const fx = (await fxRes.value.json()) as {
          rates?: Record<string, number>;
          time_last_update_utc?: string;
        };
        if (typeof fx.rates?.JMD === 'number') {
          next.jmdPerUsd = Number(fx.rates.JMD.toFixed(2));
        }
        if (typeof fx.rates?.EUR === 'number') {
          next.eurPerUsd = Number(fx.rates.EUR.toFixed(3));
        }
        if (typeof fx.rates?.GBP === 'number') {
          next.gbpPerUsd = Number(fx.rates.GBP.toFixed(3));
        }
        if (typeof fx.rates?.CAD === 'number') {
          next.cadPerUsd = Number(fx.rates.CAD.toFixed(3));
        }
        next.fxDateLabel = fx.time_last_update_utc || '';
        sources.push('OpenExchangeRates');
      }

      if (sources.length > 0) {
        next.source = sources.join(' + ');
      }
      cachedMarkets = next;
      lastMarketsFetchMs = Date.now();
      return cachedMarkets;
    } finally {
      marketsFetchPromise = null;
    }
  })();

  return marketsFetchPromise;
}

const RSS_FEED_SPECS: Array<{
  url: string;
  source: string;
  category: LiveRssNewsItem['category'];
  fallbackImage: string;
}> = [
  {
    url: 'https://www.jamaicaobserver.com/feed/',
    source: 'Jamaica Observer',
    category: 'Jamaica & Diaspora',
    fallbackImage: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1000&q=80',
  },
  {
    url: 'https://www.jamaicaobserver.com/category/sports/feed/',
    source: 'Jamaica Observer Sports',
    category: 'Football & Reggae Boyz',
    fallbackImage: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1000&q=80',
  },
  {
    url: 'https://jamaica-gleaner.com/feed/news.xml',
    source: 'Jamaica Gleaner',
    category: 'Jamaica & Diaspora',
    fallbackImage: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80',
  },
  {
    url: 'https://jamaica.loopnews.com/rss.xml',
    source: 'Loop Jamaica',
    category: 'Jamaica & Diaspora',
    fallbackImage: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1000&q=80',
  },
  {
    url: 'https://feeds.bbci.co.uk/news/world/latin_america/rss.xml',
    source: 'BBC Americas & Caribbean',
    category: 'World & Markets',
    fallbackImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80',
  },
  {
    url: 'https://feeds.bbci.co.uk/news/world/rss.xml',
    source: 'BBC World News',
    category: 'World & Markets',
    fallbackImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80',
  },
  {
    url: 'https://feeds.bbci.co.uk/news/technology/rss.xml',
    source: 'BBC Technology & AI',
    category: 'World & Markets',
    fallbackImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
  },
  {
    url: 'https://techcrunch.com/feed/',
    source: 'TechCrunch · Silicon Valley',
    category: 'World & Markets',
    fallbackImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=80',
  },
  {
    url: 'https://www.space.com/feeds/all',
    source: 'Space.com · SpaceX & Orbit',
    category: 'World & Markets',
    fallbackImage: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1000&q=80',
  },
];

export async function fetchLiveNewsRss(force = false): Promise<LiveRssNewsItem[]> {
  const now = Date.now();
  if (!force && cachedNews.length > 0 && now - lastNewsFetchMs < NEWS_TTL_MS) {
    return cachedNews.map((item) => ({
      ...item,
      publishedAtLabel: formatRelativeTime(item.publishedAtMs),
    }));
  }
  if (newsFetchPromise) return newsFetchPromise;

  newsFetchPromise = (async () => {
    try {
      const settled = await Promise.allSettled(
        RSS_FEED_SPECS.map(async (spec) => {
          const res = await fetch(spec.url, {
            headers: { 'User-Agent': 'BezzlePulseRealtime/1.0' },
            signal: AbortSignal.timeout(7000),
          });
          if (!res.ok) return [] as LiveRssNewsItem[];
          const xml = await res.text();
          const itemMatches = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)].slice(0, 6);
          const out: LiveRssNewsItem[] = [];

          for (const match of itemMatches) {
            const block = match[1];
            const title = extractXmlTag(block, 'title');
            const link = extractXmlTag(block, 'link');
            const desc = extractXmlTag(block, 'description');
            const pubDateRaw = extractXmlTag(block, 'pubDate');
            if (!title || !link) continue;

            const parsedMs = pubDateRaw ? Date.parse(pubDateRaw) : Date.now();
            const publishedAtMs = Number.isFinite(parsedMs) ? parsedMs : Date.now();
            const idSlug = `${spec.source}_${link}`.replace(/[^a-zA-Z0-9]/g, '').slice(-36);

            out.push({
              id: `rss_${idSlug}`,
              title: title.slice(0, 160),
              summary: (desc || `Live headline from ${spec.source}`).slice(0, 260),
              source: `${spec.source} · Live RSS`,
              category: spec.category,
              externalUrl: link,
              imageUrl: extractRssImage(block, spec.fallbackImage),
              publishedAtMs,
              publishedAtLabel: formatRelativeTime(publishedAtMs),
            });
          }
          return out;
        }),
      );

      const merged: LiveRssNewsItem[] = [];
      const seenLinks = new Set<string>();
      for (const r of settled) {
        if (r.status === 'fulfilled') {
          for (const item of r.value) {
            if (!seenLinks.has(item.externalUrl)) {
              seenLinks.add(item.externalUrl);
              merged.push(item);
            }
          }
        }
      }

      merged.sort((a, b) => b.publishedAtMs - a.publishedAtMs);
      if (merged.length > 0) {
        cachedNews = merged.slice(0, 42);
        lastNewsFetchMs = Date.now();
      }
      return cachedNews;
    } finally {
      newsFetchPromise = null;
    }
  })();

  return newsFetchPromise;
}

export interface WeatherCitySnapshot {
  name: string;
  region: string;
  tempC: number;
  tempF: number;
  humidityPct: number;
  windKmh: number;
  weatherCode: number;
  condition: string;
  isDay: boolean;
}

const WORLD_WEATHER_HUBS: Array<{
  name: string;
  region: string;
  lat: number;
  lon: number;
}> = [
  { name: 'Kingston', region: 'Jamaica', lat: 17.997, lon: -76.794 },
  { name: 'Silicon Valley', region: 'CA, USA', lat: 37.338, lon: -121.886 },
  { name: 'New York', region: 'NY, USA', lat: 40.713, lon: -74.006 },
  { name: 'Miami', region: 'FL, USA', lat: 25.762, lon: -80.192 },
  { name: 'Toronto', region: 'Canada', lat: 43.653, lon: -79.383 },
  { name: 'London', region: 'UK', lat: 51.507, lon: -0.128 },
  { name: 'Accra', region: 'Ghana', lat: 5.604, lon: -0.187 },
  { name: 'Tokyo', region: 'Japan', lat: 35.676, lon: 139.65 },
];

const WEATHER_TTL_MS = 10 * 60_000;
let cachedGlobalWeather: WeatherCitySnapshot[] = [];
let lastWeatherFetchMs = 0;

function decodeWmoCode(code: number): string {
  if (code === 0) return 'Clear Sky';
  if (code === 1 || code === 2) return 'Partly Cloudy';
  if (code === 3) return 'Overcast';
  if (code === 45 || code === 48) return 'Foggy';
  if (code >= 51 && code <= 57) return 'Light Drizzle';
  if (code >= 61 && code <= 65) return 'Rain';
  if (code >= 66 && code <= 67) return 'Freezing Rain';
  if (code >= 71 && code <= 77) return 'Snow';
  if (code >= 80 && code <= 82) return 'Rain Showers';
  if (code >= 85 && code <= 86) return 'Snow Showers';
  if (code >= 95) return 'Thunderstorm';
  return 'Fair';
}

async function fetchGlobalWeather(
  cities: Array<{ name: string; region: string; lat: number; lon: number }>,
  bypassCache = false,
): Promise<WeatherCitySnapshot[]> {
  if (cities.length === 0) return [];
  const now = Date.now();
  if (!bypassCache && cachedGlobalWeather.length > 0 && now - lastWeatherFetchMs < WEATHER_TTL_MS) {
    return cachedGlobalWeather;
  }

  const results = await Promise.allSettled(
    cities.map(async (city) => {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code,is_day&timezone=auto`;
      const res = await fetch(url, { signal: AbortSignal.timeout(6000) });
      if (!res.ok) throw new Error('Weather unavailable');
      const data = (await res.json()) as {
        current?: {
          temperature_2m?: number;
          relative_humidity_2m?: number;
          wind_speed_10m?: number;
          weather_code?: number;
          is_day?: number;
        };
      };
      const cur = data.current;
      if (!cur || typeof cur.temperature_2m !== 'number') throw new Error('Missing temp');
      const tempC = Math.round(cur.temperature_2m);
      const tempF = Math.round((cur.temperature_2m * 9) / 5 + 32);
      const code = Number(cur.weather_code ?? 0);
      return {
        name: city.name,
        region: city.region,
        tempC,
        tempF,
        humidityPct: Math.round(cur.relative_humidity_2m ?? 0),
        windKmh: Math.round(cur.wind_speed_10m ?? 0),
        weatherCode: code,
        condition: decodeWmoCode(code),
        isDay: cur.is_day !== 0,
      } satisfies WeatherCitySnapshot;
    }),
  );

  const valid = results
    .filter((r): r is PromiseFulfilledResult<WeatherCitySnapshot> => r.status === 'fulfilled')
    .map((r) => r.value);

  if (!bypassCache && valid.length > 0) {
    cachedGlobalWeather = valid;
    lastWeatherFetchMs = now;
  }
  return valid;
}

export async function getRealtimePulseSnapshot(): Promise<RealtimePulsePayload> {
  const [markets, news] = await Promise.all([
    fetchLiveMarkets(false),
    fetchLiveNewsRss(false),
  ]);
  return {
    markets,
    news,
    presence: getPresenceSnapshot(),
  };
}

function broadcastSseFrame(eventName: string, payload: unknown): void {
  const dataStr = `event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`;
  for (const res of sseClients) {
    try {
      res.write(dataStr);
    } catch {
      sseClients.delete(res);
    }
  }
}

export function registerRealtimeRoutes(app: express.Express): void {
  app.get('/api/realtime/markets', async (_req, res) => {
    try {
      const markets = await fetchLiveMarkets(false);
      res.setHeader('Cache-Control', 'no-store');
      res.json({ ok: true, markets });
    } catch {
      res.status(502).json({ ok: false, markets: cachedMarkets });
    }
  });

  app.get('/api/realtime/news', async (req, res) => {
    try {
      const force = req.query.force === '1' || req.query.force === 'true';
      const news = await fetchLiveNewsRss(force);
      res.setHeader('Cache-Control', 'no-store');
      res.json({ ok: true, items: news, fetchedAtIso: new Date().toISOString() });
    } catch {
      res.status(502).json({ ok: false, items: cachedNews, fetchedAtIso: new Date().toISOString() });
    }
  });

  app.get('/api/realtime/whn', async (req, res) => {
    try {
      const force = req.query.force === '1' || req.query.force === 'true';
      const news = await fetchLiveNewsRss(force);
      const classified = news.map((item) => {
        const text = `${item.title} ${item.summary} ${item.source}`.toLowerCase();
        let whnCat: 'news' | 'accident' | 'event' | 'upcoming' | 'diaspora' = 'news';
        if (/(accident|crash|fire|shooting|killed|police|hurricane|flood|storm|collision|emergency)/.test(text)) {
          whnCat = 'accident';
        } else if (/(upcoming|tickets|scheduled|coming up|lineup|save the date|2027)/.test(text)) {
          whnCat = 'upcoming';
        } else if (/(event|concert|festival|party|sumfest|carnival|stage show|live music)/.test(text)) {
          whnCat = 'event';
        } else if (/(diaspora|miami|new york|london|toronto|brooklyn|uk|caribbean)/.test(text)) {
          whnCat = 'diaspora';
        }
        return {
          ...item,
          whnCat,
        };
      });
      res.setHeader('Cache-Control', 'no-store');
      res.json({
        ok: true,
        fetchedAtIso: new Date().toISOString(),
        items: classified,
      });
    } catch {
      res.status(502).json({
        ok: false,
        fetchedAtIso: new Date().toISOString(),
        items: cachedNews.map((item) => ({ ...item, whnCat: 'news' as const })),
      });
    }
  });

  app.get('/api/realtime/weather', async (req, res) => {
    try {
      const cityQuery = String(req.query.city || '').trim();
      const cities = cityQuery
        ? await (async () => {
            const geoRes = await fetch(
              `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityQuery)}&count=1&language=en&format=json`,
              { signal: AbortSignal.timeout(5000) },
            );
            if (!geoRes.ok) return [];
            const geo = (await geoRes.json()) as {
              results?: Array<{
                name: string;
                country?: string;
                latitude: number;
                longitude: number;
              }>;
            };
            const first = geo.results?.[0];
            if (!first) return [];
            return [
              {
                name: first.name,
                region: first.country || 'Global',
                lat: first.latitude,
                lon: first.longitude,
              },
            ];
          })()
        : WORLD_WEATHER_HUBS;

      const weatherItems = await fetchGlobalWeather(cities, Boolean(cityQuery));
      res.setHeader('Cache-Control', 'public, max-age=300');
      res.json({ ok: true, updatedAtIso: new Date().toISOString(), items: weatherItems });
    } catch {
      res.status(502).json({ ok: false, items: cachedGlobalWeather });
    }
  });

  app.get('/api/realtime/snapshot', async (_req, res) => {
    try {
      const payload = await getRealtimePulseSnapshot();
      res.setHeader('Cache-Control', 'no-store');
      res.json({ ok: true, ...payload });
    } catch {
      res.status(500).json({
        ok: false,
        markets: cachedMarkets,
        news: cachedNews,
        presence: getPresenceSnapshot(),
      });
    }
  });

  app.post('/api/realtime/heartbeat', (req, res) => {
    const body = (req.body || {}) as {
      sessionId?: string;
      currentTab?: string;
      playingOgRadio?: boolean;
      trackTitle?: string;
      uid?: string;
    };
    const rawId = String(body.sessionId || '').trim();
    const sessionId = /^[a-zA-Z0-9_-]{4,64}$/.test(rawId)
      ? rawId
      : `sess_${Date.now().toString(36)}`;

    const prev = activeSessions.get(sessionId);
    const nextEntry: SessionPresenceEntry = {
      sessionId,
      currentTab: String(body.currentTab || 'scenes').slice(0, 32),
      playingOgRadio: Boolean(body.playingOgRadio),
      trackTitle: String(body.trackTitle || '').slice(0, 120),
      uid: String(body.uid || 'guest').slice(0, 64),
      lastSeenMs: Date.now(),
    };
    activeSessions.set(sessionId, nextEntry);

    const presence = getPresenceSnapshot();
    if (
      !prev ||
      prev.playingOgRadio !== nextEntry.playingOgRadio ||
      prev.currentTab !== nextEntry.currentTab
    ) {
      broadcastSseFrame('presence', presence);
    }

    res.json({ ok: true, presence });
  });

  app.get('/api/realtime/stream', async (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    sseClients.add(res);

    try {
      const initial = await getRealtimePulseSnapshot();
      res.write(`event: pulse\ndata: ${JSON.stringify(initial)}\n\n`);
    } catch {
      res.write(
        `event: presence\ndata: ${JSON.stringify(getPresenceSnapshot())}\n\n`,
      );
    }

    const pingInterval = setInterval(async () => {
      try {
        const snapshot = await getRealtimePulseSnapshot();
        res.write(`event: pulse\ndata: ${JSON.stringify(snapshot)}\n\n`);
      } catch {
        // ignore transient frame error
      }
    }, 30_000);

    req.on('close', () => {
      clearInterval(pingInterval);
      sseClients.delete(res);
      broadcastSseFrame('presence', getPresenceSnapshot());
    });
  });
}
