---
name: pbt
description: Heuristics for discovering and writing property-based tests (FsCheck, Hypothesis, fast-check, QuickCheck, jqwik, proptest, ...). Use this whenever the user asks for property-based tests, PBT, generative or randomized tests, fuzz-style robustness tests, invariants, or says "I can't think of any properties". Also use it proactively when adding tests to pure functions, parsers, serializers, encoders, data structures, algorithms, or state machines where example-based tests would leave gaps. Covers eight property patterns, including "throw everything at it" robustness checks, and the Enterprise Developer From Hell technique for making properties strict.
---

# Property-Based Testing: Finding Properties

The framework is rarely the hard part of PBT. The hard part is deciding which property to check. This skill gives you a repeatable way to find properties. It is based on Scott Wlaschin's [Choosing properties for property-based testing](https://fsharpforfunandprofit.com/posts/property-based-testing-2/) and adds an eighth robustness pattern: "throw everything at it".

## Workflow

1. **Understand the SUT's contract.** Work out which inputs are legal, what the SUT promises about its outputs, and what it must never do, such as throw unexpectedly, hang, or corrupt state. Read the code and the existing tests first.
2. **Go through all eight patterns below** and write down every candidate property, even weak ones. Each pattern is a question to ask about the SUT. Most SUTs match three to five patterns. That is enough.
3. **Play the Enterprise Developer From Hell (EDFH).** For each property, imagine the laziest or most malicious implementation that would still pass it. If one exists, that property is too weak to rely on by itself.
4. **Combine properties** until no EDFH implementation can pass all of them. A few complementary properties work better than one clever property.
5. **Implement the properties** with the project's PBT library and existing conventions for naming, generators or arbitraries, and test layout. Then confirm each property can fail by temporarily breaking the SUT or plugging in an EDFH implementation. A property that never fails tests nothing.
6. **Keep a few example-based tests.** They document known edge cases and make intent easy to read. Properties complement examples rather than replace them.

## The eight patterns

### 1. Different paths, same destination (commutative diagram)
*Do X then Y, or Y then X: do both orders give the same result?*
- `add 1 then add 2` == `add 2 then add 1`.
- `negate then sort` == `sort then negate then reverse`. This version does not depend on a magic value the EDFH could detect, and it exercises the core of sorting.
- Choose transformations that change something the SUT relies on. For sort, `+1 then sort` == `sort then +1` also holds for the identity function, so it proves nothing.

### 2. There and back again (inverse)
*Is there an operation that undoes this one?*
- `deserialize(serialize(x)) == x`, `decode(encode(x))`, `parse(print(x))`, `subtract(add(x, n), n)`, read after write, get after set.
- Some pairs are not strict inverses but are still useful: `insert`/`contains`, `create`/`exists`, `push`/`pop`.
- `reverse(reverse(x)) == x` also holds for the identity function, so pair it with another property.

### 3. Some things never change (invariant)
*What does the transformation preserve?*
- Size (`map` keeps the length), contents (`sort` returns a permutation of its input), totals (a money transfer keeps the sum of balances), and structural guarantees (a tree stays balanced, keys stay unique, a collection stays sorted).
- A single invariant is often weak. For example, a length-only check passes for garbage of the right length. Combine invariants.

### 4. The more things change, the more they stay the same (idempotence)
*Does doing it twice give the same result as doing it once?*
- `distinct(distinct(x)) == distinct(x)`, `sort(sort(x)) == sort(x)`, normalize, trim, format.
- This also applies to upserts, `PUT` endpoints, migrations, and message handlers that must tolerate redelivery.

### 5. Solve a smaller problem first (structural induction)
*If the property holds for the parts, does it hold for the whole?*
- A list is sorted if its first element is at most the second and its tail is sorted. A tree property holds if it holds for the node and both subtrees.
- Relate `f(a ++ b)` to `f(a)` and `f(b)`. For example, `sum(x :: xs) == x + sum(xs)`.

### 6. Hard to prove, easy to verify
*Is checking an answer much easier than computing it?*
- Check a maze path by walking it. Check a factorization by multiplying the factors back together. Check a tokenizer by concatenating its tokens to rebuild the input. Check a sort by confirming every adjacent pair is ordered. Check a solver by plugging its solution back into the constraints.

### 7. The test oracle
*Is there another implementation you trust?*
- Compare a brute-force version with an optimized one, a single-threaded version with a parallel one, the legacy system with its rewrite, or a standard library function with a hand-written one.
- **Model-based testing** is the stateful version. Run a random sequence of commands against both the SUT and a trivially correct in-memory model, then compare their observable state after each step.

### 8. Throw everything at it (robustness / fuzzing)
*Can the SUT handle any input without crashing?*

This property is the cheapest one to write and often the first to find real bugs. Feed the SUT the widest possible input domain, using the raw type's full range rather than well-formed domain values. Then assert only that it **behaves well**:
- It never throws an *unexpected* exception. Documented, deliberate failures are fine, such as `ArgumentException`, a `Result.Error`, a validation error, or an HTTP 4xx. `NullReferenceException`, `IndexOutOfRangeException`, stack overflows, HTTP 500s, panics, and segfaults are not.
- It terminates. Add a timeout for anything that loops, recurses, or matches regexes, because catastrophic backtracking is a common finding.
- When it returns, the result passes basic sanity checks: it is non-null when declared non-nullable, has a well-formed shape, and does not leak internal state.
- It does not damage the system. A valid call made afterwards still works.

To throw everything at the SUT:
- Use unconstrained generators. Cover `null`, empty and whitespace strings, huge strings, control characters, unicode (surrogate pairs, combining marks, RTL markers, emoji), `NaN`, `±Infinity`, `-0.0`, `MinValue`/`MaxValue`, empty and huge collections, deeply nested structures, duplicate keys, and negative sizes or indexes.
- For parsers, decoders, and APIs, also use random bytes, truncated valid inputs, valid inputs with one mutated byte, and the wrong encoding.
- For stateful systems, use random command sequences, including calls made out of order and repeated calls.
- **List the expected failure modes explicitly** in the property. Anything else fails the test. This also makes the SUT's error contract visible and documented, which is valuable by itself.

"Never explodes" is a lower bound on quality. A `catch everything, return default` implementation passes it trivially. Always pair pattern 8 with at least one property from patterns 1–7 that checks the result is actually correct.

## The Enterprise Developer From Hell

When reviewing a property, ask whether a malicious implementer could pass it without building the real thing. Common cheats:
- Return the input unchanged (the identity function).
- Return an empty value, a default, or a constant.
- Detect a magic test value, such as `Int32.MinValue` always appended at the end, and handle it as a special case.
- Return output with the right length but the wrong contents.
- Catch and discard every exception.

To block these cheats, generate the values instead of hard-coding them, use transformations such as negation instead of sentinel values, randomize positions, and combine complementary properties. For sort, *same multiset of elements* plus *every adjacent pair is ordered* is a complete specification.

## Rules of thumb

- **Combine simple properties** instead of writing one complicated property.
- **Don't reimplement the SUT** inside the property, or you will copy its bugs. An oracle should be different from the SUT and simpler.
- **Don't over-specify.** Assert only what the contract guarantees. For example, do not assert stable ordering for an unstable sort.
- **Test generic functions with simple types.** If a function is parametrically polymorphic, a property checked with `int` usually covers every type.
- **Choose generators deliberately.** Use domain-shaped generators for correctness properties (patterns 1–7) and unconstrained generators for robustness properties (pattern 8). Build valid inputs with generators instead of filtering with `precondition ==> property`, because filters discard most generated cases.
- **Preserve shrinking.** Build generators from the library's combinators so failing cases shrink to minimal counterexamples.
- **Make each property fail once.** Before trusting a property, confirm that it catches a broken implementation.

## Output format

When proposing properties, show them in this table before writing code. The user can then choose which ones to implement:

| # | Pattern | Property (plain language) | EDFH cheat it blocks / remaining weakness |
|---|---------|---------------------------|-------------------------------------------|

Then implement the selected properties using the project's existing test conventions. For worked examples in C# (FsCheck), F#, Python (Hypothesis), and TypeScript (fast-check), including robustness properties, read [references/examples.md](references/examples.md).
