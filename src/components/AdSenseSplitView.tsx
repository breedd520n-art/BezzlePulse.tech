import { useEffect, useState } from 'react';
import { Download, Save, Split } from 'lucide-react';
import type { AdsenseLedgerEntry, LiveScene } from '../types';
import { AdSenseSlot } from './AdSenseSlot';

interface AdSenseSplitViewProps {
  publisherId: string;
  slotId: string;
  sessionImpressions: number;
  scenes: LiveScene[];
  activeSceneId: string;
  ledger: AdsenseLedgerEntry[];
  isSignedIn: boolean;
  onSaveConfig: (publisherId: string, slotId: string) => Promise<void>;
  onRecordSettlement: (params: {
    impressions: number;
    ecpmUsd: number;
    sceneId: string;
  }) => Promise<void>;
  onOpenConnect: () => void;
}

export function AdSenseSplitView({
  publisherId,
  slotId,
  sessionImpressions,
  scenes,
  activeSceneId,
  ledger,
  isSignedIn,
  onSaveConfig,
  onRecordSettlement,
  onOpenConnect,
}: AdSenseSplitViewProps) {
  const [pubInput, setPubInput] = useState(publisherId);
  const [slotInput, setSlotInput] = useState(slotId);
  const [impressionsInput, setImpressionsInput] = useState(
    String(Math.max(250, sessionImpressions * 120)),
  );
  const [ecpmInput, setEcpmInput] = useState('4.80');
  const [selectedSceneId, setSelectedSceneId] = useState(activeSceneId);
  const [savingConfig, setSavingConfig] = useState(false);
  const [loggingSplit, setLoggingSplit] = useState(false);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null,
  );

  useEffect(() => {
    setPubInput(publisherId);
  }, [publisherId]);

  useEffect(() => {
    setSlotInput(slotId);
  }, [slotId]);

  const totalGross = ledger.reduce((acc, e) => acc + e.grossRevenueUsd, 0);
  const totalOwnerShare = ledger.reduce((acc, e) => acc + e.ownerShareUsd, 0);
  const totalCommunityPool = ledger.reduce(
    (acc, e) => acc + e.communityPoolUsd,
    0,
  );
  const totalImpressions = ledger.reduce((acc, e) => acc + e.impressions, 0);

  const previewImpressions = Math.max(0, Number(impressionsInput) || 0);
  const previewEcpm = Math.max(0, Number(ecpmInput) || 0);
  const previewGross = Number(
    ((previewImpressions / 1000) * previewEcpm).toFixed(2),
  );
  const previewHalf = Number((previewGross / 2).toFixed(2));

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    const cleanPub = pubInput.trim();
    const cleanSlot = slotInput.trim();

    if (cleanPub && !/^ca-pub-[0-9]{10,20}$/.test(cleanPub)) {
      setNotice({
        type: 'err',
        text: 'Publisher ID must look like ca-pub-1234567890123456.',
      });
      return;
    }
    if (cleanSlot && !/^[a-zA-Z0-9_-]{4,30}$/.test(cleanSlot)) {
      setNotice({
        type: 'err',
        text: 'Ad Slot ID must be 4–30 alphanumeric characters.',
      });
      return;
    }

    setSavingConfig(true);
    try {
      await onSaveConfig(cleanPub, cleanSlot);
      setNotice({
        type: 'ok',
        text: 'AdSense 50/50 publisher configuration saved.',
      });
    } catch (err) {
      setNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to save configuration.',
      });
    } finally {
      setSavingConfig(false);
    }
  };

  const handleLogSplit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    if (!isSignedIn) {
      onOpenConnect();
      return;
    }
    if (previewImpressions < 1 || previewGross <= 0) {
      setNotice({
        type: 'err',
        text: 'Enter impressions and eCPM that yield at least $0.01 gross revenue.',
      });
      return;
    }
    setLoggingSplit(true);
    try {
      await onRecordSettlement({
        impressions: Math.round(previewImpressions),
        ecpmUsd: previewEcpm,
        sceneId: selectedSceneId,
      });
      setNotice({
        type: 'ok',
        text: `Recorded 50/50 split: $${previewHalf.toFixed(2)} Owner Share + $${previewHalf.toFixed(2)} Explorer Web3 Pool.`,
      });
    } catch (err) {
      setNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to log AdSense split.',
      });
    } finally {
      setLoggingSplit(false);
    }
  };

  const handleDownloadCsv = () => {
    const header = [
      'Publisher ID',
      'Slot ID',
      'Scene ID',
      'Impressions',
      'Gross Revenue (USD)',
      'Owner 50% (USD)',
      'Explorer Pool 50% (USD)',
    ];
    const rows = ledger.map((entry) => [
      entry.publisherId,
      entry.slotId || '-',
      entry.sceneId,
      String(entry.impressions),
      entry.grossRevenueUsd.toFixed(2),
      entry.ownerShareUsd.toFixed(2),
      entry.communityPoolUsd.toFixed(2),
    ]);
    const csv = [header, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'terrapulse-adsense-50-50-ledger.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="space-y-8">
      {/* 50/50 Summary Header */}
      <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#0F766E]">
              Monetization & Shared Treasury
            </p>
            <h1 className="font-display text-3xl font-semibold text-[#0B2523] tracking-tight">
              Google AdSense 50/50 Revenue Split
            </h1>
            <p className="text-sm text-[#526562] leading-relaxed">
              Connect your Google AdSense publisher account to serve live ads across Jamaica & Diaspora event feeds. Every dollar earned is accounted transparently: 50% goes directly to the site owner and 50% funds Web3 community payouts.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-xs font-medium text-[#0B2523] shrink-0">
            <Split className="w-4 h-4 text-[#0F766E]" />
            <span>50.0% Site Owner · 50.0% Diaspora Pool</span>
          </div>
        </div>

        {/* 50/50 Visual Allocation Bar */}
        <div className="space-y-2">
          <div className="h-3 w-full rounded-full overflow-hidden flex border border-[#E3DAC9]">
            <div className="w-1/2 bg-[#0B2523]" title="50% Site Owner Share" />
            <div className="w-1/2 bg-[#0F766E]" title="50% Diaspora Web3 Pool" />
          </div>
          <div className="flex items-center justify-between text-xs text-[#526562]">
            <span>50% Publisher / Site Owner</span>
            <span>50% Community & Web3 Payout Pool</span>
          </div>
        </div>

        <div className="pt-4 border-t border-[#EFE9DC] grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-[#526562]">Logged Impressions</p>
            <p className="font-mono-num text-2xl font-semibold text-[#0B2523] mt-1">
              {(totalImpressions + sessionImpressions).toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#526562]">Gross AdSense Revenue</p>
            <p className="font-mono-num text-2xl font-semibold text-[#0B2523] mt-1">
              ${totalGross.toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#526562]">50% Owner Share</p>
            <p className="font-mono-num text-2xl font-semibold text-[#0B2523] mt-1">
              ${totalOwnerShare.toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#526562]">50% Diaspora Pool</p>
            <p className="font-mono-num text-2xl font-semibold text-[#0F766E] mt-1">
              ${totalCommunityPool.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      {/* Live AdSense Preview Unit */}
      <AdSenseSlot publisherId={publisherId} slotId={slotId} />

      {/* Two-Column Config + 50/50 Split Recorder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-6">
          {/* Publisher Config Form */}
          <form
            onSubmit={handleSaveConfig}
            className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-4"
          >
            <div>
              <h2 className="font-display text-xl font-semibold text-[#0B2523]">
                AdSense Publisher Setup
              </h2>
              <p className="text-xs text-[#526562] mt-1">
                Loads the live Google AdSense tag using your publisher credentials.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#314744]">
                AdSense Publisher ID
              </label>
              <input
                type="text"
                value={pubInput}
                onChange={(e) => setPubInput(e.target.value)}
                placeholder="ca-pub-8228982942202142"
                className="w-full px-3 py-2.5 text-sm font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#314744]">
                Display Ad Slot ID
              </label>
              <input
                type="text"
                value={slotInput}
                onChange={(e) => setSlotInput(e.target.value)}
                placeholder="9989744382"
                className="w-full px-3 py-2.5 text-sm font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            <button
              type="submit"
              disabled={savingConfig}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium bg-[#0B2523] text-white rounded-lg hover:bg-[#133B37] disabled:opacity-50 transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              {savingConfig ? 'Saving...' : 'Save AdSense Credentials'}
            </button>
          </form>

          {/* 50/50 Revenue Settlement Calculator */}
          <form
            onSubmit={handleLogSplit}
            className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-4"
          >
            <div>
              <h2 className="font-display text-xl font-semibold text-[#0B2523]">
                Log 50/50 Revenue Cycle
              </h2>
              <p className="text-xs text-[#526562] mt-1">
                Calculate and credit a 50/50 split batch from live event impressions.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#314744]">
                Attributed Live Feed
              </label>
              <select
                value={selectedSceneId}
                onChange={(e) => setSelectedSceneId(e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              >
                {scenes.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title} ({s.category})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#314744]">
                  Impressions
                </label>
                <input
                  type="number"
                  min="1"
                  max="1000000"
                  value={impressionsInput}
                  onChange={(e) => setImpressionsInput(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#314744]">
                  eCPM (USD)
                </label>
                <input
                  type="number"
                  step="0.10"
                  min="0.10"
                  max="50"
                  value={ecpmInput}
                  onChange={(e) => setEcpmInput(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                />
              </div>
            </div>

            <div className="p-3.5 bg-[#FAF7F0] border border-[#EFE9DC] rounded-xl space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[#526562]">Gross Revenue</span>
                <span className="font-mono-num font-semibold text-[#0B2523]">
                  ${previewGross.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#526562]">50% Site Owner Share</span>
                <span className="font-mono-num font-semibold text-[#0B2523]">
                  ${previewHalf.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#526562]">50% Diaspora Web3 Pool</span>
                <span className="font-mono-num font-semibold text-[#0F766E]">
                  ${previewHalf.toFixed(2)}
                </span>
              </div>
            </div>

            {notice && (
              <p
                className={`text-xs px-3 py-2 rounded-lg border ${
                  notice.type === 'ok'
                    ? 'bg-[#EAF6F4] border-[#BBE2DC] text-[#0F766E]'
                    : 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]'
                }`}
              >
                {notice.text}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingSplit}
              className="w-full py-2.5 px-4 text-sm font-medium bg-[#0F766E] text-white rounded-lg hover:bg-[#0D625B] disabled:opacity-50 transition-colors cursor-pointer"
            >
              {loggingSplit
                ? 'Recording 50/50 Split...'
                : isSignedIn
                  ? 'Record 50/50 AdSense Split'
                  : 'Sign In to Record Split'}
            </button>
          </form>
        </div>

        {/* 50/50 Ledger Table */}
        <div className="panel-watermark lg:col-span-7 bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#0B2523]">
                50/50 Split Ledger
              </h2>
              <p className="text-xs text-[#526562] mt-0.5">
                Verified impression batches split equally between creator and community pool
              </p>
            </div>
            <button
              type="button"
              onClick={handleDownloadCsv}
              disabled={ledger.length === 0}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#FAF7F0] border border-[#E3DAC9] text-[#0B2523] rounded-lg hover:border-[#0B2523] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download CSV
            </button>
          </div>

          {ledger.length === 0 ? (
            <div className="py-12 text-center border border-dashed border-[#E3DAC9] rounded-xl space-y-2">
              <p className="text-sm font-medium text-[#0B2523]">
                No AdSense 50/50 batches logged yet
              </p>
              <p className="text-xs text-[#526562]">
                Save your Publisher ID and record an impression cycle to populate the 50/50 payout ledger.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#E3DAC9] text-xs text-[#526562]">
                    <th className="py-2.5 pr-4 font-medium">Event Feed</th>
                    <th className="py-2.5 pr-4 font-medium text-right">Impressions</th>
                    <th className="py-2.5 pr-4 font-medium text-right">Gross</th>
                    <th className="py-2.5 pr-4 font-medium text-right">50% Owner</th>
                    <th className="py-2.5 font-medium text-right">50% Pool</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE9DC]">
                  {ledger.map((entry) => (
                    <tr key={entry.id} className="hover:bg-[#FCFBF8]">
                      <td className="py-3 pr-4">
                        <p className="text-xs font-medium text-[#0B2523]">
                          {scenes.find((s) => s.id === entry.sceneId)?.title ||
                            entry.sceneId}
                        </p>
                        <p className="font-mono-num text-xs text-[#526562]">
                          {entry.publisherId}
                        </p>
                      </td>
                      <td className="py-3 pr-4 text-right font-mono-num text-xs text-[#314744]">
                        {entry.impressions.toLocaleString()}
                      </td>
                      <td className="py-3 pr-4 text-right font-mono-num text-xs text-[#0B2523]">
                        ${entry.grossRevenueUsd.toFixed(2)}
                      </td>
                      <td className="py-3 pr-4 text-right font-mono-num text-xs text-[#0B2523]">
                        ${entry.ownerShareUsd.toFixed(2)}
                      </td>
                      <td className="py-3 text-right font-mono-num text-xs font-medium text-[#0F766E]">
                        ${entry.communityPoolUsd.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
