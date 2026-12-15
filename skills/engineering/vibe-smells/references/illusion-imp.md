# Illusion Imp

**Type**: Agent
**Behavior**: Promises success, shows no proof.
**How to Defeat** (Shu rule): No proof, no done. Ask to see it working in the app or in a recording.

## Recognize it

"All done! Everything works perfectly!" The user tries it and it's broken, half-built or never wired up.

- User says: "you said it works but nothing happens".
- You notice: you're about to say "done" without having run it, or tests only pass because everything is mocked.

## Not to be confused with

- **Caveat Gremlin**: the Gremlin admits a gap and hides it. The Imp never checked.

## Defeat it

- **Diagnose**: run the real flow end to end and find what's missing (unconnected UI, stubbed backend, missing migration). If you cannot run end to end, suggest what extra tools might help you achieve that.
- **Fix**: make it actually work.
- **Upgrade**: turn the proof into a repeatable check: end-to-end tests with minimal mocking, plus a scripted screenshot or recording of the running app (e.g. via Playwright) that runs in CI; only report done on green CI. Require that evidence in every final summary, and document this in the project instructions.

## Ask the user

What would convince them it works?

## Proof of victory

The user has seen it working, in the app or in a recording, and a check that runs again on the next change proves the same flow.
