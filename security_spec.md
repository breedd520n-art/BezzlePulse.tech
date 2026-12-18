# BezzlePulse Security Specification & Red-Team Verification

## 1. Data Invariants
1. **PII Isolation (Split Collection)**: Sensitive user records (`users/{userId}` containing wallet addresses, reward balances, and AdSense publisher IDs) remain readable/writable ONLY by `isOwner(userId)` or verified `isAdmin()`. Public social directory profiles live strictly in `publicProfiles/{uid}` with zero PII (no email, phone, wallet, or balance fields).
2. **Verified Identity Ownership**: Every create operation across `stories`, `socialPosts`, `comments`, `friendships`, `chatThreads`, `messages`, and `callSessions` requires `isVerifiedUser()` (`request.auth.token.email_verified == true`) and enforces that the author/caller/requester field equals `request.auth.uid`.
3. **Deterministic Friendship Isolation**: Friend links (`/friendships/{pairId}`) require `users` to contain exactly 2 distinct UIDs including `request.auth.uid`, and reads/lists are strictly gated on `request.auth.uid in resource.data.users`. Only the `recipientId` can transition a `'pending'` request to `'accepted'` or `'declined'`.
4. **Scoped Messaging & Channels**: Private DMs (`/chatThreads/{threadId}`) require `kind == 'dm'`, `visibility == 'private'`, and `memberIds.size() == 2`. Subcollection messages verify parent membership (or `visibility == 'public'` for community channels) via `get()`.
5. **Terminal Call Locking**: WebRTC `/callSessions/{callId}` only expose reads, answers, and ICE candidates to `participantIds` (`size() == 2`). Once `status` reaches `'ended'` or `'declined'`, all further client modifications are denied.
6. **Temporal Integrity & Immortal Fields**: Every `createdAt` equals `request.time`, every `updatedAt` equals `request.time`, and ownership/creator IDs remain immutable on update.

## 2. The "Dirty Dozen" Payloads (Adversarial Rejections)
1. **Unauthenticated DM Snooping**: Anonymous/signed-out `get` or `list` on `/chatThreads/{id}` -> `PERMISSION_DENIED`.
2. **Cross-User PII Probe**: Authenticated non-admin user reading `/users/{otherUid}` -> `PERMISSION_DENIED`.
3. **Public Profile Impersonation**: Creating `/publicProfiles/{otherUid}` where `uid != request.auth.uid` -> `PERMISSION_DENIED`.
4. **PII Injection on Public Profile**: Shadow update adding `email` or `rewardBalanceUsd` to `/publicProfiles/{uid}` -> `PERMISSION_DENIED` (`hasOnly` rejection).
5. **Self-Accepted Friend Request**: Requester creating `/friendships/{pairId}` directly with `status: 'accepted'` -> `PERMISSION_DENIED`.
6. **Requester Force-Accepting Pending Request**: Requester updating `status` from `'pending'` to `'accepted'` when `recipientId != request.auth.uid` -> `PERMISSION_DENIED`.
7. **Unauthorized DM Eavesdropping**: Third user listing or reading `/chatThreads/{dmId}/messages` when not in parent `memberIds` -> `PERMISSION_DENIED`.
8. **Sender Spoofing in Channel**: Posting `/chatThreads/{chanId}/messages/{msgId}` with `senderId: otherUid` -> `PERMISSION_DENIED`.
9. **Post Like Inflation / Value Poisoning**: Updating `socialPosts/{postId}` `likesCount` by `+100` instead of `+1` -> `PERMISSION_DENIED`.
10. **Resurrecting Ended Call**: Updating `/callSessions/{callId}` from `'ended'` back to `'active'` -> `PERMISSION_DENIED` (terminal state lock).
11. **Backdated Timestamp Injection**: Creating `socialPosts/{postId}` with `createdAt` in the past instead of `serverTimestamp()` (`request.time`) -> `PERMISSION_DENIED`.
12. **Privilege Escalation via Shadow Field**: Updating `/users/{uid}` with extra `isAdmin: true` or unverified `email_verified == false` admin claim -> `PERMISSION_DENIED`.

## 3. Red-Team Audit Outcome
- All 12 adversarial payloads are explicitly blocked at rule evaluation via `isVerifiedUser()`, strict `hasAll`/`hasOnly` schema validators, `affectedKeys().hasOnly(...)` action-scoped updates, `request.time` timestamp locks, and parent `get()` checks.
