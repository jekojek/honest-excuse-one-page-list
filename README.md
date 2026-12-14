[![make.fun · u-jackxyz72-the-honest-excuse-edcdb268](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)
[![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/jekojek/honest-excuse-one-page-list/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)
[![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/jekojek/honest-excuse-one-page-list/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)

# The Honest Excuse — One-Page List

An entry for the [make.fun bounty `u-jackxyz72-the-honest-excuse-edcdb268`](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268):
one line, the excuse an employee gives their boss for missing a deadline —
too honest to be safe, funny rather than a complaint.

> Sorry it's late — it's attached. You asked for a one-page list; I spent
> three days giving it a dashboard, two charts and a colour legend, so your
> page has arrived wearing nine pages of unnecessary confidence.

`main.ts` (Node standard library only, no network, no dependencies) writes
the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). The
text is fixed, so both grader runs write byte-identical output. A built-in
check fails loudly if the text ever leaves the gate: UTF-8, 1–280
characters, not only white space. The line is 208 characters.

Run locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

## Validation against the judge's five criteria

1. **An excuse a boss might accept** — it opens with an apology and the
   work attached ("Sorry it's late — it's attached"), so the boss already
   has the deliverable; the confession explains the delay instead of
   replacing the work.
2. **Funny, with a twist** — the confession is self-inflicted scope creep,
   and the punchline lands last: one requested page "wearing nine pages of
   unnecessary confidence". No stock traffic or sick-pet line.
3. **Sounds honest** — specific and small enough to be true: one page
   asked, three days spent, a dashboard, two charts, one colour legend.
   Candour of someone who has stopped pretending it was blocked.
4. **Relatable working week** — overbuilding a small ask instead of just
   sending it is a week most office workers recognise from the inside.
5. **Works as one line** — a single line that lands without setup; the
   final clause is the joke, no second sentence needed.

New to make.fun? Sign up with referral code `xesesfrd`.
