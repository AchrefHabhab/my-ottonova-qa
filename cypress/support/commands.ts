/// <reference path="./e2e.d.ts" />
import dayjs from 'dayjs';

import 'dayjs/locale/de';

dayjs.locale('de');

type BirthdateNavigationOptions = {
  income: string;
  startDate: string;
};

type BirthdateInput = {
  day: string;
  month: string;
  year: string;
};

Cypress.Commands.add('assertElementDoesNotExist', (selector: string) => {
  cy.get(`[data-cy*="${selector}"]`).should('not.exist');
});

Cypress.Commands.add(
  'clickButton',
  { prevSubject: 'optional' },
  (subject, selector: string, label?: string, index: number = 0, options?: Partial<Cypress.ClickOptions>) => {
    if (subject) {
      if (label) {
        cy.wrap(subject).find(`[data-cy="${selector}"]`).contains(label).click(options);
      } else {
        cy.wrap(subject).find(`[data-cy="${selector}"]`).eq(index).click(options);
      }
      return;
    }

    if (label) {
      cy.get(`[data-cy="${selector}"]`).contains(label).click(options);
      return;
    }

    cy.get(`[data-cy="${selector}"]`).eq(index).click(options);
  }
);

Cypress.Commands.add('acceptCookieBannerIfPresent', () => {
  const attemptAccept = (retriesLeft: number) => {
    cy.get('body').then(($body) => {
      const banner = $body.find('aside[data-nosnippet="1"]');
      if (!banner.length) {
        if (retriesLeft <= 0) {
          return;
        }

        cy.wait(500);
        attemptAccept(retriesLeft - 1);
        return;
      }

      cy.wrap(banner.get(0))
        .shadow()
        .find('[data-action="consent"][data-action-type="accept"]', { timeout: 10000 })
        .click({ force: true });
    });
  };

  attemptAccept(10);
});

Cypress.Commands.add('navigateToBirthdateStep', ({ income, startDate }: BirthdateNavigationOptions) => {
  cy.visit('/online-beitragsrechner');
  cy.acceptCookieBannerIfPresent();

  cy.contains('Wie ist dein Berufsstatus?').should('be.visible');
  cy.get('[data-cy="employment-status-option-employed"]').click();
  cy.get('[data-cy="income-input"]').type(income);
  cy.get('[data-cy="employment-status-continue"]').click();

  cy.get('[data-cy="full-insurance"]').click();
  cy.get('[data-cy="ingress-date"]').select(startDate);
  cy.get('[data-cy="insurance-product-continue"]').click();
});

Cypress.Commands.add('fillBirthdateFields', ({ day, month, year }: BirthdateInput) => {
  cy.get('[data-cy="day"]').clear().type(day);
  cy.get('[data-cy="month"]').clear().type(month);
  cy.get('[data-cy="year"]').clear().type(year);
});

Cypress.Commands.add('assertBirthdateValidationError', (fallbackText?: string) => {
  if (fallbackText) {
    cy.contains(fallbackText).should('be.visible');
  } else {
    cy.get('[data-cy="invalid-age-validation-message"]').should('be.visible');
  }

  cy.get('[data-cy="birthday-continue"]').should('be.disabled');
  cy.get('[data-cy="day"]').should('be.visible');
});

export {};