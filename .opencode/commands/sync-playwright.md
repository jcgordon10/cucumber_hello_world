---
description: Sync Playwright docs skill index (toc-index format)
---

additional skills required for running this workflow: @playwright-docs, @toc-index

Execute this workflow to sync the Playwright documentation index.

Docs source: `/home/jgordon/work/github/microsoft/playwright/docs/src/` (tracking `main`)
Skill output: `/home/jgordon/.config/opencode/skills/dev-tools/playwright-docs/SKILL.md` (routing overview) + `references/*.md` (gist entries)
Scope: only `**/*.md` under `docs/src/`. No other extensions. Exclude `docs/src/images/**` (all images), and nothing else — every `.md` there is a docs page.
Order source: none in this repo — the site sidebar lives in `microsoft/playwright.dev`. Ordering below is our own topical grouping; do not fetch the other repo.

1. **Sync and detect changes** (sequential — pull before diff):
    - Read `docs-commit` from `SKILL.md` frontmatter; if no SKILL.md, treat OLD as empty.
    - `git -C /home/jgordon/work/github/microsoft/playwright pull --ff-only`
    - `NEW=$(git -C /home/jgordon/work/github/microsoft/playwright rev-parse --short HEAD)`
    - `git -C /home/jgordon/work/github/microsoft/playwright diff --name-only OLD..NEW -- docs/src/` (skip when OLD is empty — everything is new). Wrap the diff in `grep -E '^docs/src/.*\.md$'` and report non-`.md` changes as ignored.
    - The clone is `--filter=blob:none` (partial). Blobs are fetched on demand during reads; `diff --name-only` needs none. Never treat a slow first read as a failure.

2. **Decide scope**:
   - No SKILL.md → full build (read ALL in-scope files).
   - SKILL.md exists + changed docs files → incremental (read only changed files, update only those entries).
   - SKILL.md exists + no docs changes → stop, report no updates needed.

3. **Map changed files to batches** (count at runtime, do not hardcode counts). First matching row wins; rows are ordered:

     | Paths under `docs/src/` | Batch | Reference file |
     |---|---|---|
     | `intro-*.md`, `library-*.md`, `languages.md`, `getting-started-vscode-js.md`, `canary-releases-js.md`, `best-practices-js.md`, `test-agents-js.md`, `protractor-js.md`, `puppeteer-js.md` | 1. getting started | `references/getting-started.md` |
     | `writing-tests-*.md`, `running-tests-*.md`, `test-runners-*.md`, `threading-java.md` | 2. per-language basics | `references/languages.md` |
     | `locators.md`, `other-locators.md`, `actionability.md`, `pages.md`, `frames.md`, `browser-contexts.md`, `navigations.md`, `network.md`, `events.md`, `handles.md`, `evaluating.md`, `input.md`, `dialogs.md`, `downloads.md`, `browsers.md`, `emulation.md` | 3. core guides A | `references/core-guides-1.md` |
     | `clock.md`, `mock.md`, `auth.md`, `pom.md`, `screenshots.md`, `service-workers-js-python.md`, `touch-events.md`, `aria-snapshots.md`, `videos.md`, `trace-viewer.md`, `trace-viewer-intro-*.md`, `debug.md`, `codegen.md`, `codegen-intro.md`, `extensibility.md`, `webview2.md`, `mock-browser-js.md`, `chrome-extensions-js-python.md` | 4. core guides B | `references/core-guides-2.md` |
     | `ci.md`, `ci-intro.md`, `docker.md`, `junit-java.md`, `selenium-grid.md`, `accessibility-testing-*.md`, `api-testing-*.md` | 5. integrations | `references/integrations.md` |
     | `api/class-browser*.md`, `api/class-page.md`, `api/class-frame*.md`, `api/class-worker.md`, `api/class-cdp*.md`, `api/class-consolemessage.md`, `api/class-dialog.md`, `api/class-download.md`, `api/class-filechooser.md`, `api/class-video.md`, `api/class-tracing.md`, `api/class-screencast.md` | 6. api browser/page | `references/api-pages.md` |
     | `api/class-locator.md`, `api/class-locatorassertions.md`, `api/class-elementhandle.md`, `api/class-jshandle.md`, `api/class-selectors.md`, `api/class-pageassertions.md`, `api/class-genericassertions.md`, `api/class-snapshotassertions.md`, `api/class-functionassertions.md`, `api/class-playwrightassertions.md`, `api/class-playwrightassertionexception.md` | 7. api locators/assertions | `references/api-locators.md` |
     | `api/class-request*.md`, `api/class-response.md`, `api/class-route.md`, `api/class-apirequest*.md`, `api/class-apiresponse*.md`, `api/class-websocket*.md`, `api/class-weberror.md`, `api/class-formdata.md`, `api/class-credentials.md` | 8. api network | `references/api-network.md` |
     | `test-configuration-js.md`, `test-cli-js.md`, `test-projects-js.md`, `test-use-options-js.md`, `test-fixtures-js.md`, `test-global-setup-teardown-js.md`, `test-parallel-js.md`, `test-sharding-js.md`, `test-retries-js.md`, `test-timeouts-js.md`, `test-typescript-js.md`, `test-webserver-js.md`, `test-parameterize-js.md`, `test-annotations-js.md` | 9. test runner config | `references/test-runner-1.md` |
     | `test-assertions-*.md`, `test-components-js.md`, `test-reporters-js.md`, `test-ui-mode-js.md`, `test-snapshots-js.md`, `testing-library-js.md` | 10. test runner reporting | `references/test-runner-2.md` |
     | remaining `api/*.md` (keyboard, mouse, touchscreen, clock, coverage, debugger, playwright, webstorage, webmcp, logger, disposable, error, playwrightexception, timeouterror, params) | 11. api misc | `references/api-misc.md` |
     | `test-api/**`, `test-reporter-api/**`, `electron-api/**`, `mobile-api/**` | 12. test/electron/mobile api | `references/test-api.md` |
     | `release-notes-*.md` | 13. release notes | `references/release-notes.md` |

   - A changed file matching no row means the table is stale — report it instead of skipping the file. If any `api/class-*.md` file is added, route it to row 11 by default and say so.

4. **Re-summarize in parallel with subagents** (model `opencode-go/beam-free`):

   - Fan out one tool block with one subagent per affected batch. Instruct each: list the batch's files first so none are missed, then read every indexable file in its batch (full build) or every changed file (incremental), and return one gist entry per file (toc-index style): `### <path relative to docs/src/>` on its own line, then 1-2 sentences (30-50 tokens, hard max 70) with distinctive keywords the agent will query for, ending with `Use when [trigger]` and `Not for [near-miss]` on confusable pages. No filler, no other prose.
   - **API pages are large and formulaic** (some 10k-20k words). Do not read them end to end: read the frontmatter `title`, the leading `# class:`/`# interface:`/`* since:` lines, and grep the `##`/`####` member headings (`Method: …`, `Event: …`, `Property: …`). The gist should name the class's role plus 3-5 headline members, not inventory every method.
   - **Release notes are changelogs** (10k-20k words each). Extract the version range from the first and last `## Version` headings and 2-3 notable items; one entry per language file.
   - Splice results into the mapped `references/*.md` file: replace the existing gist block for each changed file, insert new files' blocks alphabetically, delete blocks for removed files. Keep entries alphabetical within each section.
   - If a batch gained/lost pages, update that section's header counts in the reference file AND the corresponding `SKILL.md` routing subsection.

5. **Update skill metadata**: In `SKILL.md` frontmatter, set `last-updated` to today (UTC) and `docs-commit` to NEW from step 1. Bump the `version` patch component when entries changed.

6. **Report completion**: Summarize what was updated and highlight any new or significantly changed documentation files.

## Important Notes

- **BATCH MAPPING IS THE ROUTER**: Changed file → batch → reference file via the table in step 3. Never re-run unaffected batches.
- **ENTRY FORMAT**: gist style per file — `### <path>` line, then 1-2 sentences (30-50 tokens, max 70): `[Verb] [what + distinctive terms]. Use when [trigger]. Not for [near-miss].` Keep entries alphabetical within each section.
- **SKILL.md IS AN OVERVIEW**: It describes the reference files; it does not contain page summaries. Only update its routing subsections when a batch's composition changed, plus frontmatter metadata on every refresh.
- **LANGUAGE SUFFIXES ARE THE BIGGEST TRAP**: `-js` pages document the JS/TS test runner only; `-python`, `-java`, `-csharp` route to that language; `-csharp-java-python` covers those three and has a separate `-js` sibling; a plain name (e.g. `locators.md`, `network.md`) is shared across all languages. Never send a Python user to a `-js` page or vice versa. Gists must say which language(s) a page covers when it isn't shared.
- **TWO PRODUCTS UNDER ONE ROOF**: `docs/src/*.md` (library + test runner guides) vs `docs/src/api/**` (ElementHandle-style library API) vs `test-api/**` (test-runner fixtures) vs `test-reporter-api/**` (reporter interface). `class-test.md`, `class-testconfig.md`, `class-testinfo.md` in `test-api/` are the test runner's `test` object — not the `@playwright/test` user docs in `test-*.md`, and not the library API in `api/`.
- **Confusable pairs MUST get `Not for` disambiguation**: `locators.md` vs `other-locators.md` vs `api/class-locator.md`; `api/class-page.md` vs `api/class-locator.md` vs `pages.md`; `test-cli-js.md` vs `test-configuration-js.md` vs `test-use-options-js.md`; `test-reporters-js.md` vs `test-reporter-api/*`; `test-api/class-test.md` vs `test-annotations-js.md`; `trace-viewer.md` vs `trace-viewer-intro-*` vs `test-ui-mode-js.md`; `mock.md` (network mocking) vs `mock-browser-js.md` (Playwright MCP browser mock); `browsers.md` vs `api/class-browsertype.md` vs `browser-contexts.md`; `codegen.md` vs `codegen-intro.md`; `auth.md` vs `test-fixtures-js.md` (auth fixtures); `clock.md` vs `api/class-clock.md`; `network.md` vs `api/class-route.md` vs `api/class-apirequestcontext.md`.
- **Stale check**: regenerate the entry when the source file changes; a wrong gist is worse than none.
- **Validation**: every in-scope file has one entry and no extras; each gist ≤70 tokens with ≥1 distinctive term (method name, option, class name, language); each reference file <5k tokens; frontmatter `name`/`description` intact; spot-check 3 real questions route to the correct 1-2 files.
