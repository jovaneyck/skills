# Benchmark — c4-diff (iteration-1)

Single eval: `example-order-processing-diff` (base `08da9df` → head `03363a5`).

| Configuration | Assertions passed | Notes                                                         |
| ------------- | ----------------- | ------------------------------------------------------------- |
| with_skill    | 8/8               | Full template compliance, exact palette, provenance, evidence |
| without_skill | 5/8               | Graph correct, but non-standard labels/palette, no provenance |

## Key observation

Both configurations produced an **architecturally correct** graph (added `InventoryService`,
removed `NotificationService`, changed `OrderService`). The example is small and unambiguous, so
correctness does **not** discriminate between skill and baseline. The skill's measurable value is
**format standardization**: accessibility label convention, the exact GitHub-style color palette,
commit provenance, and a dedicated per-element evidence section — all things a baseline improvises
differently every time.

Implication: the current example under-tests the skill's genuinely hard behaviors (renames/moves,
PR merge-base selection, non-architectural no-op changes, >20-element subgraphs, DTO exclusion).
The eval should be expanded to exercise those paths.
