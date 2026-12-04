# Cucumber Hello World

A minimal [Cucumber.js](https://github.com/cucumber/cucumber-js) project.

## Install

```shell
npm install
```

## Run

```shell
npm test
```

Cucumber runs the scenarios in `features/` and prints progress to the terminal,
plus writes an HTML report to `cucumber-report.html`.

## Layout

```
src/index.js                # application code under test
features/greeting.feature   # plain-language scenario
features/support/steps.js   # step definitions binding Gherkin to code
cucumber.json               # formatter configuration
```

## Add a scenario

1. Write the scenario in a `.feature` file under `features/`.
2. Run `npx cucumber-js`; undefined steps are printed as ready-to-paste snippets.
3. Paste the snippets into `features/support/steps.js` and fill in the logic.
