import { useCallback, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Database,
  Download,
  ExternalLink,
  FileSpreadsheet,
  KeyRound,
  Lock,
  Music,
  Plus,
  Radio,
  RefreshCw,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import { auth } from '../firebase';
import type { SoundtrackItem } from '../types';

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
  genre?: string;
  releaseDate?: string;
  audioUrl?: string;
  artworkUrl?: string;
  proAffiliation: 'JACAP' | 'ASCAP' | 'BMI' | 'PRS' | 'Unregistered';
  soundExchangeRegistered: boolean;
  mlcRegistered: boolean;
  youtubeContentIdActive: boolean;
  dspStreamsRecorded: number;
  grossRoyaltiesCents: number;
}

interface CodeAllocationConfig {
  isrcCountryCode: string;
  isrcRegistrantCode: string;
  isrcYear: string;
  isrcNextSeq: number;
  registrantVerified: boolean;
  gs1CompanyPrefix: string;
  upcNextSeq: number;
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

interface AutopilotDaemonStats {
  enabled: boolean;
  startedAtIso: string;
  lastCycleIso: string;
  cyclesCompleted: number;
  releasesAutoPublished: number;
  lastActionSummary: string;
}

interface ClearinghouseApiPayload {
  ok: boolean;
  integrity: { valid: boolean; checkedEntries: number; brokenAtSeq?: number };
  systems: SubsystemStatus[];
  unclaimedAudit: UnclaimedAuditItem[];
  state: {
    founderPaypalEmail?: string;
    codeConfig?: CodeAllocationConfig;
    autopilot?: AutopilotDaemonStats;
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
  onPublishTrackToSite?: (track: SoundtrackItem) => void;
}

const fmtUsd = (cents: number) => `$${(cents / 100).toFixed(2)}`;

export function FounderClearinghouseConsole({
  onToast,
  onSyncCommunityPoolTopUp,
  onPublishTrackToSite,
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

  // Add work & distribution studio form state
  const [workTitle, setWorkTitle] = useState('');
  const [workArtist, setWorkArtist] = useState('');
  const [workIsrc, setWorkIsrc] = useState('');
  const [workIswc, setWorkIswc] = useState('');
  const [workUpc, setWorkUpc] = useState('');
  const [workGenre, setWorkGenre] = useState('Dancehall');
  const [workBpm, setWorkBpm] = useState('98');
  const [workAudioUrl, setWorkAudioUrl] = useState('');
  const [workArtworkUrl, setWorkArtworkUrl] = useState('');
  const [publishOnSite, setPublishOnSite] = useState(true);
  const [workPro, setWorkPro] = useState<RightsCatalogWork['proAffiliation']>('JACAP');
  const [paypalEmailInput, setPaypalEmailInput] = useState('bottletorch@yahoo.com');

  // Official ISRC / GS1 code prefix configuration
  const [cfgCountry, setCfgCountry] = useState('JM');
  const [cfgRegistrant, setCfgRegistrant] = useState('BZE');
  const [cfgYear, setCfgYear] = useState(new Date().getFullYear().toString().slice(-2));
  const [cfgGs1, setCfgGs1] = useState('');
  const [cfgVerified, setCfgVerified] = useState(false);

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
      if (json.state?.codeConfig) {
        setCfgCountry(json.state.codeConfig.isrcCountryCode || 'JM');
        setCfgRegistrant(json.state.codeConfig.isrcRegistrantCode || 'BZE');
        setCfgYear(json.state.codeConfig.isrcYear || '26');
        setCfgGs1(json.state.codeConfig.gs1CompanyPrefix || '');
        setCfgVerified(Boolean(json.state.codeConfig.registrantVerified));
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

  const publishWorkToOnSiteCatalog = (params: {
    id?: string;
    title: string;
    artist: string;
    genre?: string;
    bpm?: number;
    isrc?: string;
    audioUrl?: string;
    artworkUrl?: string;
  }) => {
    if (!onPublishTrackToSite) return;
    const genreLower = (params.genre || 'Dancehall').toLowerCase();
    const listenLink =
      params.audioUrl?.trim() ||
      `https://bezzlepulse.tech/?track=${encodeURIComponent(params.title)}`;
    onPublishTrackToSite({
      id: params.id || `site-release-${Date.now().toString(36)}`,
      artist: params.artist,
      title: params.title,
      parishOrCity: 'Saint Thomas · BEZZLE BEZZLE ENT.',
      genre: params.genre || 'Dancehall',
      musicCategory: genreLower.includes('reggae') ? 'reggae' : 'dancehall',
      bpm: Number.isFinite(params.bpm) && (params.bpm || 0) > 40 ? Number(params.bpm) : 98,
      riddimStyle: genreLower.includes('reggae') ? 'one_drop_roots' : 'dancehall_bounce',
      featuredSpot: true,
      pairedEnvironment: 'both',
      vibeNote: `Official BEZZLE BEZZLE ENT. release${params.isrc ? ` · ISRC: ${params.isrc}` : ''}`,
      listenUrl: listenLink,
      customAudioUrl: params.audioUrl?.trim() || undefined,
      artworkUrl: params.artworkUrl?.trim() || undefined,
    });
  };

  const handleSaveCodeConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = await getFounderToken();
    if (!token) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/founder/clearinghouse/code-config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          isrcCountryCode: cfgCountry,
          isrcRegistrantCode: cfgRegistrant,
          isrcYear: cfgYear,
          gs1CompanyPrefix: cfgGs1,
          registrantVerified: cfgVerified,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Failed to save code prefix');
      onToast?.(
        `Saved code generator prefix: ${json.codeConfig.isrcCountryCode}-${json.codeConfig.isrcRegistrantCode}-${json.codeConfig.isrcYear}-XXXXX`,
      );
      await fetchState();
    } catch (err) {
      onToast?.(err instanceof Error ? err.message : 'Unable to save prefix');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGenerateNextCodes = async (targetWorkId?: string) => {
    const token = await getFounderToken();
    if (!token) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/founder/clearinghouse/generate-codes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          workId: targetWorkId,
          includeUpc: Boolean(cfgGs1.trim()),
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Unable to generate code');
      if (!targetWorkId) {
        setWorkIsrc(json.isrc);
        if (json.upc) setWorkUpc(json.upc);
      }
      onToast?.(
        `Generated ISRC ${json.isrcFormatted}${json.upc ? ` + GS1 UPC ${json.upc}` : ''}`,
      );
      await fetchState();
    } catch (err) {
      onToast?.(err instanceof Error ? err.message : 'Code generation failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadReleasePack = (work: RightsCatalogWork, format: 'csv' | 'json') => {
    const label = 'BEZZLE BEZZLE ENT.';
    const paypal = data?.state?.founderPaypalEmail || paypalEmailInput || 'bottletorch@yahoo.com';
    const releasePayload = {
      schema: 'DDEX-ERN-Metadata-Draft-v1',
      label,
      payoutPayPalEmail: paypal,
      title: work.title,
      primaryArtist: work.artist,
      isrc: work.isrc || 'ASSIGN_VIA_DISTRIBUTOR_OR_IFPI',
      upc: work.upc || 'ASSIGN_FREE_VIA_DISTRIBUTOR',
      iswc: work.iswc || 'PENDING_FROM_PRO',
      proAffiliation: work.proAffiliation,
      genre: work.genre || 'Dancehall',
      releaseDate: work.releaseDate || new Date().toISOString().slice(0, 10),
      audioSourceUrl: work.audioUrl || '',
      artworkUrl: work.artworkUrl || '',
      registrations: {
        soundExchange: work.soundExchangeRegistered,
        theMlc: work.mlcRegistered,
        youtubeContentId: work.youtubeContentIdActive,
      },
      distributionDestinations: [
        'BezzlePulse (Live On-Site)',
        'DistroKid / TuneCore -> Spotify, Apple Music, TikTok, Instagram',
        'JACAP / ASCAP / BMI',
        'SoundExchange',
        'The MLC',
      ],
    };

    let content = '';
    let mime = 'application/json;charset=utf-8';
    let ext = 'json';
    if (format === 'csv') {
      const esc = (v: unknown) => {
        const raw = String(v ?? '');
        const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
        return `"${safe.replace(/"/g, '""')}"`;
      };
      const headers = [
        'Title',
        'PrimaryArtist',
        'Label',
        'ISRC',
        'UPC',
        'ISWC',
        'PRO',
        'Genre',
        'ReleaseDate',
        'AudioURL',
        'ArtworkURL',
        'PayoutPayPalEmail',
      ].join(',');
      const row = [
        esc(releasePayload.title),
        esc(releasePayload.primaryArtist),
        esc(releasePayload.label),
        esc(releasePayload.isrc),
        esc(releasePayload.upc),
        esc(releasePayload.iswc),
        esc(releasePayload.proAffiliation),
        esc(releasePayload.genre),
        esc(releasePayload.releaseDate),
        esc(releasePayload.audioSourceUrl),
        esc(releasePayload.artworkUrl),
        esc(releasePayload.payoutPayPalEmail),
      ].join(',');
      content = `${headers}\n${row}`;
      mime = 'text/csv;charset=utf-8';
      ext = 'csv';
    } else {
      content = JSON.stringify(releasePayload, null, 2);
    }

    const slug = work.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40) || 'release';
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slug}_release_pack.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    onToast?.(`Exported ${format.toUpperCase()} Distributor Release Pack for "${work.title}".`);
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
          upc: workUpc,
          genre: workGenre,
          audioUrl: workAudioUrl,
          artworkUrl: workArtworkUrl,
          proAffiliation: workPro,
          youtubeContentIdActive: true,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) throw new Error(json.error || 'Failed to save work');

      if (publishOnSite && onPublishTrackToSite) {
        publishWorkToOnSiteCatalog({
          title: workTitle,
          artist: workArtist,
          genre: workGenre,
          bpm: Number(workBpm),
          isrc: workIsrc,
          audioUrl: workAudioUrl,
          artworkUrl: workArtworkUrl,
        });
      }

      setWorkTitle('');
      setWorkArtist('');
      setWorkIsrc('');
      setWorkIswc('');
      setWorkUpc('');
      setWorkAudioUrl('');
      setWorkArtworkUrl('');
      onToast?.(
        publishOnSite
          ? 'Saved codes & distributed live to BezzlePulse Sound System!'
          : 'Saved musical work & ISRC/UPC rights record to clearinghouse.',
      );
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

      {/* Server-Side 24/7 Autonomous Autopilot Daemon */}
      {data?.state?.autopilot && (
        <div className="rounded-2xl bg-emerald-950/35 border border-emerald-400/35 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold text-emerald-300">
                {data.state.autopilot.enabled
                  ? '24/7 Server Autopilot Active'
                  : 'Server Autopilot Paused'}
              </span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span className="font-mono text-white/80">
                {data.state.autopilot.cyclesCompleted} server cycles
              </span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span className="font-mono text-white/80">
                {data.state.autopilot.releasesAutoPublished} auto-published
              </span>
            </div>
            <p className="text-xs text-white/75">
              {data.state.autopilot.lastActionSummary} (Last check:{' '}
              {new Date(data.state.autopilot.lastCycleIso).toLocaleTimeString()}) — runs continuously on the backend even when your browser is closed.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={submitting}
              onClick={async () => {
                const token = await getFounderToken();
                if (!token) return;
                setSubmitting(true);
                try {
                  await fetch('/api/founder/clearinghouse/autopilot', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                      Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ runNow: true }),
                  });
                  onToast?.('Executed 24/7 Autopilot Cycle on server.');
                  await fetchState();
                } finally {
                  setSubmitting(false);
                }
              }}
              className="px-3 py-1.5 rounded-xl bg-emerald-400 text-black text-xs font-black cursor-pointer"
            >
              Run Cycle Now
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={async () => {
                const token = await getFounderToken();
                if (!token) return;
                setSubmitting(true);
                try {
                  await fetch('/api/founder/clearinghouse/autopilot', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                      Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ enabled: !data.state.autopilot?.enabled }),
                  });
                  await fetchState();
                } finally {
                  setSubmitting(false);
                }
              }}
              className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/15 cursor-pointer"
            >
              {data.state.autopilot.enabled ? 'Pause Server Agent' : 'Enable Server Agent'}
            </button>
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
          { id: 'rights' as const, label: 'Distribute & Codes Studio' },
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

      {/* TAB 3: Self-Distribution & ISRC/UPC Code Studio */}
      {tab === 'rights' && (
        <div className="space-y-5">
          {/* Honest Breakdown: On-Site vs Global DSPs & Official Code Ownership */}
          <div className="rounded-2xl bg-gradient-to-br from-emerald-950/60 via-black/60 to-amber-950/40 border border-emerald-400/35 p-4 sm:p-5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
                <Radio className="w-4 h-4 text-emerald-400" />
                In-Site Distribution &amp; Official Code Generator Rules
              </h3>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${
                  cfgVerified
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-400/40'
                }`}
              >
                {cfgVerified
                  ? `Official Prefix Verified (${cfgCountry}-${cfgRegistrant})`
                  : `Draft Label Prefix (${cfgCountry}-${cfgRegistrant})`}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-[11px] text-white/80 leading-relaxed">
              <div className="rounded-xl bg-black/45 border border-white/10 p-3">
                <span className="font-bold text-emerald-300 block mb-0.5">
                  1. Distribute Directly on BezzlePulse
                </span>
                Publish songs live into your own Radio / Sound System catalog below. Every stream builds AdSense + direct PayPal support to <strong>bottletorch@yahoo.com</strong> immediately.
              </div>
              <div className="rounded-xl bg-black/45 border border-white/10 p-3">
                <span className="font-bold text-amber-300 block mb-0.5">
                  2. Create Codes Here (ISRC &amp; GS1 UPC)
                </span>
                Once you register your 3-character Registrant Code with{' '}
                <a
                  href="https://www.riaa.com/resources-learning/isrc/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-amber-200"
                >
                  RIAA / IFPI / JAMMS
                </a>
                , this generator assigns sequential non-colliding ISRCs forever (plus GS1 check-digit UPCs if you own a GS1 prefix). <strong>ISWCs</strong> always come from your PRO (JACAP / ASCAP / BMI).
              </div>
              <div className="rounded-xl bg-black/45 border border-white/10 p-3">
                <span className="font-bold text-sky-300 block mb-0.5">
                  3. Apple Music / Spotify / TikTok Delivery
                </span>
                Apple &amp; Spotify do not accept uploads directly from independent sites—they require an approved DDEX aggregator (DistroKid, TuneCore, Symphonic). Export each track&apos;s <strong>Release CSV / DDEX JSON</strong> below for fast upload (or let DistroKid assign free ISRCs/UPCs).
              </div>
            </div>
          </div>

          {/* Code Prefix Configurator + Publish Release Form */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* Prefix Settings */}
            <form
              onSubmit={handleSaveCodeConfig}
              className="rounded-2xl bg-black/45 border border-white/12 p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                  <KeyRound className="w-4 h-4 text-amber-400" />
                  Label Code Prefix Settings
                </h4>
                <span className="text-[10px] font-mono text-emerald-300">
                  Next: #{String(data?.state?.codeConfig?.isrcNextSeq ?? 20).padStart(5, '0')}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-[10px] text-white/60 block mb-1">Country (2)</label>
                  <input
                    type="text"
                    maxLength={2}
                    required
                    value={cfgCountry}
                    onChange={(e) => setCfgCountry(e.target.value.toUpperCase())}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white text-black text-xs font-mono font-bold uppercase"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-white/60 block mb-1">Registrant (3)</label>
                  <input
                    type="text"
                    maxLength={3}
                    required
                    value={cfgRegistrant}
                    onChange={(e) => setCfgRegistrant(e.target.value.toUpperCase())}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white text-black text-xs font-mono font-bold uppercase"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-white/60 block mb-1">Year (2)</label>
                  <input
                    type="text"
                    maxLength={2}
                    required
                    value={cfgYear}
                    onChange={(e) => setCfgYear(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white text-black text-xs font-mono font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-white/60 block mb-1">
                  GS1 Company Prefix (6–9 digits, optional for UPCs)
                </label>
                <input
                  type="text"
                  maxLength={9}
                  value={cfgGs1}
                  onChange={(e) => setCfgGs1(e.target.value.replace(/\D/g, ''))}
                  placeholder="Leave blank if distributor assigns UPC"
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white text-black text-xs font-mono"
                />
              </div>

              <label className="flex items-start gap-2 text-[11px] text-white/80 cursor-pointer">
                <input
                  type="checkbox"
                  checked={cfgVerified}
                  onChange={(e) => setCfgVerified(e.target.checked)}
                  className="mt-0.5 accent-emerald-400"
                />
                <span>
                  I registered this 3-character Registrant Code with JAMMS / IFPI / RIAA.
                </span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold border border-white/15 cursor-pointer"
              >
                Save Prefix Settings
              </button>
            </form>

            {/* New Release + Code Generation + On-Site Distribution */}
            <form
              onSubmit={handleAddOrUpdateWork}
              className="lg:col-span-2 rounded-2xl bg-black/45 border border-white/12 p-4 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
                  <Plus className="w-4 h-4 text-emerald-400" />
                  Create Release, Assign Codes &amp; Distribute on Site
                </h4>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => void handleGenerateNextCodes()}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-400 text-black text-[11px] font-black hover:brightness-105 cursor-pointer"
                >
                  <KeyRound className="w-3 h-3" />
                  Generate Next ISRC{cfgGs1 ? ' + UPC' : ''}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input
                  type="text"
                  required
                  value={workTitle}
                  onChange={(e) => setWorkTitle(e.target.value)}
                  placeholder="Song / Riddim Title *"
                  className="px-3 py-2 rounded-xl bg-white text-black text-xs font-medium"
                />
                <input
                  type="text"
                  required
                  value={workArtist}
                  onChange={(e) => setWorkArtist(e.target.value)}
                  placeholder="Artist / Producer *"
                  className="px-3 py-2 rounded-xl bg-white text-black text-xs font-medium"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={workGenre}
                    onChange={(e) => setWorkGenre(e.target.value)}
                    placeholder="Genre"
                    className="px-2.5 py-2 rounded-xl bg-white text-black text-xs font-medium"
                  />
                  <input
                    type="number"
                    min={50}
                    max={200}
                    value={workBpm}
                    onChange={(e) => setWorkBpm(e.target.value)}
                    placeholder="BPM"
                    className="px-2.5 py-2 rounded-xl bg-white text-black text-xs font-mono"
                  />
                </div>
                <input
                  type="text"
                  value={workIsrc}
                  onChange={(e) => setWorkIsrc(e.target.value.toUpperCase())}
                  placeholder="ISRC (click Generate above)"
                  className="px-3 py-2 rounded-xl bg-white text-black text-xs font-mono"
                />
                <input
                  type="text"
                  value={workUpc}
                  onChange={(e) => setWorkUpc(e.target.value)}
                  placeholder="UPC (optional / distributor)"
                  className="px-3 py-2 rounded-xl bg-white text-black text-xs font-mono"
                />
                <select
                  value={workPro}
                  onChange={(e) => setWorkPro(e.target.value as RightsCatalogWork['proAffiliation'])}
                  className="px-3 py-2 rounded-xl bg-white text-black text-xs font-semibold"
                >
                  <option value="JACAP">PRO: JACAP (Jamaica)</option>
                  <option value="ASCAP">PRO: ASCAP</option>
                  <option value="BMI">PRO: BMI</option>
                  <option value="PRS">PRO: PRS (UK)</option>
                  <option value="Unregistered">PRO: Unregistered</option>
                </select>
                <input
                  type="url"
                  value={workAudioUrl}
                  onChange={(e) => setWorkAudioUrl(e.target.value)}
                  placeholder="Direct MP3/M4A Audio URL (for on-site player)"
                  className="px-3 py-2 rounded-xl bg-white text-black text-xs font-medium sm:col-span-2"
                />
                <input
                  type="url"
                  value={workArtworkUrl}
                  onChange={(e) => setWorkArtworkUrl(e.target.value)}
                  placeholder="Cover Art URL (optional)"
                  className="px-3 py-2 rounded-xl bg-white text-black text-xs font-medium"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <label className="flex items-center gap-2 text-xs text-emerald-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={publishOnSite}
                    onChange={(e) => setPublishOnSite(e.target.checked)}
                    className="accent-emerald-400"
                  />
                  Publish live to BezzlePulse Sound System right now
                </label>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-400 text-black text-xs font-black hover:brightness-105 cursor-pointer disabled:opacity-50"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Save Release &amp; Distribute on Site
                </button>
              </div>
            </form>
          </div>

          {/* Catalog Works & Per-Release Distributor Pack Export */}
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

                  <div className="grid grid-cols-4 gap-2 text-[10px] font-mono bg-white/5 p-2 rounded-xl border border-white/10">
                    <div>
                      <span className="text-white/50 block">ISRC</span>
                      <span className="text-white font-bold break-all">
                        {work.isrc || 'Missing'}
                      </span>
                    </div>
                    <div>
                      <span className="text-white/50 block">UPC</span>
                      <span className="text-white font-bold break-all">
                        {work.upc || 'Distributor'}
                      </span>
                    </div>
                    <div>
                      <span className="text-white/50 block">ISWC</span>
                      <span className="text-white font-bold break-all">
                        {work.iswc || 'From PRO'}
                      </span>
                    </div>
                    <div>
                      <span className="text-white/50 block">PRO</span>
                      <span className="text-teal-300 font-bold">{work.proAffiliation}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => void handleToggleWorkFlag(work, 'soundExchangeRegistered')}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer border ${
                        work.soundExchangeRegistered
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                          : 'bg-white/5 text-white/65 border-white/15 hover:text-white'
                      }`}
                    >
                      SoundExchange: {work.soundExchangeRegistered ? '✓' : 'Mark'}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleToggleWorkFlag(work, 'mlcRegistered')}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer border ${
                        work.mlcRegistered
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                          : 'bg-white/5 text-white/65 border-white/15 hover:text-white'
                      }`}
                    >
                      The MLC: {work.mlcRegistered ? '✓' : 'Mark'}
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleToggleWorkFlag(work, 'youtubeContentIdActive')}
                      className={`px-2 py-1 rounded-lg text-[10px] font-bold cursor-pointer border ${
                        work.youtubeContentIdActive
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                          : 'bg-white/5 text-white/65 border-white/15 hover:text-white'
                      }`}
                    >
                      Content ID: {work.youtubeContentIdActive ? '✓' : 'Enable'}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-white/10">
                    {!work.isrc && (
                      <button
                        type="button"
                        disabled={submitting}
                        onClick={() => void handleGenerateNextCodes(work.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-400 text-black text-[10px] font-black cursor-pointer"
                      >
                        <KeyRound className="w-3 h-3" />
                        Assign ISRC
                      </button>
                    )}
                    {onPublishTrackToSite && (
                      <button
                        type="button"
                        onClick={() => {
                          publishWorkToOnSiteCatalog({
                            id: work.id,
                            title: work.title,
                            artist: work.artist,
                            genre: work.genre,
                            isrc: work.isrc,
                            audioUrl: work.audioUrl,
                            artworkUrl: work.artworkUrl,
                          });
                          onToast?.(`Published "${work.title}" live to BezzlePulse Sound System.`);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-400/35 hover:bg-emerald-500/30 text-[10px] font-bold cursor-pointer"
                      >
                        <Radio className="w-3 h-3" />
                        Push to Site
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDownloadReleasePack(work, 'csv')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold cursor-pointer"
                    >
                      <Download className="w-3 h-3" />
                      Release CSV
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadReleasePack(work, 'json')}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold cursor-pointer"
                    >
                      <Download className="w-3 h-3" />
                      DDEX JSON
                    </button>
                    <a
                      href={`/api/distribution/ddex/${work.id}.xml`}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-500/20 text-sky-200 border border-sky-400/30 hover:bg-sky-500/30 text-[10px] font-bold"
                    >
                      <Download className="w-3 h-3" />
                      DDEX XML
                    </a>
                    <a
                      href="https://distrokid.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[10px] text-sky-300 hover:underline ml-auto"
                    >
                      DistroKid
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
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
