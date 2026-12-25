import { useState } from 'react';
import {
  ArrowUpRight,
  Disc3,
  Download,
  ExternalLink,
  Flame,
  Mic2,
  Music2,
  Pause,
  Play,
  Share2,
  ShieldCheck,
  Sparkles,
  Video,
  Zap,
} from 'lucide-react';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

interface SpvzoTrapaneurBillboardProps {
  onToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  onNavigateTab: (tab: any) => void;
  onOpenDistribution: () => void;
}

export function SpvzoTrapaneurBillboard({
  onToast,
  onNavigateTab,
  onOpenDistribution,
}: SpvzoTrapaneurBillboardProps) {
  const [activeVideoIdx, setActiveVideoIdx] = useState<0 | 1>(0);

  const SPVZO_VIDEOS = [
    {
      id: 'wicked-and-bad-av',
      title: 'WICKED AND BAD (Dem Know Wi Sick) — Official Audio Visual',
      label: 'Wicked And Bad (Audio Visual)',
      src: '/assets/aistudio/VID-20261225-WA0119_1__9097abfb.mp4',
      downloadName: 'Spvzo_Trapaneur_Wicked_And_Bad_AudioVisual.mp4',
    },
    {
      id: 'wicked-and-bad-drop',
      title: 'WICKED AND BAD — Christmas Premiere Visual',
      label: 'Christmas Drop Visual',
      src: '/assets/aistudio/VID-20261225-WA0113_2fdd09be.mp4',
      downloadName: 'Spvzo_Trapaneur_Wicked_And_Bad.mp4',
    },
  ] as const;

  const activeVideo = SPVZO_VIDEOS[activeVideoIdx];

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-5xl mx-auto py-6 px-3 sm:px-6">
      {/* Top Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#1a050d] via-[#260714] to-[#0a0205] p-6 sm:p-10 text-white border-2 border-[#ff2d55] shadow-[0_20px_60px_-15px_rgba(255,45,85,0.35)]">
        <TropicalLeafCorners variant="dark" size="lg" edges />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-[#ff2d55] text-xs font-black uppercase tracking-wider">
              <Flame className="w-4 h-4 text-[#ff2d55] fill-[#ff2d55]" />
              <span>Christmas Release · 25 December 2026 · Prod. By DJ Fresh Air</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white uppercase">
              SPVZO x TRAPANEUR <span className="text-[#ff2d55]">WICKED AND BAD</span>
            </h1>
            <p className="text-xs sm:text-sm text-gray-300 max-w-2xl leading-relaxed">
              &ldquo;Dem Know Wi Sick&rdquo; OUT NOW! Produced by DJ Fresh Air — official Christmas anthem blowing up globally on OG Radio and BezzlePulse Viral Billboards.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenDistribution}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#ff2d55] to-[#f5c542] hover:brightness-110 text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-[0_0_25px_rgba(255,45,85,0.5)] cursor-pointer active:scale-98 transition-all"
            >
              💓 85/15 Distribute This Track
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('freshair')}
              className="px-5 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-amber-300 transition-colors cursor-pointer"
            >
              🔥 DJ Fresh Air Studio
            </button>
          </div>
        </div>
      </div>

      {/* Video Feature & Player Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left: Video Showcase */}
        <div className="lg:col-span-6 rounded-3xl bg-black border-2 border-[#ff2d55]/60 overflow-hidden shadow-2xl relative group">
          <div className="p-3 bg-[#120408] border-b border-white/10 flex flex-wrap items-center gap-2">
            {SPVZO_VIDEOS.map((vid, idx) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => setActiveVideoIdx(idx as 0 | 1)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  activeVideoIdx === idx
                    ? 'bg-[#ff2d55] text-white'
                    : 'bg-white/10 text-gray-300 hover:text-white'
                }`}
              >
                {vid.label}
              </button>
            ))}
          </div>
          <div className="aspect-[9/16] w-full relative bg-[#070707] flex items-center justify-center">
            <video
              key={activeVideo.src}
              src={activeVideo.src}
              controls
              playsInline
              preload="metadata"
              className="w-full h-full object-contain bg-black"
            />
          </div>
        </div>

        {/* Right: Release Details & Actions */}
        <div className="lg:col-span-6 rounded-3xl bg-[#111] border border-gray-800 p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#ff2d55]">
              BEZZLEPULSE EXCLUSIVE PREMIERE
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white">
              {activeVideo.title}
            </h2>
            <p className="text-xs text-gray-400">
              Starring <b className="text-white">SPVZO</b> &amp; <b className="text-white">TRAPANEUR</b>. Produced by <b className="text-amber-400">DJ Fresh Air</b>.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#1a1a1a] border border-gray-800 space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Release Date:</span>
              <span className="font-bold text-white">December 25, 2026</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Genre:</span>
              <span className="font-bold text-amber-400">Dancehall / Christmas Anthem</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Label / Publisher:</span>
              <span className="font-bold text-emerald-400">BEZZLE BEZZLE ENT. &amp; Orize’n Global</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400">Network URL:</span>
              <a
                href="https://bezzlepulse.tech/?tab=freshair"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-teal-300 hover:underline flex items-center gap-1"
              >
                <span>bezzlepulse.tech/?tab=freshair</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={activeVideo.src}
              download={activeVideo.downloadName}
              className="py-3 px-4 rounded-2xl bg-[#ff2d55] hover:bg-[#e0264b] text-white font-black text-xs uppercase tracking-wider text-center transition-all shadow-md flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download MP4
            </a>
            <button
              type="button"
              onClick={() => {
                onToast('Blasting Spvzo x Trapaneur Wicked And Bad worldwide across BezzlePulse network!', 'success');
              }}
              className="py-3 px-4 rounded-2xl bg-amber-400 hover:bg-amber-300 text-black font-black text-xs uppercase tracking-wider text-center transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-black" />
              Blast Worldwide
            </button>
          </div>
        </div>
      </div>

      {/* Universal Share Bar */}
      <UniversalShareBar
        title="SPVZO x Trapaneur — WICKED AND BAD (Christmas Release)"
        targetId="spvzo-wicked-and-bad"
        variant="dark"
        showPulseLogoBtn
        onToast={onToast}
      />
    </div>
  );
}
