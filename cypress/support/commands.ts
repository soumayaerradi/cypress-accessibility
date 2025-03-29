import 'cypress-axe';

Cypress.Commands.add('testA11y', () => {
  cy.injectAxe();
  cy.checkA11y();
});
