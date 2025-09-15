import 'cypress-axe';

Cypress.Commands.add('testA11y', (context: string | Node = '') => {
  cy.injectAxe();

  cy.checkA11y(context, {
    // includedImpacts: ['critical', 'serious'],
    // runOnly: ['wcag2a', 'wcag2aa'],
  }, (violations) => {
    violations.forEach(v => {
      cy.log(`${v.id} (${v.impact}): ${v.description}`);
    });
  }, false);
});
