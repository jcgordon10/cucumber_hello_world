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
npm run typecheck    # tsc --noEmit
```

## Layout

```
cucumber.mts                # config + profiles (loaded with --config)
tsconfig.json               # type-checking contract, not used at runtime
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
