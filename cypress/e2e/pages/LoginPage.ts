import { getRandomUser } from '../../data/data';  
export class LoginPage { 
  // Locators for the elements on the Login page
  private usernameField = '[data-test="username"]';
  private passwordField = '[data-test="password"]';
  private loginButton = '[data-test="login-button"]';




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
  
  
 
}
