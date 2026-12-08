# Jo Van Eyck's Agentic Engineering Skills

Composable [agent skills](https://skills.sh) for agentic engineering. Each skill is self-contained that any compatible coding agent can discover and run.

## Install

### Via [skills.sh](https://skills.sh)

Installs the skills into your project so you can read and tweak them:

```bash
npx skills@latest add jovaneyck/skills
```

You'll be prompted to pick which skills and which agents to install for.

### Via Claude Code plugin (managed, auto-updating)

```bash
claude plugin marketplace add jovaneyck/skills
claude plugin install jovaneyck-skills@jovaneyck
```

## Skills

| Skill                                                    | Category    | What it does                                                                                                                                                                                                           |
| -------------------------------------------------------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`c4-diff`](skills/engineering/c4-diff/SKILL.md)         | engineering | Generate before/after/diff C4 **component** diagrams (Mermaid) between two commit-ish references, so a reviewer can see the architectural impact of a PR or change at a glance.                                        |
| [`vibe-smells`](skills/engineering/vibe-smells/SKILL.md) | engineering | Diagnose and defeat "vibe smells": negative surprises (features vanishing, bugs multiplying, repeated instructions, unproven "done") that signal an AI-built project is going off the rails, without reading the code. |
| [`extract-adr`](skills/engineering/extract-adr/SKILL.md) | engineering | Extract Architecture Decision Records (Nygard template) from meeting minutes, workshop notes and discussion documents, focusing on the why, the alternatives and the accepted trade-offs.                              |
| [`pbt`](skills/testing/pbt/SKILL.md)                     | testing     | Heuristics for discovering and writing property-based tests: eight property patterns plus the Enterprise Developer From Hell technique for making properties strict.                                                   |

## Repository structure

```
skills/<category>/<name>/SKILL.md   # the skills (catalog layout, grouped by category)
examples/<skill>/                   # sample codebases + rendered artifacts per skill
evals/<skill>/                      # skill-creator benchmark runs (not skills)
```

### Adding a new skill

1. Create `skills/<category>/<name>/SKILL.md` (reuse an existing category or add a new one).
   A new category must also be added to the `skills` array in `.claude-plugin/marketplace.json`,
   otherwise the Claude Code plugin won't discover it.
2. Give it YAML frontmatter with a `name` and a `description` rich in trigger phrases — the
   `description` is what the agent matches on to decide when to invoke the skill.
3. Keep any supporting docs in a `references/` folder *inside that skill*.
4. Add a row to the Skills table above.

Skills are discovered by their `SKILL.md`, so keep non-skill material (evals, examples)
out of `skills/`.
