---
name: playwright-docs
description: Gist index of the Playwright documentation for browser automation and end-to-end testing across JS/TS, Python, Java, and .NET: locators, pages, contexts, network mocking, auth, tracing, the Playwright Test runner (config, fixtures, projects, sharding, retries, reporters), the library API, and the Electron/Android APIs. Use when asked how to do something with Playwright, what a Playwright option or CLI flag does, or where a Playwright API lives.
metadata:
  author: Jackson Gordon
  version: "1.0"
  last-updated: "2026-12-04"
  docs-commit: eede3b5dd
---

# Playwright Docs — TOC Index
> Read this first, then read only 1-2 matching files below. Gists route, they do not answer — ground claims in the full file.
> Source: ~/work/github/microsoft/playwright/docs/src/ (the source of playwright.dev). Paths are relative to the repo root. Generated 2026-12-04, commit eede3b5dd.

## Ground rules

- These pages document `main`, which can be ahead of the latest release — `* since: vX.Y` marks when an API landed. Do not present an unreleased feature as available in the user's version.
- **Two products share these docs**: the Playwright *library* (`docs/src/api/**`, `library-*.md`, `intro-*`) and the *test runner* `@playwright/test` (`docs/src/test-*.md`, `test-api/**`, `test-reporter-api/**`). A library answer must not assume the runner and vice versa. `test-api/class-test.md` is the runner's `test` object; `test-*.md` are runner guides; `api/class-*.md` is the library API.
- **Language suffixes decide the page**: `-js` = JS/TS (usually the test runner), `-python`/`-java`/`-csharp` = that language, `-csharp-java-python` = those three (with a separate `-js` sibling), `-js-python` = both, and a plain name (`locators.md`, `network.md`, `api/class-*`) is shared. Never send a Python user to a `-js` page.
- Gists route, they do not answer: open the 1-2 matching files and quote option names, defaults, and version notes from them.
- `docs/src/images/**` is not indexed. `docs/src/api/*` member lists are formulaic — the gist names the class plus headline members, not every overload.
- Release notes are changelogs: use them only to date a feature or find a breaking change, never as current guidance.

## Where to look first

- "How do I …" (locators, waiting, auth, mocking, tracing) → **core guides**.
- "How do I get started / install / use it from my language / migrate from Puppeteer" → **getting started** and **per-language basics**.
- "What is the signature of X / what does option Y default to" → **API** references (`class-*`, `params.md`).
- "What does this test-runner config option / CLI flag do" → **test runner — configuration**.
- "How do I report/snapshot/debug tests" → **test runner — assertions, reporting, debugging**.
- "CI / Docker / Selenium Grid / axe / API testing" → **integrations**.

## Routing — reference files

### Getting started — [references/getting-started.md](references/getting-started.md)
14 pages: per-language install (`intro-*`), library mode (`library-*`), language selection, VS Code extension, canary channel, best practices, Puppeteer/Protractor migrations, AI test agents.

### Per-language basics — [references/languages.md](references/languages.md)
12 pages: first test, running tests, and framework integration (`writing-tests-*`, `running-tests-*`, `test-runners-*`) for JS, Python, Java, and .NET, plus Java threading.

### Core guides A — [references/core-guides-1.md](references/core-guides-1.md)
16 pages: locators (recommended and CSS/XPath), actionability/auto-wait, pages, browser contexts, browsers, frames, navigation, network interception, events, handles, evaluating JS, input, dialogs, downloads, emulation.

### Core guides B — [references/core-guides-2.md](references/core-guides-2.md)
20 pages: auth/storageState, clock, network and browser-API mocking, page objects, screenshots, video, tracing and the trace viewer, debugging, codegen, custom selectors, Chrome extensions, WebView2, service workers, touch events, aria snapshots.

### Integrations — [references/integrations.md](references/integrations.md)
11 pages: CI (quickstart and full providers), Docker images, JUnit integration, Selenium Grid, axe accessibility testing, and API testing for JS/Python/Java/.NET.

### API — browser and pages — [references/api-pages.md](references/api-pages.md)
17 pages: `Browser`, `BrowserType`, `BrowserContext`, `BrowserServer`, `Page`, `Frame`, `FrameLocator`, `Worker`, CDP sessions, console messages, dialogs, downloads, file choosers, tracing, video, screencast.

### API — locators and assertions — [references/api-locators.md](references/api-locators.md)
11 pages: `Locator`, `ElementHandle`, `JSHandle`, custom selector engines, and the assertion classes (`expect(locator)`, `expect(page)`, generic, snapshot, C# function, assertion factory/exception).

### API — network and HTTP — [references/api-network.md](references/api-network.md)
14 pages: `APIRequest`/`APIRequestContext`/`APIResponse`, `Request`, `Response`, `Route`, `WebSocket*`, `FormData`, `Credentials`, `RequestOptions` (Java), `WebError`.

### API — misc — [references/api-misc.md](references/api-misc.md)
15 pages: `Playwright` root, `Keyboard`/`Mouse`/`Touchscreen`, `Clock`, `Coverage`, `Debugger`, `WebStorage`, `WebMCP`, `Logger`, `Disposable`, the exception classes, and the shared `params.md` option catalog.

### Test runner — configuration — [references/test-runner-1.md](references/test-runner-1.md)
14 pages: `playwright.config.ts`, CLI, projects, `use` options, fixtures, global setup/teardown, parallelism, parameterization, sharding, retries, timeouts, TypeScript, web servers, annotations.

### Test runner — assertions, reporting, debugging — [references/test-runner-2.md](references/test-runner-2.md)
7 pages: assertions for JS and for Python/Java/.NET, component testing, reporter configuration, visual snapshots, UI Mode, Testing Library migration.

### Test, Electron, and Android API — [references/test-api.md](references/test-api.md)
26 pages: the runner's `test`, `TestInfo`, `TestConfig`/`TestProject`/`TestOptions`/`Full*` types, worker/step info, the custom reporter interface (`onBegin`…`onEnd`), `_electron` automation, and `_android` device automation.

### Release notes — [references/release-notes.md](references/release-notes.md)
4 pages: JS/TS, Python, Java, and .NET changelogs from 1.65 back to the first stable releases.
