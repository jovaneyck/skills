---
name: extract-adr
description: "Extract Architecture Decision Records (ADRs) from meeting minutes, workshop notes, and discussion documents. Use this skill whenever the user wants to identify and document architectural decisions from source materials like meeting transcripts, workshop outputs, or any document containing architectural discussions. Also trigger when the user asks to create ADRs, parse meeting notes for decisions, document architecture choices, or convert discussions into structured decision records - even if they don't use the term 'ADR' explicitly."
---

# Extract ADRs from Source Documents

Turn meeting minutes and discussion documents into structured Architecture Decision Records following the Nygard template.

## Why this matters

Architecture decisions shape a system's future. Without documenting the reasoning behind them, teams lose context over time. Future developers won't know why a choice was made, what alternatives existed, or what trade-offs were accepted. The value of an ADR isn't the decision itself (that's usually obvious from the code) - it's the **why**, the **alternatives considered**, and the **trade-offs consciously accepted**.

## Workflow

### 1. Read the source material

Read the source documents the user points you to. Understand the full context before identifying individual decisions - some decisions only make sense in relation to others discussed in the same meeting.

### 2. Identify architectural decisions

Scan for signals that a decision was made or discussed:
- Explicit decisions: "we decided to...", "the team agreed...", "we'll go with..."
- Problem-solution pairs: a stated problem followed by a chosen approach
- Technology evaluations: comparing frameworks, databases, platforms
- Trade-off discussions: weighing pros and cons of different approaches
- Design pattern adoptions: choosing between architectural styles

Not every discussion point is a decision. Focus on choices that have a measurable effect on the system's architecture and quality attributes. You can bundle closely related topics into a single ADR (e.g., paging, filtering, and sorting together) when they were discussed as one concern - this prevents over-documentation.

### 3. Write ADRs using the template

For each identified decision, write an ADR following the Nygard template. Read the template from `references/nygard-adr-template.md` in this skill's directory.

For a concrete example of a well-structured ADR, read `references/nygard-adr-example.md`.

When filling in each section, keep these priorities in mind:

**Context** - Write for someone who wasn't in the meeting. Include the business driver (why this decision was needed now), technical constraints that shaped the options, and who was involved. This is the section future readers need most.

**Decision** - State clearly what was decided and why. Not just "we chose X" but "we chose X because it gives us Y while accepting Z".

**Alternatives** - List all options that were discussed, including ones dismissed quickly. Use the pattern:
```
**Option name**: Brief description.
- *Rejected because*: Reason one
- *Rejected because*: Reason two
```
This format makes trade-offs scannable and helps future teams understand what was explicitly ruled out and why.

**Consequences** - Separate into positive and negative. Be honest about the downsides - every architectural decision has them. Include implementation guidelines when the discussion surfaced specific patterns or approaches to follow.

### 4. Generate a trade-off table

Each ADR includes a color-coded trade-off table comparing the alternatives across relevant criteria. This makes the relative strengths and weaknesses immediately visible. Read `references/trade-off-table.md` for the format and color coding system.

### 5. Validate before saving

Before writing the file, verify:
- Title clearly describes the decision and includes a date
- Status is set (default to "proposed" if the source doesn't make it clear)
- Context provides enough background for someone unfamiliar with the situation
- Decision is justified, not just stated
- Alternatives include rejection reasons
- Consequences cover both benefits and drawbacks
- Language uses business/domain terminology (not generic tech jargon)
- Scope covers one architectural decision (or a tightly bundled set)

### 6. Save the ADR

Write to the project's existing ADR directory if it has one (e.g. `docs/adr/`, `decisions/`), otherwise to `decisions/`, using this naming convention: `ADR-DDMMYYYY-short-topic.md`

Example: `ADR-06112025-api-paging-filtering-sorting.md`

## Conventions

- **Naming**: `ADR-DDMMYYYY-topic.md` with date matching the source meeting date
- **Input**: the source documents the user points to
- **Output directory**: the project's existing ADR directory, otherwise `decisions/`
- **Language**: Match the language the user requests. If unspecified, match the source material's language. Meeting notes in Dutch produce Dutch ADRs unless asked otherwise
- **Status values**: proposed, accepted, rejected, deprecated, superseded
- **Default status**: "proposed" when the source doesn't make status clear

## Guiding principles

- **Focus on "why"**: The decision itself is usually one sentence. The reasoning behind it is where the real value lives.
- **Include dissent**: Document concerns and alternatives even if overruled. Future teams may revisit, and that context is invaluable.
- **Use business language**: Align with terminology used by the business and domain experts, not just technical terms.
- **Don't over-document**: Not every discussion needs an ADR. Bundle related topics when they form a coherent decision. Focus on choices that shape future development significantly.
