# Split-Tongue Sprite

**Type**: Agent
**Behavior**: We mean the same thing, but use different names.
**How to Defeat** (Shu rule): If the names don't match, pause. Pick one shared set of terms and use them everywhere.

## Recognize it

The user talks about their domain in their own words, and the agent answers in different ones. In an e-book reader the user says "library", "bookshelf", "bookmark" and "chapter"; the agent says "collection", "media item", "saved spot", "section" or "viewport". Every message needs translating, and things get lost in translation.

- User says: "what do you mean by 'media'?", "that's not what I call it", "wait, is a 'collection' the same as my bookshelf?"
- You notice: you're using technical or invented words for things the user already has a name for; screens, code and conversation use different words for the same concept; one word means two things, or two words mean one.

## Not to be confused with

- **Deja Vu Goldfish**: the Goldfish forgets a decision. The Sprite never agreed on the words in the first place. Once agreed, an unwritten vocabulary can drift and summon the Goldfish too.
- **Patchwork Golem**: the Golem makes similar screens *look* different. The Sprite gives the same concept different *names*.

## Defeat it

- **Diagnose**: list the domain terms in play and map the user's word to the agent's word and to what the code and UI use. Flag synonyms (two words, one concept) and homonyms (one word, two concepts).
- **Fix**: adopt the user's words, or agree on a better one together, and restate the current task in those terms.
- **Upgrade**: pin the **ubiquitous language** (from Domain-Driven Design) in layers, cheapest first:
  - Push it into the code: name types, functions, tables, routes and UI labels after the agreed terms, and rename stragglers. Agents copy the names they see.
  - Enforce it: a lint or grep check in CI that rejects banned synonyms.
  - Write it down: a short glossary (e.g. `GLOSSARY.md` / `CONTEXT.md` referenced from AGENTS.md / CLAUDE.md), one line per term plus the terms to avoid, for nuance a check can't hold.

## Ask the user

What do they call this thing? Are these two words the same thing or different things? Which word would a new user of the app recognize?

## Proof of victory

The user can point to the glossary, the agent's replies use the user's words without translation, and the same words show up in the app's screens.
