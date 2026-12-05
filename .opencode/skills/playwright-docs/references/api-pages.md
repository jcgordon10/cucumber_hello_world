# API — browser and pages

`docs/src/api/class-browser*`, `class-page`, `class-frame*`, `class-worker`, CDP, and page-attached objects. Library-mode API (works with or without the test runner).

### `docs/src/api/class-browser.md`
The launched browser process: owns contexts and pages, reports connectivity. Members `newContext`, `newPage`, `close`, `contexts`, `isConnected`, `startTracing`/`stopTracing`, `bind`/`unbind`. Use for lifecycle, version, or creating a CDP session on a running browser. Not for launching (class-browsertype).

### `docs/src/api/class-browsercontext.md`
Isolated incognito-like session with its own cookies, storage, permissions, and routing; popups inherit it. Members `newPage`, `cookies`/`addCookies`, `route`, `storageState`/`setStorageState`, `grantPermissions`, `exposeFunction`. Use for session isolation, auth-state reuse, or context-wide interception. Not for a single tab (class-page).

### `docs/src/api/class-browserserver.md`
Node.js-only handle to a browser started with `launchServer`, exposing the process and connect endpoint. Members `wsEndpoint`, `process`, `close`, `kill`, and the `close` event. Use when running Playwright as a remote browser server and passing the websocket URL to `connect`. Not for the browser itself (class-browser).

### `docs/src/api/class-browsertype.md`
Per-engine entry point (chromium, firefox, webkit) for starting or attaching. Members `launch`, `launchPersistentContext`, `launchServer`, `connect`, `connectOverCDP`, `executablePath`, `name`. Use when launching a browser, using a persistent user-data dir, or connecting over CDP/websocket. Not for the resulting process (class-browser).

### `docs/src/api/class-cdpsession.md`
Raw Chrome DevTools Protocol channel: send arbitrary protocol methods and subscribe to protocol events. Members `send`, `on`/`off`, `event`, `detach`, and the `close` event. Use for Chromium-only behavior not covered by the high-level API (Animation, Network, Page domains). Not for Playwright's own events (Page).

### `docs/src/api/class-cdpsessionevent.md`
C#-only typed wrapper for a named CDP event and payload, returned by `CDPSession.event`. Members `onEvent` and `eventName`. Use when writing .NET code needing strongly-typed CDP subscriptions instead of string-based `on`. Not for JS/Python CDP work.

### `docs/src/api/class-consolemessage.md`
A single console.log/warn/error entry from a page or worker, delivered via the Page `console` event. Members `text`, `type`, `args`, `location`, `page`, `worker`, `timestamp`. Use when asserting on browser console output or collecting page errors. Not for uncaught exceptions (Page `pageError`).

### `docs/src/api/class-dialog.md`
A native modal (alert, confirm, prompt, beforeunload) blocking the page, dispatched by the Page `dialog` event; unhandled dialogs auto-dismiss. Members `accept`, `dismiss`, `message`, `type`, `defaultValue`, `page`. Use when a test must answer or reject a JS dialog. Not for in-page HTML modals (ordinary locators).

### `docs/src/api/class-download.md`
A file download started by the page, emitted by the Page `download` event and deleted when its context closes. Members `saveAs`, `path`, `suggestedFilename`, `createReadStream`, `cancel`, `delete`, `failure`, `url`. Use when capturing a file triggered by a click and saving it to disk.

### `docs/src/api/class-filechooser.md`
Handle to a native file-picker opened by the page, emitted by the Page `fileChooser` event. Members `setFiles`, `isMultiple`, `element`, `page`. Use when uploading through an `<input type=file>` that opens a dialog. Not for direct `setInputFiles` (input.md).

### `docs/src/api/class-frame.md`
A frame in the page's frame tree, including the main frame and every iframe; carries the legacy selector-based action API. Members `goto`, `locator`, `evaluate`, `waitForSelector`, `waitForURL`, `childFrames`, `frameLocator`, `content`. Use when targeting an iframe by Frame object or driving mainFrame(). Not for iframe-scoped locators (class-framelocator).

### `docs/src/api/class-framelocator.md`
A lazy view onto an iframe that scopes locators inside it, created by `page.frameLocator()` or `locator.contentFrame()`. Members `locator`, `getByRole`, `getByText`, nested `frameLocator`, `first`, `nth`, `owner`. Use when locating elements inside iframes with strict, retrying locators. Not for navigating frames (class-frame).

### `docs/src/api/class-page.md`
A single browser tab (or Chromium extension background page): navigation, locators, screenshots, PDF, network interception. Members `goto`, `locator`, `screenshot`, `route`, `waitForURL`, `pdf`, `context`, plus console/dialog/download/popup events. Use for anything you do to a tab. Not the how-to guide (docs/src/pages.md).

### `docs/src/api/class-screencast.md`
Live page capture (v1.59+): records video to a file and/or streams JPEG frames to a callback, with overlay and chapter annotations for demos. Members `start`, `stop`, `showOverlay`, `showChapter`, `showActions`, `hideActions`. Use for annotated recordings or real-time frame feeds. Not for per-context video (class-video).

### `docs/src/api/class-tracing.md`
Records a Playwright trace (trace.zip) of operations, DOM snapshots, screenshots, and network, openable in Trace Viewer; also HAR and trace chunks. Members `start`, `stop`, `startChunk`/`stopChunk`, `startHar`/`stopHar`, `group`. Use when debugging failures or attaching artifacts. Not for video or screencasts.

### `docs/src/api/class-video.md`
The video file for a page whose context was created with `recordVideo`; written on context close. Members `path`, `saveAs`, `delete`. Use when you need the recorded WebM location or to export it. Not for live frame capture (class-screencast) or tracing.

### `docs/src/api/class-worker.md`
A WebWorker or ServiceWorker belonging to a page, emitted by the Page `worker` event, with its own JS execution context. Members `evaluate`, `evaluateHandle`, `url`, `waitForClose`, `waitForConsoleMessage`, console/close events. Use when running code inside a worker or waiting for it to finish.
