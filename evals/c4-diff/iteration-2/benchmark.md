# Benchmark — c4-diff (iteration-2: updated skill vs pre-change snapshot)

Same eval as iteration-1 (`example-order-processing-diff`, base `08da9df` → head `03363a5`).
Baseline this round is the **old skill snapshot** (`skill-snapshot/`), not a no-skill run — the
question is whether the edits improved the skill, so we compare skill-vs-skill.

| Configuration          | Assertions passed | Ambiguities the agent had to guess on           |
| ---------------------- | ----------------- | ----------------------------------------------- |
| with_skill (updated)   | 6/6               | 0 — "the skill was clear"                       |
| old_skill (pre-change) | 4/6               | 3 — legend placement, DTO exclusion, output dir |

## Impact

Correctness was already at parity in iteration-1 (the example is small enough that even a no-skill
baseline gets the graph right), so the edits couldn't and didn't move correctness. What they moved is
**determinism and cleanliness** — the things that make the skill produce the *same* good artifact every
run instead of relying on the agent's judgment:

1. **DTO exclusion is now instructed, not guessed.** Old skill: the agent excluded `Order` only by
   imitating the example and explicitly flagged the missing rule. New skill: the rule is stated; no
   guesswork.
2. **Legend is now diff-only by instruction.** In iteration-1 the (old) skill leaked the color legend
   into `before.component.md`; the old-skill run this round left it out but flagged the template as
   ambiguous. New skill removes the ambiguity outright.
3. **`before`/`after` are cleaner single-state snapshots.** New skill drops the `Head:` line from the
   `before` artifact; old skill still carries both Base+Head, implying a comparison that a single-state
   snapshot doesn't make.
4. **Sequence-change temptation is defused.** Both runs noticed the `reserve → charge` reordering, but
   only the new skill has an explicit rule, so the new run confidently kept it to one summary line
   rather than agonizing over whether to draw it.
5. **Inline edge evidence** (call symbol in the relationship technology slot) is now sanctioned by the
   skill; both runs happened to use it here, but it's now intentional rather than incidental.

## Honest caveat

This is still a single, easy example, so the numbers measure *reduced ambiguity/variance*, not a
correctness gain — exactly what the edits targeted. The DTO-exclusion, rename-as-change, and
no-op-commit rules won't be truly stress-tested until the example set is expanded (see the "Strengthen
the eval" section of `suggestions.md`). The strongest signal here is qualitative: the agent went from
reporting three judgment calls to reporting none.
