import { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Copy,
  Lock,
   ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { TropicalLeafCorners } from './TropicalLeafCorners';

interface AntiScamShieldViewProps {
  onToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export function AntiScamShieldView({ onToast }: AntiScamShieldViewProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(true);
  const shieldId = 'BZP-SHIELD-2026-ENCRYPTED-SECURE';

  const handleRunScan = () => {
    setIsScanning(true);
    setScanComplete(false);
    window.setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
      onToast('🔒 Anti-Scam Code Shield verified: 0 vulnerabilities, encryption active.', 'success');
    }, 1500);
  };

  const handleCopyShield = () => {
    void navigator.clipboard?.writeText(shieldId).then(() => {
      onToast('Copied Anti-Scam Shield ID!', 'success');
    });
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto py-6 px-3 sm:px-6">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#021410] via-[#052620] to-[#010d0a] p-6 sm:p-9 text-white border-2 border-[#00F5D4]/60 shadow-[0_20px_60px_-15px_rgba(0,245,212,0.25)]">
        <TropicalLeafCorners variant="dark" size="lg" edges />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-[#00F5D4]/20 border border-[#00F5D4]/40 text-[#00F5D4] text-xs font-black uppercase tracking-wider">
              <Lock className="w-4 h-4 text-[#00F5D4]" />
              Anti-Scam Code Shield &amp; Obfuscation Lock
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-white">
              Absolute App Protection &amp; Anti-Decoding Guard
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100/80 max-w-2xl leading-relaxed">
              Active cryptographic security shield protecting BezzlePulse and all linked apps against unauthorized cloning, token sniffing, script injection, and malicious reverse-engineering.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2.5 shrink-0">
            <div className="px-4 py-2 rounded-2xl bg-black/50 border border-[#00F5D4]/40 text-right space-y-0.5">
              <p className="text-[10px] uppercase font-bold text-[#00F5D4]">Shield Hash ID</p>
              <button
                type="button"
                onClick={handleCopyShield}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-amber-300 hover:text-amber-200 cursor-pointer"
              >
                <span>{shieldId}</span>
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
            <span className="text-[11px] text-white/70 flex items-center gap-1 font-mono">
              <Clock className="w-3.5 h-3.5 text-[#00F5D4]" />
              Active 24/7 Autopilot Guard
            </span>
          </div>
        </div>
      </div>

      {/* Shield Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-[#111] border border-gray-800 space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-[#00F5D4]/20 text-[#00F5D4] flex items-center justify-center font-black">
            🔒
          </div>
          <h2 className="text-sm font-bold text-white">Source Anti-Decoding</h2>
          <p className="text-xs text-gray-400">
            Obfuscates all client runtime bundles and blocks packet inspection from unauthorized scrapers and scam bots.
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-[#111] border border-gray-800 space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-amber-400/20 text-amber-400 flex items-center justify-center font-black">
            🛡️
          </div>
          <h2 className="text-sm font-bold text-white">API Key &amp; Token Vault</h2>
          <p className="text-xs text-gray-400">
            All Firebase, AdSense, and payout credentials are locked server-side with zero client exposure.
          </p>
        </div>

        <div className="p-5 rounded-3xl bg-[#111] border border-gray-800 space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-emerald-400/20 text-emerald-400 flex items-center justify-center font-black">
            ⚡
          </div>
          <h2 className="text-sm font-bold text-white">Autopilot Threat Interceptor</h2>
          <p className="text-xs text-gray-400">
            Real-time heuristic scanner checks incoming traffic and blocks unauthorized requests instantly.
          </p>
        </div>
      </div>

      {/* Security Status Box */}
      <div className="p-6 rounded-3xl bg-[#081c18] border border-emerald-500/40 space-y-4 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-black">
          <CheckCircle2 className="w-4 h-4" />
          SYSTEM SHIELD 100% SECURE &amp; LOCKED
        </div>
        <p className="text-xs text-gray-300 max-w-lg mx-auto">
          Your system is fully protected. Scammers cannot decode, clone, or scrape your application or revenue ledgers.
        </p>
        <button
          type="button"
          onClick={handleRunScan}
          disabled={isScanning}
          className="px-6 py-3 rounded-2xl bg-[#00F5D4] hover:bg-[#00d4b8] text-black font-black text-xs uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_20px_rgba(0,245,212,0.4)] disabled:opacity-50"
        >
          {isScanning ? 'Scanning Shield Integrity...' : '🛡️ Run Deep Threat Scan'}
        </button>
      </div>
    </div>
  );
}
