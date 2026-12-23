import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Flame,
  Maximize2,
  Mic2,
  Sparkles,
  Tv,
  X,
  Zap,
} from 'lucide-react';
import type { NavTab } from '../types';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

export const OG_CIRCLE_SPACE_BANNER = '/assets/aistudio/IMG-20261223-WA0024_880c6f72.jpg';
export const YARD_KINGS_MONSTER_YEARS_POSTER = '/assets/aistudio/IMG-20261223-WA0023_e7d73ba4.jpg';
export const YARD_KINGS_FRESH_AIR_POSTER = '/assets/aistudio/IMG-20261223-WA0022_068a758d.jpg';

interface YardKingsOgCircleShowcaseProps {
  onSelectTab: (tab: NavTab) => void;
  onTriggerGlobalBlast: () => void;
  onToast: (msg: string) => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

interface GalleryPoster {
  id: string;
  title: string;
  subtitle: string;
  caption: string;
  imageUrl: string;
  downloadName: string;
  ctaLabel: string;
  targetTab: NavTab;
}

const YARD_KINGS_POSTERS: GalleryPoster[] = [
  {
    id: 'yard-kings-monster-years',
    title: 'Yard Kings: The Monster Years',
    subtitle: 'Ringo Kid · Trapaneur · Fatted · An Aruengo Original',
    caption:
      'Straight out of Kingston Yard — the animated series uniting Trapaneur, Ringo Kid (Monster Twins), and Fatted on the world stage.',
    imageUrl: YARD_KINGS_MONSTER_YEARS_POSTER,
    downloadName: 'Yard-Kings-The-Monster-Years-Aruengo-Original.jpg',
    ctaLabel: 'Open Artists & Roster',
    targetTab: 'artists',
  },
  {
    id: 'yard-kings-dj-fresh-air',
    title: 'Yard Kings: DJ Fresh Air',
    subtitle: 'Cartoon Persona · Calm · Burnt Rice · Sheepish Grin',
    caption:
      'Official animated character sheet for DJ Fresh Air — sound system selector, Owna Gun Riddim producer, and Kingston yard legend.',
    imageUrl: YARD_KINGS_FRESH_AIR_POSTER,
    downloadName: 'Yard-Kings-DJ-Fresh-Air-Cartoon-Persona.jpg',
    ctaLabel: 'Enter DJ Fresh Air Studio',
    targetTab: 'freshair',
  },
];

export function YardKingsOgCircleShowcase({
  onSelectTab,
  onTriggerGlobalBlast,
  onToast,
  onTrackAnalytics,
}: YardKingsOgCircleShowcaseProps) {
  const [lightbox, setLightbox] = useState<{
    title: string;
    subtitle: string;
    imageUrl: string;
    downloadName: string;
  } | null>(null);
  const [copiedBlastPost, setCopiedBlastPost] = useState(false);

  const launchCopy = `🔥 WORLD PREMIERE: OG CIRCLE .SPACE × YARD KINGS: THE MONSTER YEARS!
An OG Circle & Aruengo Original Series featuring Ringo Kid, Trapaneur, Fatted & DJ Fresh Air.

Stream, Share & Earn BP / USDC on BezzlePulse 👉 https://bezzlepulse.tech/?ref=BezzlePulse&item=yard-kings-og-circle`;

  const handleBlastEverywhere = () => {
    onTrackAnalytics?.(
      'blast_og_circle_yard_kings',
      'Blasted OG Circle .Space & Yard Kings Worldwide',
      1,
    );
    onToast(
      '🚀 Blasting OG Circle .Space, Yard Kings: The Monster Years & DJ Fresh Air across all 194 countries!',
    );
    onTriggerGlobalBlast();
  };

  const handleCopyLaunchPost = async () => {
    try {
      await navigator.clipboard?.writeText(launchCopy);
      setCopiedBlastPost(true);
      onToast('Copied OG Circle .Space × Yard Kings global launch post!');
      onTrackAnalytics?.('copy_yard_kings_post', 'Copied Yard Kings Global Post', 1);
      window.setTimeout(() => setCopiedBlastPost(false), 2400);
    } catch {
      onToast('https://bezzlepulse.tech/?ref=BezzlePulse&item=yard-kings-og-circle');
    }
  };

  return (
    <div id="yard-kings-og-circle" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" edges />

      <section
        aria-labelledby="yard-kings-og-circle-heading"
        className="relative overflow-hidden rounded-3xl border-2 border-[#f5c542]/75 bg-gradient-to-br from-[#030b1a] via-[#061826] to-[#081b12] text-white p-5 sm:p-8 lg:p-10 shadow-[0_28px_80px_-20px_rgba(37,99,235,0.45)]"
      >
        {/* Subtle Ambient Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-24 w-80 h-80 rounded-full bg-sky-500/18 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -right-24 w-80 h-80 rounded-full bg-amber-400/15 blur-3xl"
        />

        <div className="relative z-10 space-y-7">
          {/* Top Premiere Row: OG CIRCLE .SPACE Widescreen + Impact Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border-b border-white/12 pb-7">
            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    title: 'OG CIRCLE .SPACE',
                    subtitle: 'An OG Circle Original Series',
                    imageUrl: OG_CIRCLE_SPACE_BANNER,
                    downloadName: 'OG-Circle-Space-Original-Series.jpg',
                  })
                }
                className="group relative block w-full aspect-video rounded-2xl overflow-hidden bg-black border-2 border-sky-400/50 shadow-[0_18px_48px_-12px_rgba(56,189,248,0.4)] cursor-pointer text-left"
              >
                <img
                  src={OG_CIRCLE_SPACE_BANNER}
                  alt="OG Circle .Space — An OG Circle Original Series"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                />
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/75 border border-white/20 text-[11px] font-bold text-white">
                  <Maximize2 className="w-3 h-3 text-[#f5c542]" />
                  Expand
                </span>
              </button>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-300">
                  World Premiere · OG Circle Original × Aruengo Original
                </p>
                <h2
                  id="yard-kings-og-circle-heading"
                  className="font-display text-2xl sm:text-4xl font-black text-white tracking-tight leading-[1.08] text-balance"
                >
                  OG Circle <span className="text-sky-400">.Space</span>{' '}
                  <span className="text-[#f5c542]">× Yard Kings</span>
                </h2>
                <p className="text-xs sm:text-sm text-sky-100/85 leading-relaxed">
                  Presenting <strong className="text-white">Yard Kings: The Monster Years</strong> starring{' '}
                  <strong className="text-[#f5c542]">Ringo Kid</strong>,{' '}
                  <strong className="text-[#f5c542]">Trapaneur</strong>,{' '}
                  <strong className="text-[#f5c542]">Fatted</strong>, and the official cartoon persona of{' '}
                  <strong className="text-emerald-300">DJ Fresh Air</strong>.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleBlastEverywhere}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#ff4d00] via-[#f59e0b] to-[#f5c542] text-[#08120c] text-xs sm:text-sm font-black shadow-[0_8px_28px_rgba(245,158,11,0.45)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                >
                  <Zap className="w-4 h-4 fill-[#08120c]" />
                  Blast Everything Everywhere
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSelectTab('tv');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/50 text-sky-100 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Tv className="w-4 h-4 text-sky-300" />
                  Watch on BezzleTV
                </button>

                <button
                  type="button"
                  onClick={() => void handleCopyLaunchPost()}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedBlastPost ? (
                    <Check className="w-4 h-4 text-emerald-300" />
                  ) : (
                    <Copy className="w-4 h-4 text-[#f5c542]" />
                  )}
                  {copiedBlastPost ? 'Copied Post!' : 'Copy Launch Post'}
                </button>
              </div>
            </div>
          </div>

          {/* Concept Art Posters Grid: Yard Kings Monster Years + DJ Fresh Air Cartoon Persona */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {YARD_KINGS_POSTERS.map((poster) => (
              <article
                key={poster.id}
                className="rounded-2xl overflow-hidden bg-[#06131f]/90 border border-white/15 hover:border-[#f5c542]/70 flex flex-col h-full transition-colors shadow-xl"
              >
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      title: poster.title,
                      subtitle: poster.subtitle,
                      imageUrl: poster.imageUrl,
                      downloadName: poster.downloadName,
                    })
                  }
                  className="group relative block w-full bg-[#040c14] border-b border-white/10 overflow-hidden cursor-pointer"
                >
                  <div className="aspect-[4/5] w-full overflow-hidden flex items-center justify-center bg-black">
                    <img
                      src={poster.imageUrl}
                      alt={`${poster.title} — ${poster.subtitle}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/80 border border-[#f5c542]/45 text-[11px] font-bold text-[#f5c542]">
                    <Maximize2 className="w-3 h-3" />
                    Full Poster
                  </span>
                </button>

                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                      {poster.subtitle}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white leading-tight">
                      {poster.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-sky-100/80 leading-relaxed">
                      {poster.caption}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectTab(poster.targetTab);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#f5c542] hover:brightness-105 text-[#061812] text-xs font-black cursor-pointer whitespace-nowrap"
                    >
                      {poster.targetTab === 'freshair' ? (
                        <Flame className="w-3.5 h-3.5 fill-[#061812]" />
                      ) : (
                        <Mic2 className="w-3.5 h-3.5" />
                      )}
                      {poster.ctaLabel}
                    </button>

                    <div className="flex items-center gap-2">
                      <a
                        href={poster.imageUrl}
                        download={poster.downloadName}
                        onClick={() => onToast(`Downloading ${poster.title} poster...`)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5 text-emerald-300" />
                        Save Art
                      </a>
                      <button
                        type="button"
                        onClick={handleBlastEverywhere}
                        className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl bg-rose-600/85 hover:bg-rose-500 text-white text-xs font-black cursor-pointer whitespace-nowrap"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        Blast
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Worldwide Share Strip */}
          <div className="pt-2 border-t border-white/10">
            <UniversalShareBar
              title="OG Circle .Space × Yard Kings: The Monster Years — An Aruengo Original Series"
              text="Check out OG Circle .Space, Yard Kings: The Monster Years (Ringo Kid, Trapaneur, Fatted), and DJ Fresh Air on BezzlePulse!"
              imageUrl={`https://bezzlepulse.tech${YARD_KINGS_MONSTER_YEARS_POSTER}`}
              targetId="yard-kings-og-circle"
              variant="dark"
              label="Blast & Share OG Circle × Yard Kings Everywhere"
              showPulseLogoBtn
              onToast={onToast}
              onShare={(platform) =>
                onTrackAnalytics?.('share_yard_kings', `Shared Yard Kings on ${platform}`, 1)
              }
            />
          </div>
        </div>
      </section>

      {/* Full-View Poster Lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightbox(null);
          }}
          className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="relative max-w-2xl w-full rounded-3xl overflow-hidden bg-[#06131f] border-2 border-[#f5c542] shadow-2xl">
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label="Close artwork preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-black/80 hover:bg-black text-white border border-white/25 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="max-h-[78vh] bg-black flex items-center justify-center overflow-auto">
              <img
                src={lightbox.imageUrl}
                alt={lightbox.title}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="p-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
              <div>
                <h4 className="text-base font-black text-white">{lightbox.title}</h4>
                <p className="text-xs text-amber-200">{lightbox.subtitle}</p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={lightbox.imageUrl}
                  download={lightbox.downloadName}
                  onClick={() => onToast(`Downloading ${lightbox.title}...`)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold"
                >
                  <Download className="w-3.5 h-3.5 text-emerald-300" />
                  Save Poster
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setLightbox(null);
                    handleBlastEverywhere();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#f5c542] text-[#06131f] text-xs font-black cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 fill-[#06131f]" />
                  Blast Worldwide
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
