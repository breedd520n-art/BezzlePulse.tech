import { useEffect, useState } from 'react';

export interface LiveMarketsData {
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

export interface LiveNewsRssItem {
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

export interface LivePresenceData {
  activeUsers: number;
  ogRadioListeners: number;
  activeTabs: Record<string, number>;
  serverTimeIso: string;
  uptimeSec: number;
}

export interface RealtimePulseState {
  markets: LiveMarketsData | null;
  news: LiveNewsRssItem[];
  presence: LivePresenceData;
  isSseConnected: boolean;
  lastSyncedMs: number;
}

export function useRealtimePulse(params: {
  sessionId: string;
  currentTab: string;
  playingOgRadio: boolean;
  trackTitle: string;
  uid: string;
}): RealtimePulseState {
  const [markets, setMarkets] = useState<LiveMarketsData | null>(null);
  const [news, setNews] = useState<LiveNewsRssItem[]>([]);
  const [presence, setPresence] = useState<LivePresenceData>({
    activeUsers: 1,
    ogRadioListeners: params.playingOgRadio ? 1 : 0,
    activeTabs: {},
    serverTimeIso: new Date().toISOString(),
    uptimeSec: 0,
  });
  const [isSseConnected, setIsSseConnected] = useState(false);
  const [lastSyncedMs, setLastSyncedMs] = useState(0);

  // Connect to live SSE stream + initial snapshot hydration
  useEffect(() => {
    let closed = false;
    let source: EventSource | null = null;

    const hydrateSnapshot = async () => {
      try {
        const res = await fetch('/api/realtime/snapshot');
        if (!res.ok) return;
        const data = (await res.json()) as {
          markets?: LiveMarketsData;
          news?: LiveNewsRssItem[];
          presence?: LivePresenceData;
        };
        if (closed) return;
        if (data.markets) setMarkets(data.markets);
        if (Array.isArray(data.news) && data.news.length > 0) setNews(data.news);
        if (data.presence) setPresence(data.presence);
        setLastSyncedMs(Date.now());
      } catch {
        // Ignore transient offline snapshot error
      }
    };

    void hydrateSnapshot();

    if (typeof EventSource !== 'undefined') {
      source = new EventSource('/api/realtime/stream');
      source.onopen = () => {
        if (!closed) setIsSseConnected(true);
      };
      source.addEventListener('pulse', (evt) => {
        if (closed) return;
        try {
          const payload = JSON.parse((evt as MessageEvent<string>).data) as {
            markets?: LiveMarketsData;
            news?: LiveNewsRssItem[];
            presence?: LivePresenceData;
          };
          if (payload.markets) setMarkets(payload.markets);
          if (Array.isArray(payload.news) && payload.news.length > 0) {
            setNews(payload.news);
          }
          if (payload.presence) setPresence(payload.presence);
          setIsSseConnected(true);
          setLastSyncedMs(Date.now());
        } catch {
          // ignore malformed SSE frame
        }
      });
      source.addEventListener('presence', (evt) => {
        if (closed) return;
        try {
          const nextPresence = JSON.parse(
            (evt as MessageEvent<string>).data,
          ) as LivePresenceData;
          setPresence(nextPresence);
          setLastSyncedMs(Date.now());
        } catch {
          // ignore
        }
      });
      source.onerror = () => {
        if (!closed) setIsSseConnected(false);
      };
    }

    return () => {
      closed = true;
      source?.close();
    };
  }, []);

  // Live session heartbeat to keep activeUsers & ogRadioListeners server-authoritative
  useEffect(() => {
    let active = true;
    const sendHeartbeat = async () => {
      try {
        const res = await fetch('/api/realtime/heartbeat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId: params.sessionId,
            currentTab: params.currentTab,
            playingOgRadio: params.playingOgRadio,
            trackTitle: params.trackTitle,
            uid: params.uid,
          }),
        });
        if (!res.ok || !active) return;
        const data = (await res.json()) as { presence?: LivePresenceData };
        if (data.presence && active) {
          setPresence(data.presence);
          setLastSyncedMs(Date.now());
        }
      } catch {
        // ignore heartbeat failure
      }
    };

    void sendHeartbeat();
    const timer = window.setInterval(() => {
      void sendHeartbeat();
    }, 15_000);

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [
    params.sessionId,
    params.currentTab,
    params.playingOgRadio,
    params.trackTitle,
    params.uid,
  ]);

  return {
    markets,
    news,
    presence,
    isSseConnected,
    lastSyncedMs,
  };
}
