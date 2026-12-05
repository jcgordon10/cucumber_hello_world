import { World, setWorldConstructor } from '@cucumber/cucumber'
import type { ApiResponse, Todo } from '../todo-api.ts'

export interface TestParameters {
  baseUrl: string
  apiBaseUrl: string
}

export class TestWorld extends World<TestParameters> {
  whatIHeard = ''
  apiResponse: ApiResponse<Todo> | undefined = undefined
}

setWorldConstructor(TestWorld)
