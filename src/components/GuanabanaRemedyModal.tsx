import { useState } from 'react';
import { Award, BookOpen, ExternalLink, Heart, Sparkles, X, Zap } from 'lucide-react';

interface GuanabanaRemedyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToast: (msg: string) => void;
}

export function GuanabanaRemedyModal({
  isOpen,
  onClose,
  onToast,
}: GuanabanaRemedyModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="guanabana-modal-title"
      className="fixed inset-0 z-[9995] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-2xl bg-[#091f17] text-white border-2 border-[#f5c542] rounded-3xl p-6 sm:p-8 shadow-[0_30px_90px_rgba(245,197,66,0.35)] space-y-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Guanabana remedy modal"
          className="absolute right-4 top-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-2 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-wider">
            <Heart className="w-3.5 h-3.5 text-[#ff2d55] fill-[#ff2d55]" />
            <span>Featured Traditional Island Remedy</span>
          </div>
          <h2
            id="guanabana-modal-title"
            className="font-display text-2xl sm:text-3xl font-black text-white tracking-tight"
          >
            Guanábana Leaf, Cinnamon &amp; Cloves Infusion
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/80">
            As featured in popular Caribbean &amp; Diaspora wellness reels (<strong className="text-[#f5c542]">@los_remedios_del_abuelo</strong>) — traditional herbal tea preparation.
          </p>
        </div>

        {/* Recipe Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-black/40 border border-white/12 p-4 space-y-2.5">
            <h3 className="font-display text-sm font-bold text-[#f5c542] flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              <span>Key Ingredients</span>
            </h3>
            <ul className="text-xs text-slate-200 space-y-1.5 list-disc list-inside">
              <li>Fresh or dried Guanábana (Soursop) leaves</li>
              <li>1 Cinnamon stick (Canela)</li>
              <li>A small handful of whole cloves (Clavos de olor)</li>
              <li>1.5 to 2 cups of pure spring water</li>
              <li>Optional: Raw honey or sweetener to taste</li>
            </ul>
          </div>

          <div className="rounded-2xl bg-black/40 border border-white/12 p-4 space-y-2.5">
            <h3 className="font-display text-sm font-bold text-emerald-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>Preparation Steps</span>
            </h3>
            <ol className="text-xs text-slate-200 space-y-1.5 list-decimal list-inside">
              <li>Rinse fresh guanábana leaves thoroughly.</li>
              <li>Combine water, leaves, cinnamon stick, and cloves in a pot.</li>
              <li>Bring to a rolling boil, then simmer on low heat for 10–15 minutes.</li>
              <li>Strain into a warm cup and enjoy traditionally.</li>
            </ol>
          </div>
        </div>

        <div className="rounded-xl bg-amber-400/10 border border-amber-400/30 p-3.5 text-[11px] text-amber-200/90 leading-relaxed">
          <strong>Wellness Notice:</strong> Traditional folk remedies are shared for cultural &amp; educational appreciation and are not intended to replace professional medical advice.
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              onToast('Saved Guanábana remedy to your BezzlePulse wellness favorites!');
              onClose();
            }}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-[#f5c542] hover:brightness-105 text-black text-xs font-black transition-all cursor-pointer"
          >
            Save Remedy to Favorites (+10 BP)
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
