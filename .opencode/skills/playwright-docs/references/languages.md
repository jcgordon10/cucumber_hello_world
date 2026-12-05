# Per-language basics

"Write your first test", "run the tests", and "use it with my language's test framework" — one page per language.

### `docs/src/running-tests-csharp.md`
Invoking .NET tests with `dotnet test`: `--filter` by class or `Name~` title, HEADED=1, PLAYWRIGHT_BROWSER, .runsettings per browser, MSTest/NUnit/xUnit parallel settings, PWDEBUG=1 Inspector. Use when running or debugging an existing .NET suite. Not for wiring base classes (test-runners-csharp).

### `docs/src/running-tests-java.md`
Launching a Java test class: JUnit 5 `@BeforeAll`/`@AfterAll` sharing one Browser while `@BeforeEach` gives each test a fresh BrowserContext and Page; headed mode via `setHeadless(false)`. Use when running a first Java test class. Not for TestNG or Gradle setup (test-runners-java).

### `docs/src/running-tests-js.md`
`npx playwright test` CLI: `--project` per browser, `-g` title grep, `--last-failed` via `.last-run.json`, `--ui`, `--headed`, `--debug`, `file:line` targeting, `playwright show-report`. Use when invoking Playwright Test or debugging a spec from terminal or VS Code. Not for authoring tests (writing-tests-js).

### `docs/src/running-tests-python.md`
`pytest` invocation for Python: `--headed`, repeatable `--browser`, `-k` selection, `--numprocesses` via pytest-xdist, `PWDEBUG=1 pytest -s` for the Inspector. Use when running or debugging a Python test file. Not for pytest fixtures, markers, or plugin options (test-runners-python).

### `docs/src/test-runners-csharp.md`
Base classes PageTest, ContextTest, BrowserTest, PlaywrightTest in Microsoft.Playwright.NUnit/.MSTest/.Xunit/.Xunit.v3; ContextOptions/LaunchOptionsAsync overrides; .runsettings keys, MaxBrowsersPerWorker, NUnit/MSTest retries, Microsoft.Testing.Platform, ASP.NET Core WebApplicationFactory. Use when integrating Playwright with a .NET test framework. Not for plain `dotnet test` invocations (running-tests-csharp).

### `docs/src/test-runners-java.md`
JUnit 5 and TestNG integrations: `@BeforeAll` browser lifecycle, `@TestInstance(PER_CLASS)` with one Playwright per thread, junit.jupiter execution.parallel properties, Gradle Groovy/Kotlin useJUnitPlatform plus Playwright CLI task. Use when wiring Java tests into JUnit, TestNG, or Gradle. Not for thread-safety rules (threading-java).

### `docs/src/test-runners-python.md`
Pytest plugin reference: fixtures `page`, `context`, `new_context`, `browser`, `browser_type`, `browser_context_args`, `connect_options`; flags `--tracing`, `--video`, `--screenshot`, `--device`, `--slowmo`; markers skip_browser/only_browser; xdist; pytest-playwright-asyncio. Use when customizing pytest fixtures or context options. Not for basic run commands (running-tests-python).

### `docs/src/threading-java.md`
Playwright Java is not thread safe: one Playwright per thread, keep Browser/BrowserContext/Page on their creating thread; the sync API dispatches events only in its message loop, so `Thread.sleep()` starves them — use `page.waitForTimeout()`. Use when running Java tests on multiple threads. Not for JUnit parallel config (test-runners-java).

### `docs/src/writing-tests-csharp.md`
First C# test: `Expect(Page).ToHaveTitleAsync`, GotoAsync, GetByRole(AriaRole.Link), async assertion table, per-test Page isolation through BrowserContext, SetUp/TestInitialize/InitializeAsync hooks per NUnit/MSTest/xUnit. Use when writing a first .NET test or choosing hooks. Not for picking a runner (test-runners-csharp).

### `docs/src/writing-tests-java.md`
Writing a Java test: `PlaywrightAssertions.assertThat` web-first assertions that retry, `page.getByRole(AriaRole.LINK, ...)` locators, `Playwright.create()` in try-with-resources, new BrowserContext per test. Shown as a plain `main`, no test framework. Use when learning assertThat and locator syntax. Not for JUnit/TestNG lifecycle (test-runners-java).

### `docs/src/writing-tests-js.md`
Authoring Playwright Test specs: `import { test, expect } from '@playwright/test'`, `test('name', async ({ page }))`, getByRole locators, async expect matchers vs synchronous generic matchers, page fixture isolation, test.describe/beforeEach/beforeAll. Use when writing a first TS/JS spec or picking an assertion. Not for CLI flags (running-tests-js).

### `docs/src/writing-tests-python.md`
Writing Python tests: `test_` file/function prefixes, `from playwright.sync_api import Page, expect`, `expect(page).to_have_title(re.compile(...))`, page fixture isolation, autouse pytest fixtures acting as beforeEach/beforeAll. Use when writing a first Python test. Not for plugin fixtures, markers, or CLI flags (test-runners-python).
