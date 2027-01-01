# How a hypothesis page is written

A page serves two readers. A scientist wants to check the claim. Everyone else wants to understand something they did not know yesterday. So a page is an article, not a form: it explains in plain words first and shows every number behind the answer. The same holds for the reader articles in `site/src/text/`.

## Order of the work

1. **Someone states an idea.** The owner or a contributor, in their own words.
2. **Read what is already here.** `knowledge/INDEX.md` lists every hypothesis with its verdicts, links, facts and open questions, and the ideas that are waiting. Decide for each neighbour: does it support, contradict or reuse this idea, or does it have nothing to do with it?
3. **Research.** Open the sources. A number goes into `knowledge/facts.yml` only after someone opened its source and compared it.
4. **Write the wrong-condition, register, then run.** Rules A1 and B. Skip this step only when nothing can be measured yet, and say so.
5. **Write the page** from `templates/index.en.md`, English and Vietnamese in the same change.
   **Add its illustration** in the same change (see "Figures").
6. **After every new run,** read the page again. Numbers and labels refresh by themselves. The explanation does not.

## How it should sound

The reader has lower secondary school maths and no background in the subject. The relativity article (`site/src/text/relativity.*.md`) is the model the owner approved on 2027-01-01; copy its shape.

- **Open with "In one minute"** (Vietnamese "Đọc trong một phút."): the whole page in everyday words.
- **Idea first, number next, symbol last.** No symbol or formula appears in the main text before the reader has seen what it means with numbers. A term is explained before it is used.
- **Every formula says where it comes from,** in a `### Where it comes from: …` block (`### Từ đâu ra: …`). The site folds it until the next heading or a line `---`. The main text must read complete with every block folded. Say honestly which step is taken on trust and what cannot be shown simply.
- **Put the picture where the text needs it,** not only at the top (see "Figures").

A page explains. It reads like a patient person telling a curious friend, not like a report or a filled-in form. Explaining better never means saying less: detail stays.

- **Start from something the reader can picture** or a question they might ask, then name the thing. A term is explained in plain words where it first appears.
- **Say why, not only what.** Each step follows from the one before: because, so, which means. After a result or a number, say what it means for the question.
- **Prose first.** Use a list or a table only for things that really are a list or a comparison. A numbered "Short answer" is fine, with each point a full thought.
- **One idea to a paragraph.** Sentences of ordinary length, mixed. Active voice, a named actor, concrete verbs.
- **Use an example or an analogy** where an idea is abstract, and say where the analogy stops holding.
- **No machine habits:** no slogans, no "it is not X, it is Y" for effect, no run of same-shaped sentences or paragraph endings, no announcing what comes next, no stacked hedges. Each doubt is said once, where it belongs.
- **Vietnamese is written as Vietnamese,** not translated word by word: natural word order, everyday words, a subject in the sentence ("ta", "bạn", "người ta"), the English term in brackets once if it helps.
- **Plain is not loose.** The strength of a statement, its label (Measured, Derived, Speculative, Unknown), its source and its numbers stay exactly as strong as before. An analogy is never evidence.

**When rewriting a registered page,** leave the "In one sentence" and "What would show this is wrong" paragraphs word for word in both languages: they are what the owner approved.

Before committing, read the page aloud, or imagine doing so. Rewrite any sentence you would not say to a person.

## Figures

Every hypothesis page and every reader article has an interactive model or simulation that helps the reader picture the idea and follow the explanation. A new page is not finished without one.

- One main file per page, `site/src/figures/<article-slug or H-id>.js`, English and Vietnamese. Extra figures are `<page>.<name>.js`.
- A paragraph holding only `[short text](#figure-<name>)` places that figure there; `#figure-main` places the page's main file, which otherwise sits at the top. Same markers in both languages.
- `loop: true` makes a figure run by itself. It must read well on a 360 px phone: labels at least 13 px, no overlap, drawn objects rather than bare bars. Copy the shape of `faster-than-light.js`; `site/src/Figure.astro` supplies the frame, the Start, Stop and Reset buttons and the sandbox. H-0001 and H-0002 have their own components.
- Show the page's main idea, with the page's own examples and numbers. Give the reader something to change.
- Say under "what is real" and "what is a toy" which parts follow physics or a measurement and which were put in by hand. A figure is never evidence, and it states no result or verdict.
- `check()` asserts something real about the model. `npm test` in `site/` fails if a page has no figure or a figure breaks.

## What a page holds

| Heading | What it answers |
| --- | --- |
| The opening paragraphs | One sentence, what would show it wrong, what it does not say, the command |
| Short answer | Three to five numbered points that stand on their own |
| The idea, step by step | For someone without background: what the words mean, then how the idea works |
| Free headings | Tests, tables, the strongest case for it and against it |
| Next to the other hypotheses | What supports, contradicts or reuses this page, with links |
| What would settle it | A measurement or a test, and what each outcome would mean |
| Where I lean | An opinion, marked as one, with what would change it |
| What changed on this page | Dated lines, newest first. Corrections of earlier wording too |
| Limits of this page | What was read only in summary, what nobody has checked |
| Read next | Three steps: no background, school physics, university physics |

Between 1000 and 3000 English words is usual, 6000 is the limit.

## Four labels for a statement

- **Measured.** Someone measured it. In a model: counted in recorded runs, and the text says "in the model".
- **Derived.** Follows from a tested theory or from a calculation, and depends on its assumptions.
- **Speculative.** A serious idea without a measurement of its own.
- **Unknown.** Nobody knows.

These labels belong to statements in the text. The verdict of a test is something else: only `tools/check.py` computes it.

## Numbers

| Number | Where it lives | How a page calls it |
| --- | --- | --- |
| Part of the claim or the test | `hypothesis.yml` | `{{T1.refuted_if}}` |
| Result of a run | `results/`, written by `tools/run.py` | `{{T1.run.value}}`, `{{T1.verdict}}` |
| From a paper, or counted in recorded runs | `knowledge/facts.yml`, with its source | `{{fact.age}}` |

Whole numbers that are part of the story may be typed. Decimals may not. Never write "refuted" or "compatible" as the result of a test: call the verdict.

## When results differ

Bad and conflicting results stay (rule A2). When a run gives another number:

1. The number, the label and a notice about disagreement appear on the page at the next build.
2. The page says that its explanation may lag behind, until somebody has read it again.
3. Someone rewrites what is no longer true, adds a dated line under "What changed on this page", and runs `python tools/knowledge.py reviewed H-0001`.
4. If the claim or the test itself has to change, that is a new version. The old one stays readable.

## Referring to other hypotheses

In the text: `[H-0001](H-0001)`, with one sentence on what follows from it. When the connection carries weight, add a typed link in `hypothesis.yml` (rule G), because then a change over there raises a flag here. A page may use another page's result only with its label: a refuted claim is not a building block, and a result about a model says nothing about the universe.

`python tools/knowledge.py todo` lists neighbours that a page does not mention yet.
