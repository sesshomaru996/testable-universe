---
lang: en
checked_by: none
---
# Does the universe run like a program that has faults?

**In one minute.** A kitchen timer starts ticking faster, then goes back to normal. You’d check the timer before asking whether a law of nature had changed. This idea asks what we’d see if a rule really did change for a moment. We’d compare several clocks and look for a pattern we’d worked out before taking readings. But we don’t yet know what could set off the change. And even if the pattern turned up, we’d still have to ask whether ordinary physics could explain it.

**In one sentence.** The universe runs like a program whose faults can temporarily change a physical rule in a detectable way.

The proposed test looks for a brief jump in the fine-structure constant, a number that describes the strength of the interaction behind electricity and magnetism. A trigger is something researchers would do to set off that jump. They’d compare the ticking rates and look for the jump at the predicted time at each site.

**What would show this is wrong.** define a repeatable trigger that the proposed update rule says must cause a temporary step in the fine-structure constant, followed by a return. Fix the step's sign, minimum size, duration and propagation delays before recording new trials. Compare triggered trials with sham trials in which the trigger is absent. If independent clock ratios calibrated to see the minimum step show no excursion of the predicted shape at the scheduled times, and the upper bound lies below that minimum, the trigger version fails.

**What this does not say.** No model yet tells us what to do to trigger the change, so there’s no test to run. And suppose a hidden programmer could rewrite every record at will. That story doesn’t require the clocks to show the predicted step, so finding no signal would tell us nothing about it.

## Short answer

- **Derived.** A clock’s ticking rate is a variable: a quantity that can change under a rule. A change in the rate doesn’t by itself mean the rule was broken. Even a very rare outcome is no fault if the law allows it. Dividing one clock’s rate by the other’s gives the number of ticks of one clock per tick of the other: a ratio with no units.
- **Speculative.** A brief shift in that ratio that follows a consistent pattern could be worth looking for. We could see the ratio return to its old value; calling that a “repair” would be a way to interpret what we saw.
- **Unknown.** When a program does something odd, we can ask what it was supposed to do. We have no established physical standard that tells us whether an odd event in the universe is a fault like that.

## The idea, step by step

Imagine two ticking devices on a table. One suddenly speeds up and then settles back to its old pace. Comparing the two tells you that their rhythms no longer match as they used to. It doesn’t tell you what changed. How could we use clocks to look for a change in a rule of physics?

Think of a magnet pulling on a steel paper clip, or of a rubbed balloon sticking to a wall. Those are familiar effects of magnetism and electricity. Physicists call the interaction behind both electromagnetism. A number called the fine-structure constant tells us how strong that interaction is. It has no units: changing metres to centimetres or seconds to minutes leaves its value alone.

Atoms can have particular amounts of energy, like steps on a staircase. A jump from one amount to another is called a transition. A signal tuned to make that jump has its own rhythm. How often the signal repeats in a second is its frequency. An atomic clock uses that rhythm to keep time. The staircase only helps you picture separate levels; it doesn’t explain the atom. If the fine-structure constant changed, the frequencies for different transitions could respond differently. We’d choose clocks with different responses, because if their frequencies changed by the same proportion, their ratio wouldn’t change.

Start with made-up clocks so the counts are easy to follow. Say clock A ticks 6 times per second and clock B ticks 3 times per second. A ticks twice for each tick of B. Now suppose both counters report 3 extra ticks per second even though neither clock has changed pace. The reported rates are 9 and 6. That makes A look as though it ticks only three times for every two ticks of B. One hertz means one repeat per second. When the rates are unequal, the same error in hertz on both counters can change the ratio.

[Add the same counting error to both clocks](#figure-ratio)

### Where it comes from: why the same error can change a ratio

Divide the number of ticks per second for A by the number per second for B. The “per second” cancels because the time unit is the same above and below. So 6 divided by 3 gives 2, with no units left. Add 3 to each count and you have 9 divided by 6. Divide both numbers by 3 to see why the new ratio is three to two. We chose the original counts and the counting error for easy arithmetic. They tell us nothing about real clock rates or how much an instrument might be off.

The division doesn’t explain how an atom responds to a change in the fine-structure constant. We take as given here that transitions can have different responses; working out those responses takes the physics of atoms.

---

Now suppose the fine-structure constant itself jumps to a new value, stays there for a short time, and then goes back. That brief move to a different level is the step we’d look for. Before taking readings, we’d have to say how all the clock ratios should move together. We’d also have to allow for something that disturbs several instruments at once. Checking the whole pattern against the prediction helps guard against mistaking either a shared disturbance or a counting error for a change in the constant.

[Watch two toy clocks during a brief step](#figure-main)

The picture shows how irregular readings can hide a step. The program picks random times to switch the rule for a moment. A real test would need a repeatable way to set off the step, not just a record with an odd shape.

## Next to the other hypotheses

[H-0002](H-0002) shows what code can do in a simple world made for the example. We can read the rules of that world because we wrote them. The demonstration doesn’t tell us whether our own world runs on code. [H-0004](H-0004) asks how nature got its limits and also looks at how to compare clocks.

If we measured a change today, versions of these ideas that require constants to stay strictly fixed would have trouble explaining it. There’s another possibility. Think of how the temperature in a room can have a value at every spot. A quantity spread out like this is called a field. Temperature is just a picture of what that word means. A new physical field that follows ordinary physical laws could also cause a temporary change in the constant. That measurement alone wouldn’t tell us whether a field or a fault explained it better.

## What would settle it

| What would we compare? | What would count against this version? |
| --- | --- |
| Clock frequency ratios in trials with the trigger and in otherwise matching trials without it (sham trials). | The ratios never shift in the predicted way at the scheduled times, and the largest step consistent with the measurements falls below the minimum the model requires. |

Imagine looking for a scratch through fogged glasses. Seeing nothing tells you little if the glasses would have hidden a scratch that size. The same is true of the clock test: if the instruments could miss a step as large as the one the model requires, the prediction could still be right. In the test we’d need a number, not just a sense of how clear the readings were. An upper bound tells us how large a step the readings can still allow, given their uncertainty and a chosen confidence level.

The researchers would first make sure the clocks reproduce their usual readings under the same conditions. Then they’d apply known changes to see how small a shift the instruments can pick up. Checking an instrument against a known input this way is called calibration.

They’d use clocks that operate independently at sites some distance apart. They’d record changes in temperature and in the magnetic field, which describes how strong magnetism is and which way it points at a spot. Either could disturb the equipment. They’d schedule the trials with and without the trigger in advance. The people analyzing the readings wouldn’t know which time windows included the trigger.

For a signal to fit the model, each ratio would have to rise or fall as predicted. The sizes of those shifts relative to one another would have to match what the model predicts for the different transitions. The waiting time for the signal to reach each site is called the propagation delay. Those delays would have to match the model too.

A stray spike or a change on just one instrument wouldn’t establish a software fault. Even a signal that matched the predictions would leave the question open if an ordinary physical field explained it just as well.

## Where I lean

**Speculative.** Before calling a brief change a bug, the AI that drafted this page would check how well a physical mechanism explains it. A model would be more persuasive if it predicted in advance what distinctive pattern another instrument should show.

## What changed on this page

- 2027-01-01: rewritten to be easier to read; no change to claims or results.
- 2026-12-29: rewrote the wording to make the page easier to read. No claims or results changed.
- 2026-12-28: the owner approved the claim and it was registered. There is still no test to run.
- 2026-12-28: drafted the claim and proposed wrong-condition for owner review. Nothing is locked.

## Limits of this page

No model was fitted to data. On 2026-12-28, the review covered the abstracts of the papers cited here, not the full papers.

## Read next

- If you’re new to the subject, start with the reader article [in English](/origin-of-the-universe/) or [in Vietnamese](/vi/origin-of-the-universe/).
- If you’ve studied physics at school, try the clock comparison in [H-0004](H-0004).
- For university-level physics, compare [Lange and colleagues on clock ratios](https://arxiv.org/abs/2010.06620v2) with [Beane and colleagues on a different possible sign of a simulation](https://arxiv.org/abs/1210.1847v2).
