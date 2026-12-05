import assert from 'node:assert/strict'
import type { ApiResponse, Todo } from '../../app/todo-api.ts'
import { TodoApi } from '../../app/todo-api.ts'
import type { TestWorld } from '../world.ts'

function requireApiResponse(world: TestWorld): ApiResponse<Todo> {
  assert.ok(world.apiResponse, 'No API response recorded')
  return world.apiResponse
}

export async function requestTodo(this: TestWorld, id: number): Promise<void> {
  this.apiResponse = await new TodoApi(this.parameters.apiBaseUrl).getTodo(id)
}

export function assertResponseStatus(this: TestWorld, expectedStatus: number): void {
  assert.equal(requireApiResponse(this).status, expectedStatus)
}

export function assertResponseIsJson(this: TestWorld): void {
  assert.match(requireApiResponse(this).contentType ?? '', /^application\/json/)
}

export function assertResponseContainsTodo(this: TestWorld, expectedId: number): void {
  assert.equal(requireApiResponse(this).body.id, expectedId)
}

export function assertTodoTitleIsNotEmpty(this: TestWorld): void {
  assert.ok(requireApiResponse(this).body.title.trim().length > 0, 'Todo title was empty')
}
