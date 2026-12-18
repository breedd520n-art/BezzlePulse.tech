import { ArrowUpRight, CheckCircle2, Circle, Ticket } from 'lucide-react';
import type { LiveScene, SceneHotspot } from '../types';

interface FieldQuestsViewProps {
  scenes: LiveScene[];
  discoveredMomentIds: string[];
  xp: number;
  rewardBalanceUsd: number;
  onJumpToMoment: (scene: LiveScene, hotspot: SceneHotspot) => void;
  onClaimEventRsvp: (scene: LiveScene) => Promise<void>;
  isFounderVerified?: boolean;
}

function getDiasporaRank(xp: number): string {
  if (xp >= 550) return 'Island Ambassador';
  if (xp >= 300) return 'Yard & Diaspora VIP';
  if (xp >= 120) return 'Festival Insider';
  return 'Island Guest';
}

export function FieldQuestsView({
  scenes,
  discoveredMomentIds,
  xp,
  rewardBalanceUsd,
  onJumpToMoment,
  onClaimEventRsvp,
  isFounderVerified = false,
}: FieldQuestsViewProps) {
  const totalCheckpoints = scenes.reduce(
    (acc, s) => acc + s.hotspots.length + 1,
    0,
  );
  const completedCount = scenes.reduce((acc, s) => {
    const rsvpDone = discoveredMomentIds.includes(`rsvp-${s.id}`) ? 1 : 0;
    const spotsDone = s.hotspots.filter((h) =>
      discoveredMomentIds.includes(h.id),
    ).length;
    return acc + rsvpDone + spotsDone;
  }, 0);
  const pct =
    totalCheckpoints > 0
      ? Math.round((completedCount / totalCheckpoints) * 100)
      : 0;

  return (
    <section className="space-y-8">
      {/* VIP Pass & Rewards Header */}
      <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#0F766E]">
              Jamaica & Diaspora Passbook
            </p>
            <h1 className="font-display text-3xl font-semibold text-[#0B2523] tracking-tight">
              VIP Passes, Parties & Vacation Itinerary
            </h1>
            <p className="text-sm text-[#526562] leading-relaxed">
              Claim RSVP passes and inspect live venue hotspots across Negril, Port Antonio, Ocho Rios, Kingston, Miami, and Montego Bay. Every check-in earns XP and USDC funded by the 50/50 community pool.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 shrink-0 border-t md:border-t-0 pt-4 md:pt-0 border-[#EFE9DC]">
            <div>
              <p className="text-xs text-[#526562]">Diaspora Tier</p>
              <p className="text-sm font-semibold text-[#0B2523] mt-1">
                {getDiasporaRank(xp)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#526562]">Total XP</p>
              <p className="font-mono-num text-lg font-semibold text-[#0B2523] mt-0.5">
                {xp.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#526562]">Available USDC</p>
              <p className="font-mono-num text-lg font-semibold text-[#0F766E] mt-0.5">
                ${rewardBalanceUsd.toFixed(2)}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-[#EFE9DC] space-y-2">
          <div className="flex items-center justify-between text-xs text-[#526562]">
            <span className="inline-flex items-center gap-1.5">
              <Ticket className="w-3.5 h-3.5 text-[#D97706]" />
              Season Event & Vacation Progress
            </span>
            <span className="font-mono-num font-medium text-[#0B2523]">
              {completedCount} of {totalCheckpoints} completed ({pct}%)
            </span>
          </div>
          <div className="h-2 w-full bg-[#EAE3D4] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0F766E] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Official Founder & Creator Certificate (Verified Founder Only) */}
      {isFounderVerified && (
      <div className="panel-watermark bg-gradient-to-br from-white via-[#FAF7F0] to-[#FFF9E6] border-2 border-[#D97706]/50 rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_-10px_rgba(217,119,6,0.18)] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E3DAC9] pb-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold text-[#D97706] uppercase tracking-wider">
              Official Certificate of Founder & Creator
            </p>
            <h2 className="font-display text-2xl font-semibold text-[#0B2523]">
              BezzlePulse · Jamaica & Diaspora Live Network
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#FEF3C7] border border-[#F59E0B]/50 rounded-xl text-xs font-mono-num text-[#92400E] shrink-0 font-semibold">
            <span>Verified Founder Seal</span>
            <span>✓</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div className="space-y-1">
            <p className="text-xs text-[#526562]">Founder & Creator Name</p>
            <p className="font-semibold text-[#0B2523] text-base">Joel Oakley</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-[#526562]">Official Credentials / Email</p>
            <p className="font-mono-num font-medium text-[#0F766E]">uglyhead777@gmail.com</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-[#526562]">Assigned Role & Authorization</p>
            <p className="font-semibold text-[#0B2523]">Founder, Chief Architect & System Admin</p>
          </div>
        </div>

        <div className="pt-3 border-t border-[#EFE9DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#526562]">
          <span>Issued on L2 blockchain & Firestore secure ledger · Zero-Trust ABAC Verified</span>
          <span className="font-mono-num text-[#0F766E]">ID: CERT-FOUNDER-JOEL-OAKLEY-777</span>
        </div>
      </div>
      )}

      {/* Per-Event Checklist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {scenes.map((scene) => {
          const isRsvped = discoveredMomentIds.includes(`rsvp-${scene.id}`);
          const spotsDone = scene.hotspots.filter((h) =>
            discoveredMomentIds.includes(h.id),
          ).length;

          return (
            <div
              key={scene.id}
              className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#EFE9DC] pb-4">
                <div>
                  <p className="text-xs text-[#526562]">
                    {scene.scheduleSummary} · {scene.location}
                  </p>
                  <h2 className="font-display text-xl font-semibold text-[#0B2523] mt-1">
                    {scene.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => void onClaimEventRsvp(scene)}
                  disabled={isRsvped}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isRsvped
                      ? 'bg-[#EAF6F4] text-[#0F766E] border border-[#BBE2DC]'
                      : 'bg-[#D97706] text-white hover:bg-[#B45309]'
                  }`}
                >
                  {isRsvped ? '✓ Pass Claimed' : 'Claim VIP Pass'}
                </button>
              </div>

              <div className="divide-y divide-[#EFE9DC]">
                {scene.hotspots.map((spot) => {
                  const isDone = discoveredMomentIds.includes(spot.id);
                  return (
                    <div
                      key={spot.id}
                      className="py-3 flex items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-[#8DA29E] mt-0.5 shrink-0" />
                        )}
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#0B2523]">
                            {spot.label}
                          </p>
                          <p className="text-xs text-[#526562] truncate">
                            {spot.personOrSubject}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-mono-num text-xs text-[#526562]">
                          +${spot.rewardUsd.toFixed(2)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onJumpToMoment(scene, spot)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-[#FAF7F0] hover:bg-[#0B2523] hover:text-white text-[#0B2523] rounded-md border border-[#E3DAC9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {isDone ? 'Revisit' : 'Open Feed'}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="text-xs text-[#526562] font-mono-num pt-1">
                Venue check-ins: {spotsDone}/{scene.hotspots.length}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
