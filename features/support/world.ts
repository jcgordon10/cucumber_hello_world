import { World, setWorldConstructor } from '@cucumber/cucumber'

export interface GreetingParameters {
  baseUrl: string
}

export class GreetingWorld extends World<GreetingParameters> {
  whatIHeard = ''
}

setWorldConstructor(GreetingWorld)
