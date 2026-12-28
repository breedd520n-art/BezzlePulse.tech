import { useCallback, useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Download,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  FileCheck2,
} from 'lucide-react';
import { auth } from '../firebase';

interface FounderCommerceOrder {
  id: string;
  orderNumber: string;
  itemTitle: string;
  quantity: number;
  variant: string;
  customNotes: string;
  buyerName: string;
  buyerEmail: string;
  paymentRail: string;
  totalCents: number;
  fulfillmentCode: string;
  status: string;
  ledgerHash?: string;
  createdAtIso: string;
}

interface FounderCommerceAndCodePanelProps {
  onToast?: (msg: string) => void;
}

export function FounderCommerceAndCodePanel({ onToast }: FounderCommerceAndCodePanelProps) {
  const [orders, setOrders] = useState<FounderCommerceOrder[]>([]);
  const [summary, setSummary] = useState({ pending: 0, confirmed: 0, totalOrders: 0 });
  const [isLoadingOrders, setIsLoadingOrders] = useState(false);
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [ordersError, setOrdersError] = useState<string | null>(null);

  const [modules, setModules] = useState<Array<{ path: string; code: string }>>([]);
  const [selectedModulePath, setSelectedModulePath] = useState('orizen-global-backend.ts');
  const [isCodeExpanded, setIsCodeExpanded] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);

  const [chainAudit, setChainAudit] = useState<{
    valid: boolean;
    persistedOnDisk: boolean;
    checkedEntries: number;
    headSeq: number;
    headHash: string;
    duplicatesDetected: string[];
    balanceAudit?: {
      matchesLedgerSums: boolean;
      computedGrossCents: number;
      computedFounderTreasuryCents: number;
      computedCommunityPoolCents: number;
    };
    reason?: string;
  } | null>(null);
  const [reconReports, setReconReports] = useState<Array<{
    batchId: string;
    provider: string;
    statementPeriod: string;
    reconciledAtIso: string;
    totalLines: number;
    matchedCount: number;
    ingestedCount: number;
    duplicateCount: number;
    mismatchCount: number;
    unrecordedCount: number;
    unsettledCount: number;
    ledgerIntegrityValid: boolean;
  }>>([]);
  const [isVerifyingChain, setIsVerifyingChain] = useState(false);
  const [isRunningRecon, setIsRunningRecon] = useState(false);

  const activeModule =
    modules.find((m) => m.path === selectedModulePath) || modules[0] || null;
  const sourceCode = activeModule?.code || '';
  const sourceFilename = (activeModule?.path || 'orizen-global-backend.ts').split('/').pop() || 'orizen-global-backend.ts';

  const fetchFounderToken = async (): Promise<string | null> => {
    try {
      return (await auth.currentUser?.getIdToken()) || null;
    } catch {
      return null;
    }
  };

  const loadOrders = useCallback(async () => {
    setIsLoadingOrders(true);
    setOrdersError(null);
    try {
      const token = await fetchFounderToken();
      if (!token) {
        setOrdersError('Sign in with your verified founder Google account to review incoming orders.');
        setIsLoadingOrders(false);
        return;
      }
      const res = await fetch('/api/commerce/orders', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = (await res.json()) as {
        ok?: boolean;
        orders?: FounderCommerceOrder[];
        summaryUsd?: { pending: number; confirmed: number; totalOrders: number };
        error?: string;
      };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Could not load incoming marketplace orders.');
      }
      setOrders(data.orders || []);
      if (data.summaryUsd) setSummary(data.summaryUsd);
    } catch (err) {
      setOrdersError(err instanceof Error ? err.message : 'Unable to fetch orders.');
    } finally {
      setIsLoadingOrders(false);
    }
  }, []);

  const loadSourceCode = useCallback(async () => {
    try {
      const res = await fetch('/api/orizen/source-code', { cache: 'no-store' });
      const data = (await res.json()) as {
        ok?: boolean;
        filename?: string;
        code?: string;
        modules?: Array<{ path: string; code: string }>;
      };
      if (res.ok && data.ok) {
        const list: Array<{ path: string; code: string }> = [];
        if (data.code) {
          list.push({ path: data.filename || 'orizen-global-backend.ts', code: data.code });
        }
        if (Array.isArray(data.modules)) {
          for (const mod of data.modules) {
            if (mod?.path && mod?.code) list.push(mod);
          }
        }
        setModules(list);
      }
    } catch {
      // Ignore silent failure
    }
  }, []);

  const verifyChainAndReports = useCallback(async () => {
    setIsVerifyingChain(true);
    try {
      const token = await fetchFounderToken();
      if (!token) return;
      const [verifyRes, reportRes] = await Promise.all([
        fetch('/api/orizen/monetization/ledger/verify', {
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        }),
        fetch('/api/orizen/reconciliation/report', {
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        }),
      ]);
      const vData = (await verifyRes.json()) as { integrity?: typeof chainAudit };
      const rData = (await reportRes.json()) as { recentReports?: typeof reconReports };
      if (vData.integrity) setChainAudit(vData.integrity);
      if (Array.isArray(rData.recentReports)) setReconReports(rData.recentReports);
    } catch {
      // Ignore silent failure
    } finally {
      setIsVerifyingChain(false);
    }
  }, []);

  const handleRunSampleReconciliation = async () => {
    setIsRunningRecon(true);
    try {
      const token = await fetchFounderToken();
      if (!token) throw new Error('Founder sign-in token required.');
      const res = await fetch('/api/orizen/reconciliation/statements', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          provider: 'aruengo_dry_run',
          statementPeriod: new Date().toISOString().slice(0, 7),
          autoIngestVerified: false,
          lines: [
            {
              externalId: 'SAMPLE-SETTLED-001',
              statementDate: new Date().toISOString().slice(0, 10),
              currency: 'USD',
              stream: 'stripe_commerce',
              grossCents: 4500,
              feeCents: 160,
              netCents: 4340,
              status: 'settled',
              evidenceRef: 'OG-BP-DRY-RUN-1',
            },
            {
              externalId: 'SAMPLE-PENDING-002',
              statementDate: new Date().toISOString().slice(0, 10),
              currency: 'USD',
              stream: 'paypal_direct',
              grossCents: 9500,
              feeCents: 310,
              netCents: 9190,
              status: 'pending',
              evidenceRef: 'OG-BP-DRY-RUN-2',
            },
          ],
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        report?: (typeof reconReports)[number];
        error?: string;
      };
      if (!res.ok || !data.ok || !data.report) {
        throw new Error(data.error || 'Reconciliation dry-run failed.');
      }
      setReconReports((prev) => [data.report!, ...prev].slice(0, 10));
      onToast?.(`Dry-run reconciliation complete (${data.report.batchId}): ${data.report.unrecordedCount} unrecorded, ${data.report.unsettledCount} unsettled.`);
      void verifyChainAndReports();
    } catch (err) {
      onToast?.(err instanceof Error ? err.message : 'Unable to run reconciliation check.');
    } finally {
      setIsRunningRecon(false);
    }
  };

  useEffect(() => {
    void loadOrders();
    void loadSourceCode();
    void verifyChainAndReports();
  }, [loadOrders, loadSourceCode, verifyChainAndReports]);

  const handleConfirmOrder = async (orderId: string) => {
    setConfirmingId(orderId);
    try {
      const token = await fetchFounderToken();
      if (!token) throw new Error('Founder sign-in token required.');
      const res = await fetch(`/api/commerce/orders/${encodeURIComponent(orderId)}/confirm`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });
      const data = (await res.json()) as {
        ok?: boolean;
        order?: FounderCommerceOrder;
        message?: string;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.order) {
        throw new Error(data.error || 'Failed to confirm order.');
      }
      setOrders((prev) => prev.map((o) => (o.id === data.order!.id ? data.order! : o)));
      onToast?.(data.message || 'Order confirmed & credited to 50/50 ledger.');
      void loadOrders();
    } catch (err) {
      onToast?.(err instanceof Error ? err.message : 'Unable to confirm order.');
    } finally {
      setConfirmingId(null);
    }
  };

  const handleCopyCode = () => {
    if (!sourceCode) return;
    try {
      void navigator.clipboard?.writeText(sourceCode).catch(() => undefined);
    } catch {
      // ignore
    }
    setCopiedCode(true);
    onToast?.('Copied Orize’n Global backend source code to clipboard.');
    window.setTimeout(() => setCopiedCode(false), 2500);
  };

  const handleSaveLocalFile = () => {
    if (!sourceCode) return;
    const blob = new Blob([sourceCode], { type: 'text/typescript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = sourceFilename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    onToast?.(`Saved ${sourceFilename} directly to your device.`);
  };

  return (
    <div className="space-y-6">
      {/* 1. Marketplace Orders Verification Desk */}
      <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_-6px_rgba(11,37,35,0.08)] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3DAC9] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#0B2523]">
                10-Stream Marketplace Orders &amp; Ledger Settlement
              </h3>
              <p className="text-xs text-[#526562]">
                Verify incoming PayPal / USDT BEP-20 / Card orders and credit the 50/50 Orize&apos;n SHA-256 ledger in one click.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={isLoadingOrders}
            onClick={() => void loadOrders()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] hover:border-[#0F766E] text-xs font-semibold text-[#0B2523] cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoadingOrders ? 'animate-spin' : ''}`} />
            Refresh Orders
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9]">
            <p className="text-xs text-[#526562]">Pending Verification</p>
            <p className="text-2xl font-bold font-mono text-[#B45309] mt-1 tabular-nums">
              ${summary.pending.toFixed(2)}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
            <p className="text-xs text-emerald-900">Confirmed &amp; Credited</p>
            <p className="text-2xl font-bold font-mono text-emerald-800 mt-1 tabular-nums">
              ${summary.confirmed.toFixed(2)}
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9]">
            <p className="text-xs text-[#526562]">Total Marketplace Orders</p>
            <p className="text-2xl font-bold font-mono text-[#0B2523] mt-1 tabular-nums">
              {summary.totalOrders}
            </p>
          </div>
        </div>

        {ordersError && (
          <p className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
            {ordersError}
          </p>
        )}

        {orders.length === 0 && !ordersError ? (
          <div className="p-6 text-center rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] text-xs text-[#526562]">
            No marketplace orders yet. Orders submitted from the 10-stream Marketplace tab will appear here for confirmation.
          </div>
        ) : (
          <div className="space-y-3 max-h-[340px] overflow-y-auto pr-1">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] flex flex-wrap items-center justify-between gap-4 text-xs"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-sm text-[#0B2523]">{ord.itemTitle}</span>
                    <span className="font-mono text-[11px] bg-white px-2 py-0.5 rounded border border-[#E3DAC9]">
                      {ord.orderNumber}
                    </span>
                    <span className="font-mono text-[11px] text-[#0F766E] font-semibold">
                      {ord.fulfillmentCode}
                    </span>
                  </div>
                  <p className="text-[#526562]">
                    {ord.buyerName} ({ord.buyerEmail}) · {ord.variant} · Qty {ord.quantity} ·{' '}
                    <strong className="text-[#0B2523] tabular-nums">
                      ${(ord.totalCents / 100).toFixed(2)} via {ord.paymentRail}
                    </strong>
                  </p>
                  {ord.customNotes && (
                    <p className="text-[11px] text-[#425754]">Note: {ord.customNotes}</p>
                  )}
                  {ord.ledgerHash && (
                    <p className="text-[10px] font-mono text-emerald-700 truncate">
                      SHA-256 Credited: {ord.ledgerHash}
                    </p>
                  )}
                </div>

                <div className="shrink-0">
                  {ord.status === 'Paid & Fulfilled' ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Paid &amp; Credited
                    </span>
                  ) : (
                    <button
                      type="button"
                      disabled={confirmingId === ord.id}
                      onClick={() => void handleConfirmOrder(ord.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white font-semibold cursor-pointer disabled:opacity-60"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {confirmingId === ord.id ? 'Crediting...' : 'Confirm Payment & Credit Ledger'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 1.5. ARUENGO Read-Only Hash-Chain Audit & Reconciliation Engine */}
      <div className="panel-watermark bg-white border border-[#0F766E]/30 rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_-6px_rgba(15,118,110,0.08)] space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3DAC9] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#D97706]/10 text-[#D97706] flex items-center justify-center shrink-0">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#0B2523]">
                ARUENGO Hash-Chain Integrity &amp; Statement Reconciliation
              </h3>
              <p className="text-xs text-[#526562]">
                Strictly read-only chain verification (seq, prevHash, SHA-256 digest, duplicates &amp; sum audit) plus external statement matching.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={isVerifyingChain}
              onClick={() => void verifyChainAndReports()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] hover:border-[#0F766E] text-xs font-semibold text-[#0B2523] cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isVerifyingChain ? 'animate-spin' : ''}`} />
              Verify Full Chain
            </button>
            <button
              type="button"
              disabled={isRunningRecon}
              onClick={() => void handleRunSampleReconciliation()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              {isRunningRecon ? 'Running Dry-Run...' : 'Run Dry-Run Reconciliation'}
            </button>
          </div>
        </div>

        {chainAudit && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9]">
              <p className="text-[#526562]">Chain Status</p>
              <p className={`text-base font-bold mt-1 ${chainAudit.valid ? 'text-emerald-700' : 'text-red-700'}`}>
                {chainAudit.valid ? 'Valid & Balanced' : `Check Failed: ${chainAudit.reason || 'Mismatch'}`}
              </p>
              <p className="text-[11px] text-[#526562] mt-0.5 tabular-nums">
                {chainAudit.checkedEntries} entries · Head seq #{chainAudit.headSeq}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9]">
              <p className="text-[#526562]">Disk Persistence</p>
              <p className="text-base font-bold text-[#0B2523] mt-1">
                {chainAudit.persistedOnDisk ? 'Persisted (Read-Only Check)' : 'In-Memory Genesis Only'}
              </p>
              <p className="text-[11px] text-[#526562] mt-0.5">
                GET checks never create or modify disk files
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9]">
              <p className="text-[#526562]">Head SHA-256 Digest</p>
              <p className="font-mono text-[11px] font-bold text-[#0F766E] mt-1.5 break-all">
                {chainAudit.headHash || '—'}
              </p>
            </div>
          </div>
        )}

        {reconReports.length > 0 && (
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#0B2523]">Recent Reconciliation Batches</p>
            {reconReports.slice(0, 3).map((rep) => (
              <div
                key={rep.batchId}
                className="p-3.5 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <span className="font-mono font-semibold text-[#0B2523]">
                  {rep.batchId} · {rep.provider} ({rep.statementPeriod})
                </span>
                <span className="text-[#526562] tabular-nums">
                  {rep.matchedCount} matched · {rep.ingestedCount} ingested · {rep.duplicateCount} dup · {rep.mismatchCount} mismatch · {rep.unrecordedCount} unrecorded · {rep.unsettledCount} unsettled
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 2. Orize'n Global Standalone Backend Source Code Viewer (No External Link Required) */}
      <div className="panel-watermark bg-[#071A18] text-[#FAF7F0] border border-[#0F766E]/40 rounded-3xl p-6 sm:p-8 shadow-lg space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#D97706]/20 text-[#F59E0B] flex items-center justify-center shrink-0">
              <Code2 className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F59E0B]">
                Orize&apos;n Global · Joel Samuel Oakley (Bishmeezy Bezzle Bezzle)
              </p>
              <h3 className="text-lg font-bold text-white">
                Complete Orize&apos;n Global &amp; Backend Modules ({sourceFilename})
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyCode}
              disabled={!sourceCode}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedCode ? 'Copied Full File!' : 'Copy Full File'}
            </button>
            <button
              type="button"
              onClick={handleSaveLocalFile}
              disabled={!sourceCode}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              Save {sourceFilename}
            </button>
            <button
              type="button"
              onClick={() => setIsCodeExpanded((prev) => !prev)}
              className="px-3 py-2 rounded-xl bg-white/5 hover:bg-white/15 text-[#9AC0BA] text-xs font-semibold cursor-pointer"
            >
              {isCodeExpanded ? 'Hide Source' : 'Show Source'}
            </button>
          </div>
        </div>

        {modules.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {modules.map((mod) => (
              <button
                key={mod.path}
                type="button"
                onClick={() => setSelectedModulePath(mod.path)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                  selectedModulePath === mod.path
                    ? 'bg-[#0F766E] text-white font-semibold'
                    : 'bg-white/10 text-[#D3DEDB] hover:bg-white/20'
                }`}
              >
                {mod.path} ({mod.code.split('\n').length} lines)
              </button>
            ))}
          </div>
        )}

        {isCodeExpanded && (
          <pre className="w-full max-h-[420px] overflow-auto rounded-2xl bg-[#04100E] border border-white/10 p-4 text-[11px] leading-relaxed font-mono text-emerald-200">
            <code>{sourceCode || 'Loading Orize’n Global backend modules...'}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
