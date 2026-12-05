import assert from 'node:assert/strict'
import { Greeter } from '../../app/greeter.ts'
import type { TestWorld } from '../world.ts'

export function sayHello(this: TestWorld): void {
  this.whatIHeard = new Greeter().sayHello()
}

export function assertHeard(this: TestWorld, expectedResponse: string): void {
  assert.equal(this.whatIHeard, expectedResponse)
}
