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
