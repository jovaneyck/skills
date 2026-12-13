# Mud Golem

**Type**: Product
**Behavior**: Gradually slows everything down.
**How to Defeat** (Shu rule): Make it fast again. Set a speed baseline. Alert when it slows.

## Recognize it

Things that used to feel instant become noticeably slow, often creeping in as data and features grow.

- User says: "the dashboard takes forever now", "it used to be snappy".
- You notice: slower requests or test runs, growing bundles, queries inside loops.

## Not to be confused with

- **Token Dragon**: the Dragon slows down *building* the app. The Golem slows down the *app*.

## Defeat it

- **Diagnose**: measure before changing anything (profiler, devtools, query logs) with realistic data volumes. Usual suspects: N+1 queries, missing indexes, no pagination, oversized bundles.
- **Fix**: fix the measured bottleneck, then measure again.
- **Upgrade**: record a speed baseline; add performance budgets to CI (Lighthouse CI, load tests). Once live, recommend monitoring and alerts to the user; don't set them up without their approval.

## Ask the user

Which actions must feel fast, and what's fast enough?

## Proof of victory

The user feels the difference, sees before/after timings, and an automated budget or alert exists.
