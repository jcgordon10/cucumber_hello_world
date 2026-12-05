import { setWorldConstructor, World } from '@cucumber/cucumber'
import type { BrowserContext, Page } from 'playwright'
import type { ApiResponse, Todo } from '../todo-api.ts'

export interface TestParameters {
  baseUrl: string
  apiBaseUrl: string
  uiBaseUrl: string
}

export class TestWorld extends World<TestParameters> {
  whatIHeard = ''
  apiResponse: ApiResponse<Todo> | undefined = undefined
  context: BrowserContext | undefined = undefined
  page: Page | undefined = undefined
}

setWorldConstructor(TestWorld)
