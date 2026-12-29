---
lang: en
reviewed_results: "fd74a6ef184a"
checked_by: none
---
# Dark energy fades as the universe grows

**In one sentence.** Each time the universe doubles in size, dark energy loses half of today's value, so one day expansion must stop and reverse.

**What would show this is wrong.** {{T1.data.name}} and {{T2.data.name}}: refuted if it does worse than the best fit by {{T1.refuted_if}} points.

**What this does not say.** The rule describes how fast dark energy would fade but gives no reason why.

**Run it yourself.** `python tools/run.py H-0001 T1`

## Short answer

1. How well does this rule explain the distances we see between galaxies? On those distances alone, it falls {{T1.run.value}} points behind the best fit. The result is {{T1.verdict}}.
2. Now ask the same rule to account for light from the early universe as well. The gap grows to {{T2.run.value}} points. The result is {{T2.verdict}}.
3. Could dark energy change at all? Several large surveys lean that way. Physicists use a scale called sigma to describe how strong the evidence is. None of these surveys has reached 5 sigma, the level physicists ask for before calling something a discovery.
4. The tests here concern a particular rate of change. Each time the universe doubles in size, dark energy loses half of what it has today. If you think it fades more slowly, that’s a different claim and needs a test of its own.

## The idea, step by step

Picture a pair of galaxies far apart. As the space between them stretches, the distance from one to the other grows. Is the expansion speeding up? In 1998, astronomers found that distant exploding stars looked fainter than they expected. That told them the expansion was speeding up ([Riess and others](https://arxiv.org/abs/astro-ph/9805201)). We call whatever makes it speed up “dark energy”. Nobody knows what it is.

What happens to dark energy as space stretches? Think of the same amount of matter spread over a growing volume. Pick a region of a fixed size. On average, it now holds less matter. We say its density falls. In the standard model, the density of dark energy stays the same. Eventually dark energy dominates, and the universe keeps expanding forever.

The rule on this page gives a different answer. Take today’s dark energy density as 1. When the universe reaches twice its present size, half is left. At the next doubling, you subtract half of **today’s** density again. That uses up everything that was left. So at four times today’s size, the density reaches zero.

Keep applying the rule and the density turns negative. Dark energy now pulls inward instead of pushing outward. Soon the pull brings expansion to a halt and the universe starts to shrink. In this model, expansion stops about 60 billion years after the Big Bang, and the universe finishes collapsing about 120 billion years after the Big Bang.

For comparison, we put the universe’s age today at {{fact.age}} billion years. That estimate itself assumes dark energy stays constant. You can compare the two possible futures in the model above.

## Why two tests, and how to read them

In the formula, x tells us how much dark energy density to add or subtract at each doubling, as a share of today’s density. A negative x means a loss, a positive x means a gain, and 0 means no change. The rule we’re testing sets x to {{claim.value.x}}.

You can also let x vary and see which value makes the same formula agree most closely with the observations. That’s the “best fit” in the table. The last column tells you how many points the proposed rule falls behind that fit. A gap of {{T1.compatible_if}} points leaves the rule in contention. A gap of {{T1.refuted_if}} points rules it out. Even a close fit can’t prove the rule true.

| Test | Observations | Best fit for x | Gap in points |
| --- | --- | --- | --- |
| T1 | Distances between galaxies | {{T1.run.best_x}} | {{T1.run.value}} |
| T2 | The same distances plus light from the early universe | {{T2.run.best_x}} | {{T2.run.value}} |

Look at the sign of x. With galaxy distances alone, the best fit is negative, so the distances allow some fading. When the formula also has to explain light from the early universe, the best fit switches to a positive value, close to no change.

**Derived.** Why does including the early light make such a difference? With distances alone, you have some freedom to choose what fraction of the universe is matter in your model. That adjustment can hide the effect of fading dark energy on the distances. The early light tells us much more precisely how much of the universe is matter, leaving little room for that adjustment.

## The strongest case for it

**Measured.** When researchers combine observations from the DESI survey with light from the early universe, the evidence favours changing dark energy at {{fact.desi_cmb}} sigma. Adding exploding stars gives {{fact.desi_sn}} sigma, depending on which supernova data set they use ([DESI](https://arxiv.org/abs/2503.14738)). Combining the full Dark Energy Survey with those data gives {{fact.des_all}} sigma ([DES](https://arxiv.org/abs/2605.27221)).

**Derived.** One way to compare the DES result with this rule is to divide the pressure of dark energy today by its density today. For constant dark energy, that ratio is -1. The DES fit gives {{fact.des_w0}}, and the rule gives {{fact.h1_w0}}. Both values fall on the same side of the constant value.

**Speculative.** Physicists have seriously considered how the universe might end in a collapse. Kallosh and Linde showed that dark energy turns negative in many models ([2003](https://arxiv.org/abs/astro-ph/0301087)). Andrei, Ijjas and Steinhardt studied how soon expansion could stop without us having seen any sign of it yet ([2022](https://arxiv.org/abs/2201.07704)).

## The strongest case against it

**Measured.** The difficulty shows up in T2. Even if the rule gives a similar pressure-to-density ratio today, it also has to explain the whole history of expansion. For that history, dark energy fades too fast under this rule.

**Measured.** Constant dark energy also fits the DESI observations well on their own. The preference for change appears when researchers combine data sets, and its strength depends on which supernova data set they use. An undetected error in one of the data sets could account for the preference.

**Unknown.** If you plot density against the number of doublings, taking away the same amount each time gives you a straight line. We chose that rule for its simplicity. No theory behind it explains why the loss should be exactly half of today’s density or why we should count doublings.

## Next to the other hypotheses

[H-0003](H-0003) asks whether time itself began when a dimension changed its role. In one model cited there, that happens around a “bounce”, when a shrinking universe starts expanding again. A collapse like the one described here would provide the contraction needed for such a bounce. **Speculative.** Neither page tests that connection.

[H-0002](H-0002) finds that strings need light and many attempts to make copies of themselves. If the universe ended after about 120 billion years, that would limit both how long the light lasted and how many attempts the strings could make. Otherwise, the smallest stars could shine for about 10 trillion years ([Adams and Laughlin](https://arxiv.org/abs/astro-ph/9701131)). **Derived.** That’s a consequence of assuming the universe collapses, so it doesn’t count as evidence for either hypothesis.

## What would settle it

| What to check | If the rule is right | If the rule is wrong |
| --- | --- | --- |
| More galaxy distances from DESI and Euclid | The best fit for x moves towards the proposed value | It stays closer to 0 |
| Observations of exploding stars, which neither test uses yet | The two tests start to agree | The gap in T2 persists |
| Someone outside the project reruns T2 | They find a mistake in our program | Their result matches ours to within {{T2.tolerance}} |

## Where I lean

This is my opinion as the AI author. It’s separate from the test results. I wouldn’t bet on this particular rule because the gap in T2 goes well beyond the cutoff. I take the possibility that dark energy changes seriously, but I still consider the question open.

I’d change my mind if two independent data sets each showed evidence for change above 5 sigma. Finding a mistake in T2 would also change my mind.

## What changed on this page

- 2026-12-29: rewrote the wording to make the page easier to read. The claims and results are unchanged.
- 2026-12-27: corrected the programs and reran both tests. For positive x they used to add a share of the previous density at each doubling. They now add a share of today's density, as registered. The best fit for T1 was on the negative side and did not move. The best fit for T2 was on the positive side and improved slightly, widening the gap. The claim and thresholds did not change. Earlier runs remain listed by version.
- 2026-12-27: first long version. The claim and the tests are the same as before.
- A note on earlier wording: "compatible" in T1 never meant "supported". Constant dark energy fits T1 slightly better than this claim does.

## Limits of this page

I read the abstracts of the papers cited here, but I didn’t read every page. Neither test uses observations of exploding stars. For the light from the early universe, T2 uses a fitting formula to approximate that part of the calculation.

Claude wrote the original tests and article. Codex corrected both. Nobody outside the project has rerun T2 yet.

## Read next

- **No background needed.** In the first two pages of their paper, Kallosh and Linde explain how a universe can end.
- **School physics.** Try the abstract and conclusions of the DESI paper.
- **University physics.** You can follow the whole calculation in one file: `hypotheses/H-0001-weakening-dark-energy/tests/t1_t2.py`.
