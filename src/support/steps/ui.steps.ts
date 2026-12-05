import { Given, Then, When } from '@cucumber/cucumber'
import {
  addTodo,
  assertTodoIsCompleted,
  assertTodoListContains,
  completeTodo,
  openTodoMvc,
} from '../actions/ui.actions.ts'

Given('I open the TodoMVC app', openTodoMvc)
When('I add a todo {string}', addTodo)
When('I complete the todo {string}', completeTodo)
Then('the todo list should contain {string}', assertTodoListContains)
Then('the todo {string} should be completed', assertTodoIsCompleted)
