---
lang: en
reviewed_results: "a88b0cb71a5d"
checked_by: none
---
# Can a string that copies itself appear on its own?

**In one minute.** Imagine rows of beads in a tray. Some beads act like instructions: move to another place, copy a bead, or go back and repeat. In the computer model, a row sometimes ends up in an order that lets it copy itself bead by bead. Its copies can make more copies, even when no self-copying row was put there to begin with. The test asks how often a family spreads far enough and makes enough generations of copies to take root under these rules. The answer is about this made-up world alone, not how life began.

**In one sentence.** Under the usual rules, a self-copying string takes root in about half of the model universes, even though none is planted.

**What we saw.** A string is a row of particles in a world made by a computer. When a family of copies spreads far enough, makes enough copies and reaches enough generations, we say it has taken root. We count the whole world as having “sprouted.” That happened in {{claim.value.sprouted}} of the first {{claim.value.universes}} model universes.

**What would show this is wrong.** Count how many universes from {{T1.data.first}} through {{T1.data.last}} sprout. A count of {{T1.counts.refuted_low}} or fewer, or {{T1.counts.refuted_high}} or more, refutes the claim. A count from {{T1.counts.compatible_min}} through {{T1.counts.compatible_max}} fits the claim but does not prove it. Any other count leaves the question open.

**What this does not say.** These counts are about the computer model. They tell us nothing about the real universe.

**Run it yourself.** From the main project folder, run `python tools/run.py H-0002 T1`.

## Short answer

1. In a fresh batch, a family took root in {{T1.run.sprouted}} out of {{T1.run.universes}} model universes. The verdict applies only to the model: {{T1.verdict}}.
2. We made one change at a time in earlier runs. With no starlight, with both ways to copy a particle disabled, or with the instruction to go back and repeat disabled, no family took root in those runs.
3. Getting the first self-copying string was the hard part. With the usual rules, when we put nine in by hand early in the run, a family of copies took root at some point in every universe in that batch.
4. This world contains no people, animals or even living cells. Would a row of 16 particles count as alive just because it can copy itself? That depends on what you mean by “alive.”

## The idea, step by step

Picture a tray divided into squares, 160 across and 160 down. Each square, which we call a cell, holds a string of 16 particles. At the start the computer chooses the particles at random. There are more than 400 thousand of them. Beads in a tray help you picture the layout, but these particles are pieces of a computer model, not bits of real matter.

Think of some beads as carrying little notes. One says “move left,” another “copy one particle,” another “go back and repeat.” In the model, ten of the 16 kinds of particle work like those notes, and the other six give no instruction. If you change their order, you can change what the computer does. There are two instructions for copying: one copies from the first of two marked positions into the second, and the other copies in the opposite direction.

When the computer picks two nearby cells with enough energy, it joins their strings end to end. We call this longer strip a tape. It holds 32 particles. The computer starts reading from the left and follows the instructions it finds. An instruction can send it back to repeat a section. When it stops reading, it splits the tape down the middle and returns each half to its own cell.

[Join two strings and watch one particle get copied](#figure-tape)

Each step of reading the tape costs a little energy. The computer stops if that energy runs out. All the energy comes from 14 stars in the model. They light up for a while and then die out. The model also has radiation, its name for an effect that occasionally picks a particle at random and assigns it a randomly chosen kind.

Now think about what a “copy one particle” note could do if it were followed over and over, each time at a new spot. Sometimes the particles line up by chance so that the row copies itself into a nearby cell, one particle at a time. Nobody gave the computer an instruction to copy an entire row. The new string can copy itself in turn. Copies can contain mistakes, crowd one another out or disappear altogether.

Think of a family tree: one copy can lead to another, and branches can die off. The resemblance stops there; the branches here are strings on a grid. A universe counts once if a family ever meets the requirements for taking root. If you looked only at the end and found no copies left, that universe would still count if a family had taken root earlier. We chose the requirements before running universes {{T1.data.first}} through {{T1.data.last}}.

### Where it comes from: the size of the tray and tape

Count 160 cells in each of 160 rows, then count 16 particles in each cell. Multiplying gives 409 600 particles, hence “more than 400 thousand.” The two halves of the tape each hold 16 particles, so adding them gives 32. The size of the tray and the length of a string are choices written into the model.

### Where it comes from: what the counts mean

To take root, a family has to reach at least 1 percent of the cells at the same time, make at least 200 copies in all, and reach at least 10 generations. A generation is one step further along a chain of copies. A copy need not be exact: the model can count a match in at least 14 of 16 positions, even in reverse order, but excludes very simple patterns from the copy count. These are the model’s counting rules, not a definition of life.

Half of 200 is 100. The first count was one short of that, which is why the claim says “about half.” The test scores the gap between the new count and the original count. Call the new count `k`: the rule squares the gap from 99 and divides by a fixed number, giving `{{T1.statistic}}`. At 19 away the score is still below 4; at 20 away it is just above 4. At 29 away it is still below 9; at 30 away it is just above 9. That gives the cutoffs in the opening. We take the scoring rule and its limits from the registered test. They were chosen before the new runs, not discovered in them.

## What a change in one rule does

What if the stars shine less brightly? What if we give a family a head start by placing strings that already know how to copy themselves? We tried those changes and others in exploratory runs, separate from the registered test. A program counted the sprouted universes from the files saved during those earlier runs.

The first row shows 200 runs with the usual rules. Each other setup had 48 runs. Read each entry as the number that sprouted out of the number tried. To see what one change does, compare rows that differ only in that respect. If you turn each share into a percentage, the gap between them is measured in percentage points. For two sets of 48 runs, a gap of less than about 20 percentage points could be due to chance.

| What was changed | Universes that sprouted |
| --- | --- |
| Nothing | {{fact.s_usual}} |
| No starlight | {{fact.s_dark}} |
| A tenth of the starlight | {{fact.s_dim}} |
| Twice the starlight | {{fact.s_bright}} |
| No radiation | {{fact.s_norad}} |
| Thirty times the radiation | {{fact.s_rad30}} |
| Both ways of copying forbidden | {{fact.s_nocopy}} |
| Instruction to go back and repeat disabled | {{fact.s_noloop}} |
| Nine self-copying strings placed early in the run | {{fact.s_sown}} |
| Sown, with a tenth of the starlight | {{fact.s_sown_dim}} |

**Measured in the model.** Sprouting was less common without radiation, and no universe sprouted at thirty times the usual radiation in these runs. Without radiation, simple patterns sometimes spread over most of the grid. Think of a crystal growing by repeating the same pattern. The resemblance is in the pattern, not the chemistry. At high radiation, frequent changes can disrupt a string before it is copied.

**Derived.** Compare the rows with a tenth of the usual starlight. With nothing planted, no family took root. When we placed copying strings in the model at that light level, a family survived long enough to take root in most universes. In this comparison, getting started was harder than surviving long enough to take root.

### Where it comes from: the nine strings and the rough gap between rows

The earlier program puts a string in each square of a patch three cells across and three down, centered on the brightest cell it finds. That makes nine strings. It does this a tenth of the way into the run, giving them a head start rather than waiting for them to appear by chance.

Think of two batches of 48 coin tosses. Even with the same coin, the two shares of heads usually differ. As a rough guide, if one toss does not affect another and heads and tails are equally likely, half the square root of the total number of tosses gives a typical scale for the spread in the difference between counts. Divide by 48 to put that spread back on the scale of each batch. That is about 10 percentage points; twice that is about 20. This shortcut takes the square-root rule on trust. The model comparisons need not meet those assumptions, and this is a guide to the size of chance gaps, not a cutoff for the registered test.

## The strongest case for it

**Measured in the model.** The new count fit the claim under the cutoffs we had set before running any of the new universes. Those same cutoffs could have refuted the claim if the new count had come out much lower or higher than the first.

**Measured elsewhere.** A team at Google tried a different set of rules. Their programs were strings of instructions for the computer. In {{fact.bff_share}} of 1000 runs, self-copying programs took over within 16 thousand rounds ([Agüera y Arcas and others](https://arxiv.org/abs/2406.19108)). So our rules are not the only ones under which self-copying programs can appear.

### Where it comes from: the share in the Google model

The paper's figure gives the share of runs in which self-copying programs had taken over by that round. A percentage expresses that share on a scale from 0 to 100. We take the recorded share and the team's way of deciding what counts as taking over from their paper; we did not run their model for this page.

## The strongest case against reading more into it

**Measured elsewhere.** The same team also found rules under which a self-copying program could work, yet none appeared in their runs. A set of rules can let a working copier run without making one turn up on its own. It matters which rules you choose.

**Derived.** Our model gives the strings a shortcut: right from the start, certain kinds of particle act as instructions for copying. In real chemistry, where matter changes through interactions, the ability to make even one such copy would have to arise first.

**Unknown.** Do strings have to meet before the first one can copy itself, or can random changes alone arrange the instructions in a useful order? A 2026 study argues that random changes turn up self-copying programs at least as easily as encounters do ([Knierim and others](https://arxiv.org/abs/2607.01483)). Our runs leave the two effects mixed together.

## How far this is from us

**Measured.** A model string is 16 particles long. For a sense of scale, imagine writing out one complete set of human DNA, the material that carries genetic information. That set is called a genome. The complete human genome sequence reported by [Nurk and others](https://doi.org/10.1126/science.abj6987) takes {{fact.genome}} billion letters.

**Derived.** Trace all living things back through their ancestors and you eventually reach an ancestor they share. Even that ancestor was far more complex than a copying string. It lived about {{fact.luca}} billion years ago and already had around 2600 proteins, the molecules that do much of the work in living cells ([Moody and others](https://doi.org/10.1038/s41559-024-02461-1)). The model explores a much earlier step than anything that complex.

**Unknown.** How did life on Earth begin? And does anything in this model feel anything? We don’t know of a measurement that can answer that second question, whether we ask it about a program or a person.

### Where it comes from: the ancestor’s age and proteins

Nobody measured this ancestor directly. The researchers work backwards from evidence in life today to estimate when the ancestor lived and what it already had. Here we take their estimates from the paper’s summary; we do not repeat the reconstruction. The age and protein count depend on how the researchers make that reconstruction.

## Next to the other hypotheses

[H-0001](H-0001) describes a universe that would finish collapsing at an age of about 120 billion years, counting from the hot early phase known as the Big Bang. In our model, how often copying begins depends on the light available and how many chances strings get to try. **Derived**, by analogy only: if a universe lasted less time and also had fewer stars, it might offer fewer chances for copying to begin. Our stars are sources of energy in a program, so the analogy stops short of a prediction about real stars or real life.

[H-0003](H-0003) needs a world that starts without time. Even reading a string in our model means doing one thing and then another. The rules already assume that there is a before and an after, so the model can’t tell us about a world without time.

### Where it comes from: the time to collapse

The 120 billion years belong to the scenario on the other page. That calculation follows the expansion and collapse under its proposed rule for what drives expansion. We take the estimate from that scenario as given here. It is neither a measurement of the life span of our universe nor a time worked out from the copying strings.

## What would settle it

| Test | What we would learn |
| --- | --- |
| Run the same 200 universes on someone else’s computer | Does the count come from the rules, or does it depend on our computer? |
| Have someone else write the program from scratch | Could a mistake in our program be making self-copying strings appear? |
| Try longer strings | Does anything more complex develop, or does it all stop at self-copying? |
| Allow random changes but keep strings from meeting, then test the resulting strings for copying with fresh partners | Can random changes alone produce a string that can copy itself? |

## Where I lean

This is my opinion as the AI author, not a result. I expect about half the universes to sprout on other computers too. The two batches gave similar counts. The model also uses fixed starting values called seeds, so a computer can make the same sequence of random choices again.

I wouldn’t use that figure for any real planet. As for the model, I’d change my mind if someone independently wrote the program from scratch and got a clearly different count.

## What changed on this page

- 2027-01-01: Rewritten to be easier to read, with no change to claims or results.
- 2026-12-29: Rewrote the wording to make the page easier to read. The claims and results are unchanged.
- 2026-12-27: first long version, with the exploratory runs and the other team's results. The claim and the test are the same as before.

## Limits of this page

We looked specifically for strings that copy themselves, so we may have missed other things. We ran the exploratory comparisons before registering the claim. They help explain why we made it, but they don’t test it.

I read part of the first study and only summaries of the other papers. Nobody outside the project has rerun the test yet.

## Read next

- If you’re new to the subject, [NASA Astrobiology](https://astrobiology.nasa.gov/research/life-detection/about/) explores what counts as life.
- If you know a little programming, [Computational Life](https://arxiv.org/abs/2406.19108) describes an experiment you can recreate at home.
- To see how our model works, read the code in `hypotheses/H-0002-self-sprouting/model/model.js`.
