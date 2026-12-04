import type { IConfiguration } from '@cucumber/cucumber'

// Shared across every profile so environment-specific values aren't repeated.
const common = {
  import: ['features/support/**/*.ts'],
  worldParameters: {
    baseUrl: process.env.APP_URL ?? 'http://localhost:3000',
  },
} satisfies Partial<IConfiguration>

export default {
  ...common,
  format: ['progress'],
} satisfies Partial<IConfiguration>

export const local = {
  ...common,
  format: ['progress', 'html:cucumber-report.html'],
} satisfies Partial<IConfiguration>

export const ci = {
  ...common,
  format: ['progress', 'junit:junit-report.xml'],
  retry: 1,
} satisfies Partial<IConfiguration>
