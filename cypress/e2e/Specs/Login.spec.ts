/// <reference types="cypress" />
import { LoginPage } from '../pages/LoginPage';

describe('Login Test', () => {
  let loginPage: LoginPage;

  beforeEach(() => {
    loginPage = new LoginPage();
    cy.visit('/');
  });

  it('user should be able to login with valid credentials', () => {
    loginPage.performValidLogin();
  });

  it('user should be able to login with invalid credentials', () => {
    loginPage.performInvalidLogin();
  });
});