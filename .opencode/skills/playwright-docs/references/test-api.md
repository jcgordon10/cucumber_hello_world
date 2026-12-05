# Test, Electron, and Android API

The runner's `test`/`testInfo`/config object types, the custom reporter interface, Electron automation, and Android device automation.

### `docs/src/electron-api/class-electron.md`
Electron automation entry point via `_electron`, the experimental namespace exported from playwright. Member `launch` with executablePath, args, cwd, env, timeout, plus context options (recordVideo, colorScheme, tracesDir). Use when driving a desktop Electron app with Playwright. Not for browser `chromium.launch`.

### `docs/src/electron-api/class-electronapplication.md`
Handle on a launched Electron app: control the main process and its windows. Members evaluate/evaluateHandle in the main process, firstWindow, windows, browserWindow, context, process, close, plus window/console/close events. Use when automating Electron main-process state or windows. Not for `_electron.launch` itself.

### `docs/src/mobile-api/class-android.md`
Android automation entry point via `_android`: connect to devices over ADB and drive Chrome for Android or Android WebView. Members devices, connect, launchServer, setDefaultTimeout. Requires ADB, Chrome 105+, and "Enable command line on non-rooted devices". Use when scripting Android devices. Not for iOS or desktop browsers.

### `docs/src/mobile-api/class-androiddevice.md`
A connected Android device (real or emulated) from Android.devices: tap, fill, swipe, drag, fling, screenshot, shell for ADB, installApk, launchBrowser, webView/webViews, input, model, serial, open. Use when interacting with native Android UI. Not for browser Page interaction after a WebView attaches.

### `docs/src/mobile-api/class-androidinput.md`
Low-level touch and key input on an Android device, reached through AndroidDevice.input: tap, drag, swipe, press, type send raw gestures and key events by coordinates. Use when selector-based device methods are insufficient. Not for Playwright page keyboard/mouse APIs.

### `docs/src/mobile-api/class-androidsocket.md`
Bidirectional socket to a process launched on an Android device, opened via AndroidDevice.open: write a Buffer, close, with data and close events. Use when talking to an on-device shell or service over a raw stream. Not for WebView pages.

### `docs/src/mobile-api/class-androidwebview.md`
A WebView open on an Android device, usually from AndroidDevice.webView: `page` attaches and returns a regular Playwright Page, plus pid, pkg, and a close event. Use when testing Android WebView content with Page APIs. Not for native device controls.

### `docs/src/test-api/class-fixtures.md`
Built-in fixtures injected into test/hook arguments: browser, context, page, request, browserName, plus experimental mount for component testing. Fixtures are per test, with browser shared across a worker. Use when looking up built-in fixture types or mount. Not for defining custom fixtures (test.extend) or `use` options.

### `docs/src/test-api/class-fullconfig.md`
Resolved configuration available at runtime via TestInfo.config and passed to reporters, distinct from the authored config file: projects, configFile, rootDir, workers, shard, version, argv, filteredProjects, reporter, webServer. Use when reading effective config during a run. Not for writing defineConfig options.

### `docs/src/test-api/class-fullproject.md`
Runtime representation of one resolved project, reachable via TestInfo.project, WorkerInfo.project, and reporters: name, outputDir, testDir, use, retries, timeout, workers, dependencies, teardown, metadata, snapshotDir. Use when inspecting the active project at runtime. Not for authoring `projects` entries.

### `docs/src/test-api/class-location.md`
Source-code position where a TestCase or Suite is defined: only file, line, and column. Use when reporting or filtering tests by definition site, or reading TestInfo.line/Location values. Not for runtime error stacks (TestError.location).

### `docs/src/test-api/class-test.md`
The Playwright Test `test` function object: test() call, describe (with serial/parallel/configure/skip/only/fixme), hooks beforeAll/beforeEach/afterEach/afterAll, step, extend, and modifiers skip/fixme/fail/slow/use/setTimeout. Use for test structure APIs. Not for the test-*.md user guides.

### `docs/src/test-api/class-testconfig.md`
Format of the config file passed to defineConfig: testDir, timeout, projects, use, reporter, retries, workers, webServer, globalSetup, expect, snapshotPathTemplate, shard, updateSnapshots. Use when writing playwright.config. Not the resolved runtime config (class-fullconfig).

### `docs/src/test-api/class-testinfo.md`
Per-test metadata and control passed as the second test/hook argument: title, annotations, attachments, outputPath, outputDir, project, config, retry, workerIndex, parallelIndex, status, errors, plus attach/skip/fail/fixme/slow/setTimeout/snapshotPath. Use for per-test reporting and artifacts. Not for the test() declaration object.

### `docs/src/test-api/class-testinfoerror.md`
Error information exposed through TestInfo.error/TestInfo.errors during a test: message, stack, value for non-Error throws, cause, and errorContext such as the aria snapshot from a failed matcher. Use when inspecting failures inside a test. Not for reporter-side TestError.

### `docs/src/test-api/class-testoptions.md`
Per-project `use` options configuring browser, context, and environment, set via TestConfig.use, TestProject.use, or Test.use: baseURL, headless, viewport, launchOptions, contextOptions, trace, video, screenshot, storageState, actionTimeout, navigationTimeout, testIdAttribute, channel. Use for runtime test options. Not for runner config like retries.

### `docs/src/test-api/class-testproject.md`
Format of one entry in TestConfig.projects for running tests under multiple configurations: name, use, testDir, testMatch, testIgnore, retries, timeout, workers, dependencies, teardown, expect, webServer, snapshotDir. Use when authoring per-project config. Not the resolved FullProject.

### `docs/src/test-api/class-teststepinfo.md`
Per-step metadata passed into a Test.step callback: attach for step-scoped attachments, skip with condition/reason, annotations, and titlePath. Use when conditionally skipping or attaching inside a step. Not for test-level TestInfo.

### `docs/src/test-api/class-workerinfo.md`
Worker-scoped fixture information about the process running tests, a subset of TestInfo: workerIndex (unique, changes on restart), parallelIndex (stable per slot), project, config. Use in worker-scoped fixtures for per-worker resources. Not for per-test metadata.

### `docs/src/test-reporter-api/class-reporter.md`
The custom reporter interface: implement a class with optional event methods and export it as default. Methods onBegin, onEnd, onTestBegin, onTestEnd, onStepBegin, onStepEnd, onError, onExit, onStdOut, onStdErr, printsToStdio, preprocess. Use when building a reporter. Not for configuring reporters (test-reporters-js).

### `docs/src/test-reporter-api/class-suite.md`
A group of tests in the reporter hierarchy: root suite, one per project, then file and describe suites. Members allTests, entries, tests, suites, title, titlePath, location, parent, project, type. Use when walking the suite tree in onBegin. Not for a single test's results.

### `docs/src/test-reporter-api/class-testcase.md`
Reporter-side representation of one test() declaration, duplicated per project and repeat: title, titlePath, location, id, tags, annotations, expectedStatus, results, retries, timeout, parent, repeatEachIndex, plus ok and outcome. Use in reporter events to inspect tests. Not the runtime TestInfo.

### `docs/src/test-reporter-api/class-testerror.md`
Error details attached to reporter results and steps: message, stack, value, cause, location in source, and snippet with highlighted code. Use when a reporter formats failures from TestResult.error/TestStep.error. Not for in-test TestInfoError.

### `docs/src/test-reporter-api/class-testresult.md`
Outcome of one TestCase run, available in onTestEnd and as TestCase.results: status, duration, error/errors, retry, startTime, stdout, stderr, steps, attachments, annotations, workerIndex, parallelIndex. Use when reporting per-attempt results. Not the test definition.

### `docs/src/test-reporter-api/class-testrun.md`
Run control available only during Reporter.preprocess: decide which tests execute and their expected status. Members exclude, skip, fail, fixme, mode for suite execution mode, and skipSharding. Setup/teardown projects cannot be changed. Use for dynamic test selection in a reporter. Not for onBegin.

### `docs/src/test-reporter-api/class-teststep.md`
A step inside a TestResult, nested via parent and steps: title, titlePath, category (expect, fixture, hook, pw:api, test.step), duration, location, error, params, annotations, attachments, subtitle. Use when reporters render step trees. Not for authoring test.step calls.
