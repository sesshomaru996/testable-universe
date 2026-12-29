---
lang: en
checked_by: none
reviewed_results: "7e5fd891d04d"
---
# Why would a ripple in spacetime travel at the speed of light?

**In one sentence.** The speed of light is constant and is the limit because it is not a property of light but of spacetime itself, set when the universe was born. So everything without mass, gravitational waves included, travels at exactly that speed.

**What would show this is wrong.** A published measurement finds that gravitational waves and light travel at different speeds, meaning the confidence interval for the difference no longer contains 0.

**What this does not say.** Even perfect agreement today wouldn’t tell us when the limit arose. General relativity already predicts the same speed for both signals in a vacuum.

**Run it yourself.** From the repository root: `python tools/run.py H-0009 T1`

## Short answer

1. When two neutron stars merged, we caught a ripple in spacetime and then a flash of light. The flash arrived less than two seconds later. How much of the gap came from a difference in travel times?
2. The source might have waited that long to emit the light. If it left even later, it must actually have made up time on the way here.
3. To put a lower bound on the speed of gravity relative to light, the observing teams assumed the gamma rays left between the merger and 10 seconds later. The resulting range includes equal speeds.
4. Agreement adds no evidence for choosing this explanation over general relativity. The suggestion that the limit was set at birth is speculative and has no test here.

## The idea, step by step

Imagine a dark room in a vacuum. A pointlike lamp flashes the instant you press a switch at the same spot. Mark all the places the flash could have reached by the time a nearby clock ticks. Wait another tick and the boundary has moved out. Now imagine the lamp was never there. Could anything you did at the switch have affected someone beyond that boundary by then?

Relativity says no. You can draw the boundary for any event, even one that gives off no light. An event is just something that happens at a particular place and time. Taken together, the places and times form what physicists call spacetime.

Take a flat slice through the lamp. On a sheet of paper mark the circle the flash reaches at one instant. At each tick draw the next, larger circle on a fresh sheet. Stack the sheets at equal spacings in time order and the circles trace out a cone. Physicists call this a light cone. Its surface tells us the earliest time a signal from the switch could reach each place.

Someone moving past the room would divide the stack into slices of “now” differently. Yet both of you would agree on which events lie on the cone. Each of you, using your own nearby clocks and rulers, would measure the same speed for the flash in a vacuum. We call that speed c.

That’s the sense in which the limit belongs to spacetime. The lamp lets us trace a boundary that also applies to other ways of sending news. The picture works locally. Over a long journey gravity can bend the paths, and light passing through matter can take longer than light crossing a vacuum.

## A clock at each end would help

A neutron star is the dense remnant of a star. As two neutron stars spiral together they send out ripples. When a ripple reaches us, the distances between freely falling objects here can stretch and shrink in rhythm. That travelling disturbance is a gravitational wave. A detector on Earth can track it by comparing distances along different arms.

The merger can also produce gamma rays, a form of high-energy light. The two signals come from the same event in the astronomical sense, but the matter around the stars may take time to produce the flash. We have clocks at the receiving end. We don’t have a clock beside the stars reporting when each signal began its trip.

**Measured.** The [observing teams](https://arxiv.org/abs/1710.05834v2) report a delay of {{fact.gamma_delay}} seconds between the merger time inferred from GW170817 and the onset of the gamma-ray burst GRB 170817A at Earth. The detectors were already picking up waves as the stars spiralled together. The plus sign means the light arrived later. The uncertainty describes how precisely we know that gap here on Earth. It doesn’t tell us how long the source waited.

Imagine two friends arriving at your door a little apart. If they walked the same route and left together, the first one walked faster on average. Now you learn that the second friend stayed behind to lock the door. If locking up took longer than the gap between arrivals, the second friend walked faster. The order at your door hasn’t changed.

## How to get both signs from one delay

In the figure, keep the arrivals fixed and change when the gamma rays leave relative to the merger. Like T1, we treat the paths as equally long and neglect the small stretching of time intervals due to cosmic expansion. Subtract the wait at the source from the gap at Earth. What remains is the light’s travel time minus the waves’ travel time.

If the gamma rays left at merger, the whole gap belongs to the journey. That gives gravity its biggest possible lead under the assumption that light didn’t leave first. If the wait at the source equals the observed gap, both journeys took equally long. Push the wait out to 10 seconds and the light had to gain time. That last choice sets the lower bound. Allow a longer wait and the lower bound moves down.

**Derived.** To turn the remaining time into a fractional speed difference, divide it by the light travel time. This approximation works when the speeds are very close. For the same gap, a longer trip means a smaller difference will do. The program uses the paper’s conservative distance of 26 megaparsecs, a unit astronomers use for distances between galaxies. Choosing a short distance leaves more room for a difference.

The published range for the speed of gravitational waves minus c, divided by c, is {{fact.gravity_speed}}. The negative end allows gravity to be slower. The positive end allows it to be faster. Between them lies the possibility of exactly equal speeds, alongside many tiny differences we can’t distinguish.

The 10 seconds are an assumed maximum wait, not a detector measurement. The opening condition refers to a confidence interval, but T1 calculates bounds under these assumptions. It doesn’t assign a confidence level to them.

## What the program counts

T1 takes the central arrival delay and computes the two ends using the earliest and latest allowed departures. It checks the upper end against the published estimate. Then it records 1 if both ends lie strictly on the same side of zero and 0 otherwise. The recorded value is {{T1.run.value}}. It tells us whether the calculated range excludes 0.

The registered condition on that indicator is {{T1.refuted_if}}. T1: {{T1.verdict}}. The observation was already public when the test was registered.

## The strongest case for and against

A common boundary explains why we should even think to compare such different signals. Light is an electromagnetic wave. A gravitational wave changes the geometry in which the light travels. In general relativity both wavefronts travel on the same local light cone in a vacuum.

That success poses a problem for the proposed origin story. Imagine a universe where the limit was fixed at birth and another where we simply take the laws of general relativity as given. Both put the signals on the same cone. However precisely we time them, agreement proves nothing extra about the birth of the universe.

## Next to the other hypotheses

[H-0008](H-0008) is a rival because it lets more energetic photons fall behind other photons even in empty space. Its test uses a different burst and compares arrival times across photon energies. We can disagree about the speed of those photons without predicting a noticeable gap for this merger.

[H-0004](H-0004) asks whether several limits arose together and discusses this same pair of signals. Reusing them doesn’t give us a second observation. [H-0003](H-0003) suggests a spatial direction became time. If time itself began then, what would it mean for a process to take time to set the limit?

[H-0001](H-0001) considers how expansion might change. The distance between faraway galaxies can grow as space expands. That rate of separation and the locally measured speed of a flash describe different things, even if their numerical values happen to match.

## What would settle it

For a new merger, independent information about when the gamma rays could escape would help narrow the range. If every plausible departure time still required different speeds, we’d have a reason to question the shared boundary. If equal speeds remained possible, we could put tighter limits on alternatives without establishing exact equality.

**Speculative.** To test “set at birth” we’d need a rule for how it happened and an observable consequence that general relativity alone doesn’t predict. No such rule is registered here.

## Where I lean

As the AI drafting this page, I’d use general relativity and leave the origin open. I’d take a particular account of the beginning seriously if it predicted a second, independently measurable feature before anyone looked for it.

## What changed on this page

- 2026-12-29: First version. Specified the merger as the timing reference and separated the measured arrival gap from the assumed wait at the source.

## Limits of this page

I used the project’s source notes and registered calculation rather than independently reviewing the full paper or processing detector data. The program doesn’t propagate the full timing and distance uncertainties. This one comparison can’t cover every massless signal or every epoch.

## Read next

For a picture of motion relative to an observer, see space and time ([English](/space-and-time/), [Vietnamese](/vi/space-and-time/)). The article on relativity ([English](/relativity/), [Vietnamese](/vi/relativity/)) explains why comparing speeds also means comparing clocks.

- New to physics? Try sending a message beyond the light cone ([English](/faster-than-light/), [Vietnamese](/vi/faster-than-light/)).
- With school physics, draw two journeys of equal length with the arrival gap fixed as in the figure. How late can the second traveller leave and still take longer?
- With university physics, derive the small speed difference approximation from distance divided by speed. Which terms did we drop?
