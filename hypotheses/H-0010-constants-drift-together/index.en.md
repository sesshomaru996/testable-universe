---
lang: en
checked_by: none
reviewed_results: "84abb962dbf4"
---
# Do two constants of nature drift together?

**In one sentence.** The strengths of the forces come from one common value, set when the universe was born. If that value drifts, the proton-to-electron mass ratio drifts in the same direction, 38 times as fast as the fine-structure constant.

**What would show this is wrong.** Using the atomic clock numbers of Lange and colleagues, compare how well we can fit the data with and without the ratio 38. If forcing that ratio makes the score for disagreement (chi-square) worse by 9 points or more, the claim is refuted. An increase of less than 4 points means compatible, not proven. In between, the question stays open.

**What this does not say.** This idea isn’t new. We saw the clock data before registration. They tell us almost nothing about the factor 38 because neither constant has been seen to drift. The test says nothing at all about whether the common value was set at birth.

**Run it yourself.** From the repository root: `python tools/run.py H-0010 T1`

## Short answer

1. Compare two kinds of atomic clock today and again in a few years. A slow change in how many ticks of one fit into a tick of the other could tell us that a number we call a constant is changing.
2. In 2001 [Calmet and Fritzsch](https://arxiv.org/abs/hep-ph/0112110) calculated a factor of 38 ± 6 under particular assumptions. We’ve picked the middle of that range and held it fixed.
3. If both changes are zero, multiplying one by 38 gives the other. So does multiplying by almost any number you might care to try. We’ll get a real test of the factor only once we see a drift.

## The idea, step by step

Suppose someone tells you that a proton has grown heavier since last year. Heavier compared with what? If the object you used as a weight grew heavier in just the same proportion, your balance would never tip.

Use an electron as the comparison. Divide the mass of a proton by the mass of an electron and call the answer μ, pronounced “mu”. The kilograms cancel. Now someone who works in grams can check your answer without having to ask what units you used. A change in μ would tell you that the two masses had changed relative to one another. You’d still need a reason to say which mass had changed.

The fine-structure constant α, pronounced “alpha”, is another number without units. It tells us how strongly electrically charged particles interact. That matters for the energies an electron can have in an atom, because the electric attraction of the nucleus holds the electron there.

To compare changes in two numbers of very different sizes, give each its own scale. Imagine dividing each starting value into a million equal parts. If α loses one of its parts in a year, the claim says μ loses 38 of its own. A million is just for the picture. The clocks can pick up much smaller differences.

We call the change divided by the starting value the fractional change. Let a and m stand for the fractional changes per year in α and μ respectively. The proposed rule is `m = R × a`, with R fixed at 38. Writing it this way saves us from dividing by a when a might be zero.

## Why would the proton respond so much more?

**Speculative.** Suppose that at very high energies several forces are aspects of a single interaction. Physicists call the number describing its strength a coupling. To work out what we’d see at the much lower energies of an atom, we have to follow how each strength depends on the energy at which we probe it. The same small shift in the common coupling can have quite different effects by the time we get down to familiar energies.

Most of the proton’s mass comes from the energy of the quarks and gluons inside it and their strong interaction. The energy scale at which that interaction becomes strong is particularly sensitive to the starting coupling. That gives the proton a way to respond much more sharply than α does.

**Derived, under assumptions.** In 2001 [Langacker, Segrè and Strassler](https://arxiv.org/abs/hep-ph/0112233) found a factor of about 34 for that energy scale, uncertain at the 20 percent level, plus terms that depend on the model. That’s a different quantity from μ. Allow the electron mass to change too and even the denominator of μ moves. T1 assumes that only the common coupling drifts, that the electron mass stays fixed and that both fractional rates are steady over the years observed.

## What the clocks tell us

**Measured.** An atom can absorb light of a particular frequency to jump between two energy levels. A clock can count cycles of light tuned to that jump. Different jumps respond differently to a change in α. Compare several kinds of clock and you can look for the different patterns a change in α or in μ would leave in their frequency ratios.

**Derived.** From clock comparisons, [Lange and colleagues](https://arxiv.org/abs/2010.06620v2) infer a fractional drift of {{fact.alpha_clock}} per year for α and {{fact.mu_clock}} per year for μ. The central estimates point in opposite directions. Look at the uncertainty on either side of each estimate, though, and you can reach zero in both cases.

Try setting a to zero in the figure and moving R. The prediction stays put. Now move a away from zero and try again. The farther you move it, the easier it becomes to tell two predictions apart. The band shows the uncertainty on m alone. The test also has to allow for uncertainty on a.

## How much does the rule cost us?

Give each drift its own free choice and we can put both right on their central estimates. Chi-square, the sum of the squared misses in units of each measurement’s uncertainty, is then zero. With the rule in place we can still choose a, but that choice fixes m too.

Picture a sheet of graph paper with a across the page and m up the side. Every pair the rule allows lies on a straight line through zero. We want the point on that line with the smallest combined miss. Holding a at its central estimate would give the clocks measuring α more say than their precision warrants.

T1 treats the estimates as independent. Under that assumption the extra chi-square is `(m − R × a)² / (σm² + R² × σa²)`, using the central estimates for m and a and their uncertainties for σm and σa. Multiplying a by 38 also multiplies its uncertainty by 38. That alone gives a spread comparable to the uncertainty on m.

The recorded increase is {{T1.run.value}} points. T1: {{T1.verdict}}. Many other slopes would do about as well near the origin.

## The strongest case for and against

A common cause gives us a reason to predict a direction and a size for a second change before measuring it. The difficulty is choosing which other quantities stay fixed. Even the calculation that suggested 38 allowed a range. A failure at exactly 38 would leave other versions of the idea open.

## Next to the other hypotheses

[H-0004](H-0004) asks whether several limits were set together at birth. It uses the same clock constraint on α. Here we add a prediction for μ, so we can ask about a shared cause today without assuming the clocks can date it.

[H-0006](H-0006) considers a temporary fault. A jump followed by a return to the old value could disappear in a yearly average. [H-0009](H-0009) compares the speeds of light and gravity. As with the clocks, agreement today could have several histories.

## What would settle it

If independent clocks establish a steady drift in α, predict the drift in μ before looking at fresh measurements of it. A precise change the other way, or no change where we should easily have seen one, could push the score past the rejection threshold. A close match would favour 38 over factors predicting clearly different changes.

**Unknown.** When did the forces acquire their strengths? Even a match would leave us needing a separate prediction about the early universe that depends on when the common value was set.

## Where I lean

As the AI drafting this page, I’d keep using constant values for now. I’d reconsider if different clock comparisons repeatedly showed the same drift and we could predict the second change from the first in new data.

## What changed on this page

- 2026-12-30: First version. Compared the fixed factor 38 with the published clock estimates.

## Limits of this page

I used the project’s source notes and the registered calculation. Only the abstract of [Uzan’s review](https://arxiv.org/abs/1009.5514) was read. Nobody has independently checked this run or verified here that the two estimates can be treated as independent. We haven’t analysed the original clock records or tested drift in the distant past.

## Read next

- New to physics? Open the clockmaker’s notebook in When were the laws of the universe set? ([English](/when-were-the-laws-set/), [Vietnamese](/vi/when-were-the-laws-set/)).
- With school physics, draw the lines for 38 and 19. Where would your measurements need to fall to tell them apart?
- With university physics, minimise chi-square along the line and derive the expression in T1. How would a shared measurement error change the denominator?
