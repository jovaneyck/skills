# Bug Bash Hydra

**Type**: Growing Pains
**Behavior**: Fix one bug, another pops up.
**How to Defeat** (Shu rule): Three regressions in a row? Stop patching. Find the underlying cause. Show the full flow working together.

## Recognize it

e.g. a habit tracker: fix the reminders, the streak breaks. Fix the streak, the weekly stats go wrong. Fix the stats, reminders fire twice.

- User says: "now something else broke", "this is the third time".
- You notice: you're fixing a bug from your own previous fix; the same files keep flip-flopping.

## Not to be confused with

- **Feature Gobbler**: one regression. The Hydra is the pattern.
- **Tanglewood Ent**: makes one change *big*; the Hydra makes a series of fixes *fragile*. Often the same root cause.

## Defeat it

- **Diagnose**: keep two causes open and let evidence decide: missing or wrong-level tests (only mocked unit tests), or coupled design (shared state, god object, shared config). Look at what the broken features have in common.
- **Fix**: write failing high-level tests for the *whole* journey first, then fix until they all pass together.
- **Upgrade**: add high-level regression tests for every critical journey and run them in CI; if coupling is the cause, decouple in small steps behind those tests (separate state, clear module boundaries, single source of truth).

## Ask the user

Which journeys must always work together? Which areas will keep changing?

## Proof of victory

The user sees the full flow working end to end, guarded by an automated journey test.
