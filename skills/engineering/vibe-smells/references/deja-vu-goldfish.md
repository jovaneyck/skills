# Deja Vu Goldfish

**Type**: Process
**Behavior**: Keeps forgetting the same decisions.
**How to Defeat** (Shu rule): If you repeat the same rule three times, write it down where the agent will see it next time.

## Recognize it

The user keeps re-explaining the same thing: "use euros", "don't touch auth", "we use pnpm". Or the same bug keeps coming back.

- User says: "I told you this already", "again?"

## Not to be confused with

- **Bug Bash Hydra**: *different* bugs caused by fixes. The Goldfish is the *same* decision or mistake returning.
- **Split-Tongue Sprite**: the Sprite never agreed on the words in the first place. The Goldfish forgets what was agreed.

## Defeat it

- **Diagnose**: phrase the repeated rule as one clear statement; check whether it's written somewhere the agent doesn't load.
- **Fix**: apply it to the current work.
- **Upgrade**: prefer deterministic enforcement over prose: a lint rule, type, test, pre-commit hook or CI check (a recurring bug gets a regression test). Otherwise write it into the project instructions (AGENTS.md / CLAUDE.md), short and specific. Log nontrivial decisions with their reasoning (ADRs). Prune stale rules so the important ones don't drown, and so the instructions don't feed a Token Dragon.

## Ask the user

Is this rule permanent, and does it apply to the whole project?

## Proof of victory

The rule lives somewhere durable, ideally as an automated check, and the user can see where.
