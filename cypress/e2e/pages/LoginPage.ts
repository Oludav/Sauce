import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // LoginPage inherits all common login functionality from BasePage

  // Method to perform login with a random valid user
  public performValidLogin() {
    this.validLogin();
    // Assert successful login - verify inventory page is loaded
    cy.get('.inventory_list').should('be.visible');
    cy.get('.title').should('have.text', 'Products');
  }

  // Method to perform login with invalid credentials
  public performInvalidLogin() {
    this.invalidLogin();
    // Assert is already in invalidLogin method
  }
}
