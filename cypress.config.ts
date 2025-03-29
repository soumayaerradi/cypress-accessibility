import { defineConfig } from 'cypress';

export default defineConfig({
  projectId: "i2iy26",
  e2e: {
    baseUrl: 'http://localhost:4200',
    supportFile: 'cypress/support/e2e.ts',
    specPattern: 'cypress/e2e/**/*.cy.ts',
  },
});
