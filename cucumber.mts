import type { IConfiguration } from '@cucumber/cucumber'

// Evaluated once per run, so every formatter shares the same timestamp.
const stamp = new Date().toISOString().replace(/[:.]/g, '-')
const reportsDir = 'reports'
const htmlReport = `html:${reportsDir}/cucumber-${stamp}.html`
const junitReport = `junit:${reportsDir}/junit-${stamp}.xml`

// Shared across every profile so environment-specific values aren't repeated.
const common = {
  import: ['src/support/world.ts', 'src/support/hooks/**/*.ts', 'src/support/steps/**/*.steps.ts'],
  worldParameters: {
    baseUrl: process.env.APP_URL ?? 'http://localhost:3000',
    apiBaseUrl: process.env.API_BASE_URL ?? 'https://jsonplaceholder.typicode.com',
    uiBaseUrl: process.env.UI_BASE_URL ?? 'https://demo.playwright.dev/todomvc/',
  },
} satisfies Partial<IConfiguration>

export default {
  ...common,
  format: ['progress', htmlReport],
} satisfies Partial<IConfiguration>

export const local = {
  ...common,
  format: ['pretty', htmlReport],
} satisfies Partial<IConfiguration>

export const ci = {
  ...common,
  format: ['progress', htmlReport, junitReport],
  retry: 1,
} satisfies Partial<IConfiguration>
