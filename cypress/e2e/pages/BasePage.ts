import { getRandomUser } from '../../data/data';

export class BasePage {
  // Common locators for authentication
  protected usernameField = '[data-test="username"]';
  protected passwordField = '[data-test="password"]';
  protected loginButton = '[data-test="login-button"]';

  // Common getter methods
  protected getUsernameField() {
    return cy.get(this.usernameField);
  }

  protected getPasswordField() {
    return cy.get(this.passwordField);
  }

  protected getLoginButton() {
    return cy.get(this.loginButton);
  }

  // Common action methods
  protected typeUsername(username: string) {
    this.getUsernameField().type(username);
  }

  protected typePassword(password: string) {
    this.getPasswordField().type(password);
  }

  protected clickLoginButton() {
    this.getLoginButton().click();
  }

  // Common login workflows
  protected validLogin() {
    const username = getRandomUser();
    this.typeUsername(username);
    // Assert username field has value
    this.getUsernameField().should('have.value', username);

    const password = Cypress.env('USER_PASSWORD');
    this.typePassword(password);
    // Assert password field has value
    this.getPasswordField().should('have.value', password);

    this.clickLoginButton();
  }

  protected invalidLogin() {
    this.typeUsername('locked_out_user');
    this.getUsernameField().should('have.value', 'locked_out_user');

    const password = Cypress.env('USER_PASSWORD');
    this.typePassword(password);
    this.getPasswordField().should('have.value', password);

    this.clickLoginButton();
    // Assert error message for locked out user
    cy.contains('Epic sadface: Sorry, this user has been locked out.').should(
      'be.visible'
    );
  }

  protected loginWithCredentials(username: string, password: string) {
    this.typeUsername(username);
    this.getUsernameField().should('have.value', username);

    this.typePassword(password);
    this.getPasswordField().should('have.value', password);

    this.clickLoginButton();
  }
}
