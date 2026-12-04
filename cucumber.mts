import type { IConfiguration } from '@cucumber/cucumber'

const htmlReport = 'html:cucumber-report.html'

// Shared across every profile so environment-specific values aren't repeated.
const common = {
  import: ['features/support/**/*.ts'],
  worldParameters: {
    baseUrl: process.env.APP_URL ?? 'http://localhost:3000',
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
  format: ['progress', htmlReport, 'junit:junit-report.xml'],
  retry: 1,
} satisfies Partial<IConfiguration>
