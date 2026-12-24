import { useState } from 'react';
import {
  Crown,
  Disc3,
  ExternalLink,
  Facebook,
  Flame,
  Heart,
  Instagram,
  MapPin,
  MessageCircle,
  Play,
  Share2,
  Sparkles,
  Tv,
  Youtube,
  Zap,
} from 'lucide-react';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';

const KORRA_FACEBOOK_URL = 'https://www.facebook.com/KorraAnitaObidi';
const KORRA_INSTAGRAM_URL = 'https://www.instagram.com/korraobidi/';
const KORRA_YOUTUBE_URL = 'https://www.youtube.com/@korraobidi';
const DANGEL_VEVO_URL = 'https://www.youtube.com/@dangelvevo950';
const DANGEL_MUSIC_URL = 'https://www.youtube.com/@dangelmusic';
const DANGEL_INSTAGRAM_URL = 'https://www.instagram.com/dangelmusic/';

interface DAngelVideo {
  id: string;
  title: string;
  channel: string;
  tag: string;
}

const DANGEL_KORRA_VIDEOS: DAngelVideo[] = [
  {
    id: 'wV-H9aybCyM',
    title: 'Half Way Tree Traffic Stop — Korra Obidi & D’Angel (2026)',
    channel: 'UNIVERSAL 876 TV',
    tag: 'Viral HWT Moment',
  },
  {
    id: '3_76_EngaJk',
    title: 'Korra Obidi — Vibing With Jamaican Media Personalities',
    channel: 'Korra Obidi',
    tag: 'Jamaica Trip',
  },
  {
    id: 'wBjRJ614KUI',
    title: 'D’Angel & Spice — "No Worries"',
    channel: 'DangelVEVO',
    tag: 'Classic Anthem',
  },
  {
    id: 'cGgq-AZ5FZI',
    title: 'D’Angel & G-Whizz — "Can’t Love You Like Me"',
    channel: 'D’AnGeL',
    tag: 'Official Video',
  },
  {
    id: 'vcytm8nTV5k',
    title: 'D’Angel — "I’m Blessed" (Official Video)',
    channel: 'DangelVEVO',
    tag: 'Official Video',
  },
  {
    id: '5Hp5Zw1Uplg',
    title: 'D’Angel — "Mind Yuh Business" (Official Video)',
    channel: 'DangelVEVO',
    tag: 'Official Video',
  },
  {
    id: '5c_zEnVrHd8',
    title: 'D’Angel — "Single Mothers" (Visualizer)',
    channel: 'DangelVEVO',
    tag: 'New Release',
  },
  {
    id: 'GZC2VZU-lGI',
    title: 'Korra Obidi — "My Way" (Official Video)',
    channel: 'Korra Obidi',
    tag: 'Afrobeats × Dance',
  },
];

interface DAngelKorraObidiBlowupProps {
  onOpenViralHub: () => void;
  onTriggerGlobalBlast: () => void;
  onClaimBonus: () => void;
  onToast: (msg: string) => void;
}

export function DAngelKorraObidiBlowup({
  onOpenViralHub,
  onTriggerGlobalBlast,
  onClaimBonus,
  onToast,
}: DAngelKorraObidiBlowupProps) {
  const [selectedVideo, setSelectedVideo] = useState<DAngelVideo>(
    DANGEL_KORRA_VIDEOS[0],
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [bonusClaimed, setBonusClaimed] = useState(false);

  const handleShare = async () => {
    const url = `${window.location.origin}/?spotlight=dangel-korra-obidi-hwt`;
    const result = await sharePulsingLogoLink(
      url,
      'HALF WAY TREE TRAFFIC STOP! D’Angel (Michelle Downer) & Korra Obidi shut down the Half Way Tree Transport Centre in Kingston with a Quick African Dance Class — 207K+ likes & now blown up on BezzlePulse!',
    );
    onToast(
      result === 'shared'
        ? 'Shared D’Angel × Korra Obidi Half Way Tree blow-up!'
        : 'D’Angel × Korra Obidi spotlight link copied!',
    );
  };

  return (
    <div
      id="dangel-korra-obidi-hwt"
      tabIndex={0}
      className="relative scroll-mt-24 focus:outline-none focus:ring-4 focus:ring-[#f5c542]/70 rounded-3xl"
    >
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-label="D'Angel and Korra Obidi Half Way Tree Transport Centre Viral Blow-Up"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-rose-400/80 bg-gradient-to-br from-[#2d0b1a] via-[#121626] to-[#0a232e] text-white shadow-[0_24px_70px_-20px_rgba(244,63,94,0.38)] p-5 sm:p-8 lg:p-10 space-y-6"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/15 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 text-[#f5c542]">
                <Crown className="w-4 h-4 text-rose-400" />
                Viral Half Way Tree Crossover
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-sky-300 inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                HWT Transport Centre · Kingston, JA
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white text-balance leading-[1.06]">
              D’Angel ×{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-[#f5c542] to-sky-300">
                Korra Obidi
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-rose-100/85 leading-relaxed">
              Spotted right outside the <strong className="text-white">Half Way Tree Transport Centre</strong> in Kingston — Nigerian dance superstar{' '}
              <strong className="text-rose-300">Korra Obidi</strong> giving Jamaica’s First Lady of Dancehall{' '}
              <strong className="text-sky-300">D’Angel (Michelle Downer)</strong> a{' '}
              <strong className="text-[#f5c542]">&ldquo;Quick African Dance class&rdquo;</strong> that stopped traffic and pulled{' '}
              <strong className="text-white">207K+ Facebook likes</strong>!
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
                  onOpenViralHub();
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#1db954] to-[#059669] hover:brightness-110 text-white text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4 fill-white" />
              {bonusClaimed
                ? 'HWT Bonus Claimed!'
                : 'Claim +30 BP Viral Bonus'}
            </button>

            <button
              type="button"
              onClick={onTriggerGlobalBlast}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#f5c542] via-[#fde047] to-[#f59e0b] hover:brightness-105 text-[#071c14] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4 fill-[#071c14]" />
              Blast Both Worldwide
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Click-to-Load Half Way Tree Video Stage */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4 rounded-2xl bg-black/65 border border-rose-400/45 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-[#f5c542]">
                <Disc3 className="w-4 h-4 text-rose-400" />
                {selectedVideo.channel} · {selectedVideo.tag}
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
                  key={selectedVideo.id}
                  src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1&rel=0`}
                  title={selectedVideo.title}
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
                    src={`https://i.ytimg.com/vi/${selectedVideo.id}/hqdefault.jpg`}
                    alt={selectedVideo.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/45 group-hover:bg-black/30 transition-colors flex flex-col items-center justify-center gap-2 px-3">
                    <span className="w-16 h-16 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-xl">
                      <Play className="w-7 h-7 fill-white ml-0.5" />
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-black/75 text-white text-xs font-black text-center max-w-full truncate">
                      Tap to Play · {selectedVideo.title}
                    </span>
                  </div>
                </button>
              )}
            </div>

            {/* Viral Reel Stats Strip (from uploaded Facebook Reel screenshot) */}
            <div className="grid grid-cols-4 gap-2 text-center border-t border-white/10 pt-3">
              <div>
                <p className="text-sm font-black text-rose-300 flex items-center justify-center gap-1">
                  <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
                  207K
                </p>
                <p className="text-[10px] text-slate-300">Likes</p>
              </div>
              <div>
                <p className="text-sm font-black text-sky-300 flex items-center justify-center gap-1">
                  <MessageCircle className="w-3.5 h-3.5" />
                  1.8K
                </p>
                <p className="text-[10px] text-slate-300">Comments</p>
              </div>
              <div>
                <p className="text-sm font-black text-[#f5c542]">1K</p>
                <p className="text-[10px] text-slate-300">Shares</p>
              </div>
              <div>
                <p className="text-sm font-black text-emerald-300">6.1K</p>
                <p className="text-[10px] text-slate-300">Saves</p>
              </div>
            </div>
          </div>

          {/* Right: Video Switcher + Official D'Angel & Korra Obidi Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="rounded-2xl bg-black/50 border border-white/15 p-4 space-y-2.5 flex-1">
              <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#f5c542] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Watch HWT Moment &amp; Official Videos
              </p>
              <div className="space-y-1.5 max-h-[290px] overflow-y-auto pr-1">
                {DANGEL_KORRA_VIDEOS.map((vid) => {
                  const active = vid.id === selectedVideo.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => {
                        setSelectedVideo(vid);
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
                      <p className="text-[10px] text-slate-400 truncate pl-4">
                        {vid.channel} · {vid.tag}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Official Profiles */}
            <div className="rounded-2xl bg-[#101824] border border-sky-400/35 p-4 space-y-3">
              <p className="text-[11px] font-black uppercase tracking-wider text-sky-300">
                Original Reel &amp; Official Artist Pages
              </p>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={KORRA_FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-black flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Facebook className="w-3.5 h-3.5 shrink-0" />
                  Korra FB Reel
                </a>
                <a
                  href={DANGEL_VEVO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-2.5 rounded-xl bg-red-600/90 hover:bg-red-500 text-white text-[11px] font-black flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Youtube className="w-3.5 h-3.5 shrink-0" />
                  DangelVEVO
                </a>
                <a
                  href={KORRA_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-500 hover:brightness-110 text-white text-[11px] font-black flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Instagram className="w-3.5 h-3.5 shrink-0" />
                  @korraobidi
                </a>
                <a
                  href={DANGEL_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-[11px] font-black flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Instagram className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                  @dangelmusic
                </a>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={KORRA_YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/15 text-slate-100 text-[10px] font-bold flex items-center justify-center gap-1 whitespace-nowrap"
                >
                  <ExternalLink className="w-3 h-3 text-rose-300 shrink-0" />
                  Korra YouTube
                </a>
                <button
                  type="button"
                  onClick={onOpenViralHub}
                  className="py-2 px-2.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-[10px] font-black flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
                >
                  <Tv className="w-3 h-3 shrink-0" />
                  Viral Hub
                </button>
              </div>
              <p className="text-[10px] text-slate-400">
                Also check{' '}
                <a
                  href={DANGEL_MUSIC_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#f5c542] hover:underline font-bold"
                >
                  @dangelmusic on YouTube
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
