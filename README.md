# Cucumber Hello World

A minimal [Cucumber.js](https://github.com/cucumber/cucumber-js) project written
entirely in TypeScript, using native ES modules and Node's built-in type stripping.
It includes a plain unit-style scenario and a real HTTP test against a public API.

## Install

```shell
npm install
```

## Run

```shell
npm test             # default profile: progress + HTML report
npm run test:local   # local profile: pretty + HTML report
npm run test:ci      # ci profile: progress + HTML + JUnit, one retry
npm run check        # Biome: format, lint, and import-order check (no writes)
npm run check:write  # apply Biome formatting, lint fixes, and import sorting
npm run typecheck    # tsc --noEmit
```

## Layout

```
cucumber.mts                # config + profiles (loaded with --config)
tsconfig.json               # type-checking contract, not used at runtime
biome.json                  # formatter + linter + import sorting
.editorconfig               # editor-neutral indentation/line-ending settings
.vscode/                    # extension recommendations and save actions
src/index.ts                # application code under test
src/todo-api.ts             # small HTTP client for the public todo API
src/support/world.ts        # typed World, shares worldParameters with steps
src/support/steps.ts        # greeting step definitions
src/support/api.steps.ts    # API step definitions
features/greeting.feature   # only .feature files live here
features/api.feature        # public API scenario
reports/                    # generated, timestamped HTML/JUnit reports (ignored)
```

The API scenario calls `https://jsonplaceholder.typicode.com/todos/1`. Override
the base URL with `API_BASE_URL` if you want to point it elsewhere.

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

## Code quality and editor setup

Biome handles formatting, linting, and import sorting for TypeScript and JSON.
It is configured in `biome.json` with 2-space indentation, single quotes, no
semicolons, and a 100-column line width. Gherkin files are excluded because
Biome doesn't support them.

- `npm run check` — read-only; fails if formatting, lint, or import order is off.
- `npm run check:write` — applies all safe fixes and rewrites files.
- `npm run format` / `npm run lint` — run just one tool.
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

## Add a scenario

1. Write the scenario in a `.feature` file under `features/`.
2. Run `npm test`; undefined steps are printed as snippets.
3. Implement the snippets in `src/support/steps.ts`.
