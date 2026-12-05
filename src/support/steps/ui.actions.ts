import assert from 'node:assert/strict'
import type { TestWorld } from '../world.ts'

export async function openTodoMvc(this: TestWorld): Promise<void> {
  await this.todoMvc.open(this.parameters.uiBaseUrl)
}

export async function addTodo(this: TestWorld, title: string): Promise<void> {
  await this.todoMvc.addTodo(title)
}

export async function completeTodo(this: TestWorld, title: string): Promise<void> {
  await this.todoMvc.completeTodo(title)
}

export async function assertTodoListContains(this: TestWorld, title: string): Promise<void> {
  assert.equal(await this.todoMvc.todoTitle(title), title)
}

export async function assertTodoIsCompleted(this: TestWorld, title: string): Promise<void> {
  assert.equal(await this.todoMvc.isCompleted(title), true)
}
