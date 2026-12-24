import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Coins,
  CreditCard,
  Globe,
  PiggyBank,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Wallet,
} from 'lucide-react';
import type { PayoutRequest, WalletConnection, Web3Network } from '../types';
import { formatShortAddress, isValidEvmAddress } from '../utils/web3';

interface Web3PayoutsViewProps {
  wallet: WalletConnection | null;
  isSignedIn: boolean;
  rewardBalanceUsd: number;
  totalEarnedUsd: number;
  ownerAdsenseShareUsd: number;
  communityPoolUsd?: number;
  payoutRequests: PayoutRequest[];
  preferredChain: Web3Network;
  isFounderVerified?: boolean;
  onChangeChain: (network: Web3Network) => void;
  onOpenConnect: () => void;
  onSubmitPayout: (params: {
    amountUsd: number;
    network: Web3Network;
    source: PayoutRequest['source'];
    walletAddress: string;
  }) => Promise<void>;
  onSettlePayout: (payoutId: string) => Promise<void>;
}

const CRYPTO_NETWORKS: Web3Network[] = [
  'Base',
  'Polygon',
  'Arbitrum',
  'Ethereum',
  'BEP-20 (BNB Chain)',
  'TRC-20 (USDT)',
  'Solana',
  'Bitcoin (Lightning)',
];

const DIGITAL_NETWORKS: Web3Network[] = [
  'Stripe / Credit Card',
  'PayPal',
  'CashApp',
  'Venmo',
  'Wise',
  'Zelle',
  'Direct Bank',
];

const CARIBBEAN_NETWORKS: Web3Network[] = [
  'Digicel (Jamaica Top-Up)',
  'Flow (Jamaica Top-Up)',
];

export function Web3PayoutsView({
  wallet,
  isSignedIn,
  rewardBalanceUsd,
  totalEarnedUsd,
  ownerAdsenseShareUsd,
  communityPoolUsd = 0,
  payoutRequests,
  preferredChain,
  isFounderVerified = false,
  onChangeChain,
  onOpenConnect,
  onSubmitPayout,
  onSettlePayout,
}: Web3PayoutsViewProps) {
  const [source, setSource] = useState<PayoutRequest['source']>('Explorer Rewards');
  const [amountInput, setAmountInput] = useState('1.00');
  const [manualAddress, setManualAddress] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [settlingId, setSettlingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null,
  );
  const [railStatus, setRailStatus] = useState<{
    stripe: boolean;
    paypal: boolean;
    web3Treasury: boolean;
    liveDisbursementActive: boolean;
  } | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/payouts/status', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.ok) {
          setRailStatus({
            stripe: Boolean(data.stripe),
            paypal: Boolean(data.paypal),
            web3Treasury: Boolean(data.web3Treasury),
            liveDisbursementActive: Boolean(data.liveDisbursementActive),
          });
        }
      })
      .catch(() => {
        // leave null; banner stays honest that live rails are not verified
      });
    return () => {
      active = false;
    };
  }, []);

  const queuedClaimsUsd = payoutRequests
    .filter((p) => p.status !== 'Settled')
    .reduce((sum, p) => sum + p.amountUsd, 0);
  const destinationAddress = wallet?.address || manualAddress.trim();
  const maxAvailable =
    source === 'AdSense 50/50 Creator Share'
      ? ownerAdsenseShareUsd
      : rewardBalanceUsd;

  const isCrypto = CRYPTO_NETWORKS.includes(preferredChain);
  const isHoldInBalance = preferredChain === 'Keep in Balance';

  const handleRequestPayout = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const amt = Number(amountInput);
    if (!Number.isFinite(amt) || amt < 0.25 || amt > 10000) {
      setFeedback({
        type: 'err',
        text: 'Enter an amount between $0.25 and $10,000.00 USDC.',
      });
      return;
    }

    if (amt > maxAvailable + 0.001) {
      setFeedback({
        type: 'err',
        text: `Requested amount exceeds available ${source} balance ($${maxAvailable.toFixed(2)}).`,
      });
      return;
    }

    let finalAddress = destinationAddress;
    const isCaribbean = CARIBBEAN_NETWORKS.includes(preferredChain);
    if (isHoldInBalance) {
      finalAddress = 'in-app:balance-hold';
    } else if (isCaribbean) {
      if (!destinationAddress || destinationAddress.replace(/[^0-9]/g, '').length < 7) {
        setFeedback({
          type: 'err',
          text: `Please enter a valid 10-digit Jamaican mobile number for ${preferredChain}.`,
        });
        return;
      }
    } else if (isCrypto && preferredChain !== 'Bitcoin (Lightning)' && preferredChain !== 'Solana' && preferredChain !== 'BEP-20 (BNB Chain)' && preferredChain !== 'TRC-20 (USDT)') {
      if (!isValidEvmAddress(destinationAddress)) {
        setFeedback({
          type: 'err',
          text: 'Connect a Web3 wallet or enter a valid 42-character 0x EVM address.',
        });
        return;
      }
    } else if (isCrypto) {
      if (!destinationAddress || destinationAddress.length < 10) {
        setFeedback({
          type: 'err',
          text: `Please enter your valid ${preferredChain} receiving address.`,
        });
        return;
      }
    } else {
      if (!destinationAddress || destinationAddress.length < 3) {
        setFeedback({
          type: 'err',
          text: `Please enter your ${preferredChain} handle, email, or account number.`,
        });
        return;
      }
    }

    setSubmitting(true);
    try {
      await onSubmitPayout({
        amountUsd: Number(amt.toFixed(2)),
        network: preferredChain,
        source,
        walletAddress: finalAddress,
      });
      setFeedback({
        type: 'ok',
        text: isHoldInBalance
          ? `$${amt.toFixed(2)} retained in your BezzlePulse balance for tourist shuttles and passes.`
          : `Payout request of $${amt.toFixed(2)} queued via ${preferredChain}.`,
      });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to submit payout.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSettle = async (payoutId: string) => {
    setSettlingId(payoutId);
    try {
      await onSettlePayout(payoutId);
    } finally {
      setSettlingId(null);
    }
  };

  return (
    <section className="space-y-8">
      {/* Header & Balances */}
      <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold px-2.5 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg">
                Withdrawals are 100% Optional
              </span>
              <p className="text-xs font-medium text-[#0F766E]">
                Global Gateways & Treasury
              </p>
            </div>
            <h1 className="font-display text-3xl font-semibold text-[#0B2523] tracking-tight">
              Payouts & Balance Hub
            </h1>
            <p className="text-sm text-[#526562] leading-relaxed">
              Submit payout requests for your earned in-app reward credits via Web3 L2s, Stripe, PayPal, Cash App, Venmo, Wise, Zelle, or Jamaican mobile/bank options. Automated cash or on-chain USDC transfers require connected live server payment credentials; until then, requests are queued for manual owner review.
            </p>
            <div
              className={`mt-3 rounded-xl border px-3.5 py-2.5 text-xs leading-relaxed ${
                railStatus?.liveDisbursementActive
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50 border-amber-200 text-amber-900'
              }`}
            >
              {railStatus?.liveDisbursementActive ? (
                <span>
                  <strong>Live Payout Rail Connected:</strong>{' '}
                  {[
                    railStatus.stripe ? 'Stripe' : null,
                    railStatus.paypal ? 'PayPal' : null,
                    railStatus.web3Treasury ? 'Web3 Treasury' : null,
                  ]
                    .filter(Boolean)
                    .join(', ')}{' '}
                  configured on server.
                </span>
              ) : (
                <span>
                  <strong>Manual Review Mode (Real Money Not Auto-Connected Yet):</strong>{' '}
                  Balances shown here are in-app reward credits. Connect live Stripe, PayPal, or funded Web3 treasury keys in server secrets to enable real-money disbursements.
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenConnect}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#0B2523] text-white rounded-lg hover:bg-[#133B37] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
            >
              <Wallet className="w-4 h-4" />
              {wallet
                ? formatShortAddress(wallet.address)
                : isSignedIn
                  ? 'Connect Wallet (Optional)'
                  : 'Sign In (Optional)'}
            </button>
          </div>
        </div>

        <div className="mt-6 pt-6 border-t border-[#EFE9DC] grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-[#526562]">
              {isFounderVerified ? 'Founder Community Pool' : 'Pending Queued Claims'}
            </p>
            <p className="font-mono-num text-2xl font-bold text-[#0F766E] mt-1 flex items-center gap-1.5">
              ${(isFounderVerified ? communityPoolUsd : queuedClaimsUsd).toFixed(2)}
              <span className="text-[10px] font-sans font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-full">
                {isFounderVerified ? 'Founder' : 'Verified'}
              </span>
            </p>
            <p className="text-[10px] text-[#526562] mt-0.5">
              {isFounderVerified ? '50/50 AdSense & top-ups' : 'In manual review queue'}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#526562]">Your Explorer Balance</p>
            <p className="font-mono-num text-2xl font-bold text-[#0B2523] mt-1">
              ${rewardBalanceUsd.toFixed(2)}
            </p>
            <p className="text-[10px] text-[#526562] mt-0.5">Songs, quests & referrals</p>
          </div>
          <div>
            <p className="text-xs text-[#526562]">Total Lifetime Earned</p>
            <p className="font-mono-num text-2xl font-bold text-[#0B2523] mt-1">
              ${totalEarnedUsd.toFixed(2)}
            </p>
            <p className="text-[10px] text-[#526562] mt-0.5">All-time rewards</p>
          </div>
          <div>
            <p className="text-xs text-[#526562]">Selected Gateway</p>
            <p className="text-base sm:text-lg font-semibold text-[#0B2523] mt-1 truncate">
              {preferredChain}
            </p>
            <p className="text-[10px] text-[#526562] mt-0.5">
              {railStatus?.liveDisbursementActive ? 'Standard rail fees apply' : 'Queued for manual review'}
            </p>
          </div>
        </div>
      </div>

      {/* Payout Form + Transaction History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Request Form */}
        <form
          onSubmit={handleRequestPayout}
          className="panel-watermark lg:col-span-5 bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-5"
        >
          <div>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-[#0B2523]">
                Claim or Hold Balance
              </h2>
              <span className="text-[11px] font-semibold text-[#0F766E] bg-[#EAF6F4] px-2 py-0.5 rounded-full">
                Zero Fees
              </span>
            </div>
            <p className="text-xs text-[#526562] mt-1">
              Select any global payment gateway or retain balance in BezzlePulse.
            </p>
          </div>

          {/* Optional Withdrawal Method Chooser */}
          <div className="space-y-3">
            <label className="block text-xs font-semibold text-[#314744] uppercase tracking-wide">
              Withdrawal Gateway (Select One)
            </label>

            {/* 1. Keep in Balance Option */}
            <button
              type="button"
              onClick={() => onChangeChain('Keep in Balance')}
              className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-3 ${
                preferredChain === 'Keep in Balance'
                  ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20'
                  : 'bg-[#FAF7F0] border-[#E3DAC9] hover:border-emerald-300'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <PiggyBank className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#0B2523]">
                    🌴 Keep in BezzlePulse Balance (Recommended)
                  </p>
                  <p className="text-[11px] text-[#526562]">
                    Zero fees · Spend instantly on Shuttles & VIP Passes
                  </p>
                </div>
              </div>
              <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                preferredChain === 'Keep in Balance' ? 'border-emerald-600 bg-emerald-600' : 'border-gray-300'
              }`}>
                {preferredChain === 'Keep in Balance' && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
              </span>
            </button>

            {/* 2. Web3 & Crypto Networks (BEP-20, Base, Poly, Solana, etc.) */}
            <div className="p-3 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0B2523] flex items-center gap-1.5">
                  <Coins className="w-3.5 h-3.5 text-[#0F766E]" />
                  Crypto & Web3 Networks (BEP-20, EVM, Solana, BTC)
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {CRYPTO_NETWORKS.map((net) => (
                  <button
                    key={net}
                    type="button"
                    onClick={() => onChangeChain(net)}
                    className={`py-1.5 px-2 text-[11px] font-medium rounded-lg transition-colors cursor-pointer truncate ${
                      preferredChain === net
                        ? 'bg-[#0B2523] text-white shadow-xs font-semibold'
                        : 'bg-white text-[#526562] border border-[#E3DAC9] hover:text-[#0B2523]'
                    }`}
                  >
                    {net}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Caribbean Mobile Airtime Top-Up (Digicel & Flow Jamaica) */}
            <div className="p-3 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0B2523] flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-[#DC2626]" />
                  🇯🇲 Jamaica Mobile Airtime (Digicel & Flow)
                </span>
                <span className="text-[10px] text-[#0F766E] font-medium">$1 USD ≈ $155 JMD credit</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {CARIBBEAN_NETWORKS.map((net) => (
                  <button
                    key={net}
                    type="button"
                    onClick={() => onChangeChain(net)}
                    className={`py-1.5 px-2 text-[11px] font-medium rounded-lg transition-colors cursor-pointer truncate ${
                      preferredChain === net
                        ? 'bg-[#DC2626] text-white shadow-xs font-semibold'
                        : 'bg-white text-[#526562] border border-[#E3DAC9] hover:text-[#0B2523]'
                    }`}
                  >
                    {net}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Global & Digital Fiat Gateways (Stripe, PayPal, CashApp, Venmo, Wise, Zelle, Bank) */}
            <div className="p-3 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#0B2523] flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#D97706]" />
                  Global & Fiat Gateways
                </span>
                <span className="text-[10px] text-[#526562]">Stripe, PayPal, Venmo, Wise</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {DIGITAL_NETWORKS.map((net) => (
                  <button
                    key={net}
                    type="button"
                    onClick={() => onChangeChain(net)}
                    className={`py-1.5 px-2 text-[11px] font-medium rounded-lg transition-colors cursor-pointer truncate ${
                      preferredChain === net
                        ? 'bg-[#D97706] text-white shadow-xs font-semibold'
                        : 'bg-white text-[#526562] border border-[#E3DAC9] hover:text-[#0B2523]'
                    }`}
                  >
                    {net === 'Direct Bank' ? 'Jamaica Bank' : net}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-[#314744]">
              Reward Source
            </label>
            <select
              value={source}
              onChange={(e) =>
                setSource(e.target.value as PayoutRequest['source'])
              }
              className="w-full px-3 py-2.5 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
            >
              <option value="Explorer Rewards">
                Explorer Rewards (${rewardBalanceUsd.toFixed(2)} available)
              </option>
              <option value="Sound System Streaming Royalties (+$0.05 USDC)">
                Sound System Streaming Royalties (${rewardBalanceUsd.toFixed(2)} available)
              </option>
              <option value="AdSense 50/50 Creator Share">
                AdSense 50/50 Creator Share (${ownerAdsenseShareUsd.toFixed(2)} available)
              </option>
              <option value="AdSense 50/50 Community Pool">
                AdSense 50/50 Community Pool (${rewardBalanceUsd.toFixed(2)} available)
              </option>
            </select>
          </div>

          {/* Destination Details / Hold Details */}
          {isHoldInBalance ? (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Keep in BezzlePulse Balance</span>
              </div>
              <p className="text-emerald-800 leading-relaxed text-[11px]">
                No withdrawal needed. Your earnings stay in your account balance and can be spent on Tourist Shuttles, inDrive fares, or VIP Passes at any time.
              </p>
            </div>
          ) : (
            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#314744]">
                {CARIBBEAN_NETWORKS.includes(preferredChain)
                  ? `Jamaican Phone Number for ${preferredChain} Top-Up`
                  : isCrypto
                  ? preferredChain === 'BEP-20 (BNB Chain)'
                    ? 'BEP-20 Wallet Address (0x...)'
                    : preferredChain === 'TRC-20 (USDT)'
                      ? 'TRC-20 USDT Address (T...)'
                      : preferredChain === 'Solana'
                        ? 'Solana Receiving Address'
                        : preferredChain === 'Bitcoin (Lightning)'
                          ? 'Bitcoin Lightning Invoice or Address'
                          : 'Destination EVM Wallet Address (0x...)'
                  : preferredChain === 'Stripe / Credit Card'
                    ? 'Cardholder Email or Stripe Account ID'
                    : preferredChain === 'PayPal'
                      ? 'PayPal Email Address'
                      : preferredChain === 'CashApp'
                        ? 'Cash App $Cashtag'
                        : preferredChain === 'Venmo'
                          ? 'Venmo Handle (@username)'
                          : preferredChain === 'Wise'
                            ? 'Wise Email or Bank IBAN'
                            : preferredChain === 'Zelle'
                              ? 'Zelle Phone Number or Email'
                              : 'Jamaican Bank Details (NCB / Scotiabank / JN Account #)'}
              </label>

              {isCrypto && preferredChain === 'Base' && wallet ? (
                <div className="px-3 py-2.5 text-xs font-mono-num bg-[#EAF6F4] border border-[#BBE2DC] rounded-lg text-[#0F766E] flex items-center justify-between gap-2">
                  <span className="truncate">{wallet.address}</span>
                  <span className="shrink-0 font-sans font-medium text-[11px] bg-white px-2 py-0.5 rounded border border-[#BBE2DC]">
                    Connected
                  </span>
                </div>
              ) : (
                <input
                  type={CARIBBEAN_NETWORKS.includes(preferredChain) ? 'tel' : 'text'}
                  value={manualAddress}
                  onChange={(e) => setManualAddress(e.target.value)}
                  placeholder={
                    CARIBBEAN_NETWORKS.includes(preferredChain)
                      ? 'Enter 10-digit mobile number'
                      : isCrypto
                      ? preferredChain === 'BEP-20 (BNB Chain)'
                        ? '0x... (BNB Smart Chain address)'
                        : preferredChain === 'TRC-20 (USDT)'
                          ? 'T... (Tron USDT address)'
                          : preferredChain === 'Solana'
                            ? 'Solana address...'
                            : '0x... (EVM address)'
                      : preferredChain === 'Stripe / Credit Card'
                        ? 'name@example.com'
                        : preferredChain === 'PayPal'
                          ? 'name@example.com'
                          : preferredChain === 'CashApp'
                            ? '$Cashtag'
                            : preferredChain === 'Venmo'
                              ? '@username'
                              : preferredChain === 'Wise'
                                ? 'email@wise.com'
                                : 'Enter destination details...'
                  }
                  className="w-full px-3 py-2.5 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                />
              )}
              {CARIBBEAN_NETWORKS.includes(preferredChain) && (
                <p className="text-[11px] text-[#526562]">
                  Top-up airtime is funded from the BezzlePulse Community Pool and credited to your Jamaican number.
                </p>
              )}
            </div>
          )}

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <label className="font-medium text-[#314744]">Amount (USD / USDC)</label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAmountInput('0.25')}
                  className="px-1.5 py-0.5 bg-[#FAF7F0] border border-[#E3DAC9] rounded text-[11px] hover:border-[#0F766E] cursor-pointer"
                >
                  $0.25
                </button>
                <button
                  type="button"
                  onClick={() => setAmountInput('1.00')}
                  className="px-1.5 py-0.5 bg-[#FAF7F0] border border-[#E3DAC9] rounded text-[11px] hover:border-[#0F766E] cursor-pointer"
                >
                  $1.00
                </button>
                <button
                  type="button"
                  onClick={() => setAmountInput(Math.max(0.25, maxAvailable).toFixed(2))}
                  className="font-mono-num text-[#0F766E] hover:underline cursor-pointer font-semibold"
                >
                  Max ${maxAvailable.toFixed(2)}
                </button>
              </div>
            </div>
            <input
              type="number"
              step="0.01"
              min="0.25"
              max="10000"
              value={amountInput}
              onChange={(e) => setAmountInput(e.target.value)}
              className="w-full px-3 py-2.5 text-sm font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
            />
          </div>

          {feedback && (
            <p
              className={`text-xs px-3 py-2 rounded-lg border ${
                feedback.type === 'ok'
                  ? 'bg-[#EAF6F4] border-[#BBE2DC] text-[#0F766E]'
                  : 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]'
              }`}
            >
              {feedback.text}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 px-4 text-sm font-semibold bg-[#0F766E] text-white rounded-lg hover:bg-[#0D625B] disabled:opacity-50 transition-colors cursor-pointer shadow-xs"
          >
            {submitting
              ? 'Processing...'
              : isHoldInBalance
                ? 'Save: Keep Earnings in App Balance'
                : `Submit Claim via ${preferredChain}`}
          </button>
        </form>

        {/* Payout Ledger Table */}
        <div className="panel-watermark lg:col-span-7 bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#0B2523]">
                Payout & Balance Ledger
              </h2>
              <p className="text-xs text-[#526562] mt-0.5">
                Claims, receipts, and optional hold transactions
              </p>
            </div>
            <span className="font-mono-num text-xs text-[#526562]">
              {payoutRequests.length} records
            </span>
          </div>

          {payoutRequests.length === 0 ? (
            <div className="py-12 text-center border border-dashed border-[#E3DAC9] rounded-xl space-y-2">
              <p className="text-sm font-medium text-[#0B2523]">
                No claims recorded yet
              </p>
              <p className="text-xs text-[#526562] max-w-sm mx-auto">
                Listen to sound system tracks (+5¢ per play), explore tropical feeds, or withdraw your AdSense 50/50 split anytime.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#E3DAC9] text-xs text-[#526562]">
                    <th className="py-2.5 pr-4 font-medium">Source</th>
                    <th className="py-2.5 pr-4 font-medium">Gateway</th>
                    <th className="py-2.5 pr-4 font-medium">Status</th>
                    <th className="py-2.5 pr-4 font-medium text-right">Amount</th>
                    <th className="py-2.5 font-medium text-right">Receipt</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE9DC]">
                  {payoutRequests.map((req) => (
                    <tr key={req.id} className="hover:bg-[#FCFBF8]">
                      <td className="py-3 pr-4">
                        <p className="font-medium text-[#0B2523] text-xs sm:text-sm">
                          {req.source}
                        </p>
                        <p className="font-mono-num text-xs text-[#526562] truncate max-w-[140px]">
                          {formatShortAddress(req.walletAddress)}
                        </p>
                      </td>
                      <td className="py-3 pr-4 text-xs text-[#314744]">
                        {req.network}
                      </td>
                      <td className="py-3 pr-4">
                        <span
                          className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                            req.status === 'Settled'
                              ? 'text-[#0F766E]'
                              : 'text-[#D97706]'
                          }`}
                        >
                          {req.status === 'Settled' ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <Clock className="w-3.5 h-3.5" />
                          )}
                          {req.status}
                        </span>
                      </td>
                      <td className="py-3 pr-4 text-right font-mono-num font-semibold text-[#0B2523]">
                        ${req.amountUsd.toFixed(2)}
                      </td>
                      <td className="py-3 text-right">
                        {req.status !== 'Settled' ? (
                          isFounderVerified ? (
                            <button
                              type="button"
                              onClick={() => handleSettle(req.id)}
                              disabled={settlingId === req.id}
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-[#FAF7F0] hover:bg-[#0B2523] hover:text-white rounded-md border border-[#E3DAC9] transition-colors cursor-pointer"
                            >
                              <RefreshCw
                                className={`w-3 h-3 ${
                                  settlingId === req.id ? 'animate-spin' : ''
                                }`}
                              />
                              Mark Disbursed
                            </button>
                          ) : (
                            <span className="text-xs text-[#D97706] font-medium">
                              Under Review
                            </span>
                          )
                        ) : (
                          <span className="inline-flex items-center gap-1 font-mono-num text-xs text-[#526562]">
                            {req.txHash ? formatShortAddress(req.txHash) : 'Disbursed'}
                            <ArrowUpRight className="w-3 h-3" />
                          </span>
                        )}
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
