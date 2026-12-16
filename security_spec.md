# TerraPulse Security Specification

## 1. Data Invariants
1. A `UserProfile` at `/users/{userId}` can only be read or modified by the authenticated verified owner (`request.auth.uid == userId`) or a verified admin (`uglyhead777@gmail.com`). Users cannot list other users' profiles.
2. `UserProfile.uid` and `UserProfile.createdAt` are immutable after creation; `updatedAt` must equal `request.time`.
3. `UserProfile.discoveredMomentIds` is strictly bounded to at most 50 string entries.
4. `FieldNote` documents at `/fieldNotes/{noteId}` require `authorId == request.auth.uid`, `visibility == 'public'`, `likesCount == 0` on creation, and `createdAt == request.time`. Only the author or an admin may delete a note; likes updates may only modify `likesCount` by +1.
5. `PayoutRequest` documents at `/payoutRequests/{payoutId}` require `userId == request.auth.uid`, a valid 42-char EVM address (`^0x[a-fA-F0-9]{40}$`), `amountUsd > 0 && amountUsd <= 10000`, and `status == 'Queued'` on creation. Once `status == 'Settled'`, non-admin updates are blocked.
6. `AdsenseLedgerEntry` documents at `/adsenseLedger/{entryId}` enforce strict 50/50 split invariants (`ownerShareUsd + communityPoolUsd <= grossRevenueUsd + 0.02`, `ownerShareUsd >= 0`, `communityPoolUsd >= 0`) and owner scoping (`userId == request.auth.uid`).

## 2. Dirty Dozen Attack Payloads (All Must Fail with PERMISSION_DENIED)
1. **Shadow Field Injection on User Create**: `/users/uid1` with extra `isAdmin: true` -> Blocked by `hasOnly(...)`.
2. **Identity Spoofing on User Create**: `/users/uid2` signed in as `uid1` -> Blocked by `isOwner(userId)` & `uid == request.auth.uid`.
3. **Unverified Email Write**: Any write with `email_verified: false` -> Blocked by `isVerifiedUser()`.
4. **Oversized ID Poisoning**: `/fieldNotes/<200-char-id>` -> Blocked by `isValidId()`.
5. **Unbounded Array Bomb**: `UserProfile.discoveredMomentIds` with 51 items -> Blocked by `size() <= 50`.
6. **Client Timestamp Forgery**: `createdAt` set to past date instead of `request.time` -> Blocked by `createdAt == request.time`.
7. **PII Blanket List Read**: `list` query on `/users` by non-admin -> Blocked by `allow list: if isAdmin()`.
8. **Cross-User Payout Hijack**: Creating `/payoutRequests/p1` with `userId: 'victim'` -> Blocked by `userId == request.auth.uid`.
9. **Instant Settled Status Bypass**: Creating `/payoutRequests/p2` with `status: 'Settled'` -> Blocked by `status == 'Queued'`.
10. **Terminal State Tampering**: Updating a `Settled` payout request as non-admin -> Blocked by `existing().status != 'Settled'`.
11. **Invalid Wallet Address Injection**: `walletAddress: 'not-an-evm-address'` -> Blocked by regex `^0x[a-fA-F0-9]{40}$`.
12. **Field Note Author Impersonation / Content Overflow**: `message` > 280 chars or `authorId != request.auth.uid` -> Blocked by `isValidFieldNote()`.
