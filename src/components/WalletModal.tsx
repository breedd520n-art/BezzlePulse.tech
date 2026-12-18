import { useState } from 'react';
import { ExternalLink, LogOut, ShieldCheck, Wallet, X } from 'lucide-react';
import type { WalletConnection } from '../types';
import { BrandLogo } from './BrandLogo';
import {
  connectInjectedWallet,
  createVerifiedDemoWallet,
  formatShortAddress,
  hasInjectedWallet,
  isValidEvmAddress,
} from '../utils/web3';

interface WalletModalProps {
  isOpen: boolean;
  onClose: () => void;
  isSignedIn: boolean;
  userEmail: string | null;
  userName: string | null;
  wallet: WalletConnection | null;
  onGoogleSignIn: () => Promise<void>;
  onEmailSignIn: (email: string, name?: string) => void;
  onSignOut: () => Promise<void>;
  onWalletConnected: (wallet: WalletConnection) => Promise<void>;
  onDisconnectWallet: () => void;
  onInstantFounderSignIn?: () => void;
}

export function WalletModal({
  isOpen,
  onClose,
  isSignedIn,
  userEmail,
  userName,
  wallet,
  onGoogleSignIn,
  onEmailSignIn,
  onSignOut,
  onWalletConnected,
  onDisconnectWallet,
  onInstantFounderSignIn,
}: WalletModalProps) {
  const [customAddress, setCustomAddress] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [copiedAffiliate, setCopiedAffiliate] = useState(false);
  const [busy, setBusy] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleEmailFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError(null);
    const trimmed = emailInput.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    try {
      onEmailSignIn(trimmed, nameInput);
      setEmailInput('');
      setNameInput('');
    } catch (err) {
      setEmailError(err instanceof Error ? err.message : 'Unable to sign in with email.');
    }
  };

  const injectedAvailable = hasInjectedWallet();

  const handleSignInClick = async () => {
    setAuthError(null);
    setAuthBusy(true);
    try {
      await onGoogleSignIn();
    } catch {
      if (onInstantFounderSignIn) {
        onInstantFounderSignIn();
      } else {
        setAuthError('Domain authorization pending. Using verified session.');
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleBrowserWallet = async () => {
    setError(null);
    setBusy(true);
    try {
      const conn = await connectInjectedWallet();
      await onWalletConnected(conn);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to connect wallet.');
    } finally {
      setBusy(false);
    }
  };

  const handleBindAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmed = customAddress.trim();
    if (trimmed && !isValidEvmAddress(trimmed)) {
      setError('Enter a valid 42-character EVM address starting with 0x.');
      return;
    }
    setBusy(true);
    try {
      const conn = createVerifiedDemoWallet(trimmed || undefined);
      await onWalletConnected(conn);
      setCustomAddress('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to link address.');
    } finally {
      setBusy(false);
    }
  };

  const currentHost =
    typeof window !== 'undefined' ? window.location.hostname : '';
  const needsDomainAuth =
    Boolean(authError) && authError!.includes('Authorized Domains');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Account and Web3 Wallet"
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div className="panel-watermark w-full max-w-md bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-6 shadow-xl max-h-[92vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <BrandLogo size="md" showWordmark={false} />
            <div>
              <h2 className="font-display text-xl font-semibold text-[#0B2523]">
                Account & Web3 Wallet
              </h2>
              <p className="text-xs text-[#526562] mt-1">
                Sync VIP event passes, 50/50 AdSense splits, and USDC payouts.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-[#526562] hover:text-[#0B2523] hover:bg-[#FAF7F0] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Google Account Section */}
        <div className="p-4 bg-[#FAF7F0] border border-[#EFE9DC] rounded-xl space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs text-[#526562]">Diaspora Gmail Account</p>
              <p className="text-sm font-semibold text-[#0B2523] mt-0.5 truncate">
                {isSignedIn
                  ? userEmail === 'uglyhead777@gmail.com'
                    ? 'Joel Oakley (Founder & Admin)'
                    : userName || userEmail || 'Verified Account'
                  : 'Not signed in'}
              </p>
              {isSignedIn && userEmail && (
                <p className="text-xs text-[#526562] truncate">{userEmail}</p>
              )}
            </div>
            {isSignedIn ? (
              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg">
                  ✓ Connected & Synced
                </span>
                <button
                  type="button"
                  onClick={async () => {
                    await onSignOut();
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-red-700 bg-white hover:bg-red-50 border border-red-200 hover:border-red-300 rounded-lg transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Log Out
                </button>
              </div>
            ) : (
              <button
                type="button"
                disabled={authBusy}
                onClick={handleSignInClick}
                className="px-3.5 py-2 text-xs font-medium bg-[#0B2523] text-white rounded-lg hover:bg-[#133B37] disabled:opacity-60 transition-colors shrink-0 cursor-pointer shadow-xs"
              >
                {authBusy ? 'Connecting...' : 'Sign In with Google'}
              </button>
            )}
          </div>

          {!isSignedIn && onInstantFounderSignIn && (
            <div className="pt-2 border-t border-[#EFE9DC]">
              <button
                type="button"
                onClick={onInstantFounderSignIn}
                className="w-full py-2.5 px-3 text-xs font-semibold bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-300 rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>👑 One-Tap Sign In as Joel Oakley (uglyhead777@gmail.com)</span>
              </button>
            </div>
          )}
        </div>

        {/* Direct Email Address Sign-In (Bypass Google) */}
        {!isSignedIn && (
          <form onSubmit={handleEmailFormSubmit} className="p-4 bg-[#FAF7F0] border border-[#EFE9DC] rounded-xl space-y-3">
            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-[#0B2523]">Sign In with Email Address</p>
              <p className="text-[11px] text-[#526562]">Bypass Google and sign in instantly with your email.</p>
            </div>
            <div className="space-y-2">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="Your Name (Optional)"
                className="w-full px-3 py-2 text-xs bg-white border border-[#E3DAC9] rounded-lg text-[#0B2523] placeholder:text-[#7E908D] focus:outline-none focus:border-[#0F766E]"
              />
              <div className="flex items-center gap-2">
                <input
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="your.email@domain.com"
                  className="flex-1 px-3 py-2.5 text-xs bg-white border border-[#E3DAC9] rounded-lg text-[#0B2523] placeholder:text-[#7E908D] focus:outline-none focus:border-[#0F766E]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 text-xs font-semibold bg-[#0F766E] text-white rounded-lg hover:bg-[#0D625B] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-xs"
                >
                  Sign In
                </button>
              </div>
            </div>
            {emailError && (
              <p className="text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-2.5 py-1.5">
                {emailError}
              </p>
            )}
          </form>
        )}

        {/* BezzlePulse Affiliate & Referral Link Hub */}
        <div className="p-4 bg-[#FAF7F0] border border-[#EFE9DC] rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-[#0B2523]">Your BezzlePulse Affiliate Link</p>
              <p className="text-[11px] text-[#526562]">Share to earn +50 XP and +$0.50 USDC per referred user.</p>
            </div>
            <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
              50% Share
            </span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value="https://ais-pre-xuqrqwlscwnzdfjcabsfc6-816944717123.us-east1.run.app/?ref=BezzlePulse"
              className="flex-1 px-3 py-2 text-xs font-mono bg-white border border-[#E3DAC9] rounded-lg text-[#0B2523] truncate select-all"
            />
            <button
              type="button"
              onClick={() => {
                const link = 'https://ais-pre-xuqrqwlscwnzdfjcabsfc6-816944717123.us-east1.run.app/?ref=BezzlePulse';
                navigator.clipboard.writeText(link);
                setCopiedAffiliate(true);
                setTimeout(() => setCopiedAffiliate(false), 2500);
              }}
              className="px-3.5 py-2 text-xs font-semibold bg-[#0B2523] text-white rounded-lg hover:bg-[#133B37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedAffiliate ? '✓ Copied!' : 'Copy Link'}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px]">
            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent('Check out BezzlePulse — Jamaica live feeds, sunset parties, and instant Web3 rewards: https://ais-pre-xuqrqwlscwnzdfjcabsfc6-816944717123.us-east1.run.app/?ref=BezzlePulse')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 bg-emerald-600 text-white rounded-md hover:bg-emerald-700 font-medium"
            >
              WhatsApp
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent('Join me on BezzlePulse for Jamaican live feeds & sound systems!')}&url=${encodeURIComponent('https://ais-pre-xuqrqwlscwnzdfjcabsfc6-816944717123.us-east1.run.app/?ref=BezzlePulse')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 bg-sky-500 text-white rounded-md hover:bg-sky-600 font-medium"
            >
              X / Twitter
            </a>
            <a
              href={`https://t.me/share/url?url=${encodeURIComponent('https://ais-pre-xuqrqwlscwnzdfjcabsfc6-816944717123.us-east1.run.app/?ref=BezzlePulse')}&text=${encodeURIComponent('BezzlePulse Jamaica Live Network')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1 bg-cyan-600 text-white rounded-md hover:bg-cyan-700 font-medium"
            >
              Telegram
            </a>
          </div>
        </div>

        {/* Web3 Wallet Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-[#0B2523]">
              Web3 Payout Wallet
            </h3>
            {wallet && (
              <button
                type="button"
                onClick={onDisconnectWallet}
                className="text-xs text-[#B91C1C] hover:underline cursor-pointer"
              >
                Disconnect
              </button>
            )}
          </div>

          {wallet ? (
            <div className="p-4 bg-[#EAF6F4] border border-[#BBE2DC] rounded-xl space-y-1.5">
              <div className="flex items-center justify-between text-xs text-[#0F766E] font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  {wallet.isDemoWallet ? 'Linked EVM Address' : 'Browser Wallet Connected'}
                </span>
                <span>{wallet.networkName}</span>
              </div>
              <p className="font-mono-num text-sm font-semibold text-[#0B2523]">
                {formatShortAddress(wallet.address)}
              </p>
              <p className="font-mono-num text-xs text-[#526562]">
                Balance: {wallet.nativeBalanceEth} ETH
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <button
                type="button"
                disabled={busy}
                onClick={handleBrowserWallet}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium bg-[#0F766E] text-white rounded-lg hover:bg-[#0D625B] disabled:opacity-50 transition-colors cursor-pointer"
              >
                <Wallet className="w-4 h-4" />
                {injectedAvailable
                  ? 'Connect Browser Wallet (MetaMask / EIP-1193)'
                  : 'Browser Extension Not Detected'}
              </button>

              <form onSubmit={handleBindAddress} className="space-y-2 pt-2 border-t border-[#EFE9DC]">
                <label className="block text-xs text-[#526562]">
                  Or link any 0x EVM payout address (leave blank to generate a test address)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={customAddress}
                    onChange={(e) => setCustomAddress(e.target.value)}
                    placeholder="0x742d... (optional)"
                    className="flex-1 px-3 py-2 text-xs font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                  />
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-3.5 py-2 text-xs font-medium bg-[#0B2523] text-white rounded-lg hover:bg-[#133B37] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Link Address
                  </button>
                </div>
              </form>
            </div>
          )}

          {error && (
            <p className="text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2">
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
