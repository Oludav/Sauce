import { BasePage } from './BasePage';

export class LogoutPage extends BasePage {
  // Logout-specific locators
  private logoutButton = '#logout_sidebar_link';

  // Getter method for logout button
  private getLogoutButton() {
    return cy.get(this.logoutButton);
  }

  // Action method
  private clickLogoutButton() {
    this.getLogoutButton().click();
  }

  // Public workflow methods
  public performValidLogin() {
    this.validLogin();
  }

  public performInvalidLogin() {
    this.invalidLogin();
  }

  public logout() {
    this.loginWithCredentials('standard_user', Cypress.env('USER_PASSWORD'));
    // Verify we're logged in
    cy.get('#menu_button_container').should('be.visible');
    this.clickLogoutButton();
    // Verify we're back at login page
    cy.url().should('include', '/index.html');
    cy.contains('Swag Labs').should('be.visible');
    cy.get(this.usernameField).should('be.visible');
    cy.get(this.passwordField).should('be.visible');
  }

  public static Logout() {
    const logoutPage = new LogoutPage();
    logoutPage.logout();
  }
}