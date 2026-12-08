# Token Dragon

**Type**: Agent
**Behavior**: Same task, growing effort.
**How to Defeat** (Shu rule): If a familiar task suddenly takes much longer, stop. Find where the extra effort went. Prevent it from happening again.

## Recognize it

Comparable tasks used to take twenty minutes; suddenly one takes eight hours or burns far more tokens. The surprise is the jump.

- User says: "why did this take all afternoon?", "my usage limit is gone".
- You notice: retry loops, slow or flaky test runs, re-reading huge files.

## Not to be confused with

- **Mud Golem**: slows the *app*, not the building of it.
- **Bug Bash Hydra**: a chain of regressions often feeds the Dragon. Defeat both.

## Defeat it

- **Diagnose**: find where the effort went, with evidence. Compare with an earlier fast task. It often points at growing accidental complexity, but don't blame "spaghetti code" without proof.
- **Fix**: stop the expensive loop; finish or re-scope once the cause is known.
- **Upgrade**, depending on the cause: speed up the feedback loop (fast, targeted test commands, documented in the project instructions); fix flaky tests; split god files; trim bloated context; script the dev setup.

## Ask the user

Will this kind of change happen often? Then it's worth making cheap.

## Proof of victory

You can show where the effort went, an upgrade is in place, and the next comparable task is back to its old pace.
