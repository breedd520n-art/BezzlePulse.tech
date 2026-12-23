import { useState } from 'react';
import {
  Check,
  Copy,
  Crown,
  ExternalLink,
  Flame,
  Gift,
  Mic2,
  Pause,
  Play,
  Share2,
  ShoppingBag,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';

const AMAZE_STORE_URL = 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent';
const SUPERSTAR_VID_1 = '/assets/aistudio/FB_VID_8949084691215158606_2fa24d5b.mp4';
const SUPERSTAR_VID_2 = '/assets/aistudio/FB_VID_4419206922954435981_68a29945.mp4';
const BEZZLE_AVATAR_POSTER = '/assets/aistudio/avatar_0c89ecc8.png';
const MONEY_BEE_DROP_IMG =
  '/assets/aistudio/14c7af23-9b17-43ef-98f0-db0edd8fd232_dcef0dc8.jpg';

interface BishmeezySuperstarBlowupProps {
  onOpenArtistPage: () => void;
  onOpenFashion: () => void;
  onOpenAdPopup: () => void;
  onTriggerGlobalBlast: () => void;
  onClaimSuperstarBonus: () => void;
  onToast: (msg: string) => void;
}

export function BishmeezySuperstarBlowup({
  onOpenArtistPage,
  onOpenFashion,
  onOpenAdPopup,
  onTriggerGlobalBlast,
  onClaimSuperstarBonus,
  onToast,
}: BishmeezySuperstarBlowupProps) {
  const [activeSlot, setActiveSlot] = useState<'vid1' | 'vid2'>('vid1');
  const [isPlayingMain, setIsPlayingMain] = useState<boolean>(false);
  const [isMutedMain, setIsMutedMain] = useState<boolean>(false);
  const [codeCopied, setCodeCopied] = useState<boolean>(false);
  const [bonusClaimed, setBonusClaimed] = useState<boolean>(false);

  const videos = [
    {
      id: 'vid1' as const,
      title: 'Bishmeezy Out Now!!! — 3D Superstar Avatar & Vivid Blue Hoodie ($69.99)',
      subtitle: 'Bezzle Bezzle ENT · "Rich as a Boss" Official Holiday Premiere',
      tag: 'PREMIERE #1 · 3D AVATAR & HOODIE',
      src: SUPERSTAR_VID_1,
      poster: BEZZLE_AVATAR_POSTER,
      caption:
        'Bishmeezy Out Now!!! Stream the 3D Superstar Premiere & cop the All-Over Print Vivid Blue Hoodie ($69.99) from Bezzle Bezzle ENT!',
    },
    {
      id: 'vid2' as const,
      title: 'Role Out...!!!! Bishmeezy — Jamaica Street Anthem & Crewneck ($32.99)',
      subtitle: 'Bezzle Bezzle ENT × Jamaica & Canada Street Vibes · Promo Code 2CA6D7PELB',
      tag: 'PREMIERE #2 · ROLE OUT ANTHEM',
      src: SUPERSTAR_VID_2,
      poster: '/assets/aistudio/IMG-20261223-WA0022_068a758d.jpg',
      caption:
        'Role out...!!!! Bishmeezy taking over Jamaica & Canada! Cop the Unisex Classic Crewneck Sweatshirt ($32.99) with code 2CA6D7PELB ($6 Off)!',
    },
  ];

  const currentVideo = videos.find((v) => v.id === activeSlot) || videos[0];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard?.writeText('2CA6D7PELB');
      setCodeCopied(true);
      onToast('Promo code 2CA6D7PELB copied ($6.00 OFF Bezzle Bezzle ENT merch)!');
      window.setTimeout(() => setCodeCopied(false), 2400);
    } catch {
      onToast('Use Promo Code: 2CA6D7PELB for $6.00 OFF');
    }
  };

  const handleShareSuperstar = async () => {
    const url = `${window.location.origin}/?artist=bishmeezy&item=bishmeezy-superstar-blowup`;
    const result = await sharePulsingLogoLink(url, currentVideo.caption);
    onToast(
      result === 'shared'
        ? 'Shared Bishmeezy Superstar Premiere!'
        : 'Superstar Premiere share link copied!',
    );
  };

  return (
    <div id="bishmeezy-superstar-blowup" tabIndex={0} className="relative scroll-mt-24 focus:outline-none focus:ring-4 focus:ring-[#f5c542]/70 rounded-3xl">
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-label="Bishmeezy and Bezzle Bezzle ENT Worldwide Superstar Blow-Up"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-[#f5c542] bg-gradient-to-br from-[#2d0a0e] via-[#072116] to-[#04120c] text-white shadow-[0_30px_90px_-20px_rgba(245,197,66,0.5)] p-5 sm:p-8 lg:p-10 space-y-7"
      >
        {/* Header Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/12 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 text-[#f5c542]">
                <Crown className="w-4 h-4 fill-[#f5c542]" />
                Bezzle Bezzle ENT × Bishmeezy Superstar Takeover
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-emerald-300">Holiday Special All-Day Rotation</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white text-balance leading-[1.06]">
              Bishmeezy Out Now —{' '}
              <span className="text-[#f5c542]">Role Out Worldwide!</span>
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
              Dual-screen Holiday Superstar Premiere spotlighting the 3D Bishmeezy Avatar drop, the viral{' '}
              <strong className="text-[#f5c542]">Role Out...!!!!</strong> street anthem, and exclusive Bezzle Bezzle ENT apparel.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (!bonusClaimed) {
                  setBonusClaimed(true);
                  onClaimSuperstarBonus();
                } else {
                  onOpenAdPopup();
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#1db954] to-[#059669] hover:brightness-110 text-white text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4 fill-white" />
              {bonusClaimed ? 'Superstar Bonus Claimed!' : 'Claim +30 BP Superstar Bonus'}
            </button>

            <button
              type="button"
              onClick={onTriggerGlobalBlast}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#f5c542] via-[#fde047] to-[#f59e0b] hover:brightness-105 text-[#071c14] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4 fill-[#071c14]" />
              Blast Us Into Superstars
            </button>
          </div>
        </div>

        {/* Main Dual Video Theater */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Featured Main Stage Player */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4 rounded-2xl bg-black/55 border border-[#f5c542]/45 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-black uppercase tracking-[0.14em] text-[#f5c542]">
                {currentVideo.tag}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsMutedMain((m) => !m)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold text-white cursor-pointer"
                >
                  {isMutedMain ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5 text-rose-300" />
                      Muted
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-emerald-300" />
                      Sound On
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => void handleShareSuperstar()}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f5c542] text-[#071c14] text-[11px] font-black cursor-pointer hover:brightness-105"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  Share
                </button>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-black border border-white/15 aspect-[16/10] sm:aspect-video flex items-center justify-center">
              <video
                key={currentVideo.src}
                src={currentVideo.src}
                poster={currentVideo.poster}
                controls
                preload="metadata"
                loop
                muted={isMutedMain}
                playsInline
                onPlay={() => setIsPlayingMain(true)}
                onPause={() => setIsPlayingMain(false)}
                className="w-full h-full object-contain bg-black"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base sm:text-lg font-black text-white leading-snug">
                  {currentVideo.title}
                </h3>
                <span className="text-[11px] font-mono text-emerald-300 shrink-0">
                  {isPlayingMain ? 'PLAYING HD' : 'READY'}
                </span>
              </div>
              <p className="text-xs text-emerald-100/80">{currentVideo.subtitle}</p>
            </div>
          </div>

          {/* Right: Dual Reel Selector + Live Merch Drops From Both Videos */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            {/* Switch Between Uploaded Videos */}
            <div className="grid grid-cols-2 gap-3">
              {videos.map((vid) => {
                const selected = vid.id === activeSlot;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => {
                      setActiveSlot(vid.id);
                      setIsMutedMain(false);
                    }}
                    className={`group text-left rounded-2xl overflow-hidden border transition-all cursor-pointer flex flex-col ${
                      selected
                        ? 'border-[#f5c542] bg-[#123624] shadow-[0_0_24px_rgba(245,197,66,0.35)]'
                        : 'border-white/15 bg-black/45 hover:border-white/35'
                    }`}
                  >
                    <div className="relative aspect-[16/10] bg-black overflow-hidden">
                      <img
                        src={vid.poster}
                        alt={vid.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                      <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#f5c542] text-[#071c14] text-[10px] font-black">
                        {selected ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                        {selected ? 'Active Stage' : 'Switch Video'}
                      </span>
                    </div>
                    <div className="p-2.5 space-y-0.5">
                      <p className="text-xs font-extrabold text-white line-clamp-1">{vid.title}</p>
                      <p className="text-[10px] text-amber-200/85 truncate">{vid.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bezzle Bezzle ENT Merch Featured in Both Videos */}
            <div className="rounded-2xl bg-[#0c271a]/95 border border-[#f5c542]/45 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-black uppercase tracking-wider text-[#f5c542] flex items-center gap-1.5">
                  <ShoppingBag className="w-3.5 h-3.5" />
                  Featured Bezzle Bezzle ENT Store
                </p>
                <button
                  type="button"
                  onClick={() => void handleCopyCode()}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f5c542]/15 hover:bg-[#f5c542]/25 border border-[#f5c542]/50 text-[#f5c542] text-[10px] font-mono font-black cursor-pointer"
                >
                  {codeCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {codeCopied ? 'COPIED 2CA6D7PELB' : 'CODE: 2CA6D7PELB ($6 OFF)'}
                </button>
              </div>

              <div className="space-y-2 text-xs">
                <a
                  href={AMAZE_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 py-1.5 border-b border-white/10 hover:text-[#f5c542] transition-colors"
                >
                  <span className="font-bold text-white hover:text-[#f5c542] truncate">
                    Bishmeezy All-Over Print Hoodie (Vivid Blue)
                  </span>
                  <span className="font-mono-num font-black text-[#f5c542] shrink-0">$69.99 ↗</span>
                </a>
                <a
                  href={AMAZE_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 py-1.5 border-b border-white/10 hover:text-[#1db954] transition-colors"
                >
                  <span className="font-bold text-white hover:text-[#1db954] truncate">
                    Bishmeezy Classic Crewneck Sweatshirt (Black)
                  </span>
                  <span className="font-mono-num font-black text-[#1db954] shrink-0">$32.99 ↗</span>
                </a>
                <a
                  href={`${AMAZE_STORE_URL}/money-bee-by-bishmeezy`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 py-1 hover:text-[#f5c542] transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <img
                      src={MONEY_BEE_DROP_IMG}
                      alt="Money Bee Drop"
                      className="w-7 h-7 rounded-lg object-cover shrink-0 border border-white/20"
                    />
                    <span className="font-bold text-emerald-100 truncate">
                      MONEY BEE Sweatshirt Drop 001
                    </span>
                  </div>
                  <span className="font-mono-num font-black text-[#f5c542] shrink-0">$34.11 ↗</span>
                </a>
              </div>

              <a
                href={AMAZE_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-[#f5c542] via-[#fde047] to-[#f59e0b] hover:brightness-105 text-[#071c14] text-xs font-black flex items-center justify-center gap-1.5 shadow-md transition-all"
              >
                <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                <span>Shop Official Amaze Commerce Store</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>

              <div className="grid grid-cols-3 gap-2 pt-0.5">
                <button
                  type="button"
                  onClick={onOpenFashion}
                  className="py-2 px-2.5 rounded-xl bg-emerald-600/85 hover:bg-emerald-500 text-white text-[11px] font-black cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap"
                >
                  <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                  Fashion Hub
                </button>
                <button
                  type="button"
                  onClick={onOpenArtistPage}
                  className="py-2 px-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[11px] font-bold cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap"
                >
                  <Mic2 className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
                  Artist Page
                </button>
                <button
                  type="button"
                  onClick={onOpenAdPopup}
                  className="py-2 px-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-[11px] font-black cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap"
                >
                  <Gift className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
                  Pop-Up +25
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
