/// <reference types="cypress" />
import 'cypress-real-events/support';

describe('example to-do app', () => {
  // Handle uncaught exceptions so test doesn't fail
  Cypress.on('uncaught:exception', (err, runnable) => {
    // return false to prevent Cypress from failing the test
    return false;
  });

  beforeEach(() => {
    cy.visit('https://v3-lts-eetestsystem.tooljet.com/login/qa-automation?redirectTo=/')
  })

  it('displays two todo items by default', () => {
    cy.get('#email').type('test1@tooljet.com');
    cy.get('#password').type('password');
    cy.get('.button-text').click();
    cy.get('[data-cy="create-new-app-button"]').click();
    cy.get('[data-cy="app-name-input"]').click();
    cy.get('[data-cy="app-name-input"]').type('QA Candidate App');
    cy.get('[data-cy="+-create-app"]').click();
    cy.get('.driver-close-btn').click();
    cy.xpath("//*[@value='QA Candidate App']").should('have.value', 'QA Candidate App');
    cy.get('[data-cy="page-logo"]').click();
    cy.xpath("//*[@class='dropdown-item tj-text tj-text-xsm'][1]").click()
    cy.xpath("(//*[text()='QA Candidate App'])[1]").should('exist');
    
cy.wait(2000); // give time for the cards to load

// Step 1: Scroll to the card and hover
cy.contains('.homepage-app-card', 'QA Candidate App')
  .realHover() // <- real hover using mouse simulation
  .wait(1000);

  cy.xpath("(//*[@data-cy='app-card-menu-icon'])[1]").should('be.visible').click({ force: true });

  cy.get("[data-cy='rename-app-card-option']").click();

  cy.wait(1000)
  cy.get('[data-cy="app-name-input"]').clear();
  cy.get('[data-cy="app-name-input"]').type("QA Candidate App Rename");
  cy.get('[data-cy="rename-app"]').click();
  cy.xpath("(//*[text()='QA Candidate App Rename'])[1]").should('exist');
  cy.contains('.homepage-app-card', 'QA Candidate App Rename')
  .realHover() // <- real hover using mouse simulation
  .wait(1000);

  cy.xpath("(//*[@data-cy='app-card-menu-icon'])[1]").should('be.visible').click({ force: true });
  cy.get('[data-cy="delete-app-card-option"]').click();
  cy.get('[data-cy="yes-button"]').click();
  cy.xpath("(//*[text()='QA Candidate App Rename'])[1]").should('not.exist')

   
  })
})
