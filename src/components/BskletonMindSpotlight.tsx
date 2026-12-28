import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Facebook,
  Flame,
  Maximize2,
  Play,
  Quote,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { HighResYtImage } from './HighResYtImage';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

interface BskletonMindSpotlightProps {
  onToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  onTriggerGlobalBlast?: () => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

const BSKLETON_MIND_SCREENSHOT = '/assets/aistudio/Screenshot_20261228-091758_761ed627.png';

const MINDSET_PILLARS = [
  {
    title: 'Kindness Is a Choice',
    detail: 'Grace and respect are deliberate strengths — never mistake composure for weakness.',
  },
  {
    title: 'Zero Double-Explaining',
    detail: '"Explain myself twice" — state your boundaries clearly once and let your standards speak.',
  },
  {
    title: 'Executive Composure',
    detail: 'Bskleton Mind AI Visuals · 3.3K Likes · 1.1K Shares · 653 Saves across Facebook Reels.',
  },
] as const;

const COMPANION_MINDSET_VIDEOS = [
  {
    youtubeId: 'Rjbfek5zsj4',
    title: 'Kindness Is Strength, Not Weakness',
    channelName: 'Life in Lines Diary',
    tag: 'COMPANION QUOTE REEL',
  },
  {
    youtubeId: '5Uh6DsucCTE',
    title: 'Kindness Is NOT Weakness — It’s Real Strength',
    channelName: 'NVN Inspire',
    tag: 'MINDSET ESSAY',
  },
  {
    youtubeId: 'DxaHjzl4bms',
    title: '5 Signs Your Kindness Is Being Mistaken for Weakness',
    channelName: 'Success InfluenceLab',
    tag: 'BOUNDARIES GUIDE',
  },
  {
    youtubeId: '2tUJzhjTQ1I',
    title: 'Kindness Is a Strength, Not a Weakness',
    channelName: 'Thunder Motivation',
    tag: 'MOTIVATIONAL SHORT',
  },
] as const;

export function BskletonMindSpotlight({
  onToast,
  onTriggerGlobalBlast,
  onTrackAnalytics,
}: BskletonMindSpotlightProps) {
  const [activeVideoIdx, setActiveVideoIdx] = useState(0);
  const [copiedQuote, setCopiedQuote] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const activeCompanion = COMPANION_MINDSET_VIDEOS[activeVideoIdx] || COMPANION_MINDSET_VIDEOS[0];

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLightboxOpen]);

  const quoteShareText =
    `"My kindness is a choice, not a weakness — I don't explain myself twice." — Bskleton Mind (Highlighted on BezzlePulse) https://bezzlepulse.tech/?item=bskleton-mind-highlight`;

  const handleCopyQuote = async () => {
    try {
      await navigator.clipboard?.writeText(quoteShareText);
      setCopiedQuote(true);
      onToast('Copied Bskleton Mind quote & link!', 'success');
      onTrackAnalytics?.('copy_bskleton_mind_quote', 'Copied Bskleton Mind Quote', 1);
      window.setTimeout(() => setCopiedQuote(false), 2200);
    } catch {
      onToast('Copy failed — please copy manually.', 'error');
    }
  };

  const handleHighlightBlast = () => {
    onTrackAnalytics?.(
      'highlight_bskleton_mind_reel',
      'Highlighted Bskleton Mind ("My kindness is a choice, not a weakness") Worldwide',
      1,
    );
    onToast(
      'Highlighting Bskleton Mind ("My kindness is a choice, not a weakness") across BezzlePulse worldwide!',
      'success',
    );
    onTriggerGlobalBlast?.();
  };

  return (
    <div id="bskleton-mind-highlight" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" edges />

      <section
        aria-labelledby="bskleton-mind-heading"
        className="modern-shell relative overflow-hidden rounded-3xl border-2 border-red-500/65 bg-gradient-to-br from-[#23060A] via-[#0B0B10] to-[#1A0D07] text-white p-5 sm:p-8 lg:p-10 shadow-[0_28px_80px_-20px_rgba(220,38,38,0.38)] space-y-7"
      >
        {/* Crimson & Gold Accent Line */}
        <div
          aria-hidden="true"
          className="h-1.5 w-full rounded-full bg-gradient-to-r from-[#DC2626] via-[#F59E0B] to-[#991B1B]"
        />

        {/* Header */}
        <header className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-white/15 pb-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-amber-300">
              <OrizenGlobalLogo size="xs" jointLabel="Highlighted Reel" href="" />
              <span aria-hidden="true" className="text-white/35">·</span>
              <span className="text-red-300">Bskleton Mind · AI Content</span>
              <span aria-hidden="true" className="text-white/35">·</span>
              <span className="text-amber-300">3.3K Likes · 1.1K Shares</span>
            </div>

            <h2
              id="bskleton-mind-heading"
              className="font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-black tracking-tight text-white leading-[1.08] [text-wrap:balance]"
            >
              Bskleton Mind Highlight —{' '}
              <span className="text-amber-300">&ldquo;My Kindness Is a Choice, Not a Weakness&rdquo;</span>
            </h2>

            <p className="text-sm sm:text-base text-rose-50/90 leading-relaxed">
              Spotlighted straight from your reel: <strong className="text-white">Bskleton Mind</strong> delivers the unfiltered executive mindset — <strong className="text-amber-300">&ldquo;Explain myself twice&rdquo;</strong> backed by <strong className="text-emerald-300">3.3K Likes · 58 Comments · 1.1K Shares · 653 Saves</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void handleCopyQuote()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              {copiedQuote ? (
                <Check className="w-3.5 h-3.5 text-emerald-300" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-amber-300" />
              )}
              <span>{copiedQuote ? 'Quote Copied' : 'Copy Quote'}</span>
            </button>

            <button
              type="button"
              onClick={handleHighlightBlast}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#DC2626] via-[#F59E0B] to-[#B91C1C] hover:brightness-110 text-white text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap transition-all"
            >
              <Zap className="w-4 h-4 fill-current shrink-0" />
              <span>Blast Highlight Worldwide</span>
            </button>
          </div>
        </header>

        {/* Main Showcase Grid */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Bskleton Mind Reel Screenshot */}
          <article className="lg:col-span-5 rounded-2xl bg-black/60 border border-red-500/45 p-4 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-bold uppercase tracking-[0.14em] text-red-300 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                <span>Bskleton Mind · Featured Reel</span>
              </span>
              <span className="font-mono text-amber-300">3.3K Likes · 653 Saves</span>
            </div>

            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label="Expand Bskleton Mind reel screenshot"
              className="relative rounded-2xl overflow-hidden bg-black border border-white/15 aspect-[9/16] max-h-[470px] w-full mx-auto cursor-pointer group block"
            >
              <img
                src={BSKLETON_MIND_SCREENSHOT}
                alt="Bskleton Mind — Red suit skeleton executive saying Explain Myself Twice — My kindness is a choice, not a weakness"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
              />
              <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/80 border border-amber-400/50 text-amber-300 text-[11px] font-bold">
                <Maximize2 className="w-3 h-3" />
                <span>Full Size</span>
              </span>
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
              <a
                href={BSKLETON_MIND_SCREENSHOT}
                download="Bskleton_Mind_Kindness_Choice_Highlight.png"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save Reel Card</span>
              </a>

              <a
                href="https://www.facebook.com/search/top?q=Bskleton%20Mind"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600/85 hover:bg-blue-600 text-white text-xs font-bold"
              >
                <Facebook className="w-3.5 h-3.5" />
                <span>Find Bskleton Mind</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </article>

          {/* Right: Highlighted Mindset Quote + Pillars + Companion Mindset Player */}
          <article className="lg:col-span-7 rounded-2xl bg-black/60 border border-amber-400/35 p-4 sm:p-5 flex flex-col justify-between gap-5">
            {/* Quote Card */}
            <div className="rounded-2xl bg-gradient-to-br from-red-950/75 via-black/70 to-amber-950/40 border border-red-400/40 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                  <Quote className="w-3.5 h-3.5 text-red-400" />
                  <span>Featured Reel Statement</span>
                </span>
                <span className="px-2 py-0.5 rounded bg-red-500/20 border border-red-400/35 text-[10px] font-bold text-red-200">
                  AI Content · Original Audio
                </span>
              </div>

              <blockquote className="font-display text-xl sm:text-2xl font-black text-white leading-snug">
                &ldquo;My kindness is a choice, not a weakness &mdash; and I don&rsquo;t explain myself twice.&rdquo;
              </blockquote>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-center font-mono">
                <div className="rounded-lg bg-black/45 border border-white/10 py-2 px-2">
                  <div className="text-sm font-black text-amber-300">3.3K</div>
                  <div className="text-[10px] text-white/60">Likes</div>
                </div>
                <div className="rounded-lg bg-black/45 border border-white/10 py-2 px-2">
                  <div className="text-sm font-black text-white">58</div>
                  <div className="text-[10px] text-white/60">Comments</div>
                </div>
                <div className="rounded-lg bg-black/45 border border-white/10 py-2 px-2">
                  <div className="text-sm font-black text-emerald-300">1.1K</div>
                  <div className="text-[10px] text-white/60">Shares</div>
                </div>
                <div className="rounded-lg bg-black/45 border border-white/10 py-2 px-2">
                  <div className="text-sm font-black text-rose-300">653</div>
                  <div className="text-[10px] text-white/60">Saves</div>
                </div>
              </div>
            </div>

            {/* 3 Mindset Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {MINDSET_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-xl bg-white/5 border border-white/10 p-3 space-y-1"
                >
                  <p className="font-display text-xs sm:text-sm font-extrabold text-amber-300 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-red-400 shrink-0" />
                    <span>{pillar.title}</span>
                  </p>
                  <p className="text-[11px] text-white/75 leading-snug">{pillar.detail}</p>
                </div>
              ))}
            </div>

            {/* Companion Mindset Reels Player */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold uppercase tracking-[0.14em] text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-red-400" />
                  <span>{activeCompanion.tag} · {activeCompanion.title}</span>
                </span>
                <span className="text-white/60">
                  Channel: <strong className="text-white">{activeCompanion.channelName}</strong>
                </span>
              </div>

              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl">
                <iframe
                  key={activeCompanion.youtubeId}
                  src={`https://www.youtube.com/embed/${activeCompanion.youtubeId}?rel=0&modestbranding=1`}
                  title={activeCompanion.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {COMPANION_MINDSET_VIDEOS.map((vid, idx) => {
                  const selected = idx === activeVideoIdx;
                  return (
                    <button
                      key={vid.youtubeId}
                      type="button"
                      onClick={() => setActiveVideoIdx(idx)}
                      className={`rounded-xl p-2 border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                        selected
                          ? 'bg-red-500/20 border-red-400 text-white'
                          : 'bg-white/5 border-white/10 hover:bg-white/12 text-white/80'
                      }`}
                    >
                      <div className="w-12 h-9 rounded-lg overflow-hidden shrink-0 bg-black">
                        <HighResYtImage
                          src={`https://i.ytimg.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                          alt={vid.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold leading-tight line-clamp-1 text-white">
                          {vid.title}
                        </p>
                        <p className="text-[10px] text-amber-300 truncate">{vid.channelName}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end">
                <a
                  href={`https://www.youtube.com/watch?v=${activeCompanion.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Open on YouTube</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Share Footer */}
        <div className="relative z-10 rounded-2xl bg-black/45 border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-rose-100/90">
            Share <strong className="text-white">Bskleton Mind — &ldquo;My Kindness Is a Choice, Not a Weakness&rdquo;</strong> worldwide on BezzlePulse
          </div>
          <UniversalShareBar
            title='Bskleton Mind — "My Kindness Is a Choice, Not a Weakness"'
            url="https://bezzlepulse.tech/?item=bskleton-mind-highlight"
            text='Highlighted on BezzlePulse: "My kindness is a choice, not a weakness — explain myself twice." — Bskleton Mind'
            imageUrl={BSKLETON_MIND_SCREENSHOT}
            targetId="bskleton-mind-highlight"
            variant="compact-dark"
            showPulseLogoBtn
            onToast={onToast}
          />
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Bskleton Mind Featured Reel"
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full rounded-3xl bg-[#16070A] border border-red-400/50 p-4 space-y-4 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="font-display text-lg font-extrabold text-white">
                  Bskleton Mind — Highlighted Reel
                </h4>
                <p className="text-xs text-amber-300">
                  &ldquo;My kindness is a choice, not a weakness — explain myself twice&rdquo;
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close expanded view"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden bg-black border border-white/15 max-h-[72vh] flex items-center justify-center">
              <img
                src={BSKLETON_MIND_SCREENSHOT}
                alt="Bskleton Mind — My kindness is a choice, not a weakness"
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <a
                href={BSKLETON_MIND_SCREENSHOT}
                download="Bskleton_Mind_Kindness_Choice_Highlight.png"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save Reel Card</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setIsLightboxOpen(false);
                  handleHighlightBlast();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-black cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5 fill-current" />
                <span>Blast Worldwide</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
