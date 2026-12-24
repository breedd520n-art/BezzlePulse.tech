import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Database,
  Download,
  FileSpreadsheet,
  Lock,
  Music,
  Plus,
  RefreshCw,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { auth } from '../firebase';

interface SubsystemStatus {
  id: string;
  name: string;
  clonesSystem: string;
  flowDirection: string;
  status: string;
  configured: boolean;
  splitRule: string;
  notes: string;
}

interface UnclaimedAuditItem {
  workId: string;
  title: string;
  artist: string;
  missingRegistrations: string[];
  readyForFullCollection: boolean;
}

interface RightsCatalogWork {
  id: string;
  title: string;
  artist: string;
  isrc: string;
  iswc: string;
  upc: string;
  proAffiliation: 'JACAP' | 'ASCAP' | 'BMI' | 'PRS' | 'Unregistered';
  soundExchangeRegistered: boolean;
  mlcRegistered: boolean;
  youtubeContentIdActive: boolean;
  dspStreamsRecorded: number;
  grossRoyaltiesCents: number;
}

interface LedgerEntry {
  seq: number;
  id: string;
  timestampIso: string;
  system: string;
  eventType: string;
  description: string;
  grossCents: number;
  platformFeeCents: number;
  netCents: number;
  founderCreditCents: number;
  communityPoolDeltaCents: number;
  writerRoyaltyCents: number;
  publisherRoyaltyCents: number;
  railStatus: string;
  entryHash: string;
}

interface ClearinghouseApiPayload {
  ok: boolean;
  integrity: { valid: boolean; checkedEntries: number; brokenAtSeq?: number };
  systems: SubsystemStatus[];
  unclaimedAudit: UnclaimedAuditItem[];
  state: {
    founderPaypalEmail?: string;
    totalGrossInflowCents: number;
    founderTreasuryCents: number;
    communityPoolAvailableCents: number;
    totalDisbursedToUsersCents: number;
    writerPayableCents: number;
    publisherPayableCents: number;
    works: RightsCatalogWork[];
    ledger: LedgerEntry[];
    lastCycleAtIso: string;
  };
}

interface FounderClearinghouseConsoleProps {
  onToast?: (msg: string) => void;
  onSyncCommunityPoolTopUp?: (amountUsd: number) => void;
}

const fmtUsd = (cents: number) => `$${(cents / 100).toFixed(2)}`;

export function FounderClearinghouseConsole({
  onToast,
  onSyncCommunityPoolTopUp,
}: FounderClearinghouseConsoleProps) {
  const [tab, setTab] = useState<'systems' | 'ingest' | 'rights' | 'ledger'>('systems');
  const [data, setData] = useState<ClearinghouseApiPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Inflow form state
  const [ingestSystem, setIngestSystem] = useState('dsp_pro_rata');
  const [ingestAmountUsd, setIngestAmountUsd] = useState('');
  const [ingestFeeUsd, setIngestFeeUsd] = useState('0');
  const [ingestSplitPct, setIngestSplitPct] = useState('50');
  const [ingestStreams, setIngestStreams] = useState('');
  const [ingestWorkId, setIngestWorkId] = useState('');
  const [ingestDesc, setIngestDesc] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // CSV importer state
  const [csvSystem, setCsvSystem] = useState('dsp_pro_rata');
  const [csvText, setCsvText] = useState('');

  // Add work form state
  const [workTitle, setWorkTitle] = useState('');
  const [workArtist, setWorkArtist] = useState('');
  const [workIsrc, setWorkIsrc] = useState('');
  const [workIswc, setWorkIswc] = useState('');
  const [workPro, setWorkPro] = useState<RightsCatalogWork['proAffiliation']>('JACAP');
  const [paypalEmailInput, setPaypalEmailInput] = useState('bottletorch@yahoo.com');

  const getFounderToken = useCallback(async (): Promise<string | null> => {
    const user = auth.currentUser;
    if (!user) return null;
    try {
      return await user.getIdToken();
    } catch {
      return null;
    }
  }, []);

  const fetchState = useCallback(async () => {
    const token = await getFounderToken();
    if (!token) {
      setErrorMsg('Sign in with your verified founder Google account to unlock the backend clearinghouse.');
      return;
    }
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/founder/clearinghouse/state', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const json = (await res.json()) as ClearinghouseApiPayload & { error?: string };
      if (!res.ok || !json.ok) {
        throw new Error(json.error || `HTTP ${res.status}`);
      }
      setData(json);
      if (json.state?.founderPaypalEmail) {
        setPaypalEmailInput(json.state.founderPaypalEmail);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to reach clearinghouse backend.');
    } finally {
      setLoading(false);
    }
  }, [getFounderToken]);

  useEffect(() => {
    void fetchState();
  }, [fetchState]);

  const handleIngestRevenue = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = await getFounderToken();
    if (!token) {
      onToast?.('Founder authentication required.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/founder/clearinghouse/ingest', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          system: ingestSystem,
          amountUsd: Number(ingestAmountUsd),
          platformFeeUsd: Number(ingestFeeUsd || 0),
          communitySplitPct: Number(ingestSplitPct || 50),
          streamsCount: Number(ingestStreams || 0),
          workId: ingestWorkId || undefined,
          description: ingestDesc.trim() || undefined,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Failed to record inflow');
      }
      if (!json.duplicate && json.entry?.communityPoolDeltaCents > 0) {
        onSyncCommunityPoolTopUp?.(Number((json.entry.communityPoolDeltaCents / 100).toFixed(2)));
      }
      setIngestAmountUsd('');
      setIngestStreams('');
      setIngestDesc('');
      onToast?.(`Cleared into double-entry backend: ${json.entry?.description}`);
      await fetchState();
    } catch (err) {
      onToast?.(err instanceof Error ? err.message : 'Clearinghouse error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleImportCsv = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = await getFounderToken();
    if (!token) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/founder/clearinghouse/import-csv', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          sourceSystem: csvSystem,
          csvText,
          communitySplitPct: Number(ingestSplitPct || 50),
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'CSV import failed');
      }
      if (!json.duplicate && json.entry?.communityPoolDeltaCents > 0) {
        onSyncCommunityPoolTopUp?.(Number((json.entry.communityPoolDeltaCents / 100).toFixed(2)));
      }
      setCsvText('');
      onToast?.(`Imported ${json.importedRows} statement row(s) cleanly into the clearinghouse ledger.`);
      await fetchState();
    } catch (err) {
      onToast?.(err instanceof Error ? err.message : 'CSV import error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCsvFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCsvText(reader.result);
      }
    };
    reader.readAsText(file);
  };

  const handleAddOrUpdateWork = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = await getFounderToken();
    if (!token) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/founder/clearinghouse/works', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: workTitle,
          artist: workArtist,
          isrc: workIsrc,
          iswc: workIswc,
          proAffiliation: workPro,
          youtubeContentIdActive: true,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Failed to save work');
      setWorkTitle('');
      setWorkArtist('');
      setWorkIsrc('');
      setWorkIswc('');
      onToast?.('Saved musical work & ISRC/ISWC rights record to clearinghouse.');
      await fetchState();
    } catch (err) {
      onToast?.(err instanceof Error ? err.message : 'Unable to save work');
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleWorkFlag = async (
    work: RightsCatalogWork,
    field: 'soundExchangeRegistered' | 'mlcRegistered' | 'youtubeContentIdActive',
  ) => {
    const token = await getFounderToken();
    if (!token) return;
    try {
      const res = await fetch('/api/founder/clearinghouse/works', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          id: work.id,
          title: work.title,
          artist: work.artist,
          [field]: !work[field],
        }),
      });
      if (res.ok) {
        await fetchState();
      }
    } catch {
      // ignore
    }
  };

  const handleDownloadAuditCsv = async () => {
    const token = await getFounderToken();
    if (!token) return;
    try {
      const res = await fetch('/api/founder/clearinghouse/export.csv', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Export failed');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'bezzlepulse_clearinghouse_ledger.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      onToast?.('Downloaded verified double-entry ledger CSV.');
    } catch {
      onToast?.('Unable to export CSV right now.');
    }
  };

  const handleSavePaypalEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = await getFounderToken();
    if (!token) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/founder/clearinghouse/paypal-config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ paypalEmail: paypalEmailInput }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Failed to update PayPal email');
      onToast?.(`Saved founder PayPal payout rail: ${json.founderPaypalEmail}`);
      await fetchState();
    } catch (err) {
      onToast?.(err instanceof Error ? err.message : 'Unable to save PayPal email');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-label="Private Founder Clearinghouse & Global Royalty Engine"
      className="rounded-3xl border-2 border-amber-400/50 bg-gradient-to-br from-[#061210] via-[#0A1F1C] to-[#080B10] text-white p-6 sm:p-8 shadow-2xl space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/15 pb-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-[11px] font-black uppercase tracking-wider text-emerald-300">
            <Lock className="w-3.5 h-3.5" />
            Private Backend Core · Zero Public Access · Token-Gated
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
            Global Music &amp; Internet Clearinghouse Core (10 Cloned Systems)
          </h2>
          <p className="text-xs sm:text-sm text-white/75 max-w-3xl leading-relaxed">
            Unified server-side clearinghouse replicating Apple Music / Spotify DSP pro-rata royalty engines, SoundExchange (50/45/5), The MLC mechanicals, JACAP/ASCAP/BMI (50/50), YouTube Content ID, Google AdSense/AdX, Stripe, PayPal, and Web3 USDC on an integer-cents SHA-256 hash-chained ledger.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => void fetchState()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold border border-white/15 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Sync Backend
          </button>
          <button
            type="button"
            onClick={() => void handleDownloadAuditCsv()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 text-black hover:brightness-105 text-xs font-black cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export Audit CSV
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-xl bg-red-500/15 border border-red-400/40 p-3.5 flex items-center gap-2.5 text-xs text-red-200">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-300" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Top KPI Balances from Integer-Cents Backend */}
      {data?.state && (
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
          <div className="rounded-xl bg-black/45 border border-white/10 p-3.5">
            <p className="text-[10px] uppercase text-white/55 font-bold">Gross Inflow</p>
            <p className="font-mono text-lg font-black text-white mt-1">
              {fmtUsd(data.state.totalGrossInflowCents)}
            </p>
          </div>
          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/30 p-3.5">
            <p className="text-[10px] uppercase text-emerald-300 font-bold">Founder Treasury</p>
            <p className="font-mono text-lg font-black text-emerald-300 mt-1">
              {fmtUsd(data.state.founderTreasuryCents)}
            </p>
          </div>
          <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-3.5">
            <p className="text-[10px] uppercase text-amber-300 font-bold">Funded Pool Ready</p>
            <p className="font-mono text-lg font-black text-amber-300 mt-1">
              {fmtUsd(data.state.communityPoolAvailableCents)}
            </p>
          </div>
          <div className="rounded-xl bg-black/45 border border-white/10 p-3.5">
            <p className="text-[10px] uppercase text-white/55 font-bold">Writer / Artist Pay</p>
            <p className="font-mono text-lg font-black text-white mt-1">
              {fmtUsd(data.state.writerPayableCents)}
            </p>
          </div>
          <div className="rounded-xl bg-black/45 border border-white/10 p-3.5">
            <p className="text-[10px] uppercase text-white/55 font-bold">Publisher Pay</p>
            <p className="font-mono text-lg font-black text-white mt-1">
              {fmtUsd(data.state.publisherPayableCents)}
            </p>
          </div>
          <div className="rounded-xl bg-indigo-500/10 border border-indigo-400/30 p-3.5">
            <p className="text-[10px] uppercase text-indigo-300 font-bold">Ledger Integrity</p>
            <p className="text-xs font-mono font-black text-emerald-300 mt-1.5 flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              {data.integrity.valid
                ? `SHA-256 Valid (${data.integrity.checkedEntries})`
                : `Alert Seq #${data.integrity.brokenAtSeq}`}
            </p>
          </div>
        </div>
      )}

      {/* PayPal Business & Payout Rail Configuration (bottletorch@yahoo.com) */}
      <div className="rounded-2xl bg-sky-950/35 border border-sky-400/35 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-[10px] font-black uppercase">
              PayPal Email Active · Zero Keys Needed
            </span>
            <span className="text-xs font-mono text-white font-bold">
              {data?.state?.founderPaypalEmail || paypalEmailInput}
            </span>
          </div>
          <p className="text-xs text-white/80 leading-relaxed">
            <strong>Ready right now using only your PayPal email:</strong> Receive merch, booking, sponsor, and music distributor payouts straight to <strong>{data?.state?.founderPaypalEmail || paypalEmailInput}</strong>, and pay users via 1-click PayPal Send Money links or Batch Email CSV.
          </p>
          <p className="text-[11px] text-amber-300">
            <strong>Google AdSense Notice:</strong> AdSense does <strong>NOT</strong> pay to PayPal emails—it still requires a direct Bank Account (EFT / Wire).
          </p>
        </div>

        <form onSubmit={handleSavePaypalEmail} className="flex items-center gap-2 shrink-0">
          <input
            type="email"
            required
            value={paypalEmailInput}
            onChange={(e) => setPaypalEmailInput(e.target.value)}
            placeholder="PayPal account email"
            className="px-3 py-2 rounded-xl bg-white text-black text-xs font-bold w-56"
          />
          <button
            type="submit"
            disabled={submitting}
            className="px-3.5 py-2 rounded-xl bg-sky-400 text-black text-xs font-black hover:brightness-105 cursor-pointer disabled:opacity-50"
          >
            Save PayPal
          </button>
        </form>
      </div>

      {/* Navigation Subtabs */}
      <div className="flex flex-wrap gap-2 bg-black/40 p-1.5 rounded-2xl border border-white/10">
        {[
          { id: 'systems' as const, label: '10 Cloned Systems Matrix' },
          { id: 'ingest' as const, label: 'Record Inflow & CSV Statement Import' },
          { id: 'rights' as const, label: 'ISRC / ISWC & Black-Box Scanner' },
          { id: 'ledger' as const, label: 'SHA-256 Double-Entry Ledger' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              tab === item.id
                ? 'bg-amber-400 text-black font-black shadow-md'
                : 'text-white/75 hover:text-white hover:bg-white/5'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* TAB 1: 10 Cloned Systems */}
      {tab === 'systems' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {(data?.systems || []).map((sys, idx) => (
            <div
              key={sys.id}
              className="rounded-2xl bg-black/45 border border-white/12 p-4 flex flex-col justify-between gap-2.5"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-teal-300">
                    System #{idx + 1} · {sys.flowDirection}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      sys.configured
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                        : 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    {sys.status}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white">{sys.name}</h3>
                <p className="text-[11px] text-amber-200/90 font-semibold">
                  Models: {sys.clonesSystem}
                </p>
                <p className="text-[11px] text-white/70 leading-relaxed">{sys.notes}</p>
              </div>
              <div className="text-[10px] font-mono text-emerald-300 bg-white/5 border border-white/10 rounded-lg px-2.5 py-1.5">
                Waterfall Rule: {sys.splitRule}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: Ingest Revenue & Import CSV */}
      {tab === 'ingest' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Manual / Verified Rail Inflow */}
          <form
            onSubmit={handleIngestRevenue}
            className="rounded-2xl bg-black/45 border border-white/12 p-5 space-y-3.5"
          >
            <div className="flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-bold text-white">
                Log Real Revenue Into Waterfall Split Engine
              </h3>
            </div>
            <p className="text-[11px] text-white/65">
              Enter any real deposit or royalty payout from AdSense, Apple Music/Spotify distributor, YouTube, SoundExchange, MLC, JACAP, Stripe, or PayPal. The backend computes integer-cents waterfall splits and locks funds cleanly.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="text-[11px] text-white/70 block mb-1">Revenue Subsystem</label>
                <select
                  value={ingestSystem}
                  onChange={(e) => setIngestSystem(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white text-black text-xs font-semibold"
                >
                  <option value="adsense_adx">Google AdSense / AdX</option>
                  <option value="youtube_content_id">YouTube Content ID / Partner</option>
                  <option value="dsp_pro_rata">DSP Master (Apple Music / Spotify / DistroKid)</option>
                  <option value="soundexchange_nr">SoundExchange (50/45/5 Neighbouring)</option>
                  <option value="mlc_mechanical">The MLC (Mechanicals 50/50)</option>
                  <option value="pro_performance">PRO (JACAP / ASCAP / BMI 50/50)</option>
                  <option value="stripe_connect">Stripe Commerce / Shuttles / Merch</option>
                  <option value="web3_usdc">Web3 USDC Treasury Deposit</option>
                </select>
              </div>
              <div>
                <label className="text-[11px] text-white/70 block mb-1">Catalog Work (Optional)</label>
                <select
                  value={ingestWorkId}
                  onChange={(e) => setIngestWorkId(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white text-black text-xs font-semibold"
                >
                  <option value="">Platform-Wide Pool</option>
                  {(data?.state.works || []).map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-[11px] text-white/70 block mb-1">Gross USD Received</label>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  required
                  value={ingestAmountUsd}
                  onChange={(e) => setIngestAmountUsd(e.target.value)}
                  placeholder="e.g. 250.00"
                  className="w-full px-3 py-2 rounded-xl bg-white text-black text-xs font-bold"
                />
              </div>
              <div>
                <label className="text-[11px] text-white/70 block mb-1">Gateway Fee USD</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={ingestFeeUsd}
                  onChange={(e) => setIngestFeeUsd(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white text-black text-xs font-bold"
                />
              </div>
              <div>
                <label className="text-[11px] text-white/70 block mb-1">Community Pool %</label>
                <input
                  type="number"
                  min="0"
                  max="90"
                  value={ingestSplitPct}
                  onChange={(e) => setIngestSplitPct(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-white text-black text-xs font-bold"
                />
              </div>
              <div>
                <label className="text-[11px] text-white/70 block mb-1">Verified Streams / Views</label>
                <input
                  type="number"
                  min="0"
                  value={ingestStreams}
                  onChange={(e) => setIngestStreams(e.target.value)}
                  placeholder="e.g. 12000"
                  className="w-full px-3 py-2 rounded-xl bg-white text-black text-xs font-bold"
                />
              </div>
            </div>

            <input
              type="text"
              value={ingestDesc}
              onChange={(e) => setIngestDesc(e.target.value)}
              placeholder="Memo / Bank wire reference (optional)"
              className="w-full px-3 py-2 rounded-xl bg-white text-black text-xs font-medium"
            />

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 rounded-xl bg-emerald-400 text-black text-xs font-black hover:brightness-105 cursor-pointer disabled:opacity-50"
            >
              {submitting ? 'Executing Double-Entry Split...' : 'Execute Clearinghouse Waterfall Split'}
            </button>
          </form>

          {/* DSP / Distributor CSV Statement Importer */}
          <form
            onSubmit={handleImportCsv}
            className="rounded-2xl bg-black/45 border border-white/12 p-5 space-y-3.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-bold text-white">
                  Import DistroKid / Apple / Spotify / AdSense CSV
                </h3>
              </div>
              <label className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold cursor-pointer">
                <Upload className="w-3 h-3" />
                Upload CSV
                <input
                  type="file"
                  accept=".csv,.tsv,.txt"
                  onChange={handleCsvFileUpload}
                  className="hidden"
                />
              </label>
            </div>
            <p className="text-[11px] text-white/65">
              Upload or paste CSV statement exports from your distributor or AdSense. The parser extracts earnings &amp; stream columns and records an idempotent hash-chained batch.
            </p>

            <select
              value={csvSystem}
              onChange={(e) => setCsvSystem(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-white text-black text-xs font-semibold"
            >
              <option value="dsp_pro_rata">DistroKid / TuneCore / Apple Music / Spotify CSV</option>
              <option value="adsense_adx">Google AdSense / YouTube Report CSV</option>
              <option value="soundexchange_nr">SoundExchange Statement CSV</option>
              <option value="mlc_mechanical">The MLC Royalty Statement CSV</option>
              <option value="pro_performance">ASCAP / BMI / JACAP Statement CSV</option>
            </select>

            <textarea
              rows={5}
              value={csvText}
              onChange={(e) => setCsvText(e.target.value)}
              placeholder={'Title,Streams,Earnings\nOwna Gun Riddim,15400,48.50\nSilent Nation JA - Most Wanted,22100,72.10'}
              className="w-full px-3 py-2 rounded-xl bg-white text-black text-xs font-mono"
            />

            <button
              type="submit"
              disabled={submitting || !csvText.trim()}
              className="w-full py-2.5 rounded-xl bg-amber-400 text-black text-xs font-black hover:brightness-105 cursor-pointer disabled:opacity-50"
            >
              {submitting ? 'Parsing & Reconciling...' : 'Import & Split CSV Statement'}
            </button>
          </form>
        </div>
      )}

      {/* TAB 3: ISRC / ISWC & Black-Box Scanner */}
      {tab === 'rights' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {(data?.state.works || []).map((work) => {
              const audit = data?.unclaimedAudit.find((a) => a.workId === work.id);
              return (
                <div
                  key={work.id}
                  className="rounded-2xl bg-black/45 border border-white/12 p-4 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                        <Music className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        {work.title}
                      </h4>
                      <p className="text-xs text-white/70">{work.artist}</p>
                    </div>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        audit?.readyForFullCollection
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-400/30'
                      }`}
                    >
                      {audit?.readyForFullCollection ? '100% Registered' : 'Action Needed'}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-[10px] font-mono bg-white/5 p-2 rounded-xl border border-white/10">
                    <div>
                      <span className="text-white/50 block">ISRC</span>
                      <span className="text-white font-bold">{work.isrc || 'Missing'}</span>
                    </div>
                    <div>
                      <span className="text-white/50 block">ISWC</span>
                      <span className="text-white font-bold">{work.iswc || 'Missing'}</span>
                    </div>
                    <div>
                      <span className="text-white/50 block">PRO</span>
                      <span className="text-teal-300 font-bold">{work.proAffiliation}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => void handleToggleWorkFlag(work, 'soundExchangeRegistered')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer border ${
                        work.soundExchangeRegistered
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                          : 'bg-white/5 text-white/65 border-white/15 hover:text-white'
                      }`}
                    >
                      SoundExchange: {work.soundExchangeRegistered ? 'Registered ✓' : 'Mark Registered'}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleToggleWorkFlag(work, 'mlcRegistered')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer border ${
                        work.mlcRegistered
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                          : 'bg-white/5 text-white/65 border-white/15 hover:text-white'
                      }`}
                    >
                      The MLC: {work.mlcRegistered ? 'Registered ✓' : 'Mark Registered'}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleToggleWorkFlag(work, 'youtubeContentIdActive')}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold cursor-pointer border ${
                        work.youtubeContentIdActive
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                          : 'bg-white/5 text-white/65 border-white/15 hover:text-white'
                      }`}
                    >
                      Content ID: {work.youtubeContentIdActive ? 'Active ✓' : 'Enable'}
                    </button>
                  </div>

                  {audit && audit.missingRegistrations.length > 0 && (
                    <p className="text-[10px] text-amber-300">
                      Unclaimed Black-Box Alert: Register in{' '}
                      <strong>{audit.missingRegistrations.join(', ')}</strong> so royalties don&apos;t go uncollected.
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <form
            onSubmit={handleAddOrUpdateWork}
            className="rounded-2xl bg-black/45 border border-white/12 p-4 grid grid-cols-1 sm:grid-cols-6 gap-2.5"
          >
            <input
              type="text"
              required
              value={workTitle}
              onChange={(e) => setWorkTitle(e.target.value)}
              placeholder="Song / Riddim Title"
              className="px-3 py-2 rounded-xl bg-white text-black text-xs font-medium sm:col-span-2"
            />
            <input
              type="text"
              required
              value={workArtist}
              onChange={(e) => setWorkArtist(e.target.value)}
              placeholder="Artist / Producer"
              className="px-3 py-2 rounded-xl bg-white text-black text-xs font-medium"
            />
            <input
              type="text"
              value={workIsrc}
              onChange={(e) => setWorkIsrc(e.target.value)}
              placeholder="ISRC (optional)"
              className="px-3 py-2 rounded-xl bg-white text-black text-xs font-mono"
            />
            <select
              value={workPro}
              onChange={(e) => setWorkPro(e.target.value as RightsCatalogWork['proAffiliation'])}
              className="px-3 py-2 rounded-xl bg-white text-black text-xs font-semibold"
            >
              <option value="JACAP">JACAP</option>
              <option value="ASCAP">ASCAP</option>
              <option value="BMI">BMI</option>
              <option value="PRS">PRS</option>
              <option value="Unregistered">Unregistered</option>
            </select>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-amber-400 text-black text-xs font-black cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Work
            </button>
          </form>
        </div>
      )}

      {/* TAB 4: SHA-256 Hash-Chained Ledger */}
      {tab === 'ledger' && (
        <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
          {(data?.state.ledger || []).map((entry) => (
            <div
              key={entry.id}
              className="rounded-xl bg-black/50 border border-white/10 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/10 text-amber-300 font-bold">
                    #{entry.seq} · {entry.system}
                  </span>
                  <span className="font-mono text-[10px] text-white/50">
                    {new Date(entry.timestampIso).toLocaleString()}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-bold">
                    {entry.railStatus}
                  </span>
                </div>
                <p className="text-white font-medium">{entry.description}</p>
                <p className="font-mono text-[10px] text-white/40 truncate">
                  SHA-256: {entry.entryHash}
                </p>
              </div>
              <div className="text-right shrink-0 font-mono space-y-0.5">
                <p className="text-sm font-black text-white">{fmtUsd(entry.netCents)} net</p>
                <p className="text-[10px] text-emerald-300">
                  Founder: +{fmtUsd(entry.founderCreditCents)} · Pool:{' '}
                  {entry.communityPoolDeltaCents >= 0 ? '+' : ''}
                  {fmtUsd(entry.communityPoolDeltaCents)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
