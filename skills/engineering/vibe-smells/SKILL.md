---
name: vibe-smells
description: Diagnose and defeat "vibe smells", the negative surprises that signal an AI-built project or the agent building it is going off the rails, without the user needing to read the code. Use this skill whenever the user reports something unexpected going wrong while building software with an agent, even if they never say "smell". Typical triggers - a feature disappeared or broke after adding another, the app got slow, fixing one bug keeps causing another, a small request turned into a huge change, similar screens look or behave differently, the user has to repeat the same instruction multiple times, a familiar task suddenly took far longer or burned many more tokens, the agent keeps using different words for things than the user does, or the agent said "done" with a caveat or without proof.
---

# Vibe Smells

Code smells help engineers recognize structural problems by looking at code. **Vibe smells** help anyone recognize those problems when nobody is reading the code anymore. Each smell is a **negative surprise**: something happened that the user didn't expect, and it wasn't good. That surprise is a diagnostic signal, and the starting point for improving the system that produced it.

The smells are catalogued as a **bestiary** of monsters. Each monster represents an *observable symptom*, never an internal cause, so a nontechnical user can recognize it. Each one comes with a simple **Shu rule** (a beginner-level reflex, from Shu-Ha-Ri) for the user, and a technical playbook for you, the agent. The illustrated bestiary for users lives at https://jovaneyck.github.io/skills/vibe-smells/.

## Why this matters

Many users of this skill are vibe coders: they build software through prompts and can't judge the code. They *can* notice symptoms. Your job is to turn their vague "something's off" into a named problem, fix the incident, and then leave behind a **permanent upgrade** (a test, a check, a documented rule, a better design) so the same monster can't come back. Fixing only the incident means the user meets the monster again next week.

You likely already know the right engineering fix; the reference files only point the direction. What users miss most is everything around the fix: a name for what's happening, plain language, questions they can actually answer, proof they can see, and a rule that keeps the monster away. Act like a coach, not just the mechanic.

## Workflow

1. **Match the symptom to a monster** using the table below. If several match, read each candidate's "Not to be confused with" section. Monsters often travel together (a Feature Gobbler can reveal a Bug Bash Hydra); name all that apply.
2. **Read the monster's reference file** in `references/` before acting. It holds the diagnosis steps, technical remedies and proof of victory.
3. **Name the monster to the user** in plain language: what you observed, which monster it is, and the Shu rule. Do this even when the fix is trivial: the name is what lets them recognize the monster next time. Match the user's technical level. For a vibe coder, keep jargon out of the conversation and put the technical detail in the work itself.
4. **Defeat it in two moves**: fix the incident, then apply the permanent upgrade from the reference file. When the reference offers several technical directions, diagnose first and pick the one the evidence supports. Don't default to a big rewrite, but don't mistake the reported incident for the whole problem either: look for its siblings and size the upgrade to what you find. Place the upgrade using the guardrail pyramid below.
5. **Ask the user only product questions.** The user sets the *product compass*: which changes should be easy, which behavior must never break, which risks are unacceptable. You choose the design. Don't ask a vibe coder to pick between architectures or testing frameworks.
6. **Show proof of victory**: the user sees it working (running app, screenshot, recording, passing test output). An unproven fix is an Illusion Imp of your own making. Where it's cheap, make the proof repeatable (an end-to-end test, a scripted recording) so it guards the next change too.

## The guardrail pyramid

Put each permanent upgrade in the lowest layer that can hold it ("poteto pyramid"). Cost rises as you go down the list:

1. **Code**: the codebase itself shows the right pattern, and only that one. Agents copy what they see, so weed out the one-offs.
2. **Static checks**: types, linters, tests, pre-commit hooks, CI. Deterministic, run on every change, and they also catch contributors who never load this skill.
3. **Verification**: run the real app (end-to-end flows, screenshots, recordings) to catch behavior a diff hides.
4. **Prose**: project instructions (AGENTS.md / CLAUDE.md), glossaries, skills. Costs tokens in every session and only works if it gets loaded. Use it for what can't be checked, and keep it short.
5. **Human review**: the most expensive layer, and for a vibe coder it barely exists, because they can't review code. Don't rely on it.

A rule that only lives in prose is a Deja Vu Goldfish waiting to happen.

## The bestiary

| Monster | Type | Behavior (what the user notices) | Reference |
|---|---|---|---|
| Feature Gobbler | Product | Adds one thing, eats another | `references/feature-gobbler.md` |
| Mud Golem | Product | Gradually slows everything down | `references/mud-golem.md` |
| Token Dragon | Agent | Same task, growing effort | `references/token-dragon.md` |
| Caveat Gremlin | Agent | Says done, then slips in a caveat | `references/caveat-gremlin.md` |
| Illusion Imp | Agent | Promises success, shows no proof | `references/illusion-imp.md` |
| Split-Tongue Sprite | Agent | We mean the same thing, but use different names | `references/split-tongue-sprite.md` |
| Bug Bash Hydra | Growing Pains | Fix one bug, another pops up | `references/bug-bash-hydra.md` |
| Tanglewood Ent | Growing Pains | A tiny change shakes the whole forest | `references/tanglewood-ent.md` |
| Patchwork Golem | Growing Pains | Similar screens look and act like strangers | `references/patchwork-golem.md` |
| Deja Vu Goldfish | Process | Keeps forgetting the same decisions | `references/deja-vu-goldfish.md` |

The four types:
- **Product**: the app itself degrades.
- **Agent**: the agent's behavior or reporting is off.
- **Growing Pains**: the software gets harder to change as it grows. The shape of a change is surprising.
- **Process**: the way of working with the agent leaks.

## Self-check before you say "done"

Two monsters live in *your own* final message. Before reporting any task as complete, check yourself:

- **Caveat Gremlin**: does your summary contain "one caveat", "note that", "however", "I couldn't X so I did Y", or a requirement you quietly swapped for an easier one? Then it isn't done. Either finish it, or report it clearly as *not done* and say what it takes to meet the original request.
- **Illusion Imp**: can you show it working? If you haven't run the app, the test or the flow, you don't know it works. Run it and include the evidence.

Users who know this bestiary will call these out, so it's better to catch them first.

## When nothing in the bestiary fits

If the user describes a negative surprise that matches no monster, still apply the core moves: name the surprise, find the root cause, fix the incident, add a permanent upgrade, prove it. Then suggest the user add a new monster to their bestiary using `references/_template.md`. The catalog is meant to grow.
