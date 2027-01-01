---
lang: en
reviewed_results: "fd74a6ef184a"
checked_by: none
---
# Dark energy fades as the universe grows

**In one minute.** Look at two faraway galaxies, each a great group of stars. As the space between them stretches, they get farther apart. We call whatever makes that stretching speed up dark energy. This page tries a rule: each time the gap doubles, the amount of dark energy in a region of fixed size falls by half the amount in such a region today. In this model, the universe eventually stops expanding and starts to shrink. The rule comes much closer to the best fit when we check galaxy distances alone than when we also check light from the young universe. That puts this particular rule in trouble, while leaving open whether dark energy changes at all.

**In one sentence.** Each time the universe doubles in size, dark energy loses half of today's value, so one day expansion must stop and reverse.

**What would show this is wrong.** {{T1.data.name}} and {{T2.data.name}}: refuted if it does worse than the best fit by {{T1.refuted_if}} points.

**What this does not say.** The rule describes how fast dark energy would fade but gives no reason why.

**Run it yourself.** `python tools/run.py H-0001 T1`

The model below uses x for the change per doubling, as a share of today’s density (the amount in a fixed volume). A negative x means a loss, a positive x means a gain, and 0 means no change. The rule on trial sets x to {{claim.value.x}}.

## Short answer

1. The first test, T1, uses distances inferred from a characteristic spacing in the pattern of galaxies, not distances from one particular galaxy to another. The better a calculation matches those data, the fewer penalty points it gets. The proposed rule gets {{T1.run.value}} more penalty points than the best fit, which lets the rate of change vary. The result is {{T1.verdict}}.
2. The second test, T2, adds key measurements from the light left over from the young universe. The gap between the proposed rule and the best fit grows to {{T2.run.value}} points. The result is {{T2.verdict}}.
3. Could dark energy change at all? Several large surveys combined with other observations lean that way. Physicists report the strength of that evidence on a scale called sigma: the higher the number, the less likely a result at least this extreme would be by chance under the no-change model. None of the combinations discussed here has reached 5 sigma, a benchmark physicists often use before calling something a discovery.
4. These tests concern one particular rate of change: at every doubling, the rule takes away half of the amount in a fixed volume today. A slower fade is a different claim and needs its own test.

## The idea, step by step

Draw two marks on a strip of elastic and pull the ends apart. If the gap goes from one handspan to two, it has doubled. Think of two faraway galaxies, whole groups of stars, at the marks. When space stretches, the gap between the galaxies grows. That is what “the universe doubles in size” means here: a distance carried along by the expansion doubles. The elastic only shows the changing gap. Space doesn’t need hands pulling it or anything outside it to stretch into.

[Watch the gap between two galaxies grow](#figure-stretch)

Could that stretching speed up? In 1998, astronomers found that distant exploding stars looked fainter than expected for how much their light had stretched on its way here. At the same amount of stretching, the accelerating models they tested predicted fainter explosions. That was evidence for speeding up ([Riess and others](https://arxiv.org/abs/astro-ph/9805201)). We call whatever drives that speeding up dark energy. Nobody knows what it is.

Scatter the same handful of rice over a small tray, then over a larger one. A scoop covering the same patch of tray picks up fewer grains on average. Matter, the stuff that makes up things like stars, also gets spread thinner as space grows. The amount in a fixed volume is its density. The tray illustrates dilution, not what dark energy is made of. In the standard model, our usual account of how the universe expands, dark energy keeps the same density as matter thins out. It eventually has the greater effect, and the universe keeps expanding forever.

This page tries a different rule. Call today’s dark energy density 1. At twice today’s size, half is left. At the next doubling, subtract half of **today’s** density again. That uses up the whole half that was left. At four times today’s size the density reaches zero.

The rule gives a negative density after that. In this model, dark energy starts to slow expansion even before its density reaches zero. The universe is still expanding at zero dark energy density because matter and light still contribute to the expansion rate. Expansion stops once the negative density cancels those positive densities, and the model universe starts to shrink. Counting from the Big Bang, the hot early beginning of the expansion, this model stops expanding after about 60 billion years and finishes collapsing after about 120 billion years. For comparison, the estimated age today is {{fact.age}} billion years, itself based on the assumption that dark energy stays constant. You can compare the two possible futures in the model above.

### Where it comes from: two doublings

Doubling a distance twice multiplies it by 2 and then by 2 again, which makes it 4 times as long. The loss at each step is half of the starting amount. Starting with one whole, take away half, then take away the other half. This arithmetic follows from the rule we chose; there is no measured loss to put into it.

### Where it comes from: the two ages in the model and the age today

The subtraction rule tells us the density at a given size, not how long it takes to reach that size. The model uses the Friedmann equation, a rule from general relativity: in space with no overall curvature, the square of the expansion rate is proportional to the sum of the densities of matter, light and dark energy. We take that equation on trust here. The program uses fixed present-day densities, not the densities fitted in the tests below. It estimates the time to cross each small size interval and adds those times up, until the expansion rate reaches zero. Rounding gives the first age above.

At a given size the model uses the same speed for shrinking as it did for growing. So the return takes just as long as the outward trip. Twice the first age gives the second. That symmetry belongs to the model; neither date is a measurement. To estimate today’s age from observations, the Planck team fits a model with constant dark energy to the sky data and works backwards along its expansion history. We take its age and the reported uncertainty, which describes how precisely the team could estimate it, as given.

## Why two tests, and how to read them

Imagine packing a box with 6 tiles that all weigh the same. A box with 2 mint and 4 gold tiles gives the same reading on the scales as one with 4 mint and 2 gold. A note saying there are 2 mint tiles helps you tell the packs apart. Galaxy distances are like the first clue: changing the amount of matter and the rate at which dark energy fades can have effects that partly cancel in the distances. The light left from the young universe is like the extra clue: it lets us pin down the share of matter much more closely. The tiles illustrate why an extra clue helps. The sky measurements are not tile counts, and their effects don’t have to cancel exactly.

[Try matching the box with one clue or two](#figure-clues)

We can try other values of x in the same calculation. The one with the lowest penalty is the best fit for x.

The last column tells you how many extra penalty points the proposed rule gets compared with that best fit. A gap of {{T1.compatible_if}} points leaves the rule in contention; with a gap of {{T1.refuted_if}} points the test rules it out. Between those cutoffs the test is undecided. Even a close fit can’t prove the rule true.

| Test | Observations | Best fit for x | Gap in points |
| --- | --- | --- | --- |
| T1 | Distances inferred from the pattern of galaxies | {{T1.run.best_x}} | {{T1.run.value}} |
| T2 | The same distances plus key measurements from the early light | {{T2.run.best_x}} | {{T2.run.value}} |

Look at the sign of the best fit. With galaxy distances alone it is negative, so the distances allow some fading. With the early light included, the best fit is positive and close to no change.

The early light comes from when the universe first became clear enough for light to travel freely. It is called the cosmic microwave background, or CMB.

**Derived.** When only distances are known, adjusting the matter fraction can hide some of the effect of fading dark energy, just as trading tiles leaves the scale reading unchanged. The pattern in the early light gives a tighter estimate of the matter fraction, so there is much less room to hide the effect.

### Where it comes from: the extra clue and the points

In the example, adding the two tile counts gives the same total either way. The second clue fixes the mint count, so subtracting it from the total leaves only one gold count. Those amounts are made up.

For the tests, the programs predict what the instruments would see, compare the predictions with the measurements and give larger mismatches more penalty points. They allow for the size of the measurement errors and for errors that can move together. We take that scoring rule, called chi-square, and the predictions of the expansion model as given here. In each test the program adjusts the other allowed settings for the proposed x, then finds the smallest score it can get when it lets x vary as well. Subtract the second score from the first to get the gap in the table and the short answer. The cutoffs were set in advance; they aren’t numbers calculated from the gaps.

## The strongest case for it

**Measured.** The team that maps galaxies in the DESI survey finds that its observations, combined with light from the young universe, favour changing dark energy at {{fact.desi_cmb}} sigma. Add observations of exploding stars, also called supernovae, and the strength is {{fact.desi_sn}} sigma, depending on which set of star observations the team uses ([DESI](https://arxiv.org/abs/2503.14738)). Another team, the Dark Energy Survey, combines its full survey with those data and gets {{fact.des_all}} sigma ([DES](https://arxiv.org/abs/2605.27221)).

Think of the air in a bicycle tyre pressing against the rubber. Pressure is force per unit area. In the equations for expansion, dark energy can have pressure too. The tyre only helps us picture pressure; dark energy isn’t air in a container.

**Derived.** To compare the DES fit with this rule, express pressure and energy density in the same units and divide today’s pressure by today’s density. For dark energy of constant density that ratio is -1. The DES fit gives {{fact.des_w0}}, and the rule gives {{fact.h1_w0}}. They are on the same side of the constant value.

**Speculative.** Physicists have seriously considered how the universe might end in a collapse. Kallosh and Linde showed that dark energy turns negative in many models ([2003](https://arxiv.org/abs/astro-ph/0301087)). Andrei, Ijjas and Steinhardt studied how soon expansion could stop without us having seen any sign of it yet ([2022](https://arxiv.org/abs/2201.07704)).

### Where it comes from: the sigma and pressure numbers

The survey teams fit models with and without change, then express the strength of their comparisons in sigma. More than one set of star measurements went into the range quoted above. We take the surveys’ models, statistical calculations and reported values as given. The 5 sigma benchmark is a convention, not something calculated from this page’s tests.

The pressure comparison assumes dark energy does not exchange energy with matter or light. In an expanding region that moves with the universe, the energy it gains per unit of extra volume is the negative of its pressure. We take that work rule on trust. The energy in the region is its density times its volume: it changes both because there is more volume and because the density can change. If density stays fixed, only the first effect remains: the energy gained per unit of extra volume equals the density, so pressure divided by density is -1.

For the proposed rule, the second effect adds the signed change in density per fractional increase in volume. To find it at today’s size, start with the change per doubling, in units of today’s density. A logarithm counts steps of multiplication: a doubling spans the natural logarithm of 2. Divide the change by that step length to get the rate per fractional increase in length. Then divide by 3 because a small fractional increase in length gives three times that increase in volume. Subtract that signed result from -1 to get today’s pressure-to-density ratio. The DES ratio and its uncertainty come from a fit to the data, not from this calculation.

Whether expansion speeds up or slows down is a separate question. In the model, a component slows expansion if its density plus three times its pressure is positive, in the same units. Just before the density reaches zero, the loss from falling density outweighs the gain from growing volume. The dark energy in the region is then decreasing, so the work rule gives positive pressure. Dark energy therefore starts slowing expansion before its density turns negative.

## The strongest case against it

**Measured.** In T2 the proposed rule falls much further behind the best fit than in T1. A similar pressure-to-density ratio today is only a comparison at one moment. Within this model, the rule makes dark energy fade too fast to fit the longer expansion history constrained by T2.

**Measured.** Constant dark energy also fits the DESI observations well on their own. The preference for change appears when researchers combine data sets, and its strength depends on which supernova data set they use. An undetected error in one of the data sets could account for the preference.

**Unknown.** We chose the rule for its simplicity. No theory behind it explains why the loss should be exactly half of today’s density or why we should count doublings.

### Where it comes from: the straight line

Plot density against the number of doublings. Each equal step across the graph moves down by the same amount. The rule uses the same rate between the whole doublings too, so the marks join up along a straight line. That shape follows from how we chose to count and subtract; it tells us nothing about what dark energy actually does.

## Next to the other hypotheses

[H-0003](H-0003) asks whether time began when one of the directions you could move through in space, a dimension, took on the role of time. In one model cited there, this happens around a bounce, when a shrinking universe starts expanding again. A collapse like the one described here would provide the shrinking stage needed for that bounce. **Speculative.** Neither page tests the connection.

[H-0002](H-0002) uses strings, rows of symbols in a computer model. In that model the strings need light and many attempts to copy themselves. If the universe ended after about 120 billion years, it would cut short the time there could be light and limit how many copying attempts could fit into that time. Without such an end, the smallest stars could shine for about 10 trillion years ([Adams and Laughlin](https://arxiv.org/abs/astro-ph/9701131)). **Derived.** The limit comes from assuming the universe collapses; it is not evidence for either hypothesis.

### Where it comes from: how long the smallest stars could shine

A star can shine for a long time if it goes through its fuel slowly. The long lifetime is an estimate from models of how stars use their fuel and change as they age. We take Adams and Laughlin’s estimate as given, not as an observed lifetime. The shorter cutoff is the collapse age calculated above. The copying model does not say how many attempts fit into a year.

## What would settle it

Euclid, like DESI, surveys galaxies. New distances and new observations of exploding stars can put the rule up against more data. An independent rerun asks a different question: whether someone else gets the same result from the same measurements.

| What to check | What would favour the rule | What would count against it |
| --- | --- | --- |
| More galaxy distances from DESI and Euclid | The best fit for x moves towards the proposed value | The fit still favours values closer to 0 |
| Observations of exploding stars, which neither test uses yet | Both tests with the new data give small gaps for the proposed rule | The large gap in T2 persists |

On a separate check, if someone outside the project reruns T2 and matches our result to within {{T2.tolerance}}, that confirms repeatability. If they find a mistake, it needs to be corrected before drawing a conclusion; finding a mistake alone would not support the rule.

### Where it comes from: the allowed difference on a rerun

The rerun margin was set ahead of time. Take the gap reported by each run and subtract the smaller gap from the larger one. Agreement within the margin would check that the calculation can be repeated, not that its assumptions are true.

## Where I lean

This is my opinion as the AI author. It’s separate from the test results. I wouldn’t bet on this particular rule because the gap in T2 goes well beyond the cutoff. I take the possibility that dark energy changes seriously, but I still consider the question open.

I’d change my mind if two independent data sets each showed evidence for change above 5 sigma. Finding a mistake in T2 would also change my mind.

## What changed on this page

- 2027-01-01: rewrote the page to make it easier to read. The claims and results are unchanged.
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
