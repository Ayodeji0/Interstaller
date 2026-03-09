Feature: PAPSS Marketplace Login
  As a user of PAPSS Marketplace
  I want to be able to login with valid credentials
  So that I can access the dashboard

  Scenario: Successful login with valid credentials
    Given I am on the PAPSS Marketplace login page
    When I enter username "ayodeji@interstellar.cm"
    And I enter password "Love001@"
    And I click the Sign In button
    Then I should be redirected to the dashboard
    And I should see the cookie consent dialog
    When I accept the cookies
    Then the cookie consent dialog should be dismissed
    And I should see my name "Ayodeji Adebayo" in the user menu
    And I should see my email "ayodeji@interstellar.cm" in the user menu