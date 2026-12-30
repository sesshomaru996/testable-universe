# The website

Static, built from this repository, English first, every page also at `/vi/`. Astro Starlight handles several languages and shows English with a notice where a translation is missing. Labels come from `tools/check.py`, shared translations from `i18n/` and `site/src/data.js`, topics from `catalogue/`. See [DESIGN.md](DESIGN.md) for the shared UI, single header/footer and verification checklist.

## Pages

| Address | For | Holds |
| --- | --- | --- |
| `/` | A first visit | What’s new first (articles and hypotheses, newest date first, verdicts including refutations), reader articles, then a hypothesis with test results, more topics and three starting points |
| `/hypotheses/` | Browsing | The catalogue below |
| `/h/H-0001/` | One hypothesis | Opening, verdicts, interactive model where available, article and contents, numbers used, test conditions and runs |
| `/facts/` and `/vi/facts/` | Checking a number | Every shared fact, its source and links to the hypotheses using it |
| `/tests/` | Someone with half an hour | Tests waiting for a run, shortest first, with commands and optional independent result submission |
| `/subscribe/` | Readers | Email updates for new articles and hypotheses, confirmation and unsubscribe. RSS at `/feed.xml` and `/vi/feed.xml` |
| `/submit/` | Someone with an idea | Grouped form, privacy, review and alternatives |
| `/rules/` | Contributors | RULES.md |
| `/translate/` | Translators | State of each language, both routes |

On each build, {{fact.age}}, {{T1.run.value}} and {{T1.verdict}} refresh from checked facts and recorded results. A notice flags results not yet reviewed against the article.

## The catalogue

- Grouped by topic in the order of `catalogue.yml`. Skip empty groups. When filters match nothing, show a single reset action.
- A card shows: title, one sentence, data verdict per test, model label, level, languages.
- Filters: topic, result, level, language. The choice is kept in the address so that it can be shared.
- Default order: tests waiting for a run first. Never by votes alone, never by "most promising".
- Refuted cards look as solid as the others. No red cross, no grey-out.

## Models

- The visitor presses a button before a model runs, and there is always a stop button.
- `<iframe sandbox="allow-scripts">`, no `allow-same-origin`, no network, at most 2 MB.
- Served from another domain than the site: a second repository on `github.io`. Set the custom domain on the site's own repository and not on the organisation's `<name>.github.io` repository, because every other repository would inherit it.
- Under every model: the `model.caption` line and both labels, inside the picture's frame, so that a screenshot carries them.

## Hosting

| Part | Where | Needed when |
| --- | --- | --- |
| Site and read-only API | GitHub Pages with the project's own domain (public repository) | Phase 2 |
| Private preview | The owner's computer | Phases 0 and 1 |
| Intake service and AI screening | N100 in its own container, or a free Cloudflare Worker | Phase 2 |
| VPS | Not planned. Only if the N100 is off too often | |

Use `https://testableuniverse.com/` for English and prefix other languages with their language code. Old `/en/...` URLs redirect to the corresponding English pages and stay out of the sitemap. Verify the domain in GitHub's settings before pointing it, so that nobody else can claim it.

## Done when

- A stranger finds a hypothesis that interests them within one minute, on a phone.
- Every page exists at `/` and `/vi/`, with a notice where a translation is missing.
- Changing a number in `hypothesis.yml` changes it on every page after one build.
- The site works with the intake service switched off.
