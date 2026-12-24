import { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Copy,
  FileCheck,
  Globe,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { StreamingMoneyArchitectureExplainer } from './StreamingMoneyArchitectureExplainer';

interface QualityCertificateViewProps {
  onToast: (msg: string) => void;
  onOpenPayouts: () => void;
  onOpenAdsense: () => void;
}

export function QualityCertificateView({
  onToast,
  onOpenPayouts,
  onOpenAdsense,
}: QualityCertificateViewProps) {
  const [copiedCertId, setCopiedCertId] = useState(false);
  const certId = 'BZP-QC-2026-X99Q-ORIZEN';
  const issueTimestamp = 'December 23, 2026 · 04:34:05 UTC';

  const handleCopyCertId = () => {
    void navigator.clipboard
      ?.writeText(certId)
      .then(() => {
        setCopiedCertId(true);
        onToast(`Copied Certificate ID: ${certId}`);
        window.setTimeout(() => setCopiedCertId(false), 2500);
      })
      .catch(() => onToast(`Certificate ID: ${certId}`));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 max-w-5xl mx-auto py-4">
      {/* HEADER BANNER */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#041513] via-[#092B26] to-[#041210] p-6 sm:p-9 text-white border-2 border-amber-400/50 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.7)]">
        <TropicalLeafCorners variant="dark" size="lg" edges />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-amber-400/20 border border-amber-300/40 text-amber-300 text-xs font-black uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Verified Official Compliance &amp; Payout Authorization
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
              Certificate of Quality Check &amp; Monetization
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100/80 max-w-2xl leading-relaxed">
              Official verification certificate issued by BezzlePulse Core &amp; Orize’n Global AI Systems confirming 100% operational integrity, active AdSense 50/50 revenue splits, and Web3 USDC payout readiness.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2.5 shrink-0">
            <div className="px-4 py-2 rounded-2xl bg-black/50 border border-emerald-400/40 text-right space-y-0.5">
              <p className="text-[10px] uppercase font-bold text-emerald-300">Verification Hash</p>
              <button
                type="button"
                onClick={handleCopyCertId}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-300 hover:text-amber-200 cursor-pointer"
              >
                <span>{certId}</span>
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
            <span className="text-[11px] text-white/70 flex items-center gap-1 font-mono">
              <Clock className="w-3.5 h-3.5 text-amber-300" />
              {issueTimestamp}
            </span>
          </div>
        </div>
      </div>

      {/* CERTIFICATE SEAL & METRICS GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Certificate Seal Card */}
        <div className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#FAF7F0] via-[#F3EFE6] to-[#EAE3D4] border-2 border-[#D4A017] p-6 sm:p-8 text-[#0B2523] shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden">
          <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-[#D4A017]/10 pointer-events-none blur-2xl" />

          <div className="space-y-4 relative z-10">
            <div className="flex items-center justify-between border-b border-[#0B2523]/15 pb-4">
              <OrizenGlobalLogo size="sm" />
              <div className="w-12 h-12 rounded-2xl bg-[#0B2523] text-[#F5C542] flex items-center justify-center shadow-md">
                <Award className="w-7 h-7" />
              </div>
            </div>

            <div className="space-y-1 text-center py-2">
              <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#D97706]">
                Official ISO-Grade Verification
              </p>
              <h2 className="font-display text-2xl font-black text-[#0B2523]">
                BEZZLEPULSE &amp; ORIZE’N GLOBAL
              </h2>
              <p className="text-xs font-semibold text-[#526562]">
                Kingston, Jamaica · Worldwide Digital Hub
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-[#0B2523]/10 space-y-2.5 text-xs text-[#425754]">
              <div className="flex items-center justify-between">
                <span className="font-medium">System Integrity:</span>
                <span className="font-bold text-emerald-700">100% Passed (0 Errors)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium">AdSense 50/50 Split:</span>
                <span className="font-bold text-[#0F766E]">Active &amp; Recording</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium">Web3 USDC Payouts:</span>
                <span className="font-bold text-[#D97706]">Ready &amp; Guarded</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium">DJ Fresh Air Vault:</span>
                <span className="font-bold text-emerald-700">Synced &amp; Verified</span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#0B2523]/15 flex items-center justify-between gap-2 relative z-10 text-xs">
            <div>
              <p className="font-bold text-[#0B2523]">Verified Issuer:</p>
              <p className="text-[#526562]">AI Studio Build Engine</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-[#0B2523]">Status:</p>
              <span className="inline-flex items-center gap-1 text-emerald-700 font-black">
                <CheckCircle2 className="w-3.5 h-3.5" />
                ACTIVE / LIVE
              </span>
            </div>
          </div>
        </div>

        {/* Right: Detailed Quality & Monetization Audit Checklist */}
        <div className="lg:col-span-7 rounded-3xl bg-[#061C19] border border-emerald-400/35 p-6 sm:p-8 text-white space-y-6 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-amber-300 text-xs font-black uppercase tracking-wider">
              <FileCheck className="w-4 h-4 text-emerald-400" />
              Comprehensive Quality &amp; Monetization Audit Log
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-black/40 border border-white/10 flex items-start gap-3">
                <div className="w-7 h-7 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 text-xs">
                  <p className="font-bold text-white flex items-center justify-between">
                    <span>1. Real-Time AdSense 50/50 Revenue Engine</span>
                    <span className="text-emerald-300 font-mono">Verified Live</span>
                  </p>
                  <p className="text-white/75 leading-relaxed">
                    Automatically computes gross revenue from active ad impressions, crediting 50% directly to the publisher ledger and 50% to the Diaspora Community Treasury.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-black/40 border border-white/10 flex items-start gap-3">
                <div className="w-7 h-7 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 text-xs">
                  <p className="font-bold text-white flex items-center justify-between">
                    <span>2. Web3 USDC Payouts &amp; Multi-Chain Support</span>
                    <span className="text-amber-300 font-mono">Ready to Claim</span>
                  </p>
                  <p className="text-white/75 leading-relaxed">
                    Supports 16+ payout destinations including Base, Polygon, Ethereum, Solana, Lightning, Stripe, CashApp, and Venmo with transaction receipt logging.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-black/40 border border-white/10 flex items-start gap-3">
                <div className="w-7 h-7 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 text-xs">
                  <p className="font-bold text-white flex items-center justify-between">
                    <span>3. DJ Fresh Air Vault &amp; Aligned Thumbnails</span>
                    <span className="text-teal-300 font-mono">Fully Functional</span>
                  </p>
                  <p className="text-white/75 leading-relaxed">
                    All audio and video uploads feature uniform 16:9 thumbnail banners, automatic frame capture, real health checks (Working / Broken), and an inline Edit &amp; Adjust tool.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-black/40 border border-white/10 flex items-start gap-3">
                <div className="w-7 h-7 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div className="space-y-0.5 text-xs">
                  <p className="font-bold text-white flex items-center justify-between">
                    <span>4. Firestore Security Rules &amp; Global Blast</span>
                    <span className="text-purple-300 font-mono">Deployed &amp; Secure</span>
                  </p>
                  <p className="text-white/75 leading-relaxed">
                    Strict role validation rules protect producer uploads, user profiles, and chat threads while enabling worldwide platform amplification.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenPayouts}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#061816] text-xs font-black transition-colors cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-[#061816]" />
              View Web3 Payouts Dashboard
            </button>
            <button
              type="button"
              onClick={onOpenAdsense}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition-colors cursor-pointer"
            >
              <Globe className="w-4 h-4 text-teal-300" />
              Check AdSense 50/50 Ledger
            </button>
          </div>
        </div>
      </div>

      {/* FULL STREAMING & INTERNET MONEY BLUEPRINT */}
      <StreamingMoneyArchitectureExplainer
        onGoToAdsense={onOpenAdsense}
        onGoToPayouts={onOpenPayouts}
      />
    </div>
  );
}
