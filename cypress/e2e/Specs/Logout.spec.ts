 /// <reference types="cypress" />
import { LogoutPage } from '../pages/LogoutPage';

describe('Logout Test', () => {
  let logoutPage: LogoutPage;

  beforeEach(() => {
    logoutPage = new LogoutPage();
    cy.visit('/');
  });

  it('user should be able to logout', () => {
    logoutPage.logout();
  });
});