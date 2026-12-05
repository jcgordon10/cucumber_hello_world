# Getting started

Per-language installation, library mode, migrations, and AI-agent setup. Start here when the question is "how do I get Playwright running".

### `docs/src/best-practices-js.md`
Resilient Playwright Test guidance: prefer getByRole/getByText over CSS/XPath, web-first assertions, test isolation and beforeEach, trace viewer on CI, sharding, soft assertions. Use when reviewing or hardening existing tests. Not for first install (intro-js).

### `docs/src/canary-releases-js.md`
Node.js canary channel: daily unreleased builds on the `next` npm dist tag via `npm install -D @playwright/test@next`; explains latest/next/beta tags and viewing next docs. Use when testing unreleased features before a stable release.

### `docs/src/getting-started-vscode-js.md`
Playwright VS Code extension (JS/TS): `Test: Install Playwright`, Testing sidebar, run/debug with breakpoints, Show Browsers, Record new/cursor, Pick locator, Trace Viewer, project dependencies. Use when working inside VS Code. Not for CLI setup (intro-js).

### `docs/src/intro-csharp.md`
C# install: `dotnet new mstest|nunit|xunit|xunit3`, Microsoft.Playwright.MSTest/.NUnit/.Xunit packages, PageTest base class, `playwright.ps1 install`, `dotnet test`, PLAYWRIGHT_BROWSER. Use when starting Playwright with C# and an MSTest/NUnit/xUnit runner. Not for bare library use (library-csharp).

### `docs/src/intro-java.md`
Java install with Maven: `com.microsoft.playwright:playwright` in pom.xml, Playwright.create(), chromium().launch(), page.navigate/screenshot, LaunchOptions headless and slowMo, `mvn compile exec:java`. Use when starting Playwright in Java with Maven. Not for library-only API detail.

### `docs/src/intro-js.md`
JS/TS install for Playwright Test: `npm init playwright@latest`, playwright.config.ts scaffold, tests/example.spec.ts, `npx playwright test`, show-report, --ui, --headed, --project, install --with-deps. Use when setting up Playwright Test from scratch. Not for library mode (library-js).

### `docs/src/intro-python.md`
Python install for the Pytest plugin: `pip install pytest-playwright`, `playwright install`, sync_api Page fixture, test_example.py, `pytest`, libatomic1 on Linux. Use when starting Python end-to-end tests with pytest. Not for raw library scripts (library-python).

### `docs/src/languages.md`
Language selector: JS/TS ships its own runner, Python uses the Pytest plugin, Java works with JUnit/TestNG, .NET offers MSTest/NUnit/xUnit bases; links per-language docs. Use when choosing which Playwright language and runner to adopt.

### `docs/src/library-csharp.md`
.NET library mode without runner base classes: Microsoft.Playwright package, Playwright.CreateAsync, Chromium.LaunchAsync, ScreenshotAsync, web-first Assertions with SetDefaultExpectTimeout, platform bundling. Use when embedding Playwright in a .NET app or custom framework. Not for MSTest/NUnit/xUnit setup (intro-csharp).

### `docs/src/library-js.md`
Node library mode with `playwright` (not `@playwright/test`): manual chromium.launch/newContext/newPage, no built-in web-first assertions, node script execution, proxy/download env vars, codegen, TypeScript types. Use when automating a browser outside the test runner. Not for end-to-end tests (intro-js).

### `docs/src/library-python.md`
Python library mode without pytest: sync_playwright/async_playwright, browser launch, REPL usage, PyInstaller bundling with PLAYWRIGHT_BROWSERS_PATH=0, time.sleep caveat, ProactorEventLoop on Windows, threading limits. Use when scripting browsers from Python directly. Not for pytest tests (intro-python).

### `docs/src/protractor-js.md`
Migration from Protractor to Playwright Test: mapping element(by.*)/browser.get/ElementFinder to page.locator, waitForAngular to auto-waiting, async/await, page fixture, waitForAngular polyfill. Use when porting an Angular Protractor suite. Not for Puppeteer migrations (puppeteer-js).

### `docs/src/puppeteer-js.md`
Migration from Puppeteer to Playwright Library and Test: API cheat sheet for launch, viewport, networkidle, cookies, locator.click/fill instead of page.$, web-first assertions, discouraged ElementHandle, strict locators. Use when porting a Puppeteer script or Jest suite. Not for Protractor (protractor-js).

### `docs/src/test-agents-js.md`
Playwright Test Agents for coding assistants: planner/generator/healer loop, `npx playwright init-agents --loop=vscode|claude|codex|opencode`, Markdown plans in specs/, seed.spec.ts, MCP tools. Use when setting up AI agents to plan, generate, or heal tests. Not for hand-written tests (best-practices-js).
