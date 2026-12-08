# Feature Gobbler

**Type**: Product
**Behavior**: Adds one thing, eats another.
**How to Defeat** (Shu rule): Restore the missing feature. Ask why it vanished. Add safeguards so it won't happen again.

## Recognize it

A new feature lands and an existing one disappears or breaks. Example: we add daily reminders to a habit tracker, and the 60-day streak resets to zero.

- User says: "the export button is gone", "X used to work before you added Y".
- You notice: your diff deletes or rewrites code you weren't asked to touch, or existing tests were removed or loosened.

## Not to be confused with

- **Bug Bash Hydra**: one regression is a Gobbler. If restoring it breaks yet another feature, it's a Hydra.

## Defeat it

- **Diagnose**: find the change that dropped it (`git log -p`, `git bisect`) and why (overwritten file, clobbered shared state, replaced instead of extended).
- **Fix**: restore it so old and new features work together.
- **Upgrade**: add high-level regression tests (end-to-end) for key user journeys; keep a feature inventory in the project instructions; run the full suite in CI; never weaken a test without the user's approval.

## Ask the user

Which features must never disappear?

## Proof of victory

The user sees both features working, and a regression test would now catch the disappearance.
