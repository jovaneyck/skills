# Patchwork Golem

**Type**: Growing Pains
**Behavior**: Similar screens look and act like strangers.
**How to Defeat** (Shu rule): Make the similar screens match. Find the shared pattern. Use it next time too.

## Recognize it

Three screens, three different-looking tables: different spacing, sorting, buttons, error messages. Visible without reading any code.

- User says: "why do these lists all look different?", "it feels inconsistent".
- You notice: the same kind of UI element built from scratch repeatedly, or copy-pasted components drifting apart.

## Not to be confused with

- **Tanglewood Ent**: duplication can cause both. The Golem is the *visible* symptom.

## Defeat it

Rule of three: three similar-but-different elements means a missing building block.

- **Diagnose**: inventory the instances and how they differ in look *and* behavior.
- **Fix**: align them on the best version, before adding another one.
- **Upgrade**: introduce a design system (shared components plus design tokens) and replace the one-offs; share behavior too (validation, loading, errors); document the canonical example in the project instructions; optionally add a component catalog or visual regression tests.

## Ask the user

Which existing version do they like best? Which kinds of screens will they add more of?

## Proof of victory

The user sees the screens side by side looking and behaving alike, and the next one uses the shared building block.
