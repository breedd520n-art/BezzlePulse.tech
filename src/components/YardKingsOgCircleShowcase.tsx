import { useState } from 'react';
import { Download, Flame, Maximize2, Mic2, Sparkles, Tv, X, Zap } from 'lucide-react';
import type { NavTab } from '../types';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

export const YARD_KINGS_CARTOON_BISHMEEZY = '/assets/aistudio/IMG-20261224-WA0023_d9edf9b4.jpg';
export const OG_CIRCLE_SPACE_BANNER = '/assets/aistudio/IMG-20261223-WA0024_880c6f72.jpg';
export const YARD_KINGS_MONSTER_YEARS_POSTER = '/assets/aistudio/IMG-20261223-WA0023_e7d73ba4.jpg';
export const YARD_KINGS_FRESH_AIR_POSTER = '/assets/aistudio/IMG-20261223-WA0022_068a758d.jpg';

interface YardKingsOgCircleShowcaseProps {
  onSelectTab: (tab: NavTab) => void;
  onTriggerGlobalBlast: () => void;
  onToast: (msg: string) => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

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

  const handleBlastEverywhere = () => {
    onTrackAnalytics?.(
      'blast_og_circle_yard_kings',
      'Blasted OG Circle .Space & Yard Kings Worldwide',
      1,
    );
    onToast(
      '🚀 Blasting Yard Kings Cartoon Feature, OG Circle & Bishmeezy across all 194 countries!',
    );
    onTriggerGlobalBlast();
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
          {/* FEATURED CARTOON SPOTLIGHT — BISHMEEZY IN CARTOON FORM */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center border-b border-white/12 pb-7">
            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    title: 'Bishmeezy in Cartoon Form — Yard Kings Special Feature',
                    subtitle: '“Hmm… Crime stop, build up peace, from di lane to overseas…” · ARU & Trapaneur',
                    imageUrl: YARD_KINGS_CARTOON_BISHMEEZY,
                    downloadName: 'Bishmeezy-Yard-Kings-Cartoon.jpg',
                  })
                }
                className="group relative block w-full aspect-[4/3] rounded-2xl overflow-hidden bg-black border-2 border-[#f5c542]/60 shadow-[0_18px_48px_-12px_rgba(245,197,66,0.4)] cursor-pointer text-left"
              >
                <img
                  src={YARD_KINGS_CARTOON_BISHMEEZY}
                  alt="Bishmeezy in Cartoon Form — Yard Kings"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-black/80 border border-[#f5c542]/50 text-xs font-black text-[#f5c542]">
                  <Maximize2 className="w-3.5 h-3.5" />
                  Expand Cartoon
                </span>
              </button>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f5c542]">
                  Featured Spotlight · Yard Kings Animated Special
                </p>
                <h2
                  id="yard-kings-og-circle-heading"
                  className="font-display text-2xl sm:text-4xl font-black text-white tracking-tight leading-[1.08] text-balance"
                >
                  Bishmeezy in a <span className="text-[#f5c542]">Cartoon</span> Now! 👑
                </h2>
                <p className="text-xs sm:text-sm text-sky-100/85 leading-relaxed">
                  <strong className="text-white">“Hmm… Crime stop, build up peace, from di lane to overseas…”</strong> — Bishmeezy steps into the Yard Kings animated universe with ARU and Trapaneur, building peace and linking worldwide.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleBlastEverywhere}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#ff4d00] via-[#f59e0b] to-[#f5c542] text-[#08120c] text-xs sm:text-sm font-black shadow-[0_8px_28px_rgba(245,158,11,0.45)] hover:brightness-105 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
                >
                  <Zap className="w-4 h-4 fill-[#08120c]" />
                  <span>Blast Cartoon Worldwide</span>
                </button>

                <button
                  type="button"
                  key="open-tv-btn"
                  onClick={() => {
                    onSelectTab('tv');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/50 text-sky-100 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Tv className="w-4 h-4 text-sky-300" />
                  <span>Watch on BezzleTV</span>
                </button>
              </div>
            </div>
          </div>

          {/* Additional Artwork Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {[
              {
                id: 'og-circle-space',
                title: 'OG Circle .Space',
                subtitle: 'An OG Circle Original Series',
                imageUrl: OG_CIRCLE_SPACE_BANNER,
                downloadName: 'OG-Circle-Space.jpg',
                targetTab: 'tv' as NavTab,
                ctaLabel: 'Watch Series',
              },
              {
                id: 'yard-kings-monster-years',
                title: 'The Monster Years',
                subtitle: 'Ringo Kid · Trapaneur · Fatted',
                imageUrl: YARD_KINGS_MONSTER_YEARS_POSTER,
                downloadName: 'Yard-Kings-Monster-Years.jpg',
                targetTab: 'artists' as NavTab,
                ctaLabel: 'Open Artists',
              },
              {
                id: 'yard-kings-fresh-air',
                title: 'DJ Fresh Air Persona',
                subtitle: 'Sound System & Owna Gun Producer',
                imageUrl: YARD_KINGS_FRESH_AIR_POSTER,
                downloadName: 'DJ-Fresh-Air-Cartoon.jpg',
                targetTab: 'freshair' as NavTab,
                ctaLabel: 'Fresh Air Studio',
              },
            ].map((art) => (
              <div
                key={art.id}
                className="rounded-2xl overflow-hidden bg-[#06131f]/90 border border-white/15 hover:border-[#f5c542]/70 flex flex-col h-full shadow-lg"
              >
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      title: art.title,
                      subtitle: art.subtitle,
                      imageUrl: art.imageUrl,
                      downloadName: art.downloadName,
                    })
                  }
                  className="group relative block w-full aspect-[4/5] bg-black overflow-hidden cursor-pointer border-b border-white/10"
                >
                  <img
                    src={art.imageUrl}
                    alt={art.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/80 border border-white/20 text-[11px] font-bold text-amber-300">
                    <Maximize2 className="w-3 h-3" />
                    View
                  </span>
                </button>
                <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                      {art.subtitle}
                    </p>
                    <h3 className="text-base font-extrabold text-white">{art.title}</h3>
                  </div>
                  <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      key={`btn-${art.id}`}
                      onClick={() => {
                        onSelectTab(art.targetTab);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-3 py-1.5 rounded-xl bg-[#f5c542] text-[#06131f] text-xs font-black cursor-pointer"
                    >
                      {art.ctaLabel}
                    </button>
                    <a
                      href={art.imageUrl}
                      download={art.downloadName}
                      onClick={() => onToast(`Downloading ${art.title}...`)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold"
                    >
                      <Download className="w-3.5 h-3.5 text-emerald-300" />
                      Save
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Worldwide Share Strip */}
          <div className="pt-2 border-t border-white/10">
            <UniversalShareBar
              title="Bishmeezy in a Cartoon Now! — Yard Kings & OG Circle"
              text="Check out Bishmeezy in cartoon form ('Crime stop, build up peace...') on BezzlePulse!"
              imageUrl={`https://bezzlepulse.tech${YARD_KINGS_CARTOON_BISHMEEZY}`}
              targetId="yard-kings-og-circle"
              variant="dark"
              label="Share Bishmeezy Cartoon Everywhere"
              showPulseLogoBtn
              onToast={onToast}
            />
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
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
              key="close-lightbox-btn"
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
                  Save Image
                </a>
                <button
                  type="button"
                  key="blast-lightbox-btn"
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
