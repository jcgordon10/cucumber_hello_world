# API — locators and assertions

`class-locator`, the handle classes, custom selector engines, and every `expect(...)` matcher family.

### `docs/src/api/class-elementhandle.md`
Legacy in-page DOM element handle from `page.$`/`querySelector`, extends JSHandle and auto-disposes on navigation. Members click, fill, boundingBox, waitForSelector, selectOption. Use when maintaining code that already holds an ElementHandle. Not for new element queries (class-locator).

### `docs/src/api/class-functionassertions.md`
C#-only retrying block assertion created by `Expect(...)`. Single member `toPass` reruns a callback until it stops throwing or times out, then throws PlaywrightAssertionException. Use when polling arbitrary C# code or API calls. Not for locator or page matchers.

### `docs/src/api/class-genericassertions.md`
JS `expect(value)` matchers for arbitrary values: toBe, toEqual, toContain, toThrow, toMatchObject, plus not/resolves/rejects and asymmetric matchers any/objectContaining/stringMatching. Use when asserting plain JavaScript values. Not for DOM state (class-locatorassertions).

### `docs/src/api/class-jshandle.md`
Handle to an in-page JavaScript object from `page.evaluateHandle`, pinning it against garbage collection. Members asElement, evaluate, getProperties, jsonValue, dispose. Use when passing non-DOM objects between evaluate calls. Not for DOM elements (class-elementhandle).

### `docs/src/api/class-locator.md`
Central recommended element API: lazy, auto-waiting, retryable queries. Members getByRole, filter, nth, click, fill, frameLocator, count, waitFor. Use when finding or interacting with page elements. Not for raw handles (class-elementhandle) or selector syntax (other-locators.md).

### `docs/src/api/class-locatorassertions.md`
Web-first `expect(locator)` matchers that auto-retry: toBeVisible, toHaveText, toContainText, toHaveAttribute, toHaveCount, toHaveScreenshot, toMatchAriaSnapshot, with `.not`. Use when asserting locator or element state. Not for page-level assertions (class-pageassertions).

### `docs/src/api/class-pageassertions.md`
`expect(page)` matchers: toHaveURL, toHaveTitle, toHaveScreenshot, toMatchAriaSnapshot, plus `.not`. Use when asserting navigation, page title, or full-page screenshots. Not for element-level state (class-locatorassertions).

### `docs/src/api/class-playwrightassertionexception.md`
C# exception thrown when an assertion times out or fails; extends PlaywrightException so generic catch blocks handle it. No members beyond the inherited message. Use when catching or rethrowing failed assertions. Not for the expect factory (class-playwrightassertions).

### `docs/src/api/class-playwrightassertions.md`
The expect factory: expectLocator, expectPage, expectAPIResponse, expectGeneric, expectFunction, setDefaultAssertionTimeout. Creates web-first assertions that wait and retry. Use when looking up how `expect`/`assertThat` is constructed. Not for matcher inventories (class-locatorassertions).

### `docs/src/api/class-selectors.md`
Register custom selector engines with `selectors.register(name, engine)` supplying query/queryAll, used through a `name=` prefix, plus setTestIdAttribute. Use when adding a custom selector engine or changing the test-id attribute. Not for locator syntax guidance (docs/src/other-locators.md).

### `docs/src/api/class-snapshotassertions.md`
JS `toMatchSnapshot` compares a string or Buffer (often a screenshot) against files in the snapshots directory, with threshold and maxDiffPixels; test-runner only. Use for file-based snapshot or visual comparison. Not for aria snapshots (locatorassertions.toMatchAriaSnapshot).
