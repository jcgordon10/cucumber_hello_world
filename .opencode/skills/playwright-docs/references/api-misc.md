# API — misc

Input devices, root object, exceptions, storage/MCP helpers, and the shared parameter catalog.

### `docs/src/api/class-clock.md`
Fake-time API installed per BrowserContext: install, fastForward, runFor, pauseAt, resume, setFixedTime, setSystemTime control Date, timers, and performance.now across pages and iframes. Use when tests need deterministic time. Not for the clock guide (docs/src/clock.md).

### `docs/src/api/class-coverage.md`
Chromium-only JS/CSS code coverage: startJSCoverage/stopJSCoverage/startCSSCoverage/stopCSSCoverage, with resetOnNavigation and reportAnonymousScripts options, feeding Istanbul reports. Use when measuring which scripts and stylesheets a page executed.

### `docs/src/api/class-debugger.md`
Debugger control via `BrowserContext.debugger`: requestPause, resume, next, runTo, pausedDetails, and the pausedStateChanged event for pausing script execution. Use when stepping through actions programmatically. Not for `Page.pause` at a call site.

### `docs/src/api/class-disposable.md`
Handle returned by methods like Page.addInitScript to undo the action later: dispose in JavaScript, close in Python, removing the init script or resource. Use when cleaning up injected scripts mid-test.

### `docs/src/api/class-error.md`
Python base exception (extends Exception) for all Playwright errors, exposing message, optional name, and stack; raised when operations abort, e.g. browser closing during Page.evaluate. Use when catching Playwright failures in Python. Not for TimeoutError or PlaywrightException.

### `docs/src/api/class-keyboard.md`
Virtual keyboard API: type for raw characters, press for key combos, down/up for held modifiers, insertText for input events without key events, with delay options. Use when typing text, shortcuts, or manual key holds. Not for touch or mouse input.

### `docs/src/api/class-logger.md`
Deprecated pluggable logging sink (JS only) with isEnabled and log, receiving name, severity, message, args, and hints via the `logger` launch option. Use only for legacy debug output. Not for current diagnostics; use tracing instead.

### `docs/src/api/class-mouse.md`
Main-frame CSS-pixel mouse control via page.mouse: move, down, up, click, dblclick, wheel, with button, clickCount, steps, delay. Use when simulating pointer movement, drags, or wheel scrolling. Not for touchscreen taps.

### `docs/src/api/class-playwright.md`
Root module object: chromium, firefox, webkit, devices, selectors, request, errors, plus create/close/stop. Entry point for launching browsers and configuring device emulation, selector engines, and API testing. Use when starting a Playwright session. Not for launch options (class-browsertype).

### `docs/src/api/class-playwrightexception.md`
Java and C# exception (extends RuntimeException) thrown when operations terminate abnormally, such as the browser closing during Page.evaluate; exposes getMessage/Message. Use when catching Playwright failures in Java or C#. Not for Python's Error class.

### `docs/src/api/class-timeouterror.md`
Exception (extends Error) raised when operations exceed their timeout, such as Locator.waitFor or BrowserType.launch; checkable via playwright.errors.TimeoutError or PlaywrightTimeoutError in Python. Use when distinguishing timeouts from other failures.

### `docs/src/api/class-touchscreen.md`
Emulates single-finger taps in main-frame CSS pixels via tap(x, y), dispatching touchstart/touchend; requires contexts created with hasTouch: true or it throws. Use when testing touch interactions. Not for multi-touch event emulation (docs/src/touch-events.md).

### `docs/src/api/class-webmcp.md`
Experimental WebMCP API (v1.64) from Frame.webmcp/Page.webmcp: tools() lists tools registered through navigator.modelContext, and callTool(name, input, timeout) invokes them. Use when driving pages exposing MCP tools. Not for CDP access (class-cdpsession).

### `docs/src/api/class-webstorage.md`
Async, browser-consistent localStorage/sessionStorage access for the current origin via Page.localStorage/Page.sessionStorage: items, getItem, setItem, removeItem, clear. Use when seeding or asserting stored web storage state. Not for cookies or storageState files.

### `docs/src/api/params.md`
Catalog of shared parameter/option object fragments referenced by `[param: ...]` placeholders across the API reference: waitUntil/timeout, input timeout/strict/force/position/modifiers, context options, storage state, cookies, viewport. Use when resolving an option link. Not a class with methods.
