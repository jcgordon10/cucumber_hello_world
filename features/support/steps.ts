import assert from 'node:assert/strict'
import { When, Then } from '@cucumber/cucumber'
import { Greeter } from '../../src/index.ts'
import type { GreetingWorld } from './world.ts'

When('the greeter says hello', function (this: GreetingWorld) {
  this.whatIHeard = new Greeter().sayHello()
})

Then(
  'I should have heard {string}',
  function (this: GreetingWorld, expectedResponse: string) {
    assert.equal(this.whatIHeard, expectedResponse)
  }
)
