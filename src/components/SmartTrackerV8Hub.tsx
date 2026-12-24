import { useEffect, useState } from 'react';
import {
  Check,
  Compass,
  Copy,
  ExternalLink,
  Navigation,
  Plus,
  Radio,
  ShieldCheck,
  Trash2,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

interface SmartTrackerV8HubProps {
  onToast: (msg: string) => void;
  onTriggerGlobalBlast?: () => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

interface PartnerCodeEntry {
  id: string;
  code: string;
  label: string;
  pinned?: boolean;
}

const SMART_TRACKER_STORAGE_KEY = 'bezzlepulse_smart_tracker_v8_codes_v1';
const PRIMARY_REF_CODE = 'ST-PLGRPB-JOX2';
const PRIMARY_PARTNER_URL = `https://smarttrackerv8.com/?tab=partners&ref=${PRIMARY_REF_CODE}`;
const BENABLE_DETAIL_URL =
  'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=26207258';
const SMART_TRACKER_ARTWORK =
  'https://assets.benable.com/rec_object_photos/86771846/full_size/713f779f053c4e125353.jpeg';

const DEFAULT_CODES: PartnerCodeEntry[] = [
  {
    id: 'st-primary-jox2',
    code: PRIMARY_REF_CODE,
    label: 'Official Primary Partner Ref (@NerdRus)',
    pinned: true,
  },
];

type HighlightTab = 'signals' | 'telemetry' | 'partners';

const HIGHLIGHT_CONTENT: Record<
  HighlightTab,
  {
    heading: string;
    summary: string;
    points: Array<{ title: string; detail: string; icon: 'trend' | 'nav' | 'radio' | 'compass' | 'users' | 'shield' }>;
  }
> = {
  signals: {
    heading: 'Live Markets, Signals & Passive Income',
    summary:
      'Featured on Joel Oakley’s @NerdRus Benable Trading Brokers & Apps roster — built for tracking live market moves, actionable signals, funding opportunities, and partner rewards.',
    points: [
      {
        title: 'Real-Time Signal Radar',
        detail: 'Follow live market tracking feeds and partner alerts right from one dashboard.',
        icon: 'trend',
      },
      {
        title: 'Funding & Growth Pathways',
        detail: 'Connect directly with trading tools, signal apps, and partner-backed funding opportunities.',
        icon: 'shield',
      },
      {
        title: 'Affiliate Passive Earnings',
        detail: 'Share your partner referral link and track signups using verified Smart Tracker V8 codes.',
        icon: 'users',
      },
    ],
  },
  telemetry: {
    heading: 'Fleet & Asset Tracking Readiness',
    summary:
      'Designed for drivers, shuttle operators, and diaspora families across Kingston, Montego Bay, Ocho Rios, and Saint Thomas looking for responsive mobile monitoring.',
    points: [
      {
        title: 'Live GPS Telemetry V8',
        detail: 'Sub-meter location updates, ignition status notifications, and route playback on mobile.',
        icon: 'nav',
      },
      {
        title: 'Anti-Theft Protection',
        detail: 'Unauthorized movement alerts and security monitoring across Jamaica’s road network.',
        icon: 'radio',
      },
      {
        title: 'Fleet & Personal Safety',
        detail: 'Practical oversight for tourist shuttle fleets, private cars, and island ride operators.',
        icon: 'compass',
      },
    ],
  },
  partners: {
    heading: 'Verified Benable @NerdRus Partner Hub',
    summary:
      'Smart Tracker V8 is linked directly through the official BezzlePulse partner portal with live referral code management right inside this hub.',
    points: [
      {
        title: 'One-Click Partner Onboarding',
        detail: `Launch smarttrackerv8.com pre-filled with ref code ${PRIMARY_REF_CODE}.`,
        icon: 'shield',
      },
      {
        title: 'Multi-Code Paste Vault',
        detail: 'Paste your extra invite, campaign, or promo codes below to save them locally with auto-built links.',
        icon: 'users',
      },
      {
        title: 'Worldwide Viral Share Bar',
        detail: 'Push Smart Tracker V8 straight to WhatsApp, X, Facebook, Telegram, and global feeds.',
        icon: 'trend',
      },
    ],
  },
};

type PointIcon = 'trend' | 'nav' | 'radio' | 'compass' | 'users' | 'shield';

function renderPointIcon(icon: PointIcon) {
  switch (icon) {
    case 'trend':
      return <TrendingUp className="w-5 h-5 text-emerald-300" />;
    case 'nav':
      return <Navigation className="w-5 h-5 text-emerald-300" />;
    case 'radio':
      return <Radio className="w-5 h-5 text-amber-300" />;
    case 'compass':
      return <Compass className="w-5 h-5 text-emerald-300" />;
    case 'users':
      return <Users className="w-5 h-5 text-amber-300" />;
    case 'shield':
    default:
      return <ShieldCheck className="w-5 h-5 text-emerald-300" />;
  }
}

export function SmartTrackerV8Hub({
  onToast,
  onTriggerGlobalBlast,
  onTrackAnalytics,
}: SmartTrackerV8HubProps) {
  const [activeTab, setActiveTab] = useState<HighlightTab>('signals');
  const [imageFailed, setImageFailed] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [codes, setCodes] = useState<PartnerCodeEntry[]>(() => {
    try {
      const raw = localStorage.getItem(SMART_TRACKER_STORAGE_KEY);
      if (!raw) return DEFAULT_CODES;
      const parsed = JSON.parse(raw) as PartnerCodeEntry[];
      if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_CODES;
      const hasPrimary = parsed.some((item) => item.code === PRIMARY_REF_CODE);
      return hasPrimary ? parsed : [...DEFAULT_CODES, ...parsed];
    } catch {
      return DEFAULT_CODES;
    }
  });
  const [pasteInput, setPasteInput] = useState('');
  const [labelInput, setLabelInput] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(SMART_TRACKER_STORAGE_KEY, JSON.stringify(codes));
    } catch {
      // Ignore storage quota errors
    }
  }, [codes]);

  const handleCopy = async (key: string, value: string, successMessage: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      onToast(successMessage);
      window.setTimeout(() => setCopiedKey(null), 2200);
    } catch {
      onToast(`${successMessage}: ${value}`);
    }
  };

  const handleAddCodes = (e: React.FormEvent) => {
    e.preventDefault();
    const tokens = pasteInput
      .split(/[\n,;]+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 2 && s.length <= 80);

    if (tokens.length === 0) {
      onToast('Paste at least one code (one per line or comma-separated).');
      return;
    }

    const existingUpper = new Set(codes.map((c) => c.code.toUpperCase()));
    const fresh: PartnerCodeEntry[] = [];
    for (const token of tokens) {
      if (existingUpper.has(token.toUpperCase())) continue;
      existingUpper.add(token.toUpperCase());
      fresh.push({
        id: `st-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        code: token,
        label: labelInput.trim() || 'Saved Partner / Promo Code',
      });
    }

    if (fresh.length === 0) {
      onToast('All pasted codes are already saved in your Smart Tracker V8 vault.');
      return;
    }

    setCodes((prev) => [...prev, ...fresh]);
    setPasteInput('');
    setLabelInput('');
    onTrackAnalytics?.('smart_tracker_v8_add_codes', `Added ${fresh.length} Smart Tracker V8 code(s)`, fresh.length);
    onToast(`Saved ${fresh.length} Smart Tracker V8 code${fresh.length > 1 ? 's' : ''} with ready partner links.`);
  };

  const handleRemoveCode = (id: string) => {
    setCodes((prev) => prev.filter((item) => item.id !== id || item.pinned));
    onToast('Removed code from Smart Tracker V8 vault.');
  };

  const currentTabContent = HIGHLIGHT_CONTENT[activeTab];

  return (
    <div id="smart-tracker-v8-billboard" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" />
      <section
        aria-labelledby="smart-tracker-v8-heading"
        className="panel-watermark modern-shell relative overflow-hidden rounded-3xl border border-amber-400/45 bg-gradient-to-br from-[#041815] via-[#072622] to-[#111909] text-white p-6 sm:p-8 lg:p-10 shadow-[0_28px_80px_-20px_rgba(245,158,11,0.3)] space-y-7"
      >
        {/* Subtle ambient glows */}
        <div className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full bg-emerald-400/14 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 -bottom-24 w-80 h-80 rounded-full bg-amber-400/12 blur-3xl" />

        {/* Header & Primary Media Grid */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6 items-center border-b border-white/12 pb-6">
          <div className="space-y-3.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-emerald-200/90">
              <OrizenGlobalLogo size="xs" jointLabel="Official Partner" />
              <span aria-hidden="true" className="text-white/30">·</span>
              <span>smarttrackerv8.com</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="text-amber-300 font-medium">@NerdRus Benable</span>
            </div>

            <h2
              id="smart-tracker-v8-heading"
              className="font-display text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-white leading-[1.08] [text-wrap:balance]"
            >
              Smart Tracker V8 · Signals, Tracking &amp; Partner Hub
            </h2>

            <p className="text-sm sm:text-[15px] text-emerald-50/85 max-w-2xl leading-relaxed">
              Spotlighted worldwide on BezzlePulse &amp; Orize&apos;n Global — explore live market tracking, trading signals, funding pathways, and real-time GPS fleet security via official partner ref{' '}
              <strong className="font-mono text-amber-300">{PRIMARY_REF_CODE}</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={PRIMARY_PARTNER_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  onTrackAnalytics?.('smart_tracker_v8_open', 'Opened Smart Tracker V8 Official Link', 1);
                  onToast('Opening Smart Tracker V8 Official Partner Portal...');
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-emerald-400 hover:brightness-110 text-[#031714] text-xs sm:text-sm font-black shadow-lg transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Open Smart Tracker V8</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>

              <button
                type="button"
                onClick={() => {
                  onTrackAnalytics?.('blowup_smart_tracker_v8', 'Blow Up Smart Tracker V8 Worldwide', 1);
                  onToast('Blasting Smart Tracker V8 worldwide across BezzlePulse!');
                  onTriggerGlobalBlast?.();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/18 border border-amber-300/40 text-amber-200 text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
                <span>Blow Up Worldwide</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  void handleCopy(
                    'primary-url',
                    PRIMARY_PARTNER_URL,
                    'Copied Smart Tracker V8 partner link!',
                  )
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/8 hover:bg-white/16 border border-white/15 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                {copiedKey === 'primary-url' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                <span>{copiedKey === 'primary-url' ? 'Link Copied' : 'Copy Partner Link'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById('whatsHappeningNow')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/45 text-rose-200 text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Radio className="w-3.5 h-3.5 text-rose-300" />
                <span>What&apos;s Happening Right Now</span>
              </button>
            </div>
          </div>

          {/* Partner Preview Frame */}
          <div className="rounded-2xl overflow-hidden border border-amber-300/35 bg-black/50 shadow-2xl">
            <div className="aspect-[16/10] bg-[#031311] relative overflow-hidden">
              {!imageFailed ? (
                <img
                  src={SMART_TRACKER_ARTWORK}
                  alt="Smart Tracker V8 App — Official BezzlePulse Sponsor"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#062520] to-[#1A1405] p-4 text-center">
                  <ShieldCheck className="w-9 h-9 text-amber-300 mb-2" />
                  <p className="font-display text-lg font-bold text-white">Smart Tracker V8</p>
                  <p className="text-[11px] font-mono text-emerald-300">{PRIMARY_REF_CODE}</p>
                </div>
              )}
            </div>
            <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 border-t border-white/10 text-[11px]">
              <span className="font-mono text-amber-300 font-semibold truncate">
                {PRIMARY_REF_CODE}
              </span>
              <a
                href={BENABLE_DETAIL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-300 hover:text-emerald-200 underline underline-offset-2 whitespace-nowrap shrink-0"
              >
                Benable Card
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Feature Tabs */}
        <div className="relative z-10 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              {currentTabContent.heading}
            </h3>
            <div
              role="tablist"
              aria-label="Smart Tracker V8 Highlights"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-black/45 border border-white/12"
            >
              {(
                [
                  { id: 'signals', label: 'Signals & Income' },
                  { id: 'telemetry', label: 'GPS & Fleet' },
                  { id: 'partners', label: 'Partner Hub' },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-amber-400 text-[#0B1B18]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs sm:text-sm text-emerald-100/80 max-w-3xl leading-relaxed">
            {currentTabContent.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {currentTabContent.points.map((pt) => (
              <div
                key={pt.title}
                className="bg-black/40 border border-white/10 rounded-2xl p-4 space-y-2"
              >
                <div className="w-10 h-10 rounded-xl bg-white/8 flex items-center justify-center">
                  {renderPointIcon(pt.icon)}
                </div>
                <h4 className="font-display text-sm font-bold text-white">
                  {pt.title}
                </h4>
                <p className="text-xs text-[#BFD9D4] leading-relaxed">
                  {pt.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Partner & Referral Codes Vault (Paste Area) */}
        <div className="relative z-10 rounded-2xl bg-black/45 border border-white/12 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-base font-bold text-white">
                Partner &amp; Referral Codes Vault
              </h3>
              <p className="text-xs text-emerald-100/75">
                Paste Smart Tracker V8 referral, invite, or promo codes here (one per line or comma-separated) to save them and build direct links automatically.
              </p>
            </div>
            <span className="text-xs font-mono text-amber-300 shrink-0">
              {codes.length} saved
            </span>
          </div>

          <form onSubmit={handleAddCodes} className="grid grid-cols-1 lg:grid-cols-[1fr_220px_auto] gap-3">
            <input
              type="text"
              value={pasteInput}
              onChange={(e) => setPasteInput(e.target.value)}
              placeholder="Paste code(s), e.g. ST-PLGRPB-JOX2, CODE-2, CODE-3"
              className="w-full px-3.5 py-2.5 text-xs font-mono bg-[#061D1A] border border-white/15 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-amber-400"
            />
            <input
              type="text"
              value={labelInput}
              onChange={(e) => setLabelInput(e.target.value)}
              placeholder="Optional label (e.g. Promo Batch)"
              className="w-full px-3.5 py-2.5 text-xs bg-[#061D1A] border border-white/15 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#021C16] text-xs font-black transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Save Code(s)</span>
            </button>
          </form>

          <div className="divide-y divide-white/10 rounded-xl border border-white/10 overflow-hidden bg-[#041512]/80">
            {codes.map((entry) => {
              const entryUrl = `https://smarttrackerv8.com/?tab=partners&ref=${encodeURIComponent(entry.code)}`;
              return (
                <div
                  key={entry.id}
                  className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-amber-300">
                        {entry.code}
                      </span>
                      <span aria-hidden="true" className="text-white/25">·</span>
                      <span className="text-white/75 truncate">{entry.label}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        void handleCopy(
                          `code-${entry.id}`,
                          entry.code,
                          `Copied code ${entry.code}!`,
                        )
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white cursor-pointer"
                    >
                      {copiedKey === `code-${entry.id}` ? (
                        <Check className="w-3 h-3 text-emerald-300" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      <span>{copiedKey === `code-${entry.id}` ? 'Copied' : 'Code'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        void handleCopy(
                          `link-${entry.id}`,
                          entryUrl,
                          `Copied Smart Tracker V8 link for ${entry.code}!`,
                        )
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-emerald-200 cursor-pointer"
                    >
                      {copiedKey === `link-${entry.id}` ? (
                        <Check className="w-3 h-3 text-emerald-300" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                      <span>{copiedKey === `link-${entry.id}` ? 'Copied' : 'Link'}</span>
                    </button>
                    <a
                      href={entryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-400/20 hover:bg-amber-400/35 text-[11px] font-semibold text-amber-200"
                    >
                      <span>Open</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    {!entry.pinned && (
                      <button
                        type="button"
                        onClick={() => handleRemoveCode(entry.id)}
                        aria-label={`Remove code ${entry.code}`}
                        className="inline-flex items-center justify-center p-1.5 rounded-lg bg-white/5 hover:bg-red-500/25 text-white/60 hover:text-red-300 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Worldwide Share Footer */}
        <div className="relative z-10 rounded-2xl bg-black/45 border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-emerald-200/90 font-medium">
            Share <strong className="text-white">Smart Tracker V8</strong> (Ref:{' '}
            <span className="font-mono text-amber-300">{PRIMARY_REF_CODE}</span>) everywhere
          </div>
          <UniversalShareBar
            title="Smart Tracker V8 — Official BezzlePulse Sponsor (Live Markets, Signals & GPS Tracking)"
            url={PRIMARY_PARTNER_URL}
            text={`Check out Smart Tracker V8 via BezzlePulse & Orize'n Global! Use official partner ref ${PRIMARY_REF_CODE}.`}
            imageUrl={SMART_TRACKER_ARTWORK}
            targetId="smart-tracker-v8-billboard"
            variant="compact-dark"
            showPulseLogoBtn
            onToast={onToast}
          />
        </div>
      </section>
    </div>
  );
}
