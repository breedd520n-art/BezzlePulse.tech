import { ShieldCheck, Navigation, ExternalLink, Zap, Compass, Radio } from 'lucide-react';
import { TropicalLeafCorners } from './TropicalLeafCorners';

interface SmartTrackerV8HubProps {
  onToast: (msg: string) => void;
}

export function SmartTrackerV8Hub({ onToast }: SmartTrackerV8HubProps) {
  return (
    <div className="relative">
      <TropicalLeafCorners variant="dark" size="md" edges />
      <section className="panel-watermark modern-shell relative overflow-hidden bg-[#06201E] text-white p-6 sm:p-8 space-y-6">
      {/* Ambient Tropical Glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 w-80 h-80 rounded-full bg-teal-400/18 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-amber-400/14 blur-3xl" />

      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] animate-pulse" />
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#D97706]/30 text-[#FDE68A] border border-[#D97706]/50">
              <ShieldCheck className="w-3 h-3 text-[#F59E0B]" />
              OFFICIAL FEATURED SPONSOR · SMART TRACKER V8
            </span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Smart Tracker V8 · Real-Time GPS &amp; Asset Security
          </h2>
          <p className="text-xs sm:text-sm text-[#D1E7E3] max-w-2xl leading-relaxed">
            Proudly sponsored by <strong className="text-white underline">smarttrackerv8.com</strong> (Ref: <strong className="text-[#FDE68A] font-mono">ST-PLGRPB-JOX2</strong> via <strong className="text-white">@NerdRus Benable Trading Brokers &amp; Apps</strong>). Enterprise-grade GPS vehicle tracking, live market signals, funding, and anti-theft protection.
          </p>
        </div>

        <a
          href="https://smarttrackerv8.com/?tab=partners&ref=ST-PLGRPB-JOX2"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => onToast('Opening Smart Tracker V8 Official Sponsor Partner Portal...')}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#D97706] to-[#0F766E] hover:from-[#B45309] hover:to-[#0D625B] text-white text-xs sm:text-sm font-semibold shadow-lg transition-all cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Join Smart Tracker V8 (Ref ST-PLGRPB-JOX2)</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-[#0F766E]/20 text-[#0F766E] flex items-center justify-center">
            <Navigation className="w-5 h-5 text-[#34D399]" />
          </div>
          <h3 className="font-display text-sm font-bold text-white">
            Live GPS Telemetry V8
          </h3>
          <p className="text-xs text-[#BFD9D4]">
            Sub-meter location pinging, ignition status alerts, and instant route history playback directly on your mobile device.
          </p>
        </div>

        <div className="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-[#D97706]/20 text-[#D97706] flex items-center justify-center">
            <Radio className="w-5 h-5 text-[#F59E0B]" />
          </div>
          <h3 className="font-display text-sm font-bold text-white">
            Anti-Theft Kill Switch
          </h3>
          <p className="text-xs text-[#BFD9D4]">
            Remote engine cutoff and unauthorized movement alarms to protect your vehicle anywhere across Kingston and Jamaica.
          </p>
        </div>

        <div className="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-2">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <Compass className="w-5 h-5 text-emerald-400" />
          </div>
          <h3 className="font-display text-sm font-bold text-white">
            Fleet &amp; Personal Safety
          </h3>
          <p className="text-xs text-[#BFD9D4]">
            Trusted by tourist shuttle operators, inDrive drivers, and families wanting peace of mind across island roads.
          </p>
        </div>
      </div>
      </section>
    </div>
  );
}
