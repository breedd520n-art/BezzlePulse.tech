import { useState } from 'react';
import {
  Calendar,
  Disc3,
  ExternalLink,
  Flame,
  MapPin,
  Play,
  Share2,
  Sparkles,
  Tv,
  Zap,
} from 'lucide-react';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';

type EventFilter = 'all' | 'boxing' | 'nye' | 'jan';

interface HolidayEvent {
  name: string;
  date: string;
  parish: string;
  venue: string;
  phase: Exclude<EventFilter, 'all'>;
  category: string;
  note: string;
  url?: string;
}

const HOLIDAY_EVENTS: HolidayEvent[] = [
  {
    name: 'Seychella Winter Garden',
    date: 'Dec 24–25, 2026',
    parish: 'Kingston',
    venue: 'Ranny Williams Entertainment Centre',
    phase: 'boxing',
    category: 'Christmas Eve',
    note: 'Festive music and holiday showcase kicking off Christmas weekend in Kingston.',
  },
  {
    name: 'Wild Bunch: All White Christmas',
    date: 'Dec 25, 2026',
    parish: 'Montego Bay',
    venue: 'The Aqueduct, Rose Hall',
    phase: 'boxing',
    category: 'Christmas Night',
    note: 'Upscale all-white holiday party in Montego Bay.',
  },
  {
    name: 'Hills Fest Music Festival',
    date: 'Dec 26, 2026 (Boxing Day)',
    parish: 'Kingston',
    venue: 'Constant Spring Golf Club',
    phase: 'boxing',
    category: 'Festival',
    note: 'Boxing Day outdoor festival blending reggae, dancehall & Afrobeats beneath the Blue Mountain foothills.',
  },
  {
    name: 'White Diamonds Negril (15th Anniversary)',
    date: 'Dec 26, 2026 (Boxing Day)',
    parish: 'Negril',
    venue: 'Seven Mile Beach',
    phase: 'boxing',
    category: 'Beach Party',
    note: 'Milestone 15th staging of Negril’s signature all-white beach party with international DJs.',
  },
  {
    name: 'Retrology 80s–90s Masquerade',
    date: 'Dec 26, 2026 (Boxing Day)',
    parish: 'St. Ann',
    venue: 'Shazz Grounds, Priory',
    phase: 'boxing',
    category: 'All-Black Edition',
    note: 'Classic 80s–90s retro selectors and premium Jamaican cuisine.',
    url: 'https://retrologyjamaica.com/',
  },
  {
    name: 'Yesterday — Best of the 90s',
    date: 'Dec 26, 2026 (Boxing Day)',
    parish: 'Kingston',
    venue: 'Mas Camp / National Stadium',
    phase: 'boxing',
    category: 'Retro',
    note: 'Kingston throwback party celebrating golden-era 90s dancehall & reggae.',
  },
  {
    name: 'Skinz Boxing Day Party',
    date: 'Dec 26, 2026 (Boxing Day)',
    parish: 'Portmore',
    venue: 'Hung Way Shopping Mall',
    phase: 'boxing',
    category: 'Party',
    note: 'Portmore Boxing Day celebration filling the night calendar.',
  },
  {
    name: 'Euphoria: New Year’s Eve',
    date: 'Dec 31, 2026 (NYE)',
    parish: 'Kingston',
    venue: 'Devon House',
    phase: 'nye',
    category: 'Countdown',
    note: 'Upscale midnight countdown with gourmet dining, premium bars & selectors.',
  },
  {
    name: 'Geejam Presents: Forward!',
    date: 'Dec 31, 2026 (NYE)',
    parish: 'Portland',
    venue: 'Geejam Beach',
    phase: 'nye',
    category: 'Coastal NYE',
    note: 'Exclusive eastern-coast New Year’s Eve beach celebration.',
  },
  {
    name: 'Waterfront & MoBay Fireworks',
    date: 'Dec 31, 2026 (NYE)',
    parish: 'Kingston & MoBay',
    venue: 'Downtown Waterfront / Hip Strip',
    phase: 'nye',
    category: 'Fireworks',
    note: 'Grand public midnight fireworks, live reggae stages & street food lanes.',
  },
  {
    name: 'Frenchmen Party Climax',
    date: 'Jan 1, 2027',
    parish: 'Kingston',
    venue: 'Caymanas Golf Course',
    phase: 'nye',
    category: 'All-Inclusive',
    note: 'Jamaica’s iconic ultra-premium New Year’s Day all-inclusive celebration.',
  },
  {
    name: 'Xodus WET Music Festival',
    date: 'Jan 2, 2027 (4–11 AM)',
    parish: 'Kingston',
    venue: 'Kingston',
    phase: 'jan',
    category: 'J’ouvert Style',
    note: 'Early-morning paint, powder, water & foam festival opening 2027.',
  },
  {
    name: 'Chug It Cooler Festival',
    date: 'Jan 2, 2027',
    parish: 'Portmore',
    venue: 'Sugarman Beach',
    phase: 'jan',
    category: 'Cooler Fest',
    note: 'Portmore beach cooler festival featuring Malie Donn.',
  },
  {
    name: 'Pic-Nic “Festival”',
    date: 'Jan 2, 2027',
    parish: 'Kingston',
    venue: 'UWI (Mona) Gardens & Ruins',
    phase: 'jan',
    category: 'Day Party',
    note: 'Relaxed outdoor social showcase at UWI Mona.',
  },
  {
    name: 'Accompong Maroon Festival',
    date: 'Jan 5–6, 2027',
    parish: 'St. Elizabeth',
    venue: 'Accompong Town',
    phase: 'jan',
    category: 'Heritage',
    note: 'Historic annual celebration of Leeward Maroon culture with drumming, horns & storytelling.',
  },
  {
    name: 'Rebel Salute',
    date: 'Mid-January 2027',
    parish: 'St. Ann',
    venue: 'Priory, St. Ann',
    phase: 'jan',
    category: 'Roots Reggae',
    note: 'Revered all-night roots reggae festival featuring ital food and alcohol-free conscious vibes.',
  },
];

const STING_ARCHIVE_VIDEOS = [
  {
    id: 'xbPDG1wJr3U',
    title: 'STING 2026: Exclusive Chat w/ Promoter Tahheer Laing',
    channel: 'DANCEHALL WAR',
    tag: '2026 Status Talk',
  },
  {
    id: 'H_gwDl-1hHA',
    title: 'Vybz Kartel vs Mavado @ Reggae Sting Jamaica (2008)',
    channel: 'Vybz Kartel GazaNation',
    tag: 'Historic Clash',
  },
  {
    id: '6i6W2e4Y7B8',
    title: 'Top 5 Greatest Sting Clashes of All Time',
    channel: 'Music MX',
    tag: 'Classic Moments',
  },
  {
    id: 'JzA7F2NSnVU',
    title: 'Sting Jamaica — Top 6 Most Savage Moments',
    channel: 'Efrenzy TV1',
    tag: 'Archive Highlights',
  },
];

interface StingAndHolidayEventsBlowupProps {
  onOpenViralHub: () => void;
  onTriggerGlobalBlast: () => void;
  onClaimBonus: () => void;
  onToast: (msg: string) => void;
}

export function StingAndHolidayEventsBlowup({
  onOpenViralHub,
  onTriggerGlobalBlast,
  onClaimBonus,
  onToast,
}: StingAndHolidayEventsBlowupProps) {
  const [filter, setFilter] = useState<EventFilter>('all');
  const [activeSting, setActiveSting] = useState(STING_ARCHIVE_VIDEOS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [bonusClaimed, setBonusClaimed] = useState(false);

  const visibleEvents =
    filter === 'all'
      ? HOLIDAY_EVENTS
      : HOLIDAY_EVENTS.filter((e) => e.phase === filter);

  const handleShare = async () => {
    const url = `${window.location.origin}/?spotlight=sting-holiday-events-2026`;
    const result = await sharePulsingLogoLink(
      url,
      'STING HIGHLIGHTS & JAMAICA HOLIDAY EVENTS 2026–2027! Boxing Day festivals (Hills Fest, White Diamonds Negril, Retrology, Skinz), NYE Euphoria & Frenchmen Climax, Chug It, Xodus WET, Accompong Maroon Festival & Rebel Salute — live on BezzlePulse!',
    );
    onToast(
      result === 'shared'
        ? 'Shared Sting Highlights & Holiday Events Guide!'
        : 'Holiday Events guide link copied!',
    );
  };

  return (
    <div
      id="sting-holiday-events-2026"
      tabIndex={0}
      className="relative scroll-mt-24 focus:outline-none focus:ring-4 focus:ring-[#f5c542]/70 rounded-3xl"
    >
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-label="Sting Jamaica Highlights and Upcoming Holiday Season Events 2026–2027"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-[#f5c542] bg-gradient-to-br from-[#2a0c0a] via-[#0e1518] to-[#062417] text-white shadow-[0_24px_70px_-20px_rgba(245,197,66,0.38)] p-5 sm:p-8 lg:p-10 space-y-6"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/15 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 text-[#f5c542]">
                <Calendar className="w-4 h-4 text-rose-400" />
                Holiday Season 2026–2027 Guide
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-emerald-300">
                Sting Legacy &amp; Island-Wide Calendar
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white text-balance leading-[1.06]">
              Sting Highlights &amp;{' '}
              <span className="text-[#f5c542]">Holiday Events</span>
            </h2>
            <p className="text-xs sm:text-sm text-amber-100/85 leading-relaxed">
              Status check on <strong className="text-white">Sting (Boxing Day)</strong> plus classic clash archives — alongside <strong className="text-emerald-300">16 confirmed holiday &amp; winter events</strong> across Kingston, Montego Bay, Negril, Portmore, St. Ann, Portland &amp; St. Elizabeth (Dec 24, 2026 – Mid-Jan 2027).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (!bonusClaimed) {
                  setBonusClaimed(true);
                  onClaimBonus();
                } else {
                  void handleShare();
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#1db954] to-[#059669] hover:brightness-110 text-white text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4 fill-white" />
              {bonusClaimed
                ? 'Holiday Bonus Claimed!'
                : 'Claim +30 BP Events Bonus'}
            </button>

            <button
              type="button"
              onClick={onTriggerGlobalBlast}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#f5c542] via-[#fde047] to-[#f59e0b] hover:brightness-105 text-[#071c14] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4 fill-[#071c14]" />
              Blast Calendar
            </button>
          </div>
        </div>

        {/* Sting Status Banner + Archive Player */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 rounded-2xl bg-black/60 border border-rose-400/45 p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-rose-600/85 text-white text-[10px] font-black uppercase tracking-wider">
                Sting 2026 Status Check · Boxing Day (Dec 26)
              </span>
              <h3 className="text-xl font-black text-white">
                Is Sting Happening This Year?
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                According to <em>RiddimsWorld</em>, Supreme Promotions has <strong className="text-white">not confirmed an official Sting lineup, venue, or ticket release for December 26, 2026</strong> following cancellations in 2024 and 2025. Watch the promoter chat and relive classic Sting clashes in the archive player!
              </p>
            </div>

            <div className="space-y-1.5">
              {STING_ARCHIVE_VIDEOS.map((vid) => {
                const active = vid.id === activeSting.id;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => {
                      setActiveSting(vid);
                      setIsPlaying(true);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl border text-[11px] transition-colors cursor-pointer ${
                      active
                        ? 'border-[#f5c542] bg-[#f5c542]/15 text-[#f5c542]'
                        : 'border-white/10 bg-white/5 hover:bg-white/10 text-slate-200'
                    }`}
                  >
                    <p className="font-black truncate flex items-center gap-1.5">
                      <Play className="w-3 h-3 shrink-0 fill-current" />
                      {vid.title}
                    </p>
                    <p className="text-[10px] text-slate-400 pl-4 truncate">
                      {vid.channel} · {vid.tag}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-black/65 border border-[#f5c542]/45 p-4 flex flex-col justify-between gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-[#f5c542]">
                <Disc3 className="w-4 h-4 text-rose-400" />
                {activeSting.tag} · {activeSting.channel}
              </span>
              <button
                type="button"
                onClick={() => void handleShare()}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f5c542] text-[#071c14] text-[11px] font-black cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                Share
              </button>
            </div>

            <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-white/15">
              {isPlaying ? (
                <iframe
                  key={activeSting.id}
                  src={`https://www.youtube.com/embed/${activeSting.id}?autoplay=1&rel=0`}
                  title={activeSting.title}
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
                    src={`https://i.ytimg.com/vi/${activeSting.id}/hqdefault.jpg`}
                    alt={activeSting.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/45 group-hover:bg-black/30 transition-colors flex flex-col items-center justify-center gap-2 px-3">
                    <span className="w-16 h-16 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-xl">
                      <Play className="w-7 h-7 fill-white ml-0.5" />
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-black/75 text-white text-xs font-black text-center max-w-full truncate">
                      Tap to Play · {activeSting.title}
                    </span>
                  </div>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
              <span>
                Relive Jamworld’s biggest Boxing Day stage clashes while browsing confirmed 2026–2027 holiday events below.
              </span>
              <button
                type="button"
                onClick={onOpenViralHub}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600/90 hover:bg-emerald-500 text-white font-black cursor-pointer"
              >
                <Tv className="w-3.5 h-3.5" />
                Viral Hub
              </button>
            </div>
          </div>
        </div>

        {/* Filter Bar + 16 Confirmed Holiday Events */}
        <div className="space-y-4 border-t border-white/15 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-black uppercase tracking-[0.14em] text-[#f5c542] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              Upcoming Holiday Season Events ({visibleEvents.length})
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'All Events (16)' },
                  { id: 'boxing', label: 'Xmas & Boxing Day' },
                  { id: 'nye', label: 'NYE & Jan 1' },
                  { id: 'jan', label: 'Jan 2027 Fests' },
                ] as { id: EventFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-black cursor-pointer transition-colors ${
                    filter === tab.id
                      ? 'bg-[#f5c542] text-[#071c14]'
                      : 'bg-white/10 hover:bg-white/20 text-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
            {visibleEvents.map((ev) => (
              <div
                key={ev.name}
                className="rounded-2xl bg-black/50 border border-white/15 hover:border-[#f5c542]/50 p-4 flex flex-col justify-between gap-2 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-[10px] font-black uppercase tracking-wider text-emerald-300">
                      {ev.category}
                    </span>
                    <span className="text-[10px] font-bold text-[#f5c542]">
                      {ev.parish}
                    </span>
                  </div>
                  <h4 className="text-sm font-black text-white leading-snug">
                    {ev.name}
                  </h4>
                  <p className="text-[11px] font-bold text-amber-200">
                    {ev.date}
                  </p>
                  <p className="text-[10px] text-slate-300 flex items-center gap-1">
                    <MapPin className="w-3 h-3 shrink-0 text-rose-400" />
                    {ev.venue}
                  </p>
                  <p className="text-[11px] text-slate-300/90 leading-snug pt-0.5">
                    {ev.note}
                  </p>
                </div>

                {ev.url && (
                  <a
                    href={ev.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] font-black text-[#f5c542] hover:underline pt-1"
                  >
                    Official Event Site
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>

          <p className="text-[11px] text-slate-400">
            Verify latest ticket releases &amp; lineups directly with organizers (e.g., CaribTix, Ticketgateway, or venue pages) since holiday peak events frequently sell out or adjust times.
          </p>
        </div>
      </section>
    </div>
  );
}
