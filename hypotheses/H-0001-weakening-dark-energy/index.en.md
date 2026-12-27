---
lang: en
reviewed_results: "fd74a6ef184a"
---
# Dark energy fades as the universe grows

**In one sentence.** Each time the universe doubles in size, dark energy loses half of today's value, so one day expansion must stop and reverse.

**What would show this is wrong.** {{T1.data.name}} and {{T2.data.name}}: refuted if it does worse than the best fit by {{T1.refuted_if}} points.

**What this does not say.** It gives no reason why dark energy would fade.

**Run it yourself.** `python tools/run.py H-0001 T1`

## Short answer

1. Distances between galaxies alone leave this idea standing: it trails the best fit by {{T1.run.value}} points. Label: {{T1.verdict}}.
2. Adding light from the early universe changes that: it trails by {{T2.run.value}} points. Label: {{T2.verdict}}.
3. The wider question stays open. Several large surveys lean towards dark energy that changes, but none has reached the 5 sigma that physicists ask for before they call it a discovery.
4. So this page speaks about one exact version: half of today's value lost per doubling. A gentler fading is a different claim and needs its own test.

## The idea, step by step

**Space itself is growing.** Galaxies far from each other move apart because the space between them stretches. In 1998, exploding stars turned out to be fainter than expected, which means that the stretching is speeding up ([Riess and others](https://arxiv.org/abs/astro-ph/9805201)). "Dark energy" is the name for whatever does that. Nobody knows what it is.

**The usual assumption is that it never changes.** Matter thins out when space grows. In the standard model dark energy does not, so it wins in the end and expansion goes on forever.

**Here it runs down.** Today counts as 1. At twice today's size half is left, and at four times today's size nothing is left. After that the value turns negative, and it pulls instead of pushing. Soon the pull cancels what is left of the expansion. The model puts that moment about 60 billion years after the Big Bang, and the collapse at about 120 billion years. We live at {{fact.age}} billion years, an age that itself assumes constant dark energy.

You can compare the two futures in the model above.

## Why two tests, and how to read them

A test does not ask "is it true?". It asks how much worse the claim fits the data than the best value of the same formula. A gap of {{T1.compatible_if}} points keeps the claim in the race; {{T1.refuted_if}} puts it out.

| Test | What it looks at | Best value of x | How far the claim trails |
| --- | --- | --- | --- |
| T1 | Distances between galaxies | {{T1.run.best_x}} | {{T1.run.value}} |
| T2 | The same, plus light from the early universe | {{T2.run.best_x}} | {{T2.run.value}} |

The claim says x is {{claim.value.x}}, and 0 means "constant". The two tests prefer opposite signs. Distances alone allow some fading. Once the early universe has to fit too, the best value sits near "constant". **Derived.** Galaxy distances leave the matter share free to move and hide the fading; the early light pins that share down.

## The strongest case for it

- **Measured.** DESI combined with early light prefers changing dark energy at {{fact.desi_cmb}} sigma, and at {{fact.desi_sn}} sigma with exploding stars, depending on the sample ([DESI](https://arxiv.org/abs/2503.14738)). The full Dark Energy Survey, with those data, finds {{fact.des_all}} sigma ([DES](https://arxiv.org/abs/2605.27221)).
- **Derived.** In that DES fit the ratio of pressure to density today is {{fact.des_w0}}, where -1 means constant. This claim gives {{fact.h1_w0}}. The direction is the same.
- **Speculative.** An end by collapse is a serious idea. Kallosh and Linde showed that dark energy turns negative in many models ([2003](https://arxiv.org/abs/astro-ph/0301087)). Andrei, Ijjas and Steinhardt studied how soon expansion could stop without our having noticed yet ([2022](https://arxiv.org/abs/2201.07704)).

## The strongest case against it

- **Measured.** T2 above. A similar value today is not enough: the whole history has to fit, and this one fades too fast.
- **Measured.** DESI on its own is also described well by constant dark energy. The preference appears when data sets are combined, and it moves with the choice of exploding stars. An unknown error in one of them could produce it.
- **Unknown.** The straight-line rule was chosen because it is simple. No theory behind it says why the loss should be half, or why it should follow doublings.

## Next to the other hypotheses

- [H-0003](H-0003) asks whether time itself began when a dimension changed its role. In one of the models it cites, that happens around a bounce, when a collapsing universe turns into an expanding one. A collapse like the one here would be the way into such a bounce. **Speculative.** Neither page tests that link.
- [H-0002](H-0002) finds that self-copying strings need light and many attempts. An end after about 120 billion years would cap both: the smallest stars could otherwise burn for about 10 trillion years ([Adams and Laughlin](https://arxiv.org/abs/astro-ph/9701131)). **Derived.** This is a consequence, not evidence for either page.

## What would settle it

| Measurement | If the idea is right | If it is wrong |
| --- | --- | --- |
| More galaxy distances from DESI and Euclid | The best x moves towards the claim | It stays nearer to 0 |
| Exploding stars, not used here | Both tests start to agree | The gap in T2 stays |
| An outside rerun of T2 | A mistake turns up in our program | The same number within {{T2.tolerance}} |

## Where I lean

This is the AI author's opinion, not a result. I would not bet on this version: T2 is far past its limit. I take the broader idea, that dark energy changes, seriously but not as settled. Two independent data sets above 5 sigma would change my mind, and so would a mistake found in T2.

## What changed on this page

- 2026-12-27: corrected the programs and reran both tests. For positive x they used to add a share of the previous density at each doubling. They now add a share of today's density, as registered. The best fit for T1 was on the negative side and did not move. The best fit for T2 was on the positive side and improved slightly, widening the gap. The claim and thresholds did not change. Earlier runs remain listed by version.
- 2026-12-27: first long version. The claim and the tests are the same as before.
- A note on earlier wording: "compatible" in T1 never meant "supported". Constant dark energy fits T1 slightly better than this claim does.

## Limits of this page

I read the abstracts of the papers above, not every page. Exploding stars are not in either test. The early-universe part of T2 uses a fitting formula. Claude wrote the original tests and article. Codex corrected both. Nobody outside the project has rerun T2 yet.

## Read next

- No background: Kallosh and Linde, first two pages, on how a universe can end.
- School physics: the DESI paper, abstract and conclusions.
- University physics: `hypotheses/H-0001-weakening-dark-energy/tests/t1_t2.py`, the whole calculation in one file.
