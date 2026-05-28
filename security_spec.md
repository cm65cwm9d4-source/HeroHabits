# Firebase Security Specification - HEROHABITS

## Data Invariants
1. A User Profile document ID must match the authenticated user's `request.auth.uid`.
2. Users can only modify fields in their own Profile document.
3. Timestamp fields (`createdAt` and `updatedAt`) must be set via server time triggers.
4. Level, XP, and Coins cannot be negative values.

## The "Dirty Dozen" Malicious Payloads
1. **Spoofed User ID Write**: Attempting to write into `/users/attackerId` with user `request.auth.uid = visitorId`.
2. **Negative Level / Stats**: Attempting to set `level: -42` or `coins: -1200`.
3. **Gold Laundering (Coin Injection)**: Attempting to update coin balance from `100` to `999999` directly without completing tasks.
4. **Instantly Defeating Bosses**: Attempting to set `bossHealthProcrastination: -100` instead of a realistic decrement.
5. **Timestamp Spoofing**: Attempting to write a past, future, or manual timestamp block for `createdAt` / `updatedAt` instead of `request.time`.
6. **Shadow Field Injection**: Attempting to add an `isAdmin` flag to bypass permissions.
7. **Buid ID Poisoning**: Specifying an invalid document ID (e.g. 100KB of random garbage symbols) as the user node identifier.
8. **Stat Modification with Mutated Type**: Attempting to upload `streak: "fifteen days"` as a string instead of an integer.
9. **Fake Email Spoofing**: Writing user info with fake email values when restricted to validated emails.
10. **Suit Hijacking**: Attempting to add suits or titles to inventory that are not available or not properly unlocked.
11. **Relational Inconsistency**: Specifying fake references that don't match standard state paths.
12. **Bypassing the Lock of Immortality**: Trying to alter the `createdAt` value after the initial creation action.

## Rules Verification Strategy
The rules must check (1) auth verification, (2) user equivalence match, and (3) standard `isValidUserProfile` schema filters.
We will deploy `firestore.rules` containing these exact gates.
