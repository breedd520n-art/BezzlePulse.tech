import { useEffect, useState } from 'react';
import { Camera, Film, RefreshCw, Trash2 } from 'lucide-react';
import type { FeedCategory, LiveScene } from '../types';
import { formatRelativeSyncAge } from '../utils/feedUpdater';
import { HighResYtImage } from './HighResYtImage';
import { Mp4FeedUploader } from './Mp4FeedUploader';
import { SocialActionBar } from './SocialActionBar';

interface SceneDirectoryProps {
  scenes: LiveScene[];
  activeSceneId: string;
  discoveredMomentIds: string[];
  onSelectScene: (scene: LiveScene) => void;
  onPublishVideoFeed?: (scene: LiveScene) => void;
  onDeleteVideoFeed?: (sceneId: string) => void;
  onRefreshFeeds?: () => void;
  isRefreshingFeeds?: boolean;
  lastSyncIso?: string;
  isUploaderOpen?: boolean;
  onToggleUploader?: (open: boolean) => void;
}

type FilterMode = 'all' | FeedCategory;

function shortCountdown(targetIso: string, nowMs: number, isUserUpload?: boolean): string {
  if (isUserUpload) return 'MP4 Live';
  const diff = new Date(targetIso).getTime() - nowMs;
  if (diff <= 0) return 'Live Now';
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(hours / 24);
  const remH = hours % 24;
  return days > 0 ? `In ${days}d ${remH}h` : `In ${remH}h`;
}

export function SceneDirectory({
  scenes,
  activeSceneId,
  discoveredMomentIds,
  onSelectScene,
  onPublishVideoFeed,
  onDeleteVideoFeed,
  onRefreshFeeds,
  isRefreshingFeeds = false,
  lastSyncIso,
  isUploaderOpen = false,
  onToggleUploader,
}: SceneDirectoryProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [failedVideos, setFailedVideos] = useState<Record<string, boolean>>({});
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [localUploaderOpen, setLocalUploaderOpen] = useState(false);

  const uploaderVisible = onToggleUploader ? isUploaderOpen : localUploaderOpen;
  const setUploaderVisible = (open: boolean) => {
    if (onToggleUploader) {
      onToggleUploader(open);
    } else {
      setLocalUploaderOpen(open);
    }
  };

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 15000);
    return () => window.clearInterval(id);
  }, []);

  const filtered = scenes.filter((s) =>
    filter === 'all' ? true : s.category === filter,
  );

  return (
    <section id="mp4-feed-directory" className="space-y-6">
      <div className="panel-watermark bg-gradient-to-r from-white via-[#FAF7F0] to-[#F5EFE6] border border-[#E3DAC9] rounded-2xl p-6 sm:p-8 shadow-[0_4px_24px_-8px_rgba(11,37,35,0.08)] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#0F766E] font-medium">
            <span>Jamaica & Diaspora Live Index</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-num text-[#526562]">
              Auto-sync every 30s · {formatRelativeSyncAge(lastSyncIso, nowMs)}
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2523] tracking-tight text-balance">
            Upcoming Events, Parties & Island Vacations
          </h2>
          <p className="text-sm text-[#526562] leading-relaxed">
            Curated live venue feeds across Jamaica and global Caribbean diaspora hubs, refreshed continuously with live weather, crowd telemetry, and creator MP4 uploads.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto shrink-0">
          {onRefreshFeeds && (
            <button
              type="button"
              onClick={onRefreshFeeds}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-white border border-[#E3DAC9] hover:border-[#0F766E] text-[#0B2523] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-[#0F766E] ${isRefreshingFeeds ? 'animate-spin' : ''}`}
              />
              {isRefreshingFeeds ? 'Updating...' : 'Refresh Feeds'}
            </button>
          )}

          {onPublishVideoFeed && (
            <button
              type="button"
              onClick={() => setUploaderVisible(!uploaderVisible)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#0F766E] hover:bg-[#0D625B] text-white rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <Film className="w-3.5 h-3.5" />
              {uploaderVisible ? 'Hide MP4 Uploader' : 'Upload MP4 Feed'}
            </button>
          )}

          <div
            role="tablist"
            aria-label="Filter tropical feeds"
            className="inline-flex items-center gap-1.5 p-1.5 bg-[#EAE3D4] rounded-xl shrink-0 shadow-inner"
          >
            {(
              [
                { id: 'all', label: 'All Feeds' },
                { id: 'party', label: 'Parties' },
                { id: 'event', label: 'Events' },
                { id: 'vacation', label: 'Vacations' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-[#0B2523] text-white shadow-sm'
                    : 'text-[#526562] hover:bg-white/70 hover:text-[#0B2523]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {uploaderVisible && onPublishVideoFeed && (
        <Mp4FeedUploader
          onPublishVideoFeed={(scene) => {
            onPublishVideoFeed(scene);
            setUploaderVisible(false);
          }}
          onClose={() => setUploaderVisible(false)}
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((scene) => {
          const isCurrent = scene.id === activeSceneId;
          const isRsvped = discoveredMomentIds.includes(`rsvp-${scene.id}`);
          const foundCount = scene.hotspots.filter((h) =>
            discoveredMomentIds.includes(h.id),
          ).length;

          const categoryTitle =
            scene.category === 'party'
              ? 'Party'
              : scene.category === 'vacation'
                ? 'Vacation'
                : 'Event';

          return (
            <div
              key={scene.id}
              className={`panel-watermark group bg-gradient-to-b from-white via-[#FCFBF8] to-[#F7F2E8] rounded-2xl overflow-hidden border transition-all duration-200 ${
                isCurrent
                  ? 'border-[#0F766E] ring-2 ring-[#0F766E]/25 shadow-[0_16px_38px_-14px_rgba(15,118,110,0.3)]'
                  : 'border-[#E3DAC9] shadow-[0_4px_20px_-6px_rgba(11,37,35,0.08)] hover:-translate-y-1 hover:border-[#0F766E] hover:shadow-[0_18px_36px_-14px_rgba(11,37,35,0.18)]'
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectScene(scene)}
                className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
              >
                <div className="relative aspect-[16/9] bg-[#071A18] overflow-hidden">
                  {scene.videoUrl && !failedVideos[scene.id] ? (
                    <video
                      src={scene.videoUrl}
                      poster={scene.imageUrl}
                      muted
                      playsInline
                      preload="metadata"
                      onError={() =>
                        setFailedVideos((prev) => ({ ...prev, [scene.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : !failedImages[scene.id] ? (
                    <>
                      <HighResYtImage
                        src={scene.imageUrl}
                        alt={`${scene.title} in ${scene.location}`}
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [scene.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-104"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/35 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0F3530] to-[#071A18] text-[#E2F2EF] p-4">
                      <Camera className="w-6 h-6 mb-2 text-[#9AC0BA]" />
                      <span className="text-xs">{scene.location}</span>
                    </div>
                  )}
                </div>

                <div className="p-5 sm:p-6 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#526562]">
                    <span className="font-semibold text-[#0F766E]">
                      {scene.videoUrl ? `MP4 · ${categoryTitle}` : categoryTitle}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">
                      {scene.location}, {scene.country}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-num text-[#B45309] font-medium shrink-0">
                      {shortCountdown(scene.eventDateIso, nowMs, scene.isUserUpload)}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-[#0B2523] leading-snug group-hover:text-[#0F766E] transition-colors">
                    {scene.title}
                  </h3>

                  <p className="text-xs text-[#0F766E] font-medium truncate">
                    {scene.hostLineup} · {scene.temperatureC}°C {scene.weatherLabel}
                  </p>

                  <p className="text-sm text-[#526562] line-clamp-2 leading-relaxed">
                    {scene.summary}
                  </p>

                  <div className="pt-3 border-t border-[#F1ECE1] flex items-center justify-between text-xs text-[#526562] font-mono-num">
                    <span>
                      {isRsvped ? 'VIP Pass Claimed' : `${foundCount}/${scene.hotspots.length} Spots`} · {scene.initialWatchers} watching
                    </span>
                    <span className="font-sans font-semibold text-[#0B2523] group-hover:text-[#0F766E] transition-colors">
                      {isCurrent ? 'Watching Live' : 'Enter Live Feed →'}
                    </span>
                  </div>
                </div>
              </button>

              <div className="px-5 sm:px-6 pb-4">
                <SocialActionBar
                  targetId={`scene-${scene.id}`}
                  shareTitle={`${scene.title} — ${scene.location}`}
                  baseLikes={Math.max(40, Math.round(scene.initialWatchers * 1.6))}
                  baseShares={Math.max(8, Math.round(scene.initialWatchers * 0.25))}
                  compact
                />
              </div>

              {scene.isUserUpload && onDeleteVideoFeed && (
                <div className="px-5 sm:px-6 pb-4 flex items-center justify-between text-xs text-[#526562]">
                  <span>{scene.liveStatus || 'Uploaded MP4 Feed'}</span>
                  <button
                    type="button"
                    onClick={() => onDeleteVideoFeed(scene.id)}
                    className="inline-flex items-center gap-1 text-[#B91C1C] hover:underline font-medium cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove MP4
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
