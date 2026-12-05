import { Then, When } from '@cucumber/cucumber'
import { assertHeard, sayHello } from '../actions/greeting.actions.ts'

When('the greeter says hello', sayHello)
Then('I should have heard {string}', assertHeard)
