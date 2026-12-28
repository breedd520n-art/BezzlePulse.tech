import { useMemo, useState } from 'react';
import {
  Activity,
  BarChart3,
  Gamepad2,
  Laptop,
  Loader2,
  Music2,
  RefreshCw,
  Search,
  Smartphone,
  Sparkles,
  Tablet,
  Trash2,
  Users,
  Zap,
} from 'lucide-react';
import type { AnalyticsEventType, UserAnalyticsEvent } from '../types';
import { TrafficDataSourcingHub } from './TrafficDataSourcingHub';

interface UserAnalyticsHubProps {
  events: UserAnalyticsEvent[];
  isLoading: boolean;
  isFirestoreSynced: boolean;
  onRefresh: () => void;
  onClearLocal: () => void;
  onOpenArcade: () => void;
  onOpenKemikal: () => void;
  onBackToHome?: () => void;
  onToast?: (msg: string) => void;
  onNavigateTab?: (tab: string) => void;
}

const EVENT_LABELS: Record<AnalyticsEventType, string> = {
  page_view: 'Section Views',
  game_play: 'GTA & Arcade',
  track_play: 'Music Streams',
  artist_view: 'Artist Pages',
  ad_action: 'Social Ads',
  share_post: 'Share & Post',
};

const EVENT_BADGE_CLASSES: Record<AnalyticsEventType, string> = {
  page_view: 'bg-sky-50 text-sky-800 border-sky-200',
  game_play: 'bg-lime-50 text-lime-900 border-lime-300',
  track_play: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  artist_view: 'bg-amber-50 text-amber-900 border-amber-200',
  ad_action: 'bg-cyan-50 text-cyan-800 border-cyan-200',
  share_post: 'bg-orange-50 text-orange-900 border-orange-200',
};

export function UserAnalyticsHub({
  events,
  isLoading,
  isFirestoreSynced,
  onRefresh,
  onClearLocal,
  onOpenArcade,
  onOpenKemikal,
  onBackToHome,
  onToast,
  onNavigateTab,
}: UserAnalyticsHubProps) {
  const [hubView, setHubView] = useState<'sourcing' | 'telemetry'>('sourcing');
  const [filterType, setFilterType] = useState<'all' | AnalyticsEventType>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const sortedEvents = useMemo(
    () => [...events].sort((a, b) => b.createdAtMs - a.createdAtMs),
    [events],
  );

  const filteredEvents = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return sortedEvents.filter((ev) => {
      if (filterType !== 'all' && ev.eventType !== filterType) return false;
      if (!q) return true;
      return (
        ev.targetLabel.toLowerCase().includes(q) ||
        ev.actorLabel.toLowerCase().includes(q) ||
        ev.targetId.toLowerCase().includes(q) ||
        EVENT_LABELS[ev.eventType].toLowerCase().includes(q)
      );
    });
  }, [sortedEvents, filterType, searchTerm]);

  const metrics = useMemo(() => {
    const uniqueSessions = new Set(sortedEvents.map((e) => e.sessionId)).size;
    const uniqueUsers = new Set(sortedEvents.map((e) => e.userId)).size;
    const arcadeRuns = sortedEvents.filter((e) => e.eventType === 'game_play').length;
    const streamPlays = sortedEvents.filter((e) => e.eventType === 'track_play').length;
    const artistViews = sortedEvents.filter((e) => e.eventType === 'artist_view').length;
    const gtaEvents = sortedEvents.filter(
      (e) =>
        e.targetId.toLowerCase().includes('gta') ||
        e.targetId.toLowerCase().includes('kemikal'),
    ).length;

    const topTargetsMap = new Map<
      string,
      { label: string; count: number; eventType: AnalyticsEventType }
    >();
    const devicesMap = { desktop: 0, mobile: 0, tablet: 0 };

    for (const ev of sortedEvents) {
      devicesMap[ev.deviceType] = (devicesMap[ev.deviceType] || 0) + 1;
      const key = `${ev.eventType}:${ev.targetLabel}`;
      const existing = topTargetsMap.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        topTargetsMap.set(key, {
          label: ev.targetLabel,
          count: 1,
          eventType: ev.eventType,
        });
      }
    }

    const topTargets = Array.from(topTargetsMap.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const topGamesAndTracks = sortedEvents
      .filter((e) => e.eventType === 'game_play' || e.eventType === 'track_play')
      .reduce(
        (acc, ev) => {
          const prev = acc.get(ev.targetLabel);
          if (prev) {
            prev.count += 1;
            prev.bestMetric = Math.max(prev.bestMetric, ev.metricValue || 0);
          } else {
            acc.set(ev.targetLabel, {
              label: ev.targetLabel,
              eventType: ev.eventType,
              count: 1,
              bestMetric: ev.metricValue || 0,
            });
          }
          return acc;
        },
        new Map<
          string,
          { label: string; eventType: AnalyticsEventType; count: number; bestMetric: number }
        >(),
      );

    const gamesAndTracksList = Array.from(topGamesAndTracks.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    return {
      totalEvents: sortedEvents.length,
      uniqueSessions,
      uniqueUsers,
      arcadeRuns,
      streamPlays,
      artistViews,
      gtaEvents,
      devices: devicesMap,
      topTargets,
      gamesAndTracksList,
    };
  }, [sortedEvents]);

  const maxTargetCount = Math.max(1, ...(metrics.topTargets.map((t) => t.count) || [1]));
  const totalDevices = Math.max(
    1,
    metrics.devices.desktop + metrics.devices.mobile + metrics.devices.tablet,
  );

  return (
    <section className="space-y-6" aria-label="User Analytics Dashboard">
      {/* Executive Header */}
      <div className="bg-gradient-to-br from-[#071A18] via-[#0B2523] to-[#113B37] border border-white/10 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-300">
            <BarChart3 className="w-4 h-4" />
            <span>BezzlePulse Telemetry · Live Real-Event Analytics</span>
            <span className="px-2 py-0.5 rounded-md bg-white/10 text-emerald-200 text-[11px]">
              {isFirestoreSynced ? 'Firestore + Session Synced' : 'Live Session Tracking'}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Users Analytics
          </h1>
          <p className="text-sm text-emerald-100/80 max-w-2xl">
            Real-time breakdown of active visitor sessions, GTA &amp; Arcade plays, Kemikal &amp; Sound System streams, artist spotlights, and community activity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onRefresh}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold cursor-pointer disabled:opacity-60 whitespace-nowrap"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
            Refresh Analytics
          </button>
          <button
            type="button"
            onClick={onOpenArcade}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-[#071403] text-xs font-extrabold cursor-pointer whitespace-nowrap"
          >
            <Gamepad2 className="w-4 h-4" />
            GTA &amp; Arcade
          </button>
          <button
            type="button"
            onClick={onOpenKemikal}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] text-xs font-bold cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4" />
            Kemikal OST
          </button>
          {onBackToHome && (
            <button
              type="button"
              onClick={onBackToHome}
              className="px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              Live Feeds
            </button>
          )}
        </div>
      </div>

      {/* Top View Selector: Traffic Sourcing Hub vs. Raw Telemetry */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E3DAC9] pb-3">
        <button
          type="button"
          onClick={() => setHubView('sourcing')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            hubView === 'sourcing'
              ? 'bg-[#0B2523] text-white shadow-md'
              : 'bg-[#F2ECE1] hover:bg-[#EAE2D5] text-[#526562]'
          }`}
        >
          <Zap className="w-4 h-4 text-amber-400" />
          <span>Traffic &amp; Cultural Data Engine</span>
        </button>
        <button
          type="button"
          onClick={() => setHubView('telemetry')}
          className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            hubView === 'telemetry'
              ? 'bg-[#0B2523] text-white shadow-md'
              : 'bg-[#F2ECE1] hover:bg-[#EAE2D5] text-[#526562]'
          }`}
        >
          <BarChart3 className="w-4 h-4 text-teal-400" />
          <span>Detailed Session Telemetry ({metrics.totalEvents})</span>
        </button>
      </div>

      {hubView === 'sourcing' ? (
        <TrafficDataSourcingHub onToast={onToast} onNavigateTab={onNavigateTab} />
      ) : (
        <>
          {/* Primary KPI Grid (Single-Elevation Cards + Tabular Figures) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-[#E3DAC9] rounded-2xl p-5 space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-[#526562]">
                <span>Tracked Events</span>
                <Activity className="w-4 h-4 text-[#0F766E]" />
              </div>
          <p className="font-mono-num text-3xl font-extrabold text-[#0B2523]">
            {metrics.totalEvents.toLocaleString()}
          </p>
          <p className="text-xs text-[#526562]">
            Logged across <span className="font-mono-num font-semibold text-[#0B2523]">{metrics.uniqueUsers}</span> user profiles
          </p>
        </div>

        <div className="bg-white border border-[#E3DAC9] rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-[#526562]">
            <span>Active Sessions</span>
            <Users className="w-4 h-4 text-[#0F766E]" />
          </div>
          <p className="font-mono-num text-3xl font-extrabold text-[#0B2523]">
            {metrics.uniqueSessions.toLocaleString()}
          </p>
          <p className="text-xs text-[#526562]">
            Artist Spotlight Views: <span className="font-mono-num font-semibold text-[#0B2523]">{metrics.artistViews}</span>
          </p>
        </div>

        <div className="bg-white border border-[#E3DAC9] rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-[#526562]">
            <span>GTA &amp; Arcade Runs</span>
            <Gamepad2 className="w-4 h-4 text-lime-700" />
          </div>
          <p className="font-mono-num text-3xl font-extrabold text-[#0B2523]">
            {metrics.arcadeRuns.toLocaleString()}
          </p>
          <p className="text-xs text-[#526562]">
            GTA / Kemikal Activity: <span className="font-mono-num font-semibold text-lime-700">{metrics.gtaEvents}</span>
          </p>
        </div>

        <div className="bg-white border border-[#E3DAC9] rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold text-[#526562]">
            <span>Sound System Streams</span>
            <Music2 className="w-4 h-4 text-[#D97706]" />
          </div>
          <p className="font-mono-num text-3xl font-extrabold text-[#0B2523]">
            {metrics.streamPlays.toLocaleString()}
          </p>
          <p className="text-xs text-[#526562]">
            Includes GTA OST &amp; Dancehall decks
          </p>
        </div>
      </div>

      {/* Analytical Panels Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Top Destinations */}
        <div className="bg-white border border-[#E3DAC9] rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#E3DAC9]/70 pb-3">
            <h2 className="font-display text-lg font-bold text-[#0B2523]">Top Visited Features</h2>
            <span className="text-xs font-mono-num text-[#526562]">Live Share</span>
          </div>
          {metrics.topTargets.length === 0 ? (
            <p className="text-xs text-[#526562] py-6 text-center">
              Navigate tabs or open games to record feature activity.
            </p>
          ) : (
            <div className="space-y-3">
              {metrics.topTargets.map((item) => {
                const pct = Math.round((item.count / maxTargetCount) * 100);
                return (
                  <div key={`${item.eventType}-${item.label}`} className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-[#0B2523] truncate">{item.label}</span>
                      <span className="font-mono-num font-bold text-[#0F766E] shrink-0">
                        {item.count}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[#FAF7F0] overflow-hidden border border-[#E3DAC9]/60">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#0F766E] to-[#F59E0B]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* GTA, Arcade & Music Popularity */}
        <div className="bg-white border border-[#E3DAC9] rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#E3DAC9]/70 pb-3">
            <h2 className="font-display text-lg font-bold text-[#0B2523]">Arcade &amp; Track Plays</h2>
            <span className="text-xs font-mono-num text-[#526562]">Count / Peak</span>
          </div>
          {metrics.gamesAndTracksList.length === 0 ? (
            <p className="text-xs text-[#526562] py-6 text-center">
              Launch GTA: Vice-Island Run or play Kemikal &ldquo;A Wah!&rdquo; to log live plays here.
            </p>
          ) : (
            <div className="space-y-2.5">
              {metrics.gamesAndTracksList.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9]/80 text-xs"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-[#0B2523] truncate">{row.label}</p>
                    <p className="text-[11px] text-[#526562]">
                      {row.eventType === 'game_play' ? 'Arcade Game' : 'Audio Track'}
                    </p>
                  </div>
                  <div className="text-right font-mono-num shrink-0">
                    <p className="font-bold text-[#0F766E]">{row.count} plays</p>
                    {row.bestMetric > 0 && (
                      <p className="text-[11px] text-[#D97706]">Peak {row.bestMetric.toLocaleString()}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Device & Platform Split */}
        <div className="bg-white border border-[#E3DAC9] rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-[#E3DAC9]/70 pb-3">
            <h2 className="font-display text-lg font-bold text-[#0B2523]">Device Breakdown</h2>
            <span className="text-xs font-mono-num text-[#526562]">Viewport</span>
          </div>
          <div className="space-y-3 pt-1">
            {[
              { key: 'desktop', label: 'Desktop / Laptop', icon: Laptop, count: metrics.devices.desktop },
              { key: 'mobile', label: 'Mobile Phone', icon: Smartphone, count: metrics.devices.mobile },
              { key: 'tablet', label: 'Tablet', icon: Tablet, count: metrics.devices.tablet },
            ].map((d) => {
              const Icon = d.icon;
              const pct = Math.round((d.count / totalDevices) * 100);
              return (
                <div key={d.key} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-2 font-semibold text-[#0B2523]">
                      <Icon className="w-4 h-4 text-[#0F766E]" />
                      {d.label}
                    </span>
                    <span className="font-mono-num font-bold text-[#0B2523]">
                      {d.count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-[#FAF7F0] overflow-hidden border border-[#E3DAC9]/60">
                    <div
                      className="h-full rounded-full bg-[#0F766E]"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Live Event Stream Table */}
      <div className="bg-white border border-[#E3DAC9] rounded-2xl overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-[#E3DAC9] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 'page_view', 'game_play', 'track_play', 'artist_view', 'ad_action', 'share_post'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterType(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    filterType === cat
                      ? 'bg-[#0B2523] text-white'
                      : 'bg-[#FAF7F0] text-[#526562] hover:text-[#0B2523]'
                  }`}
                >
                  {cat === 'all' ? 'All Events' : EVENT_LABELS[cat]}
                </button>
              ),
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-3.5 h-3.5 text-[#526562] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Filter activity..."
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#FAF7F0] border border-[#E3DAC9] text-xs text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>
            <button
              type="button"
              onClick={onClearLocal}
              title="Reset local session log"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#FAF7F0] hover:bg-rose-50 border border-[#E3DAC9] hover:border-rose-300 text-xs font-semibold text-[#526562] hover:text-rose-700 cursor-pointer whitespace-nowrap"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Clear Local
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-[#FAF7F0] text-[#526562] border-b border-[#E3DAC9]">
                <th className="py-3 px-4 font-semibold">Time</th>
                <th className="py-3 px-4 font-semibold">Category</th>
                <th className="py-3 px-4 font-semibold">Feature / Content</th>
                <th className="py-3 px-4 font-semibold">User</th>
                <th className="py-3 px-4 font-semibold">Device</th>
                <th className="py-3 px-4 font-semibold text-right">Metric / Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3DAC9]/60">
              {filteredEvents.slice(0, 50).map((ev) => (
                <tr key={ev.id} className="hover:bg-[#FAF7F0]/70 transition-colors">
                  <td className="py-2.5 px-4 font-mono-num text-[#526562] whitespace-nowrap">
                    {new Date(ev.createdAtMs).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                      second: '2-digit',
                    })}
                  </td>
                  <td className="py-2.5 px-4 whitespace-nowrap">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-md border text-[11px] font-semibold ${EVENT_BADGE_CLASSES[ev.eventType]}`}
                    >
                      {EVENT_LABELS[ev.eventType]}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 font-semibold text-[#0B2523] max-w-xs truncate">
                    {ev.targetLabel}
                  </td>
                  <td className="py-2.5 px-4 text-[#526562] whitespace-nowrap">{ev.actorLabel}</td>
                  <td className="py-2.5 px-4 text-[#526562] capitalize whitespace-nowrap">
                    {ev.deviceType}
                  </td>
                  <td className="py-2.5 px-4 font-mono-num font-bold text-[#0F766E] text-right whitespace-nowrap">
                    {ev.metricValue > 0 ? ev.metricValue.toLocaleString() : '—'}
                  </td>
                </tr>
              ))}
              {filteredEvents.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 px-4 text-center text-[#526562]">
                    No events match this filter yet. Explore sections, play GTA: Vice-Island Run, or stream Kemikal &ldquo;A Wah!&rdquo; to populate live telemetry.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
        </>
      )}
    </section>
  );
}
