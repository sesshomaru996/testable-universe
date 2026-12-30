# Observatory · Testable Universe design guide

This is the shared reference for contributors, Codex and Claude. For editorial and research standards see [PAGES.md](PAGES.md); for data, URLs and hosting see [SITE.md](SITE.md). Owner decisions live in [DECISIONS.vi.md](DECISIONS.vi.md). Change this guide with the implementation when a convention changes, not separately in each agent's entry file.

## What the reader should experience

A science publication with a working lab bench. Start with a question a person can picture, then show the claim, the assumptions, the evidence and how to check it. A reader can browse without running software. A contributor can see the exact test, command and privacy implications before taking action.

- Let real questions, observations, illustrations and data carry the page. No invented scores, trust percentages, counters or claims of certainty.
- Use type, alignment and thin rules first. Reserve a surface for a figure, command, table, notice or linked illustration. Avoid cards inside cards, ambient glows over prose, decorative badges, repeated instructions and generic hero slogans.
- Give illustrations a job. The planet introduces the project; the radio dish identifies the test station. Research illustrations explain a mechanism and its limits. Never present an exploratory animation as a registered result.
- Write actions in plain English and Vietnamese. Tell people **where** a command runs and **what** a submission makes public. Keep the important information visible without hover.

## One shell, one source of truth

| Concern | Edit here |
| --- | --- |
| Header, logo, navigation, search, language links | `site/src/Header.astro`; search is Starlight’s Pagefind (built site only), Vietnamese strings in `site/src/content/i18n/vi.json` |
| Article publication dates (homepage order) | `articleDates` in `site/src/data.js` |
| Footer, grouped links and back to top | `site/src/Footer.astro` |
| Shell registration and shared CSS | `site/astro.config.mjs` → Starlight components, `site/src/style.css` |
| Routing, composition, page titles | `site/src/pages/[...path].astro`, `site/src/data.js` |
| Shared metadata | `site/src/Head.astro`; not the visible Header |
| Long-page navigation | `Contents.astro`: link to actual IDs, never render an empty index |
| Verdict text / presentation | `data.js` → `Verdict.astro`; optional linear illustration in `Threshold.astro` |
| Test command, copy and independent mode | `Command.astro` in Tests and Detail |
| Submission & verification | `Form.astro`, `SendResult.astro`, shared `Verification.astro` |
| Facts and source links | `Facts.astro`, `FactSource.astro` |
| Sandbox / models | `Sandbox.astro` owns the isolated frame and common styles. See PAGES.md for Figure, Expansion and Sprouting. |

**Never paste a second header, footer, navigation bar or language switcher into a page.** A new content route renders its body through the same StarlightPage, not a standalone HTML layout. Local section links are not site navigation. The small footer inside isolated model HTML is a scientific caption, not a website footer. Legacy /en/ redirect stubs are not pages. The built-site checks count the shell on every content page.

For a new page, extend the existing path and title mappings, localize both versions in the same change, and add a link in the appropriate shared navigation group. Use `base` or `pageUrl()`, never assume English has an /en/ prefix. Preserve stable deep links (#T1, #T2, #labels, etc.), URL filters, browser Back, and language switching. Do not edit generated.json, dist, or public/api by hand.

## Visual language

Use CSS variables from `style.css`; don't copy their values into page components. The sandbox uses inline CSS and local system fonts because its CSP intentionally denies external assets.

- Ink-blue background, ivory text, softer secondary text; mint for actions, warm gold for focus. Refuted is coral, compatible is blue, model-only context is violet, reruns use gold. State the meaning in text as well. Compatible is not proof. Give a refuted idea the same space and legibility as any other idea.
- Source Serif 4 for editorial headings, Source Sans 3 for body text and controls, IBM Plex Mono for IDs, commands and data. Self-hosted Latin and Vietnamese WOFF2 subsets in `site/public/fonts`, with upstream OFL notices. Source: Fontsource npm packages @fontsource-variable/source-serif-4 6.0.2, @fontsource-variable/source-sans-3 6.0.1 and @fontsource/ibm-plex-mono 6.0.1 (regular). Preserve licenses on updates.
- Keep prose near 65–70 characters per line. Use roughly 8 px between a label and input, 16–24 px within a group, 32–48 px between sections. Keep short IDs intact; let long titles, verdicts, paths and file names wrap. Do not fix overflow by clipping the page.
- At 68rem and below, use compact navigation and a collapsible contents index. At 60rem and below, stack the test station with a shortcut to the result form. At 48rem and below, offer collapsed catalogue filters and expandable facts rather than a wide lookup table. Test adjacent widths, not just named devices.
- Prefer semantic HTML, native buttons, labels, fieldsets, details and visible keyboard focus. Use descriptive links, status announcements and error messages near the relevant controls. Respect reduced motion. Check that sticky UI does not cover anchors or focus.

## Protect the science and the user

1. Derive verdicts and current-version values from the existing export and checker. Never type a result by hand or infer a new verdict from a chart. Draw a threshold plot only when the ordered inequalities and scale permit it. Keep exact numeric conditions visible without the plot.
2. Never pre-check independence. Copy the exported command by default; only append save options after explicit selection. Validate handles before inserting them in commands. Retain the AI disclosure instruction. Do not add shell interpolation for arbitrary visitor text.
3. Preserve the private intake API, honeypots, limits, Turnstile, and server validation. Send original result JSON without rebuilding numbers. Do not change the selected hypothesis behind an attached file. Keep forms unavailable when intake is disabled. Do not submit test data to production.
4. Preserve sandbox restrictions (scripts only, no same-origin, no network). Keep start/stop, a caption, accessible output and boundaries between observation and illustration. Don't edit registered tests or models to make a UI example work.

## Parallel development

Check the current branch, HEAD and working tree before editing and again before committing. Prefer one worktree/branch per independent task. Say which shared files a change touches, especially style.css, data.js, the route and the global shell. Re-read a shared file before editing if another contributor may have changed it. Patch only the intended lines. Never reset, overwrite or commit another contributor's work as a shortcut. Reconcile both features and rerun checks on the combined tree. Keep release and deployment separate from local design work unless the owner asks for publication.

## Acceptance checks

- From site/: `npm run build`, then `npm test` (the export checks use the built files). At the repository root: `python tools/check.py`, `python tools/translations.py check`, `python tools/knowledge.py check`. Consult CLAUDE.md for additional checks when changing tools.
- Inspect English and Vietnamese at 320, 390, 768, 1024 and 1440 px, including long names, zoom, keyboard navigation and reduced motion. Verify one shell, no page overflow, visible focus, and readable fallback fonts.
- Follow a catalogue filter through Back, changing language, no matches and reset. Compare H-0001 T1/T2, H-0002 model-only text and a hypothesis with no tests. Check mobile sources, contents links, figure start/stop/reset, and guide links.
- For form changes, use local mocked responses for success, invalid/oversized file, duplicate, rate limit and outage. Check the narrow challenge slot, native file chooser, copy fallback, field counters and error retention. Check a real challenge on an authorized domain without sending dummy data. Report which checks actually ran.
