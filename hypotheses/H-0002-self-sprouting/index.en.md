---
lang: en
reviewed_results: "a88b0cb71a5d"
---
# Can a string that copies itself appear on its own?

**In one sentence.** Under the usual rules, a self-copying string takes root in about half of the model universes, even though none is planted.

**What we saw.** This happened in {{claim.value.sprouted}} of the first {{claim.value.universes}} universes.

**What would show this is wrong.** Count how many universes from {{T1.data.first}} through {{T1.data.last}} sprout. A count of {{T1.counts.refuted_low}} or fewer, or {{T1.counts.refuted_high}} or more, refutes the claim. A count from {{T1.counts.compatible_min}} through {{T1.counts.compatible_max}} fits the claim but does not prove it. Any other count leaves the question open.

**What this does not say.** The result is about the model only. It says nothing about the real universe.

**Run it yourself.** `python tools/run.py H-0002 T1`

## Short answer

1. In the fresh batch, a self-copying string took root in {{T1.run.sprouted}} of {{T1.run.universes}} universes. Label: {{T1.verdict}}, and it is about the model only.
2. Three things are needed. Without starlight, without copying or without going back to repeat a step, none appeared.
3. The hard part is the first string. When we put nine of them in by hand, every universe kept them going at some point.
4. Nothing here is a person, an animal or even a cell. Whether a copying string of 16 particles counts as alive depends on your definition.

## The idea, step by step

**The world.** A grid of 160 by 160 cells. Each cell holds a string of 16 particles, more than 400 thousand in all, scattered at random. There are 16 kinds of particle. Ten of them can do one small thing each, such as "move left", "copy one particle" or "go back and repeat". The other six do nothing.

**One step.** Two cells that are close join into a tape of 32 particles. The tape is read from left to right and each particle does its job. Then the tape splits and both halves go home. Every job costs energy, and energy comes only from 14 stars that light up and die. Now and then radiation changes one particle at random.

**What nobody wrote.** No rule says "make a string that copies itself". Yet sometimes the scattered particles line up so that the string writes a full copy of itself into the cell next door. The copy does the same. Copies carry errors, compete for room and die out.

**What we counted.** A universe counts as sprouted once such a family has taken root, even if it dies out later. The threshold was fixed before universes {{T1.data.first}} to {{T1.data.last}} were run.

## What a change in one rule does

Each row changes one thing. The first row was run 200 times, the others 48 times, so a gap below about 20 percentage points between rows can be chance. These are earlier, exploratory runs: they are not a registered test, and a machine counts them from the recorded files.

| What was changed | Universes that sprouted |
| --- | --- |
| Nothing | {{fact.s_usual}} |
| No starlight | {{fact.s_dark}} |
| A tenth of the starlight | {{fact.s_dim}} |
| Twice the starlight | {{fact.s_bright}} |
| No radiation | {{fact.s_norad}} |
| Thirty times the radiation | {{fact.s_rad30}} |
| Both ways of copying forbidden | {{fact.s_nocopy}} |
| Going back in a loop forbidden | {{fact.s_noloop}} |
| Nine copying strings sown at the start | {{fact.s_sown}} |
| Sown, with a tenth of the starlight | {{fact.s_sown_dim}} |

**Measured in the model.** Radiation has to be moderate. With none, strings of a single particle spread like crystals and leave little room. With too much, no string keeps its shape long enough to be copied.

**Derived.** Starting is harder than surviving. With a tenth of the light nothing starts by itself, but most sown universes keep a family going.

## The strongest case for it

- **Measured in the model.** The fresh universes had never been run when the limits were written, so the result could have gone against the claim.
- **Measured elsewhere.** A team at Google used a different set of rules and saw self-copying programs take over in {{fact.bff_share}} of 1000 runs within 16 thousand rounds ([Agüera y Arcas and others](https://arxiv.org/abs/2406.19108)). So this is not a quirk of our rules alone.

## The strongest case against reading more into it

- **Measured elsewhere.** The same team found a set of rules in which copying programs are possible, and none ever appeared. Simple rules are not enough; they have to be the right ones.
- **Derived.** We gave this world a big gift: a ready-made particle that copies another particle. Real chemistry has to build that first.
- **Unknown.** Do strings need to meet each other, or is random change enough? A 2026 study argues that random change finds copying programs at least as easily ([Knierim and others](https://arxiv.org/abs/2607.01483)). Our runs do not separate the two.

## How far this is from us

- **Measured.** A string here is 16 particles long. A human genome has {{fact.genome}} billion letters ([Nurk and others](https://doi.org/10.1126/science.abj6987)).
- **Derived.** All life today goes back to an ancestor that lived about {{fact.luca}} billion years ago, and it already had around 2600 proteins ([Moody and others](https://doi.org/10.1038/s41559-024-02461-1)). Our model stops at a far earlier step.
- **Unknown.** How life on Earth began, and whether anything in this model feels anything. No measurement we know of can answer the second question, for a program or for a person.

## Next to the other hypotheses

- [H-0001](H-0001) describes a universe that collapses after about 120 billion years. Here, light and the number of attempts decide how often copying starts, so a shorter life with fewer stars would leave fewer chances. **Derived**, and only by analogy: the model's stars are not real stars.
- [H-0003](H-0003) needs a world without time at the start. This model cannot speak to that. Every rule here says "first this, then that", so time is built in by hand.

## What would settle it

| Test | What we would learn |
| --- | --- |
| The same 200 universes on someone else's computer | Whether the count is a property of the rules or of our machine |
| The engine rewritten from scratch by someone else | Whether a mistake in our program makes the strings appear |
| Longer strings | Whether anything more complex follows, or whether it stays stuck at this step |
| Random change only, no meetings | Which of the two finds the first copying string |

## Where I lean

This is the AI author's opinion, not a result. I expect the count of about half to hold up on other computers, because the model uses fixed seeds and the count was stable in two batches. I would not carry the number over to any real planet. An independent rewrite that gives a clearly different count would change my mind.

## What changed on this page

- 2026-12-27: first long version, with the exploratory runs and the other team's results. The claim and the test are the same as before.

## Limits of this page

We looked for one kind of thing, strings that copy themselves, and may have missed others. The exploratory rows were run before the claim was registered, so they explain it but do not test it. I read the first study in part and the other papers only in summary. Nobody outside the project has rerun the test yet.

## Read next

- No background: the NASA page on what counts as life ([NASA Astrobiology](https://astrobiology.nasa.gov/research/life-detection/about/)).
- Some programming: [Computational Life](https://arxiv.org/abs/2406.19108), an experiment you can rebuild at home.
- The engine itself: `hypotheses/H-0002-self-sprouting/model/model.js`.
