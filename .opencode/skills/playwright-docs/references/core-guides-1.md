# Core guides A

Locators, pages, contexts, frames, navigation, network, events, and input — the everyday library mechanics.

### `docs/src/actionability.md`
Auto-waiting before click/fill/check requires Visible, Stable, Receives Events, Enabled, Editable, Not Inert; failure raises `TimeoutError`; per-action check matrix, `force` option, auto-retrying assertions. Use when a click times out on a covered, disabled, or animating element. Not for navigation load timing.

### `docs/src/browser-contexts.md`
BrowserContext is an incognito-like isolated profile; each test gets a fresh context and default page, so cookies, local/session storage never leak between tests. Shows browser.newContext() and two contexts for multi-user cases. Use when tests interfere through shared state. Not for installing browsers (browsers.md) or emulation (emulation.md).

### `docs/src/browsers.md`
Installing and managing browser binaries: `npx playwright install`, install-deps/--with-deps, `--only-shell` headless shell, `channel: chrome|msedge`, PLAYWRIGHT_BROWSERS_PATH, proxy/CDN env vars, `--list`, uninstall. Use when an executable is missing or you need a branded channel. Not for isolated sessions (browser-contexts.md).

### `docs/src/dialogs.md`
alert/confirm/prompt are auto-dismissed unless a `page.on('dialog')` handler calls Dialog.accept()/dismiss(); an unhandled listener stalls the click. Also beforeunload with runBeforeUnload and detecting window.print. Use when a modal blocks interaction. Not for downloads (downloads.md).

### `docs/src/downloads.md`
`Page.download` fires for downloaded attachments; start waitForEvent('download') before the click, then saveAs()/suggestedFilename()/path(). `downloadsPath` sets the temp folder; files are deleted when the context closes. Use when verifying a downloaded file. Not for uploads (input.md).

### `docs/src/emulation.md`
Context-level emulation: devices registry, viewport, deviceScaleFactor, isMobile, hasTouch, locale, timezoneId, permissions, geolocation, colorScheme, reducedMotion, forcedColors, contrast, offline, javaScriptEnabled, userAgent; page.emulateMedia per page. Use when testing locales, dark mode, or mobile. Not for test isolation.

### `docs/src/evaluating.md`
`page.evaluate` runs a function inside the page and returns serializable results. Page and test run in separate environments, so pass values as arguments rather than closing over test variables; promises awaited; handles mixable; addInitScript runs before load. Use when reading DOM state. Not for handle lifetime (handles.md).

### `docs/src/events.md`
Waiting for and subscribing to page events: waitForRequest, `waitForEvent('popup')`, page.on/off for request/requestfinished, one-off page.once. Start the wait before the triggering action, without awaiting. Use when a popup or event may fire during a click. Not for mocking traffic (network.md).

### `docs/src/frames.md`
`page.frameLocator()` locates inside an iframe and chains getByRole/getByLabel; `page.frame(name)` or `frame({ url })` returns a Frame object for direct interaction. Page-level actions default to the main frame. Use when an element lives inside an iframe. Not for shadow DOM piercing (locators.md).

### `docs/src/handles.md`
JSHandle and ElementHandle reference live page objects from the Playwright process; create with evaluateHandle/waitForSelector/querySelector, release with dispose. Handles go stale after navigation or re-render, unlike locators, so ElementHandle use is discouraged. Use for heavy DOM traversal on static pages. Not for normal actions (locators.md).

### `docs/src/input.md`
User actions: fill for text/date/time inputs, check/setChecked, selectOption, mouse clicks, pressSequentially vs press for shortcuts, setInputFiles with paths/directories/in-memory buffers, focus, dragTo, scrolling. Use when typing, clicking, or uploading. Not for auto-wait rules (actionability.md).

### `docs/src/locators.md`
Recommended getByRole, getByText, getByLabel, getByPlaceholder, getByAltText, getByTitle, getByTestId; chaining, filter({hasText, has}), first/last/nth, list counting, strictness (action throws on >1 match). Use when writing resilient selectors. Not for CSS/XPath (other-locators.md) or the Locator API.

### `docs/src/navigations.md`
`page.goto` waits for load and follows client-side redirects; waitForURL handles multi-step navigations. Explains hydration races, why BFCache is disabled, and navigation vs loading phases with DOMContentLoaded/load. Use when goto hangs, times out, or a click triggers several navigations. Not for frames or route mocking.

### `docs/src/network.md`
Monitor and modify traffic: page.route/context.route with abort/fulfill/continue; request and response events; waitForResponse; httpCredentials; proxy; glob URL patterns; WebSocket routing. Use when mocking an API or inspecting a failing request. Not for generic event subscription (events.md).

### `docs/src/other-locators.md`
Selectors beyond the recommended ones: `css=` with :has-text(), :text-is(), :text-matches(), :visible, :nth-match(); XPath `//`; nth=; parent `..`; legacy `text=`; id/data-testid shortcuts. Use when a CSS or XPath selector is required. Not for getByRole/getByText (locators.md) or the Locator API.

### `docs/src/pages.md`
`context.newPage()` creates a tab; a context holds many pages sharing emulation and routes. `context.on('page')` or waitForEvent('page') catches new tabs and target="_blank" popups, including ones opened after the fact. Use when a click opens a new tab. Not for the Page class reference (api/class-page.md).
