import { useRef, useState } from 'react';
import {
  ArrowRight,
  Coins,
  Disc3,
  ExternalLink,
  Globe,
  Loader2,
  Music,
  Pause,
  Play,
  Plus,
  Search,
  SkipBack,
  SkipForward,
  Trash2,
  Upload,
  Volume2,
  Wallet,
  X,
} from 'lucide-react';
import type { RiddimStyle, SceneEnvironment, SoundtrackItem } from '../types';
import { SocialActionBar } from './SocialActionBar';
import { DistributionSuperHub } from './DistributionSuperHub';
import { resolveFreshAirSongCover } from '../utils/freshAirArtwork';

interface JamaicanSoundDeckProps {
  tracks: SoundtrackItem[];
  activeTrack: SoundtrackItem | null;
  isTrackPlaying: boolean;
  isTrackLoading: boolean;
  trackProgress: { currentSec: number; durationSec: number };
  songVolume: number;
  onToggleTrack: (track: SoundtrackItem) => void;
  onChangeVolume: (volume: number) => void;
  onSeekTrack: (seconds: number) => void;
  onAddCustomTrack: (track: SoundtrackItem) => void;
  onDeleteTrack?: (trackId: string) => void;
  activeEnvironment: SceneEnvironment;
  rewardBalanceUsd?: number;
  totalEarnedUsd?: number;
  onGoToPayouts?: () => void;
  isSignedIn?: boolean;
  onOpenConnect?: () => void;
  onToast?: (msg: string) => void;
}

type DeckFilter = 'all' | 'spotlight' | 'dancehall' | 'reggae';

interface LiveMusicResult {
  id: string;
  artist: string;
  title: string;
  album: string;
  genre: string;
  previewUrl: string;
  artworkUrl: string;
  durationSec: number;
  source: 'itunes' | 'deezer';
  listenUrl: string;
}

const GLOBAL_ARTIST_CHIPS = [
  'Vybz Kartel',
  'Shenseea',
  'Popcaan',
  'Skillibeng',
  'Burna Boy',
  'Wizkid',
  'Tems',
  'Bob Marley',
  'Sean Paul',
  'Rihanna',
  'Drake',
  'SZA',
  'Kendrick Lamar',
];

function toSoundtrackItem(item: LiveMusicResult): SoundtrackItem {
  const isReggae = item.genre.toLowerCase().includes('reggae');
  return {
    id: item.id,
    artist: item.artist,
    title: item.title,
    parishOrCity: item.album || 'Worldwide Release',
    genre: item.genre || 'Worldwide Music',
    musicCategory: isReggae ? 'reggae' : 'dancehall',
    bpm: isReggae ? 82 : 102,
    riddimStyle: isReggae ? 'one_drop_roots' : 'dancehall_bounce',
    featuredSpot: false,
    pairedEnvironment: 'both',
    vibeNote: `Live worldwide result (${item.source === 'itunes' ? 'Apple Music' : 'Deezer'} preview) — stream instantly or add to your deck.`,
    listenUrl: item.listenUrl,
    customAudioUrl: item.previewUrl,
    artworkUrl: item.artworkUrl || undefined,
  };
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec <= 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

export function JamaicanSoundDeck({
  tracks,
  activeTrack,
  isTrackPlaying,
  isTrackLoading,
  trackProgress,
  songVolume,
  onToggleTrack,
  onChangeVolume,
  onSeekTrack,
  onAddCustomTrack,
  onDeleteTrack,
  activeEnvironment,
  rewardBalanceUsd = 0,
  totalEarnedUsd = 0,
  onGoToPayouts,
  isSignedIn = false,
  onOpenConnect,
  onToast,
}: JamaicanSoundDeckProps) {
  const [filter, setFilter] = useState<DeckFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeWorldQuery, setActiveWorldQuery] = useState('');
  const [worldResults, setWorldResults] = useState<LiveMusicResult[]>([]);
  const [isSearchingWorld, setIsSearchingWorld] = useState(false);
  const [worldError, setWorldError] = useState<string | null>(null);
  const [artistName, setArtistName] = useState('');
  const [trackTitle, setTrackTitle] = useState('');
  const [bpm, setBpm] = useState('100');
  const [riddimStyle, setRiddimStyle] =
    useState<RiddimStyle>('dancehall_bounce');
  const [audioUrl, setAudioUrl] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const searchSeqRef = useRef(0);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const runWorldwideSearch = async (rawTerm?: string) => {
    const q = (rawTerm ?? searchQuery).trim();
    if (rawTerm !== undefined) setSearchQuery(rawTerm);
    if (!q) {
      setActiveWorldQuery('');
      setWorldResults([]);
      setWorldError(null);
      return;
    }
    const seq = ++searchSeqRef.current;
    setActiveWorldQuery(q);
    setIsSearchingWorld(true);
    setWorldError(null);
    try {
      const res = await fetch(`/api/music/search?q=${encodeURIComponent(q)}`);
      if (!res.ok) throw new Error('Search unavailable');
      const data = (await res.json()) as {
        ok?: boolean;
        items?: LiveMusicResult[];
      };
      if (seq !== searchSeqRef.current) return;
      const items = Array.isArray(data.items) ? data.items : [];
      setWorldResults(items);
      if (items.length === 0) {
        setWorldError(`No worldwide songs matched "${q}". Try another artist or song title.`);
      }
    } catch {
      if (seq !== searchSeqRef.current) return;
      setWorldResults([]);
      setWorldError('Worldwide music search is momentarily busy. Showing your local deck tracks.');
    } finally {
      if (seq === searchSeqRef.current) {
        setIsSearchingWorld(false);
      }
    }
  };

  const filteredTracks = tracks.filter((t) => {
    const isReggae =
      t.musicCategory === 'reggae' ||
      t.genre.toLowerCase().includes('reggae') ||
      t.genre.toLowerCase().includes('lovers rock');
    const isDancehall =
      t.musicCategory === 'dancehall' ||
      t.genre.toLowerCase().includes('dancehall') ||
      !isReggae;

    const matchesFilter =
      filter === 'spotlight'
        ? t.artist.toLowerCase().includes('bishmeezy') ||
          t.artist.toLowerCase().includes('money pallet') ||
          t.artist.toLowerCase().includes('short ghad') ||
          t.artist.toLowerCase().includes('shortghad')
        : filter === 'reggae'
          ? isReggae
          : filter === 'dancehall'
            ? isDancehall
            : true;

    if (!matchesFilter) return false;
    if (!normalizedQuery) return true;

    return (
      t.artist.toLowerCase().includes(normalizedQuery) ||
      t.title.toLowerCase().includes(normalizedQuery) ||
      t.parishOrCity.toLowerCase().includes(normalizedQuery) ||
      t.genre.toLowerCase().includes(normalizedQuery)
    );
  });

  const handleStepTrack = (delta: number) => {
    const pool = filteredTracks.length > 0 ? filteredTracks : tracks;
    if (pool.length === 0) return;
    const currentIndex = activeTrack
      ? pool.findIndex((t) => t.id === activeTrack.id)
      : -1;
    const nextIndex =
      currentIndex === -1
        ? 0
        : (currentIndex + delta + pool.length) % pool.length;
    onToggleTrack(pool[nextIndex]);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    const cleanName = file.name.replace(/\.[^/.]+$/, '');
    const isMp4 = file.type.includes('mp4') || /\.mp4$/i.test(file.name);
    const newTrack: SoundtrackItem = {
      id: `custom-${Date.now()}`,
      artist: artistName.trim() || 'Independent Artist',
      title: trackTitle.trim() || cleanName,
      parishOrCity: isMp4 ? 'MP4 Master Upload' : 'Custom Studio Master',
      genre: isMp4 ? 'MP4 Video / Audio Master' : 'Loaded Song Master',
      musicCategory:
        riddimStyle === 'one_drop_roots' || riddimStyle === 'dub_steppers'
          ? 'reggae'
          : 'dancehall',
      bpm: Number(bpm) || 100,
      riddimStyle,
      featuredSpot: true,
      pairedEnvironment: 'both',
      vibeNote: isMp4
        ? 'MP4 media master loaded directly into the BezzlePulse Sound System.'
        : 'Local song audio master loaded directly into the BezzlePulse Sound System.',
      listenUrl:
        'https://www.youtube.com/results?search_query=' +
        encodeURIComponent(`${artistName.trim()} ${trackTitle.trim() || cleanName}`.trim()),
      customAudioUrl: objectUrl,
    };
    onAddCustomTrack(newTrack);
    onToggleTrack(newTrack);
    setTrackTitle('');
    setFormNotice(`Loaded "${newTrack.title}" by ${newTrack.artist}.`);
    e.target.value = '';
  };

  const handleAddUrlTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackTitle.trim()) {
      setFormNotice('Enter a song title first.');
      return;
    }
    const cleanUrl = audioUrl.trim();
    const isReggaeStyle =
      riddimStyle === 'one_drop_roots' || riddimStyle === 'dub_steppers';
    const newTrack: SoundtrackItem = {
      id: `custom-${Date.now()}`,
      artist: artistName.trim() || 'Independent Artist',
      title: trackTitle.trim(),
      parishOrCity: 'Jamaica & Diaspora Sound System',
      genre: isReggaeStyle ? 'Trending Reggae' : 'Trending Dancehall',
      musicCategory: isReggaeStyle ? 'reggae' : 'dancehall',
      bpm: Math.max(65, Math.min(140, Number(bpm) || 100)),
      riddimStyle,
      featuredSpot: true,
      pairedEnvironment: 'both',
      vibeNote: cleanUrl
        ? 'Streaming custom song audio paired with tropical event feeds.'
        : 'Featured Dancehall & Reggae song added to the live Sound System playlist.',
      listenUrl: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${artistName} ${trackTitle}`)}`,
      customAudioUrl: cleanUrl || undefined,
    };
    onAddCustomTrack(newTrack);
    onToggleTrack(newTrack);
    setTrackTitle('');
    setAudioUrl('');
    setFormNotice(`Added "${newTrack.title}" by ${newTrack.artist}.`);
  };

  return (
    <section className="space-y-8">
      {/* Live Song Streaming Royalty Payments Hub Banner */}
      <div className="bg-gradient-to-r from-[#071A18] via-[#0B2523] to-[#113B37] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D97706]/20 text-[#F59E0B] text-xs font-semibold tracking-wide uppercase border border-[#D97706]/30">
            <Coins className="w-3.5 h-3.5" />
            Live Web3 Song Streaming Royalty Payments
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight font-serif text-white">
            Songs Playing Payouts Tracker
          </h2>
          <p className="text-xs sm:text-sm text-[#E3DAC9] max-w-xl leading-relaxed">
            Every song stream from Sean Paul, Vybz Kartel, Shenseea, Koffee, Popcaan, and independent Jamaican artists logs <strong className="text-white">+0.05 reward credit</strong> and <strong className="text-white">+10 XP</strong> in your in-app ledger. Real cash/USDC payouts require manual review and configured live payment rails.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4 shrink-0">
          <div>
            <p className="text-[11px] text-[#9AC0BA] font-medium">Withdrawable Balance</p>
            <p className="text-2xl font-bold font-mono-num text-[#F59E0B]">${rewardBalanceUsd.toFixed(2)} USDC</p>
          </div>
          <div className="h-10 w-px bg-white/15" />
          <div>
            <p className="text-[11px] text-[#9AC0BA] font-medium">Lifetime Earned</p>
            <p className="text-lg font-bold font-mono-num text-white">${totalEarnedUsd.toFixed(2)} USDC</p>
          </div>
          {onGoToPayouts && (
            <button
              type="button"
              onClick={onGoToPayouts}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#D97706] text-white hover:bg-[#B45309] transition-all shadow-sm cursor-pointer whitespace-nowrap ml-2"
            >
              <Wallet className="w-4 h-4" />
              Withdraw Songs Payout
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Header Console */}
      <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#EAF6F4] border border-[#BBE2DC] rounded-full text-xs font-medium text-[#0F766E]">
              <span className="w-2 h-2 rounded-full bg-[#0F766E] animate-pulse" />
              Web3 Streaming Royalty & Micropayments Active
            </div>
            <h1 className="font-display text-3xl font-semibold text-[#0B2523] tracking-tight">
              Jamaica &amp; Diaspora Sound System · Sean Paul, Vybz Kartel, Koffee &amp; More
            </h1>
            <p className="text-sm text-[#526562] leading-relaxed">
              Soundtrack your live events, parties, and island vacations with Dancehall and Reggae classics alongside independent releases. Playing songs logs in-app reward credits (+0.05 credit per stream; subject to manual review for payout).
            </p>
          </div>

          {/* Latest Updates 2026 Banner */}
          <div className="lg:col-span-2 bg-gradient-to-r from-[#071A18] via-[#0B2523] to-[#113B37] text-white rounded-2xl p-5 sm:p-6 shadow-md border border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#D97706] text-white rounded-full text-xs font-bold tracking-wide uppercase">
                Featured Spotlight Rotation
              </span>
              <span className="text-xs text-[#E3DAC9]">Sean Paul, Vybz Kartel, Bragga Phelps, Marshanz &amp; more</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {tracks.slice(0, 3).map((t) => {
                const spotlightArt = t.artworkUrl
                  ? resolveFreshAirSongCover({
                      id: t.id.replace(/^freshair-drop-/, ''),
                      title: t.title,
                      coverUrl: t.artworkUrl,
                    }).src
                  : '';
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => onToggleTrack(t)}
                    className="text-left p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer flex items-center gap-3 min-w-0"
                  >
                    {spotlightArt && (
                      <img
                        src={spotlightArt}
                        alt={`${t.artist} — ${t.title} cover art`}
                        referrerPolicy="no-referrer"
                        className="w-11 h-11 rounded-lg object-cover border border-white/15 shrink-0"
                      />
                    )}
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-xs font-bold text-[#F59E0B] truncate">{t.artist}</p>
                      <p className="text-xs font-semibold text-white truncate">{t.title}</p>
                      <p className="text-[11px] text-[#9AC0BA]">{t.bpm} BPM · {t.genre}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {activeTrack && (
            <div className="p-4 bg-[#071A18] text-[#FAF7F0] rounded-xl space-y-3 shrink-0 border border-[#143B37] w-full lg:w-[370px]">
              <div className="flex items-center gap-3">
                {activeTrack.artworkUrl ? (
                  <img
                    src={
                      resolveFreshAirSongCover({
                        id: activeTrack.id.replace(/^freshair-drop-/, ''),
                        title: activeTrack.title,
                        coverUrl: activeTrack.artworkUrl,
                      }).src
                    }
                    alt={`${activeTrack.artist} — ${activeTrack.title} cover art`}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-lg object-cover border border-[#1C4944] shrink-0"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-lg bg-[#0F2F2B] border border-[#1C4944] flex items-center justify-center shrink-0">
                    <Disc3
                      className={`w-6 h-6 text-[#F59E0B] ${
                        isTrackPlaying ? 'animate-spin' : ''
                      }`}
                    />
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-[#9AC0BA]">
                    {isTrackLoading
                      ? 'Loading Song…'
                      : isTrackPlaying
                        ? 'Playing Song'
                        : 'Ready on Deck'}{' '}
                    · <span className="font-mono-num">{activeTrack.bpm} BPM</span>
                  </p>
                  <p className="text-sm font-semibold truncate">
                    {activeTrack.artist} — {activeTrack.title}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleStepTrack(-1)}
                    aria-label="Previous song"
                    className="p-2 rounded-lg bg-[#11302C] text-[#D7E6E2] hover:bg-[#194540] transition-colors cursor-pointer shrink-0"
                  >
                    <SkipBack className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleTrack(activeTrack)}
                    aria-label={isTrackPlaying ? 'Pause song' : 'Play song'}
                    className="p-2 rounded-lg bg-[#0F766E] text-white hover:bg-[#118C82] transition-colors cursor-pointer shrink-0"
                  >
                    {isTrackPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStepTrack(1)}
                    aria-label="Next song"
                    className="p-2 rounded-lg bg-[#11302C] text-[#D7E6E2] hover:bg-[#194540] transition-colors cursor-pointer shrink-0"
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Progress + Volume */}
              <div className="space-y-2 pt-1 border-t border-[#143B37]">
                <div className="flex items-center gap-2 text-[11px] font-mono-num text-[#9AC0BA]">
                  <span className="w-8">{formatTime(trackProgress.currentSec)}</span>
                  <input
                    type="range"
                    min={0}
                    max={Math.max(1, trackProgress.durationSec || 30)}
                    step={0.5}
                    value={Math.min(
                      trackProgress.currentSec,
                      trackProgress.durationSec || 30,
                    )}
                    onChange={(e) => onSeekTrack(Number(e.target.value))}
                    aria-label="Song playback position"
                    className="flex-1 accent-[#F59E0B] cursor-pointer h-1"
                  />
                  <span className="w-8 text-right">
                    {formatTime(trackProgress.durationSec || 30)}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-[#9AC0BA]">
                  <Volume2 className="w-3.5 h-3.5 shrink-0" />
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={songVolume}
                    onChange={(e) => onChangeVolume(Number(e.target.value))}
                    aria-label="Song volume"
                    className="w-24 accent-[#0F766E] cursor-pointer h-1"
                  />
                  <span className="font-mono-num">
                    {Math.round(songVolume * 100)}%
                  </span>
                </div>

                {/* Live Streaming Royalty Payout Indicator */}
                <div
                  className={`mt-2 p-2.5 rounded-xl border text-xs transition-all ${
                    isTrackPlaying
                      ? 'bg-emerald-950/80 border-emerald-500/50 text-emerald-300 shadow-sm'
                      : 'bg-[#0F2F2B] border-[#1C4944] text-[#9AC0BA]'
                  } flex items-center justify-between gap-2`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        isTrackPlaying
                          ? 'bg-emerald-400 animate-ping'
                          : 'bg-amber-400'
                      }`}
                    />
                    <span className="truncate text-[11px] font-semibold">
                      {isTrackPlaying
                        ? 'In-App Reward Logged: +0.05 Credit'
                        : 'Play song to log +0.05 credit & +10 XP'}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono-num font-bold text-[#F59E0B] text-xs">
                    ${rewardBalanceUsd.toFixed(2)} Bal
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Filter & Worldwide Live Search Bar */}
        <div className="pt-4 border-t border-[#EFE9DC] space-y-3">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAE3D4] rounded-lg">
              {(
                [
                  { id: 'all', label: `All Trending (${tracks.length})` },
                  { id: 'spotlight', label: 'Featured & Spotlights' },
                  { id: 'dancehall', label: 'Trending Dancehall' },
                  { id: 'reggae', label: 'Trending Reggae' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filter === tab.id
                      ? 'bg-white text-[#0B2523] shadow-xs'
                      : 'text-[#526562] hover:text-[#0B2523]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void runWorldwideSearch();
              }}
              className="flex items-center flex-1 lg:max-w-md"
            >
              <div className="relative flex-1">
                <Search className="w-3.5 h-3.5 text-[#526562] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search ANY artist or song in the world..."
                  aria-label="Search worldwide artists and songs"
                  className="w-full pl-8 pr-8 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] border-r-0 rounded-l-lg text-[#0B2523] placeholder:text-[#788A87] focus:outline-none focus:border-[#0F766E]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveWorldQuery('');
                      setWorldResults([]);
                      setWorldError(null);
                    }}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[#6B7E7B] hover:text-[#0B2523] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <button
                type="submit"
                disabled={isSearchingWorld}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-[#0B2523] hover:bg-[#0F766E] disabled:opacity-70 text-white border border-[#0B2523] rounded-r-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isSearchingWorld ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Globe className="w-3.5 h-3.5" />
                )}
                Search World
              </button>
            </form>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 text-[11px]">
              <span className="text-[#6B7E7B] font-medium whitespace-nowrap shrink-0 mr-1">
                Search worldwide:
              </span>
              {GLOBAL_ARTIST_CHIPS.map((artist) => (
                <button
                  key={artist}
                  type="button"
                  onClick={() => void runWorldwideSearch(artist)}
                  className={`px-2.5 py-1 rounded-md border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    activeWorldQuery.toLowerCase() === artist.toLowerCase()
                      ? 'bg-[#0B2523] text-white border-[#0B2523]'
                      : 'bg-white border-[#E3DAC9] text-[#455C58] hover:border-[#0F766E] hover:text-[#0F766E]'
                  }`}
                >
                  {artist}
                </button>
              ))}
            </div>

            <span className="text-xs text-[#526562] whitespace-nowrap shrink-0 hidden xl:inline">
              Setting:{' '}
              <span className="font-medium text-[#0B2523]">
                {activeEnvironment === 'rural' ? 'Island Coast & Villa' : 'City & Beach Party'}
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Live Worldwide Results Section */}
      {(isSearchingWorld || activeWorldQuery || worldError) && (
        <div className="bg-white border border-[#0F766E]/35 rounded-2xl overflow-hidden shadow-xs">
          <div className="px-5 py-3.5 bg-[#FAF7F0] border-b border-[#E3DAC9] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0B2523]">
              <Globe className="w-4 h-4 text-[#0F766E]" />
              {isSearchingWorld
                ? `Searching worldwide catalog for "${activeWorldQuery}"...`
                : `Worldwide Results for "${activeWorldQuery}" (${worldResults.length})`}
            </div>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveWorldQuery('');
                setWorldResults([]);
                setWorldError(null);
              }}
              className="text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
            >
              Clear results
            </button>
          </div>

          {isSearchingWorld ? (
            <div className="p-8 flex items-center justify-center gap-2 text-xs text-[#526562]">
              <Loader2 className="w-4 h-4 animate-spin text-[#0F766E]" />
              Finding playable tracks across Apple Music &amp; Deezer...
            </div>
          ) : worldError && worldResults.length === 0 ? (
            <div className="p-6 text-center text-xs text-[#78350F] bg-amber-50/50">
              {worldError}
            </div>
          ) : (
            <div className="divide-y divide-[#EFE9DC] max-h-[540px] overflow-y-auto">
              {worldResults.map((item) => {
                const trackObj = toSoundtrackItem(item);
                const isCurrent = activeTrack?.id === trackObj.id;
                const playingThis = isCurrent && isTrackPlaying;
                const alreadyInDeck = tracks.some(
                  (t) =>
                    t.id === trackObj.id ||
                    (t.artist.toLowerCase() === item.artist.toLowerCase() &&
                      t.title.toLowerCase() === item.title.toLowerCase()),
                );

                return (
                  <div
                    key={item.id}
                    className={`p-4 space-y-2.5 transition-colors ${
                      isCurrent ? 'bg-[#FAF8F2]' : 'hover:bg-[#FCFBF8]'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        {item.artworkUrl ? (
                          <img
                            src={item.artworkUrl}
                            alt={`${item.artist} — ${item.title}`}
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 rounded-lg object-cover border border-[#E3DAC9] shrink-0"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-lg bg-[#0B2523] text-[#FDE68A] flex items-center justify-center shrink-0">
                            <Disc3 className="w-5 h-5" />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#0F766E] truncate">
                            {item.artist} · {item.genre}
                          </p>
                          <p className="text-sm font-bold text-[#0B2523] truncate">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-[#526562] truncate">
                            {item.album}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleTrack(trackObj)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            playingThis
                              ? 'bg-[#D97706] text-white'
                              : 'bg-[#0B2523] text-white hover:bg-[#0F766E]'
                          }`}
                        >
                          {playingThis ? (
                            <>
                              <Pause className="w-3.5 h-3.5" /> Pause
                            </>
                          ) : (
                            <>
                              <Play className="w-3.5 h-3.5" /> Play Song
                            </>
                          )}
                        </button>

                        {!alreadyInDeck ? (
                          <button
                            type="button"
                            onClick={() => {
                              onAddCustomTrack(trackObj);
                              setFormNotice(`Saved "${item.title}" by ${item.artist} to your deck!`);
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-[#FAF7F0] border border-[#0F766E]/40 text-[#0F766E] hover:bg-[#EAF6F4] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" /> Add to Deck
                          </button>
                        ) : (
                          <span className="text-[11px] font-semibold text-emerald-700 px-2">
                            In Deck
                          </span>
                        )}

                        <a
                          href={item.listenUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-[#FAF7F0] border border-[#E3DAC9] text-[#0B2523] rounded-lg hover:border-[#0B2523] whitespace-nowrap shrink-0"
                        >
                          YouTube <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    <SocialActionBar
                      targetId={`track-${trackObj.id}`}
                      shareTitle={`${trackObj.artist} — ${trackObj.title}`}
                      baseLikes={140}
                      baseShares={22}
                      compact
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Track Grid + Custom Audio Loader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="panel-watermark lg:col-span-8 bg-white border border-[#E3DAC9] rounded-2xl divide-y divide-[#EFE9DC]">
          {filteredTracks.length === 0 ? (
            <div className="p-8 text-center space-y-2">
              <p className="text-sm font-medium text-[#0B2523]">
                No matching house tracks — click &ldquo;Search World&rdquo; above to find any artist in the world!
              </p>
              <p className="text-xs text-[#526562]">
                Clear your search or upload a custom MP3/WAV track on the right.
              </p>
            </div>
          ) : (
            filteredTracks.map((track) => {
              const isCurrent = activeTrack?.id === track.id;
              const playingThis = isCurrent && isTrackPlaying;
              const loadingThis = isCurrent && isTrackLoading;

              return (
                <div
                  key={track.id}
                  className={`p-5 space-y-3 transition-colors ${
                    isCurrent ? 'bg-[#FAF8F2]' : 'hover:bg-[#FCFBF8]'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5 min-w-0">
                    {track.artworkUrl && (
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#071A18] border border-[#E3DAC9] shrink-0">
                        <img
                          src={
                            resolveFreshAirSongCover({
                              id: track.id.replace(/^freshair-drop-/, ''),
                              title: track.title,
                              coverUrl: track.artworkUrl,
                            }).src
                          }
                          alt={`${track.artist} — ${track.title} cover art`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#526562]">
                        <span className="font-semibold text-[#0B2523]">
                          {track.artist}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{track.parishOrCity}</span>
                        <span aria-hidden="true">·</span>
                        <span>{track.genre}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num">{track.bpm} BPM</span>
                      </div>

                      <h2 className="font-display text-lg font-semibold text-[#0B2523]">
                        {track.title}
                      </h2>

                      <p className="text-xs text-[#526562] leading-relaxed max-w-xl">
                        {track.vibeNote}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleTrack(track)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        playingThis
                          ? 'bg-[#D97706] text-white'
                          : 'bg-[#0B2523] text-white hover:bg-[#133B37]'
                      }`}
                    >
                      {loadingThis ? (
                        'Loading…'
                      ) : playingThis ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          Pause
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          {track.customAudioUrl ? 'Play Audio' : 'Play Song'}
                        </>
                      )}
                    </button>

                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold rounded-lg border shrink-0 transition-colors ${
                        playingThis
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300 animate-pulse font-bold'
                          : 'bg-[#FAF7F0] text-[#0F766E] border-[#E3DAC9]'
                      }`}
                    >
                      {playingThis ? '● Paying +$0.05' : '+$0.05 USDC'}
                    </span>

                    <a
                      href={track.listenUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium bg-[#FAF7F0] border border-[#E3DAC9] text-[#0B2523] rounded-lg hover:border-[#0B2523] transition-colors whitespace-nowrap shrink-0"
                    >
                      YouTube
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    <a
                      href={`https://audiomack.com/search?q=${encodeURIComponent(`${track.artist} ${track.title}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium bg-[#FAF7F0] border border-[#E3DAC9] text-[#0B2523] rounded-lg hover:border-[#0B2523] transition-colors whitespace-nowrap shrink-0"
                    >
                      Audiomack
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>

                    {onDeleteTrack && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteTrack(track.id);
                        }}
                        title={`Delete ${track.title} from list`}
                        className="inline-flex items-center justify-center p-2 text-xs font-medium bg-[#FAF7F0] border border-[#E3DAC9] text-[#B91C1C] hover:bg-[#FEF2F2] hover:border-[#FECACA] rounded-lg transition-colors cursor-pointer shrink-0"
                        aria-label={`Delete ${track.title} from list`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  </div>
                  <SocialActionBar
                    targetId={`track-${track.id}`}
                    shareTitle={`${track.artist} — ${track.title}`}
                    baseLikes={110 + ((track.bpm * 7) % 240)}
                    baseShares={14 + ((track.bpm * 3) % 38)}
                    compact
                  />
                </div>
              );
            })
          )}
        </div>

        {/* Add Custom Audio Master */}
        <div className="panel-watermark lg:col-span-4 bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-5">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#0B2523]">
              Load Artist Audio / MP4 Master
            </h2>
            <p className="text-xs text-[#526562] mt-1">
              Upload local MP3, WAV, or MP4 tracks or stream URLs for any Jamaican or diaspora artist or selector set.
            </p>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*,video/mp4,.mp4"
            onChange={handleFileUpload}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-medium bg-[#EAF6F4] border border-[#BBE2DC] text-[#0F766E] rounded-lg hover:bg-[#DCF0ED] transition-colors cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            Upload MP3 / WAV / MP4 from Device
          </button>

          <form
            onSubmit={handleAddUrlTrack}
            className="space-y-3 pt-4 border-t border-[#EFE9DC]"
          >
            <div className="space-y-1">
              <label className="block text-xs font-medium text-[#314744]">
                Artist
              </label>
              <input
                type="text"
                value={artistName}
                onChange={(e) => setArtistName(e.target.value)}
                placeholder="Enter artist name (e.g., Sean Paul, Bragga Phelps, Marshanz)"
                className="w-full px-3 py-2 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-[#314744]">
                Track Title
              </label>
              <input
                type="text"
                value={trackTitle}
                onChange={(e) => setTrackTitle(e.target.value)}
                placeholder="Enter track name"
                className="w-full px-3 py-2 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-xs font-medium text-[#314744]">
                  BPM
                </label>
                <input
                  type="number"
                  min="65"
                  max="140"
                  value={bpm}
                  onChange={(e) => setBpm(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-medium text-[#314744]">
                  Song Style
                </label>
                <select
                  value={riddimStyle}
                  onChange={(e) =>
                    setRiddimStyle(e.target.value as RiddimStyle)
                  }
                  className="w-full px-2.5 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                >
                  <option value="dancehall_bounce">Dancehall Bounce</option>
                  <option value="trap_yard">Trap Dancehall</option>
                  <option value="one_drop_roots">One-Drop Reggae</option>
                  <option value="dub_steppers">Roots & Dub</option>
                  <option value="bashment_pulse">Bashment Bounce</option>
                </select>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-[#314744]">
                Direct Audio Stream URL (Optional)
              </label>
              <input
                type="url"
                value={audioUrl}
                onChange={(e) => setAudioUrl(e.target.value)}
                placeholder="https://.../track.mp3"
                className="w-full px-3 py-2 text-xs font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            {formNotice && (
              <p className="text-xs text-[#0F766E] bg-[#EAF6F4] border border-[#BBE2DC] rounded-lg px-3 py-2">
                {formNotice}
              </p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium bg-[#0B2523] text-white rounded-lg hover:bg-[#133B37] transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Add & Play on Deck
            </button>
          </form>

          <div className="pt-3 border-t border-[#EFE9DC] flex items-center gap-2 text-xs text-[#526562]">
            <Music className="w-4 h-4 text-[#D97706] shrink-0" />
            <span>
              Soundtrack mixes smoothly with live waves, bonfire, and crowd ambience.
            </span>
          </div>
        </div>
      </div>

      {/* Zero-Budget Self-Service Distribution & Partner Co-Op Hub */}
      <DistributionSuperHub
        isSignedIn={Boolean(isSignedIn)}
        onOpenConnect={onOpenConnect || (() => undefined)}
        onPublishTrackToSite={onAddCustomTrack}
        onToast={onToast}
      />
    </section>
  );
}
