# Patchwork Golem

**Type**: Growing Pains
**Behavior**: Similar screens look and act like strangers.
**How to Defeat** (Shu rule): Make the similar screens match. Find the shared pattern. Use it next time too.

## Recognize it

Three screens, three different-looking tables: different spacing, sorting, buttons, error messages. Visible without reading any code.

- User says: "why do these lists all look different?", "it feels inconsistent".
- You notice: the same kind of UI element built from scratch repeatedly, copy-pasted components drifting apart, raw colors or inline styles where shared components or tokens exist.

## Not to be confused with

- **Tanglewood Ent**: duplication can cause both. The Golem is the *visible* symptom.

## Defeat it

Rule of three: three similar-but-different elements means a missing building block. The user usually reports one mismatch: that is a sample, not the whole golem. Count across the codebase, not just the reported element.

- **Diagnose**: sweep the whole UI, not just the reported spot. Check whether a design system already exists (often it does, unenforced). Inventory one-offs of every element kind and how they differ in look *and* behavior.
- **Fix**: align them on the best version, before adding another one.
- **Upgrade** (by default, not only when asked): introduce or complete the design system (shared components plus design tokens), share behavior too (validation, loading, errors), and replace *every* one-off: agents copy whatever is there, so a single leftover is a template for the next stranger. Enforce it with a lint rule against raw colors, inline styles or raw HTML elements where a shared component exists. Optionally add a component catalog or visual regression tests.

## Ask the user

Which existing version do they like best? Which kinds of screens will they add more of? Those deserve a shared building block first. Provide visuals to aid them in the coice whenever possible.

## Proof of victory

The user sees the screens side by side looking and behaving alike, and the next one uses the shared building block.
