---
name: cucumber-docs
description: Gist index of the cucumber-js documentation for Node.js (CLI, cucumber.json/yaml config, step definitions, hooks, World, formatters, plugins, profiles, parallel, retry, sharding, snippets, JavaScript API). Use when the user asks how to configure or extend cucumber-js, what a config option or CLI flag does, or where a cucumber-js feature is documented.
metadata:
  author: Jackson Gordon
  version: "1.0"
  last-updated: "2026-12-04"
  docs-commit: 7832c16e
---

# cucumber-js Docs — TOC Index
> Read this first, then read only 1-2 matching files below. Gists route, they do not answer — ground claims in the full file.
> Source: ~/work/github/cucumber/cucumber-js (docs/ plus root README/CONTRIBUTING/UPGRADING). Paths are relative to the repo root. Generated 2026-12-04, commit 7832c16e.

## Ground rules

- This is the JavaScript implementation (`@cucumber/cucumber`) on `main`, which is ahead of the latest release — features marked "Added in v…" may be unreleased. For a pinned older major, read that version's docs tree (see `docs/older_versions.md`) instead of these pages.
- These are cucumber-js docs only. Never substitute cucumber-jvm / cucumber-ruby / cucumber-rust docs or the generic cucumber.io site for a JS-specific option.
- Gists route, they do not answer: open the 1-2 matching files and quote option names, defaults, and version notes from them.
- `docs/retro/**`, `CHANGELOG.md`, `docs/images/**`, `features/**`, and `src/**` are not indexed. Use git history for changelog questions.
- The README TOC omits several real pages (`custom_formatters`, `custom_snippet_syntaxes`, `publishing`, `deprecations`, `first-time-contributor-tutorial`); it is an order hint, not a completeness claim.
- Version-gated statements matter: check the "ℹ️ Added in vX" note in the source page before telling a user a feature is available.

## Getting started

### `README.md`
Quickstart: `npm install @cucumber/cucumber`, a Greeter `.feature` + `features/support/steps.js`, `npx cucumber-js`, example-project links, and the documentation TOC this index follows. Use when onboarding a new project; Not for detailed option semantics in `docs/configuration.md`.

### `docs/installation.md`
Install via npm/yarn and diagnose invalid installations: stateful duplicate copies, `npm why @cucumber/cucumber`, peer-dependency fix, `npm link` workaround, deprecated `cucumber` package, global installs. Use when "isn't running" errors appear; Not for project setup in `README.md`.

### `docs/cli.md`
Run `cucumber-js` from `node_modules/.bin`, npx, or a package script; CLI-only flags `--config`/`-c`, `--profile`/`-p`, `--version`, `--i18n-keywords`, `--i18n-languages`; `forceExit`/`--exit` and event-loop hangs. Use when invoking from a terminal; Not for the full option table in `docs/configuration.md`.

### `docs/configuration.md`
Config files `cucumber.{json,yaml,yml,js,cjs,mjs,ts,mts,cts}`, the `default` profile wrapper, and every option: `paths`, `import`/`require`, `format`, `tags`, `parallel`, `retry`, `shard`, `worldParameters`, `strict`, `order`; feature/support-code discovery defaults. Use when setting any option; Not for CLI-only flags in `docs/cli.md`.

### `docs/older_versions.md`
Links to the `docs` trees on the 1.x–9.x branches. Use when the project pins an older cucumber-js major and `main` docs don't apply; Not for migration steps in `UPGRADING.md`.

## Support code

### `docs/support_files/api_reference.md`
Alphabetical spec of exported API: `defineParameterType` (int/float/string/word, transformer, preferForRegexpMatch), `Before`/`After`/`BeforeStep`/`AfterStep`/`BeforeAll`/`AfterAll` argument shapes, `setDefaultTimeout`, `setWorldConstructor`, `setDefinitionFunctionWrapper`, `setParallelCanAssign`. Use when checking a hook payload or signature; Not for concept guidance in `hooks.md` or `world.md`.

### `docs/support_files/attachments.md`
Attach text, JSON, Buffers, streams, and base64 screenshots with `this.attach` (`mediaType`, `fileName`); `this.log` and `this.link`; terminal formatters show only `text/plain`. Use when adding screenshots or debug output to reports; Not for report format selection in `docs/formatters.md`.

### `docs/support_files/data_table_interface.md`
DataTable helpers `hashes`, `rows`, `raw`, `rowsHash`, `transpose` for Gherkin tables with or without headers. Use when reading a data table inside a step definition; Not for doc strings or attachments.

### `docs/support_files/hooks.md`
Before/After/BeforeStep/AfterStep/BeforeAll/AfterAll: definition vs reverse execution order, named and tag-scoped hooks, skipping from a Before, `this.parameters` in BeforeAll, `HookTarget.COORDINATOR` vs `WORKER` under parallel. Use when wiring setup/teardown; Not for exact signatures in `api_reference.md`.

### `docs/support_files/step_definitions.md`
Given/When/Then patterns via Cucumber Expressions (`{int}`, `{string}`, `{word}`) or regex capture groups; sync/callback/promise styles; returning `'pending'`/`'skipped'`; definition function wrappers. Use when implementing steps; Not for World state sharing in `world.md`.

### `docs/support_files/timeouts.md`
5000ms default async timeout; `setDefaultTimeout` globally (never inside a step/hook), per-hook/step `timeout` option, `-1` to disable with `wrapPromiseWithTimeout` as manual protection. Use when steps or hooks time out; Not for parallel worker limits in `parallel.md`.

### `docs/support_files/world.md`
Per-scenario `this` context, isolated and reset on every retry attempt; `world` import for arrow functions; built-in `attach`/`log`/`link`/`parameters`; custom `World` class, `setWorldConstructor`, and TypeScript generics for `this` and parameters. Use when sharing state between steps; Not for hook ordering in `hooks.md`.

## Guides

### `docs/debugging.md`
Enable `DEBUG=cucumber` stderr logging from the `debug` library for configuration resolution and internal diagnostics. Use when behaviour is unexpected and you need trace output; Not for interpreting test failures in `formatters.md`.

### `docs/dry_run.md`
`--dry-run`/`dryRun` loads features and support code without executing: no hooks, steps reported skipped, undefined/ambiguous steps reported non-fatally. Use to verify paths/tags or feed the usage and snippets formatters; Not for actually skipping scenarios via tags.

### `docs/esm.md`
Native ES modules for support code, config, custom formatters, and snippet syntaxes via `import`/`export` and `.mjs` auto-detection; CJS and ESM can be mixed. Use when writing `import` syntax without transpiling; Not for compiling TypeScript in `docs/transpiling.md`.

### `docs/fail_fast.md`
`--fail-fast` stops the run at the first failing test case; with retry, only fails once retries are exhausted. Use when iterating on one failure at a time; Not for re-running prior failures in `docs/rerun.md`.

### `docs/filtering.md`
Select scenarios by path or `file:line`, `--name` regex, `--tags` expressions (repeatable, ANDed), and `--order defined|random[:seed]`. Use when narrowing which scenarios run; Not for distributing a suite across machines in `sharding.md`.

### `docs/formatters.md`
Built-ins `summary`, `progress`, `progress-bar`, `pretty`, `html`, `message`, `json`, `junit`, `snippets`, `usage`, `usage-json`; `--format name:path` quoting, `formatOptions.theme`, `includeAttachments`, HTML `externalAttachments`, `FORCE_COLOR`. Use when choosing or configuring reports; Not for writing a formatter in `custom_formatters.md`.

### `docs/parallel.md`
`--parallel N` worker threads, `CUCUMBER_WORKER_ID`/`CUCUMBER_TOTAL_WORKERS`/`CUCUMBER_PARALLEL`, elapsed-vs-aggregate timing, `workerOptions.resourceLimits`, per-worker vs coordinator hooks, `setParallelCanAssign` and `atMostOnePicklePerTag`. Use when speeding up a suite; Not for cross-machine splitting in `sharding.md`.

### `docs/plugins.md`
`plugin`/`pluginOptions` config (v12.5+); plugin object `{type:'plugin', coordinator(ctx)}` exporting default; context `on`/`transform`/`options`/`logger`/`environment`; events `message`, `paths:resolve`, `publish:url`; transforms `pickles:filter`, `pickles:order`; `optionsKey`; `Plugin` TS type. Use when extending core behaviour; Not for formatters in `custom_formatters.md`.

### `docs/profiles.md`
Named config slices selected with repeatable `-p`/`--profile`, merged in order over `default`; ESM default/named exports; dynamic async profile function; profiles as aliases for `worldParameters` on the CLI. Use when managing local vs CI option bundles; Not for config file discovery in `configuration.md`.

### `docs/rerun.md`
`format: ['rerun:@rerun.txt']` writes failing `file:line` entries; rerun with `cucumber-js @rerun.txt`; `separator` format option for space-delimited CI logs. Use for the TDD fix-one-failure loop; Not for automatic flaky retries in `retry.md`.

### `docs/retry.md`
`--retry N` retries only failing scenarios with a fresh World per attempt; pass-on-retry counts as pass; `--retry-tag-filter @flaky` targets scenarios. Use for flaky CI tests; Not for the manual rerun workflow in `rerun.md`.

### `docs/sharding.md`
`--shard INDEX/TOTAL` round-robins scenarios across independent runs for CI matrices (GitHub Actions example); combines with `parallel` inside each shard. Use when distributing across machines; Not for in-process workers in `parallel.md`.

### `docs/javascript_api.md`
`@cucumber/cucumber/api`: `loadConfiguration`, `runCucumber`, `loadSources` for a test plan, `loadSupport` reused across runs; "user" vs "run" configuration shapes; `environment` overrides for cwd/stdout/stderr/env/debug. Use when embedding cucumber-js in another tool; Not for command-line usage.

### `docs/snippets.md`
Auto-generated skeletons for undefined steps; `snippetInterface` async-await/callback/promise/synchronous; `snippetSyntax` for custom output. Use when implementing undefined steps; Not for the custom syntax contract in `custom_snippet_syntaxes.md`.

### `docs/transpiling.md`
Just-in-time TypeScript with tsx: `requireModule: ['tsx/cjs']` plus `require` for CommonJS, or a `tsx/esm/api` register file plus `import` for ESM; source maps and `--enable-source-maps`. Use when steps are `.ts` or Babel/CoffeeScript; Not for native ESM setup in `docs/esm.md`.

## Extending

### `docs/custom_formatters.md`
Write formatter plugins `{type:'formatter', formatter(ctx)}` with `on('message')`, `write`, `optionsKey`, cleanup-function lifecycle, and npm distribution; notes the legacy architecture. Use when built-in reports don't fit; Not for configuring built-ins in `docs/formatters.md`.

### `docs/custom_snippet_syntaxes.md`
Custom snippet syntax class contract: constructor receives `snippetInterface`; `build({comment, functionName, generatedExpressions, stepParameterNames})`; npm keywords `cucumber` + `snippets`. Use when changing the generated step skeleton shape; Not for built-in interface choices in `docs/snippets.md`.

### `docs/publishing.md`
`--publish` or `CUCUMBER_PUBLISH_ENABLED=true` to reports.cucumber.io, anonymous 24h reports; `CUCUMBER_PUBLISH_URL`/`CUCUMBER_PUBLISH_TOKEN` for a private service; proxy via `NODE_USE_ENV_PROXY`, `HTTPS_PROXY`, `NO_PROXY`. Use when sharing hosted results; Not for local HTML/JUnit output in `formatters.md`.

## Migrating

### `UPGRADING.md`
Breaking changes by major from 13.0.0 back to 7.0.0: `Cli` class removal, ambiguous format colons, worker threads and shared memory, global hooks always running, config file extensions and module loading, attachment encoding, package rename, hook/`willBeRetried` changes, timeout defaults. Use when moving a project between majors; Not for current deprecation warnings in `docs/deprecations.md`.

### `docs/deprecations.md`
Deprecation policy (warn in `N.x`, remove by `N+2.0.0`) and current items: `willBeRetried` in After, config-vs-CLI `paths` merge becoming override, `colorsEnabled` → `FORCE_COLOR`, `printAttachments` → `includeAttachments`, `SummaryFormatter`/`ProgressFormatter` classes. Use when a deprecation warning fires; Not for already-removed APIs in `UPGRADING.md`.

## Contributing

### `CONTRIBUTING.md`
Local setup (`npm install`, `npm test`), test categories `lint`/`tsd`/`test:unit`/`test:cck`/`test:acceptance`, `src/` module map (api, cli, configuration, formatter, models, runtime, support_code_library), `exports:update` for API Extractor, changelog entry per PR. Use when contributing code; Not for the guided walkthrough in `first-time-contributor-tutorial.md`.

### `docs/first-time-contributor-tutorial.md`
Worked example of a real contribution: add a unit test in `issue_helpers_spec.ts`, fix formatter code to pass `features/error_formatting.feature`, tidy the PR. Use when learning internals by following one change end to end; Not for setup prerequisites in `CONTRIBUTING.md`.

## FAQ

### `docs/faq.md`
Common pitfalls: arrow functions lose the World as `this` (use `function` or the `world` import), step patterns must be globally unique across Given/When/Then, no `BeforeFeature`/`AfterFeature` (tag scenarios instead), invalid-install error pointer. Use for "why doesn't this work" questions; Not for version-specific breakage in `UPGRADING.md`.
