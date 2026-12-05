import { After, AfterAll, Before, Status, setDefaultTimeout } from '@cucumber/cucumber'
import { type Browser, chromium } from 'playwright'
import type { TestWorld } from '../world.ts'

// UI steps need more than Cucumber's 5s default.
setDefaultTimeout(30_000)

// One browser per worker process, reused by every @ui scenario.
let browser: Browser | undefined

Before({ tags: '@ui' }, async function (this: TestWorld) {
  const headed = process.env.HEADED === '1'
  browser ??= await chromium.launch({
    headless: !headed,
    slowMo: headed ? 100 : 0,
  })
  this.context = await browser.newContext()
  this.page = await this.context.newPage()
})

After({ tags: '@ui' }, async function (this: TestWorld, { result }) {
  if (result?.status === Status.FAILED && this.page) {
    await this.attach(await this.page.screenshot({ fullPage: true }), 'image/png')
  }
  await this.context?.close()
  this.context = undefined
  this.page = undefined
})

AfterAll(async () => {
  await browser?.close()
  browser = undefined
})
