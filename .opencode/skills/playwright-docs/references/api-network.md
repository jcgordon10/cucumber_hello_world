# API — network and HTTP

HTTP clients, page requests/responses, route interception, WebSockets, multipart forms, and WebAuthn credentials.

### `docs/src/api/class-apirequest.md`
Factory for HTTP test clients: `playwright.request.newContext()` builds an isolated APIRequestContext with its own cookie jar, proxy, client certificates, extra headers, and failOnStatusCode. Use when creating a standalone HTTP client outside a browser. Not for a page's own traffic (class-request).

### `docs/src/api/class-apirequestcontext.md`
HTTP client for API testing: get/post/put/patch/delete/head/fetch, addCookies/cookies, storageState, dispose, tracing. `context.request`/`page.request` share the browser cookie jar; `newContext` isolates. Use when calling REST endpoints or seeding state. Not for observing page traffic (class-request).

### `docs/src/api/class-apiresponse.md`
Response returned by APIRequestContext calls: status, ok, headers/headersArray, text/body, json, url, dispose, timing. Use when asserting on REST results or reading API payloads. Not for responses received by a page during navigation (class-response).

### `docs/src/api/class-apiresponseassertions.md`
`expect(response)` matchers for API tests: toBeOK()/isOK()/to_be_ok() plus `not` negation. Use when asserting an APIResponse status is 2xx across JS, C#, Java, and Python. Not for locator or page assertions.

### `docs/src/api/class-credentials.md`
Virtual WebAuthn authenticator scoped to a BrowserContext: create() seeds a passkey, get() reads one back, delete() removes it, install() answers navigator.credentials.create/get in the page. Use when testing passkeys. Not for HTTP basic auth (httpCredentials).

### `docs/src/api/class-formdata.md`
Form builder for APIRequestContext in Java, C#, and Python only: append(), set(), create(), sending urlencoded or multipart bodies with file paths or payloads. Use when posting HTML forms or uploads. Not for JSON bodies (setData) or JavaScript, which uses native FormData.

### `docs/src/api/class-request.md`
A page's outgoing network request: url, method, headers/allHeaders, postData/postDataJSON, resourceType, frame, isNavigationRequest, failure, redirectedFrom/To, response(), sizes, timing. Use when inspecting traffic from page events. Not for making HTTP calls (class-apirequestcontext).

### `docs/src/api/class-requestoptions.md`
Java-only builder for APIRequestContext calls: create(), setData, setForm, setMultipart, setHeader, setQueryParam, setMethod, setTimeout, setMaxRetries, setFailOnStatusCode, setIgnoreHTTPSErrors. Use when writing Java API requests. Not for JS, Python, or C#, which use plain option objects.

### `docs/src/api/class-response.md`
A response received by the page: status, ok, url, headers/headersArray/headerValue, body/text/json, request, frame, finished, fromServiceWorker, serverAddr, httpVersion. Use when asserting on navigation or resource responses. Not for API client results (class-apiresponse).

### `docs/src/api/class-route.md`
Handler for a request intercepted by `page.route`/`context.route`: fulfill() with status and body, continue() with overrides, fallback(), fetch() for the real response, abort(), request. Use when mocking or modifying HTTP network. Not for WebSocket traffic (class-websocketroute).

### `docs/src/api/class-weberror.md`
An unhandled page exception delivered by the BrowserContext `weberror` event: error() message, page(), location(). Use when collecting uncaught JavaScript errors in tests. Not for a failed network request (request.failure).

### `docs/src/api/class-websocket.md`
A live WebSocket connection in the page: url, isClosed, waitForFrameSent/waitForFrameReceived, and close/frameSent/frameReceived/socketError events. Use when observing frames. Not for intercepting, mocking, or answering frames (class-websocketroute).

### `docs/src/api/class-websocketframe.md`
C# and Java wrapper for a WebSocket frame: text() for string payload, binary() for Buffer. Use when reading payloads from frameSent/frameReceived events in those languages. Not for JavaScript or Python, which deliver raw strings or buffers.

### `docs/src/api/class-websocketroute.md`
Handler for a socket routed with page.routeWebSocket/context.routeWebSocket: onMessage, onClose, send, close, connectToServer, url, protocols. Mock the server or modify frames. Use when stubbing WebSocket servers. Not for HTTP routes (class-route).
