@filter @filter_algorithm
Feature: Render interactive Algorithm flowcharts on a page
  As a teacher
  In order to provide runnable flowcharts inside course content
  I need the Algorithm filter to turn marked diagram images into an interactive viewer

  Background:
    Given the following "courses" exist:
      | fullname | shortname |
      | Course 1 | C1        |
    And the following "activities" exist:
      | activity | name          | course | idnumber | content                                                                                                                                                                                                    |
      | page     | Algorithm lab | C1     | page1    | <p><img src="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'/%3E" alt="Algorithm" data-algorithm="eyJmdW5jdGlvbnMiOlt7Im5hbWUiOiJNYWluIiwicGFyYW1zIjpbXSwicmV0dXJuVHlwZSI6IiIsImJvZHkiOlt7ImlkIjoiYjEiLCJ0eXBlIjoib3V0cHV0IiwiZXhwciI6IjQyIn1dfV19" data-algorithm-run="1"></p> |
    And the "algorithm" filter is "on"

  @javascript
  Scenario: An interactive Algorithm diagram renders its runnable viewer on a page
    When I am on the "page1" "page activity" page logged in as admin
    Then ".tiny_algorithm-viewer" "css_element" should exist
    And ".tiny_algorithm-view-svg svg" "css_element" should exist
