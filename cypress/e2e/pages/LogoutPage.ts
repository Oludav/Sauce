import { getRandomUser } from '../../data/data';  
export class LogoutPage { 
  // Locators for the elements on the Login page
  private usernameField = '[data-test="username"]';
  private passwordField = '[data-test="password"]';
  private loginButton = '[data-test="login-button"]';
  private logoutButton = '#logout_sidebar_link';




  getusernameField() {
    return cy.get(this.usernameField);
  }
  typeUsername(username: string) {
    this.getusernameField().type(username);
  }
  
  getpasswordField() {
    return cy.get(this.passwordField);
  }
  typePassword(password: string) {
    this.getpasswordField().type(password);
  }
  
  getloginButton() {
    return cy.get(this.loginButton);
  }
  clickLoginButton() {
    this.getloginButton().click();
  }
  getlogoutButton() {
    return cy.get(this.logoutButton);
  }
  clicklogoutButton() {
    this.getlogoutButton().click();
  } 

  // Method to perform login with a random valid user

  validLogin() { 
    const username = getRandomUser();
    this.typeUsername(username);
    const password = Cypress.env('USER_PASSWORD');
    this.typePassword(password);
    this.clickLoginButton();
  }

  // Method to perform login with a random invalid user credentials

  invalidLogin() { 
    this.typeUsername("locked_out_user");
    const password = Cypress.env('USER_PASSWORD');
    this.typePassword(password);
    this.clickLoginButton();
    cy.contains('Epic sadface: Sorry, this user has been locked out.').should('be.visible');
  }
  

  // Method to perform user can log out successfully
  logout() { 
    this.typeUsername("standard_user");
    const password = Cypress.env('USER_PASSWORD');
    this.typePassword(password);
    this.clickLoginButton();
    this.clicklogoutButton();
    cy.contains('Swag Labs').should('be.visible');
  }
  
 
}