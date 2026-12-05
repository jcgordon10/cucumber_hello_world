# Integrations

CI, containers, other test frameworks, accessibility, and API testing per language.

### `docs/src/accessibility-testing-java.md`
Java axe-core integration via `com.deque.html.axe-core/playwright`: AxeBuilder.analyze(), include/exclude selectors, withTags wcag2a/wcag2aa/wcag21a/wcag21aa, disableRules, violation fingerprints, AxeTestFixtures JUnit 5 fixture. Use when scanning Java/JUnit pages for WCAG violations. Not for accessibility-testing-js.

### `docs/src/accessibility-testing-js.md`
JavaScript `@axe-core/playwright`: `new AxeBuilder({ page }).analyze()`, expect violations empty, withTags WCAG tags, exclude/disableRules, snapshot fingerprints, testInfo.attach scan JSON, makeAxeBuilder fixture via base.extend. Use when adding axe scans to Playwright Test. Not for accessibility-testing-java.

### `docs/src/api-testing-csharp.md`
.NET APIRequestContext tests with MSTest/NUnit/xUnit PlaywrightTest bases: `Playwright.APIRequest.NewContextAsync` with BaseURL/ExtraHTTPHeaders, PostAsync/GetAsync, `Expect(...).ToBeOKAsync`, JsonAsync, GitHub repo setup/teardown, storageState into BrowserContext. Use when writing C# API tests. Not for api-testing-js/java/python.

### `docs/src/api-testing-java.md`
Library-mode Java APIRequestContext: `playwright.request().newContext` with APIRequest.NewContextOptions baseURL/extraHTTPHeaders, RequestOptions.setData posts, APIResponse.ok(), Gson parsing, @BeforeAll/@AfterAll repo setup, storageState reuse. Use when writing JUnit 5 Java API tests. Not for api-testing-js.

### `docs/src/api-testing-js.md`
Playwright Test `request` fixture API testing: baseURL/extraHTTPHeaders in playwright.config.ts, proxy, request.post/get, beforeAll/afterAll repo setup, pre/postconditions alongside page tests, context.request vs isolated playwright.request cookie storage. Use when testing HTTP APIs from JS. Not for api-testing-python/java/csharp.

### `docs/src/api-testing-python.md`
pytest-playwright API tests: session-scoped api_request_context fixture wrapping `playwright.request.new_context(base_url, extra_http_headers)`, sync_api post/get with data=, .ok/.json() assertions, autouse repository fixture, storage_state reuse. Use when writing Python API tests. Not for api-testing-js.

### `docs/src/ci-intro.md`
Quick-start GitHub Actions walkthrough: generated .github/workflows/playwright.yml with checkout, setup-node, `npx playwright install --with-deps`, test run, upload-artifact playwright-report, globalTimeout vs timeout-minutes, logs, show-report, trace.playwright.dev, Azure Storage publishing. Use when adding a first workflow. Not for the full CI guide (ci.md).

### `docs/src/ci.md`
Full CI guide: workers:1 and globalTimeout, GitHub Actions (sharded matrix, containers, deployment_status, --only-changed), Azure Pipelines JUnit PublishTestResults, CircleCI, Jenkins, Bitbucket, GitLab, Cloud Build, Drone, browser-cache caveats, DEBUG=pw:browser, xvfb-run headed. Use when configuring CI providers or shards. Not for ci-intro.

### `docs/src/docker.md`
Playwright Docker images from mcr.microsoft.com (js/python/dotnet/java `vX-noble`, jammy, resolute): --ipc=host, --init, non-root pwuser plus seccomp_profile.json for the Chromium sandbox, `npx playwright run-server` remote connection, noVNC devcontainer, no Alpine/musl. Use when containerizing tests. Not for selenium-grid.

### `docs/src/junit-java.md`
Experimental JUnit 5 integration: @UsePlaywright injecting page/browserContext/browser/playwright/request fixtures; OptionsFactory with setHeadless/setContextOption/setApiRequestOptions; parallel class execution with one Playwright instance per thread. Use when running Java tests under JUnit. Not for accessibility-testing-java.

### `docs/src/selenium-grid.md`
Connect Playwright to a Selenium 4 Grid hub via SELENIUM_REMOTE_URL, with SELENIUM_REMOTE_CAPABILITIES/HEADERS JSON, SE_NODE_GRID_URL on nodes, DEBUG=pw:browser* logs, Chrome/Edge only, experimental CDP dependency, docker-selenium standalone or hub/node, Selenium 3 best-effort. Use when running against a Grid. Not for docker.
