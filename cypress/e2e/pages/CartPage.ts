import { getRandomUser } from '../../data/data';  
export class CartPage { 
  // Locators for the elements on the Login page
  private usernameField = '[data-test="username"]';
  private passwordField = '[data-test="password"]';
  private loginButton = '[data-test="login-button"]';
  private addtocartButton = '[data-test="add-to-cart-sauce-labs-backpack"]';
  private cartButton = '[data-test="shopping-cart-link"]';
  private checkoutButton = '[data-test="checkout"]';
  private firstNameField = '[data-test="firstName"]';
  private lastNameField = '[data-test="lastName"]';
  private postalCodeField = '[data-test="postalCode"]';
  private continueButton = '[data-test="continue"]';
  private finishButton = '[data-test="finish"]';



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
    getaddtocartButton() {
    return cy.get(this.addtocartButton);
  }
    clickaddtocartButton() {
    this.getaddtocartButton().click();
  }
  getcartButton() {
    return cy.get(this.cartButton);
  }
    clickcartButton() {
    this.getcartButton().click();
  }
  getcheckoutButton() {
    return cy.get(this.checkoutButton);
  }
    clickcheckoutButton() {
    this.getcheckoutButton().click();
  }
    getfirstNameField() {
    return cy.get(this.firstNameField);
  }
  typefirstName(David: string) {
    this.getfirstNameField().type(David);
  }
    getlastNameField() {
    return cy.get(this.lastNameField);
  }
  typelastName(Olusoga: string) {
    this.getlastNameField().type(Olusoga);
  }
    getpostalCodeField() {
    return cy.get(this.postalCodeField);
  }
  typepostalCode(ywu: number | string) {
    this.getpostalCodeField().type(String(12345));
  }
    getcontinueButton() {
    return cy.get(this.continueButton);
  }
    clickcontinueButton() {
    this.getcontinueButton().click();
  }
    getfinishButton() {
    return cy.get(this.finishButton);
  }
    clickfinishButton() {
    this.getfinishButton().click();
  }
  

  

  // Method to perform select product to add to cart

  addtoCart() { 
    const username = getRandomUser();
    this.typeUsername(username);
    const password = Cypress.env('USER_PASSWORD');
    this.typePassword(password);
    this.clickLoginButton();
    this.clickaddtocartButton();
    cy.get('[data-test="remove-sauce-labs-backpack"]').should('be.visible');
  }

  // Method to perform validate cart

  validateCart() { 
    const username = getRandomUser();
    this.typeUsername(username);
    const password = Cypress.env('USER_PASSWORD');
    this.typePassword(password);
    this.clickLoginButton();
    this.clickaddtocartButton();
    this.clickcartButton();
    cy.contains('Sauce Labs Backpack').should('be.visible');
  }

  // Method to perform validate cart checkout

  validatecartCheckout() { 
    const username = getRandomUser();
    this.typeUsername(username);
    const password = Cypress.env('USER_PASSWORD');
    this.typePassword(password);
    this.clickLoginButton();
    this.clickaddtocartButton();
    this.clickcartButton();
    cy.contains('Sauce Labs Backpack').should('be.visible');
    this.clickcheckoutButton();
    cy.contains('Checkout: Your Information').should('be.visible');
    this.typefirstName("David");
    this.typelastName("Olusoga");
    this.typepostalCode(12345);
    this.clickcontinueButton();
    cy.contains('Checkout: Overview').should('be.visible');
    this.clickfinishButton();
    cy.contains('Checkout: Complete!').should('be.visible');
    cy.contains('Thank you for your order!').should('be.visible');
    
    
  }
 
}