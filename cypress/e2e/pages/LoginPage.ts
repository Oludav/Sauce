import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // LoginPage inherits all common login functionality from BasePage
  // Additional page-specific methods can be added here

  // Method to perform login with a random valid user
  public performValidLogin() {
    this.validLogin();
  }

  // Method to perform login with invalid credentials
  public performInvalidLogin() {
    this.invalidLogin();
  }
}
