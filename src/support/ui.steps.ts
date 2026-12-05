import assert from 'node:assert/strict'
import { Given, Then, When } from '@cucumber/cucumber'
import type { Locator, Page } from 'playwright'
import type { TestWorld } from './world.ts'

function todoItem(page: Page, title: string): Locator {
  return page.getByTestId('todo-item').filter({ hasText: title })
}

Given('I open the TodoMVC app', async function (this: TestWorld) {
  assert.ok(this.page, 'No page; the @ui tag is required')
  await this.page.goto(this.parameters.uiBaseUrl)
})

When('I add a todo {string}', async function (this: TestWorld, title: string) {
  assert.ok(this.page, 'No page; the @ui tag is required')
  const input = this.page.getByPlaceholder('What needs to be done?')
  await input.fill(title)
  await input.press('Enter')
})

When('I complete the todo {string}', async function (this: TestWorld, title: string) {
  assert.ok(this.page, 'No page; the @ui tag is required')
  await todoItem(this.page, title).getByRole('checkbox').check()
})

Then('the todo list should contain {string}', async function (this: TestWorld, title: string) {
  assert.ok(this.page, 'No page; the @ui tag is required')
  const item = todoItem(this.page, title)
  await item.waitFor({ state: 'visible' })
  assert.equal((await item.getByTestId('todo-title').textContent())?.trim(), title)
})

Then('the todo {string} should be completed', async function (this: TestWorld, title: string) {
  assert.ok(this.page, 'No page; the @ui tag is required')
  assert.equal(await todoItem(this.page, title).getByRole('checkbox').isChecked(), true)
})
