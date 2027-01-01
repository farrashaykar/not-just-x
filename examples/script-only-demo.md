# Script-only demo

No model, no API key, no network. These commands use only the Node scripts in `skills/not-just-x/scripts/`. The files are [examples/script-only/before.md](script-only/before.md) and [examples/script-only/after.md](script-only/after.md).

Before, a product caption that opens with "It's not just a bike light, it's a movement":

```
node skills/not-just-x/scripts/slop.mjs examples/script-only/before.md --preset listing
```

After a plain edit that keeps the product name, 400 lumens, 92 grams, 6 hours, code RIDE10, 10% and 30 November:

```
node skills/not-just-x/scripts/check.mjs examples/script-only/before.md examples/script-only/after.md --preset listing
```

Output on the maintainer machine (Windows, Node 26.15.1):

```
slop score 87 -> 0, words 51 -> 29
1 of 4 sentences are unchanged. A repair leaves most of them alone, a retelling leaves few

No known pattern left.

Facts, each one needs a reason:
  [check] the number of negations changed: "1" -> "0"
  [check] a qualifier or precision marker is gone: "just"
```

Zero facts are at level `changed`: the numbers, code and date survive. The two `check` lines are the removed "not just ... it's" frame and the word "just"; they are warnings for a person to read, not changed facts. If a hard gate is wanted, add `--fail-on-facts`: it exits 3 when a `changed` fact is outside an allowlist such as `--allow-facts "Pella 2,400,92,6,RIDE10,10,30 November"`; add `--strict-facts` to block check-level items too (this demo would then need those items allowed or removed).

To save the same check as JSON with rule frequencies, the fact diff and timings:

```
node skills/not-just-x/scripts/repro.mjs examples/script-only/before.md examples/script-only/after.md --preset listing --json
```

To choose a smaller rule pack first:

```
node skills/not-just-x/scripts/slop.mjs --list-rules --preset listing --lang en
```

The same commands work on any local Markdown or text file. See [docs/RULES.md](../docs/RULES.md) for rule packs and [docs/CASE-STUDIES.md](../docs/CASE-STUDIES.md) for licensed before/after cases with saved JSON.
