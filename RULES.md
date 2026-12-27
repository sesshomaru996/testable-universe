# Rules, version 1.1.0

A. Five fixed points
1. The condition that would show a hypothesis wrong is written and locked
   before the test is run.
2. Failed, refuted and void results stay on the page, as visible as successes.
3. A model that runs shows where its own rules lead. By itself it says nothing
   about the real universe.
4. Votes order the work. They never set a label, a verdict or a rule.
5. A named person answers for every contribution, whatever AI was used.

B. Stages
draft       text and numbers may change freely
registered  claim, tests and wrong-conditions are locked; a change makes a new version
closed      no open tests, or withdrawn by the author with a reason

C. Labels are computed by tools/check.py and never typed
Model:  M0 no runs | M1 run by the author | M2 rerun by someone else
        M3 rewritten from scratch by someone else
Data, per test:  not testable yet | not run | refuted | undecided
        compatible, not proven | beats the baseline on unseen data
        void | needs rerun

D. Verdicts
1. Every test is compared with a named baseline, normally the standard model.
2. A sanity check comes first: the model must recover a published number.
   If it does not, the test is void.
3. Default for one number under test: refuted at 9 or more chi-square points
   worse than the best fit, compatible below 4, undecided in between.
   Other thresholds are allowed if written before the run.
4. "Beats the baseline" needs data nobody involved had seen at registration.

E. Reruns
1. One command, python tools/run.py <hypothesis> <test>, writes one result file.
2. Random numbers come from a recorded seed. No system clock.
3. Results are compared within the stated tolerance, not digit by digit.
4. A rerun by the author, or by the same AI working for the author, stays M1.

F. Languages
1. Numbers live only in hypothesis.yml. Pages call them, never retype them.
2. Order of authority: hypothesis.yml, then English, then translations.
3. Each translation carries the fingerprint of the English text it was made from.
4. AI may translate. A page nobody checked says so.
5. A language opens when one person agrees to keep it, and becomes read-only
   after six months without a keeper.
6. A translation arrives as a pull request or through the API. Both go through
   the same check, tools/translations.py, and then to the language's keeper.
7. A translation keeps every number call, link, command, heading and bold label
   of the English text, and adds none.
8. "Checked" means that a person who reads both languages has read both texts.
   An AI can't be that person.

G. Links
1. Types: cites, extends, uses_model_of, corrects, disputes, competes_with,
   supersedes. A link names the version and the part it points to.
2. An accepted correction makes a new version of the corrected hypothesis.
   Its tests need a rerun, and everything that extends it or uses its model
   is flagged "base changed".
3. Nobody accepts a correction to their own work, or their own correction.

H. AI
1. Say which AI did what. AI is never listed as an author.
2. The person answers three questions in their own words: which number,
   what would show it wrong, who has done this before.
3. Invented data or sources close the contribution. Three months out the
   first time, for good the second.

I. Limits, version 1.0
One open hypothesis per new contributor. Four accepted per month.
Form closes above eight waiting. Text up to 800 words, model up to 2 MB,
test up to 10 minutes. No server-side code from contributors.

J. How a submission becomes public
1. A new hypothesis is sent to a private queue, never straight to the public site.
2. Order: machine check, AI screening, a person's decision, then public.
3. The AI only sorts the queue. It can't publish, delete, set a label or approve,
   and its answer counts as untrusted text.
4. Only certain faults go back without a person looking: a missing field, a size
   limit, hidden characters, code inside text, or a question the author can answer.
5. A person reads everything else, including what the AI flagged.
6. An author who thinks the screening was wrong can ask for a person once.
7. Approval means "in the right form", not "true".
8. The first submission carries no code. Code comes later, as a pull request.

K. Changing these rules
1. 1.0.x wording, 1.x additions that change no verdict, x.0 anything that can.
2. A proposal in proposals/, open for 14 days, with a trial on three existing
   hypotheses showing which labels would change.
3. Old verdicts keep the rules version they were made under.
4. Section A changes only with the owner and one other reviewer agreeing.
