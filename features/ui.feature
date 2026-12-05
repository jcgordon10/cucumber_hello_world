@ui
Feature: TodoMVC UI

  Scenario: Add a todo
    Given I open the TodoMVC app
    When I add a todo "Learn Playwright with Cucumber"
    Then the todo list should contain "Learn Playwright with Cucumber"

  Scenario: Complete a todo
    Given I open the TodoMVC app
    When I add a todo "Write a UI test"
    And I complete the todo "Write a UI test"
    Then the todo "Write a UI test" should be completed
