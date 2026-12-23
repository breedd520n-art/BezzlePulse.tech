import { useState } from 'react';
import {
  Award,
  Crown,
  Disc3,
  ExternalLink,
  Flame,
  Heart,
  MapPin,
  Music2,
  Play,
  Share2,
  Sparkles,
  Tv,
  Users,
  Zap,
} from 'lucide-react';
import { HighResYtImage } from './HighResYtImage';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';

const APEX_APPLE_MUSIC_URL = 'https://music.apple.com/us/album/apex/1759600989';
const BUGLE_CHANNEL_URL = 'https://www.youtube.com/@buglean9tedofficial617';

interface ApexVideo {
  id: string;
  youtubeId: string;
  title: string;
  subtitle: string;
  tag: string;
  caption: string;
}

const APEX_VIDEOS: ApexVideo[] = [
  {
    id: 'thank-you-lord',
    youtubeId: 'ToA5HGy1q70',
    title: 'Thank You Lord — feat. Buju Banton & Damian "Jr. Gong" Marley',
    subtitle: 'Apex Album Anthem · An9ted Entertainment / Evidence Music',
    tag: 'LEAD ANTHEM · APEX',
    caption:
      'Three Jamaican reggae powerhouses uniting in gratitude, humility, and divine timing — the centerpiece of Bugle’s 16-track fifth studio album, Apex.',
  },
  {
    id: 'apex-live-movement',
    youtubeId: 'XVWdKANq9dA',
    title: 'Apex Live — Free Community Concert Movement (Jamaica)',
    subtitle: 'Bringing Real Live Reggae Back to Inner-City Communities',
    tag: 'THE MOVEMENT · APEX LIVE',
    caption:
      'Largely self-funded by Bugle to revive live instrumentation and community culture — free concerts uniting legends and rising talent in Olympic Gardens, Tivoli Gardens & Payne Land.',
  },
  {
    id: 'patience-god-time',
    youtubeId: '8manVFs1TPI',
    title: 'Patience, God & Time (Apex Version)',
    subtitle: 'Official Apex Track · Conscious Roots & Wisdom',
    tag: 'TRACK #6 · APEX',
    caption:
      'Bugle’s signature message of trusting the journey: self-competition over chasing trends, patience over rush, and keeping truth at the center.',
  },
  {
    id: 'heads-up',
    youtubeId: '3-DWUjVIrII',
    title: 'Heads Up — Official Visual',
    subtitle: 'Apex Album · Resilience & Awareness',
    tag: 'TRACK #2 · APEX',
    caption:
      'A sharp reminder to stay grounded, vigilant, and uplifted — blending soulful melodies with Bugle’s fearless lyrical honesty.',
  },
  {
    id: 'hopes-small-world',
    youtubeId: 'BjDg0G0Gezg',
    title: 'Hopes / Small World — feat. Capleton',
    subtitle: 'Apex Album · Social Justice & Conscious Fire',
    tag: 'TRACK #5 · APEX',
    caption:
      'Bugle teams up with The Fireman Capleton to confront social injustice and remind the world that every action echoes across one small world.',
  },
];

const APEX_HIGHLIGHTS = [
  'Apex Introduction (feat. Ras Shadai)',
  'Heads Up',
  'Upside Down',
  'Thank You Lord (feat. Damian Marley & Buju Banton)',
  'Hopes / Small World (feat. Capleton)',
  'Patience, God & Time (Apex Version)',
  'Apex Interlude (feat. Rory Stonelove)',
  'Inside Warm (feat. Tifa)',
  'Love Story (feat. GiHrl)',
  'Love Again (feat. Maxi Priest)',
  'Promise',
  'Heart Too Clean (feat. Chaps)',
  'Bad Dream',
  'Ego',
  'Jah Mek Yah (feat. Military Man)',
  'Brutal Murderer (feat. Barrington Levy)',
];

interface BugleApexMovementSpotlightProps {
  onOpenViralHub: () => void;
  onTriggerGlobalBlast: () => void;
  onClaimApexBonus: () => void;
  onToast: (msg: string) => void;
}

export function BugleApexMovementSpotlight({
  onOpenViralHub,
  onTriggerGlobalBlast,
  onClaimApexBonus,
  onToast,
}: BugleApexMovementSpotlightProps) {
  const [activeId, setActiveId] = useState<string>(APEX_VIDEOS[0].id);
  const [isPlayingEmbed, setIsPlayingEmbed] = useState<boolean>(false);
  const [bonusClaimed, setBonusClaimed] = useState<boolean>(false);
  const [showFullTracklist, setShowFullTracklist] = useState<boolean>(false);

  const activeVideo = APEX_VIDEOS.find((v) => v.id === activeId) || APEX_VIDEOS[0];

  const handleSelectVideo = (id: string) => {
    setActiveId(id);
    setIsPlayingEmbed(false);
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/?spotlight=bugle-apex-movement`;
    const result = await sharePulsingLogoLink(
      url,
      'BUGLE × APEX & THE APEX LIVE MOVEMENT: Stream "Thank You Lord" (ft. Buju Banton & Damian Marley), "Patience, God & Time", and discover how Bugle is bringing free live reggae concerts back to Jamaican communities!',
    );
    onToast(
      result === 'shared'
        ? 'Shared Bugle × Apex & The Movement!'
        : 'Bugle × Apex spotlight link copied!',
    );
  };

  return (
    <div
      id="bugle-apex-movement-spotlight"
      tabIndex={0}
      className="relative scroll-mt-24 focus:outline-none focus:ring-4 focus:ring-[#f5c542]/75 rounded-3xl"
    >
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-label="Bugle Apex Album and Apex Live Community Movement Spotlight"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-[#f5c542] bg-gradient-to-br from-[#0b1f1a] via-[#13191e] to-[#231708] text-white shadow-[0_24px_75px_-20px_rgba(245,197,66,0.4)] p-5 sm:p-8 lg:p-10 space-y-7"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/15 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 text-[#f5c542]">
                <Award className="w-4 h-4" />
                Bugle (Roy Thompson) · An9ted Entertainment
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-emerald-300">Apex Album &amp; Apex Live Movement</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white text-balance leading-[1.06]">
              Bugle — <span className="text-[#f5c542]">Apex</span> &amp;{' '}
              <span className="text-emerald-300">The Movement</span>
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
              Released August 23, 2024 (Evidence Music / An9ted Ent.), Bugle&apos;s Grammy-nominated 16-track fifth studio album <strong className="text-[#f5c542]">Apex</strong> represents the spiritual and creative summit of conscious reggae — paired with <strong className="text-emerald-300">Apex Live</strong>, his self-funded free community concert series reviving live music across Jamaica.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (!bonusClaimed) {
                  setBonusClaimed(true);
                  onClaimApexBonus();
                } else {
                  onOpenViralHub();
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#1db954] to-[#059669] hover:brightness-110 text-white text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4 fill-white" />
              {bonusClaimed ? 'Apex Bonus Claimed!' : 'Claim +30 BP Apex Bonus'}
            </button>
            <button
              type="button"
              onClick={onTriggerGlobalBlast}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#f5c542] via-[#fde047] to-[#f59e0b] hover:brightness-105 text-[#071c14] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4 fill-[#071c14]" />
              Blast Apex Worldwide
            </button>
          </div>
        </div>

        {/* Video Stage + Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Featured On-Demand Video Player (TV-Safe: no autoPlay iframe until clicked) */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4 rounded-2xl bg-black/60 border border-[#f5c542]/40 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-[#f5c542]">
                <Disc3 className="w-4 h-4 text-emerald-400" />
                {activeVideo.tag}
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

            <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-black border border-white/15">
              {isPlayingEmbed ? (
                <iframe
                  src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                  title={activeVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                  className="w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlayingEmbed(true)}
                  aria-label={`Play ${activeVideo.title}`}
                  className="group relative w-full h-full block cursor-pointer"
                >
                  <HighResYtImage
                    src={`https://i.ytimg.com/vi/${activeVideo.youtubeId}/hqdefault.jpg`}
                    alt={activeVideo.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#f5c542] group-hover:bg-[#fde047] text-[#071c14] flex items-center justify-center shadow-xl transition-transform group-hover:scale-105">
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-current" />
                    </span>
                  </span>
                </button>
              )}
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] font-bold text-emerald-300">{activeVideo.subtitle}</p>
              <h3 className="text-base sm:text-lg font-black text-white leading-snug">
                {activeVideo.title}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">{activeVideo.caption}</p>
            </div>
          </div>

          {/* Right: 5 Official Clips Playlist + Streaming Links */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-black uppercase tracking-wider text-[#f5c542] flex items-center gap-1.5">
                <Music2 className="w-3.5 h-3.5" />
                Apex &amp; Apex Live Video Rotation
              </p>
              <div className="space-y-2">
                {APEX_VIDEOS.map((vid) => {
                  const selected = vid.id === activeVideo.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => handleSelectVideo(vid.id)}
                      className={`w-full text-left rounded-2xl border p-2.5 flex items-center gap-3 transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#f5c542] bg-[#163026]'
                          : 'border-white/12 bg-black/40 hover:border-white/30'
                      }`}
                    >
                      <div className="relative w-24 aspect-video rounded-lg overflow-hidden bg-black shrink-0 border border-white/15">
                        <HighResYtImage
                          src={`https://i.ytimg.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                          alt={vid.title}
                          className="w-full h-full object-cover"
                        />
                        {selected && (
                          <span className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <Play className="w-4 h-4 text-[#f5c542] fill-[#f5c542]" />
                          </span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <span className="block text-[9px] font-black uppercase tracking-wider text-[#f5c542]">
                          {vid.tag}
                        </span>
                        <p className="text-xs font-extrabold text-white line-clamp-1">
                          {vid.title}
                        </p>
                        <p className="text-[10px] text-slate-300 truncate">{vid.subtitle}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <a
                href={APEX_APPLE_MUSIC_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#f5c542] to-[#f59e0b] hover:brightness-105 text-[#071c14] text-xs font-black flex items-center justify-center gap-1.5"
              >
                <Crown className="w-3.5 h-3.5 shrink-0" />
                <span>Stream Apex Album</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href={BUGLE_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-black flex items-center justify-center gap-1.5"
              >
                <Tv className="w-3.5 h-3.5 shrink-0" />
                <span>Bugle An9ted YouTube</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* The Apex Philosophy & Apex Live Community Movement Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-[#f5c542]/35 bg-black/45 p-4 sm:p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#f5c542]">
              <Sparkles className="w-4 h-4" />
              The Meaning of Apex
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              &ldquo;Apex&rdquo; stands for the highest peak — spiritual, creative, and personal. Bugle built the album on <strong className="text-white">self-competition</strong> rather than chasing fleeting trends, keeping truth, gratitude, faith, and social justice at the center of every verse.
            </p>
          </div>

          <div className="rounded-2xl border border-emerald-400/35 bg-black/45 p-4 sm:p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-emerald-300">
              <MapPin className="w-4 h-4" />
              Apex Live Community Series
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              Largely funded out of his own pocket, <strong className="text-white">Apex Live</strong> takes full live reggae instrumentation straight into Jamaican communities — including <strong className="text-emerald-200">Olympic Gardens, Tivoli Gardens &amp; Payne Land</strong> — free of charge.
            </p>
          </div>

          <div className="rounded-2xl border border-rose-400/35 bg-black/45 p-4 sm:p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-rose-300">
              <Users className="w-4 h-4" />
              Uniting Legends &amp; Rising Youth
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">
              Both the album and the live movement bridge generations — uniting icons like <strong className="text-white">Buju Banton, Damian Marley, Capleton, Barrington Levy &amp; Maxi Priest</strong> with emerging voices to keep authentic Jamaican music culture alive.
            </p>
          </div>
        </div>

        {/* Collapsible 16-Track Apex Tracklist */}
        <div className="rounded-2xl border border-white/15 bg-black/45 p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-[#f5c542]" />
              <p className="text-xs font-black uppercase tracking-wider text-[#f5c542]">
                Apex Full 16-Track Catalog (2024 · Evidence Music / An9ted)
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowFullTracklist((s) => !s)}
              className="text-xs font-bold text-emerald-300 hover:text-white underline underline-offset-2 cursor-pointer"
            >
              {showFullTracklist ? 'Hide Tracklist' : 'View All 16 Tracks'}
            </button>
          </div>

          {showFullTracklist && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-1">
              {APEX_HIGHLIGHTS.map((track, idx) => (
                <div
                  key={track}
                  className="rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-slate-100 flex items-start gap-2"
                >
                  <span className="font-mono text-[#f5c542] font-bold shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="leading-snug">{track}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
