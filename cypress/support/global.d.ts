declare namespace Cypress {
  interface Chainable {
    /**
     * Runs axe-core accessibility checks on the page or a given DOM element.
     * @param context Optional selector or DOM node to scope the check (default: whole page)
     */
    testA11y(context?: string | Node): Chainable<void>;
  }
}
