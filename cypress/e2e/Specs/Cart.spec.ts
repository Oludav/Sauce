 /// <reference types="cypress" />
import { CartPage } from '../pages/CartPage';
const cartPage = new CartPage();

describe('Login Test', () => {
   beforeEach(async () => {
    cy.visit('/');
  })

  

  it('Verify user can select item to add to cart', () => {
  cartPage.addtoCart();
  });

  it('Verify that user can validated cart', () => {
  cartPage.validateCart();
  });
  
  it('Verify that user can checkout', () => {
  cartPage.validatecartCheckout();
  });

})