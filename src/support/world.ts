import { setWorldConstructor, World } from '@cucumber/cucumber'
import type { BrowserContext, Page } from 'playwright'
import type { ApiResponse, Todo } from '../app/todo-api.ts'
import { TodoMvcPage } from './pages/todo-mvc.page.ts'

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

  get todoMvc(): TodoMvcPage {
    if (!this.page) {
      throw new Error('No browser page available; the @ui tag is required')
    }
    return new TodoMvcPage(this.page)
  }
}

setWorldConstructor(TestWorld)
