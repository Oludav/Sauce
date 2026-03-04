import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  // Cart-specific locators
  private addToCartButton = '[data-test="add-to-cart-sauce-labs-backpack"]';
  private cartButton = '[data-test="shopping-cart-link"]';
  private checkoutButton = '[data-test="checkout"]';
  private firstNameField = '[data-test="firstName"]';
  private lastNameField = '[data-test="lastName"]';
  private postalCodeField = '[data-test="postalCode"]';
  private continueButton = '[data-test="continue"]';
  private finishButton = '[data-test="finish"]';
  private removeFromCartButton = '[data-test="remove-sauce-labs-backpack"]';

  // Getter methods for cart-specific elements
  private getAddToCartButton() {
    return cy.get(this.addToCartButton);
  }

  private getCartButton() {
    return cy.get(this.cartButton);
  }

  private getCheckoutButton() {
    return cy.get(this.checkoutButton);
  }

  private getFirstNameField() {
    return cy.get(this.firstNameField);
  }

  private getLastNameField() {
    return cy.get(this.lastNameField);
  }

  private getPostalCodeField() {
    return cy.get(this.postalCodeField);
  }

  private getContinueButton() {
    return cy.get(this.continueButton);
  }

  private getFinishButton() {
    return cy.get(this.finishButton);
  }

  // Action methods
  private clickAddToCartButton() {
    this.getAddToCartButton().click();
  }

  private clickCartButton() {
    this.getCartButton().click();
  }

  private clickCheckoutButton() {
    this.getCheckoutButton().click();
  }

  private typeFirstName(firstName: string) {
    this.getFirstNameField().type(firstName);
  }

  private typeLastName(lastName: string) {
    this.getLastNameField().type(lastName);
  }

  private typePostalCode(postalCode: string | number) {
    this.getPostalCodeField().type(String(postalCode));
  }

  private clickContinueButton() {
    this.getContinueButton().click();
  }

  private clickFinishButton() {
    this.getFinishButton().click();
  }

  // Public workflow methods
  public addToCart() {
    this.validLogin();
    // Assert inventory page is loaded
    cy.get('.inventory_list').should('be.visible');

    this.clickAddToCartButton();
    // Assert item was added to cart
    cy.get(this.removeFromCartButton).should('be.visible');
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1');
  }

  public validateCart() {
    this.validLogin();
    // Assert inventory page is loaded
    cy.get('.inventory_list').should('be.visible');

    this.clickAddToCartButton();
    // Assert item was added
    cy.get(this.removeFromCartButton).should('be.visible');

    this.clickCartButton();
    // Assert cart page is loaded with item
    cy.get('.cart_list').should('be.visible');
    cy.contains('Sauce Labs Backpack').should('be.visible');
    cy.get('[data-test="inventory-item-name"]').should('contain', 'Sauce Labs Backpack');
  }

  public validateCartCheckout() {
    this.validLogin();
    // Assert inventory page is loaded
    cy.get('.inventory_list').should('be.visible');

    this.clickAddToCartButton();
    cy.get(this.removeFromCartButton).should('be.visible');

    this.clickCartButton();
    cy.get('.cart_list').should('be.visible');

    this.clickCheckoutButton();
    // Assert checkout page is loaded
    cy.contains('Checkout: Your Information').should('be.visible');
    cy.get(this.firstNameField).should('be.visible');

    this.typeFirstName('David');
    this.getFirstNameField().should('have.value', 'David');

    this.typeLastName('Olusoga');
    this.getLastNameField().should('have.value', 'Olusoga');

    this.typePostalCode(12345);
    this.getPostalCodeField().should('have.value', '12345');

    this.clickContinueButton();
    // Assert overview page is loaded
    cy.contains('Checkout: Overview').should('be.visible');
    cy.get('.summary_info').should('be.visible');

    this.clickFinishButton();
    // Assert checkout is complete
    cy.contains('Checkout: Complete!').should('be.visible');
    cy.contains('Thank you for your order!').should('be.visible');
    cy.get('.pony_express').should('be.visible');
  }
}