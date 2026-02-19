describe('Beitragsrechner – Geburtstagsprüfung', () => {
  let testData;

  before(() => {
    cy.fixture('testData').then((data) => {
      testData = data;
    });
  });

  context('Valid scenario', () => {
    beforeEach(() => {
      cy.navigateToBirthdateStep({ income: testData.income, startDate: testData.startDate });
    });

    it('allows progressing with valid birthdate', () => {
      cy.fillBirthdateFields(testData.validBirthdate);
      cy.clickButton('birthday-continue');
      cy.assertElementDoesNotExist('day');
    });
  });

  context('Validation errors', () => {
    beforeEach(() => {
      cy.navigateToBirthdateStep({ income: testData.income, startDate: testData.startDate });
    });

    it('blocks day 32', () => {
      const birthdate = testData.invalidBirthdates.find((entry) => entry.description === 'invalid day');
      cy.fillBirthdateFields(birthdate);
      cy.assertBirthdateValidationError();
    });

    it('blocks month 13', () => {
      const birthdate = testData.invalidBirthdates.find((entry) => entry.description === 'invalid month');
      cy.fillBirthdateFields(birthdate);
      cy.assertBirthdateValidationError();
    });

    it('blocks future years', () => {
      const birthdate = testData.invalidBirthdates.find((entry) => entry.description === 'future year');
      cy.fillBirthdateFields(birthdate);
      cy.assertBirthdateValidationError('Bitte überprüfe deine Eingaben');
    });

    it('blocks invalid leap day', () => {
      const birthdate = testData.invalidBirthdates.find((entry) => entry.description === 'invalid leap year date');
      cy.fillBirthdateFields(birthdate);
      cy.assertBirthdateValidationError();
    });

    it('blocks underage users', () => {
      const birthdate = testData.invalidBirthdates.find((entry) => entry.description === 'underage');
      cy.fillBirthdateFields(birthdate);
      cy.get('[data-cy="min-age-validation-message"]').should('be.visible');
      cy.get('[data-cy="birthday-continue"]').should('be.disabled');
    });
  });
});
