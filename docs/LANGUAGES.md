# Languages: structure, rules and API

Rule F in RULES.md, spelled out. `tools/translations.py` is the reference: the pull request route and the API route both call `check_submission()`.

## Where things live

| Piece | File | Who changes it |
| --- | --- | --- |
| Is a language open, who keeps it | `languages/<code>.yml` | Owner, after someone offers |
| Buttons and labels | `i18n/<code>/ui.json` | Anyone, checked by the keeper |
| Topics and the start page | `catalogue/catalogue.yml` | Owner; one line per language |
| A hypothesis page | `hypotheses/<id>/index.<code>.md` | Anyone, checked by the keeper |
| Rules | `RULES.<code>.md` | Keeper |

Codes follow BCP 47: `en`, `vi`, `pt-BR`. English is the text that is judged. Numbers, names of data and conditions live in `hypothesis.yml`; pages call them as `{{T1.refuted_if}}`.

Use {{fact.age}} for a checked value in knowledge/facts.yml, {{T1.run.value}} for the newest valid result of this version and {{T1.verdict}} for its label in words. Keep these calls unchanged. Fact and run values use the language's decimal mark (default "."). The review stamp is outside the translated text and its fingerprint.

## What a translation carries

`source_hash` is the fingerprint of the English text it was made from. When the English text changes, the page shows "The original has changed since this translation was made" by itself.

| State | Meaning | Shown as |
| --- | --- | --- |
| missing | No page | English text with a notice |
| outdated | English has changed since | Translation with a notice |
| unchecked | Nobody who reads both has read it | "Translated by AI, checked by nobody yet" |
| checked | A named person has | "Checked by ..." |

## Route 1: pull request

1. `python tools/translations.py status` shows what is missing.
2. Write `index.<code>.md` from `templates/index.vi.md`.
3. `python tools/translations.py stamp <code> <id>`, then `python tools/translations.py check`.
4. Open the pull request. The machine repeats step 3.

## Route 2: API

Reading needs no key. The files are made by `python tools/translations.py api OUT_DIR` each time the site is built, so they cost nothing and can't go down on their own.

| Read | Gives |
| --- | --- |
| `/api/v1/knowledge.json` | Checked facts, uses, typed links and page mentions in both directions |
| `/api/v1/index.json` | Project, languages, topics, every hypothesis with its labels |
| `/api/v1/hypotheses/H-0001.json` | Conditions, verdicts and text in every language |
| `/api/v1/translate/vi.json` | For each piece: state, English text and `source_hash` |

Writing is `POST /v1/translations` on the intake service with `templates/translation.json`. It exists from phase 2. A translator's tool, with or without an AI, does this:

1. Read `/api/v1/translate/<code>.json` and pick an item that is missing or outdated.
2. Translate `source`. Keep every `{{...}}`, link, command, heading and bold label.
3. Send it back with the same `source_hash`.
4. The answer is `accepted for review`, or a list of what to fix. The keeper reads it, then it goes public.

An older `source_hash` is refused, so nobody overwrites a page with a translation of yesterday's text.

## Opening a language

1. Someone offers to keep it and says that they read both languages.
2. The owner adds `languages/<code>.yml`.
3. Translate in this order: `ui.json`, the start page, the one-sentence summary of each hypothesis, the rules.
4. Six months without a keeper: the language becomes read-only and says so.

## The owner's own pages

The owner's AI writes English and Vietnamese in the same change. The owner reads the Vietnamese page and puts their name in `checked_by` only after reading both.
