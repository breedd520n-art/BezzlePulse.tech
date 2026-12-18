import { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';
import type { FeedCategory, LiveScene } from '../types';

interface SceneDirectoryProps {
  scenes: LiveScene[];
  activeSceneId: string;
  discoveredMomentIds: string[];
  onSelectScene: (scene: LiveScene) => void;
}

type FilterMode = 'all' | FeedCategory;

function shortCountdown(targetIso: string, nowMs: number): string {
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
}: SceneDirectoryProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const filtered = scenes.filter((s) =>
    filter === 'all' ? true : s.category === filter,
  );

  return (
    <section className="space-y-6">
      <div className="panel-watermark bg-gradient-to-r from-white via-[#FAF7F0] to-[#F5EFE6] border border-[#E3DAC9] rounded-2xl p-6 sm:p-8 shadow-[0_4px_24px_-8px_rgba(11,37,35,0.08)] flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-[#0F766E]">
            Jamaica & Diaspora Live Index
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2523] tracking-tight text-balance">
            Upcoming Events, Parties & Island Vacations
          </h2>
          <p className="text-sm text-[#526562] leading-relaxed">
            Curated live venue feeds across Jamaica and global Caribbean diaspora hubs.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter tropical feeds"
          className="inline-flex items-center gap-1.5 p-1.5 bg-[#EAE3D4] rounded-xl self-start md:self-auto shrink-0 shadow-inner"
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
            <button
              key={scene.id}
              type="button"
              onClick={() => onSelectScene(scene)}
              className={`panel-watermark group text-left bg-gradient-to-b from-white via-[#FCFBF8] to-[#F7F2E8] rounded-2xl overflow-hidden border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                isCurrent
                  ? 'border-[#0F766E] ring-2 ring-[#0F766E]/25 shadow-[0_16px_38px_-14px_rgba(15,118,110,0.3)]'
                  : 'border-[#E3DAC9] shadow-[0_4px_20px_-6px_rgba(11,37,35,0.08)] hover:-translate-y-1 hover:border-[#0F766E] hover:shadow-[0_18px_36px_-14px_rgba(11,37,35,0.18)]'
              }`}
            >
              <div className="relative aspect-[16/9] bg-[#071A18] overflow-hidden">
                {!failedImages[scene.id] ? (
                  <>
                    <img
                      src={scene.imageUrl}
                      alt={`${scene.title} in ${scene.location}`}
                      referrerPolicy="no-referrer"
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
                <div className="flex items-center gap-2 text-xs text-[#526562]">
                  <span className="font-semibold text-[#0F766E]">
                    {categoryTitle}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">
                    {scene.location}, {scene.country}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-num text-[#B45309] font-medium shrink-0">
                    {shortCountdown(scene.eventDateIso, nowMs)}
                  </span>
                </div>

                <h3 className="font-display text-lg font-semibold text-[#0B2523] leading-snug group-hover:text-[#0F766E] transition-colors">
                  {scene.title}
                </h3>

                <p className="text-xs text-[#0F766E] font-medium truncate">
                  {scene.hostLineup}
                </p>

                <p className="text-sm text-[#526562] line-clamp-2 leading-relaxed">
                  {scene.summary}
                </p>

                <div className="pt-3 border-t border-[#F1ECE1] flex items-center justify-between text-xs text-[#526562] font-mono-num">
                  <span>
                    {isRsvped ? 'VIP Pass Claimed' : `${foundCount}/${scene.hotspots.length} Spots`}
                  </span>
                  <span className="font-sans font-semibold text-[#0B2523] group-hover:text-[#0F766E] transition-colors">
                    {isCurrent ? 'Watching Live' : 'Enter Live Feed →'}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
