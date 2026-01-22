 /// <reference types="cypress" />
import { LogoutPage } from '../pages/LogoutPage';
const logoutPage = new LogoutPage();

describe('Logout Test', () => {
   beforeEach(async () => {
    cy.visit('/');
  })

  
  it('user should be able to login with valid credentials', () => {
  logoutPage.logout();
  });

    
  
})