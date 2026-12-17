import { useState } from 'react';
import { ExternalLink, ShieldCheck, Wallet, X } from 'lucide-react';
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
  onSignOut: () => Promise<void>;
  onWalletConnected: (wallet: WalletConnection) => Promise<void>;
  onDisconnectWallet: () => void;
}

export function WalletModal({
  isOpen,
  onClose,
  isSignedIn,
  userEmail,
  userName,
  wallet,
  onGoogleSignIn,
  onWalletConnected,
  onDisconnectWallet,
}: WalletModalProps) {
  const [customAddress, setCustomAddress] = useState('');
  const [busy, setBusy] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const injectedAvailable = hasInjectedWallet();

  const handleSignInClick = async () => {
    setAuthError(null);
    setAuthBusy(true);
    try {
      await onGoogleSignIn();
    } catch (err) {
      setAuthError(
        err instanceof Error ? err.message : 'Unable to sign in with Google.',
      );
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
      <div className="w-full max-w-md bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-6 shadow-xl max-h-[92vh] overflow-y-auto">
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
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg shrink-0">
                ✓ Connected & Synced
              </span>
            ) : (
              <button
                type="button"
                disabled={authBusy}
                onClick={handleSignInClick}
                className="px-3.5 py-2 text-xs font-medium bg-[#0B2523] text-white rounded-lg hover:bg-[#133B37] disabled:opacity-60 transition-colors shrink-0 cursor-pointer"
              >
                {authBusy ? 'Connecting...' : 'Sign In with Google'}
              </button>
            )}
          </div>

          {authError && !isSignedIn && (
            <div className="text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2.5 space-y-2">
              <p>{authError}</p>
              {needsDomainAuth && currentHost && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <a
                    href="https://console.firebase.google.com/project/adroit-philosophy-ppjks/authentication/settings"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#0B2523] text-white font-semibold hover:bg-[#133B37]"
                  >
                    Add "{currentHost}" in Firebase <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href="https://ais-pre-xuqrqwlscwnzdfjcabsfc6-816944717123.us-east1.run.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-[#E3DAC9] text-[#0B2523] font-semibold hover:border-[#0F766E]"
                  >
                    Or Sign In via Mirror <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
          )}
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
