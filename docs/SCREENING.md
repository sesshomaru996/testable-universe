# From a submission to a public page

Rule J in RULES.md, spelled out. `tools/screen.py` holds steps 2 and 3 and runs today on one computer. The rest is built when the project opens to the public.

## The path

| Step | Who | What happens | Can end in |
| --- | --- | --- | --- |
| 1. Send | Visitor | A form on the site, or the API. Text only, no files, no code | Private queue |
| 2. Machine gate | `machine()` | Missing fields, sizes, hidden characters, HTML, packed data, too many links, a title that is already open | Back to the author with the reason |
| 3. AI screening | `ask()`, `parse()`, `route()` | Sorts by the seven points in `tools/screen.prompt.md` | Ready, flagged, or back with up to three questions |
| 4. Decision | Admin | Reads the text itself, not only the AI's summary | Approve, ask, decline with a reason |
| 5. Publish | Bot, after the admin's approval | Opens a change in the public repository, the usual checks run, the admin merges | Public page |

A pull request on a public repository is visible to everyone the moment it is opened, on GitHub even if not on the site. So new hypotheses go through the private queue. Pull requests are for reruns, translations, models and corrections.

## Why the AI holds so little power

Public projects have been attacked by text written for the AI that reads their issues. Researchers got AI helpers in build systems to leak keys this way (Aikido, "PromptPwnd"), and a 2026 test of eleven attacks on five AI workflows from four providers found every provider open to at least one serious attack (arXiv:2606.09935). Assume that some submission will steer the AI. Then make sure nothing follows from it:

- The AI gets no tools, no keys, no network and no files. It receives one submission and returns one JSON object.
- `parse()` throws away any answer that is off the form, and the item goes to a person as unscreened.
- `route()` can't publish. A flag wins over the AI's own "pass".
- The admin's screen shows the submission as plain text. Never render it as HTML or Markdown.
- Never run contributed code on the server that holds the keys. Code from strangers runs only in GitHub's `pull_request` jobs, which have no secrets, and in the visitor's browser inside a sandboxed frame on another domain.

## Before switching it on

1. Copy `.env.example` to `.env` and fill it in. `ask()` ASSUMES the common chat format (`model`, `messages`, answer in `choices[0].message.content`). If the endpoint speaks another format, change that one function.
2. `python tools/screen.py --samples` scores ten samples: four good, two to fix, four to flag. Nothing goes live below ten of ten, run three times.
3. Add every miss from real use to `samples/screening.json`.
4. Each month, the admin reads what was sent back automatically and counts the wrong ones. Above one in ten, loosen the gate.

## The intake service (phase 2)

Small, separate, replaceable. The site works without it.

| Call | Does | Limits |
| --- | --- | --- |
| `POST /v1/submissions` | Takes `templates/submission.json`, returns an id | 20 KB, three an hour per address, one open item per author, a human check on the form |
| `GET /v1/submissions/{id}` | One word: received, question, waiting, public, declined | No text, no names |
| `POST /v1/translations` | Takes `templates/translation.json` | One token per language keeper |
| `GET /v1/health` | Says whether the form should show as open | |

- Runs in its own container on the N100, apart from any other site's data, accounts and domain. A free Cloudflare Worker can take its place (100,000 requests a day, 10 ms of computing each; waiting for the AI does not count).
- Its GitHub key reaches the private queue repository and nothing else. A workflow in the queue opens the change in the public repository, and only when the `approved` label was set by someone on the admin list.
- Keeps no email address. A pen name is enough. Declined items are deleted after 90 days.
- If it is down, the form says so and the site stays up.
