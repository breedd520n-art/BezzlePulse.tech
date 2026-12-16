import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Camera,
  Check,
  Compass,
  Heart,
  MapPin,
  Send,
  Sparkles,
  Ticket,
  Volume2,
  VolumeX,
  Wind,
} from 'lucide-react';
import type { FieldNote, LiveScene, MoodTag, SceneHotspot } from '../types';
import { AtmosphereCanvas } from './AtmosphereCanvas';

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
}: LiveViewfinderProps) {
  const [lensMode, setLensMode] = useState<LensMode>('wide');
  const [atmosphereOn, setAtmosphereOn] = useState(true);
  const [now, setNow] = useState(() => new Date());
  const [noteInput, setNoteInput] = useState('');
  const [selectedMood, setSelectedMood] = useState<MoodTag>('Sunset Beach');
  const [posting, setPosting] = useState(false);
  const [rsvping, setRsvping] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [scene.id]);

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

  const countdown = useMemo(
    () => formatCountdown(scene.eventDateIso, now.getTime()),
    [scene.eventDateIso, now],
  );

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
    <section className="space-y-6">
      {/* Main Tropical Live Event Viewfinder */}
      <div className="bg-gradient-to-br from-[#072521] via-[#051714] to-[#0A2E28] rounded-2xl overflow-hidden border border-[#1B524B] shadow-[0_28px_60px_-20px_rgba(5,35,30,0.6)]">
        {/* Top Telemetry Strip */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-[#11312D] flex flex-wrap items-center justify-between gap-4 text-xs text-[#C4DDD9]">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-medium text-[#FAF7F0]">{categoryLabel}</span>
            <span aria-hidden="true" className="text-[#4B746F]">·</span>
            <span className="inline-flex items-center gap-1.5 text-[#E2F2EF]">
              <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
              {scene.location}, {scene.country}
            </span>
            <span aria-hidden="true" className="text-[#4B746F] hidden sm:inline">·</span>
            <span className="font-mono-num text-[#9AC0BA] hidden sm:inline">
              {scene.coordinates}
            </span>
          </div>

          <div className="flex items-center gap-4 font-mono-num text-[#E2F2EF]">
            <span className="inline-flex items-center gap-1.5 text-[#FBBF24]">
              <Calendar className="w-3.5 h-3.5" />
              Starts in {countdown}
            </span>
            <span aria-hidden="true" className="text-[#4B746F] hidden md:inline">·</span>
            <span className="hidden md:inline text-[#FAF7F0]">{localTime}</span>
            <span aria-hidden="true" className="text-[#4B746F] hidden lg:inline">·</span>
            <span className="hidden lg:inline-flex items-center gap-1 text-[#9AC0BA]">
              <Wind className="w-3.5 h-3.5" />
              {scene.temperatureC}°C · {scene.weatherLabel}
            </span>
          </div>
        </div>

        {/* Live Camera Viewport */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B221F] select-none">
          {!imgError ? (
            <img
              src={scene.imageUrl}
              alt={`${scene.title} in ${scene.location}, ${scene.country}`}
              referrerPolicy="no-referrer"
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

          {/* Optical Frame Guides */}
          <div className="pointer-events-none absolute inset-4 sm:inset-6 z-10">
            <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-white/45" />
            <div className="absolute top-0 right-0 w-5 h-5 border-t border-r border-white/45" />
            <div className="absolute bottom-0 left-0 w-5 h-5 border-b border-l border-white/45" />
            <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-white/45" />
          </div>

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
                        ? 'bg-[#0F766E]/90 border-white/85 text-white hover:scale-105'
                        : 'bg-[#071A18]/85 border-white/85 text-white hover:bg-[#0F766E] hover:scale-110'
                  }`}
                >
                  <span className="font-mono-num text-xs font-semibold">
                    {isDiscovered ? '✓' : index + 1}
                  </span>
                </span>
                <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-11 whitespace-nowrap px-2.5 py-1 rounded-md bg-[#071A18]/92 text-[#FAF7F0] text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity border border-white/15">
                  {hotspot.label}
                </span>
              </button>
            );
          })}

          {/* Contrast Scrim & Event Headline */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-[#020E0C] via-[#041E1A]/85 to-transparent z-10" />
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 z-20 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#E2F2EF] mb-1.5">
                <span>{scene.scheduleSummary}</span>
                <span aria-hidden="true">·</span>
                <span>{scene.hostLineup}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-num">
                  {scene.initialWatchers + sceneNotes.length} tuned in
                </span>
              </div>
              <h1 className="font-display text-2xl sm:text-4xl font-semibold text-white tracking-tight text-balance">
                {scene.title}
              </h1>
              <p className="text-sm text-[#E7EFED] mt-1.5 line-clamp-2">
                {scene.summary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleRsvpClick}
                disabled={isRsvped || rsvping}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isAudioPlaying
                    ? 'bg-[#0F766E] border-[#2DD4BF]/50 text-white'
                    : 'bg-[#071A18]/85 border-white/25 text-white hover:bg-[#11312D]'
                }`}
              >
                {isAudioPlaying ? (
                  <Volume2 className="w-4 h-4" />
                ) : (
                  <VolumeX className="w-4 h-4" />
                )}
                {isAudioPlaying ? 'Ambience On' : 'Hear Crowd & Surf'}
              </button>

              <button
                type="button"
                onClick={() => setAtmosphereOn((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium bg-[#071A18]/85 border border-white/25 text-white hover:bg-[#11312D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {atmosphereOn ? 'Atmosphere' : 'Clean Lens'}
              </button>
            </div>
          </div>
        </div>

        {/* Camera Angle & Check-In Strip */}
        <div className="px-4 sm:px-6 py-3.5 bg-[#0B221F] border-t border-[#143B37] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 bg-[#071A18] p-1 rounded-lg border border-[#143B37]">
            {(
              [
                { id: 'wide', label: 'Wide Venue' },
                { id: 'people', label: 'Crowd & Stage' },
                { id: 'detail', label: 'Close Detail' },
              ] as const
            ).map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setLensMode(mode.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lensMode === mode.id
                    ? 'bg-[#FAF7F0] text-[#0B2523]'
                    : 'text-[#9AC0BA] hover:text-white'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#C4DDD9]">
            <span className="inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[#F59E0B]" />
              {scene.capacityLabel}
            </span>
            <span aria-hidden="true" className="text-[#4B746F]">·</span>
            <span className="font-mono-num text-[#FAF7F0]">
              {discoveredInScene}/{scene.hotspots.length} Venue Spots Checked
            </span>
          </div>
        </div>
      </div>

      {/* Two-Column Venue Spotlight + Live Diaspora Guestlist Chatter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Venue Spotlight Card */}
        <div className="lg:col-span-5 bg-gradient-to-br from-white via-[#FAF7F0] to-[#F5EFE6] border border-[#E3DAC9] rounded-2xl p-6 sm:p-7 shadow-[0_6px_24px_-8px_rgba(11,37,35,0.08)] flex flex-col justify-between">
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
        <div className="lg:col-span-7 bg-gradient-to-br from-white via-[#FAF7F0] to-[#F5EFE6] border border-[#E3DAC9] rounded-2xl p-6 sm:p-7 shadow-[0_6px_24px_-8px_rgba(11,37,35,0.08)] flex flex-col justify-between space-y-5">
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
