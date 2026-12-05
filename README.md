# Cucumber Hello World

A minimal [Cucumber.js](https://github.com/cucumber/cucumber-js) project written
entirely in TypeScript, using native ES modules and Node's built-in type stripping.
It includes a plain unit-style scenario, a real HTTP test against a public API,
and a browser UI test driven by the Playwright library.

## Install

```shell
npm install
npm run install:browsers   # downloads Chromium for Playwright
```

Playwright's browser binaries aren't part of `npm install`; the second command
downloads Chromium into `~/.cache/ms-playwright`.

## Requirements

- Node.js 22.18+, 24, or 26+ — declared in `package.json` `engines`. Native
  TypeScript stripping needs 22.18+, and Cucumber 13 supports 22/24/26.
- npm.
- A graphical session only for `npm run codegen` and headed browser runs; the
  normal test suite runs headless.

## Run

```shell
npm test               # default profile: progress + HTML report
npm run test:local     # local profile: pretty + HTML report
npm run test:ci        # ci profile: progress + HTML + JUnit, one retry
npm run test:ui        # only @ui scenarios (headless Chromium)
npm run test:ui:headed # same, with a visible browser and slow-motion
npm run codegen        # record browser actions into Playwright code
npm run check          # Biome: apply safe fixes (format, lint, imports)
npx biome check .      # Biome: read-only check, fails on any diff
npm run typecheck      # tsc --noEmit
```

## Running part of the suite

Cucumber accepts file paths, `file:line`, tag expressions, and name filters:

```shell
npx cucumber-js --config cucumber.mts features/api.feature
npx cucumber-js --config cucumber.mts features/ui.feature:4
npx cucumber-js --config cucumber.mts --tags "@ui"
npx cucumber-js --config cucumber.mts --tags "not @ui and not @api"
npx cucumber-js --config cucumber.mts --name "Add a todo"
```

The tag filter above runs only the offline greeting scenario. The API and UI
scenarios need outbound network access (`jsonplaceholder.typicode.com` and
`demo.playwright.dev`).

## Layout

```
cucumber.mts                # config + profiles (loaded with --config)
tsconfig.json               # type-checking contract, not used at runtime
biome.json                  # formatter + linter + import sorting
.editorconfig               # editor-neutral indentation/line-ending settings
.vscode/                    # extension recommendations and save actions
.opencode/                  # OpenCode config, commands, and skills
src/app/                        # product code under test
  greeter.ts
  todo-api.ts
src/support/                    # Cucumber test infrastructure
  world.ts                      # typed World; exposes the TodoMVC page object
  hooks/browser.hooks.ts        # Playwright browser lifecycle
  pages/todo-mvc.page.ts        # Playwright page object for TodoMVC
  steps/greeting.steps.ts       # registration only
  steps/greeting.actions.ts     # named step implementations
  steps/api.steps.ts
  steps/api.actions.ts
  steps/ui.steps.ts
  steps/ui.actions.ts
features/greeting.feature       # only .feature files live here
features/api.feature            # public API scenario
features/ui.feature             # @ui Playwright scenarios
reports/                        # generated, timestamped HTML/JUnit reports (ignored)
```

`src/app/` is the product code under test. `src/support/` is Cucumber test
infrastructure: World, hooks, page objects, and step definitions. Keeping them
apart means Cucumber only loads the support files it needs, and the World is not
mixed in with application code.

### Step definitions vs actions

Step files contain **only registrations**. The behavior lives in separately
named functions stored beside them as `*.actions.ts`, which are passed by
reference:

```ts
// steps/ui.steps.ts
When('I add a todo {string}', addTodo)
```

```ts
// steps/ui.actions.ts
export async function addTodo(this: TestWorld, title: string): Promise<void> {
  await this.todoMvc.addTodo(title)
}
```

This works because Cucumber calls regular functions with the World as `this`
(see the cucumber-js FAQ on `Function.prototype.apply` and arrow functions).
The `this: TestWorld` annotation is erased at runtime and gives full type safety
inside the implementation. Actions delegate UI mechanics to page objects and
HTTP mechanics to clients; only orchestration and assertions live in actions.

The split is a project convention, not a Cucumber requirement. The docs show
inline step functions as the default, and either style is valid. This layout
keeps step files as a readable index of the Gherkin vocabulary. The `import`
glob only loads `*.steps.ts`; action modules are loaded through those imports.

The API scenario calls `https://jsonplaceholder.typicode.com/todos/1` and is
tagged `@api`. Override the base URL with `API_BASE_URL` if you want to point it
elsewhere.

## Profiles

`cucumber.mts` has a `common` object shared by all profiles, so environment
values live in one place:

- `default` — progress output plus a timestamped HTML report
- `local` — rich terminal output plus a timestamped HTML report
- `ci` — progress, timestamped HTML + JUnit reports, and one retry

Select a profile with `-p`, e.g. `npx cucumber-js --config cucumber.mts -p ci`.
`worldParameters.baseUrl` defaults to `http://localhost:3000` and is overridable
with `APP_URL`.

The config file needs `--config` because Cucumber only auto-discovers
`cucumber.{json,yaml,yml,js,cjs,mjs}`. The npm scripts pass the flag for you.

## Environment variables

All are read when `cucumber.mts` loads, so they apply to every profile:

| Variable       | Default                                | Effect                                                                                           |
| -------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `API_BASE_URL` | `https://jsonplaceholder.typicode.com` | Base URL for the API client                                                                      |
| `UI_BASE_URL`  | `https://demo.playwright.dev/todomvc/` | Target for the Playwright UI test                                                                |
| `HEADED`       | unset                                  | `1` launches a visible browser with 100 ms slow-motion for `@ui` scenarios                       |
| `APP_URL`      | `http://localhost:3000`                | Sets `worldParameters.baseUrl`; reserved for an app under test, unused by the current demo steps |

Example:

```shell
UI_BASE_URL=https://demo.playwright.dev/todomvc/ HEADED=1 npm run test:ui
```

## TypeScript runtime notes

Node executes the `.ts` files directly using native type stripping — there is no
`tsx`/`ts-node` loader in this project. That has a few consequences:

- Relative imports need explicit `.ts` extensions (`./world.ts`, `../app/greeter.ts`).
- Type-only imports must say `import type`; `verbatimModuleSyntax` enforces it.
- Only erasable TypeScript syntax runs. No `enum`, runtime `namespace`,
  parameter properties, or `export =`; `erasableSyntaxOnly` catches these at
  type-check time instead of letting Node fail at runtime.
- `tsconfig.json` is not read at runtime. It exists for your editor and
  `npm run typecheck`; Node never sees `strict`, `paths`, `target`, etc.
- `cucumber.mts` is TypeScript ESM and needs `--config` because TypeScript config
  filenames are not auto-discovered.

## Code quality and editor setup

Biome handles formatting, linting, and import sorting for TypeScript and JSON.
It is configured in `biome.json` with 2-space indentation, single quotes, no
semicolons, and a 100-column line width. Gherkin files are excluded because
Biome doesn't support them.

- `npm run check` — writes safe fixes: formatting, lint, and import sorting.
- `npx biome check .` — read-only; fails if anything would change (use in CI).
- `npm run format` — formatting only; `npm run lint` — safe lint fixes only.
- `npm run typecheck` — TypeScript type checking, separate from Biome.

`.editorconfig` sets UTF-8, LF line endings, final newlines, and 2-space
indentation for editors that don't use Biome. Biome reads it too (via
`formatter.useEditorconfig`), but `biome.json` wins on conflicts.

The VS Code Biome (`biomejs.biome`), EditorConfig (`EditorConfig.EditorConfig`),
and Cucumber (`CucumberOpen.cucumber-official`) extensions are recommended in
`.vscode/extensions.json`. `.vscode/settings.json` sets Biome as the formatter
for JS/TS/JSON, enables format-on-save plus Biome's safe-fix and organize-imports
actions, and points the Cucumber extension at this project's layout:

```json
"cucumber.features": ["features/**/*.feature"],
"cucumber.glue": ["src/**/*.ts"]
```

The `cucumber.glue` setting is necessary because the extension only looks in
`features/**/*.ts` by default, while this project keeps step definitions under
`src/`. With it, autocomplete, go-to-definition, undefined-step highlighting,
and step generation work across the split.

### Agent tooling

`.opencode/` holds project-local OpenCode configuration:

- `.opencode/skills/` — `cucumber-docs`, `playwright-docs`, and `opencode-docs`
  skill indexes
- `.opencode/commands/` — workflows that refresh those doc indexes
- `.opencode/opencode.json` — configures the Playwright MCP server under
  `mcp.servers.playwright` using `npx -y @playwright/mcp@latest --headless`

The MCP server is headless so it works without a display. Remove `--headless`
from the command array if you want to watch the MCP browser.

## UI tests with Playwright

This project installs **`playwright` (the library)**, not `@playwright/test`
(Playwright Test, its own runner). Cucumber remains the runner; Playwright just
launches Chromium and drives the page. `features/ui.feature` is tagged `@ui`,
and `src/support/hooks/browser.hooks.ts` handles the lifecycle:

- launches Chromium once per worker, lazily on the first `@ui` scenario
- creates an isolated browser context and page per scenario
- closes them afterwards
- attaches a full-page screenshot to the HTML report when a UI scenario fails

Selectors and actions live in the `TodoMvcPage` page object
(`src/support/pages/todo-mvc.page.ts`), with test orchestration in
`src/support/steps/ui.actions.ts`; the Gherkin step files only register
expressions. The target defaults to `https://demo.playwright.dev/todomvc/` and
can be overridden with `UI_BASE_URL`.
`npm run test:ui` runs only the UI scenarios; `npm run test:ui:headed` shows the
browser with slow-motion for debugging.

Because this is the library, there are **no web-first assertions** such as
`expect(locator).toHaveText()`. Playwright's locators and actions still auto-wait,
so the steps combine them with Node's `assert` and `locator.waitFor()`.

### Recording actions and picking locators

Playwright's code generator works without Playwright Test:

```shell
npx playwright codegen https://demo.playwright.dev/todomvc/
```

Codegen opens a **headed** browser, so it needs a graphical session (`DISPLAY`
or Wayland) and cannot run headless. If `npm run codegen` fails with "Missing X
server or $DISPLAY", run it from a desktop terminal, forward X over SSH, or
record on a machine with a display. A bare `xvfb-run` is not enough because you
can't see or interact with the recorder window.

Interact with the page and it generates Playwright code with resilient locators;
copy the actions into your step definitions rather than using the whole test
file. For ad-hoc debugging, temporarily add `await this.page.pause()` to a step
and run `npm run test:ui:headed` to open the Playwright Inspector, where you can
step through actions and use "Pick Locator".

The official Playwright VS Code extension (`ms-playwright.playwright`) is built
around Playwright Test and won't run Cucumber scenarios. The CLI codegen and the
Playwright Inspector are the useful tools in this setup.

## Reports

Every run writes its reports into `reports/`, named with a UTC timestamp so runs
don't overwrite each other:

```
reports/cucumber-2026-12-04T19-15-00-123Z.html
reports/junit-2026-12-04T19-15-00-123Z.xml   # ci profile only
```

The timestamp is computed when `cucumber.mts` loads, so both files from one run
share it. Open the newest HTML report directly in a browser — it's a standalone
page with search, status filters, error details, and inline attachments, needing
no server or network:

```shell
xdg-open "$(ls -t reports/*.html | head -1)"
```

Attachments are embedded in the page by default, so the file stays portable but
can grow large. To write them as sibling files instead:

```ts
formatOptions: {
  html: { externalAttachments: ['image/*', 'video/*'] },
}
```

For a hosted, shareable report instead of a local file, Cucumber supports
`--publish` to reports.cucumber.io (see `docs/publishing.md` in cucumber-js).

## CI

A minimal CI sequence:

```shell
npm ci
npx playwright install --with-deps chromium
npm run typecheck
npx biome check .
npm run test:ci
```

Use `npx biome check .` rather than `npm run check` in CI: `check` writes fixes,
while the bare command fails if formatting or linting is off. `test:ci` writes
timestamped HTML + JUnit reports into `reports/`. The API and UI scenarios need
outbound network access.

## Troubleshooting

- **`Missing X server or $DISPLAY`** — Playwright codegen and headed runs need a
  graphical session. Headless `npm test` and `npm run test:ui` do not.
- **Chromium fails to launch because shared libraries are missing** — install
  system dependencies with `npx playwright install-deps chromium` (needs sudo),
  or `npx playwright install --with-deps chromium`.
- **`ERR_UNSUPPORTED_TYPESCRIPT_SYNTAX`** — Node's type stripping cannot
  transform enums, runtime namespaces, parameter properties, etc. See the
  TypeScript runtime notes above.
- **Config or support-code loading looks wrong** — add `DEBUG=cucumber`:

  ```shell
  DEBUG=cucumber npx cucumber-js --config cucumber.mts
  ```
- **A network test is flaky** — the API and UI scenarios call public sites. Run
  only offline scenarios with `--tags "not @ui and not @api"`.

## Add a scenario

1. Write the scenario in a `.feature` file under `features/`.
2. Run `npm test`; undefined steps are printed as snippets.
3. Add the registration to the matching `src/support/steps/*.steps.ts`.
4. Add the implementation to the sibling `src/support/steps/*.actions.ts`,
   delegating reusable UI or HTTP behavior to a page object or client.

## License

MIT — see [LICENSE](LICENSE).
