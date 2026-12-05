import assert from 'node:assert/strict'
import { When, Then } from '@cucumber/cucumber'
import { Greeter } from '../index.ts'
import type { TestWorld } from './world.ts'

When('the greeter says hello', function (this: TestWorld) {
  this.whatIHeard = new Greeter().sayHello()
})

Then(
  'I should have heard {string}',
  function (this: TestWorld, expectedResponse: string) {
    assert.equal(this.whatIHeard, expectedResponse)
  }
)
