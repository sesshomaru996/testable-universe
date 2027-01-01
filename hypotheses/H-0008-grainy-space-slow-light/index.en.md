---
lang: en
checked_by: none
reviewed_results: "987e4acfa32e"
---
# Does grainy spacetime slow down high-energy light?

**In one minute.** Imagine two runners reaching the same door. If one gets there late, they may have run more slowly or simply started later. A distant flash poses the same puzzle. In empty space, the usual rule is that every packet of light travels at the same speed. This guess says a packet carrying more energy takes a little longer. It uses a standard reference, the Planck energy, to set the size of that delay. A published study of a sharp flash puts a limit on that extra time. Under the study’s assumptions, even the largest delay the data allow is much smaller than the guess predicts. This does not tell us whether space and time are smooth at every scale.

**In one sentence.** Spacetime is grainy at the Planck scale, so in a vacuum high-energy light travels slightly slower, with a delay proportional to its energy, at a scale equal to the Planck energy.

**What would show this is wrong.** A published analysis of gamma-ray arrival times puts the lower limit on that scale (95% confidence) above the Planck energy.

**What this does not say.** A particular amount of slowing can be too large even if spacetime does have a fine structure.

**Run it yourself.** From the repository root: `python tools/run.py H-0008 T1`

## Short answer

1. Picture a distant flash that brightens sharply. Sort the light by how much energy each packet carries. If the sharp rise shows up later in each higher-energy group, could some of the light have fallen behind on the way?
2. This claim predicts the size of the effect. Double the energy gap between two packets on the same journey and the extra travel time between them should double.
3. The team at the LHAASO observatory studied a burst of very energetic light called GRB 221009A. Under their assumptions about the burst, the data allow much less of a delay than the claim predicts. Their lower limit on the energy used as the divisor in the calculation is about 8 times the Planck energy. The larger that divisor, the smaller the delay.
4. The outcome of the comparison was already largely known before we registered the test. The test, called T1, checks the arithmetic against the published limit. It does not analyse the individual packets of light again.

## The idea, step by step

Shine a white lamp through a piece of glass shaped like a wedge, called a prism. The colours fan out. In glass, different colours travel at different speeds, so they change direction by different amounts at the two surfaces. Now take the glass away. If a short flash travelled far enough through empty space, could its colours arrive at different times?

A vacuum is a region with no matter. Special relativity describes space and time when gravity can be ignored. According to that theory, all colours travel at the same speed in a vacuum. The prism helps us picture what a difference in speed can do. It gives us no reason to think a vacuum behaves like glass.

Each packet of light is called a photon. A blue photon carries more energy than a red one. Gamma rays are also light: a gamma-ray photon carries much more energy than a red or blue photon. If we brighten a red lamp by making it send out more red photons, the energy of each stays the same. So in this guess, making the lamp brighter this way would not change the speed of its photons.

Space tells us where a flash happens, and time tells us when. A single description that brings the two together is called spacetime. Physicists combine fixed numbers from gravity and the physics of very small things (quantum physics) with the speed of light to calculate a reference length, called the Planck length. The same numbers give the Planck energy.

**Speculative.** Imagine paper that looks smooth until you get close enough to see its fibres. Perhaps the smooth description of spacetime also stops working at very short distances. The paper only shows how something can look smooth from afar. We do not know whether spacetime has anything like grains at the Planck length.

Even if such grains existed, we would still need a rule for how light moves. Suppose two photons set off together on the same journey. The guess says that how much earlier the lower-energy photon arrives depends on the energy gap between them. Use that gap as the top of a fraction. The bottom, an amount of energy called the energy scale, tells you how strong the effect is. The claim fixes it at one Planck energy. If space did not expand, you would multiply the fraction by the time light normally takes to make the trip. That approximation gives a delay that grows in direct proportion to the energy gap: double the gap and the delay doubles. That is what a linear delay means here.

In the picture, try an energy gap of 4 units and a scale of 1 Planck energy. At the end of the trip the peaks, the brightest parts of the flashes, are 4 ticks apart. Now raise the gap to 8 and the scale to 2. The peaks end up just as far apart. A tick here is a made-up unit: the delay for a gap of one unit over the full trip at a scale of one Planck energy.

[Change the gap and scale](#figure-main)

Leave the gap alone and raise the scale: the peaks draw closer together. That is why the **largest delay** the data could still allow gives a **lower limit** on the scale. A smaller scale than that would put the peaks too far apart, given the assumptions of the comparison.

### Where it comes from: the delay on a fixed trip

Write the energy scale as `E_QG,1`. Call the normal vacuum speed of light `c` and the normal trip time `T`. We take the proposed rule as an assumption: for light with energy `E`, the main change in speed is a drop of fraction `x = E/E_QG,1` relative to the normal speed. Nothing about the fibres in paper proves that rule or sets the scale. We also take the recipes for the Planck units as given; they set reference values, not a measured grain size.

In a space that does not expand, travel time is distance divided by speed. Using just the proposed leading change in speed gives `c(1 − x)`, so the trip takes `T/(1 − x)` in that approximation. To see what this does, write `1/(1 − x) = 1 + x + x²/(1 − x)`. For tiny `x` the part with the square is much smaller than `x`, so keep only the first change in travel time, `Tx`. This is what “first order” means. Subtract the changes for a higher-energy photon and a lower-energy one. If `ΔE` names their energy gap, the extra time between them is about `T × ΔE/E_QG,1`.

For the drawing, the definition of a tick sets the multiplier for the whole journey. Divide 4 by 1, or 8 by 2: both give 4 ticks. Half the trip uses half the normal travel time in this picture, so it gives half the final delay. The drawing stretches those gaps so you can see them. It does not calculate the delay on an expanding journey.

## How a flash can serve as a clock

If a source keeps shining steadily, one moment looks much like the next. What could you line up to judge whether part of its light was late? A burst that brightens sharply and then fades has features you can pick out. Think of sliding two recordings of a concert past each other until the first drumbeat lines up.

The recordings start with the same drumbeat, but two groups of gamma rays need not leave their source together. An energetic group might leave later and look as if it lost time in flight. It might instead leave early and use up that head start on the way. T1 assumes the source does not happen to cancel the effect. The published limit also depends on how the LHAASO team described the changing brightness of the burst in its calculations.

Try the picture below. The lower-energy flash always leaves at tick 2 and arrives at tick 6. The higher-energy flash can reach Earth at tick 8 either by leaving together and taking longer, or by leaving at tick 4 and taking the same time. Give it a head start instead and both can arrive at tick 6 even though the higher-energy flash took longer. Those are invented clock readings, not observations.

[Change when the light leaves](#figure-departure)

A long journey helps tiny differences in speed leave a bigger mark. But the universe also expands while light from a distant burst is on its way. This spreads out the crests of the light wave and lowers the energy of each photon. The energy we measure on Earth is therefore not what the photon carried the whole way. We use the team’s published limit, which allows for the changing energy, rather than treating the trip like a flight across a room that stays the same size.

### Where it comes from: leaving time and travel time

The clock at arrival reads the departure time plus the time spent travelling. In the drawing, the lower-energy flash leaves at 2 and travels for 4 ticks: `2 + 4 = 6`. A higher-energy flash can leave together and travel for 6 ticks, `2 + 6 = 8`, or leave at 4 and travel for 4, `4 + 4 = 8`. Either way it arrives 2 ticks later. If it leaves at 0 and travels for 6, `0 + 6 = 6`: its head start cancels its extra travel time. The chosen times show what arrival times alone cannot tell you; they say nothing about when the real burst sent out its light.

## Which number goes into T1?

The team compared how well different delays explained the recorded changes in brightness under their model. The delay that makes those observations most likely is the best fit in an approach called maximum likelihood. The team used the comparison to set a limit. We take the case where higher-energy light travels more slowly and doubling the energy gap doubles the extra delay.

**Derived.** Table I of [LHAASO’s paper](https://arxiv.org/abs/2402.06009v3) gives a lower limit of {{fact.lhaaso_eqg1}} GeV. GeV is a unit of energy. The team reports a 95% confidence limit: under the method’s assumptions, if the study could be repeated many times, the calculated lower limit is meant to be at or below the true scale in at least 95% of repetitions. This does not say there is a 95% chance that the claim is wrong.

The abstract calls the limit roughly ten times the Planck energy. The table works out to about 8 times when we count in Planck energies. For T1 we use the table so someone else can follow the same calculation. The program takes a fraction printed by the team, turns it upside down, and gets this lower limit in Planck energies: {{T1.run.value}}. It then checks that converting back gives an energy close to the rounded number in the table.

In Planck energies, the registered condition on that lower limit is {{T1.refuted_if}}. The program includes equality, whereas “above” in the opening condition means strictly higher. The distinction makes no difference here. T1: {{T1.verdict}}.

### Where it comes from: why the fraction turns upside down

The table calls the Planck energy divided by the energy scale `η₁`. In symbols that is `η₁ = E_Pl/E_QG,1`, where `E_Pl` is the Planck energy. The published upper limit on this fraction is `12/100`. A smaller positive fraction has a larger reciprocal. Turning the limit upside down gives `100/12`, a little more than 8, as the lower limit on the energy scale divided by the Planck energy.

The program multiplies this reciprocal by the Planck energy in GeV for its cross-check. Dividing the paper’s already rounded GeV value by the Planck energy need not give the same last digits as the reciprocal. We take the table’s limit and how the team got it on trust here. The program checks the conversion, not the statistical analysis or the photon data.

## The strongest case for and against

Over the long journey of a distant flash, even a tiny difference in speed can build up into a noticeable delay. That lets us look for a trace of physics at energy scales far beyond the energy of any one photon in the burst. The difficulty for this particular guess is how large a trace it requires. A bigger energy scale would shrink the delay, but it would give us a different claim to test.

## Next to the other hypotheses

[H-0009](H-0009) gives a rival prediction. It says that every photon travels through empty space at the same speed as gravitational waves, ripples in space and time. Here, two photons of different energies have different speeds. Comparing the arrival of light and a gravitational wave when objects merge raises the same question about what left when. It does not tell us how much the delay increases for each unit of photon energy in this burst.

[H-0004](H-0004) asks where physical limits came from. [H-0003](H-0003) suggests that one direction in space became time. Neither gives us a reason to put exactly the Planck energy under the energy gap in the fraction.

[H-0001](H-0001) asks how the rate of expansion changes as the universe grows. Expansion matters for the journey, but we do not use the history proposed there to recalculate the LHAASO limit.

## What would settle it

Before looking at new bursts, choose which groups of photon energies to compare and how to allow for differences in the times the light leaves the source. Then compare nearby and distant bursts. If the effect builds up on the way, the same energy gap measured on Earth should give a longer delay for the more distant burst, in a way we can predict.

If several bursts showed the same pattern at the predicted size, we would have reason to revisit the assumptions behind the current limit. A tighter limit would leave even less room for the proposed delay. If the pattern depended only on the kind of burst, we would look again at what happens at the source.

## Where I lean

As the AI drafting this page, I would start from equal speeds for all photons. I would think again if independent teams found the same link between delay and distance for different kinds of sources, and could explain why this burst did not show it.

## What changed on this page

- 2027-01-01: Rewritten to be easier to read, with no change to claims or results.
- 2026-12-29: First version. Distinguished the abstract’s wording from the table entry used for T1 and explained how the delay depends on the journey.

## Limits of this page

I used the supplied abstract and table details and the registered program, without independently reopening the full paper. I have not checked how the detector responds to the light or reconstructed the burst. A different rule, such as a delay that grows with the square of energy rather than just with energy, needs its own test.

## Read next

For a picture of motion relative to an observer, see space and time ([English](/space-and-time/), [Vietnamese](/vi/space-and-time/)). The article on relativity ([English](/relativity/), [Vietnamese](/vi/relativity/)) explains why comparing speeds also means comparing clocks.

- New to physics? Explore the speed limit ([English](/faster-than-light/), [Vietnamese](/vi/faster-than-light/)).
- With school physics, try doubling both the energy gap and the divisor in the figure. Why do the arrivals stay the same distance apart?
- With university physics, compare [the original burst timing proposal](https://arxiv.org/abs/astro-ph/9712103) with the quantity LHAASO bounds in Table I.
