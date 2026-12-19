import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Camera,
  Check,
  Compass,
  Film,
  Heart,
  MapPin,
  RefreshCw,
  Send,
  Sparkles,
  Ticket,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';
import type { FieldNote, LiveScene, MoodTag, SceneHotspot } from '../types';
import { formatRelativeSyncAge } from '../utils/feedUpdater';
import { AtmosphereCanvas } from './AtmosphereCanvas';
import { HighResYtImage } from './HighResYtImage';

interface LiveViewfinderProps {
  scene: LiveScene;
  discoveredMomentIds: string[];
  activeHotspot: SceneHotspot | null;
  isAudioPlaying: boolean;
  onToggleAudio: () => void;
  onSelectHotspot: (hotspot: SceneHotspot) => void;
  onClaimEventRsvp: (scene: LiveScene) => Promise<void>;
  fieldNotes: FieldNote[];
  isSignedIn: boolean;
  onPostNote: (message: string, moodTag: MoodTag) => Promise<void>;
  onLikeNote: (noteId: string, currentLikes: number) => Promise<void>;
  onOpenConnect: () => void;
  onRefreshFeeds?: () => void;
  isRefreshingFeeds?: boolean;
  onOpenMp4Uploader?: () => void;
}

type LensMode = 'wide' | 'people' | 'detail';

const MOOD_TAGS: MoodTag[] = [
  'Sunset Beach',
  'Sound System',
  'Island Villa',
  'Poolside',
  'Afterparty',
];

function formatCountdown(targetIso: string, nowMs: number): string {
  const diff = new Date(targetIso).getTime() - nowMs;
  if (diff <= 0) return 'Live Now';
  const totalSec = Math.floor(diff / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${days}d ${pad(hours)}h ${pad(mins)}m ${pad(secs)}s`;
}

function LiveTelemetryClock({
  scene,
}: {
  scene: LiveScene;
}) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const localTime = useMemo(() => {
    try {
      return new Intl.DateTimeFormat('en-US', {
        timeZone: scene.timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(now);
    } catch {
      return '5:30 PM';
    }
  }, [now, scene.timezone]);

  const countdown = formatCountdown(scene.eventDateIso, now.getTime());

  return (
    <div className="flex flex-wrap items-center gap-4 font-mono-num text-[#314744]">
      <span className="inline-flex items-center gap-1.5 text-[#D97706] font-semibold">
        <Calendar className="w-3.5 h-3.5" />
        {countdown === 'Live Now' ? (scene.liveStatus || 'Live Now') : `Starts in ${countdown}`}
      </span>
      <span aria-hidden="true" className="text-[#8DA29E] hidden md:inline">·</span>
      <span className="hidden md:inline font-semibold text-[#0B2523]">{localTime}</span>
      <span aria-hidden="true" className="text-[#8DA29E] hidden lg:inline">·</span>
      <span className="hidden lg:inline-flex items-center gap-1 text-[#526562]">
        <Wind className="w-3.5 h-3.5" />
        {scene.temperatureC}°C · {scene.windKmh} km/h · {scene.weatherLabel}
      </span>
      {scene.lastUpdatedIso && (
        <>
          <span aria-hidden="true" className="text-[#8DA29E] hidden xl:inline">·</span>
          <span className="hidden xl:inline text-[#0F766E]">
            {formatRelativeSyncAge(scene.lastUpdatedIso, now.getTime())}
          </span>
        </>
      )}
    </div>
  );
}

export function LiveViewfinder({
  scene,
  discoveredMomentIds,
  activeHotspot,
  isAudioPlaying,
  onToggleAudio,
  onSelectHotspot,
  onClaimEventRsvp,
  fieldNotes,
  isSignedIn,
  onPostNote,
  onLikeNote,
  onOpenConnect,
  onRefreshFeeds,
  isRefreshingFeeds = false,
  onOpenMp4Uploader,
}: LiveViewfinderProps) {
  const [lensMode, setLensMode] = useState<LensMode>('wide');
  const [atmosphereOn, setAtmosphereOn] = useState(true);
  const [noteInput, setNoteInput] = useState('');
  const [selectedMood, setSelectedMood] = useState<MoodTag>('Sunset Beach');
  const [posting, setPosting] = useState(false);
  const [rsvping, setRsvping] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [feedLogoError, setFeedLogoError] = useState(false);

  useEffect(() => {
    setImgError(false);
    setVideoError(false);
  }, [scene.id, scene.videoUrl]);

  const cameraTransform = useMemo(() => {
    if (lensMode === 'wide') {
      return 'scale(1.03) translate3d(0, 0, 0)';
    }
    const target = activeHotspot || scene.hotspots[0];
    const offsetX = (50 - target.xPercent) * (lensMode === 'detail' ? 0.36 : 0.22);
    const offsetY = (50 - target.yPercent) * (lensMode === 'detail' ? 0.36 : 0.22);
    const scale = lensMode === 'detail' ? 1.44 : 1.24;
    return `scale(${scale}) translate3d(${offsetX}%, ${offsetY}%, 0)`;
  }, [lensMode, activeHotspot, scene.hotspots]);

  const discoveredInScene = scene.hotspots.filter((h) =>
    discoveredMomentIds.includes(h.id),
  ).length;

  const rsvpId = `rsvp-${scene.id}`;
  const isRsvped = discoveredMomentIds.includes(rsvpId);

  const sceneNotes = useMemo(
    () => fieldNotes.filter((n) => n.sceneId === scene.id),
    [fieldNotes, scene.id],
  );

  const handleSubmitNote = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteInput.trim();
    if (!trimmed || posting) return;
    setPosting(true);
    try {
      await onPostNote(trimmed, selectedMood);
      setNoteInput('');
    } finally {
      setPosting(false);
    }
  };

  const handleRsvpClick = async () => {
    if (isRsvped || rsvping) return;
    setRsvping(true);
    try {
      await onClaimEventRsvp(scene);
    } finally {
      setRsvping(false);
    }
  };

  const categoryLabel =
    scene.category === 'party'
      ? 'Upcoming Party Feed'
      : scene.category === 'vacation'
        ? 'Island Vacation Feed'
        : 'Upcoming Cultural Event';

  return (
    <section id="live-viewfinder-anchor" className="space-y-6">
      {/* Crystal Clear Luxury Live Event Viewfinder */}
      <div className="bg-white border border-[#E3DAC9] rounded-3xl overflow-hidden shadow-[0_16px_40px_-16px_rgba(11,37,35,0.12)]">
        {/* Top Telemetry Strip */}
        <div className="px-5 sm:px-8 py-4 border-b border-[#E3DAC9] bg-[#FAF7F0] flex flex-wrap items-center justify-between gap-4 text-xs text-[#526562]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-semibold text-[#0B2523] uppercase tracking-wider">{categoryLabel}</span>
            <span aria-hidden="true" className="text-[#8DA29E]">·</span>
            <span className="inline-flex items-center gap-1.5 text-[#0F766E] font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#D97706]" />
              {scene.location}, {scene.country}
            </span>
            <span aria-hidden="true" className="text-[#8DA29E] hidden sm:inline">·</span>
            <span className="font-mono-num text-[#526562] hidden sm:inline">
              {scene.coordinates}
            </span>
          </div>

          <LiveTelemetryClock scene={scene} />
        </div>

        {/* Live Camera / MP4 Video Viewport */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#071A18] select-none">
          {scene.videoUrl && !videoError ? (
            <video
              key={scene.videoUrl}
              src={scene.videoUrl}
              poster={scene.imageUrl}
              controls
              autoPlay
              loop
              muted={!isAudioPlaying}
              playsInline
              preload="metadata"
              onError={() => setVideoError(true)}
              className="w-full h-full object-cover"
            />
          ) : !imgError ? (
            <HighResYtImage
              src={scene.imageUrl}
              alt={`${scene.title} in ${scene.location}, ${scene.country}`}
              onError={() => setImgError(true)}
              style={{ transform: cameraTransform }}
              className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
                lensMode === 'wide' ? 'scene-live-motion' : ''
              }`}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0F3530] to-[#071A18] text-[#E2F2EF] p-6 text-center">
              <Camera className="w-10 h-10 mb-3 text-[#9AC0BA]" />
              <p className="font-display text-lg text-white">{scene.title}</p>
              <p className="text-xs text-[#9AC0BA] mt-1">
                {scene.location}, {scene.country}
              </p>
            </div>
          )}

          <AtmosphereCanvas effect={scene.atmosphereEffect} enabled={atmosphereOn} />

          {/* Featured BezzlePulse AI Logo Overlay Blended Over Live Tropical Feed */}
          {!feedLogoError && (
            <div className="pointer-events-none absolute top-4 right-4 sm:top-6 sm:right-7 z-20 w-24 h-24 sm:w-36 sm:h-36 md:w-44 md:h-44 flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.94)_52%,rgba(254,249,231,0.82)_70%,rgba(253,230,138,0.2)_86%,transparent_100%)] shadow-[0_0_40px_rgba(253,230,138,0.32)]"
              />
              <img
                src="/assets/aistudio/logo_dd1cb3d5.png"
                alt="BezzlePulse AI live feed emblem"
                referrerPolicy="no-referrer"
                onError={() => setFeedLogoError(true)}
                className="relative z-10 w-[86%] h-[86%] object-contain mix-blend-multiply [mask-image:radial-gradient(ellipse_96%_96%_at_50%_50%,black_78%,transparent_100%)] drop-shadow-[0_8px_18px_rgba(7,26,24,0.3)]"
              />
            </div>
          )}

          {/* Interactive VIP Venue & Crowd Hotspots */}
          {scene.hotspots.map((hotspot, index) => {
            const isDiscovered = discoveredMomentIds.includes(hotspot.id);
            const isSelected = activeHotspot?.id === hotspot.id;
            return (
              <button
                key={hotspot.id}
                type="button"
                onClick={() => onSelectHotspot(hotspot)}
                style={{
                  left: `${hotspot.xPercent}%`,
                  top: `${hotspot.yPercent}%`,
                }}
                aria-label={`Inspect ${hotspot.label}: ${hotspot.personOrSubject}`}
                className="group absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span
                  className={`flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-200 shadow-lg backdrop-blur-sm ${
                    isSelected
                      ? 'bg-[#D97706] border-white text-white scale-110 ring-4 ring-white/25'
                      : isDiscovered
                        ? 'bg-[#0F766E]/95 border-white/90 text-white hover:scale-105'
                        : 'bg-[#0B2523]/90 border-white/90 text-white hover:bg-[#0F766E] hover:scale-110'
                  }`}
                >
                  <span className="font-mono-num text-xs font-semibold">
                    {isDiscovered ? '✓' : index + 1}
                  </span>
                </span>
                <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-11 whitespace-nowrap px-3 py-1 rounded-md bg-[#0B2523] text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity border border-white/15 shadow-md">
                  {hotspot.label}
                </span>
              </button>
            );
          })}

          {/* Crystal Clear Contrast Scrim & Event Headline */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/85 via-black/45 to-transparent z-10" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 z-20 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#E2F2EF]">
                <span className="font-semibold text-amber-300">{scene.scheduleSummary}</span>
                <span aria-hidden="true">·</span>
                <span>{scene.hostLineup}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num text-[#9AC0BA]">
                  {scene.initialWatchers + sceneNotes.length} tuned in
                </span>
              </div>
              <h1 className="font-display text-2xl sm:text-4xl font-bold text-white tracking-tight text-balance">
                {scene.title}
              </h1>
              <p className="text-sm text-[#F0FDF4] font-normal leading-relaxed max-w-xl">
                {scene.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleRsvpClick}
                disabled={isRsvped || rsvping}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-md ${
                  isRsvped
                    ? 'bg-[#0F766E] text-white border border-[#14B8A6]/40'
                    : 'bg-[#D97706] text-white hover:bg-[#B45309]'
                }`}
              >
                {isRsvped ? (
                  <>
                    <Check className="w-4 h-4" />
                    VIP Pass Claimed
                  </>
                ) : (
                  <>
                    <Ticket className="w-4 h-4" />
                    RSVP Pass (+$0.35)
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onToggleAudio}
                className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isAudioPlaying
                    ? 'bg-[#0F766E] border-[#2DD4BF]/50 text-white'
                    : 'bg-black/45 border-white/25 text-white hover:bg-black/65'
                }`}
              >
                {isAudioPlaying ? (
                  <Volume2 className="w-4 h-4 text-emerald-300" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
                {isAudioPlaying ? 'Ambience On' : 'Hear Crowd & Surf'}
              </button>

              <button
                type="button"
                onClick={() => setAtmosphereOn((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-medium bg-black/45 border border-white/25 text-white hover:bg-black/65 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                {atmosphereOn ? 'Atmosphere' : 'Clean Lens'}
              </button>
            </div>
          </div>
        </div>

        {/* Camera Angle & Check-In Strip */}
        <div className="px-5 sm:px-8 py-4 bg-[#FAF7F0] border-t border-[#E3DAC9] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-[#E3DAC9]">
            {(
              [
                { id: 'wide', label: 'Wide View' },
                { id: 'people', label: 'Crowd & Stage' },
                { id: 'detail', label: 'Close Detail' },
              ] as const
            ).map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setLensMode(mode.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  lensMode === mode.id
                    ? 'bg-[#0B2523] text-white shadow-xs'
                    : 'text-[#526562] hover:text-[#0B2523]'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#526562]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#0F766E]">
              <Compass className="w-3.5 h-3.5 text-[#D97706]" />
              {scene.capacityLabel}
            </span>
            <span aria-hidden="true" className="text-[#8DA29E]">·</span>
            <span className="font-mono-num font-semibold text-[#0B2523]">
              {discoveredInScene}/{scene.hotspots.length} Venue Spots Checked
            </span>
            {onRefreshFeeds && (
              <button
                type="button"
                onClick={onRefreshFeeds}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E3DAC9] hover:border-[#0F766E] text-xs font-medium text-[#0B2523] transition-colors cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-[#0F766E] ${isRefreshingFeeds ? 'animate-spin' : ''}`} />
                Sync Feeds
              </button>
            )}
            {onOpenMp4Uploader && (
              <button
                type="button"
                onClick={onOpenMp4Uploader}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <Film className="w-3.5 h-3.5" />
                Upload MP4
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Two-Column Venue Spotlight + Live Diaspora Guestlist Chatter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Venue Spotlight Card */}
        <div className="panel-watermark lg:col-span-5 bg-gradient-to-br from-white via-[#FAF7F0] to-[#F5EFE6] border border-[#E3DAC9] rounded-2xl p-6 sm:p-7 shadow-[0_6px_24px_-8px_rgba(11,37,35,0.08)] flex flex-col justify-between">
          {activeHotspot ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3 text-xs text-[#526562]">
                <span>Live Venue Check-In</span>
                <span className="font-mono-num text-[#0F766E] font-medium">
                  +{activeHotspot.rewardXp} XP · +${activeHotspot.rewardUsd.toFixed(2)} USDC
                </span>
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold text-[#0B2523]">
                  {activeHotspot.label}
                </h2>
                <p className="text-sm font-medium text-[#0F766E] mt-1">
                  {activeHotspot.personOrSubject}
                </p>
              </div>
              <p className="text-sm text-[#314744] leading-relaxed">
                {activeHotspot.story}
              </p>
              <div className="pt-3 border-t border-[#EFE9DC] text-xs text-[#526562]">
                <span className="font-medium text-[#0B2523]">Live audio cue: </span>
                {activeHotspot.ambientCue}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs text-[#526562]">Venue Walkthrough</p>
              <h2 className="font-display text-xl font-semibold text-[#0B2523]">
                Inspect a hotspot inside the live feed
              </h2>
              <p className="text-sm text-[#314744] leading-relaxed">
                Tap markers 1–3 on the venue camera to preview the sound booth, beach crowd, or oceanfront terrace and claim Web3 rewards.
              </p>
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-[#EFE9DC] flex flex-wrap gap-2">
            {scene.hotspots.map((spot, idx) => {
              const done = discoveredMomentIds.includes(spot.id);
              const active = activeHotspot?.id === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => onSelectHotspot(spot)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0B2523] text-white border-[#0B2523]'
                      : done
                        ? 'bg-[#EAF6F4] text-[#0F766E] border-[#BBE2DC]'
                        : 'bg-[#FAF7F0] text-[#314744] border-[#E3DAC9] hover:border-[#0B2523]'
                  }`}
                >
                  {done ? '✓' : `${idx + 1}.`} {spot.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Guestlist & Diaspora Feed Chatter */}
        <div className="panel-watermark lg:col-span-7 bg-gradient-to-br from-white via-[#FAF7F0] to-[#F5EFE6] border border-[#E3DAC9] rounded-2xl p-6 sm:p-7 shadow-[0_6px_24px_-8px_rgba(11,37,35,0.08)] flex flex-col justify-between space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#0B2523]">
                Live Guestlist & Diaspora Roll Call
              </h2>
              <p className="text-xs text-[#526562] mt-0.5">
                Who is linking up for {scene.location} ({scene.country})
              </p>
            </div>
            <span className="font-mono-num text-xs text-[#526562]">
              {sceneNotes.length} check-ins
            </span>
          </div>

          <div className="space-y-3 max-h-56 overflow-y-auto pr-1">
            {sceneNotes.length === 0 ? (
              <div className="py-8 text-center border border-dashed border-[#E3DAC9] rounded-xl text-sm text-[#526562]">
                No guestlist roll-call notes yet for {scene.location}. Drop where you’re flying in from!
              </div>
            ) : (
              sceneNotes.map((note) => (
                <div
                  key={note.id}
                  className="py-3 border-b border-[#EFE9DC] last:border-b-0 flex items-start justify-between gap-4"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#526562]">
                      <span className="font-medium text-[#0B2523]">
                        {note.authorName}
                      </span>
                      {note.authorHandle && (
                        <span className="font-mono-num">{note.authorHandle}</span>
                      )}
                      <span aria-hidden="true">·</span>
                      <span>{note.moodTag}</span>
                    </div>
                    <p className="text-sm text-[#1D3532] leading-relaxed">
                      {note.message}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onLikeNote(note.id, note.likesCount)}
                    disabled={!isSignedIn}
                    aria-label="Upvote guestlist check-in"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-[#E3DAC9] text-xs font-mono-num text-[#314744] hover:border-[#0B2523] disabled:opacity-50 shrink-0 cursor-pointer"
                  >
                    <Heart className="w-3.5 h-3.5 text-[#D97706]" />
                    {note.likesCount}
                  </button>
                </div>
              ))
            )}
          </div>

          {isSignedIn ? (
            <form onSubmit={handleSubmitNote} className="space-y-3 pt-2 border-t border-[#EFE9DC]">
              <div className="flex flex-wrap items-center gap-1.5">
                {MOOD_TAGS.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setSelectedMood(tag)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedMood === tag
                        ? 'bg-[#0B2523] text-white'
                        : 'bg-[#FAF7F0] text-[#526562] hover:text-[#0B2523]'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  maxLength={280}
                  value={noteInput}
                  onChange={(e) => setNoteInput(e.target.value)}
                  placeholder={`Check in from Kingston, London, Toronto, Miami, or NYC...`}
                  className="flex-1 px-3.5 py-2.5 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] placeholder:text-[#7E908D] focus:outline-none focus:border-[#0F766E]"
                />
                <button
                  type="submit"
                  disabled={posting || !noteInput.trim()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#0F766E] text-white rounded-lg hover:bg-[#0D625B] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Post
                </button>
              </div>
            </form>
          ) : (
            <div className="pt-3 border-t border-[#EFE9DC] flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#526562]">
                Sign in with Google to post your arrival city, claim VIP passes, and sync Web3 payouts.
              </p>
              <button
                type="button"
                onClick={onOpenConnect}
                className="px-3.5 py-2 text-xs font-medium bg-[#0B2523] text-white rounded-lg hover:bg-[#133B37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Sign In to Check In
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
