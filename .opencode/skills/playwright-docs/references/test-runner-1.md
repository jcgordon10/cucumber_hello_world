# Test runner — configuration

Playwright Test (JS/TS) config file, CLI, projects, `use` options, fixtures, setup/teardown, parallelism, retries, timeouts, TypeScript, and web servers.

### `docs/src/test-annotations-js.md`
Tags (`@fast`) and annotations: test.skip/fail/fixme/slow/only, test.describe grouping, conditional skip, annotation objects with type/description, runtime test.info().annotations. Filter with --grep/--grep-invert; tags need `@`. Use when marking tests skipped, expected-failing, slow, or tagged. Not for retries or timeouts.

### `docs/src/test-cli-js.md`
`npx playwright test` flags: --grep, --project, --workers, --retries, --shard, --repeat-each, --update-snapshots, --last-failed, --only-changed, --test-list, --debug, --ui; also show-report, install/install-deps, codegen, show-trace, merge-reports, clear-cache. Gotcha: `-c` names a config file or test directory. Use when looking up a command or flag. Not for config syntax.

### `docs/src/test-configuration-js.md`
playwright.config.ts top-level keys: testDir, fullyParallel, forbidOnly, retries, workers, globalTimeout, reporter, projects, testMatch/testIgnore, outputDir, globalSetup/globalTeardown, timeout, expect.toHaveScreenshot. Gotcha: runner options are top-level, not inside `use`; expect timeout (5s) differs from test timeout (30s). Use when writing the config file. Not for per-project `use` options.

### `docs/src/test-fixtures-js.md`
`base.extend<Fixtures>` custom fixtures, built-in page/context/browser/request, overriding page, worker-scoped `{scope:'worker'}` vs test scope, `auto:true`, fixture timeout, option fixtures, execution order, the array-option gotcha. Use when sharing setup across tests or workers. Not for one-time project setup.

### `docs/src/test-global-setup-teardown-js.md`
Two approaches: recommended project dependencies (setup project, testMatch, dependencies, teardown, --no-deps) with reports/traces/fixtures; or globalSetup/globalTeardown functions taking FullConfig, writing storageState/process.env. Gotcha: globalSetup gets no report, trace, or fixtures. Use when running one-time project setup. Not for per-test fixtures.

### `docs/src/test-parallel-js.md`
Worker processes, fullyParallel, workers config/--workers, describe.configure({mode:'parallel'|'serial'}), test locks including -exclusive-, maxFailures, workerIndex/parallelIndex, TEST_WORKER_INDEX, test lists, avoiding shared state. Gotcha: workers restart after a failure. Use when tuning worker count or test order. Not for sharding across machines.

### `docs/src/test-parameterize-js.md`
Parameterize with forEach over data arrays, hooks inside or outside loops, option fixtures `{option:true}` set per project use:{person}, environment variables, dotenv, CSV via csv-parse. Gotcha: test names must be unique; each iteration is a separate test. Use when generating tests from data or running one suite with different options. Not for tsconfig setup.

### `docs/src/test-projects-js.md`
`projects` array for multiple browsers and devices (devices[...], channel msedge/chrome), --project filter, per-project retries/timeout/baseURL, testMatch/testIgnore splitting, dependencies and teardown. Gotcha: projects run in parallel; a failed dependency skips dependents. Use when running the same tests on several browsers or environments. Not for plain config basics.

### `docs/src/test-retries-js.md`
retries config and --retries, flaky vs failed classification, testInfo.retry, describe.configure({retries}), conditional retries with count/condition regex, retryStrategy immediate/deferred/isolated, serial-mode group reruns. Gotcha: a failure discards the worker and reruns beforeAll. Use when handling flaky tests. Not for sharding.

### `docs/src/test-sharding-js.md`
`--shard=1/4` splits a suite across machines, fullyParallel balancing at test vs file level, blob reporter, merge-reports CLI, GitHub Actions matrix, per-environment tags. Gotcha: without fullyParallel whole files land on one shard; statically skipped tests are not counted. Use when distributing one suite across CI jobs. Not for retries.

### `docs/src/test-timeouts-js.md`
Test timeout 30s, expect timeout 5s, globalTimeout, test.setTimeout, test.slow, testInfo.setTimeout, per-assertion timeout, actionTimeout/navigationTimeout, fixture timeout, separate beforeAll/afterAll hook timeout. Gotcha: fixture setup counts toward the test timeout. Use when tests time out. Not for retries.

### `docs/src/test-typescript-js.md`
TypeScript works out of the box; Playwright transforms but does not type-check, so run `tsc --noEmit`. Supported tsconfig options, paths mapping, JSX, useDefineForClassFields, per-file tsconfig resolution, the tsconfig config key, --tsconfig, manual compile with outDir. Use when setting up tsconfig or path aliases. Not for parameterizing tests.

### `docs/src/test-use-options-js.md`
`use:{}` browser/context options: baseURL, storageState, viewport, locale, timezoneId, geolocation, permissions, colorScheme, proxy, httpCredentials, ignoreHTTPSErrors, screenshot, trace, video modes, actionTimeout, channel, headless, testIdAttribute, launchOptions; scopes global/project/test.use(). Use when configuring trace/video/viewport or context inheritance. Not for top-level runner options.

### `docs/src/test-webserver-js.md`
webServer config: command, url, deprecated port, reuseExistingServer, timeout, stdout/stderr, env, gracefulShutdown, wait regex with named captures into process.env, name, multiple servers as an array, project-level webServer, pairing with baseURL. Gotcha: top-level servers start for all projects. Use when launching a dev server before tests. Not for global setup or fixtures.
