import { useCallback, useEffect, useState } from 'react';
import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  Check,
  Coins,
  DollarSign,
  RefreshCw,
  Save,
  Search,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import type { UserProfile } from '../types';
import { formatShortAddress } from '../utils/web3';

interface FounderUsersEarningsManagerProps {
  currentUserUid?: string;
  onSyncSelfProfile?: (
    uid: string,
    xp: number,
    rewardBalanceUsd: number,
    totalEarnedUsd: number,
  ) => void;
  onToast?: (msg: string) => void;
}

interface DraftAmounts {
  xp: string;
  rewardBalanceUsd: string;
  totalEarnedUsd: string;
}

export function FounderUsersEarningsManager({
  currentUserUid,
  onSyncSelfProfile,
  onToast,
}: FounderUsersEarningsManagerProps) {
  const [usersList, setUsersList] = useState<UserProfile[]>([]);
  const [drafts, setDrafts] = useState<Record<string, DraftAmounts>>({});
  const [isLoading, setIsLoading] = useState(false);
  const [savingUid, setSavingUid] = useState<string | null>(null);
  const [savedUid, setSavedUid] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const loadUsers = useCallback(async () => {
    const user = auth.currentUser;
    if (!user?.emailVerified) return;
    setIsLoading(true);
    setErrorMessage(null);
    const usersPath = 'users';
    try {
      const snap = await getDocs(
        query(collection(db, usersPath), orderBy('updatedAt', 'desc'), limit(100)),
      );
      const loaded: UserProfile[] = snap.docs.map((d) => {
        const data = d.data() as Partial<UserProfile>;
        return {
          uid: String(data.uid || d.id),
          displayName: String(data.displayName || 'Explorer'),
          walletAddress: String(data.walletAddress || ''),
          preferredChain: data.preferredChain || 'Base',
          xp: Number(data.xp || 0),
          rewardBalanceUsd: Number(data.rewardBalanceUsd || 0),
          totalEarnedUsd: Number(data.totalEarnedUsd || 0),
          discoveredMomentIds: Array.isArray(data.discoveredMomentIds)
            ? data.discoveredMomentIds
            : [],
          adsensePublisherId: String(data.adsensePublisherId || ''),
          adsenseSlotId: String(data.adsenseSlotId || ''),
          createdAt: data.createdAt,
          updatedAt: data.updatedAt,
        };
      });

      loaded.sort((a, b) => {
        if (a.uid === currentUserUid) return -1;
        if (b.uid === currentUserUid) return 1;
        return b.rewardBalanceUsd - a.rewardBalanceUsd || b.xp - a.xp;
      });

      setUsersList(loaded);
      const nextDrafts: Record<string, DraftAmounts> = {};
      for (const u of loaded) {
        nextDrafts[u.uid] = {
          xp: String(Math.round(u.xp)),
          rewardBalanceUsd: u.rewardBalanceUsd.toFixed(2),
          totalEarnedUsd: u.totalEarnedUsd.toFixed(2),
        };
      }
      setDrafts(nextDrafts);
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Unable to load registered users.',
      );
      handleFirestoreError(err, OperationType.LIST, usersPath);
    } finally {
      setIsLoading(false);
    }
  }, [currentUserUid]);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  const commitUserUpdate = async (
    target: UserProfile,
    nextXpRaw: number,
    nextBalanceRaw: number,
    nextEarnedRaw: number,
  ) => {
    const safeXp = Math.max(0, Math.min(10000000, Math.round(nextXpRaw)));
    const safeBalance = Math.max(
      0,
      Math.min(100000, Number(nextBalanceRaw.toFixed(2))),
    );
    const safeEarned = Math.max(
      safeBalance,
      Math.min(1000000, Number(nextEarnedRaw.toFixed(2))),
    );

    setSavingUid(target.uid);
    const userPath = `users/${target.uid}`;
    try {
      await updateDoc(doc(db, 'users', target.uid), {
        xp: safeXp,
        rewardBalanceUsd: safeBalance,
        totalEarnedUsd: safeEarned,
        updatedAt: serverTimestamp(),
      });

      setUsersList((prev) =>
        prev.map((u) =>
          u.uid === target.uid
            ? {
                ...u,
                xp: safeXp,
                rewardBalanceUsd: safeBalance,
                totalEarnedUsd: safeEarned,
              }
            : u,
        ),
      );
      setDrafts((prev) => ({
        ...prev,
        [target.uid]: {
          xp: String(safeXp),
          rewardBalanceUsd: safeBalance.toFixed(2),
          totalEarnedUsd: safeEarned.toFixed(2),
        },
      }));

      if (target.uid === currentUserUid && onSyncSelfProfile) {
        onSyncSelfProfile(target.uid, safeXp, safeBalance, safeEarned);
      }

      setSavedUid(target.uid);
      window.setTimeout(() => {
        setSavedUid((prev) => (prev === target.uid ? null : prev));
      }, 2200);
      onToast?.(
        `Updated ${target.displayName}: ${safeXp.toLocaleString()} BP · $${safeBalance.toFixed(2)} USD`,
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, userPath);
    } finally {
      setSavingUid(null);
    }
  };

  const handleSaveRow = (target: UserProfile) => {
    const draft = drafts[target.uid];
    if (!draft) return;
    const xpNum = Number(draft.xp);
    const balNum = Number(draft.rewardBalanceUsd);
    const earnedNum = Number(draft.totalEarnedUsd);
    if (
      !Number.isFinite(xpNum) ||
      !Number.isFinite(balNum) ||
      !Number.isFinite(earnedNum)
    ) {
      onToast?.('Please enter valid numbers for BP and USD amounts.');
      return;
    }
    void commitUserUpdate(target, xpNum, balNum, earnedNum);
  };

  const handleQuickCredit = (
    target: UserProfile,
    deltaXp: number,
    deltaUsd: number,
  ) => {
    const nextXp = target.xp + deltaXp;
    const nextBalance = Number((target.rewardBalanceUsd + deltaUsd).toFixed(2));
    const nextEarned = Number((target.totalEarnedUsd + deltaUsd).toFixed(2));
    void commitUserUpdate(target, nextXp, nextBalance, nextEarned);
  };

  const filteredUsers = usersList.filter((u) => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return true;
    return (
      u.displayName.toLowerCase().includes(q) ||
      u.uid.toLowerCase().includes(q) ||
      u.walletAddress.toLowerCase().includes(q) ||
      String(u.preferredChain).toLowerCase().includes(q)
    );
  });

  const combinedBp = usersList.reduce((acc, u) => acc + u.xp, 0);
  const combinedBalance = usersList.reduce((acc, u) => acc + u.rewardBalanceUsd, 0);
  const combinedEarned = usersList.reduce((acc, u) => acc + u.totalEarnedUsd, 0);

  return (
    <div className="panel-watermark bg-white border-2 border-[#0F766E]/35 rounded-3xl p-6 sm:p-8 shadow-[0_6px_26px_-8px_rgba(15,118,110,0.16)] space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3DAC9] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-[#0B2523] text-[#F59E0B] flex items-center justify-center shadow-sm shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
              <ShieldCheck className="w-3.5 h-3.5" />
              Founder Cloud Ledger · Live Firestore Sync
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-[#0B2523]">
              Update My Earnings &amp; Registered Users
            </h3>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void loadUsers()}
          disabled={isLoading}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B2523] hover:bg-[#133B37] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          {isLoading ? 'Syncing Users...' : 'Refresh Users'}
        </button>
      </div>

      {/* KPI Totals */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="p-3.5 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9]">
          <p className="text-[11px] font-semibold text-[#526562]">Registered Accounts</p>
          <p className="text-xl font-black font-mono text-[#0B2523] mt-0.5">
            {usersList.length}
          </p>
        </div>
        <div className="p-3.5 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9]">
          <p className="text-[11px] font-semibold text-[#526562]">Combined BP Points</p>
          <p className="text-xl font-black font-mono text-[#D97706] mt-0.5">
            {combinedBp.toLocaleString()} BP
          </p>
        </div>
        <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200">
          <p className="text-[11px] font-semibold text-emerald-900">Available Balances</p>
          <p className="text-xl font-black font-mono text-emerald-800 mt-0.5">
            ${combinedBalance.toFixed(2)}
          </p>
        </div>
        <div className="p-3.5 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9]">
          <p className="text-[11px] font-semibold text-[#526562]">Total Earned All-Time</p>
          <p className="text-xl font-black font-mono text-[#0F766E] mt-0.5">
            ${combinedEarned.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-[#526562] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search users by name, UID, wallet address, or network..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] text-xs sm:text-sm text-[#0B2523] placeholder-[#526562]/70 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
        />
      </div>

      {errorMessage && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
          {errorMessage}
        </div>
      )}

      {/* Users List */}
      {filteredUsers.length === 0 ? (
        <div className="p-8 text-center rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] text-xs text-[#526562]">
          {isLoading
            ? 'Loading registered BezzlePulse accounts...'
            : 'No user accounts matched your search.'}
        </div>
      ) : (
        <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
          {filteredUsers.map((u) => {
            const isSelf = u.uid === currentUserUid;
            const draft = drafts[u.uid] || {
              xp: String(Math.round(u.xp)),
              rewardBalanceUsd: u.rewardBalanceUsd.toFixed(2),
              totalEarnedUsd: u.totalEarnedUsd.toFixed(2),
            };
            const isSaving = savingUid === u.uid;
            const isSaved = savedUid === u.uid;

            return (
              <div
                key={u.uid}
                className={`p-4 rounded-2xl border space-y-3 transition-colors ${
                  isSelf
                    ? 'bg-gradient-to-br from-amber-50/90 via-[#FAF7F0] to-emerald-50/80 border-[#D97706]/60'
                    : 'bg-[#FAF7F0] border-[#E3DAC9]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-bold text-[#0B2523] truncate">
                        {u.displayName}
                      </p>
                      {isSelf && (
                        <span className="px-2 py-0.5 rounded-md bg-[#0B2523] text-[#F59E0B] text-[10px] font-black uppercase">
                          You · Founder
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-md bg-white border border-[#E3DAC9] text-[10px] font-semibold text-[#0F766E]">
                        {u.preferredChain}
                      </span>
                    </div>
                    <p className="text-[11px] font-mono text-[#526562] truncate mt-0.5">
                      UID: {u.uid}
                      {u.walletAddress
                        ? ` · Wallet: ${formatShortAddress(u.walletAddress)}`
                        : ' · No wallet linked'}
                    </p>
                  </div>

                  {/* Quick Credit Chips */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => handleQuickCredit(u, 10, 0.05)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-emerald-50 border border-[#E3DAC9] hover:border-emerald-400 text-[11px] font-bold text-[#0B2523] cursor-pointer disabled:opacity-50"
                    >
                      <Zap className="w-3 h-3 text-[#1db954]" />
                      +10 BP / +$0.05
                    </button>
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => handleQuickCredit(u, 100, 1)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white hover:bg-amber-50 border border-[#E3DAC9] hover:border-amber-400 text-[11px] font-bold text-[#0B2523] cursor-pointer disabled:opacity-50"
                    >
                      <Coins className="w-3 h-3 text-[#D97706]" />
                      +100 BP / +$1.00
                    </button>
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => handleQuickCredit(u, 500, 5)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0F766E] hover:bg-[#0D625B] text-white text-[11px] font-bold cursor-pointer disabled:opacity-50"
                    >
                      <DollarSign className="w-3 h-3" />
                      +$5.00
                    </button>
                  </div>
                </div>

                {/* Inline Numeric Editor */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-end pt-1">
                  <label className="block space-y-1">
                    <span className="text-[11px] font-semibold text-[#526562]">
                      BP Points
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={10000000}
                      step={1}
                      value={draft.xp}
                      onChange={(e) =>
                        setDrafts((prev) => ({
                          ...prev,
                          [u.uid]: { ...draft, xp: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#E3DAC9] text-xs font-mono font-bold text-[#0B2523] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="text-[11px] font-semibold text-[#526562]">
                      Available Balance ($ USD)
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={100000}
                      step="0.01"
                      value={draft.rewardBalanceUsd}
                      onChange={(e) =>
                        setDrafts((prev) => ({
                          ...prev,
                          [u.uid]: { ...draft, rewardBalanceUsd: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#E3DAC9] text-xs font-mono font-bold text-emerald-700 focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="text-[11px] font-semibold text-[#526562]">
                      Total Earned ($ USD)
                    </span>
                    <input
                      type="number"
                      min={0}
                      max={1000000}
                      step="0.01"
                      value={draft.totalEarnedUsd}
                      onChange={(e) =>
                        setDrafts((prev) => ({
                          ...prev,
                          [u.uid]: { ...draft, totalEarnedUsd: e.target.value },
                        }))
                      }
                      className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#E3DAC9] text-xs font-mono font-bold text-[#0B2523] focus:outline-none focus:ring-2 focus:ring-[#0F766E]"
                    />
                  </label>

                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={() => handleSaveRow(u)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B2523] hover:bg-[#133B37] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                  >
                    {isSaved ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Saved!
                      </>
                    ) : (
                      <>
                        <Save className="w-3.5 h-3.5 text-[#F59E0B]" />
                        {isSaving ? 'Saving...' : 'Update User'}
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
