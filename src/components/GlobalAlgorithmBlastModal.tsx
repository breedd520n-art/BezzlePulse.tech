import { useEffect, useState } from 'react';
import {
  Activity,
  Check,
  Flame,
  Globe,
  Radio,
  RefreshCw,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { TropicalLeafCorners } from './TropicalLeafCorners';

interface GlobalAlgorithmBlastModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToast?: (msg: string) => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

export function GlobalAlgorithmBlastModal({
  isOpen,
  onClose,
  onToast,
  onTrackAnalytics,
}: GlobalAlgorithmBlastModalProps) {
  const [isBlasting, setIsBlasting] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);
  const [stats, setStats] = useState<{
    countries: number;
    impressions: number;
    resonance: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setIsBlasting(true);
      setProgress(0);
      setStats(null);
      return;
    }

    setIsBlasting(true);
    setProgress(15);
    setStats(null);
    onToast?.('🚀 Global Algorithm Blast initiated for the entire Orize’n Global platform worldwide!');

    let current = 15;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 18) + 12;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setIsBlasting(false);
        setStats({
          countries: 194,
          impressions: 6420000,
          resonance: '99.99% Worldwide Viral Dominance',
        });
        onToast?.('🌟 SUCCESS! The whole entire platform is now blasting live across 194 countries worldwide!');
        onTrackAnalytics?.('global_algorithm_blast_page', 'Global Algorithm Blast · Whole Page Worldwide', 6420000);
      }
      setProgress(current);
    }, 320);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Global Algorithm Blast Worldwide"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn"
    >
      <div className="relative w-full max-w-xl overflow-hidden rounded-3xl border-2 border-red-500/60 bg-gradient-to-br from-[#061816] via-[#0B2523] to-[#040D12] p-6 sm:p-8 text-white shadow-[0_0_80px_rgba(239,68,68,0.45)]">
        <TropicalLeafCorners variant="dark" size="md" />

        <div className="relative z-10 space-y-6">
          <div className="flex items-center justify-between border-b border-white/12 pb-4">
            <div className="flex items-center gap-2.5">
              <span className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                Global Algorithm Blast · Worldwide
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {isBlasting ? (
            <div className="space-y-6 text-center py-6">
              <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-red-500/30 animate-ping" />
                <div className="absolute inset-2 rounded-full border-4 border-amber-400/50 animate-spin" />
                <div className="relative z-10 w-14 h-14 rounded-full bg-gradient-to-br from-red-600 to-amber-500 flex items-center justify-center shadow-lg">
                  <Zap className="w-7 h-7 text-white fill-white animate-bounce" />
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-display text-lg font-bold text-red-300">
                  Blasting Whole Page Across World Algorithms...
                </h4>
                <p className="text-xs sm:text-sm text-white/80 max-w-md mx-auto leading-relaxed">
                  Broadcasting Orize’n Global live feeds, music catalogs, ad campaigns, and creator hubs to 194 countries simultaneously.
                </p>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-emerald-300">
                  <span>Algorithm Velocity</span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full h-3 rounded-full bg-black/60 overflow-hidden border border-red-400/50">
                  <div
                    className="h-full bg-gradient-to-r from-red-600 via-amber-400 to-emerald-400 transition-all duration-300 shadow-[0_0_15px_rgba(239,68,68,0.8)]"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center mx-auto text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.5)]">
                <Check className="w-8 h-8 stroke-[3]" />
              </div>

              <div className="space-y-2">
                <h4 className="font-display text-2xl font-bold text-white">
                  🔥 Whole Page Successfully Blasted Worldwide!
                </h4>
                <p className="text-xs sm:text-sm text-emerald-200/90 max-w-md mx-auto">
                  Every section, video commercial, and audio stream is now actively trending across algorithms globally.
                </p>
              </div>

              {stats && (
                <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-black/50 border border-white/10 text-center font-mono">
                  <div>
                    <span className="text-[10px] text-white/60 uppercase block">Countries</span>
                    <span className="text-base font-bold text-emerald-400">{stats.countries}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-white/60 uppercase block">Impressions</span>
                    <span className="text-base font-bold text-amber-300">{(stats.impressions / 1000000).toFixed(2)}M</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-white/60 uppercase block">Resonance</span>
                    <span className="text-xs font-bold text-teal-300">99.99% Viral</span>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsBlasting(true);
                    setProgress(15);
                    setStats(null);
                    let current = 15;
                    const interval = setInterval(() => {
                      current += Math.floor(Math.random() * 18) + 12;
                      if (current >= 100) {
                        current = 100;
                        clearInterval(interval);
                        setIsBlasting(false);
                        setStats({
                          countries: 194,
                          impressions: 6850000,
                          resonance: '100% Global Dominance',
                        });
                        onToast?.('🚀 Re-blasted entire page successfully!');
                      }
                      setProgress(current);
                    }, 300);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-amber-300" />
                  Blast Again
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-amber-500 hover:brightness-110 text-xs font-extrabold text-white shadow-lg transition-transform hover:scale-105 cursor-pointer"
                >
                  Close &amp; Enjoy Live
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
