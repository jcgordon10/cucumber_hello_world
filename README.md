# Cucumber Hello World

A minimal [Cucumber.js](https://github.com/cucumber/cucumber-js) project written
entirely in TypeScript, using native ES modules and Node's built-in type stripping.

## Install

```shell
npm install
```

## Run

```shell
npm test             # default profile: progress formatter
npm run test:local   # local profile: progress + HTML report
npm run test:ci      # ci profile: progress + JUnit report, one retry
npm run typecheck    # tsc --noEmit
```

## Layout

```
cucumber.mts                # config + profiles (loaded with --config)
tsconfig.json               # type-checking contract, not used at runtime
src/index.ts                # application code under test
features/greeting.feature   # plain-language scenario
features/support/world.ts   # typed World, shares worldParameters with steps
features/support/steps.ts   # step definitions
```

## Profiles

`cucumber.mts` has a `common` object shared by all profiles, so environment
values live in one place:

- `default` — progress output
- `local` — adds `cucumber-report.html`
- `ci` — adds `junit-report.xml` and retries failures once

Select a profile with `-p`, e.g. `npx cucumber-js --config cucumber.mts -p ci`.
`worldParameters.baseUrl` defaults to `http://localhost:3000` and is overridable
with `APP_URL`.

The config file needs `--config` because Cucumber only auto-discovers
`cucumber.{json,yaml,yml,js,cjs,mjs}`. The npm scripts pass the flag for you.

## Add a scenario

1. Write the scenario in a `.feature` file under `features/`.
2. Run `npm test`; undefined steps are printed as snippets.
3. Implement the snippets in `features/support/steps.ts`.
