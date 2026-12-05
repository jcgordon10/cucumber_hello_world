# Test runner — assertions, reporting, debugging

Assertions per language, component testing, reporters, visual snapshots, UI Mode, and Testing Library migration.

### `docs/src/test-assertions-csharp-java-python.md`
Python/Java/.NET `expect` wrappers: to_be_visible, hasText, ToHaveTextAsync, toMatchAriaSnapshot, ToPassAsync, expect.soft, custom timeout via set_options/setDefaultAssertionTimeout/SetDefaultExpectTimeout, custom messages, pytest-playwright 0.8.0+. Use when asserting in non-JavaScript languages. Not for JS/TS matchers.

### `docs/src/test-assertions-js.md`
JS/TS `expect`: toBeVisible, toHaveText, toHaveScreenshot, toMatchAriaSnapshot, toBeOK, generic toEqual/toContain, asymmetric matchers (expect.any, arrayContaining), `.not`, expect.soft, expect.configure({timeout, soft}), expect.poll, expect.toPass, expect.extend. Use when writing or extending Playwright JS assertions.

### `docs/src/test-components-js.md`
Experimental component testing through the `mount` fixture, story gallery, `*.story.tsx` exports, component.update(props), component.unmount(), baseURL, serviceWorkers:'block', reuseContext, story ids; migration from removed @playwright/experimental-ct-* packages. Use when mounting isolated components. Not for Testing Library migration.

### `docs/src/test-reporters-js.md`
Configuring `reporter`: list, line, dot, failures, html, blob, json, junit, perfetto, github; multiple reporters, onlyFailures, outputFile, PLAYWRIGHT_* env vars, merge-reports, show-report, custom reporter classes. Use when choosing or configuring report output. Not for implementing the Reporter interface (test-reporter-api/class-reporter.md).

### `docs/src/test-snapshots-js.md`
toHaveScreenshot() visual diffs: golden PNG/WebP baselines, *-snapshots folders, --update-snapshots, maxDiffPixels, threshold, stylePath, snapshotPathTemplate, type webp, hover effects, toMatchSnapshot for text/binary. Use when creating or tuning screenshot comparisons. Not for api/class-snapshotassertions.md.

### `docs/src/test-ui-mode-js.md`
`npx playwright test --ui`: test sidebar, time-travel timeline, Actions/Call/Log/Errors/Console/Network/Metadata/Attachments tabs, DOM snapshot pop-out, pick locator, watch mode, --ui-host/--ui-port for Docker and Codespaces. Use when exploring or debugging tests interactively. Not for trace viewer (docs/src/trace-viewer.md).

### `docs/src/testing-library-js.md`
Migration cheat sheet from DOM/React/Vue Testing Library to Playwright: screen → page/component locator, getBy/findBy/queryBy → locators, render → story + mount(), rerender → update(), unmount(), waitFor → assertions/expect.poll, within → nested locators. Use when porting Testing Library tests. Not for component testing setup.
