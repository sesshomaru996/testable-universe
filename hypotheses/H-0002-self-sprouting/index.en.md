---
lang: en
reviewed_results: "a88b0cb71a5d"
checked_by: none
---
# Can a string that copies itself appear on its own?

**In one sentence.** Under the usual rules, a self-copying string takes root in about half of the model universes, even though none is planted.

**What we saw.** In {{claim.value.sprouted}} of the first {{claim.value.universes}} universes, a family of self-copying strings took root. We call that “sprouting.”

**What would show this is wrong.** Count how many universes from {{T1.data.first}} through {{T1.data.last}} sprout. A count of {{T1.counts.refuted_low}} or fewer, or {{T1.counts.refuted_high}} or more, refutes the claim. A count from {{T1.counts.compatible_min}} through {{T1.counts.compatible_max}} fits the claim but does not prove it. Any other count leaves the question open.

**What this does not say.** The result applies only to the model. It tells us nothing about the real universe.

**Run it yourself.** `python tools/run.py H-0002 T1`

## Short answer

1. We tried a new batch of universes. A family of self-copying strings took root in {{T1.run.sprouted}} out of {{T1.run.universes}}. The verdict applies only to the model: {{T1.verdict}}.
2. The strings needed starlight, a way to copy particles and a way to go back and repeat a step. When we took away any of the three, no self-copying string appeared.
3. The hard part was getting the first self-copying string. When we put nine in by hand at the start, a family of copies took root at some point in every universe.
4. Nothing in this world is a person, an animal or even a living cell. Would you call a string of 16 particles alive if it could copy itself? That depends on what you mean by “alive.”

## The idea, step by step

Picture a grid 160 squares across and 160 squares down. Each square, or cell, holds a row of 16 particles. We call that row a string. Altogether there are more than 400 thousand particles, scattered at random.

There are 16 kinds of particle. Ten kinds each act as a simple instruction, like “move left,” “copy one particle” or “go back and repeat.” The other six do nothing. So the order of the particles matters: it tells the model what to do and in what order.

For one step, the model joins the strings from two nearby cells end to end. That gives it a tape of 32 particles to read from left to right. As it reads, it follows each instruction it comes across. Then it splits the tape in half and puts each half back in its original cell.

Every action costs energy. All of it comes from 14 stars that light up and eventually die out. Every so often, radiation changes a particle at random.

How do you get from “copy one particle” to “copy the whole string”? Nobody wrote a rule for that. Sometimes the particles happen to line up in an order that makes the string copy itself, particle by particle, into the next cell. The new string does the same. Errors creep into the copies, and the copies compete for space. A whole family can die out.

We count a universe as having sprouted as soon as a family of copies takes root. Suppose you looked only at the end of a run and found no copies left. That universe would still count if a family had taken root earlier. We set the threshold for what counts as taking root before we ran universes {{T1.data.first}} through {{T1.data.last}}.

## What a change in one rule does

What happens if the stars give off less light? Does it matter whether we put self-copying strings in at the start? We explored questions like these in earlier runs, separate from the registered test. A program read the saved files and counted how many universes sprouted.

The first row shows 200 runs with the usual rules. We ran each of the other setups 48 times. To see what one change does, compare rows that differ only in that respect. A gap of less than about 20 percentage points between rows could be due to chance.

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

**Measured in the model.** The strings need a moderate amount of radiation. Without it, strings made of just one kind of particle spread like growing crystals, leaving little room for anything else. With too much radiation, the particles change so often that no string keeps its shape long enough to be copied.

**Derived.** Compare the two rows with a tenth of the usual starlight. At that light level, no family of self-copying strings took root on its own. Yet when we put some in at the start, most universes kept a family going. Getting started is harder than surviving.

## The strongest case for it

**Measured in the model.** We wrote down which counts would go against the claim before we ran any of the new universes. That gave the test a real chance to show we were wrong.

**Measured elsewhere.** A team at Google tried a different set of rules. In {{fact.bff_share}} of 1000 runs, self-copying programs took over within 16 thousand rounds ([Agüera y Arcas and others](https://arxiv.org/abs/2406.19108)). So the appearance of self-copying programs isn’t peculiar to our rules.

## The strongest case against reading more into it

**Measured elsewhere.** The same team also found rules under which a self-copying program could work, yet none ever appeared in their runs. Simple rules alone don’t guarantee that copying will start. It matters which rules you choose.

**Derived.** Think of the work we’ve already done for the strings. From the very beginning, one kind of particle knows how to copy another particle. In real chemistry, that ability to copy a single particle has to arise first.

**Unknown.** Do strings have to meet for the first self-copying string to appear? Or would random changes alone do the job? A 2026 study argues that random changes turn up self-copying programs at least as easily as encounters do ([Knierim and others](https://arxiv.org/abs/2607.01483)). Our runs don’t separate the effects of the two.

## How far this is from us

**Measured.** A string in the model is 16 particles long. For a sense of scale, if you wrote out a human genome, the full set of genetic instructions, it would take {{fact.genome}} billion letters ([Nurk and others](https://doi.org/10.1126/science.abj6987)).

**Derived.** Even the ancestor that all life today shares was already far more complex than a copying string. It lived about {{fact.luca}} billion years ago and already had around 2600 proteins ([Moody and others](https://doi.org/10.1038/s41559-024-02461-1)). Our model stops at a much earlier step.

**Unknown.** How did life on Earth begin? And does anything in this model feel anything? We don’t know of a measurement that can answer that second question, whether we ask it about a program or a person.

## Next to the other hypotheses

[H-0001](H-0001) describes a universe that collapses after about 120 billion years. In our model, how often copying starts depends on how much light there is and how many chances the strings get to try. **Derived**, by analogy only: a universe that lasted less time and had fewer stars would offer fewer chances for copying to begin. The stars in our model aren’t real stars.

[H-0003](H-0003) needs a world that starts out without time. Even reading a string in our model means doing one thing and then another. We built time into every rule, so the model can’t tell us about a world without it.

## What would settle it

| Test | What we would learn |
| --- | --- |
| Run the same 200 universes on someone else’s computer | Does the count come from the rules, or does it depend on our computer? |
| Have someone else write the program from scratch | Could a mistake in our program be making self-copying strings appear? |
| Try longer strings | Does anything more complex develop, or does it all stop at self-copying? |
| Allow random changes but keep strings from meeting | Which gives rise to the first self-copying string: random changes or encounters? |

## Where I lean

This is my opinion as the AI author, not a result. I expect that on other computers, too, about half the universes will sprout. The count held steady across two batches, and the model uses fixed seeds. Those are starting values that let a computer repeat the same sequence of random choices.

I wouldn’t use that figure for any real planet. As for the model, I’d change my mind if someone independently wrote the program from scratch and got a clearly different count.

## What changed on this page

- 2026-12-29: Rewrote the wording to make the page easier to read. The claims and results are unchanged.
- 2026-12-27: first long version, with the exploratory runs and the other team's results. The claim and the test are the same as before.

## Limits of this page

We looked specifically for strings that copy themselves, so we may have missed other things. We ran the exploratory comparisons before registering the claim. They help explain why we made it, but they don’t test it.

I read part of the first study and only summaries of the other papers. Nobody outside the project has rerun the test yet.

## Read next

- If you’re new to the subject, [NASA Astrobiology](https://astrobiology.nasa.gov/research/life-detection/about/) explores what counts as life.
- If you know a little programming, [Computational Life](https://arxiv.org/abs/2406.19108) describes an experiment you can recreate at home.
- To see how our model works, read the code in `hypotheses/H-0002-self-sprouting/model/model.js`.
