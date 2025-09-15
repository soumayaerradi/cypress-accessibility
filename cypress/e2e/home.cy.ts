describe('Home page accessibility', () => {
  it('should have no serious accessibility issues', () => {
    cy.visit('/home');
    cy.testA11y();
  });
});

describe('Contact page accessibility', () => {
  it('should have no serious accessibility issues', () => {
    cy.visit('/contact');
    cy.testA11y();
  });
});

describe('Custom modal accessibility', () => {
  it('should show the modal and check for a11y violations', () => {
    cy.visit('/home');

    cy.contains('Open Dialog').click();
    cy.get('[role="dialog"]').should('be.visible');

    cy.testA11y('[role="dialog"]');
  });
});
