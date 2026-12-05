import { Then, When } from '@cucumber/cucumber'
import {
  assertResponseContainsTodo,
  assertResponseIsJson,
  assertResponseStatus,
  assertTodoTitleIsNotEmpty,
  requestTodo,
} from '../actions/api.actions.ts'

When('I request todo {int} from the todo API', { timeout: 10_000 }, requestTodo)
Then('the response status should be {int}', assertResponseStatus)
Then('the response should be JSON', assertResponseIsJson)
Then('the response should contain todo {int}', assertResponseContainsTodo)
Then('the todo title should not be empty', assertTodoTitleIsNotEmpty)
