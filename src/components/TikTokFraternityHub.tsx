import { useEffect, useMemo, useState } from 'react';
import {
  ExternalLink,
  Flame,
  Pin,
  Play,
  Radio,
  RefreshCw,
  Search,
  Sparkles,
  Swords,
  Users,
  X,
} from 'lucide-react';
import { CelebrationFireworks } from './CelebrationFireworks';
import { HighResYtImage } from './HighResYtImage';
import { TropicalLeafCorners } from './TropicalLeafCorners';

export interface TikTokFraternityHubProps {
  onToast?: (msg: string) => void;
  onOpenShortGhad?: () => void;
}

type FraternityLaneId =
  | 'all'
  | 'deeman'
  | 'swissly'
  | 'rosealee'
  | 'shortghad'
  | 'rollerz'
  | 'hauto'
  | 'matches'
  | 'quite-perry';

interface FraternityMember {
  id: Exclude<FraternityLaneId, 'all' | 'matches'>;
  name: string;
  subtitle: string;
  location: string;
  handleDisplay: string;
  tiktokUrl: string;
  liveSearchUrl: string;
  searchQuery: string;
  roleTag: string;
  highlightNote: string;
  heroVideoId: string;
  accentGradient: string;
  accentText: string;
  isShortGhad?: boolean;
  isLeadTracker?: boolean;
}

interface FraternityClip {
  videoId: string;
  title: string;
  channelName: string;
  lane: Exclude<FraternityLaneId, 'all'>;
  laneLabel: string;
  posterUrl: string;
  viewsLabel?: string;
  durationLabel?: string;
  isMatch?: boolean;
}

const PINNED_STORAGE_KEY = 'bezzlepulse_pinned_tiktok_fraternity_v1';

const ytThumb = (id: string, tier: 'maxresdefault' | 'sddefault' = 'maxresdefault') =>
  `https://i.ytimg.com/vi/${id}/${tier}.jpg`;

const FRATERNITY_MEMBERS: FraternityMember[] = [
  {
    id: 'deeman',
    name: 'Deeman (Jamaica Visit)',
    subtitle: 'Live Visit & Island Tracker',
    location: 'Nigeria ↔ Jamaica',
    handleDisplay: 'Search Deeman on TikTok',
    tiktokUrl: 'https://www.tiktok.com/search?q=Deeman%20Jamaica',
    liveSearchUrl: 'https://www.tiktok.com/search/live?q=Deeman',
    searchQuery: 'Deeman Jamaica TikTok live Swiss Lee',
    roleTag: 'Lead Live Tracker',
    highlightNote:
      'Follow Deeman’s viral Jamaica trip, island link-ups with Swiss Lee, Hauto’s Rivalry, celebrity football matches, and ongoing live updates.',
    heroVideoId: 'MZUl9v66q0I',
    accentGradient: 'from-emerald-400/20 via-teal-500/10 to-amber-400/15',
    accentText: 'text-emerald-300',
    isLeadTracker: true,
  },
  {
    id: 'rosealee',
    name: 'Rosealee',
    subtitle: 'Live Streams & Viral Stories',
    location: 'Jamaica & Diaspora',
    handleDisplay: '@rosealee_stil_deh_bout',
    tiktokUrl: 'https://www.tiktok.com/@rosealee_stil_deh_bout',
    liveSearchUrl: 'https://www.tiktok.com/search/live?q=Rosealee%20Jamaica',
    searchQuery: 'Rosealee Jamaica TikTok live',
    roleTag: 'Fraternity Core',
    highlightNote:
      'High-energy Jamaican TikTok live personality keeping viewers tuned into daily commentary, island vibes, and fraternity updates.',
    heroVideoId: 'AO7WcZyovYQ',
    accentGradient: 'from-fuchsia-500/20 via-rose-500/10 to-amber-400/15',
    accentText: 'text-fuchsia-300',
  },
  {
    id: 'swissly',
    name: 'Swissly (Swiss Lee)',
    subtitle: 'Fada · Viral Jamaica Star',
    location: 'Kingston, Jamaica',
    handleDisplay: '@swiiss_lee',
    tiktokUrl: 'https://www.tiktok.com/@swiiss_lee',
    liveSearchUrl: 'https://www.tiktok.com/search/live?q=Swiss%20Lee',
    searchQuery: 'Swiss Lee Jamaica TikTok live Deeman',
    roleTag: 'Fraternity Leader',
    highlightNote:
      'Known across Jamaica and the Diaspora as Swissly (Swiss Lee / Fada) — viral comedy, link-ups with Deeman, and high-energy TikTok live rooms.',
    heroVideoId: 'rwGDIskbxSY',
    accentGradient: 'from-cyan-400/22 via-teal-500/12 to-amber-400/15',
    accentText: 'text-cyan-300',
  },
  {
    id: 'shortghad',
    name: 'Short Ghad (Shorty Short)',
    subtitle: 'Artist, DJ & TikTok Live Host',
    location: 'St. Elizabeth & St. Thomas, JA',
    handleDisplay: 'IG @shortgee__ · TikTok Live',
    tiktokUrl: 'https://www.tiktok.com/search?q=Short%20Ghad%20Jamaica',
    liveSearchUrl: 'https://www.tiktok.com/search/live?q=Short%20Ghad',
    searchQuery: 'Short Ghad Jamaica dancehall live music',
    roleTag: 'Pinned Segment',
    highlightNote:
      'Conrad “Short Ghad” Williams — Team Short Ghad Music & ShortGhadVEVO. Bringing real music catalogs, selector energy, and live room battles.',
    heroVideoId: '73cc7FA7ghc',
    accentGradient: 'from-sky-400/25 via-blue-500/10 to-amber-400/15',
    accentText: 'text-sky-300',
    isShortGhad: true,
  },
  {
    id: 'rollerz',
    name: 'The Rollerz & King Donia',
    subtitle: 'Entertainment Academy & Crew',
    location: 'Kingston, Jamaica',
    handleDisplay: '@TheRollerz',
    tiktokUrl: 'https://www.tiktok.com/search?q=The%20Rollerz%20Jamaica',
    liveSearchUrl: 'https://www.tiktok.com/search/live?q=The%20Rollerz%20Jamaica',
    searchQuery: 'The Rollerz King Donia Entertainment Academy Jamaica TikTok',
    roleTag: 'Fraternity House',
    highlightNote:
      'King Donia and The Rollerz crew powering Jamaica’s Entertainment Academy, daily house vlogs, and live creator match battles.',
    heroVideoId: 'MtUkJXve7K4',
    accentGradient: 'from-amber-400/20 via-orange-500/10 to-emerald-400/15',
    accentText: 'text-amber-300',
  },
  {
    id: 'hauto',
    name: 'Hauto',
    subtitle: 'Creator & Director of Rivalry',
    location: 'Kingston, Jamaica',
    handleDisplay: 'Search Hauto on TikTok',
    tiktokUrl: 'https://www.tiktok.com/search?q=Hauto%20Jamaica%20TikTok',
    liveSearchUrl: 'https://www.tiktok.com/search/live?q=Hauto%20Jamaica',
    searchQuery: 'Hauto Jamaica TikTok Rivalry',
    roleTag: 'Filmmaker & Live',
    highlightNote:
      'Kingston filmmaker and creator behind the crime drama Rivalry starring fellow fraternity favorites Deeman and Swiss Lee.',
    heroVideoId: 'HLt2LgX0KCo',
    accentGradient: 'from-violet-400/20 via-fuchsia-500/10 to-cyan-400/15',
    accentText: 'text-violet-300',
  },
  {
    id: 'quite-perry',
    name: 'Quite Perry',
    subtitle: 'Storytime & Viral Comedy',
    location: 'Jamaica & Diaspora',
    handleDisplay: 'Search Quite Perry on TikTok',
    tiktokUrl: 'https://www.tiktok.com/search?q=Quite%20Perry%20Jamaica',
    liveSearchUrl: 'https://www.tiktok.com/search/live?q=Quite%20Perry',
    searchQuery: 'Quite Perry Jamaica TikTok live',
    roleTag: 'Viral Star',
    highlightNote:
      'One of Jamaica’s biggest digital entertainers uniting YouTube takeovers, TikTok storytimes, and Diaspora laugh-out-loud moments.',
    heroVideoId: 'cVc75HBZBnQ',
    accentGradient: 'from-lime-400/20 via-emerald-500/10 to-teal-400/15',
    accentText: 'text-lime-300',
  },
];

const VERIFIED_SEED_CLIPS: FraternityClip[] = [
  // Deeman Visit
  {
    videoId: 'MZUl9v66q0I',
    title: 'African TikToker Deeman Lands in Jamaica! First-Ever Airport Meet with Swiss Lee',
    channelName: 'Jamaica Creator Hub',
    lane: 'deeman',
    laneLabel: 'Deeman Visit',
    posterUrl: ytThumb('MZUl9v66q0I'),
  },
  {
    videoId: 'rwGDIskbxSY',
    title: 'Swiss Lee & Deeman Link-Up Highlights in Jamaica',
    channelName: 'Yard Vibe',
    lane: 'deeman',
    laneLabel: 'Deeman Visit',
    posterUrl: ytThumb('rwGDIskbxSY'),
  },
  {
    videoId: 'cjJsr5WvAiE',
    title: 'Swiss Lee Tries to Keep Up with Deeman’s Dance Moves!',
    channelName: 'Jamaica TikTok Clips',
    lane: 'deeman',
    laneLabel: 'Deeman Visit',
    posterUrl: ytThumb('cjJsr5WvAiE'),
  },
  {
    videoId: 'hTAlggNkOOo',
    title: 'Swiss Lee Teaches Deeman Jamaica Vibes',
    channelName: 'Island Link-Up',
    lane: 'deeman',
    laneLabel: 'Deeman Visit',
    posterUrl: ytThumb('hTAlggNkOOo'),
  },
  {
    videoId: 'B0UGPqILOWU',
    title: 'Deeman On Live — Hilarious Jamaican Call-In Moment',
    channelName: 'TikTok Live Recap',
    lane: 'deeman',
    laneLabel: 'Deeman Live',
    posterUrl: ytThumb('B0UGPqILOWU'),
  },
  {
    videoId: 'fL3MiZGgeHM',
    title: 'Deeman Makes BigBattyCC’s 24th Birthday Unforgettable in Jamaica',
    channelName: 'Diaspora Pulse',
    lane: 'deeman',
    laneLabel: 'Deeman Visit',
    posterUrl: ytThumb('fL3MiZGgeHM'),
  },
  // Rosealee
  {
    videoId: 'AO7WcZyovYQ',
    title: 'Jamaican TikTok Spotlight — Rosealee Live Energy',
    channelName: '876 TikTok Live',
    lane: 'rosealee',
    laneLabel: 'Rosealee',
    posterUrl: ytThumb('AO7WcZyovYQ'),
  },
  {
    videoId: '40Uzwn7Wyfs',
    title: 'Rosealee Unfiltered — Classic Jamaica TikTok Live Moment',
    channelName: 'Yard Live Clips',
    lane: 'rosealee',
    laneLabel: 'Rosealee',
    posterUrl: ytThumb('40Uzwn7Wyfs'),
  },
  {
    videoId: 'KChUmO0nA0Y',
    title: 'Rosealee Family Live — Viral Jamaican TikTok Recap',
    channelName: 'JA Mixup Live',
    lane: 'rosealee',
    laneLabel: 'Rosealee',
    posterUrl: ytThumb('KChUmO0nA0Y'),
  },
  // Swiss Lee & The Rollerz
  {
    videoId: 'MtUkJXve7K4',
    title: 'The Rollerz — Entertainment Academy Official Video',
    channelName: 'ROLLERZ',
    lane: 'rollerz',
    laneLabel: 'The Rollerz',
    posterUrl: ytThumb('MtUkJXve7K4', 'sddefault'),
  },
  {
    videoId: 'FIIvLA6nkHM',
    title: 'The Rollerz — Entertainment Academy Part 2 Trailer',
    channelName: 'ROLLERZ',
    lane: 'rollerz',
    laneLabel: 'The Rollerz',
    posterUrl: ytThumb('FIIvLA6nkHM'),
  },
  {
    videoId: '2H5j_SRDAf4',
    title: 'King Donia & The Rollerz Street Reaction',
    channelName: 'Jamaica Live',
    lane: 'rollerz',
    laneLabel: 'King Donia',
    posterUrl: ytThumb('2H5j_SRDAf4'),
  },
  {
    videoId: 'i3nu58BNMzI',
    title: 'Swissly (Swiss Lee) Talks About King Donia & The Rollerz',
    channelName: 'Yard Creator News',
    lane: 'swissly',
    laneLabel: 'Swissly',
    posterUrl: ytThumb('i3nu58BNMzI'),
  },
  {
    videoId: 'tzP1sBZ4OeQ',
    title: 'The Rollerz Crew Live Message on Jamaican TikTok',
    channelName: '876 Live Feed',
    lane: 'rollerz',
    laneLabel: 'The Rollerz',
    posterUrl: ytThumb('tzP1sBZ4OeQ'),
  },
  // Hauto
  {
    videoId: 'HLt2LgX0KCo',
    title: 'Swiss Lee Reaction After Seeing Hauto’s Outfit',
    channelName: 'Kingston TikTok',
    lane: 'hauto',
    laneLabel: 'Hauto',
    posterUrl: ytThumb('HLt2LgX0KCo'),
  },
  {
    videoId: 'xfA9opZFuxs',
    title: 'Hauto Funny Jamaica TikTok Live Moment',
    channelName: 'JA Comedy Live',
    lane: 'hauto',
    laneLabel: 'Hauto',
    posterUrl: ytThumb('xfA9opZFuxs'),
  },
  {
    videoId: 'XGA59DBmttg',
    title: 'Hauto In Love — Viral Jamaica TikTok Clip',
    channelName: 'Island Vibes JA',
    lane: 'hauto',
    laneLabel: 'Hauto',
    posterUrl: ytThumb('XGA59DBmttg'),
  },
  // Short Ghad (Shorty Short)
  {
    videoId: '73cc7FA7ghc',
    title: 'Short Ghad — Reason (Official Music Video)',
    channelName: 'ShortGhadVEVO',
    lane: 'shortghad',
    laneLabel: 'Short Ghad',
    posterUrl: ytThumb('73cc7FA7ghc'),
  },
  {
    videoId: 'hF9j2ysD5rg',
    title: 'Dizzle JA, Money Pallet & DJ Rella @ Full Revv Cook Out',
    channelName: 'Team Short Ghad Music',
    lane: 'shortghad',
    laneLabel: 'Team Short Ghad',
    posterUrl: ytThumb('hF9j2ysD5rg', 'sddefault'),
  },
  // Matches & Battles
  {
    videoId: 'nEAtp2KodkQ',
    title: 'Jamaican TikTok Live Battle Gets Heated — Funniest Patois Clash',
    channelName: 'Live Match Highlights',
    lane: 'matches',
    laneLabel: 'Live Match',
    posterUrl: ytThumb('nEAtp2KodkQ'),
    isMatch: true,
  },
  {
    videoId: '5f7Y-zQDT0A',
    title: 'Jamaica TikTok Live Duet & Match Vibes',
    channelName: '876 Live Matches',
    lane: 'matches',
    laneLabel: 'Live Match',
    posterUrl: ytThumb('5f7Y-zQDT0A'),
    isMatch: true,
  },
  // Quite Perry
  {
    videoId: 'cVc75HBZBnQ',
    title: 'Jamaican YouTubers Takeover a Hotel — Quite Perry',
    channelName: 'Quite Perry',
    lane: 'quite-perry',
    laneLabel: 'Quite Perry',
    posterUrl: ytThumb('cVc75HBZBnQ'),
  },
  {
    videoId: 'RBL5uY1M8g4',
    title: 'Quite Perry Storytime & Live Reaction (#JamaicaTikTok)',
    channelName: 'Jamaica TikTok Hub',
    lane: 'quite-perry',
    laneLabel: 'Quite Perry',
    posterUrl: ytThumb('RBL5uY1M8g4'),
  },
];

const LANE_TABS: Array<{ id: FraternityLaneId; label: string; query: string }> = [
  { id: 'all', label: 'All Fraternity', query: 'Deeman Swiss Lee Rosealee Jamaica TikTok live' },
  { id: 'deeman', label: 'Deeman Visit', query: 'Deeman Jamaica TikTok live' },
  { id: 'swissly', label: 'Swissly', query: 'Swiss Lee Jamaica TikTok live' },
  { id: 'rosealee', label: 'Rosealee', query: 'Rosealee Jamaica TikTok live' },
  { id: 'shortghad', label: 'Short Ghad / Shorty Short', query: 'Short Ghad Jamaica dancehall live' },
  { id: 'rollerz', label: 'The Rollerz', query: 'The Rollerz King Donia Jamaica TikTok' },
  { id: 'hauto', label: 'Hauto', query: 'Hauto Jamaica TikTok' },
  { id: 'matches', label: 'Live Matches', query: 'Jamaica TikTok live battle match clash' },
  { id: 'quite-perry', label: 'Quite Perry', query: 'Quite Perry Jamaica TikTok live' },
];

export function TikTokFraternityHub({
  onToast,
  onOpenShortGhad,
}: TikTokFraternityHubProps) {
  const [activeLane, setActiveLane] = useState<FraternityLaneId>('all');
  const [clips, setClips] = useState<FraternityClip[]>(VERIFIED_SEED_CLIPS);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdatedLabel, setLastUpdatedLabel] = useState<string>('Live feed ready');
  const [playingClip, setPlayingClip] = useState<FraternityClip | null>(null);
  const [pinnedIds, setPinnedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(PINNED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return ['deeman', 'shortghad'];
  });

  useEffect(() => {
    try {
      localStorage.setItem(PINNED_STORAGE_KEY, JSON.stringify(pinnedIds));
    } catch {
      // ignore storage errors
    }
  }, [pinnedIds]);

  const togglePin = (id: string, name: string) => {
    setPinnedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [id, ...prev];
      onToast?.(
        exists
          ? `Unpinned ${name} from top row.`
          : `Pinned ${name} to the front of your Live Fraternity tracker!`,
      );
      return next;
    });
  };

  const orderedMembers = useMemo(() => {
    return [...FRATERNITY_MEMBERS].sort((a, b) => {
      const aPinned = pinnedIds.includes(a.id) ? 0 : 1;
      const bPinned = pinnedIds.includes(b.id) ? 0 : 1;
      return aPinned - bPinned;
    });
  }, [pinnedIds]);

  const fetchFreshLane = async (laneId: FraternityLaneId, quiet = false) => {
    const laneMeta = LANE_TABS.find((t) => t.id === laneId) || LANE_TABS[0];
    setIsRefreshing(true);
    try {
      const res = await fetch(
        `/api/video/search?q=${encodeURIComponent(laneMeta.query)}&mode=all`,
      );
      if (!res.ok) throw new Error('Network error');
      const data = await res.json();
      const items = Array.isArray(data?.items) ? data.items : [];
      if (items.length > 0) {
        const mappedLane: Exclude<FraternityLaneId, 'all'> =
          laneId === 'all' ? 'deeman' : laneId;
        const fresh: FraternityClip[] = items
          .filter((it: { videoId?: string; title?: string }) => it?.videoId && it?.title)
          .slice(0, 8)
          .map(
            (it: {
              videoId: string;
              title: string;
              channelName?: string;
              posterUrl?: string;
              viewsLabel?: string;
              durationLabel?: string;
            }) => ({
              videoId: it.videoId,
              title: it.title,
              channelName: it.channelName || 'Creator Live',
              lane: mappedLane,
              laneLabel: laneId === 'matches' ? 'Live Match' : laneMeta.label,
              posterUrl: it.posterUrl || ytThumb(it.videoId),
              viewsLabel: it.viewsLabel,
              durationLabel: it.durationLabel,
              isMatch: laneId === 'matches',
            }),
          );

        setClips((prev) => {
          const seen = new Set(fresh.map((c) => c.videoId));
          const merged = [...fresh, ...prev.filter((c) => !seen.has(c.videoId))];
          return merged.slice(0, 48);
        });
        const nowStr = new Intl.DateTimeFormat('en-US', {
          hour: 'numeric',
          minute: '2-digit',
        }).format(new Date());
        setLastUpdatedLabel(`Updated ${nowStr}`);
        if (!quiet) {
          onToast?.(`Refreshed ${fresh.length} live ${laneMeta.label} clips!`);
        }
      } else if (!quiet) {
        onToast?.(`Showing curated ${laneMeta.label} clips.`);
      }
    } catch {
      if (!quiet) {
        onToast?.('Showing pinned verified fraternity clips.');
      }
    } finally {
      setIsRefreshing(false);
    }
  };

  // Auto-refresh Deeman & Fraternity feed once silently when mounted so it feels truly live
  useEffect(() => {
    void fetchFreshLane('deeman', true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const visibleClips = useMemo(() => {
    if (activeLane === 'all') return clips;
    return clips.filter((c) => c.lane === activeLane);
  }, [clips, activeLane]);

  const deemanLead = FRATERNITY_MEMBERS[0];

  return (
    <div className="relative">
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        id="tiktok-fraternity-hub"
        aria-label="Pinned Live Jamaica and Diaspora TikTok Fraternity and Matches Hub"
        className="modern-shell relative overflow-hidden bg-[#06181A] text-white"
      >
      {/* Pronounced Tropical Banana Leaf & Turquoise Ocean Watermark Backdrop */}
      <img
        src="/assets/aistudio/tropical_ocean_leaves_bg.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-35 saturate-125"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#031B1A]/82 via-[#062226]/72 to-[#0A1320]/86"
      />
      {/* Ambient Tropical Live Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-20 w-[26rem] h-[26rem] rounded-full bg-cyan-400/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 right-0 w-[26rem] h-[26rem] rounded-full bg-emerald-400/18 blur-[120px]"
      />

      <div className="relative z-10 p-5 sm:p-8 lg:p-9 space-y-7">
        {/* UNIFIED PINNED HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-cyan-300">
              <span className="inline-flex items-center gap-1.5">
                <Pin className="w-3.5 h-3.5 text-amber-300" />
                Pinned Segment
              </span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="inline-flex items-center gap-1.5 text-rose-300">
                <Radio className="w-3.5 h-3.5 animate-pulse" />
                Jamaica &amp; Diaspora TikTok Live Fraternity
              </span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="text-white/60 font-mono-num">{lastUpdatedLabel}</span>
            </div>

            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight leading-[1.08] text-white [text-wrap:balance]">
              Deeman Visit, Swissly, Rosealee &amp;{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-emerald-200 to-amber-300 bg-clip-text text-transparent">
                Shorty Short Fraternity Live
              </span>
            </h2>

            <p className="text-sm sm:text-[15px] text-emerald-50/90 leading-relaxed">
              Everyone in one pinned place — track <strong className="text-white">Deeman’s Jamaica visit</strong> live, catch <strong className="text-cyan-200">Swissly (Swiss Lee)</strong>, <strong className="text-fuchsia-200">Rosealee</strong>, <strong className="text-sky-200">Short Ghad (Shorty Short)</strong>, <strong className="text-amber-200">The Rollerz &amp; King Donia</strong>, <strong className="text-violet-200">Hauto</strong>, and <strong className="text-lime-200">Quite Perry</strong> going live and battling in TikTok matches.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href="https://www.tiktok.com/live"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 to-fuchsia-600 hover:brightness-110 text-white text-xs font-bold transition-all whitespace-nowrap shadow-[0_10px_28px_-10px_rgba(244,63,94,0.55)]"
            >
              <Radio className="w-3.5 h-3.5" />
              TikTok Live Now
              <ExternalLink className="w-3 h-3" />
            </a>
            <button
              type="button"
              onClick={() => void fetchFreshLane(activeLane)}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] ring-1 ring-white/[0.12] text-white text-xs font-semibold transition-all cursor-pointer whitespace-nowrap disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
              {isRefreshing ? 'Syncing…' : 'Sync Live Feed'}
            </button>
          </div>
        </div>

        {/* SPOTLIGHT ROW: DEEMAN JAMAICA VISIT LIVE TRACKER + LIVE MATCHES DESK */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* Left 7 cols: Deeman Jamaica Visit Lead Banner */}
          <div className="lg:col-span-7 modern-media-card overflow-hidden grid grid-cols-1 sm:grid-cols-12 bg-gradient-to-br from-emerald-950/75 via-[#071819]/85 to-black/75">
            <button
              type="button"
              onClick={() =>
                setPlayingClip(
                  VERIFIED_SEED_CLIPS.find((c) => c.videoId === deemanLead.heroVideoId) ||
                    VERIFIED_SEED_CLIPS[0],
                )
              }
              className="sm:col-span-6 relative aspect-[16/10] sm:aspect-auto min-h-[210px] bg-black overflow-hidden group cursor-pointer text-left"
            >
              <HighResYtImage
                src={ytThumb(deemanLead.heroVideoId)}
                alt="Deeman lands in Jamaica live tracker with Swiss Lee"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-sm ring-1 ring-emerald-400/50 text-[11px] font-bold text-emerald-300">
                <Radio className="w-3 h-3 animate-pulse" />
                DEEMAN LIVE TRACKER
              </span>
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-13 h-13 rounded-full bg-emerald-400 text-[#031712] flex items-center justify-center shadow-2xl ring-4 ring-white/25 group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 ml-0.5 fill-current" />
                </span>
              </span>
            </button>

            <div className="sm:col-span-6 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                  Featured · Keep Up To Date Live
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
                  Deeman’s Jamaica Visit &amp; Live Updates
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {deemanLead.highlightNote}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/[0.08]">
                <a
                  href={deemanLead.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#041712] text-xs font-bold transition-colors whitespace-nowrap"
                >
                  Track Deeman Page
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={deemanLead.liveSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  Live Room
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setActiveLane('deeman');
                    void fetchFreshLane('deeman');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.14] text-emerald-200 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RefreshCw className="w-3 h-3" />
                  Latest Clips
                </button>
              </div>
            </div>
          </div>

          {/* Right 5 cols: Live Matches & Shorty Short / Short Ghad Arena */}
          <div className="lg:col-span-5 modern-media-card p-5 flex flex-col justify-between gap-4 bg-gradient-to-br from-[#160B1E]/85 via-[#091522]/85 to-[#06181A]/85">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                  <Swords className="w-3.5 h-3.5" />
                  Live Matches &amp; Fraternity Battles
                </p>
                <span className="text-[11px] text-rose-300 font-semibold">
                  PK Live Arena
                </span>
              </div>

              <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                Track Matches, Clashes &amp; Short Ghad (Shorty Short) Live
              </h3>

              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.04] ring-1 ring-white/[0.08] px-3.5 py-2.5">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">
                      Short Ghad (Shorty Short) · Pinned
                    </p>
                    <p className="text-[11px] text-sky-300 truncate">
                      Team Short Ghad Music · Live Rooms &amp; Music
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {onOpenShortGhad && (
                      <button
                        type="button"
                        onClick={onOpenShortGhad}
                        className="px-2.5 py-1.5 rounded-lg bg-sky-400 hover:bg-sky-300 text-[#031626] text-[11px] font-bold cursor-pointer whitespace-nowrap"
                      >
                        Page
                      </button>
                    )}
                    <a
                      href="https://www.tiktok.com/search/live?q=Short%20Ghad"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-semibold whitespace-nowrap"
                    >
                      Live
                    </a>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl bg-white/[0.04] ring-1 ring-white/[0.08] px-3.5 py-2.5">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">
                      Swissly · Rosealee · The Rollerz · King Donia
                    </p>
                    <p className="text-[11px] text-fuchsia-300 truncate">
                      All live rooms &amp; match battles in one place
                    </p>
                  </div>
                  <a
                    href="https://www.tiktok.com/search/live?q=Jamaica%20TikTok"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-400 text-white text-[11px] font-bold shrink-0 whitespace-nowrap"
                  >
                    Matches
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/[0.08]">
              <button
                type="button"
                onClick={() => {
                  setActiveLane('matches');
                  void fetchFreshLane('matches');
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0A0A04] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Flame className="w-3.5 h-3.5" />
                Watch Live Matches
              </button>
              <a
                href="https://www.tiktok.com/search?q=Jamaica%20TikTok%20fraternity%20match"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.08] hover:bg-white/[0.16] text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <Search className="w-3.5 h-3.5" />
                Find Lives
              </a>
            </div>
          </div>
        </div>

        {/* ONE UNIFIED FRATERNITY ROSTER BANNER */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-200 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-cyan-300" />
              The Whole Fraternity · One Unified Area ({FRATERNITY_MEMBERS.length} Pinned Hubs)
            </p>
            <span className="text-[11px] text-slate-400">
              Tap Pin to keep favorites first · Tap card to filter live feed
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
            {orderedMembers.map((member) => {
              const isSelected = activeLane === member.id;
              const isPinned = pinnedIds.includes(member.id);
              return (
                <div
                  key={member.id}
                  className={`group rounded-2xl overflow-hidden bg-gradient-to-br ${member.accentGradient} ring-1 transition-all flex flex-col justify-between ${
                    isSelected
                      ? 'ring-cyan-300/80 shadow-[0_14px_34px_-12px_rgba(34,211,238,0.4)] -translate-y-0.5'
                      : 'ring-white/[0.09] hover:ring-white/25'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveLane(member.id);
                      void fetchFreshLane(member.id, true);
                    }}
                    className="text-left cursor-pointer w-full"
                  >
                    <div className="relative aspect-[16/10] w-full bg-black overflow-hidden">
                      <HighResYtImage
                        src={ytThumb(member.heroVideoId)}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                      <span className="absolute bottom-2 left-2.5 right-2.5 text-[10px] font-bold text-white/95 truncate">
                        {member.roleTag}
                      </span>
                    </div>

                    <div className="p-3 space-y-0.5">
                      <p className="font-display text-sm font-bold text-white leading-tight line-clamp-1">
                        {member.name}
                      </p>
                      <p className={`text-[10px] font-semibold truncate ${member.accentText}`}>
                        {member.handleDisplay}
                      </p>
                      <p className="text-[10px] text-slate-300/85 truncate">
                        {member.location}
                      </p>
                    </div>
                  </button>

                  <div className="px-3 pb-3 pt-1 flex items-center justify-between gap-1.5">
                    <a
                      href={member.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold transition-colors whitespace-nowrap"
                    >
                      TikTok
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => togglePin(member.id, member.name)}
                      title={isPinned ? 'Unpin creator' : 'Pin creator to front'}
                      aria-label={isPinned ? `Unpin ${member.name}` : `Pin ${member.name}`}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
                        isPinned
                          ? 'bg-amber-400 text-[#0A0A04]'
                          : 'bg-white/10 hover:bg-white/20 text-white/75'
                      }`}
                    >
                      <Pin className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* LIVE FEED FILTER BAR */}
        <div className="space-y-4 pt-2 border-t border-white/[0.08]">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 max-w-full">
              {LANE_TABS.map((tab) => {
                const active = activeLane === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveLane(tab.id);
                      if (tab.id === 'swissly') {
                        void fetchFreshLane('swissly', true);
                      }
                    }}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer border ${
                      active
                        ? 'bg-cyan-400 text-[#04161A] border-cyan-300 shadow-sm'
                        : 'bg-white/[0.05] text-slate-200 border-white/[0.08] hover:bg-white/[0.12]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <span className="text-[11px] font-mono-num text-slate-400 whitespace-nowrap">
              {visibleClips.length} clips
            </span>
          </div>

          {/* Live Video Feed Grid */}
          {visibleClips.length === 0 ? (
            <div className="rounded-2xl bg-white/[0.03] ring-1 ring-white/[0.08] p-8 text-center space-y-3">
              <p className="text-sm font-semibold text-white">
                Checking live rooms for {LANE_TABS.find((t) => t.id === activeLane)?.label}…
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => void fetchFreshLane(activeLane)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-cyan-400 text-[#04161A] text-xs font-bold cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Load Live Clips
                </button>
                <a
                  href={`https://www.tiktok.com/search/live?q=${encodeURIComponent(
                    LANE_TABS.find((t) => t.id === activeLane)?.query || 'Jamaica TikTok live',
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-500 text-white text-xs font-bold"
                >
                  Open Live on TikTok
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {visibleClips.slice(0, 12).map((clip) => (
                <button
                  key={clip.videoId}
                  type="button"
                  onClick={() => setPlayingClip(clip)}
                  className="group text-left rounded-2xl overflow-hidden bg-white/[0.04] ring-1 ring-white/[0.08] hover:ring-cyan-300/60 transition-all cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[16/9] bg-black overflow-hidden">
                    <HighResYtImage
                      src={clip.posterUrl}
                      alt={clip.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <span
                      className={`absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-bold backdrop-blur-sm ${
                        clip.isMatch
                          ? 'bg-rose-500/90 text-white'
                          : 'bg-black/65 text-cyan-200 ring-1 ring-white/15'
                      }`}
                    >
                      {clip.laneLabel}
                    </span>
                    <span className="absolute inset-0 flex items-center justify-center opacity-90 group-hover:opacity-100">
                      <span className="w-10 h-10 rounded-full bg-cyan-400/95 text-[#04161A] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-4 h-4 ml-0.5 fill-current" />
                      </span>
                    </span>
                  </div>
                  <div className="p-3 space-y-1 flex-1 flex flex-col justify-between">
                    <p className="text-xs font-semibold text-white line-clamp-2 leading-snug group-hover:text-cyan-200">
                      {clip.title}
                    </p>
                    <p className="text-[11px] text-slate-400 truncate">
                      {clip.channelName}
                      {clip.durationLabel ? ` · ${clip.durationLabel}` : ''}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* HD Theater Modal Player with Subtle Celebration Fireworks */}
      {playingClip && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={playingClip.title}
          onClick={() => setPlayingClip(null)}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
        >
          <CelebrationFireworks
            intensity="ambient"
            active
            className="absolute inset-0 w-full h-full opacity-75"
          />
          <div
            onClick={(e) => e.stopPropagation()}
            className="modern-shell relative z-10 w-full max-w-4xl bg-[#071016] overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/[0.08]">
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate">
                  {playingClip.title}
                </p>
                <p className="text-xs text-cyan-300 truncate flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" />
                  {playingClip.laneLabel} · {playingClip.channelName}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={`https://www.tiktok.com/search/live?q=${encodeURIComponent(
                    playingClip.laneLabel,
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-400 text-white text-xs font-bold"
                >
                  TikTok Live
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  type="button"
                  onClick={() => setPlayingClip(null)}
                  aria-label="Close video player"
                  className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="aspect-[16/9] bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${playingClip.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&vq=hd1080&hd=1`}
                title={playingClip.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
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
