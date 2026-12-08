# Tanglewood Ent

**Type**: Growing Pains
**Behavior**: A tiny change shakes the whole forest.
**How to Defeat** (Shu rule): If a small ask becomes a huge change, stop. Explain what is connected. Make future changes smaller.

## Recognize it

The *shape* of a change is surprising: "rename this label" touches 40 files. A nontechnical user can still sense "that seems big for what I asked".

- You notice: `git diff --stat` is large for a small request; the same edit repeated everywhere (shotgun surgery); or everything crammed into one god file.

## Not to be confused with

- **Bug Bash Hydra**: fixes *break* things. The Ent makes changes *big*, even when nothing breaks.
- **Patchwork Golem**: shows up as UI inconsistency, not change size.

## Defeat it

- **Diagnose**: compare request size with change size; visualize what's connected (dependency graph, before/after C4 diagram) and show the user a simple version. Usual causes: duplicated knowledge, god classes, leaky layers, code organized by technical layer instead of by feature.
- **Fix**: make the change easy first, then make the easy change.
- **Upgrade**: introduce a single source of truth for duplicated knowledge; modularize by feature (vertical slices); encapsulate what varies; split god classes; refactor in small steps behind regression tests; document module boundaries in the project instructions.

## Ask the user

Are more changes of *this kind* coming? Then the design should make exactly that kind of change easy.

## Proof of victory

The user gets a short explanation of what was tangled, and the next similar change touches only a few places.
