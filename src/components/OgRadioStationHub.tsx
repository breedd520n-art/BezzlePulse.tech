import { useEffect, useState } from 'react';
import {
  Award,
  Coins,
  Disc3,
  ExternalLink,
  Flame,
  Headphones,
  Pause,
  Play,
  Radio,
  Sparkles,
  Volume2,
  Wallet,
  Zap,
} from 'lucide-react';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
import type { SoundtrackItem } from '../types';

export type OgRadioStationId =
  | 'all'
  | 'clean'
  | 'reggae-dancehall'
  | 'gospel-inspirational'
  | 'competition';

export interface OgRadioChannelMeta {
  id: OgRadioStationId;
  label: string;
  tagline: string;
  badge: string;
}

export const OG_RADIO_CHANNELS: OgRadioChannelMeta[] = [
  {
    id: 'all',
    label: '24/7 Main Rotation',
    tagline: 'Full Orize’n Global & OG Radio Continuous Broadcast',
    badge: 'ON AIR 24/7',
  },
  {
    id: 'clean',
    label: 'Clean & Positive',
    tagline: 'Uplifting family-friendly Orize’n rotation',
    badge: 'CLEAN',
  },
  {
    id: 'reggae-dancehall',
    label: 'Reggae & Dancehall',
    tagline: 'Yard anthems, conscious roots & street bashment',
    badge: 'REGGAE / DH',
  },
  {
    id: 'gospel-inspirational',
    label: 'Gospel & Inspirational',
    tagline: 'Spiritual, conscious & uplifting praise rotation',
    badge: 'GOSPEL',
  },
  {
    id: 'competition',
    label: 'Competition & Originals',
    tagline: 'Flagship Orize’n Global & Trapaneur showcase cuts',
    badge: 'SPOTLIGHT',
  },
];

export interface OgRadioTrackMeta {
  id: string;
  artist: string;
  title: string;
  stationIds: OgRadioStationId[];
  stationLabel: string;
  durationSec: number;
  bpm: number;
  audioUrl: string;
  artworkUrl: string;
  rating: string;
  vibeNote: string;
  listenUrl: string;
  musicCategory: 'reggae' | 'dancehall';
  riddimStyle: 'one_drop_roots' | 'dancehall_bounce' | 'bashment_pulse' | 'trap_yard';
}

export const OG_RADIO_VERIFIED_TRACKS: OgRadioTrackMeta[] = [
  {
    id: 'og-radio-more-money-trapaneur-kartel',
    artist: 'Trapaneur ft. Vybz Kartel',
    title: 'More Money',
    stationIds: ['clean', 'competition', 'reggae-dancehall'],
    stationLabel: 'Approved Main Rotation · ISRC USJ3V2466496',
    durationSec: 197,
    bpm: 98,
    audioUrl: 'https://orizenglobal.com/assets/audio/more-money-competition.mp3',
    artworkUrl: 'https://orizenglobal.com/assets/images/radio/more-money-official-cover.webp',
    rating: 'Clean · Competition Anchor',
    vibeNote: 'Flagship Orize’n Global Music release anchored in 24/7 OG Radio main rotation.',
    listenUrl: 'https://orizenglobal.com/orizen-radio?station=clean',
    musicCategory: 'dancehall',
    riddimStyle: 'dancehall_bounce',
  },
  {
    id: 'og-radio-niarbym-god-save-my-soul',
    artist: 'Niarbym',
    title: 'God Save My Soul',
    stationIds: ['clean', 'gospel-inspirational'],
    stationLabel: 'OG Music Debut · Clean Rotation',
    durationSec: 192,
    bpm: 92,
    audioUrl: 'https://orizenglobal.com/assets/audio/niarbym-god-save-my-soul.mp3',
    artworkUrl: 'https://orizenglobal.com/assets/images/niarbym/god-save-my-soul-promo.jpg',
    rating: 'Clean · Gospel & Conscious',
    vibeNote: 'Uplifting debut on the Won’t Let Go Riddim spotlighted across Smile Jamaica & OG Radio.',
    listenUrl: 'https://youtube.com/shorts/bX8A-bEwQLk?si=MthsIjg77YFR4kBQ',
    musicCategory: 'reggae',
    riddimStyle: 'one_drop_roots',
  },
  {
    id: 'og-radio-yungg-muta-omnipresent',
    artist: 'Yungg Muta',
    title: 'Omnipresent',
    stationIds: ['clean', 'reggae-dancehall'],
    stationLabel: 'OG Radio Promotional Rotation',
    durationSec: 180,
    bpm: 95,
    audioUrl: 'https://orizenglobal.com/assets/audio/yungg-muta-omnipresent.mp3',
    artworkUrl: 'https://orizenglobal.com/assets/images/releases/yungg-muta-omnipresent-cover.png',
    rating: 'Clean · Reggae & Conscious',
    vibeNote: 'Conscious Alike-ebulan Records rotation feature spinning daily on OG Radio.',
    listenUrl: 'https://orizenglobal.com/orizen-radio?station=clean',
    musicCategory: 'reggae',
    riddimStyle: 'one_drop_roots',
  },
  {
    id: 'og-radio-triple-d-believe',
    artist: 'Triple D Lava Dan',
    title: 'Believe In Your Self',
    stationIds: ['clean', 'reggae-dancehall'],
    stationLabel: 'Orize’n Global Catalog',
    durationSec: 156,
    bpm: 96,
    audioUrl: 'https://orizenglobal.com/assets/audio/triple-d-believe-in-yourself.mp3',
    artworkUrl: 'https://orizenglobal.com/assets/images/releases/triple-d-believe-in-yourself-ep-cover.jpeg',
    rating: 'Clean · Reggae & Conscious',
    vibeNote: 'Motivational OG Radio staple encouraging self-belief and resilience worldwide.',
    listenUrl: 'https://orizenglobal.com/orizen-radio?station=clean',
    musicCategory: 'reggae',
    riddimStyle: 'one_drop_roots',
  },
  {
    id: 'og-radio-triple-d-mi-amor',
    artist: 'Triple D Lava Dan',
    title: 'Mi Amor',
    stationIds: ['clean', 'reggae-dancehall'],
    stationLabel: 'Orize’n Global Catalog · Love & Soul',
    durationSec: 225,
    bpm: 94,
    audioUrl: 'https://orizenglobal.com/assets/audio/triple-d-mi-amor.mp3',
    artworkUrl: 'https://orizenglobal.com/assets/images/releases/triple-d-believe-in-yourself-ep-cover.jpeg',
    rating: 'Clean · Love & Soul',
    vibeNote: 'Melodic Lovers Rock and Reggae soul featured on OG Radio’s Love Evol(VE) & Clean blocks.',
    listenUrl: 'https://orizenglobal.com/orizen-radio?station=love-evolve',
    musicCategory: 'reggae',
    riddimStyle: 'one_drop_roots',
  },
  {
    id: 'og-radio-trapaneur-jamaica',
    artist: 'RP N’Trapaneur & King Dawad',
    title: 'Jamaica',
    stationIds: ['clean', 'reggae-dancehall', 'competition'],
    stationLabel: 'OG Radio Promotional Rotation',
    durationSec: 213,
    bpm: 96,
    audioUrl: 'https://orizenglobal.com/assets/audio/trapaneur-jamaica-king-david.mp3',
    artworkUrl: 'https://orizenglobal.com/assets/images/releases/jamaica-rp-ntrapaneur-king-dawad-cover.jpg',
    rating: 'Clean · Reggae & Conscious',
    vibeNote: 'Island pride tribute uniting RP N’Trapaneur and King Dawad on Orize’n Global.',
    listenUrl: 'https://orizenglobal.com/orizen-radio?station=reggae-dancehall',
    musicCategory: 'reggae',
    riddimStyle: 'one_drop_roots',
  },
  {
    id: 'og-radio-trapaneur-eyes-on-me',
    artist: 'Trapaneur',
    title: 'Eyes on Me',
    stationIds: ['clean', 'reggae-dancehall', 'competition'],
    stationLabel: 'Orize’n Global Originals',
    durationSec: 154,
    bpm: 101,
    audioUrl: 'https://orizenglobal.com/assets/audio/trapaneur-eyes-on-me.mp3',
    artworkUrl: 'https://orizenglobal.com/assets/images/releases/trapaneur-eyes-on-me-cover.jpeg',
    rating: 'Clean · Dancehall & Lifestyle',
    vibeNote: 'Sharp modern Dancehall cut from Orize’n Global founder Trapaneur.',
    listenUrl: 'https://orizenglobal.com/orizen-radio?station=reggae-dancehall',
    musicCategory: 'dancehall',
    riddimStyle: 'dancehall_bounce',
  },
  {
    id: 'og-radio-trapaneur-world-peace',
    artist: 'Trapaneur ft. Sustane',
    title: 'World Peace',
    stationIds: ['clean', 'reggae-dancehall'],
    stationLabel: 'ISRC QZPYN2562101 · Clean Rotation',
    durationSec: 253,
    bpm: 93,
    audioUrl: 'https://orizenglobal.com/assets/audio/trapaneur-world-peace-sustane.mp3',
    artworkUrl: 'https://orizenglobal.com/assets/images/releases/world-peace-trapaneur-sustane-cover.jpeg',
    rating: 'Clean · Conscious Reggae',
    vibeNote: 'Global peace message carried across OG Radio’s Clean & Reggae rotations.',
    listenUrl: 'https://orizenglobal.com/orizen-radio?station=clean',
    musicCategory: 'reggae',
    riddimStyle: 'one_drop_roots',
  },
  {
    id: 'og-radio-rod-pinnock-i-love-you-lord',
    artist: 'Rod Pinnock & Monster Twins',
    title: 'I Love You Lord',
    stationIds: ['clean', 'gospel-inspirational'],
    stationLabel: 'Range Rover Riddim · Gospel Block',
    durationSec: 186,
    bpm: 90,
    audioUrl: 'https://orizenglobal.com/assets/audio/rod-pinnock-monster-man-i-love-u-god.mp3',
    artworkUrl: 'https://orizenglobal.com/assets/images/releases/rod-pinnock-i-love-you-lord-range-rover-riddim-2003.jpeg',
    rating: 'Clean · Gospel & Inspirational',
    vibeNote: 'Classic 2003 Range Rover Riddim inspirational cut in OG Radio’s Gospel block.',
    listenUrl: 'https://orizenglobal.com/orizen-radio?station=gospel-inspirational',
    musicCategory: 'reggae',
    riddimStyle: 'one_drop_roots',
  },
  {
    id: 'og-radio-mr-gallimore-what-a-hell',
    artist: 'Mr. Gallimore',
    title: 'What A Hell',
    stationIds: ['gospel-inspirational'],
    stationLabel: 'P&W Music · ISRC JMB78202600001',
    durationSec: 149,
    bpm: 96,
    audioUrl: 'https://orizenglobal.com/assets/audio/mr-gallimore-what-a-hell.mp3',
    artworkUrl: 'https://orizenglobal.com/assets/images/radio/mr-gallimore-what-a-hell-cover.webp',
    rating: 'Gospel · Inspirational',
    vibeNote: 'Official P&W Music gospel broadcast spinning in OG Radio Inspirational rotation.',
    listenUrl: 'https://orizenglobal.com/orizen-radio?station=gospel-inspirational',
    musicCategory: 'reggae',
    riddimStyle: 'one_drop_roots',
  },
  {
    id: 'og-radio-kemikal-rattatat',
    artist: 'Kemikal',
    title: 'Rattatat',
    stationIds: ['reggae-dancehall'],
    stationLabel: 'Knackoutt Production · Dancehall Block',
    durationSec: 171,
    bpm: 104,
    audioUrl: 'https://orizenglobal.com/assets/audio/kemikal/rattatat.mp3',
    artworkUrl: 'https://orizenglobal.com/assets/images/kemikal/rattatat.png',
    rating: 'Dancehall · Explicit Block',
    vibeNote: 'Hard-hitting Knackoutt Production Dancehall burner by GTA OST star Kemikal.',
    listenUrl: 'https://orizenglobal.com/orizen-radio?station=dark-explicit',
    musicCategory: 'dancehall',
    riddimStyle: 'bashment_pulse',
  },
  {
    id: 'og-radio-christmas-2026-program',
    artist: 'OG Radio Special Broadcast',
    title: 'OG’s Christmas 2026 Full Station Program',
    stationIds: ['clean', 'competition'],
    stationLabel: '50-Minute Holiday & Community Broadcast',
    durationSec: 2981,
    bpm: 96,
    audioUrl: 'https://orizenglobal.com/assets/audio/christmas-2026/ogs-christmas-2026.mp3',
    artworkUrl: 'https://orizenglobal.com/assets/images/christmas-2026/ogs-christmas-2026.png',
    rating: 'Clean · Special Program',
    vibeNote: 'Complete 49-minute Orize’n Global OG’s Christmas 2026 mix featuring Golden Rama, Teko & Trapaneur.',
    listenUrl: 'https://orizenglobal.com/orizen-radio',
    musicCategory: 'reggae',
    riddimStyle: 'one_drop_roots',
  },
];

interface OgRadioStationHubProps {
  tracks: SoundtrackItem[];
  activeTrackId: string | null;
  isTrackPlaying: boolean;
  rewardBalanceUsd: number;
  sessionRadioRoyaltiesUsd: number;
  sessionRadioTicks: number;
  radioCountdownSec: number;
  liveListenersCount?: number;
  onPlayTrack: (track: SoundtrackItem) => void;
  onOpenPayouts: () => void;
  onTriggerGlobalBlast?: () => void;
  onToast?: (msg: string) => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

export function OgRadioStationHub({
  tracks,
  activeTrackId,
  isTrackPlaying,
  rewardBalanceUsd,
  sessionRadioRoyaltiesUsd,
  sessionRadioTicks,
  radioCountdownSec,
  liveListenersCount,
  onPlayTrack,
  onOpenPayouts,
  onTriggerGlobalBlast,
  onToast,
  onTrackAnalytics,
}: OgRadioStationHubProps) {
  const [selectedStation, setSelectedStation] = useState<OgRadioStationId>('all');
  const [failedArtIds, setFailedArtIds] = useState<Record<string, boolean>>({});

  const filteredRadioTracks = OG_RADIO_VERIFIED_TRACKS.filter((item) =>
    selectedStation === 'all' ? true : item.stationIds.includes(selectedStation),
  );

  const toSoundtrackItem = (meta: OgRadioTrackMeta): SoundtrackItem => {
    const existing = tracks.find((t) => t.id === meta.id);
    if (existing) return existing;
    return {
      id: meta.id,
      artist: meta.artist,
      title: meta.title,
      parishOrCity: 'Kingston, Jamaica · OG Radio',
      genre: `OG Radio · ${meta.stationLabel}`,
      musicCategory: meta.musicCategory,
      bpm: meta.bpm,
      riddimStyle: meta.riddimStyle,
      featuredSpot: true,
      pairedEnvironment: 'both',
      vibeNote: meta.vibeNote,
      listenUrl: meta.listenUrl,
      previewUrl: meta.audioUrl,
      customAudioUrl: meta.audioUrl,
      artworkUrl: meta.artworkUrl,
    };
  };

  const activeOgMeta =
    OG_RADIO_VERIFIED_TRACKS.find((t) => t.id === activeTrackId) || null;
  const isOgRadioOnAir = Boolean(activeOgMeta && isTrackPlaying);
  const effectiveListeners = Math.max(
    liveListenersCount ?? 0,
    isOgRadioOnAir ? 1 : 0,
  );
  const featuredBroadcastTrack =
    activeOgMeta || filteredRadioTracks[0] || OG_RADIO_VERIFIED_TRACKS[0];

  const handleTuneInPrimary = () => {
    const target = activeOgMeta || filteredRadioTracks[0] || OG_RADIO_VERIFIED_TRACKS[0];
    onTrackAnalytics?.('og_radio_tune_in', `OG Radio Tune In (${target.title})`, 1);
    onPlayTrack(toSoundtrackItem(target));
  };

  const formatDur = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  const progressPct = isOgRadioOnAir
    ? Math.max(4, Math.min(100, ((30 - radioCountdownSec) / 30) * 100))
    : 0;

  return (
    <section
      id="og-radio-live-station"
      aria-label="OG Radio Live Broadcast and Royalties Console"
      className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#031411] via-[#072620] to-[#140B03] border-2 border-amber-400/50 shadow-[0_24px_65px_-18px_rgba(245,158,11,0.38)] text-white p-5 sm:p-8 space-y-6"
    >
      <TropicalLeafCorners />

      {/* Top Live Status & Royalties Banner */}
      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <OrizenGlobalLogo size="sm" jointLabel="24/7 Joint Radio" />
            <span
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-xl text-[11px] font-black uppercase tracking-wider border ${
                isOgRadioOnAir
                  ? 'bg-red-500/25 border-red-400 text-red-200 animate-pulse'
                  : 'bg-amber-400/20 border-amber-400/50 text-amber-300'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              {isOgRadioOnAir ? 'ON AIR · PAYING ROYALTIES LIVE' : 'OG RADIO · ORIZE’N GLOBAL'}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-[11px] font-bold bg-emerald-500/20 border border-emerald-400/40 text-emerald-200">
              <Headphones className="w-3.5 h-3.5 text-emerald-300" />
              {effectiveListeners > 0
                ? `${effectiveListeners.toLocaleString()} Active ${effectiveListeners === 1 ? 'Listener' : 'Listeners'} Live`
                : 'Live Stream Ready (0 Active)'}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-[11px] font-bold bg-white/10 border border-white/20 text-amber-200">
              <Coins className="w-3.5 h-3.5 text-amber-300" />
              +$0.05 USDC / Stream + Every 30s Airtime
            </span>
          </div>

          <h2 className="font-display text-2xl sm:text-4xl font-black tracking-tight leading-tight">
            OG Radio Live Broadcast{' '}
            <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-emerald-300 bg-clip-text text-transparent">
              &amp; Instant Streaming Royalties
            </span>
          </h2>
          <p className="text-sm text-emerald-100/85 leading-relaxed">
            Official 24/7 Orize’n Global station broadcasting right on your page. Press{' '}
            <strong className="text-amber-300">Tune In Live</strong> or pick any track below to
            stream Kingston masters and log{' '}
            <strong className="text-emerald-300">+0.05 in-app credit + 10 XP</strong> in your
            BezzlePulse ledger on play and every 30 seconds of airtime (real-money disbursement
            requires owner review &amp; live payout setup).
          </p>
        </div>

        {/* Live Royalties Wallet Box */}
        <div className="shrink-0 w-full lg:w-[340px] rounded-2xl bg-black/55 backdrop-blur-md border border-amber-400/40 p-4 space-y-3 shadow-xl">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-400" />
              Your Radio Royalties Ledger
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
              50/50 Creator Pool
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-xl bg-white/5 border border-white/10 p-2.5">
              <p className="text-[10px] uppercase tracking-wider text-emerald-200/70">
                Wallet Balance
              </p>
              <p className="text-lg font-mono font-black text-emerald-300">
                ${rewardBalanceUsd.toFixed(2)}
              </p>
              <p className="text-[10px] text-white/55">USDC Available</p>
            </div>
            <div className="rounded-xl bg-amber-500/10 border border-amber-400/25 p-2.5">
              <p className="text-[10px] uppercase tracking-wider text-amber-200/80">
                OG Radio Session
              </p>
              <p className="text-lg font-mono font-black text-amber-300">
                +${sessionRadioRoyaltiesUsd.toFixed(2)}
              </p>
              <p className="text-[10px] text-amber-200/70">
                {sessionRadioTicks} royalty {sessionRadioTicks === 1 ? 'payout' : 'payouts'}
              </p>
            </div>
          </div>

          {/* 30-second live royalty timer progress */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-white/75 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                {isOgRadioOnAir
                  ? `Next +0.05 credit in ${radioCountdownSec}s`
                  : 'Press Play to activate 30s reward counter'}
              </span>
              <span className="font-mono text-amber-300 font-bold">
                {isOgRadioOnAir ? 'ACTIVE' : 'STANDBY'}
              </span>
            </div>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenPayouts}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black bg-gradient-to-r from-emerald-400 to-teal-300 text-[#031714] hover:brightness-110 transition-all cursor-pointer shadow-lg"
          >
            <Wallet className="w-4 h-4" />
            Cash Out Royalties (${rewardBalanceUsd.toFixed(2)} USDC)
          </button>
        </div>
      </div>

      {/* Main On-Air Broadcast Deck */}
      <div className="relative z-10 rounded-2xl bg-gradient-to-r from-[#06221C]/95 via-[#0B1E1A]/95 to-[#1D1206]/95 border border-emerald-400/35 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-4 min-w-0">
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-black/60 border border-amber-400/40 shrink-0 flex items-center justify-center">
            {!failedArtIds[featuredBroadcastTrack.id] ? (
              <img
                src={featuredBroadcastTrack.artworkUrl}
                alt={`${featuredBroadcastTrack.artist} — ${featuredBroadcastTrack.title}`}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedArtIds((prev) => ({
                    ...prev,
                    [featuredBroadcastTrack.id]: true,
                  }))
                }
                className="w-full h-full object-cover"
              />
            ) : (
              <Disc3
                className={`w-9 h-9 text-amber-300 ${isOgRadioOnAir ? 'animate-spin' : ''}`}
              />
            )}
            {isOgRadioOnAir && (
              <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-red-600 text-[9px] font-black uppercase tracking-wider text-white">
                LIVE
              </span>
            )}
          </div>

          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 border border-amber-400/40">
                {isOgRadioOnAir ? 'NOW SPINNING ON OG RADIO' : 'READY ON DECK'}
              </span>
              <span className="text-[11px] font-mono text-emerald-300/90">
                {featuredBroadcastTrack.stationLabel}
              </span>
            </div>
            <h3 className="font-display text-lg sm:text-xl font-black text-white truncate">
              {featuredBroadcastTrack.artist} — {featuredBroadcastTrack.title}
            </h3>
            <p className="text-xs text-white/70 line-clamp-1">
              {featuredBroadcastTrack.vibeNote}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleTuneInPrimary}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-black transition-all cursor-pointer shadow-lg ${
              isOgRadioOnAir
                ? 'bg-red-500 hover:bg-red-400 text-white'
                : 'bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 text-[#041815] hover:scale-[1.02]'
            }`}
          >
            {isOgRadioOnAir ? (
              <>
                <Pause className="w-4 h-4 fill-white" />
                Pause OG Radio
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                1-Click Play OG Radio · Earn Royalties
              </>
            )}
          </button>

          <a
            href="https://orizenglobal.com/orizen-radio"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              onTrackAnalytics?.('og_radio_external', 'Opened orizenglobal.com/orizen-radio', 1)
            }
            className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all"
          >
            <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
            Official OG Radio
          </a>

          {onTriggerGlobalBlast && (
            <button
              type="button"
              onClick={() => {
                onTrackAnalytics?.('og_radio_blast', 'Blow Up OG Radio Worldwide', 1);
                onTriggerGlobalBlast();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-xs font-black bg-gradient-to-r from-orange-500 to-rose-500 hover:brightness-110 text-white transition-all cursor-pointer shadow-md"
            >
              <Flame className="w-3.5 h-3.5 fill-white" />
              Blow Up Station
            </button>
          )}
        </div>
      </div>

      {/* Channel / Block Selector */}
      <div className="relative z-10 flex flex-wrap items-center gap-2">
        {OG_RADIO_CHANNELS.map((ch) => {
          const active = selectedStation === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => setSelectedStation(ch.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer border ${
                active
                  ? 'bg-amber-400 text-[#051815] border-amber-300 shadow-md'
                  : 'bg-black/40 hover:bg-black/65 text-white/85 border-white/15'
              }`}
            >
              <span>{ch.label}</span>
              <span
                className={`text-[9px] px-1.5 py-0.5 rounded font-black ${
                  active ? 'bg-black/20 text-black' : 'bg-white/10 text-emerald-300'
                }`}
              >
                {ch.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Verified OG Radio Rotation Queue */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
        {filteredRadioTracks.map((item) => {
          const isThisPlaying = activeTrackId === item.id && isTrackPlaying;
          return (
            <div
              key={item.id}
              className={`rounded-2xl border p-4 transition-all flex items-center gap-3.5 ${
                isThisPlaying
                  ? 'bg-gradient-to-br from-amber-500/20 via-[#0C2B25] to-[#051613] border-amber-400 shadow-lg'
                  : 'bg-black/45 hover:bg-black/65 border-white/12'
              }`}
            >
              <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-black/70 border border-white/15 shrink-0 flex items-center justify-center">
                {!failedArtIds[item.id] ? (
                  <img
                    src={item.artworkUrl}
                    alt={`${item.artist} — ${item.title}`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedArtIds((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Volume2 className="w-6 h-6 text-amber-300" />
                )}
              </div>

              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-bold text-amber-300 uppercase tracking-wide truncate">
                    {item.rating}
                  </span>
                </div>
                <h4 className="font-display text-sm font-black text-white truncate">
                  {item.title}
                </h4>
                <p className="text-xs text-emerald-200/85 font-medium truncate">
                  {item.artist}
                </p>
                <p className="text-[10px] font-mono text-white/55">
                  {formatDur(item.durationSec)} · +$0.05 USDC
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onTrackAnalytics?.('og_radio_track_play', `${item.artist} — ${item.title}`, 1);
                  onPlayTrack(toSoundtrackItem(item));
                }}
                aria-label={`${isThisPlaying ? 'Pause' : 'Play'} ${item.title} by ${item.artist}`}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  isThisPlaying
                    ? 'bg-red-500 hover:bg-red-400 text-white animate-pulse'
                    : 'bg-emerald-400 hover:bg-emerald-300 text-[#031714]'
                }`}
              >
                {isThisPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-white" />
                    Live
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Play
                  </>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Share & Attribution Footer */}
      <div className="relative z-10 pt-3 border-t border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 text-xs text-emerald-100/80">
          <span className="inline-flex items-center gap-1.5 font-bold text-amber-300">
            <Zap className="w-3.5 h-3.5" />
            Continuous Royalty Rotation Active
          </span>
          <span>·</span>
          <a
            href="https://orizenglobal.com/listen"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-amber-300"
          >
            orizenglobal.com/listen
          </a>
          <span>·</span>
          <a
            href="https://orizenglobal.com/og-radio-artists"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-amber-300"
          >
            Explore All OG Radio Artists
          </a>
        </div>

        <UniversalShareBar
          title="OG Radio Live 24/7 on BezzlePulse — Stream Orize'n Global & Earn Royalties!"
          variant="compact-dark"
          showPulseLogoBtn
          onToast={onToast}
          onShare={(platform) =>
            onTrackAnalytics?.('share_og_radio', `Shared OG Radio via ${platform}`, 1)
          }
        />
      </div>
    </section>
  );
}
