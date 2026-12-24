import { useState } from 'react';
import {
  Calendar,
  ExternalLink,
  Flame,
  Heart,
  MapPin,
  Music2,
  Play,
  Share2,
  Sparkles,
  Youtube,
  Zap,
} from 'lucide-react';
import type { ArtistPlatformId } from './ArtistPlatformsHub';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';

const DIZZLE_EVENTS_URL = 'https://dizzlejamusic.com/events';
const DIZZLE_HOME_URL = 'https://dizzlejamusic.com/';
const DIZZLE_YOUTUBE_URL = 'https://www.youtube.com/@Dizzleja';

interface DizzleMemoryClip {
  id: string;
  title: string;
  subtitle: string;
  category: string;
}

const DIZZLE_CLIPS: DizzleMemoryClip[] = [
  {
    id: 'RPnmQfGSjck',
    title: 'Coming Back to Jamaica, Recovery From Cancer & Future Plans',
    subtitle: 'The Truth Is Real · Inspiration & Memories',
    category: 'Story',
  },
  {
    id: 'zNsaFVKfMvo',
    title: 'Public Park Pop-Up Tour Live @ Santa Monica Beach',
    subtitle: 'Los Angeles to Jamaica adventures · PPP Tour',
    category: 'Tour',
  },
  {
    id: 'oN9hzml6IwU',
    title: 'Live Performance at Venice Beach, California',
    subtitle: 'Dizzle JA Official · West Coast Energy',
    category: 'Live',
  },
  {
    id: 'QHlibc4mVvc',
    title: 'My Time Now Tour — Bridgeport, Connecticut',
    subtitle: 'Dizzle JA Official · Diaspora Tour Memory',
    category: 'Tour',
  },
  {
    id: 'KY2k-qVg6Iw',
    title: 'Jamaica Tour Live On Stage',
    subtitle: 'Dizzle JA Official · Yard Crowd Memories',
    category: 'Yard',
  },
  {
    id: 'kVkdeUaxXSU',
    title: 'Interview on Suncity Radio Jamaica',
    subtitle: 'Dizzle JA Official · Media Moment',
    category: 'Radio',
  },
];

const MEMORY_MILESTONES = [
  {
    era: 'St. Thomas Roots',
    title: 'Yallahs Primary & Morant Bay High',
    detail:
      'Born Bertony Reynolds and raised in St. Thomas, Jamaica — first captivating family by dancing to Michael Jackson before playing soccer, track & field, and cricket, and sneaking into local studios to learn mixing and songwriting.',
  },
  {
    era: '2005 · First Project',
    title: '“Money Move” Mixtape & Live Promotion',
    detail:
      'Started organizing his own events to create stages for local artists, launching the Money Move mixtape and building momentum straight from the grassroots Jamaican circuit.',
  },
  {
    era: 'La-Fam Vision',
    title: 'La-Fam Entertainment JA & Clothing',
    detail:
      'Inspired by the birth of his first child, “La-Fam” (Family) grew into a full creative powerhouse covering production, DJs, videographers, dancers, artist booking, and synchronized La-Fam Clothing drops.',
  },
  {
    era: 'Global Stages',
    title: 'Sting, Kingston Jamboree & #1 iTunes Reggae',
    detail:
      'From iconic Jamaican festival stages (Sting & Kingston Jamboree) to Hollywood/Los Angeles, climbing to #1 on iTunes Reggae charts and inspiring fans through his candid cancer recovery journey.',
  },
];

const EVENT_SERIES = [
  {
    name: 'Public Park Pop-Up Tour (PPP)',
    location: 'Public Parks Across Los Angeles, CA',
    schedule: '2025 Series (Launched Mar 29, 2025)',
    note: 'Live cultural & reggae/dancehall pop-ups presented with QTG Management — including the Santa Monica Beach stop.',
  },
  {
    name: 'Pool Party Sundayz (Weekly Rooftop)',
    location: 'Downtown Los Angeles, CA',
    schedule: 'Spring/Summer Weekly Series (from May 11, 2025)',
    note: 'Recurring rooftop vibe series hosted by Dizzle JA uniting LA selectors, dancers, and diaspora supporters.',
  },
  {
    name: 'My Time Now Los Angeles Festival',
    location: 'Downtown Los Angeles (DTLA)',
    schedule: 'Featured Festival Showcase',
    note: 'Live DTLA lineup with Dizzle JA alongside Jayarah Millz, Nieko Nicole, and Muka.',
  },
];

interface DizzleJaMemoriesEventsProps {
  onOpenArtistPlatform: (id: ArtistPlatformId) => void;
  onTriggerGlobalBlast: () => void;
  onClaimDizzleBonus: () => void;
  onToast: (msg: string) => void;
}

export function DizzleJaMemoriesEvents({
  onOpenArtistPlatform,
  onTriggerGlobalBlast,
  onClaimDizzleBonus,
  onToast,
}: DizzleJaMemoriesEventsProps) {
  const [activeClip, setActiveClip] = useState<DizzleMemoryClip>(
    DIZZLE_CLIPS[0],
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [bonusClaimed, setBonusClaimed] = useState(false);

  const handleShare = async () => {
    const url = `${window.location.origin}/?spotlight=dizzle-ja-memories-events`;
    const result = await sharePulsingLogoLink(
      url,
      'DIZZLE JA (La-Fam Entertainment JA) — From St. Thomas, Jamaica to Los Angeles! Explore his inspiring memories, live tour footage, and upcoming events at dizzlejamusic.com/events!',
    );
    onToast(
      result === 'shared'
        ? 'Shared Dizzle JA Memories & Events!'
        : 'Dizzle JA spotlight link copied!',
    );
  };

  return (
    <div
      id="dizzle-ja-memories-events"
      tabIndex={0}
      className="relative scroll-mt-24 focus:outline-none focus:ring-4 focus:ring-[#f5c542]/70 rounded-3xl"
    >
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-label="Dizzle JA Memories, St. Thomas Roots, La-Fam Entertainment JA, and Events"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-emerald-400/75 bg-gradient-to-br from-[#062218] via-[#0e1519] to-[#241907] text-white shadow-[0_24px_70px_-20px_rgba(16,185,129,0.35)] p-5 sm:p-8 lg:p-10 space-y-6"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/15 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 text-[#f5c542]">
                <Heart className="w-4 h-4 text-emerald-400" />
                Dizzle JA · Memories &amp; Events
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-emerald-300">
                St. Thomas, JA → Los Angeles, CA
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white text-balance leading-[1.06]">
              La-Fam Journey &amp;{' '}
              <span className="text-[#f5c542]">Live Tour Events</span>
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
              &ldquo;Work hard, never give up, and you will achieve your goal.&rdquo; — Celebrating{' '}
              <strong className="text-white">Dizzle JA (Bertony Reynolds)</strong>, founder of{' '}
              <strong className="text-[#f5c542]">La-Fam Entertainment JA</strong> &amp;{' '}
              <strong className="text-emerald-300">La-Fam Clothing</strong> — from Yallahs and Morant Bay High to #1 on the iTunes Reggae charts and West Coast stages.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (!bonusClaimed) {
                  setBonusClaimed(true);
                  onClaimDizzleBonus();
                } else {
                  onOpenArtistPlatform('dizzle-ja');
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#1db954] to-[#059669] hover:brightness-110 text-white text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4 fill-white" />
              {bonusClaimed
                ? 'La-Fam Bonus Claimed!'
                : 'Claim +30 BP La-Fam Bonus'}
            </button>

            <button
              type="button"
              onClick={onTriggerGlobalBlast}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#f5c542] via-[#fde047] to-[#f59e0b] hover:brightness-105 text-[#071c14] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4 fill-[#071c14]" />
              Blast Dizzle JA
            </button>
          </div>
        </div>

        {/* Main Grid: Video Stage Left + Memories Timeline & Events Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Click-to-Load Memories & Live Footage */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4 rounded-2xl bg-black/60 border border-emerald-400/40 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-emerald-300">
                <Sparkles className="w-4 h-4 text-[#f5c542]" />
                {activeClip.category} Moment · Dizzle JA
              </span>
              <button
                type="button"
                onClick={() => void handleShare()}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f5c542] text-[#071c14] text-[11px] font-black cursor-pointer hover:brightness-105"
              >
                <Share2 className="w-3.5 h-3.5" />
                Share
              </button>
            </div>

            <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-white/15">
              {isPlaying ? (
                <iframe
                  key={activeClip.id}
                  src={`https://www.youtube.com/embed/${activeClip.id}?autoplay=1&rel=0`}
                  title={`Dizzle JA — ${activeClip.title}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  className="group relative w-full h-full block cursor-pointer"
                >
                  <img
                    src={`https://i.ytimg.com/vi/${activeClip.id}/hqdefault.jpg`}
                    alt={activeClip.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/45 group-hover:bg-black/30 transition-colors flex flex-col items-center justify-center gap-2 px-3">
                    <span className="w-16 h-16 rounded-full bg-emerald-500 text-[#041b12] flex items-center justify-center shadow-xl">
                      <Play className="w-7 h-7 fill-[#041b12] ml-0.5" />
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-black/75 text-white text-xs font-black text-center max-w-full truncate">
                      Tap to Play · {activeClip.title}
                    </span>
                  </div>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {DIZZLE_CLIPS.map((clip) => {
                const active = clip.id === activeClip.id;
                return (
                  <button
                    key={clip.id}
                    type="button"
                    onClick={() => {
                      setActiveClip(clip);
                      setIsPlaying(true);
                    }}
                    className={`text-left px-3 py-2 rounded-xl border text-[11px] transition-colors cursor-pointer ${
                      active
                        ? 'border-[#f5c542] bg-[#f5c542]/15 text-[#f5c542]'
                        : 'border-white/15 bg-white/5 hover:bg-white/10 text-slate-200'
                    }`}
                  >
                    <p className="font-black truncate flex items-center gap-1">
                      <Play className="w-3 h-3 shrink-0 fill-current" />
                      {clip.title}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">
                      {clip.subtitle}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Memories Timeline + Event Series */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            {/* Key Memories Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {MEMORY_MILESTONES.map((m) => (
                <div
                  key={m.era}
                  className="rounded-2xl bg-black/50 border border-white/15 p-4 space-y-1.5"
                >
                  <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#f5c542]">
                    {m.era}
                  </p>
                  <h3 className="text-sm font-black text-white leading-snug">
                    {m.title}
                  </h3>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    {m.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Event Series & Live Updates */}
            <div className="rounded-2xl bg-[#101c18] border border-[#f5c542]/45 p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-black uppercase tracking-wider text-[#f5c542] flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-emerald-400" />
                  Event Series &amp; Live Dates
                </h3>
                <span className="text-[10px] text-emerald-300 font-bold">
                  Source: dizzlejamusic.com/events
                </span>
              </div>

              <div className="space-y-2.5">
                {EVENT_SERIES.map((ev) => (
                  <div
                    key={ev.name}
                    className="rounded-xl bg-black/45 border border-white/10 p-3 space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <p className="text-xs font-black text-white">{ev.name}</p>
                      <span className="text-[10px] font-bold text-[#f5c542]">
                        {ev.schedule}
                      </span>
                    </div>
                    <p className="text-[10px] text-emerald-300 flex items-center gap-1">
                      <MapPin className="w-3 h-3 shrink-0" />
                      {ev.location}
                    </p>
                    <p className="text-[11px] text-slate-300 leading-snug">
                      {ev.note}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-[11px] text-amber-100/80 leading-relaxed">
                Check the official events page below for the latest newly announced 2026/2027 tour dates, pop-ups, and ticket links.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <a
                  href={DIZZLE_EVENTS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-black flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  Live Events
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
                <a
                  href={DIZZLE_YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-red-600/90 hover:bg-red-500 text-white text-[11px] font-black flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Youtube className="w-3.5 h-3.5 shrink-0" />
                  @Dizzleja
                </a>
                <button
                  type="button"
                  onClick={() => onOpenArtistPlatform('dizzle-ja')}
                  className="col-span-2 sm:col-span-1 py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#071c14] text-[11px] font-black flex items-center justify-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <Music2 className="w-3.5 h-3.5 shrink-0" />
                  Artist Hub
                </button>
              </div>
              <div className="text-[10px] text-slate-400 flex items-center justify-between pt-1 border-t border-white/10">
                <span>Official Website:</span>
                <a
                  href={DIZZLE_HOME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#f5c542] hover:underline font-bold"
                >
                  dizzlejamusic.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
