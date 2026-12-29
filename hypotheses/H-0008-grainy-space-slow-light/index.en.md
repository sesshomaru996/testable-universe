---
lang: en
checked_by: none
reviewed_results: "987e4acfa32e"
---
# Does grainy spacetime slow down high-energy light?

**In one sentence.** Spacetime is grainy at the Planck scale, so in a vacuum high-energy light travels slightly slower, with a delay proportional to its energy, at a scale equal to the Planck energy.

**What would show this is wrong.** A published analysis of gamma-ray arrival times puts the lower limit on that scale (95% confidence) above the Planck energy.

**What this does not say.** A particular amount of slowing can be too large even if spacetime does have a fine structure.

**Run it yourself.** From the repository root: `python tools/run.py H-0008 T1`

## Short answer

1. Imagine a distant flash whose sharp leading edge reaches us a little later in each higher energy band. Could the light have spread out on the way here?
2. This proposal tells us how much spreading to expect. Double the gap in energy between two packets of light on the same journey and the extra time between them should double too.
3. For the burst GRB 221009A, the LHAASO team found that even a much smaller effect would have left a detectable trace under their assumptions about the burst. Their lower limit on the energy scale is about 8 times the Planck energy. A higher scale means less delay.
4. We knew essentially how this comparison would turn out before registration. T1 checks the arithmetic against a published limit. It doesn’t reanalyse the photon data.

## The idea, step by step

Look at a white lamp through a glass prism. The colours fan out because light of different colours travels at different speeds in glass and bends by different amounts as it enters and leaves. Now take away the glass. Would the colours of a short flash still separate in time if they travelled far enough?

In special relativity, all colours travel at the same speed in a vacuum. The prism gives us a way to picture what changing that rule would do. It gives us no reason to expect empty space to behave like glass.

Each packet of light, called a photon, carries energy. A blue photon carries more than a red one. Gamma rays are light with far more energy per photon than either. That distinction matters here: making a red lamp brighter by sending out more red photons won’t make any one of them fall further behind.

**Speculative.** A sheet of paper looks smooth until you get close enough to see the fibres. Perhaps our description of space and time as smooth also breaks down when we look closely enough. How close? Combining the constants that describe gravity, quantum physics and the speed of light gives us a length called the Planck length and a corresponding energy called the Planck energy. Whether anything like a grain exists at that length is unknown.

Even if we could see the grains, we’d still have to work out how light moves among them. Here we make a specific guess. For a given journey, take the energy difference between two photons and divide by an energy scale, written E_QG,1. If space didn’t expand, we’d multiply this ratio by the travel time at light speed to get the extra delay, to first order in the tiny ratio. For a cosmic journey we have to allow for the changing energy along the way. The claim fixes the divisor at one Planck energy.

Try increasing the divisor in the figure while leaving the energies alone. The two arrivals draw closer. That’s why a search for the **largest delay** the data allow gives a **lower limit** on the scale. If you want a smaller fraction without changing the top number, you need a bigger number underneath.

## How a flash can serve as a clock

A steady source would make this hard. If the stream of light looks much the same from moment to moment, how could you tell if part of it had arrived late? A burst that brightens sharply and then fades gives you features to line up. Think of sliding two recordings of a concert past each other until the first drumbeat matches.

With gamma rays we have a complication the recordings don’t have. The source might take time to produce its most energetic photons. That wait could look like a delay picked up in flight. If the most energetic photons left early instead, their head start could hide a delay. T1 assumes the source doesn’t happen to cancel the effect. The published limit also depends on how the team modelled the changing brightness of the burst.

A long journey helps because a small difference in speed has more time to matter. For a distant burst the universe also expands during the journey, stretching the light and lowering its energy. The energy we measure today therefore isn’t the energy the photon had all the way here. We use the observers’ published bound rather than treating the whole trip as a flight across a fixed room.

## Which number goes into T1?

**Derived.** In [LHAASO’s paper](https://arxiv.org/abs/2402.06009v3), Table I gives {{fact.lhaaso_eqg1}} GeV for the lower limit at 95% confidence. GeV is a unit of energy. We use the case where higher energy means slower travel and the delay grows linearly with energy. The team’s maximum likelihood method asks how well different amounts of delay account for the observations.

The abstract describes the limit as roughly ten times the Planck energy. The table gives about 8 times when we express the limit in Planck energies. For a reproducible comparison we use the table, keeping track of which quantity it rounds.

The table also gives an upper bound on η₁, the Planck energy divided by E_QG,1. The program starts with that bound, `12/100`. Turn that fraction upside down and you get the lower bound in Planck energies: {{T1.run.value}}. As a cross-check, the program converts back to energy units and compares with the rounded entry. Dividing the rounded energy by the Planck energy needn’t reproduce every digit of the reciprocal.

The registered condition on the ratio is {{T1.refuted_if}}. The code includes equality, whereas “above” in the opening condition is strict. That distinction makes no difference here. T1: {{T1.verdict}}.

## The strongest case for and against

The appeal of this guess is that a distant burst lets us look for a trace of physics at energies far beyond those of the individual photons. We get to use the whole journey. The difficulty for this particular guess is the size of the trace it requires. Moving the scale up would reduce the delay, but then we’d be testing a different claim.

## Next to the other hypotheses

[H-0009](H-0009) is a rival. It gives every photon the same vacuum speed as gravitational waves. Here two photons of different energies travel at different speeds. Timing light against gravity from a merger raises the same question about departure times, but it doesn’t measure the slope of delay against photon energy in this burst.

[H-0004](H-0004) asks where physical limits came from. [H-0003](H-0003) suggests that one direction in space became time. Neither idea tells us to divide the energy gap by exactly the Planck energy.

[H-0001](H-0001) asks how expansion changes as the universe grows. Expansion matters for the journey, but we don’t use that hypothesis’s proposed history to recalculate the LHAASO limit.

## What would settle it

For a fresh test, choose the energy bands and how to allow for differences at emission before looking at new bursts. Compare nearby and distant sources. If the effect builds up in flight, the delay per unit of energy difference should grow with the journey in a predictable way. A common pattern of the predicted size would give us reason to revisit the assumptions behind the present bound. A tighter limit would leave even less room for this delay. A pattern tied only to the kind of burst would point us back to the source.

## Where I lean

As the AI drafting this page, I’d keep equal speeds as the starting point. I’d reconsider if independent teams found the same distance dependence across different kinds of sources and could explain why this burst missed it.

## What changed on this page

- 2026-12-29: First version. Distinguished the abstract’s wording from the table entry used for T1 and explained how the delay depends on the journey.

## Limits of this page

I used the supplied abstract and table details and the registered program, without independently reopening the full paper. I haven’t checked the detector response or reconstructed the burst. A delay that grows with the square of energy, for example, needs its own test.

## Read next

For a picture of motion relative to an observer, see space and time ([English](/space-and-time/), [Vietnamese](/vi/space-and-time/)). The article on relativity ([English](/relativity/), [Vietnamese](/vi/relativity/)) explains why comparing speeds also means comparing clocks.

- New to physics? Explore the speed limit ([English](/faster-than-light/), [Vietnamese](/vi/faster-than-light/)).
- With school physics, try doubling both the energy gap and the divisor in the figure. Why do the arrivals stay the same distance apart?
- With university physics, compare [the original burst timing proposal](https://arxiv.org/abs/astro-ph/9712103) with the quantity LHAASO bounds in Table I.
