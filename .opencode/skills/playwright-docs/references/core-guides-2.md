# Core guides B

Auth, time, mocking, page objects, screenshots/video, tracing, debugging, codegen, and platform-specific guides.

### `docs/src/aria-snapshots.md`
YAML accessibility-tree snapshot assertions with toMatchAriaSnapshot: roles, names, /url, [level]/[checked] attributes, regex names, /children modes contain/equal/deep-equal/empty, --update-snapshots with --update-source-method. Use when asserting whole-page structure. Not for pixel diffs (test-snapshots).

### `docs/src/auth.md`
Reuse signed-in state via storageState: setup project plus dependencies, one account per parallel worker with parallelIndex, multiple roles, API-request login, passkeys, indexedDB: true. Reset with `{cookies: [], origins: []}`; sessionStorage needs addInitScript. Use when tests repeat logins.

### `docs/src/chrome-extensions-js-python.md`
Load unpacked Manifest v3 extensions in Chromium-only launchPersistentContext with --load-extension/--disable-extensions-except, channel 'chromium' for headless; read serviceWorkers() for the extensionId and open chrome-extension:// pages. Not for persistent-profile login state (auth.md).

### `docs/src/clock.md`
Fake time with page.clock: setFixedTime (Date.now only), install then pauseAt/fastForward/runFor/resume, setSystemTime as last resort; install before any Date, setTimeout, requestAnimationFrame or performance call. Use when testing timeouts, inactivity logout, or scheduled timers.

### `docs/src/codegen-intro.md`
60-second tour of `npx playwright codegen`: browser plus Inspector record click/fill, assert visibility/text/value, copy or clear, Pick Locator to hover/select/edit/copy. Use for a first recording; full flags live in codegen.md.

### `docs/src/codegen.md`
Full test generator reference: codegen CLI plus VS Code Record new/Record at cursor/Pick locator; --viewport-size, --device, --color-scheme, --timezone, --geolocation, --lang, --save-storage/--load-storage, --user-data-dir, --http-credentials; page.pause for custom setups. Not for viewing traces.

### `docs/src/debug.md`
Debug runs with PWDEBUG=1 or `npx playwright test --debug`: headed browser, no timeout, Inspector stepping, live locator editing, actionability logs; PWDEBUG=console exposes playwright.$/$$/inspect/locator/selector; DEBUG=pw:api logs; headless:false and slowMo. Use when stepping through a failing action. Not for post-mortem traces (trace-viewer.md).

### `docs/src/extensibility.md`
Register custom selector engines with selectors.register before creating pages: query/queryAll, 'tag=' prefix, `{contentScript: true}` to isolate from page tampering; worker-scoped auto fixture registers once. Use when built-in role/text/test-id locators cannot target your elements.

### `docs/src/mock-browser-js.md`
Mock unsupported or experimental browser APIs (e.g. navigator.getBattery) by overriding globals in page.addInitScript before load; Object.defineProperty for read-only props, exposeFunction to record calls, mock objects firing chargingchange/levelchange. Not for HTTP mocking (mock.md).

### `docs/src/mock.md`
Intercept and modify HTTP(S) traffic: page.route with route.fulfill, route.fetch then patched JSON, routeFromHAR record/update/replay with .zip archives, open --save-har, routeWebSocket with connectToServer. Use when stubbing API responses. Not for browser API mocks (mock-browser-js.md).

### `docs/src/pom.md`
Page object model pattern: a class wraps Page, holds locators in the constructor, exposes goto/getStarted helpers reused across specs; same shape in Java, Python, C#, or a JS library build. Use when selectors repeat across many tests.

### `docs/src/screenshots.md`
page.screenshot to file, fullPage for scrollable pages, buffer capture for base64 or pixel diffing, locator.screenshot for single elements; format, clip, quality, mask options in the API. Use when capturing images. Not for toHaveScreenshot visual comparisons (test-snapshots).

### `docs/src/service-workers-js-python.md`
Chromium-only service worker handling: block with serviceWorkers: 'block'/service_workers='block'; context.waitForEvent('serviceworker') fires before control, so wait for controllerchange; worker requests routable but request.frame()/response.frame() throw. Not for plain network mocking (network.md).

### `docs/src/touch-events.md`
Dispatch synthetic touchstart/touchmove/touchend via locator.dispatchEvent with touches/changedTouches/targetTouches to emulate pan and pinch on mobile emulation; dispatchEvent does not set isTrusted. Not for tap/swipe helpers (api/class-touchscreen.md).

### `docs/src/trace-viewer-intro-csharp.md`
C# quickstart: start Context.Tracing with Title/Screenshots/Snapshots/Sources in SetUp and StopAsync to a per-test .zip in playwright-traces for MSTest/NUnit/xUnit, then show-trace. Use for the .NET first trace.

### `docs/src/trace-viewer-intro-java-python.md`
Java and Python quickstart: pytest --tracing on/off/retain-on-failure writes trace.zip to test-results; otherwise context.tracing().start/stop with screenshots/snapshots/sources; open with show-trace or trace.playwright.dev. Use for a first trace in these languages.

### `docs/src/trace-viewer-intro-js.md`
TypeScript quickstart: default trace 'on-first-retry' with retries 2 on CI, `npx playwright test --trace on` locally, then show-report and click the trace icon. Use for the JS first-trace path. Not the full feature reference (trace-viewer.md).

### `docs/src/trace-viewer.md`
Trace viewer reference: `npx playwright show-trace` for local/remote/uploaded traces; trace modes on-first-retry, on-all-retries, retain-on-failure, on, off; Actions, Screenshots, Snapshots, Source, Call, Log, Errors, Console, Network, Metadata, Attachments tabs. Use when analysing a trace.zip.

### `docs/src/videos.md`
Record video per test with video: 'on'|'off'|'retain-on-failure'|'on-first-retry', or recordVideo {dir, size} on newContext; files save on context close; show {actions, test} annotates with outlines, subtitles, level, position. Use when capturing test footage.

### `docs/src/webview2.md`
Automate Microsoft Edge WebView2 over CDP: start with WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS=--remote-debugging-port and a per-test WEBVIEW2_USER_DATA_FOLDER, then chromium.connectOverCDP and take contexts()[0].pages()[0]; fixtures for JS/Python/Java/C#. Use on Windows desktop apps.
