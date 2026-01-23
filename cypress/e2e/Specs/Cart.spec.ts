/// <reference types="cypress" />
import { CartPage } from '../pages/CartPage';

describe('Cart Test', () => {
  let cartPage: CartPage;

  beforeEach(() => {
    cartPage = new CartPage();
    cy.visit('/');
  });

  it('Verify user can select item to add to cart', () => {
    cartPage.addToCart();
  });

  it('Verify that user can validate cart', () => {
    cartPage.validateCart();
  });

  it('Verify that user can checkout', () => {
    cartPage.validateCartCheckout();
  });
});