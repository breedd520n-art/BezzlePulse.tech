import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, Image as ImageIcon, Sparkles, X, ZoomIn } from 'lucide-react';

export interface GemiPulseArtwork {
  id: string;
  title: string;
  subtitle: string;
  filename: string;
  src: string;
  description: string;
  badge: string;
}

export const GEMIPULSE_ARTWORKS: GemiPulseArtwork[] = [
  {
    id: 'gemipulse-girl-cartoon',
    title: 'GemiPulse — Crystal Girl Cartoon DJ',
    subtitle: 'Official AI Host & Turntable Resident',
    filename: 'GemiPulse-Girl-Cartoon-DJ.jpg',
    src: '/assets/gemipulse/gemipulse_girl_cartoon.jpg',
    badge: 'Requested Cartoon Pic · Official Host',
    description:
      'GemiPulse in full crystal diamond cartoon form, rocking headphones and spinning turquoise rhythms at the BezzlePulse festival deck.',
  },
  {
    id: 'jimmy-gemipulse-robot',
    title: 'Jimmy GemiPulse — Gem Beats Robot Cartoon DJ',
    subtitle: 'Robotic Sound System Companion',
    filename: 'Jimmy-GemiPulse-Robot-Cartoon-DJ.jpg',
    src: '/assets/gemipulse/jimmy_gemipulse_cartoon.jpg',
    badge: 'Robot Cartoon Edition',
    description:
      'The friendly diamond robot DJ companion dropping turquoise tunes on Beat Mixer 5000 with neon frequency equalizer beams.',
  },
  {
    id: 'bezzlepulse-neon-stage',
    title: 'BezzlePulse — Neon Pulse Soundstage',
    subtitle: 'Main Stage Live Experience',
    filename: 'BezzlePulse-Neon-Pulse-Soundstage.jpg',
    src: '/assets/gemipulse/gemipulse_neon_stage.jpg',
    badge: 'Sound System Stage',
    description:
      'Tropical palms and Funktion-One stacks framing the glowing neon emblem and live selector booth.',
  },
];

interface GemiPulseGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export function GemiPulseGalleryModal({
  isOpen,
  onClose,
  onToast,
}: GemiPulseGalleryModalProps) {
  const [selectedArt, setSelectedArt] = useState<GemiPulseArtwork | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopyLink = (art: GemiPulseArtwork) => {
    const fullUrl = `${window.location.origin}${art.src}`;
    navigator.clipboard?.writeText(fullUrl).then(
      () => {
        setCopiedId(art.id);
        onToast(`Copied direct link for "${art.title}"!`, 'success');
        setTimeout(() => setCopiedId(null), 2500);
      },
      () => {
        onToast(`Image link: ${fullUrl}`, 'info');
      },
    );
  };

  const handleDirectDownload = (art: GemiPulseArtwork) => {
    const link = document.createElement('a');
    link.href = art.src;
    link.download = art.filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    onToast(`Downloading "${art.title}" in HD!`, 'success');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl max-h-[92vh] flex flex-col rounded-3xl bg-[#061815] border-2 border-[#00F5D4]/40 shadow-[0_20px_70px_rgba(0,245,212,0.25)] text-white overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#031310] border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#00F5D4]/15 border border-[#00F5D4]/40 flex items-center justify-center text-[#00F5D4] shrink-0">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
                <span>GemiPulse Official Cartoon Art Gallery</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-300 text-[10px] font-bold border border-amber-400/40">
                  <Sparkles className="w-3 h-3" />
                  HD Downloads Ready
                </span>
              </h2>
              <p className="text-[11px] text-emerald-200/75">
                Download the official GemiPulse cartoon DJ illustrations in full high resolution
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-colors"
            aria-label="Close Gallery"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {GEMIPULSE_ARTWORKS.map((art) => (
              <div
                key={art.id}
                className="group rounded-2xl overflow-hidden bg-[#0a231f] border border-white/12 hover:border-[#00F5D4]/60 transition-all flex flex-col shadow-lg"
              >
                {/* Image Frame */}
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-black/60">
                  <img
                    src={art.src}
                    alt={art.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-2.5 left-2.5">
                    <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-sm text-[#00F5D4] text-[10px] font-black uppercase tracking-wider border border-[#00F5D4]/40">
                      {art.badge}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedArt(art)}
                    className="absolute bottom-2.5 right-2.5 p-2 rounded-xl bg-black/75 hover:bg-black text-white text-xs font-bold border border-white/20 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer flex items-center gap-1 shadow-md"
                    title="Zoom in full size"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>Expand</span>
                  </button>
                </div>

                {/* Details & Actions */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1">
                    <h3 className="text-sm font-extrabold text-white group-hover:text-[#00F5D4] transition-colors">
                      {art.title}
                    </h3>
                    <p className="text-[11px] font-semibold text-amber-300">
                      {art.subtitle}
                    </p>
                    <p className="text-xs text-white/70 leading-relaxed pt-1">
                      {art.description}
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-2">
                    <a
                      href={art.src}
                      download={art.filename}
                      onClick={() => onToast(`Downloading ${art.title}!`, 'success')}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#00F5D4] to-emerald-400 hover:brightness-110 text-[#04140e] text-xs font-black tracking-wide cursor-pointer shadow-md transition-transform active:scale-98"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download HD ({art.filename.endsWith('.jpg') ? 'JPG' : 'PNG'})</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyLink(art)}
                      className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/15 cursor-pointer transition-colors"
                      title="Copy Direct Link"
                    >
                      {copiedId === art.id ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-[#031310] border border-[#00F5D4]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-emerald-300">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>
                All artwork is hosted natively in <strong>/public/assets/gemipulse/</strong> for fast, reliable direct downloads.
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                GEMIPULSE_ARTWORKS.forEach((art, i) => {
                  setTimeout(() => handleDirectDownload(art), i * 300);
                });
              }}
              className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold cursor-pointer shrink-0 transition-colors"
            >
              ⬇️ Download All 3 Pics
            </button>
          </div>
        </div>
      </div>

      {/* Full-screen Lightbox when an image is zoomed */}
      {selectedArt && (
        <div
          className="fixed inset-0 z-60 bg-black/95 flex flex-col items-center justify-center p-4 animate-in fade-in"
          onClick={() => setSelectedArt(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedArt(null)}
            className="absolute top-4 right-4 p-3 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
            aria-label="Close Zoom"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={selectedArt.src}
            alt={selectedArt.title}
            className="max-w-[95vw] max-h-[82vh] object-contain rounded-2xl shadow-2xl border border-white/20"
          />
          <div
            className="mt-4 flex items-center gap-3 bg-[#0a231f]/90 px-5 py-3 rounded-2xl border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-sm font-black text-white">{selectedArt.title}</span>
            <a
              href={selectedArt.src}
              download={selectedArt.filename}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#00F5D4] text-[#04140e] text-xs font-black hover:brightness-110"
            >
              <Download className="w-4 h-4" />
              Download Full HD
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
