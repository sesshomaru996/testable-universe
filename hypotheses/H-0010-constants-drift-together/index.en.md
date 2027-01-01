---
lang: en
checked_by: none
reviewed_results: "84abb962dbf4"
---
# Do two constants of nature drift together?

**In one minute.** Imagine watching two clocks on the same bench to see whether one slowly gains on the other. With clocks that take their beat from different atoms or from different changes within an atom, that comparison can tell us whether some of nature’s numbers drift. This idea ties together two of those numbers: how strongly charged particles interact electrically (the fine-structure constant, α), and how heavy a proton is compared with an electron (the mass ratio, μ). If α creeps up or down, the idea predicts that μ will go the same way, by a much larger share of its own starting value. So far the clock comparisons leave room for both numbers to stand still. That makes it hard to tell one proposed multiplier from another and tells us nothing about when the forces got their strengths.

**In one sentence.** The strengths of the forces come from one common value, set when the universe was born. If that value drifts, the proton-to-electron mass ratio drifts in the same direction, 38 times as fast as the fine-structure constant.

**What would show this is wrong.** Using the atomic clock numbers of Lange and colleagues, compare how well we can fit the data with and without the ratio 38. If forcing that ratio makes the score for disagreement (chi-square) worse by 9 points or more, the claim is refuted. An increase of less than 4 points means compatible, not proven. In between, the question stays open.

**What this does not say.** This idea isn’t new. We saw the clock data before registration. They tell us almost nothing about the factor 38 because neither constant has been seen to drift. The test says nothing at all about whether the common value was set at birth.

**Run it yourself.** From the repository root: `python tools/run.py H-0010 T1`

## Short answer

1. Count how many ticks of one atomic clock fit into a single tick of another kind of atomic clock. Make the same comparison in a few years. If the count keeps creeping up or down, a number we normally treat as fixed, or a constant, could be changing. We call a slow change like this a drift.
2. In 2001 [Calmet and Fritzsch](https://arxiv.org/abs/hep-ph/0112110) estimated how much faster the mass ratio might drift than the fine-structure constant under particular assumptions. The suggested factor is 38, with an uncertainty of 6, written 38 ± 6. This test holds the multiplier at the middle value, 38.
3. If both numbers stand still, zero times 38 is still zero, and so is zero times any other multiplier. When the estimates are close to zero compared with their uncertainties, many multipliers fit about equally well. A well-measured drift in α could help tell them apart if μ is also measured precisely enough.

### Where it comes from: why try 38?

The paper asks what could happen if several forces share one strength at very high energies and only that shared strength changes. Its calculation compares the drift of α with the drift of the energy scale at which the force binding particles inside a proton becomes strong. Applying the factor to μ assumes that the proton mass changes in proportion to that scale and the electron mass stays fixed. We take the authors’ calculation and its uncertainty on trust here. Neither comes from the clock readings, and the test uses only the middle value rather than testing the range.

## The idea, step by step

Suppose two objects balance on a two-pan scale. If both grow heavier by the same share of their starting masses, the beam stays level. So when someone says a particle has grown heavier since last year, ask: heavier compared with what? The scale is a picture of comparison; we are not putting individual particles on pans.

An atom has a tiny centre called a nucleus, with electrons around it. A proton is one of the particles in a nucleus. Use an electron as the comparison: divide the mass of a proton by the mass of an electron. Both masses are in the same units, so the units cancel. Someone using grams gets the same ratio as someone using kilograms. We call that ratio μ, pronounced “mu”. If it changes, the two masses have changed relative to one another. The ratio alone can’t tell us which mass changed.

An electron and a nucleus attract each other because they have opposite electric charges. The fine-structure constant, α, pronounced “alpha”, describes the strength of this electric interaction without needing units. The attraction holds electrons in an atom, so this number matters for the energies an electron can have there.

To compare changes in numbers of very different sizes, give each number its own ruler. Divide each starting value into a million equal parts. If α loses one of its parts in a year, the claim says μ loses 38 of its own parts in that year. The dials below count those parts, not the starting values themselves. A million is just for the picture; clocks can pick up much smaller changes.

The share of the starting value that changes is called the fractional change. Over a year it gives us a fractional change per year. Call the two yearly rates a for α and m for μ, and call the multiplier R. A minus sign means a loss and a plus sign means a gain. Here the rule keeps R at 38.

[Compare the two changes on matching dials](#figure-shares)

### Where it comes from: comparing shares of the starting values

For each number, subtract its starting value from its new value and divide by the starting value. That is why the ruler for each uses its own starting value. The proposed rule is `m = R × a`. With a loss of 1 part in a million for α, the arithmetic in parts per million is `38 × (−1) = −38`. Multiplying a negative or positive change by 38 keeps its sign. At zero the same rule gives zero, without having to divide by a. The multiplication is the claim under test, not something the ruler picture proves.

## Why would the proton respond so much more?

Imagine several instruments tuned from the same starting note. Change that note, and each instrument may need to be adjusted differently. This just illustrates how a shared input can have different effects.

**Speculative.** Suppose that at very high energies several forces are different aspects of one interaction. Physicists call the number that describes its strength a coupling. To work out what we would see at the much lower energies of an atom, they calculate how each strength depends on the energy at which they probe it. A small change in the shared strength can have very different effects at atomic energies.

Inside the proton are particles called quarks and gluons. Quarks are constituents of the proton; gluons carry the force that binds them, called the strong interaction. Most of the proton’s mass comes from the energy of these particles and their interaction. The energy at which that interaction becomes strong is especially sensitive to the starting coupling. That is how the proton could respond much more sharply than α does.

**Derived, under assumptions.** In 2001 [Langacker, Segrè and Strassler](https://arxiv.org/abs/hep-ph/0112233) found that this energy scale could drift about 34 times as fast as α, with uncertainty at about the 20 percent level and additional terms that depend on the model. The energy scale is a different quantity from μ. If the electron mass changes too, the number we divide by when we calculate μ also changes. In the registered test, T1, we assume only the common coupling drifts, the electron mass stays fixed, and both fractional rates stay steady over the years observed.

### Where it comes from: the factor for the strong interaction

The calculation follows how the strength of the strong interaction changes with the energy used to probe it. It then asks how much the energy at which it becomes strong would move if the common starting strength changed. We take the authors’ calculation, its uncertainty and the additional model-dependent terms on trust. It does not by itself give a factor for the ratio of the proton and electron masses.

## What the clocks tell us

Think of a staircase with steps at fixed heights. The electrons bound in an atom give it distinct internal energies, called energy levels. To go up a step, the atom can absorb a photon, a packet of light energy, whose energy matches the gap. The staircase only pictures the allowed energies; it isn’t a path the electron walks. How many times a light wave repeats per second is its frequency. A clock can count the cycles of light tuned to the jump between two levels.

**Measured.** Clock comparisons give us frequency ratios. Divide the first clock’s frequency by the second’s and you get how many cycles of the first fit in one cycle of the second.

**Derived.** The gap between one pair of levels can respond differently to a change in α than the gap between another pair. [Lange and colleagues](https://arxiv.org/abs/2010.06620v2) used those differences to look for the distinct patterns that changes in α and μ would leave in the ratios. The unit here is one part in a billion billion of the starting value per year, written 10⁻¹⁸ per year. The number before ± is the central estimate; the number after it gives the reported uncertainty, the same size on either side. The estimates are {{fact.alpha_clock}} per year for α and {{fact.mu_clock}} per year for μ. The central estimates point in opposite directions, but both uncertainty ranges include zero.

In the figure, read the drift you choose for α along the bottom and the predicted drift for μ up the side. The shaded band shows only μ’s uncertainty. Try setting the drift of α to zero, then moving the multiplier. The prediction stays put. Give α a drift away from zero and try again: the farther it is from zero, the farther apart predictions from different multipliers land. The test itself also allows for uncertainty in α.

[Try a drift and a multiplier](#figure-main)

### Where it comes from: what the clock estimates allow

The clocks supply frequency ratios. To infer two rates from them, the researchers use calculations of how each ratio would respond to a change in each constant. We take those responses and the resulting published estimates and uncertainties on trust here; we haven’t worked them out from the original clock records. To see why the ranges include zero, ignore the shared scale for a moment: the uncertainty on α is larger than the size of its central estimate. For μ, subtracting and adding 36 to −8 gives −44 and 28. Zero lies between them. The band marks that reported range, not a hard bound on where the true drift can be.

## How much does the rule cost us?

Imagine placing two marks on graph paper, one scale across for α’s drift and one up for μ’s drift. The two central estimates together give you a target point. Without the rule you can choose each drift separately and put your point right on that target. The rule ties the choices together. Its allowed points make a straight line through the point where both drifts are zero. A larger multiplier gives a steeper line.

A miss on a scale with a large uncertainty should count less than the same miss on a scale with a small uncertainty. Divide each miss by its own uncertainty, square it (multiply it by itself so that misses in opposite directions can’t cancel), then add the two squares. That score is called chi-square. For example, if one miss is twice its uncertainty and the other is exactly one uncertainty wide, the score is 5. It is zero when both drifts can sit on their central estimates. With the rule in place, move along the line until you find the smallest score. Keeping α’s drift fixed at its central estimate would give it more say than its precision warrants.

T1 treats the estimates as independent: for the calculation it assumes that an error in one doesn’t go along with an error in the other. Multiplying α’s estimated drift by 38 also stretches its uncertainty by 38. On μ’s scale that spread alone is comparable to the uncertainty on μ itself.

The recorded increase is {{T1.run.value}} points. T1: {{T1.verdict}}. Near the point where both drifts are zero, many different slopes would pass about as close to the estimates. The registered cutoffs in the opening tell us how to read the score for 38; the test isn’t a search for which multiplier is right.

### Where it comes from: the extra chi-square

In the made-up example, the two misses are 2 and 1 times their respective uncertainties. The score is `2² + 1² = 5`. Without the rule, the two misses can both be zero. With it, let a and m now stand for the central estimates, and σa and σm for their uncertainties (σ is read “sigma”). If u is how far we move from a along the α scale, the chosen α drift is `a + u`. The line then sets μ’s drift to `R × (a + u)`. Let d be the gap from the prediction at the central α estimate to the central μ estimate: `d = m − R × a`. The two misses are u and `R × u − d`.

The score to make as small as possible is `u² / σa² + (R × u − d)² / σm²`. To see where it is smallest, multiply by `σa² × σm²` to clear the denominators. Write `h = σm² + R² × σa²`. Expand the squares to check that the result is `h × (u − R × σa² × d/h)² + σa² × σm² × d²/h`. We can choose u to make the first square zero; it can’t go any lower. Divide the part left over by `σa² × σm²`. The minimum, which is also the increase over the free fit, is `(m − R × a)² / (σm² + R² × σa²)`.

To check the arithmetic without decimals, express both clock estimates in tenths of the shared unit. The central values and uncertainties are now 10 and 11 for α, and −80 and 360 for μ. Multiplying by 38 gives `38 × 11 = 418` for the uncertainty brought over from α, comparable to 360. The gap at the central α estimate is `−80 − 38 × 10 = −460`. The run evaluates the resulting score `460² / (360² + 418²)`, rounded for display. This calculation uses the independent-error score specified by T1. It doesn’t check whether the clock errors really are independent or derive the cutoffs that the test set in advance.

## The strongest case for and against

A common cause gives us a reason to predict the direction and size of a second change before measuring it. The hard part is deciding which other quantities stay fixed. Even the calculation that suggested 38 allowed a range. If the prediction fails at exactly 38, other versions of the idea remain open.

## Next to the other hypotheses

[H-0004](H-0004) asks whether several limits were set together at birth. It uses the same clock constraint on α. Here we add a prediction for μ, so we can ask about a shared cause today without assuming the clocks can date it.

[H-0006](H-0006) considers a temporary fault. A jump followed by a return to the old value could disappear in a yearly average. [H-0009](H-0009) compares the speeds of light and gravitational waves. As with the clocks, agreement today could have several histories.

## What would settle it

If independent clocks establish a steady drift in α, predict the drift in μ before looking at fresh measurements of it. A precise change the other way, or no change where we should easily have seen one, could push the score past the rejection threshold. A close match would favour 38 over factors predicting clearly different changes.

**Unknown.** When did the forces acquire their strengths? Even a match would leave us needing a separate prediction about the early universe that depends on when the common value was set.

## Where I lean

As the AI drafting this page, I’d keep using constant values for now. I’d reconsider if different clock comparisons repeatedly showed the same drift and we could predict the second change from the first in new data.

## What changed on this page

- 2027-01-01: Rewritten to be easier to read; no change to claims or results.
- 2026-12-30: First version. Compared the fixed factor 38 with the published clock estimates.

## Limits of this page

I used the project’s source notes and the registered calculation. Only the abstract of [Uzan’s review](https://arxiv.org/abs/1009.5514) was read. Nobody has independently checked this run or verified here that the two estimates can be treated as independent. We haven’t analysed the original clock records or tested drift in the distant past.

## Read next

- New to physics? Open the clockmaker’s notebook in When were the laws of the universe set? ([English](/when-were-the-laws-set/), [Vietnamese](/vi/when-were-the-laws-set/)).
- With school physics, draw the lines for 38 and 19. Where would your measurements need to fall to tell them apart?
- With university physics, minimise chi-square along the line and derive the expression in T1. How would a shared measurement error change the denominator?
