import assert from 'node:assert/strict'
import { Given, Then, When } from '@cucumber/cucumber'
import type { TestWorld } from '../world.ts'

Given('I open the TodoMVC app', async function (this: TestWorld) {
  await this.todoMvc.open(this.parameters.uiBaseUrl)
})

When('I add a todo {string}', async function (this: TestWorld, title: string) {
  await this.todoMvc.addTodo(title)
})

When('I complete the todo {string}', async function (this: TestWorld, title: string) {
  await this.todoMvc.completeTodo(title)
})

Then('the todo list should contain {string}', async function (this: TestWorld, title: string) {
  assert.equal(await this.todoMvc.todoTitle(title), title)
})

Then('the todo {string} should be completed', async function (this: TestWorld, title: string) {
  assert.equal(await this.todoMvc.isCompleted(title), true)
})
