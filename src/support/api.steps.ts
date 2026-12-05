import assert from 'node:assert/strict'
import { When, Then } from '@cucumber/cucumber'
import { TodoApi } from '../todo-api.ts'
import type { TestWorld } from './world.ts'

When(
  'I request todo {int} from the todo API',
  { timeout: 10_000 },
  async function (this: TestWorld, id: number) {
    this.apiResponse = await new TodoApi(this.parameters.apiBaseUrl).getTodo(id)
  }
)

Then(
  'the response status should be {int}',
  function (this: TestWorld, expectedStatus: number) {
    assert.ok(this.apiResponse, 'No API response recorded')
    assert.equal(this.apiResponse.status, expectedStatus)
  }
)

Then('the response should be JSON', function (this: TestWorld) {
  assert.ok(this.apiResponse, 'No API response recorded')
  assert.match(this.apiResponse.contentType ?? '', /^application\/json/)
})

Then(
  'the response should contain todo {int}',
  function (this: TestWorld, expectedId: number) {
    assert.ok(this.apiResponse, 'No API response recorded')
    assert.equal(this.apiResponse.body.id, expectedId)
  }
)

Then('the todo title should not be empty', function (this: TestWorld) {
  assert.ok(this.apiResponse, 'No API response recorded')
  assert.ok(this.apiResponse.body.title.trim().length > 0, 'Todo title was empty')
})
