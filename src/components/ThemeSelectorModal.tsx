import { useEffect, useState } from 'react';
import { Check, Palette, RefreshCw, ShieldCheck, Sparkles, X, Zap } from 'lucide-react';
import {
  applyTheme,
  defaultTheme,
  getCurrentTheme,
  MetaPulse,
  SmartTrackerV8,
  themes,
} from '../sauce-o';
import type { ThemeConfig } from '../domain/themes';

interface ThemeSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export function ThemeSelectorModal({
  isOpen,
  onClose,
  onToast,
}: ThemeSelectorModalProps) {
  const [activeThemeId, setActiveThemeId] = useState<string>(
    getCurrentTheme().id,
  );
  const [metaPulseConnected, setMetaPulseConnected] = useState(false);
  const [smartTrackerConnected, setSmartTrackerConnected] = useState(false);

  useEffect(() => {
    // System integrate
    const mpStatus = MetaPulse.connect();
    setMetaPulseConnected(mpStatus.connected);

    const stStatus = SmartTrackerV8.connect();
    setSmartTrackerConnected(stStatus.connected);

    setActiveThemeId(getCurrentTheme().id);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSelectTheme = (theme: ThemeConfig) => {
    applyTheme(theme);
    setActiveThemeId(theme.id);
    onToast(`Applied theme: ${theme.name}`, 'success');
  };

  const handleResetDefault = () => {
    applyTheme(defaultTheme);
    setActiveThemeId(defaultTheme.id);
    onToast(`Reset to Default: ${defaultTheme.name}`, 'info');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl max-h-[92vh] flex flex-col rounded-3xl bg-[#061815] border-2 border-emerald-400/50 shadow-[0_20px_70px_rgba(0,0,0,0.85)] text-white overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 bg-[#031310] border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-400 to-amber-300 flex items-center justify-center text-[#04140e] shrink-0">
              <Palette className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-white flex items-center gap-2">
                <span>Theme Engine · 24 Extra Colors</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 text-[10px] font-bold border border-emerald-400/30">
                  Domain Separate · System Integrate
                </span>
              </h2>
              <p className="text-[11px] text-emerald-200/75">
                Start with default piece always — switch anytime across 24 Caribbean &amp; Web3 palettes
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-colors"
            aria-label="Close Theme Selector"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Integration Status Bar */}
        <div className="px-5 py-2.5 bg-[#04110e] border-b border-white/5 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-emerald-300 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              MetaPulse: {metaPulseConnected ? 'Integrated & Live' : 'Connecting...'}
            </span>
            <span className="flex items-center gap-1.5 text-amber-300 font-bold">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              SmartTrackerV8: {smartTrackerConnected ? 'Pinned (ST-PLGRPB-JOX2)' : 'Connecting...'}
            </span>
          </div>
          <button
            type="button"
            onClick={handleResetDefault}
            className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-emerald-200 text-[11px] font-bold cursor-pointer transition-colors"
          >
            Reset Default Piece
          </button>
        </div>

        {/* Themes List */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5">
          {/* Default Theme Card */}
          <div className="space-y-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-300">
              Default Piece (Always Active on Start)
            </span>
            <button
              type="button"
              onClick={() => handleSelectTheme(defaultTheme)}
              className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                activeThemeId === defaultTheme.id
                  ? 'bg-emerald-500/20 border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)]'
                  : 'bg-[#08201a] border-white/10 hover:border-emerald-400/50'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-10 h-10 rounded-xl border-2 border-white/30 shrink-0 shadow-md flex items-center justify-center"
                  style={{ backgroundColor: defaultTheme.main }}
                >
                  <div
                    className="w-4 h-4 rounded-full border border-black/30"
                    style={{ backgroundColor: defaultTheme.dark }}
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-white truncate">
                      {defaultTheme.name}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#00F5D4]/20 text-[#00F5D4] text-[10px] font-black uppercase">
                      Default
                    </span>
                  </div>
                  <p className="text-xs text-white/70 line-clamp-1">
                    {defaultTheme.description}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-[11px] font-mono text-emerald-300 hidden sm:inline">
                  {defaultTheme.main} / {defaultTheme.dark}
                </span>
                {activeThemeId === defaultTheme.id && (
                  <Check className="w-5 h-5 text-emerald-400" />
                )}
              </div>
            </button>
          </div>

          {/* 24 Extra Themes Grid */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300">
                24 Extra Colors (Domain Separate)
              </span>
              <span className="text-[11px] text-white/60">
                {themes.length} custom colorways
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {themes.map((t, idx) => {
                const isActive = activeThemeId === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleSelectTheme(t)}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isActive
                        ? 'bg-amber-400/20 border-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.3)]'
                        : 'bg-[#08201a] border-white/10 hover:border-white/30 hover:bg-[#0c2b23]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-9 h-9 rounded-xl border-2 border-white/30 shrink-0 shadow-md flex items-center justify-center"
                        style={{ backgroundColor: t.main }}
                      >
                        <div
                          className="w-3.5 h-3.5 rounded-full border border-black/30"
                          style={{ backgroundColor: t.dark }}
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-bold text-white truncate">
                            {idx + 1}. {t.name}
                          </span>
                        </div>
                        <p className="text-[11px] text-white/65 line-clamp-1">
                          {t.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <div
                        className="w-3 h-3 rounded-full border border-white/20"
                        style={{ backgroundColor: t.main }}
                        title={`Main: ${t.main}`}
                      />
                      {isActive && <Check className="w-4 h-4 text-amber-300" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
