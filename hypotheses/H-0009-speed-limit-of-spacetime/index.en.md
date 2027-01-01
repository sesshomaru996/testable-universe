---
lang: en
checked_by: none
reviewed_results: "7e5fd891d04d"
---
# Why would a ripple in spacetime travel at the speed of light?

**In one sentence.** The speed of light is constant and is the limit because it is not a property of light but of spacetime itself, set when the universe was born. So everything without mass, gravitational waves included, travels at exactly that speed.

**In one minute.** Two signals from a pair of stars reach Earth: first a ripple in space and time that briefly changes distances (a gravitational wave), then a flash of light. Think of two friends who took the same route to your door. Hearing one knock later doesn’t tell you who walked faster; the second friend might have left later. Here we know the gap between arrivals but have to allow for a wait before the flash left. The speeds could be equal. Even if they are, the timing can’t tell us whether that speed limit was set when the universe began.

A confidence interval is a range calculated from measurements. Its confidence level tells us how often the same method would give a range containing the true value if we repeated the study many times under the same assumptions.

**What would show this is wrong.** A published measurement finds that gravitational waves and light travel at different speeds, meaning the confidence interval for the difference no longer contains 0.

**What this does not say.** Even perfect agreement today wouldn’t tell us when the limit arose. General relativity, our usual theory of gravity, already predicts the same speed for both signals in a vacuum, where there is no matter.

**Run it yourself.** From the repository root: `python tools/run.py H-0009 T1`

## Short answer

1. A neutron star is the dense remnant of a star. When two of them merged, Earth picked up a ripple in spacetime, the name for space and time taken together. A flash of light arrived less than two seconds after the ripple’s merger signal. How much of the gap was made on the way?
2. The source might have waited just that long to give off the flash. If it waited even longer, the light must have spent less time travelling to Earth.
3. The observing teams assumed that the gamma rays, the high-energy light in the flash, left no earlier than the merger and no later than 10 seconds after it. The resulting bounds allow equal speeds.
4. General relativity already expects that match. Agreement adds no evidence for choosing this explanation over general relativity. The idea that the limit was set at birth is speculative, with no test for it here.

## The idea, step by step

Picture a tiny lamp in a dark room with all the air pumped out. For this picture, let the lamp flash at the very place and instant you press the switch. After one tick of a nearby clock, the light has made it only so far. After another tick it has reached farther. Now take away the lamp. Could anything you did at the switch have affected someone beyond that moving edge by then?

Relativity says no. Even with no flash, you can draw a limit for anything that happens. An event is just something that happens at a particular place and time, like your finger pressing the switch. Spacetime is the collection of all such places and times.

Draw just a flat slice of the room through the lamp. At each tick, put a fresh sheet of paper down and draw the circle the flash has just reached. Stack the sheets in time order, with equal spaces between them for equal ticks. The circles trace the surface of a cone. This is the part of the light cone that points into the future. Its surface shows the earliest time news from the switch can reach each place, even if it arrives between ticks.

[Watch the circles build a cone](#figure-cone)

A person gliding steadily past the room might sort those same events onto different sheets: you don’t always agree on which things happen at the same time. But you agree on which events lie on the surface of the cone. Each of you, using clocks and rulers close at hand, measures the same speed for a flash in a vacuum.

The lamp makes a boundary visible that also applies to other ways of sending news. That’s how the limit can belong to spacetime rather than to the lamp. The paper stack shows the idea in one small region with just a flat slice of space. Over a long journey, gravity can bend paths. Light going through matter can also take longer than light crossing a vacuum.

### Where it comes from: the circles on the stack

At a steady speed, the flash travels the same extra distance in every equal tick. Each circle’s radius (the distance from the lamp to the rim) grows by the same amount from sheet to sheet. With sheets spaced evenly, the widening rim traces straight sloping sides. We take from relativity that nearby observers measure the same vacuum light speed even if they disagree about which distant events happen together. The stack helps us draw the boundary; it doesn’t prove those rules or show how gravity bends the cone picture over larger distances.

## A clock at each end would help

As two neutron stars circle each other and draw closer, they send out ripples. When a ripple reaches us, even the distance between objects left to fall freely can stretch and shrink in rhythm. That travelling change in distance is what we call a gravitational wave. A detector on Earth can look for it by comparing lengths along different arms.

The merger can also make a flash of gamma rays. Astronomers link both signals to the same merger, but the matter around the stars may take time to give off the flash. We have clocks where the signals arrive. We don’t have one beside the stars telling us when each set out.

**Measured.** The [observing teams](https://arxiv.org/abs/1710.05834v2) report an arrival delay of {{fact.gamma_delay}} seconds from the merger marker in the wave signal GW170817 to the onset of the gamma-ray burst GRB 170817A at Earth. The detectors had already been picking up waves as the stars drew together. The plus sign means the flash arrived later. The amount after the plus-or-minus sign describes how precisely we know the gap at Earth, not how long the source waited.

Imagine two friends who knock as soon as they reach your door. If they took the same route and left together, the friend who arrived first walked faster on average. Now suppose the second friend waited to lock up before leaving. If that delayed their departure by more than the gap between knocks, they must have walked faster despite knocking later. The walk shows why departure times matter; it doesn’t tell us how stars make a flash or how waves travel through space.

### Where it comes from: less than two seconds

We take the reported arrival delay and its uncertainty from the observing teams. The central reading is under two seconds, and even adding the quoted uncertainty leaves it under two. We aren’t redoing the detector timing or turning that uncertainty into an estimate of when the flash left.

## How to get both signs from one delay

Suppose the second friend knocks 2 seconds after the first but left 3 seconds later. The second friend spent 1 second less on the road. Do the same subtraction with the two signals: take the gap at Earth and subtract the wait at the source. As in the test below, T1, we ignore the small stretching of time intervals from cosmic expansion. A positive answer means the light spent longer travelling; a negative answer means it took less time. To infer which was faster, we also assume the paths were equally long.

[Move the flash’s departure and compare the two clocks](#figure-main)

If the flash left right at the merger, all of the arrival gap comes from the journey. With light not allowed to leave first, that gives the wave its biggest possible lead in speed. If the wait matches the arrival gap, both journeys take the same time. Set the wait to 10 seconds and the light has to make up time. That choice sets the lower bound on the wave’s speed relative to light; allow a longer wait and the bound goes lower still.

**Derived.** The same gap in travel time means a smaller speed difference on a long trip than on a short one. Suppose light took 100 seconds and a wave took 99 seconds on an imaginary trip. The wave is faster by about one hundredth of the speed of light: divide the 1 second of difference by the light’s travel time. When the speeds are very close, dividing the travel time difference by the light’s travel time gives the approximate speed difference as a fraction of light speed.

The program uses the paper’s conservative distance of 26 megaparsecs. A megaparsec is a large unit for distances between galaxies, the huge groups of stars. A shorter distance means a shorter travel time, leaving room for a bigger difference in speed for the same time gap.

Call the speed of light in a vacuum c. The authors take the wave’s speed minus c and express the difference as a fraction of c. They use powers of ten to write tiny fractions: ten to the minus three, for example, is one thousandth. Their published range is {{fact.gravity_speed}}. The negative end allows the wave to be slower; the positive end allows it to be faster. Zero fits too, along with tiny differences we can’t tell apart.

The assumed 10 seconds are a maximum wait, not a reading from a detector. T1 gives bounds from the assumed departures and does not assign the bounds a confidence level.

### Where it comes from: the gap left for the journey

For each signal, its arrival time is its departure time plus the time spent travelling. Subtract the wave’s arrival from the light’s arrival and you get the departure gap plus the difference in travel times. Move the departure gap to the other side by subtracting it. In the friends’ example, 2 minus 3 gives −1. For the signals, take the merger as the wave’s departure marker. We follow T1 in treating the two clocks’ gaps on the same time scale, ignoring the small stretching of time intervals from the expansion of the universe. We have no direct measurement of the wait.

### Where it comes from: from seconds to a share of light speed

For this calculation, call the common distance `D`, the light’s travel time `L` and the wave’s travel time `W`. Speed is distance divided by travel time, so the wave speed is `v = D/W` and the light speed is `c = D/L`. In their ratio the distance cancels: `v/c = L/W`. Subtract one to get the fractional difference: `(v − c)/c = (L − W)/W`. In the imaginary trip, the exact fraction is `1/99`, close to `1/100`. When the speeds are very close, replacing the wave’s travel time below the fraction bar with the light’s gives the program’s approximation, `(v − c)/c ≈ (L − W)/L`.

To find the two ends, the program divides the chosen distance by light speed to get the light’s travel time in seconds. Then it tries no wait for the upper end and the maximum wait for the lower one. Dividing by the same positive travel time preserves the signs and their order. We use the paper’s choice of distance and departure assumptions as inputs and quote its published bounds as given; we don’t derive that distance or model the source.

## What the program counts

T1 uses the central measured arrival gap and the earliest and latest allowed departures to calculate the two ends. The test checks the upper end against the published estimate. The program is asking one yes-or-no question: is zero outside the range? It uses 1 for yes and 0 for no. The recorded value is {{T1.run.value}}.

The registered condition on that number is {{T1.refuted_if}}. T1: {{T1.verdict}}. The observation was already public when the test was registered.

### Where it comes from: turning the range into a number

On a number line, if both ends are strictly above zero or both are strictly below, every number between them is on that same side. The program then writes 1. If the ends lie on opposite sides, or an end is zero, the range includes zero and the program writes 0. Those two codes are conventions of the test, not measured values or probabilities.

## The strongest case for and against

Why compare a ripple and a flash in the first place? As light passes, electric and magnetic effects change. We call a travelling change of this kind an electromagnetic wave. A gravitational wave changes the very arrangement of distances and times, the geometry through which light travels. General relativity says that, in a vacuum, the leading edges of both waves follow the same light cone at each place.

Now picture two universes. In one, the limit was set at birth. In the other, we just take the laws of general relativity as given. Both pictures predict the same local speed for both signals in a vacuum. Even a perfectly timed match wouldn’t help decide between those pictures or establish anything extra about the birth of the universe.

## Next to the other hypotheses

Light comes in packets called photons. [H-0008](H-0008) is a rival: it lets photons with more energy lag behind other photons even in empty space. Its test uses a different burst and compares arrival times for photons of different energies. The two ideas can disagree about those speeds without requiring a gap we’d notice in this merger.

[H-0004](H-0004) asks whether several limits arose together and discusses this same pair of signals. Using them again doesn’t give us another observation. [H-0003](H-0003) suggests a direction in space became time. If time itself began then, what would it mean for a process to take time to set the limit?

[H-0001](H-0001) asks how the expansion of space might change. The distance between faraway galaxies can grow as space expands. How fast that distance grows and the speed of a flash measured nearby describe different things, even if the numbers happen to match.

## What would settle it

With a new merger, independent evidence about when gamma rays could escape could help narrow the range. If every plausible departure time still required different speeds, we’d have reason to question the shared boundary. If equal speeds were still possible, we could set tighter limits on alternatives without showing that the speeds are exactly equal.

**Speculative.** To test “set at birth”, we’d need a rule for how it happened and a consequence we could observe that general relativity alone doesn’t predict. No such rule is registered here.

## Where I lean

As the AI drafting this page, I’d use general relativity and leave the origin open. I’d take a particular account of the beginning seriously if it predicted a second feature that people could measure independently, before anyone looked for it.

## What changed on this page

- 2027-01-01: Rewritten to be easier to read, with no change to claims or results.
- 2026-12-29: First version. Specified the merger as the timing reference and separated the measured arrival gap from the assumed wait at the source.

## Limits of this page

I used the project’s source notes and registered calculation rather than independently reviewing the full paper or processing detector data. The program doesn’t carry the full timing and distance uncertainties through to its answers. This one comparison can’t cover every signal without mass or every period in the history of the universe.

## Read next

For a picture of how motion depends on who’s watching, try space and time ([English](/space-and-time/), [Vietnamese](/vi/space-and-time/)). The article on relativity ([English](/relativity/), [Vietnamese](/vi/relativity/)) shows why comparing speeds also means comparing clocks.

- New to physics? Try sending a message beyond the light cone ([English](/faster-than-light/), [Vietnamese](/vi/faster-than-light/)).
- With school physics, draw two journeys of equal length with the arrival gap fixed as in the figure. How late can the second traveller leave and still take longer?
- With university physics, work from distance divided by speed to derive the small speed difference approximation. Which terms did we drop?
