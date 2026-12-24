import { useState } from 'react';
import {
  Crown,
  Disc3,
  ExternalLink,
  Flame,
  Heart,
  MessageCircle,
  Music2,
  Play,
  Share2,
  Sparkles,
  Sun,
  Tv,
  Youtube,
  Zap,
} from 'lucide-react';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';

const GAZA_REEL_IMAGE = '/assets/aistudio/Screenshot_20261224-073806_efcf97e0.png';
const VYBZ_VEVO_URL = 'https://www.youtube.com/@VybzKartelVEVO';
const LIKKLE_VYBZ_VEVO_URL = 'https://www.youtube.com/@likklevybzvevo3523';
const LIKKLE_ADDI_VEVO_URL = 'https://www.youtube.com/@likkleaddivevo3682';
const VYBZ_FACEBOOK_URL = 'https://www.facebook.com/VybzKartel/';
const VYBZ_HARD_WORK_APPLE_URL =
  'https://music.apple.com/us/album/hard-work-single/6844565435?uo=4';

interface GazaVideoItem {
  id: string;
  title: string;
  channel: string;
  tag: string;
}

const GAZA_VIDEOS: GazaVideoItem[] = [
  {
    id: 'VtuT5TCrKwU',
    title: 'Vybz Kartel & Likkle Vybz — "Every Season"',
    channel: 'VybzKartelVEVO',
    tag: 'The Sun Album · #everyseason',
  },
  {
    id: 'Hz4VKmSvO58',
    title: 'Vybz Kartel & Likkle Addi — "Trip To The Moon"',
    channel: 'VybzKartelVEVO',
    tag: 'The Sun Album · Dec 2026',
  },
  {
    id: 'Z9OKCQbthhA',
    title: 'Vybz Kartel & Likkle Addi — "Popular" (Official Video)',
    channel: 'VybzKartelVEVO',
    tag: 'Official Music Video',
  },
  {
    id: 'tfNwbuUGOJs',
    title: 'Likkle Addi & Vybz Kartel — "M.O.T.M (Man of the Match)"',
    channel: 'LikkleAddiVEVO',
    tag: 'Official Music Video',
  },
  {
    id: 'meXRx5OWv90',
    title: 'Likkle Vybz & Vybz Kartel — "Lemonade 2.0"',
    channel: 'LikkleVybzVEVO',
    tag: 'Official Music Video',
  },
  {
    id: 'qSGgcw3Yo6U',
    title: 'Vybz Kartel — "God and Time" (Official Video)',
    channel: 'VybzKartelVEVO',
    tag: 'Official Music Video',
  },
  {
    id: 'RetXTfsEawE',
    title: 'Vybz Kartel — "2026" (Official Video)',
    channel: 'VybzKartelVEVO',
    tag: '2026 Anthem',
  },
  {
    id: 'tcEFkqD9cx0',
    title: 'Vybz Kartel & Shenseea — "PANIC" (Official Video)',
    channel: 'VybzKartelVEVO',
    tag: 'Global Hit',
  },
];

interface GazaTheSunBlowupProps {
  onOpenViralHub: () => void;
  onTriggerGlobalBlast: () => void;
  onClaimGazaBonus: () => void;
  onToast: (msg: string) => void;
}

export function GazaTheSunBlowup({
  onOpenViralHub,
  onTriggerGlobalBlast,
  onClaimGazaBonus,
  onToast,
}: GazaTheSunBlowupProps) {
  const [activeVideo, setActiveVideo] = useState<GazaVideoItem>(GAZA_VIDEOS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [bonusClaimed, setBonusClaimed] = useState(false);

  const handleShare = async () => {
    const url = `${window.location.origin}/?spotlight=gaza-the-sun-blowup`;
    const result = await sharePulsingLogoLink(
      url,
      'EVERYTHING GAZA BLOW-UP! Vybz Kartel — "The Sun" (Dec 18, 2026) featuring "Every Season" w/ Likkle Vybz, "Trip To The Moon" w/ Likkle Addi & 8 official Gaza VEVO videos live on BezzlePulse!',
    );
    onToast(
      result === 'shared'
        ? 'Shared Everything Gaza · The Sun blow-up!'
        : 'Gaza spotlight link copied!',
    );
  };

  return (
    <div
      id="gaza-the-sun-blowup"
      tabIndex={0}
      className="relative scroll-mt-24 focus:outline-none focus:ring-4 focus:ring-[#f5c542]/70 rounded-3xl"
    >
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-label="Everything Gaza — Vybz Kartel The Sun Album, Likkle Vybz, and Likkle Addi Blow-Up"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-[#f5c542] bg-gradient-to-br from-[#2b0909] via-[#120c08] to-[#261805] text-white shadow-[0_24px_70px_-20px_rgba(245,197,66,0.45)] p-5 sm:p-8 lg:p-10 space-y-6"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/15 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 text-[#f5c542]">
                <Sun className="w-4 h-4 text-amber-400" />
                Everything Gaza · Worldwide Blow-Up
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-red-300">
                The Sun Album (Released Dec 18, 2026)
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white text-balance leading-[1.05]">
              Vybz Kartel &amp;{' '}
              <span className="text-[#f5c542]">Gaza Nation</span>
            </h2>
            <p className="text-xs sm:text-sm text-amber-100/85 leading-relaxed">
              Celebrating the brand-new 16-track album{' '}
              <strong className="text-white">&ldquo;The Sun&rdquo;</strong>{' '}
              featuring <strong className="text-[#f5c542]">&ldquo;Every Season&rdquo;</strong>{' '}
              with <strong className="text-white">Likkle Vybz</strong>,{' '}
              <strong className="text-amber-300">&ldquo;Trip To The Moon&rdquo;</strong>{' '}
              with <strong className="text-white">Likkle Addi</strong>, plus 8 official{' '}
              <strong className="text-red-300">Gaza VEVO</strong> videos right inside one player!
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (!bonusClaimed) {
                  setBonusClaimed(true);
                  onClaimGazaBonus();
                } else {
                  onOpenViralHub();
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#1db954] to-[#059669] hover:brightness-110 text-white text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4 fill-white" />
              {bonusClaimed ? 'Gaza Bonus Claimed!' : 'Claim +30 BP Gaza Bonus'}
            </button>

            <button
              type="button"
              onClick={onTriggerGlobalBlast}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#f5c542] via-[#fde047] to-[#f59e0b] hover:brightness-105 text-[#071c14] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4 fill-[#071c14]" />
              Blast Gaza Worldwide
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Uploaded Gaza Reel Screenshot */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-3">
            <div className="relative rounded-2xl overflow-hidden border-2 border-[#f5c542]/65 bg-black flex-1 min-h-[380px]">
              <img
                src={GAZA_REEL_IMAGE}
                alt="Vybz Kartel verified reel — #everyseason on #thesun featuring Likkle Vybz"
                className="w-full h-full object-cover object-[50%_18%] scale-[1.08]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/15 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-4 space-y-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#f5c542] text-[#071c14] text-[10px] font-black uppercase tracking-wider">
                    <Crown className="w-3 h-3" />
                    Vybzkartel ✓
                  </span>
                  <span className="px-2 py-0.5 rounded bg-red-600/90 text-white text-[10px] font-black">
                    #everyseason · #thesun
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-1 text-center text-[10px] font-black bg-black/65 rounded-lg p-2 border border-white/15">
                  <span className="text-rose-300 flex items-center justify-center gap-0.5">
                    <Heart className="w-3 h-3 fill-rose-400" />
                    26K
                  </span>
                  <span className="text-sky-300 flex items-center justify-center gap-0.5">
                    <MessageCircle className="w-3 h-3" />
                    699
                  </span>
                  <span className="text-[#f5c542]">592 ↗</span>
                  <span className="text-emerald-300">432 ★</span>
                </div>
              </div>
            </div>

            <a
              href={VYBZ_FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-black flex items-center justify-center gap-1.5 whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              Verified Vybz Kartel Facebook
            </a>
          </div>

          {/* Right: 8-Video Gaza VEVO Stage + Switcher */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-4">
            <div className="rounded-2xl bg-black/65 border border-[#f5c542]/45 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-[#f5c542]">
                  <Disc3 className="w-4 h-4 text-red-400" />
                  {activeVideo.channel} · {activeVideo.tag}
                </span>
                <button
                  type="button"
                  onClick={() => void handleShare()}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f5c542] text-[#071c14] text-[11px] font-black cursor-pointer hover:brightness-105"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  Share Gaza
                </button>
              </div>

              <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-white/15">
                {isPlaying ? (
                  <iframe
                    key={activeVideo.id}
                    src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                    title={activeVideo.title}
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
                      src={`https://i.ytimg.com/vi/${activeVideo.id}/hqdefault.jpg`}
                      alt={activeVideo.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/45 group-hover:bg-black/30 transition-colors flex flex-col items-center justify-center gap-2 px-3">
                      <span className="w-16 h-16 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xl">
                        <Play className="w-7 h-7 fill-white ml-0.5" />
                      </span>
                      <span className="px-3 py-1 rounded-lg bg-black/75 text-white text-xs font-black text-center max-w-full truncate">
                        Tap to Play · {activeVideo.title}
                      </span>
                    </div>
                  </button>
                )}
              </div>

              {/* 8-Track Gaza Switcher */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2">
                {GAZA_VIDEOS.map((vid) => {
                  const active = vid.id === activeVideo.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => {
                        setActiveVideo(vid);
                        setIsPlaying(true);
                      }}
                      className={`text-left px-2.5 py-2 rounded-xl border text-[10px] transition-colors cursor-pointer ${
                        active
                          ? 'border-[#f5c542] bg-[#f5c542]/15 text-[#f5c542]'
                          : 'border-white/15 bg-white/5 hover:bg-white/10 text-slate-200'
                      }`}
                    >
                      <p className="font-black truncate flex items-center gap-1">
                        <Play className="w-2.5 h-2.5 shrink-0 fill-current" />
                        {vid.title}
                      </p>
                      <p className="text-[9px] text-slate-400 truncate">
                        {vid.tag}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Official Gaza Channels & Links */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              <a
                href={VYBZ_VEVO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-xl bg-red-600/90 hover:bg-red-500 text-white text-[11px] font-black flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <Youtube className="w-3.5 h-3.5 shrink-0" />
                Vybz VEVO
              </a>
              <a
                href={LIKKLE_VYBZ_VEVO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-[11px] font-black flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
                Likkle Vybz
              </a>
              <a
                href={LIKKLE_ADDI_VEVO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-[11px] font-black flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                Likkle Addi
              </a>
              <a
                href={VYBZ_HARD_WORK_APPLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#071c14] text-[11px] font-black flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <Music2 className="w-3.5 h-3.5 shrink-0" />
                Apple Music
              </a>
              <button
                type="button"
                onClick={onOpenViralHub}
                className="col-span-2 sm:col-span-1 py-2.5 px-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-[11px] font-black flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
              >
                <Tv className="w-3.5 h-3.5 shrink-0" />
                Viral Hub
              </button>
            </div>
            <p className="text-[10px] text-slate-400">
              Album features include <strong className="text-slate-200">Likkle Vybz</strong>, <strong className="text-slate-200">Likkle Addi</strong>, <strong className="text-slate-200">Pablo YG</strong>, <strong className="text-slate-200">Jafrass</strong> &amp; <strong className="text-slate-200">Fixaveli</strong>. Up Next on reel: <strong className="text-[#f5c542]">Ecko Sinclair — &ldquo;Dawgs Dem Smooth YF&rdquo;</strong>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
