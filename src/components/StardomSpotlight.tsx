import { useEffect, useMemo, useState } from 'react';
import {
  Flame,
  Mic2,
  Play,
  RefreshCw,
  Smartphone,
  Sparkles,
  Upload,
  Users,
  Video,
  X,
  Zap,
} from 'lucide-react';
import { CelebrationFireworks } from './CelebrationFireworks';
import { HighResYtImage } from './HighResYtImage';
import { TropicalLeafCorners } from './TropicalLeafCorners';

interface StardomSpotlightProps {
  onToast?: (msg: string) => void;
  onOpenUploader?: () => void;
  onOpenSocial?: () => void;
}

type TalentLaneId = 'all' | 'new_talents' | 'trending_artists' | 'dancers_skankaz' | 'tiktokers';

interface TalentVideoCard {
  videoId: string;
  title: string;
  channelName: string;
  lane: Exclude<TalentLaneId, 'all'>;
  laneLabel: string;
  posterUrl: string;
  durationLabel?: string;
  viewsLabel?: string;
}

interface LaneMeta {
  id: TalentLaneId;
  label: string;
  shortLabel: string;
  searchQuery: string;
  accentClass: string;
  badgeClass: string;
}

const ytHd = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

const LANES: LaneMeta[] = [
  {
    id: 'all',
    label: 'All Rising Stars',
    shortLabel: 'All Stars',
    searchQuery: 'new trending dancehall artist dancer tiktok Jamaica 2026',
    accentClass: 'text-[#6BFF3E]',
    badgeClass: 'bg-[#6BFF3E] text-[#041406]',
  },
  {
    id: 'new_talents',
    label: 'New Talents',
    shortLabel: 'New Talents',
    searchQuery: 'RajahWild Najeeriii Malie Donn Skippa Rygin King official video',
    accentClass: 'text-emerald-300',
    badgeClass: 'bg-emerald-400 text-[#031512]',
  },
  {
    id: 'trending_artists',
    label: 'Trending Artists',
    shortLabel: 'Trending',
    searchQuery: 'Skillibeng Shenseea Masicka Skeng Intence official video 2026',
    accentClass: 'text-amber-300',
    badgeClass: 'bg-amber-400 text-[#1A1002]',
  },
  {
    id: 'dancers_skankaz',
    label: 'Dancers / Skankaz',
    shortLabel: 'Skankaz',
    searchQuery: 'Latonya Style Shelly Belly dancehall skankaz dancers Jamaica',
    accentClass: 'text-teal-300',
    badgeClass: 'bg-teal-400 text-[#031715]',
  },
  {
    id: 'tiktokers',
    label: 'TikTokers & Viral',
    shortLabel: 'TikTokers',
    searchQuery: 'Jamaica viral tiktoker comedy dance 2026',
    accentClass: 'text-fuchsia-300',
    badgeClass: 'bg-fuchsia-400 text-[#1A051D]',
  },
];

const VERIFIED_STARDOM_SEED: TalentVideoCard[] = [
  // New Talents
  {
    videoId: 'Q2IxELCEiFI',
    title: 'RajahWild, Najeeriii — Life a Di Party (Official Music Video)',
    channelName: 'RajahWildVEVO',
    lane: 'new_talents',
    laneLabel: 'New Talent',
    posterUrl: ytHd('Q2IxELCEiFI'),
  },
  {
    videoId: 'kzBqCJKwhT4',
    title: 'Najeeriii, RajahWild — POLKADOT (Official Video)',
    channelName: 'Najeeriii',
    lane: 'new_talents',
    laneLabel: 'New Talent',
    posterUrl: ytHd('kzBqCJKwhT4'),
  },
  {
    videoId: 'ihn8qCT8b2o',
    title: 'Rygin King, Droptop — Maybe (Official Music Video)',
    channelName: 'RyginKingVEVO',
    lane: 'new_talents',
    laneLabel: 'New Talent',
    posterUrl: ytHd('ihn8qCT8b2o'),
  },
  {
    videoId: 'kedgZfUHrh4',
    title: 'Valiant & Kraff Live',
    channelName: 'JAMAICA TV',
    lane: 'new_talents',
    laneLabel: 'New Talent',
    posterUrl: ytHd('kedgZfUHrh4'),
  },
  {
    videoId: 'RBfMNeecTRI',
    title: 'Skippa, Najeeriii — Like Bob (Official Music Video)',
    channelName: 'Skippa',
    lane: 'new_talents',
    laneLabel: 'New Talent',
    posterUrl: ytHd('RBfMNeecTRI'),
  },
  {
    videoId: 'hwb3y5UOqu4',
    title: 'Malie Donn, RajahWild — Rifle Style (Official Music Video)',
    channelName: 'Malie Donn',
    lane: 'new_talents',
    laneLabel: 'New Talent',
    posterUrl: ytHd('hwb3y5UOqu4'),
  },
  // Trending Artists
  {
    videoId: 'IKQdGHYRu5k',
    title: 'Skillibeng x Shenseea — Lowkey (Official Music Video 2026)',
    channelName: 'Skillibeng',
    lane: 'trending_artists',
    laneLabel: 'Trending Artist',
    posterUrl: ytHd('IKQdGHYRu5k'),
  },
  {
    videoId: 'JGw1UAYjFEY',
    title: 'Masicka — Boasty (Official Music Video)',
    channelName: 'Masicka',
    lane: 'trending_artists',
    laneLabel: 'Trending Artist',
    posterUrl: ytHd('JGw1UAYjFEY'),
  },
  {
    videoId: 'OkduPWCQ3rk',
    title: 'Countree Hype, Intence — 2000 GYAL (Official Music Video)',
    channelName: 'CountreehypeVEVO',
    lane: 'trending_artists',
    laneLabel: 'Trending Artist',
    posterUrl: ytHd('OkduPWCQ3rk'),
  },
  {
    videoId: 'O5LUmZxWEII',
    title: 'Skeng, Khandy Brawling, Jiggy D — Who A Dance (Official Video)',
    channelName: 'SkengVEVO',
    lane: 'trending_artists',
    laneLabel: 'Trending Artist',
    posterUrl: ytHd('O5LUmZxWEII'),
  },
  {
    videoId: 'L5Xqs0tON7M',
    title: 'Valiant x Kraff x Bayka x Jahvillani & Deep Jahi Active',
    channelName: 'DancehallMusiqWorld',
    lane: 'trending_artists',
    laneLabel: 'Trending Artist',
    posterUrl: ytHd('L5Xqs0tON7M'),
  },
  // Dancers / Skankaz
  {
    videoId: 'mpIdgblYlWk',
    title: 'Dancehall Moves You Must Know (New Skool Vibe) — Latonya Style',
    channelName: 'Latonya Style',
    lane: 'dancers_skankaz',
    laneLabel: 'Dancer / Skankaz',
    posterUrl: ytHd('mpIdgblYlWk'),
  },
  {
    videoId: '27-8Qh_d_Dk',
    title: '“Big It Up” — Female Dancehall Combo — Latonya Style',
    channelName: 'Latonya Style',
    lane: 'dancers_skankaz',
    laneLabel: 'Dancer / Skankaz',
    posterUrl: ytHd('27-8Qh_d_Dk'),
  },
  {
    videoId: 'uerx8XHn2IY',
    title: 'Legendary Vibes from Shelly Belly',
    channelName: '2GranTv Shorts',
    lane: 'dancers_skankaz',
    laneLabel: 'Dancer / Skankaz',
    posterUrl: ytHd('uerx8XHn2IY'),
  },
  {
    videoId: 'tmvgxBojRYk',
    title: 'Shelly Belly Link Up With Dancing Diva',
    channelName: 'Block Music Ent',
    lane: 'dancers_skankaz',
    laneLabel: 'Dancer / Skankaz',
    posterUrl: ytHd('tmvgxBojRYk'),
  },
  {
    videoId: 'S_dN48MbRc0',
    title: 'Colo Colo Still Have It Enuh — Street Dancehall',
    channelName: 'Dancehall Ketch Up',
    lane: 'dancers_skankaz',
    laneLabel: 'Dancer / Skankaz',
    posterUrl: ytHd('S_dN48MbRc0'),
  },
  {
    videoId: 'DomeRQetANw',
    title: 'Overload Skankaz — #Forever (Official Dance Move)',
    channelName: 'OVERLOAD SKANKAZ',
    lane: 'dancers_skankaz',
    laneLabel: 'Dancer / Skankaz',
    posterUrl: ytHd('DomeRQetANw'),
  },
  {
    videoId: 'EXmlgcpc1L0',
    title: 'Xclusiv Skankaz (Xqlusiv Dancers) — Top Jamaican Group',
    channelName: 'Xqlusiv Dance Crew',
    lane: 'dancers_skankaz',
    laneLabel: 'Dancer / Skankaz',
    posterUrl: ytHd('EXmlgcpc1L0'),
  },
  {
    videoId: 'uz9dCPWjWMg',
    title: 'Clinical Team x Xclusiv x Donn — Jah Vinci Basic',
    channelName: 'Clinical_Team_ Newpage',
    lane: 'dancers_skankaz',
    laneLabel: 'Dancer / Skankaz',
    posterUrl: ytHd('uz9dCPWjWMg'),
  },
  {
    videoId: 'sLkObB7DxlE',
    title: 'Jah Vinci — Basic (Original Official Music Video)',
    channelName: 'JahVinciOfficialVEVO',
    lane: 'dancers_skankaz',
    laneLabel: 'Official Video',
    posterUrl: ytHd('sLkObB7DxlE'),
  },
  {
    videoId: 'JjRv1ssbTRE',
    title: 'Ghetto Legacy Dancers Live @ DanceJa Awards',
    channelName: "Bubblin' Crew",
    lane: 'dancers_skankaz',
    laneLabel: 'Dancer / Skankaz',
    posterUrl: ytHd('JjRv1ssbTRE'),
  },
  // TikTokers & Viral
  {
    videoId: '9611hPsUkyE',
    title: 'The Funniest Best Jamaica TikTok 2026 (Pt. 2)',
    channelName: 'JA876 Mixup',
    lane: 'tiktokers',
    laneLabel: 'TikToker / Viral',
    posterUrl: ytHd('9611hPsUkyE'),
  },
  {
    videoId: '24EcZw89Obs',
    title: 'Jamaican TikTok 9 — Trending Creators',
    channelName: '876YaadieTingz',
    lane: 'tiktokers',
    laneLabel: 'TikToker / Viral',
    posterUrl: ytHd('24EcZw89Obs'),
  },
  {
    videoId: 'RBL5uY1M8g4',
    title: 'Quite Perry Storytime (#jamaicantiktok)',
    channelName: 'TEATIME STORIES',
    lane: 'tiktokers',
    laneLabel: 'TikToker / Viral',
    posterUrl: ytHd('RBL5uY1M8g4'),
  },
  {
    videoId: 'JOW8D_4Vyrw',
    title: '@Bad_sekki & @princeguava Comedy Duet',
    channelName: 'JamaicaPatwa',
    lane: 'tiktokers',
    laneLabel: 'TikToker / Viral',
    posterUrl: ytHd('JOW8D_4Vyrw'),
  },
  {
    videoId: 'qZsk-5UVxs8',
    title: 'Jamaican Famous TikTok Dance Mashup',
    channelName: 'Jamaica tiktok mashup',
    lane: 'tiktokers',
    laneLabel: 'TikToker / Viral',
    posterUrl: ytHd('qZsk-5UVxs8'),
  },
];

function laneBadgeStyle(lane: TalentVideoCard['lane']): string {
  if (lane === 'new_talents') return 'bg-emerald-400 text-[#031512]';
  if (lane === 'trending_artists') return 'bg-amber-400 text-[#1A1002]';
  if (lane === 'dancers_skankaz') return 'bg-teal-400 text-[#031715]';
  return 'bg-fuchsia-400 text-[#1A051D]';
}

function laneIcon(id: TalentLaneId) {
  if (id === 'new_talents') return <Sparkles className="w-3.5 h-3.5" />;
  if (id === 'trending_artists') return <Flame className="w-3.5 h-3.5" />;
  if (id === 'dancers_skankaz') return <Users className="w-3.5 h-3.5" />;
  if (id === 'tiktokers') return <Smartphone className="w-3.5 h-3.5" />;
  return <Zap className="w-3.5 h-3.5" />;
}

export function StardomSpotlight({
  onToast,
  onOpenUploader,
  onOpenSocial,
}: StardomSpotlightProps) {
  const [activeLane, setActiveLane] = useState<TalentLaneId>('all');
  const [cards, setCards] = useState<TalentVideoCard[]>(VERIFIED_STARDOM_SEED);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [playingCard, setPlayingCard] = useState<TalentVideoCard | null>(null);
  const [rotationOffset, setRotationOffset] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  const activeLaneMeta = LANES.find((l) => l.id === activeLane) || LANES[0];

  const laneFiltered = useMemo(() => {
    if (activeLane === 'all') {
      // Interleave 1 from each lane so the showcase always spotlights full stardom variety
      const buckets: Record<Exclude<TalentLaneId, 'all'>, TalentVideoCard[]> = {
        trending_artists: cards.filter((c) => c.lane === 'trending_artists'),
        new_talents: cards.filter((c) => c.lane === 'new_talents'),
        dancers_skankaz: cards.filter((c) => c.lane === 'dancers_skankaz'),
        tiktokers: cards.filter((c) => c.lane === 'tiktokers'),
      };
      const out: TalentVideoCard[] = [];
      const maxLen = Math.max(
        buckets.trending_artists.length,
        buckets.new_talents.length,
        buckets.dancers_skankaz.length,
        buckets.tiktokers.length,
      );
      for (let i = 0; i < maxLen; i++) {
        if (buckets.trending_artists[i]) out.push(buckets.trending_artists[i]);
        if (buckets.new_talents[i]) out.push(buckets.new_talents[i]);
        if (buckets.dancers_skankaz[i]) out.push(buckets.dancers_skankaz[i]);
        if (buckets.tiktokers[i]) out.push(buckets.tiktokers[i]);
      }
      return out;
    }
    return cards.filter((c) => c.lane === activeLane);
  }, [activeLane, cards]);

  // Smooth auto-rotating stardom feed (pauses on hover or modal open)
  useEffect(() => {
    if (isHovered || playingCard || laneFiltered.length <= 5) return;
    const timer = setInterval(() => {
      setRotationOffset((prev) => (prev + 1) % laneFiltered.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [isHovered, playingCard, laneFiltered.length]);

  // Periodically pull fresh verified clips on autopilot without stealing focus
  useEffect(() => {
    const autoPullTimer = window.setInterval(() => {
      if (!playingCard) {
        void handleRefreshTalent(activeLane, false);
      }
    }, 180_000);
    return () => window.clearInterval(autoPullTimer);
  }, [activeLane, playingCard]);

  useEffect(() => {
    setRotationOffset(0);
  }, [activeLane]);

  const displayedCards = useMemo(() => {
    if (laneFiltered.length === 0) return [];
    const count = Math.min(5, laneFiltered.length);
    const out: TalentVideoCard[] = [];
    for (let i = 0; i < count; i++) {
      out.push(laneFiltered[(rotationOffset + i) % laneFiltered.length]);
    }
    return out;
  }, [laneFiltered, rotationOffset]);

  const leadCard = displayedCards[0];
  const gridCards = displayedCards.slice(1, 5);

  const handleRefreshTalent = async (laneId: TalentLaneId, notify = false) => {
    const meta = LANES.find((l) => l.id === laneId) || LANES[0];
    setIsRefreshing(true);
    try {
      const res = await fetch(
        `/api/video/search?q=${encodeURIComponent(meta.searchQuery)}&mode=${laneId === 'tiktokers' ? 'shorts' : 'dancehall'}`,
      );
      if (!res.ok) throw new Error('Search unavailable');
      const data = await res.json();
      const fetched: Array<{
        videoId?: string;
        title?: string;
        channelName?: string;
        posterUrl?: string;
        durationLabel?: string;
        viewsLabel?: string;
      }> = Array.isArray(data?.items) ? data.items : [];

      if (fetched.length > 0) {
        const targetLane: Exclude<TalentLaneId, 'all'> =
          laneId === 'all' ? 'trending_artists' : laneId;
        const targetLabel =
          targetLane === 'new_talents'
            ? 'New Talent'
            : targetLane === 'trending_artists'
              ? 'Trending Artist'
              : targetLane === 'dancers_skankaz'
                ? 'Dancer / Skankaz'
                : 'TikToker / Viral';

        setCards((prev) => {
          const seen = new Set(prev.map((c) => c.videoId));
          const additions: TalentVideoCard[] = [];
          for (const item of fetched.slice(0, 6)) {
            if (!item.videoId || !item.title || seen.has(item.videoId)) continue;
            seen.add(item.videoId);
            additions.push({
              videoId: item.videoId,
              title: item.title,
              channelName: item.channelName || 'Creator Channel',
              lane: targetLane,
              laneLabel: targetLabel,
              posterUrl: item.posterUrl || ytHd(item.videoId),
              durationLabel: item.durationLabel,
              viewsLabel: item.viewsLabel,
            });
          }
          return additions.length > 0 ? [...prev, ...additions] : prev;
        });
        if (notify) {
          onToast?.(`Fresh ${meta.label} clips pulled into the Stardom Spotlight.`);
        }
      } else if (notify) {
        onToast?.(`Showing verified HD ${meta.label} rotation.`);
      }
    } catch {
      if (notify) {
        onToast?.(`Showing verified HD ${meta.label} rotation.`);
      }
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <div className="relative">
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        id="stardom-spotlight"
        aria-label="Bezzle Bezzle Ent. AI Headline Feature & Stardom Spotlight"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="panel-watermark modern-shell relative overflow-hidden bg-[#050C0B] text-white"
      >
      {/* Ambient Neon Emerald + Gold Stage Glow */}
      <div className="pointer-events-none absolute -top-28 -left-24 w-[28rem] h-[28rem] rounded-full bg-[#39FF14]/15 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-[26rem] h-[26rem] rounded-full bg-amber-500/15 blur-[110px]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,#6BFF3E_1px,transparent_1px),linear-gradient(to_bottom,#6BFF3E_1px,transparent_1px)] bg-[size:44px_44px]"
      />
      <CelebrationFireworks
        intensity="ambient"
        className="absolute inset-0 w-full h-full z-0 opacity-75"
      />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 p-5 sm:p-8 lg:p-10 items-stretch">
        {/* LEFT: Headline Feature — BEZZLE BEZZLE ENT. AI Artwork */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#6BFF3E]/15 border border-[#6BFF3E]/50 text-[#8CFF66] text-[11px] font-bold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-[#6BFF3E] animate-ping" />
              <span className="w-2 h-2 -ml-3.5 rounded-full bg-[#6BFF3E]" />
              Locked #1 Spotlight
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-[11px] font-semibold">
              <Mic2 className="w-3 h-3" />
              Bezzle Bezzle Ent. AI
            </span>
          </div>

          {/* Crisp Framed User Artwork */}
          <div className="relative group mx-auto w-full max-w-[380px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1.5 rounded-[1.75rem] bg-gradient-to-tr from-[#39FF14]/65 via-emerald-400/25 to-amber-400/55 blur-md opacity-80 group-hover:opacity-100 transition-opacity duration-500"
            />
            <div className="relative aspect-square w-full rounded-[1.5rem] overflow-hidden ring-1 ring-white/15 bg-black shadow-[0_24px_60px_-14px_rgba(0,0,0,0.85)]">
              {!avatarFailed ? (
                <img
                  src="/assets/aistudio/avatar_0c89ecc8.png"
                  alt="Bezzle Bezzle Ent. AI headline emblem"
                  onError={() => setAvatarFailed(true)}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#072A12] via-[#04140B] to-black flex flex-col items-center justify-center p-6 text-center">
                  <Sparkles className="w-12 h-12 text-[#6BFF3E] mb-3" />
                  <p className="font-display text-2xl font-black text-[#6BFF3E]">
                    BEZZLE BEZZLE ENT. AI
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/45 to-transparent" />
            </div>
          </div>

          <div className="space-y-3 text-center lg:text-left">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold leading-[1.08] tracking-tight text-white">
              Spotlight on{' '}
              <span className="bg-gradient-to-r from-[#8CFF66] via-emerald-300 to-amber-300 bg-clip-text text-transparent">
                Stardom
              </span>
            </h1>
            <p className="text-sm text-emerald-100/85 leading-relaxed max-w-md mx-auto lg:mx-0">
              Presented by <strong className="text-[#8CFF66]">Bezzle Bezzle Ent. AI</strong> — celebrating Jamaica’s <strong className="text-white">New Talents</strong>, <strong className="text-amber-300">Trending Artists</strong>, <strong className="text-teal-300">Dancers / Skankaz</strong>, and <strong className="text-fuchsia-300">TikTokers</strong> in one live flowing showcase.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => leadCard && setPlayingCard(leadCard)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#6BFF3E] hover:bg-[#84FF5E] text-[#031405] text-xs sm:text-sm font-extrabold shadow-[0_0_24px_rgba(107,255,62,0.45)] transition-all hover:scale-[1.02] cursor-pointer"
              >
                <Play className="w-4 h-4 fill-[#031405]" />
                Watch Spotlight
              </button>
              <button
                type="button"
                onClick={() => onOpenUploader?.()}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <Upload className="w-4 h-4 text-[#8CFF66]" />
                Submit Your Talent
              </button>
              {onOpenSocial && (
                <button
                  type="button"
                  onClick={onOpenSocial}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/40 text-emerald-200 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Video className="w-3.5 h-3.5 text-amber-300" />
                  Live Calls
                </button>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT: Flowing Stardom Showcase (New Talents · Trending · Dancers/Skankaz · TikTokers) */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-4 rounded-[1.5rem] bg-white/[0.035] ring-1 ring-white/[0.07] p-4 sm:p-5 backdrop-blur-xl">
          {/* Lane Switcher Tabs + Fresh Pull Button */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3.5">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {LANES.map((lane) => {
                const selected = lane.id === activeLane;
                return (
                  <button
                    key={lane.id}
                    type="button"
                    onClick={() => setActiveLane(lane.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer border ${
                      selected
                        ? `${lane.badgeClass} border-transparent shadow-md`
                        : 'bg-white/5 hover:bg-white/15 text-white/80 border-white/10'
                    }`}
                  >
                    {laneIcon(lane.id)}
                    {lane.shortLabel}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => void handleRefreshTalent(activeLane, true)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/50 hover:bg-black/80 border border-[#6BFF3E]/40 text-[#8CFF66] text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              Fresh {activeLaneMeta.shortLabel}
            </button>
          </div>

          {/* Featured Lead Card */}
          {leadCard && (
            <button
              type="button"
              onClick={() => setPlayingCard(leadCard)}
              className="group relative w-full text-left rounded-2xl overflow-hidden ring-1 ring-white/[0.1] hover:ring-white/[0.28] bg-black transition-all cursor-pointer shadow-[0_18px_48px_-14px_rgba(0,0,0,0.85)]"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <HighResYtImage
                  src={leadCard.posterUrl}
                  alt={leadCard.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider shadow ${laneBadgeStyle(leadCard.lane)}`}
                  >
                    {leadCard.laneLabel}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-black/75 text-[#8CFF66] border border-[#6BFF3E]/40">
                    HD 1280p
                  </span>
                </div>
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="w-14 h-14 rounded-full bg-[#6BFF3E]/95 text-[#031405] flex items-center justify-center shadow-[0_0_32px_rgba(107,255,62,0.55)] group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 ml-0.5 fill-[#031405]" />
                  </span>
                </span>
                <div className="absolute bottom-3 left-4 right-4 space-y-0.5">
                  <p className="font-display text-lg sm:text-xl font-bold text-white line-clamp-1 group-hover:text-[#8CFF66] transition-colors">
                    {leadCard.title}
                  </p>
                  <p className="text-xs text-emerald-200/90 flex items-center gap-2 truncate">
                    <span>{leadCard.channelName}</span>
                    {leadCard.viewsLabel && (
                      <span className="text-amber-300 font-mono-num">
                        · {leadCard.viewsLabel}
                      </span>
                    )}
                    <span className="ml-auto text-[10px] text-white/60 hidden sm:inline">
                      Auto-rotating live · Hover to pause
                    </span>
                  </p>
                </div>
              </div>
            </button>
          )}

          {/* 4 Rising Stars HD Mini Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {gridCards.map((card) => (
              <button
                key={card.videoId}
                type="button"
                onClick={() => setPlayingCard(card)}
                className="group text-left rounded-2xl overflow-hidden bg-white/[0.04] ring-1 ring-white/[0.07] hover:ring-white/[0.22] transition-all cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-black">
                  <HighResYtImage
                    src={card.posterUrl}
                    alt={card.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                  <span
                    className={`absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded text-[9px] font-extrabold ${laneBadgeStyle(card.lane)}`}
                  >
                    {card.lane === 'dancers_skankaz'
                      ? 'Skankaz'
                      : card.lane === 'tiktokers'
                        ? 'TikTok'
                        : card.lane === 'new_talents'
                          ? 'New'
                          : 'Hot'}
                  </span>
                </div>
                <div className="p-2.5 space-y-0.5 flex-1">
                  <p className="text-[11px] font-semibold text-white line-clamp-2 leading-snug group-hover:text-[#8CFF66]">
                    {card.title}
                  </p>
                  <p className="text-[10px] text-white/60 truncate">
                    {card.channelName}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Flowing Roster Footer Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-emerald-100/70">
            <span className="truncate">
              Spotlighting <strong className="text-white">{cards.length}</strong> live-verified talents, artists, skankaz &amp; creators
            </span>
            <button
              type="button"
              onClick={() =>
                setRotationOffset((prev) => (prev + 1) % Math.max(1, laneFiltered.length))
              }
              className="text-[#8CFF66] hover:text-amber-300 font-bold cursor-pointer shrink-0 transition-colors"
            >
              Next Stars →
            </button>
          </div>
        </div>
      </div>

      {/* Inline Full-HD Player Modal */}
      {playingCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={playingCard.title}
          onClick={() => setPlayingCard(null)}
          className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-[#05140C] border border-[#6BFF3E]/40 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate">
                  {playingCard.title}
                </p>
                <p className="text-xs text-[#8CFF66] truncate">
                  {playingCard.laneLabel} · {playingCard.channelName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPlayingCard(null)}
                aria-label="Close spotlight player"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-[16/9] bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${playingCard.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&vq=hd1080&hd=1`}
                title={playingCard.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
      </section>
    </div>
  );
}
