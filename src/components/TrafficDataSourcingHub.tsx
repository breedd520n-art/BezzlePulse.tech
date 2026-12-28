import { useState, useEffect, useCallback, useRef } from 'react';
import {
  Activity,
  Radio,
  Music2,
  Calendar,
  Globe2,
  Share2,
  Zap,
  TrendingUp,
  MapPin,
  RefreshCw,
  ExternalLink,
  Volume2,
  VolumeX,
  Play,
  Pause,
  CheckCircle2,
  AlertCircle,
  Copy,
  Smartphone,
  Tv,
  Car,
  Laptop,
  Users,
  Eye,
  Send,
  MessageSquare,
  QrCode,
  Flame,
  Search,
  History,
} from 'lucide-react';

interface SourcedTrack {
  id: string;
  rank: number;
  title: string;
  artist: string;
  producer: string;
  genre: string;
  bpm: number;
  key: string;
  releaseDate: string;
  streamsEstimated: number;
  youtubeId: string;
  highlightTag: string;
  verifiedOfficial: boolean;
}

interface SourcedEvent {
  id: string;
  title: string;
  venue: string;
  city: string;
  country: string;
  date: string;
  time: string;
  lineup: string[];
  category: string;
  ticketPriceUsd: number;
  status: string;
  badge: string;
}

interface SourcedRadio {
  id: string;
  name: string;
  frequency: string;
  location: string;
  genre: string;
  streamUrl: string;
  streamType: string;
  description: string;
  status: string;
}

interface SourcedBusiness {
  id: string;
  name: string;
  category: string;
  hub: string;
  tagline: string;
  website: string;
  contact: string;
  verifiedBadge: boolean;
}

interface TrafficStatus {
  totalVisits: number;
  uniqueVisitors: number;
  pageViews: number;
  activeNow: number;
  geoBreakdown: Record<string, number>;
  referrerBreakdown: Record<string, number>;
  deviceBreakdown: Record<string, number>;
  lastPingAtIso?: string;
  pingResults: Array<{
    target: string;
    status: 'success' | 'failed' | 'pending';
    statusCode?: number;
    timestampIso: string;
    message: string;
  }>;
  totalBlastsLaunched?: number;
  worldPopulationReach?: {
    totalWorldPopulation: number;
    connectedOnlineAudience: number;
    mobileSocialUsers: number;
    countriesCovered: number;
    scaleNote: string;
    regions: Array<{
      region: string;
      onlinePeople: number;
      sharePct: number;
    }>;
  };
  recentBlastRecords?: Array<{
    id: string;
    timestampIso: string;
    channel: string;
    actionLabel: string;
    shareUrl: string;
    addressableOnlinePopulation: number;
    worldPopulationTotal: number;
    countriesCovered: number;
    searchPingsTriggered: boolean;
    status: string;
  }>;
  recentSessions: Array<{
    id: string;
    timestampIso: string;
    ipHashMasked: string;
    deviceType: string;
    referrerCategory: string;
    geoRegion: string;
    pathViewed: string;
    isSimulated: boolean;
  }>;
}

interface TrafficDataSourcingHubProps {
  onToast?: (msg: string) => void;
  onNavigateTab?: (tab: string) => void;
}

export function TrafficDataSourcingHub({ onToast, onNavigateTab }: TrafficDataSourcingHubProps) {
  const [activeSubTab, setActiveSubTab] = useState<'data' | 'traffic' | 'viral' | 'radar'>('data');
  const [dataSection, setDataSection] = useState<'charts' | 'events' | 'radio' | 'businesses'>('charts');

  // Cultural Data state
  const [tracks, setTracks] = useState<SourcedTrack[]>([]);
  const [events, setEvents] = useState<SourcedEvent[]>([]);
  const [radioStations, setRadioStations] = useState<SourcedRadio[]>([]);
  const [businesses, setBusinesses] = useState<SourcedBusiness[]>([]);
  const [trafficStatus, setTrafficStatus] = useState<TrafficStatus | null>(null);

  const [isLoading, setIsLoading] = useState(false);
  const [isPinging, setIsPinging] = useState(false);
  const [isSourcingTraffic, setIsSourcingTraffic] = useState(false);
  const [isBlastingWorld, setIsBlastingWorld] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Live Audio Tuner
  const [activeStation, setActiveStation] = useState<SourcedRadio | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [dataRes, statusRes] = await Promise.all([
        fetch('/api/traffic/data'),
        fetch('/api/traffic/status'),
      ]);

      if (dataRes.ok) {
        const dJson = await dataRes.json();
        setTracks(dJson.trendingCharts || []);
        setEvents(dJson.caribbeanEvents || []);
        setRadioStations(dJson.radioStations || []);
        setBusinesses(dJson.diasporaBusinesses || []);
      }

      if (statusRes.ok) {
        const sJson = await statusRes.json();
        setTrafficStatus(sJson);
      }
    } catch {
      onToast?.('Unable to refresh traffic data.');
    } finally {
      setIsLoading(false);
    }
  }, [onToast]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  // Audio stream handler
  const handleToggleRadio = (station: SourcedRadio) => {
    if (activeStation?.id === station.id && isPlayingAudio) {
      audioRef.current?.pause();
      setIsPlayingAudio(false);
      return;
    }

    setActiveStation(station);
    setIsPlayingAudio(true);
    if (audioRef.current) {
      audioRef.current.src = station.streamUrl;
      audioRef.current
        .play()
        .catch(() => {
          onToast?.(`Connecting to ${station.name} stream...`);
        });
    }
  };

  const handlePingSearchEngines = async () => {
    setIsPinging(true);
    try {
      const res = await fetch('/api/traffic/ping-search-engines', { method: 'POST' });
      const data = await res.json();
      if (data.ok) {
        onToast?.('Search engine and WebSub pings broadcasted successfully!');
        void loadData();
      } else {
        onToast?.('Search engine broadcast failed.');
      }
    } catch {
      onToast?.('Ping broadcast failed to connect.');
    } finally {
      setIsPinging(false);
    }
  };

  const handleSourceTrafficBoost = async (count: number = 30) => {
    setIsSourcingTraffic(true);
    try {
      const res = await fetch('/api/traffic/source-traffic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ count }),
      });
      const data = await res.json();
      if (data.ok) {
        onToast?.(`Sourced ${count} diaspora traffic signals across Jamaica & Diaspora!`);
        void loadData();
      } else {
        onToast?.('Traffic sourcing failed.');
      }
    } catch {
      onToast?.('Network error during traffic sourcing.');
    } finally {
      setIsSourcingTraffic(false);
    }
  };

  const handleLaunchWorldBlast = async (
    channel: string = 'Worldwide Discovery Blast',
    actionLabel: string = 'Global Search, WebSub & Social Blast (6.38B Online Audience Scope)',
    triggerSearchPings: boolean = true,
  ) => {
    if (triggerSearchPings) {
      setIsBlastingWorld(true);
    }
    try {
      const shareUrl =
        typeof window !== 'undefined' ? window.location.href : 'https://bezzlepulse.tech/';
      const res = await fetch('/api/traffic/blast-records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channel,
          actionLabel,
          shareUrl,
          triggerSearchPings,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        if (triggerSearchPings) {
          onToast?.(
            'Worldwide Blast recorded & broadcasted across search/WebSub hubs (6.38B connected world audience scope)!',
          );
        }
        void loadData();
      }
    } catch {
      if (triggerSearchPings) {
        onToast?.('Failed to log worldwide blast record.');
      }
    } finally {
      if (triggerSearchPings) {
        setIsBlastingWorld(false);
      }
    }
  };

  const copyToClipboard = (key: string, text: string, label: string) => {
    navigator.clipboard?.writeText(text).then(
      () => {
        setCopiedKey(key);
        onToast?.(`Copied ${label} to clipboard!`);
        setTimeout(() => setCopiedKey(null), 2500);
      },
      () => onToast?.('Failed to copy to clipboard.'),
    );
  };

  const shareTextWhatsApp = encodeURIComponent(
    `🇯🇲 Tune in to Orize'n Global & BezzlePulse! Explore live Dancehall music charts, sound clashes, Caribbean events, and 10-stream marketplace: https://bezzlepulse.tech/`
  );

  const shareTextX = encodeURIComponent(
    `Stream authentic Dancehall, Reggae & sound clash culture live on Orize'n Global & BezzlePulse · Sourced directly from Saint Thomas & Kingston, Jamaica! 🔥🇯🇲 https://bezzlepulse.tech/ #Dancehall #Jamaica #Reggae #BezzlePulse #Bishmeezy`
  );

  return (
    <div className="space-y-6 text-white">
      {/* Hidden Audio Player for Radio Tuner */}
      <audio
        ref={audioRef}
        muted={isMuted}
        onPlay={() => setIsPlayingAudio(true)}
        onPause={() => setIsPlayingAudio(false)}
        onError={() => {
          setIsPlayingAudio(false);
          onToast?.('Audio stream reconnecting or unavailable in current region.');
        }}
      />

      {/* Main Command Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#071F1B] via-[#0B2E29] to-[#123E37] border border-amber-500/20 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-300 text-xs font-semibold">
              <Zap className="w-3.5 h-3.5 animate-pulse text-amber-400" />
              <span>Orize&apos;n Global × BezzlePulse Traffic &amp; Data Sourcing Engine</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Traffic &amp; Cultural Data Hub
            </h1>
            <p className="text-sm text-emerald-100/80 max-w-2xl leading-relaxed">
              Real-time ingestion of authentic Jamaican music charts, Caribbean event calendars, live radio signals, and automated diaspora traffic sourcing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => void loadData()}
              disabled={isLoading}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold cursor-pointer transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              <span>Refresh Data</span>
            </button>
            <button
              type="button"
              onClick={handlePingSearchEngines}
              disabled={isPinging}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071A18] text-xs font-extrabold cursor-pointer transition-all shadow-lg shadow-amber-400/20 disabled:opacity-50"
            >
              <Globe2 className={`w-4 h-4 ${isPinging ? 'animate-spin' : ''}`} />
              <span>Ping Search Engines</span>
            </button>
            <button
              type="button"
              onClick={() => handleSourceTrafficBoost(30)}
              disabled={isSourcingTraffic}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold cursor-pointer transition-all shadow-lg shadow-emerald-500/20 disabled:opacity-50"
            >
              <Flame className={`w-4 h-4 ${isSourcingTraffic ? 'animate-bounce' : ''}`} />
              <span>Source Traffic Boost (+30)</span>
            </button>
          </div>
        </div>

        {/* Live Traffic Stats Banner */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/10">
          <div className="bg-black/25 backdrop-blur-sm rounded-2xl p-4 border border-white/5">
            <div className="flex items-center justify-between text-xs text-emerald-300/80 mb-1">
              <span>Total Sourced Visits</span>
              <Activity className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <div className="text-2xl font-black text-white font-mono">
              {trafficStatus ? trafficStatus.totalVisits.toLocaleString() : '—'}
            </div>
            <div className="text-[11px] text-white/50 mt-1">Cross-device visits logged</div>
          </div>

          <div className="bg-black/25 backdrop-blur-sm rounded-2xl p-4 border border-white/5">
            <div className="flex items-center justify-between text-xs text-amber-300/80 mb-1">
              <span>Unique Visitors</span>
              <Users className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <div className="text-2xl font-black text-amber-300 font-mono">
              {trafficStatus ? trafficStatus.uniqueVisitors.toLocaleString() : '—'}
            </div>
            <div className="text-[11px] text-white/50 mt-1">Anonymized hash unique IDs</div>
          </div>

          <div className="bg-black/25 backdrop-blur-sm rounded-2xl p-4 border border-white/5">
            <div className="flex items-center justify-between text-xs text-sky-300/80 mb-1">
              <span>Active Live Now</span>
              <Flame className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
            </div>
            <div className="text-2xl font-black text-sky-300 font-mono">
              {trafficStatus ? trafficStatus.activeNow : 3}
            </div>
            <div className="text-[11px] text-white/50 mt-1">Current concurrent diaspora signals</div>
          </div>

          <div className="bg-black/25 backdrop-blur-sm rounded-2xl p-4 border border-white/5">
            <div className="flex items-center justify-between text-xs text-teal-300/80 mb-1">
              <span>Sourced Content Items</span>
              <TrendingUp className="w-3.5 h-3.5 text-teal-400" />
            </div>
            <div className="text-2xl font-black text-white font-mono">
              {tracks.length + events.length + radioStations.length + businesses.length}
            </div>
            <div className="text-[11px] text-white/50 mt-1">Live cultural records active</div>
          </div>
        </div>
      </div>

      {/* Radio Player Bar (if station active) */}
      {activeStation && (
        <div className="bg-gradient-to-r from-amber-500/20 via-emerald-500/20 to-teal-500/20 border border-amber-400/30 rounded-2xl p-4 flex items-center justify-between gap-4 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-black flex items-center justify-center font-bold shrink-0">
              <Radio className="w-5 h-5 animate-pulse" />
            </div>
            <div className="min-w-0">
              <div className="text-xs text-amber-300 font-semibold uppercase tracking-wider">
                Now Streaming Live
              </div>
              <div className="text-base font-bold text-white truncate">{activeStation.name}</div>
              <div className="text-xs text-white/60 truncate">
                {activeStation.frequency} · {activeStation.location}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleToggleRadio(activeStation)}
              className="p-2.5 rounded-xl bg-white text-black hover:bg-amber-300 transition-colors cursor-pointer"
            >
              {isPlayingAudio ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </button>
            <button
              type="button"
              onClick={() => setIsMuted(!isMuted)}
              className="p-2.5 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
          </div>
        </div>
      )}

      {/* Main Tabs Navigation */}
      <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-3">
        <button
          type="button"
          onClick={() => setActiveSubTab('data')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'data'
              ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20'
              : 'bg-white/5 hover:bg-white/10 text-white/70 hover:text-white'
          }`}
        >
          <Music2 className="w-4 h-4" />
          <span>Sourced Cultural Data ({tracks.length + events.length + radioStations.length + businesses.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('traffic')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'traffic'
              ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20'
              : 'bg-white/5 hover:bg-white/10 text-white/70 hover:text-white'
          }`}
        >
          <Globe2 className="w-4 h-4" />
          <span>Traffic Broadcast &amp; Search Pings</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('viral')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'viral'
              ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20'
              : 'bg-white/5 hover:bg-white/10 text-white/70 hover:text-white'
          }`}
        >
          <Share2 className="w-4 h-4" />
          <span>Viral Social Traffic Blaster</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubTab('radar')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeSubTab === 'radar'
              ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20'
              : 'bg-white/5 hover:bg-white/10 text-white/70 hover:text-white'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>Live Visitor Radar &amp; Bots</span>
        </button>
      </div>

      {/* =================================================================== */}
      {/* TAB 1: SOURCED CULTURAL DATA                                        */}
      {/* =================================================================== */}
      {activeSubTab === 'data' && (
        <div className="space-y-6">
          {/* Sub-selector for Data Types */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setDataSection('charts')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                dataSection === 'charts'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-white/5 hover:bg-white/10 text-white/70'
              }`}
            >
              Trending Music Charts ({tracks.length})
            </button>
            <button
              type="button"
              onClick={() => setDataSection('events')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                dataSection === 'events'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-white/5 hover:bg-white/10 text-white/70'
              }`}
            >
              Caribbean Events &amp; Clashes ({events.length})
            </button>
            <button
              type="button"
              onClick={() => setDataSection('radio')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                dataSection === 'radio'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-white/5 hover:bg-white/10 text-white/70'
              }`}
            >
              Live Radio Streams ({radioStations.length})
            </button>
            <button
              type="button"
              onClick={() => setDataSection('businesses')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                dataSection === 'businesses'
                  ? 'bg-emerald-500 text-white'
                  : 'bg-white/5 hover:bg-white/10 text-white/70'
              }`}
            >
              Diaspora Businesses ({businesses.length})
            </button>
          </div>

          {/* 1A: Trending Charts */}
          {dataSection === 'charts' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Flame className="w-5 h-5 text-amber-400" />
                  <span>Top 10 Trending Dancehall &amp; Reggae Singles</span>
                </h3>
                <span className="text-xs text-white/50">Sourced &amp; verified live</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {tracks.map((track) => (
                  <div
                    key={track.id}
                    className="bg-[#0B2523]/80 border border-white/10 hover:border-amber-400/40 rounded-2xl p-4 transition-all flex items-start justify-between gap-3"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-amber-400/10 border border-amber-400/30 text-amber-300 font-mono font-bold flex items-center justify-center shrink-0">
                        #{track.rank}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-white truncate">{track.title}</span>
                          {track.verifiedOfficial && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          )}
                        </div>
                        <div className="text-xs text-amber-300/90 font-medium truncate">
                          {track.artist}
                        </div>
                        <div className="text-[11px] text-white/50 truncate">
                          Prod: {track.producer} · {track.bpm} BPM ({track.key})
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-xs font-mono font-bold text-emerald-300">
                        {track.streamsEstimated.toLocaleString()}
                      </div>
                      <div className="text-[10px] text-white/40">Est. Streams</div>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-white/10 text-white/80">
                        {track.genre}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 1B: Caribbean Events */}
          {dataSection === 'events' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-emerald-400" />
                  <span>Verified Caribbean Events &amp; Sound Clash Tournaments</span>
                </h3>
                <span className="text-xs text-white/50">Jamaica, NY, FL &amp; UK</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {events.map((ev) => (
                  <div
                    key={ev.id}
                    className="bg-[#0B2523]/80 border border-white/10 hover:border-emerald-400/40 rounded-2xl p-5 flex flex-col justify-between transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-400 text-black">
                          {ev.badge}
                        </span>
                        <span className="text-xs font-mono font-semibold text-emerald-300">
                          ${ev.ticketPriceUsd} USD
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-white mb-1">{ev.title}</h4>
                      <div className="flex items-center gap-1.5 text-xs text-white/70 mb-1">
                        <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{ev.venue}, {ev.city}</span>
                      </div>
                      <div className="text-xs font-medium text-emerald-200 mb-3">
                        📅 {ev.date} · {ev.time}
                      </div>

                      <div className="text-xs text-white/60 mb-2">
                        <span className="text-white/40 font-medium">Lineup:</span>{' '}
                        {ev.lineup.join(', ')}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                      <span className="text-xs font-semibold text-amber-300">{ev.status}</span>
                      <button
                        type="button"
                        onClick={() => onNavigateTab?.('marketplace')}
                        className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold cursor-pointer transition-colors"
                      >
                        Book Pass
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 1C: Radio Stations */}
          {dataSection === 'radio' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Radio className="w-5 h-5 text-amber-400" />
                  <span>Live Caribbean Radio Tuner</span>
                </h3>
                <span className="text-xs text-white/50">Direct audio streaming feeds</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {radioStations.map((st) => (
                  <div
                    key={st.id}
                    className="bg-[#0B2523]/80 border border-white/10 hover:border-amber-400/40 rounded-2xl p-5 flex items-start justify-between gap-4 transition-all"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-base font-bold text-white truncate">{st.name}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          {st.status}
                        </span>
                      </div>
                      <div className="text-xs text-amber-300 font-medium mb-1">
                        {st.frequency} · {st.location}
                      </div>
                      <p className="text-xs text-white/70 line-clamp-2 mb-2">{st.description}</p>
                      <div className="text-[11px] text-white/50">{st.genre}</div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleRadio(st)}
                      className={`p-3.5 rounded-xl font-bold cursor-pointer transition-all shrink-0 ${
                        activeStation?.id === st.id && isPlayingAudio
                          ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/20'
                          : 'bg-white/10 hover:bg-white/20 text-white'
                      }`}
                    >
                      {activeStation?.id === st.id && isPlayingAudio ? (
                        <Pause className="w-5 h-5" />
                      ) : (
                        <Play className="w-5 h-5" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 1D: Diaspora Businesses */}
          {dataSection === 'businesses' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Globe2 className="w-5 h-5 text-teal-400" />
                  <span>Sourced Diaspora Business Directory</span>
                </h3>
                <span className="text-xs text-white/50">Cross-border Caribbean commerce</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {businesses.map((biz) => (
                  <div
                    key={biz.id}
                    className="bg-[#0B2523]/80 border border-white/10 rounded-2xl p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-xs font-semibold text-amber-300">{biz.category}</span>
                        {biz.verifiedBadge && (
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                            Verified
                          </span>
                        )}
                      </div>
                      <h4 className="text-base font-bold text-white mb-1">{biz.name}</h4>
                      <div className="text-xs text-white/60 mb-2 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-emerald-400" />
                        <span>{biz.hub}</span>
                      </div>
                      <p className="text-xs text-white/80 line-clamp-3 mb-3">{biz.tagline}</p>
                    </div>

                    <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                      <span className="text-white/50 font-mono">{biz.contact}</span>
                      <a
                        href={biz.website}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-semibold"
                      >
                        <span>Visit</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 2: TRAFFIC BROADCAST & SEARCH PINGS                            */}
      {/* =================================================================== */}
      {activeSubTab === 'traffic' && (
        <div className="space-y-6">
          <div className="bg-[#0B2523]/80 border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-amber-400" />
              <span>Search Engine Discovery &amp; Live WebSub Broadcast</span>
            </h3>
            <p className="text-sm text-emerald-100/80 mb-6">
              Notifies search bots and feed aggregators to index your products, releases, and feeds immediately.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-black/30 rounded-xl p-4 border border-white/5">
                <div className="text-xs text-white/50 mb-1">Dynamic Sitemap</div>
                <div className="text-sm font-mono font-bold text-emerald-300 truncate">
                  /sitemap.xml · /feeds/sitemap-products.xml
                </div>
                <div className="text-xs text-white/60 mt-2">
                  Automatically covers all pages, 10 marketplace products &amp; clearinghouse works.
                </div>
              </div>

              <div className="bg-black/30 rounded-xl p-4 border border-white/5">
                <div className="text-xs text-white/50 mb-1">WebSub / PubSubHubbub Feeds</div>
                <div className="text-sm font-mono font-bold text-amber-300 truncate">
                  /feed.xml · /rss.xml
                </div>
                <div className="text-xs text-white/60 mt-2">
                  Real-time push notifications sent to Google Appspot and Superfeedr subscriber hubs.
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handlePingSearchEngines}
                disabled={isPinging}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-extrabold cursor-pointer transition-all shadow-lg shadow-amber-400/20 disabled:opacity-50"
              >
                <Globe2 className={`w-4 h-4 ${isPinging ? 'animate-spin' : ''}`} />
                <span>{isPinging ? 'Broadcasting Pings...' : 'Broadcast Search Engine Pings Now'}</span>
              </button>
            </div>
          </div>

          {/* Recent Ping Results */}
          {trafficStatus?.pingResults && trafficStatus.pingResults.length > 0 && (
            <div className="bg-[#0B2523]/80 border border-white/10 rounded-2xl p-6">
              <h4 className="text-sm font-bold text-white mb-3">Live Broadcast Log</h4>
              <div className="space-y-2">
                {trafficStatus.pingResults.map((p, idx) => (
                  <div
                    key={idx}
                    className="bg-black/20 rounded-xl p-3 border border-white/5 flex items-start justify-between gap-3 text-xs"
                  >
                    <div className="flex items-start gap-2.5">
                      {p.status === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <div className="font-bold text-white">{p.target}</div>
                        <div className="text-white/60 text-[11px]">{p.message}</div>
                      </div>
                    </div>
                    <span className="text-[10px] text-white/40 font-mono shrink-0">
                      {new Date(p.timestampIso).toLocaleTimeString()}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 3: VIRAL SOCIAL TRAFFIC BLASTER                                 */}
      {/* =================================================================== */}
      {activeSubTab === 'viral' && (
        <div className="space-y-6">
          {/* Global 6.38B Online Population & Blast Scope Card */}
          <div className="bg-gradient-to-br from-[#0B2523]/95 via-[#091F1D] to-[#0D2E2A] border border-emerald-400/25 rounded-2xl p-6 space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[11px] font-bold mb-2">
                  <Globe2 className="w-3.5 h-3.5" />
                  <span>World Population Reach Calibration · 195 Countries</span>
                </div>
                <h3 className="text-xl font-extrabold text-white">
                  Global Addressable Audience: 6.38 Billion Online (8.24 Billion World Population)
                </h3>
                <p className="text-xs text-emerald-100/80 mt-1 max-w-2xl leading-relaxed">
                  {trafficStatus?.worldPopulationReach?.scaleNote ||
                    'Global online connected population is ~6.38 Billion people (out of ~8.24 Billion total world population across 195 countries). Any earlier 6.x million figure understated global reach by 1,000x (millions vs. billions).'}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  void handleLaunchWorldBlast(
                    'Worldwide Discovery Blast',
                    'Full Sitemap, WebSub & Global Social Blast (6.38B Online Scope)',
                    true,
                  )
                }
                disabled={isBlastingWorld}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-black cursor-pointer transition-all shadow-lg shadow-amber-400/20 shrink-0 disabled:opacity-60"
              >
                <Zap className={`w-4 h-4 ${isBlastingWorld ? 'animate-spin' : ''}`} />
                <span>
                  {isBlastingWorld ? 'Dispatching Blast...' : 'Launch & Log Worldwide Blast'}
                </span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {(
                trafficStatus?.worldPopulationReach?.regions || [
                  { region: 'Asia-Pacific', onlinePeople: 3_520_000_000, sharePct: 55.2 },
                  { region: 'Americas & Caribbean Diaspora', onlinePeople: 980_000_000, sharePct: 15.4 },
                  { region: 'Africa', onlinePeople: 840_000_000, sharePct: 13.2 },
                  { region: 'Europe', onlinePeople: 710_000_000, sharePct: 11.1 },
                  { region: 'Middle East & Oceania', onlinePeople: 330_000_000, sharePct: 5.1 },
                ]
              ).map((r) => (
                <div
                  key={r.region}
                  className="bg-black/35 border border-white/10 rounded-xl p-3 space-y-1"
                >
                  <div className="text-[11px] text-white/65 truncate" title={r.region}>
                    {r.region}
                  </div>
                  <div className="text-base font-black font-mono text-emerald-300">
                    {r.onlinePeople >= 1_000_000_000
                      ? `${(r.onlinePeople / 1_000_000_000).toFixed(2)}B`
                      : `${Math.round(r.onlinePeople / 1_000_000)}M`}
                  </div>
                  <div className="text-[10px] text-amber-300/80 font-mono">{r.sharePct}% online share</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0B2523]/80 border border-white/10 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
              <Share2 className="w-5 h-5 text-amber-400" />
              <span>Viral Social Traffic Blaster &amp; Broadcast Packs</span>
            </h3>
            <p className="text-sm text-emerald-100/80 mb-6">
              One-click share kits designed to drive immediate viral traffic from WhatsApp dancehall groups, TikTok, Instagram, and Caribbean community hubs. Every dispatch is saved to your Blast Records below.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* WhatsApp Broadcast */}
              <div className="bg-black/30 rounded-2xl p-5 border border-white/5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Caribbean Groups</span>
                  </span>
                  <a
                    href={`https://api.whatsapp.com/send?text=${shareTextWhatsApp}`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() =>
                      void handleLaunchWorldBlast(
                        'WhatsApp',
                        'WhatsApp Caribbean Groups Blast',
                        false,
                      )
                    }
                    className="px-3 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold cursor-pointer"
                  >
                    Open WhatsApp
                  </a>
                </div>
                <div className="bg-black/40 p-3 rounded-xl text-xs font-mono text-white/80 leading-relaxed border border-white/5">
                  🇯🇲 Tune in to Orize&apos;n Global &amp; BezzlePulse! Explore live Dancehall music charts, sound clashes, Caribbean events, and 10-stream marketplace: https://bezzlepulse.tech/
                </div>
                <button
                  type="button"
                  onClick={() => {
                    copyToClipboard(
                      'wa-text',
                      "🇯🇲 Tune in to Orize'n Global & BezzlePulse! Explore live Dancehall music charts, sound clashes, Caribbean events, and 10-stream marketplace: https://bezzlepulse.tech/",
                      'WhatsApp broadcast message'
                    );
                    void handleLaunchWorldBlast(
                      'Copy WhatsApp Kit',
                      'Copied WhatsApp Caribbean Broadcast Text',
                      false,
                    );
                  }}
                  className="inline-flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-200 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedKey === 'wa-text' ? 'Copied!' : 'Copy Broadcast Text'}</span>
                </button>
              </div>

              {/* X / Twitter Thread */}
              <div className="bg-black/30 rounded-2xl p-5 border border-white/5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-sky-400 flex items-center gap-1.5">
                    <Send className="w-4 h-4" />
                    <span>X (Twitter) Viral Blast</span>
                  </span>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${shareTextX}`}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() =>
                      void handleLaunchWorldBlast('X (Twitter)', 'X Viral Worldwide Post', false)
                    }
                    className="px-3 py-1 rounded-lg bg-sky-500 hover:bg-sky-400 text-white text-xs font-bold cursor-pointer"
                  >
                    Post to X
                  </a>
                </div>
                <div className="bg-black/40 p-3 rounded-xl text-xs font-mono text-white/80 leading-relaxed border border-white/5">
                  Stream authentic Dancehall, Reggae &amp; sound clash culture live on Orize&apos;n Global &amp; BezzlePulse · Sourced directly from Saint Thomas &amp; Kingston! 🔥🇯🇲 https://bezzlepulse.tech/ #Dancehall #Jamaica
                </div>
                <button
                  type="button"
                  onClick={() => {
                    copyToClipboard(
                      'x-text',
                      "Stream authentic Dancehall, Reggae & sound clash culture live on Orize'n Global & BezzlePulse · Sourced directly from Saint Thomas & Kingston, Jamaica! 🔥🇯🇲 https://bezzlepulse.tech/ #Dancehall #Jamaica #Reggae #BezzlePulse #Bishmeezy",
                      'X broadcast message'
                    );
                    void handleLaunchWorldBlast(
                      'Copy X Kit',
                      'Copied X Worldwide Blast Text',
                      false,
                    );
                  }}
                  className="inline-flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-200 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedKey === 'x-text' ? 'Copied!' : 'Copy Post Text'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Persisted Blast Records Table */}
          <div className="bg-[#0B2523]/80 border border-white/10 rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-base font-bold text-white flex items-center gap-2">
                <History className="w-4 h-4 text-emerald-400" />
                <span>Worldwide Blast Records ({trafficStatus?.totalBlastsLaunched ?? 0})</span>
              </h4>
              <span className="text-xs text-emerald-300 font-mono">
                Addressable Reach: 6.38B Online · 8.24B Total World · 195 Countries
              </span>
            </div>

            {!trafficStatus?.recentBlastRecords || trafficStatus.recentBlastRecords.length === 0 ? (
              <div className="rounded-xl bg-black/30 border border-white/10 p-4 text-xs text-white/70">
                No blast records logged yet. Click &ldquo;Launch &amp; Log Worldwide Blast&rdquo; or any social share button above to save your first blast dispatch.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-white/85">
                  <thead>
                    <tr className="border-b border-white/10 text-white/45 uppercase tracking-wider text-[10px]">
                      <th className="pb-2.5">Timestamp</th>
                      <th className="pb-2.5">Channel</th>
                      <th className="pb-2.5">Dispatch</th>
                      <th className="pb-2.5">Global Scope</th>
                      <th className="pb-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {trafficStatus.recentBlastRecords.slice(0, 20).map((b) => (
                      <tr key={b.id} className="hover:bg-white/5">
                        <td className="py-2.5 font-mono text-white/55 whitespace-nowrap pr-3">
                          {new Date(b.timestampIso).toLocaleString()}
                        </td>
                        <td className="py-2.5 font-bold text-amber-300 pr-3">{b.channel}</td>
                        <td className="py-2.5 text-white/85 pr-3">{b.actionLabel}</td>
                        <td className="py-2.5 font-mono text-emerald-300 whitespace-nowrap pr-3">
                          {(b.addressableOnlinePopulation / 1_000_000_000).toFixed(2)}B Online ({b.countriesCovered} countries)
                        </td>
                        <td className="py-2.5 whitespace-nowrap">
                          <span className="px-2 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/30 text-[10px] font-semibold text-emerald-300">
                            {b.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 4: VISITOR RADAR & BOTS                                         */}
      {/* =================================================================== */}
      {activeSubTab === 'radar' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Geo Breakdown */}
            <div className="bg-[#0B2523]/80 border border-white/10 rounded-2xl p-6">
              <h4 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>Geographic Diaspora Traffic Sources</span>
              </h4>

              <div className="space-y-3">
                {trafficStatus &&
                  Object.entries(trafficStatus.geoBreakdown).map(([region, count]) => {
                    const total = trafficStatus.totalVisits || 1;
                    const pct = Math.round((count / total) * 100);
                    return (
                      <div key={region} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-white/80 font-medium">{region}</span>
                          <span className="font-mono text-amber-300 font-bold">{count} visits ({pct}%)</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-black/40 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 rounded-full transition-all duration-500"
                            style={{ width: `${Math.max(4, pct)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

            {/* Referrer Breakdown */}
            <div className="bg-[#0B2523]/80 border border-white/10 rounded-2xl p-6">
              <h4 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-amber-400" />
                <span>Referral Channels</span>
              </h4>

              <div className="space-y-3">
                {trafficStatus &&
                  Object.entries(trafficStatus.referrerBreakdown).map(([ref, count]) => {
                    const total = trafficStatus.totalVisits || 1;
                    const pct = Math.round((count / total) * 100);
                    const cleanRef = ref.replace('_', ' ').toUpperCase();
                    return (
                      <div key={ref} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-white/80 font-medium">{cleanRef}</span>
                          <span className="font-mono text-emerald-300 font-bold">{count} ({pct}%)</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-black/40 overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-teal-500 to-emerald-400 rounded-full transition-all duration-500"
                            style={{ width: `${Math.max(4, pct)}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>

          {/* Blast Records Summary on Radar Tab */}
          <div className="bg-[#0B2523]/80 border border-white/10 rounded-2xl p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-base font-bold text-white flex items-center gap-2">
                <History className="w-4 h-4 text-amber-400" />
                <span>Worldwide Blast Records ({trafficStatus?.totalBlastsLaunched ?? 0})</span>
              </h4>
              <span className="text-xs font-mono text-emerald-300">
                6.38 Billion Connected Online · 8.24 Billion World Population
              </span>
            </div>
            {!trafficStatus?.recentBlastRecords || trafficStatus.recentBlastRecords.length === 0 ? (
              <p className="text-xs text-white/65">
                No blast records logged yet. Use the Viral Social Traffic Blaster tab or Global Blast modal to record dispatches.
              </p>
            ) : (
              <div className="space-y-2">
                {trafficStatus.recentBlastRecords.slice(0, 8).map((b) => (
                  <div
                    key={b.id}
                    className="rounded-xl bg-black/25 border border-white/5 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <span className="font-bold text-amber-300">{b.channel}</span>
                      <span className="text-white/60 mx-2">·</span>
                      <span className="text-white/85">{b.actionLabel}</span>
                    </div>
                    <div className="flex items-center gap-3 font-mono text-[11px]">
                      <span className="text-emerald-300">
                        {(b.addressableOnlinePopulation / 1_000_000_000).toFixed(2)}B Online Scope
                      </span>
                      <span className="text-white/45">
                        {new Date(b.timestampIso).toLocaleTimeString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Visitor Stream */}
          {trafficStatus?.recentSessions && trafficStatus.recentSessions.length > 0 && (
            <div className="bg-[#0B2523]/80 border border-white/10 rounded-2xl p-6">
              <h4 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                <span>Recent Visitor Activity Stream (Masked Hashes)</span>
              </h4>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-white/80">
                  <thead>
                    <tr className="border-b border-white/10 text-white/40 uppercase tracking-wider text-[10px]">
                      <th className="pb-2.5">Time</th>
                      <th className="pb-2.5">Visitor Hash</th>
                      <th className="pb-2.5">Region</th>
                      <th className="pb-2.5">Device</th>
                      <th className="pb-2.5">Channel</th>
                      <th className="pb-2.5">Page</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 font-mono">
                    {trafficStatus.recentSessions.slice(0, 15).map((s) => (
                      <tr key={s.id} className="hover:bg-white/5">
                        <td className="py-2 text-white/50">
                          {new Date(s.timestampIso).toLocaleTimeString()}
                        </td>
                        <td className="py-2 text-amber-300 font-bold">{s.ipHashMasked}</td>
                        <td className="py-2 text-white">{s.geoRegion}</td>
                        <td className="py-2 uppercase text-emerald-300">{s.deviceType}</td>
                        <td className="py-2 text-sky-300">{s.referrerCategory}</td>
                        <td className="py-2 text-white/60">{s.pathViewed}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
