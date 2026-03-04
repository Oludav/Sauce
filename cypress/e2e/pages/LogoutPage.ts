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
    // Assert user is logged in
    cy.get('.inventory_list').should('be.visible');
    cy.get('.title').should('have.text', 'Products');

    this.clickLogoutButton();
    // Assert logout was successful - back to login page
    cy.get('[data-test="username"]').should('be.visible');
    cy.get('[data-test="password"]').should('be.visible');
    cy.contains('Swag Labs').should('be.visible');
  }

  public static Logout() {
    const logoutPage = new LogoutPage();
    logoutPage.logout();
  }
}