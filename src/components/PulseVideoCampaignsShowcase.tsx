import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Film,
  Maximize2,
  Megaphone,
  Pause,
  Play,
  Share2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';

interface MasterCommercialItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  videoUrl: string;
  duration: string;
  aspect: '16:9' | '9:16';
  description: string;
  socialCaption: string;
  highlights: string[];
  storeUrl?: string;
}

interface PulseVideoCampaignsShowcaseProps {
  onToast?: (msg: string) => void;
  onTrackInteraction?: (targetId: string, targetLabel: string, value?: number) => void;
  onOpenOrizonPage: () => void;
}

const MASTER_COMMERCIALS: MasterCommercialItem[] = [
  {
    id: 'campaign-bishmeezy-out-now-superstar',
    title: 'Bishmeezy Out Now!!! · 3D Superstar Avatar & Vivid Blue Hoodie',
    subtitle: '“Rich as a Boss” · Bezzle Bezzle ENT ($69.99 Hoodie Drop)',
    badge: '★ #1 Superstar Premiere · Holiday 2026',
    videoUrl: '/assets/aistudio/FB_VID_8949084691215158606_2fa24d5b.mp4',
    duration: '0:24',
    aspect: '9:16',
    description:
      'Full 3D Bishmeezy Superstar avatar commercial over reggae/dancehall basslines showcasing the Bezzle Bezzle ENT All-Over Print Vivid Blue Unisex Hoodie ($69.99 USD).',
    socialCaption:
      'BISHMEEZY OUT NOW!!! Catch the 3D Superstar Holiday Premiere & grab the All-Over Print Vivid Blue Hoodie ($69.99) from Bezzle Bezzle ENT on Amaze Commerce 👉 https://app.amazecommerce.com/shop/bezzle-bezzle-ent #Bishmeezy #BezzleBezzleENT #BezzlePulse',
    highlights: ['Bishmeezy Out Now!!!', 'Vivid Blue Hoodie ($69.99)', 'Amaze Commerce Store'],
    storeUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent',
  },
  {
    id: 'campaign-bishmeezy-role-out-anthem',
    title: 'Role Out...!!!! Bishmeezy · Jamaica & Canada Street Anthem',
    subtitle: 'Bezzle Bezzle ENT Classic Crewneck ($32.99) · Code: 2CA6D7PELB ($6 OFF)',
    badge: '★ Worldwide Blow-Up · Role Out',
    videoUrl: '/assets/aistudio/FB_VID_4419206922954435981_68a29945.mp4',
    duration: '0:31',
    aspect: '9:16',
    description:
      'Role out...!!!! From Beach Vibes and Canada to Kingston yard sessions — featuring the Bezzle Bezzle ENT Unisex Classic Crewneck Sweatshirt ($32.99 USD) with Promo Code 2CA6D7PELB ($6.00 OFF) on Amaze Commerce.',
    socialCaption:
      'Role out...!!!! 🔥🔥🔥 Bishmeezy taking Bezzle Bezzle ENT worldwide! Use promo code 2CA6D7PELB for $6 OFF the Classic Crewneck ($32.99) on Amaze Commerce 👉 https://app.amazecommerce.com/shop/bezzle-bezzle-ent #Bishmeezy #RoleOut #BezzlePulse',
    highlights: ['Role Out...!!!!', 'Code: 2CA6D7PELB ($6 OFF)', 'Amaze Commerce Store'],
    storeUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent',
  },
  {
    id: 'campaign-00-aruengo-neura-legacy',
    title: 'ARU — The Face of ARUENGO · The Neura Legacy',
    subtitle: '“Neura was the beginning. ARUENGO is the evolution.” · Orize’n Global',
    badge: '★ World Premiere · New Identity',
    videoUrl: '/assets/aistudio/VID-20261222-WA0024_9ff4e784.mp4',
    duration: '1:05',
    aspect: '16:9',
    description:
      'From July 2026 and Caribbean Unity to ARUENGO: ARU steps forward as the new face of Orize’n Global — helping creators, entrepreneurs, and businesses turn ideas into opportunity.',
    socialCaption:
      'Neura was the beginning. ARUENGO is the evolution. Meet ARU — The Face of ARUENGO by Orize’n Global (We Create Opportunity). Watch now 👉 https://bezzlepulse.tech/?ref=BezzlePulse&item=aruengo-neura-legacy #ARUENGO #OrizenGlobal #NeuraLegacy #BezzlePulse',
    highlights: ['ARU · Face of ARUENGO', 'Orize’n Global', 'We Create Opportunity'],
  },
  {
    id: 'campaign-01-feel-the-pulse',
    title: 'Feel the Pulse · Official Anthem Commercial',
    subtitle: '“Yuh a Pulse? If Yuh Nah Pulse, Yuh nuh hot...”',
    badge: '★ Flagship Brand Campaign',
    videoUrl: '/assets/aistudio/01-Feel-the-Pulse_f33aab63.mp4',
    duration: '0:18',
    aspect: '16:9',
    description:
      'The definitive BezzlePulse anthem commercial featuring Bishmeezy x Trapaneur in a creative alliance connecting Caribbean culture and global streaming.',
    socialCaption:
      'Yuh a Pulse? If Yuh Nah Pulse, Yuh nuh hot! Catch the official BezzlePulse anthem commercial streaming live now on bezzlepulse.tech #BezzlePulse #Dancehall #Jamaica #IslandVibes',
    highlights: ['Bishmeezy x Trapaneur', 'Caribbean Unity', 'Global Streaming'],
  },
  {
    id: 'campaign-02-two-creators',
    title: 'Two Creators. One Pulse · Creative Alliance',
    subtitle: 'Bishmeezy x Trapaneur & Neura AI Brand Introduction',
    badge: '★ Creative Alliance',
    videoUrl: '/assets/aistudio/02-Two-Creators-One-Pulse_6fd99643.mp4',
    duration: '0:18',
    aspect: '16:9',
    description:
      'Introducing Neura AI as the voice of opportunity and digital brand ambassador alongside co-founder Joel Oakley and creator visionaries.',
    socialCaption:
      'Two creators, one pulse. Experience the future of Caribbean entertainment and AI storytelling on BezzlePulse and orizenglobal.com! https://bezzlepulse.tech #NeuraAI #OrizeNGlobal #BezzlePulse',
    highlights: ['Neura AI & Kairo', 'Joel Oakley · Opportunity Architect', 'Orize’n Global Roster'],
  },
  {
    id: 'campaign-03-orizen-product-pulse',
    title: 'Orize’n Global Product Pulse · Lumis & SKCOR Virgin Wine',
    subtitle: 'Give the gift of LUMIS book series & Pure Jamaican character',
    badge: '★ Product Spotlight',
    videoUrl: '/assets/aistudio/03-Orizen-Product-Pulse_bf3dc655.mp4',
    duration: '0:18',
    aspect: '16:9',
    description:
      'Showcasing the Lumis book series by Xaymaca and SKCOR Virgin Non-Alcoholic Wine — pure Jamaican character from Kingston to the world.',
    socialCaption:
      'Give the gift of LUMIS and taste pure Jamaican character with SKCOR Virgin Wine! Available now on orizenglobal.com and featured live on BezzlePulse. #LumisBooks #SKCORVirgin #OrizeNGlobal',
    highlights: ['Lumis Book Series', 'SKCOR Virgin Wine', 'orizenglobal.com'],
  },
];

export function PulseVideoCampaignsShowcase({
  onToast,
  onTrackInteraction,
  onOpenOrizonPage,
}: PulseVideoCampaignsShowcaseProps) {
  const [activeVideoId, setActiveVideoId] = useState<string>(MASTER_COMMERCIALS[0].id);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeCommercial =
    MASTER_COMMERCIALS.find((c) => c.id === activeVideoId) || MASTER_COMMERCIALS[0];

  const handleCopyCaption = async (commercial: MasterCommercialItem) => {
    try {
      await navigator.clipboard.writeText(commercial.socialCaption);
      setCopiedId(commercial.id);
      setTimeout(() => setCopiedId(null), 2400);
      onToast?.(`Copied social caption for "${commercial.title}".`);
      onTrackInteraction?.(`copy_caption_${commercial.id}`, commercial.title, 1);
    } catch {
      onToast?.('Unable to copy caption.');
    }
  };

  const handleShareVideo = async (commercial: MasterCommercialItem) => {
    const fullUrl = `${window.location.origin}${commercial.videoUrl}`;
    const result = await sharePulsingLogoLink(
      fullUrl,
      `${commercial.title} — ${commercial.subtitle}`,
    );
    onToast?.(
      result === 'shared'
        ? 'Shared commercial video successfully.'
        : 'Copied commercial video link & downloaded asset.',
    );
    onTrackInteraction?.(`share_commercial_${commercial.id}`, commercial.title, 1);
  };

  return (
    <div id="pulse-video-campaigns" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" />
      <section
        aria-label="BezzlePulse & Orize'n Global Master Video Campaigns"
        className="panel-watermark relative overflow-hidden rounded-3xl border border-[#2DD4BF]/50 bg-gradient-to-br from-[#031418] via-[#07242D] to-[#040D12] text-white shadow-[0_28px_72px_-24px_rgba(3,20,24,0.9)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-32 w-80 h-80 rounded-full bg-[#2DD4BF]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-[#F59E0B]/15 blur-3xl"
        />

        <div className="relative z-10 p-5 sm:p-8 lg:p-10 space-y-7">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/12 pb-5">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-teal-200">
                <OrizenGlobalLogo size="sm" jointLabel="× BezzlePulse AI" />
                <Film className="w-4 h-4 text-amber-300 shrink-0" />
                <span className="text-amber-300 uppercase tracking-wider font-extrabold">
                  Master Commercial Campaign
                </span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight text-balance">
                Official Video Commercials Hub
              </h2>

              <p className="text-xs sm:text-sm text-teal-100/85 max-w-2xl leading-relaxed">
                Watch, download, and share the official master video campaigns across Facebook, Instagram, TikTok, and global digital networks.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-mono text-teal-300/90 tabular-nums bg-black/40 px-3 py-1.5 rounded-xl border border-white/10">
                {MASTER_COMMERCIALS.length} Master Commercials Ready
              </span>
              <button
                type="button"
                onClick={onOpenOrizonPage}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-400 hover:bg-teal-300 text-[#03141F] font-bold text-xs transition-transform hover:scale-[1.02] cursor-pointer whitespace-nowrap"
              >
                Orize’n Global Hub
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Main Active Commercial Showcase & Playlist */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left: Master Video Player */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-teal-400/40 bg-black shadow-2xl group">
                <video
                  key={activeCommercial.videoUrl}
                  src={activeCommercial.videoUrl}
                  controls
                  muted={isMuted}
                  playsInline
                  preload="metadata"
                  className="w-full h-full object-contain bg-black"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onError={() => {
                    setIsPlaying(false);
                    onToast?.('Commercial stream unavailable on this device — try switching spots.');
                  }}
                />

                <div className="absolute top-3 left-3 pointer-events-none flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-black/80 backdrop-blur-md border border-teal-400/50 text-[11px] font-bold text-teal-300 shadow-md">
                    {activeCommercial.badge}
                  </span>
                  <span className="inline-flex items-center px-2 py-1 rounded-lg bg-black/75 border border-white/15 text-[10px] font-mono text-amber-200">
                    {isPlaying ? 'PLAYING' : 'TAP PLAY'}
                  </span>
                </div>
              </div>

              {/* Video Details & Action Toolbar */}
              <div className="p-4 sm:p-5 rounded-2xl border border-white/10 bg-black/40 space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <p className="text-xs font-mono text-amber-300 font-bold">
                      {activeCommercial.duration} · {activeCommercial.aspect} Master Ad
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                      {activeCommercial.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {activeCommercial.storeUrl && (
                      <a
                        href={activeCommercial.storeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#03141F] text-xs font-black transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Amaze Commerce
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => handleCopyCaption(activeCommercial)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {copiedId === activeCommercial.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-teal-300" />
                      )}
                      {copiedId === activeCommercial.id ? 'Caption Copied' : 'Copy Caption'}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleShareVideo(activeCommercial)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] text-xs font-extrabold transition-transform hover:scale-105 cursor-pointer whitespace-nowrap"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      Share &amp; Download
                    </button>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  {activeCommercial.description}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {activeCommercial.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-teal-400/15 border border-teal-400/30 text-[11px] font-medium text-teal-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Master Campaign Playlist Selection */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-teal-100/75">
                  <span className="font-semibold text-white">Master Campaign Playlist</span>
                  <span className="font-mono">{MASTER_COMMERCIALS.length} Ads</span>
                </div>

                <div className="space-y-3">
                  {MASTER_COMMERCIALS.map((commercial) => {
                    const isSelected = commercial.id === activeCommercial.id;
                    return (
                      <button
                        key={commercial.id}
                        type="button"
                        onClick={() => {
                          setActiveVideoId(commercial.id);
                          onTrackInteraction?.(`select_commercial_${commercial.id}`, commercial.title, 1);
                        }}
                        className={`group w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                          isSelected
                            ? 'bg-teal-400/20 border-teal-400 shadow-lg'
                            : 'bg-black/35 hover:bg-black/55 border-white/10'
                        }`}
                      >
                        <div className="relative w-28 aspect-video rounded-xl bg-black overflow-hidden shrink-0 border border-white/15">
                          <video
                            src={`${commercial.videoUrl}#t=0.5`}
                            muted
                            playsInline
                            preload="none"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                            <span className="w-8 h-8 rounded-full bg-teal-400 text-[#03141F] flex items-center justify-center shadow-md">
                              <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />
                            </span>
                          </span>
                        </div>

                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[10px] font-black uppercase tracking-wider text-amber-300">
                              {commercial.duration} · {commercial.aspect}
                            </span>
                            {isSelected && (
                              <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                            )}
                          </div>
                          <h4 className="font-display text-sm font-bold text-white line-clamp-1">
                            {commercial.title}
                          </h4>
                          <p className="text-xs text-white/70 line-clamp-1">
                            {commercial.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Smart Tracker V8 & Brand Note */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-950/60 to-black/80 border border-teal-500/30 flex items-center gap-4">
                <img
                  src="/assets/aistudio/IMG-20261212-WA0006_13625853.jpg"
                  alt="Smart Tracker V8 Emblem"
                  className="w-14 h-14 rounded-xl object-cover border border-teal-400/50 shadow-md shrink-0"
                />
                <div className="min-w-0 flex-1 space-y-0.5">
                  <p className="text-[11px] font-extrabold text-amber-300 uppercase tracking-wide">
                    Smart Tracker V8 Certified
                  </p>
                  <p className="text-xs text-white/90 line-clamp-1 font-medium">
                    Fully cataloged and campaigned across Facebook, Instagram, and global feeds.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
