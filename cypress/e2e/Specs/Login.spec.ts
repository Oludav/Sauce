 /// <reference types="cypress" />
import { LoginPage } from '../pages/LoginPage';
const loginPage = new LoginPage();

describe('Login Test', () => {
   beforeEach(async () => {
    cy.visit('/');
  })

  
  it('user should be able to login with valid credentials', () => {
  loginPage.validLogin();
  });

    it('user should be able to login with invalid credentials', () => {
  loginPage.invalidLogin();
  });
  
})