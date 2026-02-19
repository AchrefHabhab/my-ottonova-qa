/// <reference types="cypress" />

declare namespace Cypress {
  interface Chainable<Subject = any> {
    assertElementDoesNotExist(selector: string): Chainable<JQuery<HTMLElement>>;
    clickButton(
      selector: string,
      label?: string,
      index?: number,
      options?: Partial<Cypress.ClickOptions>
    ): Chainable<JQuery<HTMLElement>>;
    acceptCookieBannerIfPresent(): Chainable<Subject>;
    navigateToBirthdateStep(options: { income: string; startDate: string }): Chainable<Subject>;
    fillBirthdateFields(options: { day: string; month: string; year: string }): Chainable<Subject>;
    assertBirthdateValidationError(fallbackText?: string): Chainable<Subject>;
  }
}
