# Worked examples

These examples are short reference patterns. Adapt them to the project's existing library version and conventions, especially the attribute names and generator APIs, which change between major versions.

## Contents
1. Sort: combining properties to defeat the EDFH (F#)
2. Round-trip plus robustness for a parser (C# / FsCheck)
3. Throw everything at it (Python / Hypothesis)
4. Throw everything at it (TypeScript / fast-check)
5. Model-based testing sketch

---

## 1. Sort: combining properties (F# / FsCheck)

```fsharp
// Pattern 1: different paths, same destination, with no magic values.
let ``negate then sort = sort then negate then reverse`` (xs: int list) =
    let negate = List.map (fun x -> -x)
    (xs |> negate |> mySort) = (xs |> mySort |> negate |> List.rev)
// Note: Int32.MinValue negates to itself, so use a bounded generator or int64.

// Pattern 6: easy to verify.
let ``adjacent pairs are ordered`` (xs: int list) =
    xs |> mySort |> List.pairwise |> List.forall (fun (a, b) -> a <= b)

// Pattern 3: invariant. The output is a permutation of the input.
let ``same elements`` (xs: int list) =
    List.sort (mySort xs) = List.sort xs   // List.sort is the oracle (pattern 7)
```

EDFH check: "ordered" alone passes for `fun _ -> []`. "Same elements" alone passes for the identity function. Together they fully specify sort.

---

## 2. Parser: round trip plus robustness (C# / FsCheck 3, xUnit)

```csharp
public class MoneyParserProperties
{
    // Pattern 2: there and back again. Uses domain-shaped input.
    [Property]
    public bool Format_then_parse_round_trips(decimal amount, Currency currency)
    {
        var money = new Money(amount, currency);
        return Money.Parse(money.ToString()) == money;
    }

    // Pattern 8: throw everything at it. Uses raw strings, including null.
    [Property(MaxTest = 1000)]
    public void Parse_never_explodes(string? input)
    {
        try
        {
            _ = Money.Parse(input!);
        }
        catch (FormatException) { }          // documented failure mode
        catch (ArgumentNullException) { }    // documented failure mode
        // Any other exception escapes the method and fails the property.
    }
}
```

If the API uses `TryParse` or `Result`, assert instead that it never throws at all and that a successful result is well-formed.

---

## 3. Throw everything at it (Python / Hypothesis)

```python
from hypothesis import given, settings, strategies as st

anything = st.recursive(
    st.none() | st.booleans() | st.integers() | st.floats(allow_nan=True)
    | st.text() | st.binary(),
    lambda children: st.lists(children) | st.dictionaries(st.text(), children),
    max_leaves=50,
)

@settings(max_examples=2000, deadline=500)   # deadline catches hangs and slow paths
@given(anything)
def test_normalize_never_explodes(value):
    try:
        result = normalize(value)
    except ValidationError:
        return                                # documented failure mode
    assert result is not None                 # sanity check on any value it returns

@given(st.binary())
def test_decoder_survives_random_bytes(data):
    try:
        decode(data)
    except DecodeError:
        pass
```

For text parsers, also derive inputs from valid ones. Generate a valid document, then truncate or mutate one character with `st.data()`.

---

## 4. Throw everything at it (TypeScript / fast-check)

```ts
import fc from "fast-check";

test("parseQuery never throws unexpected errors", () => {
  fc.assert(
    fc.property(fc.anything(), (input) => {
      try {
        const r = parseQuery(input as any);
        expect(r).toBeDefined();
      } catch (e) {
        expect(e).toBeInstanceOf(QueryError); // documented failure mode only
      }
    }),
    { numRuns: 2000, interruptAfterTimeLimit: 5000 }
  );
});

// For string inputs, include the full unicode range, not just ASCII.
fc.property(fc.fullUnicodeString(), (s) => { slugify(s); });
```

---

## 5. Model-based testing sketch

1. Define commands as data, for example `Add(k, v)`, `Remove(k)`, `Get(k)`, and `Clear`.
2. Generate a random list of commands.
3. Apply each command to both the SUT, such as an LRU cache or repository, and a simple model, such as a dictionary with an explicit eviction list.
4. After each step, compare their observable results. Fail on the first difference and let the library shrink the command sequence to the shortest one that reproduces it.

Most libraries have built-in support: FsCheck `Arb.Command`/`StateMachine`, Hypothesis `RuleBasedStateMachine`, fast-check `fc.commands` + `fc.modelRun`, and jqwik `ActionSequence`. Running random commands without a model is pattern 8 for stateful systems. Adding a model turns it into pattern 7.
