@api
Feature: Todo API

  Scenario: Fetch an existing todo
    When I request todo 1 from the todo API
    Then the response status should be 200
    And the response should be JSON
    And the response should contain todo 1
    And the todo title should not be empty
