# QA strategy for the Digital Assistant

## 1. Test types to cover the app

1. **Unit tests** – Pure functions that calculate eligibility, premium ranges, date validation, or map form data into API payloads.
2. **Component tests** – Input widgets (birthdate fields, income mask, insurance selection cards) rendered in isolation to verify formatting, masking, and validation messages per locale.
3. **API/contract tests** – Direct calls to the tariff calculation services to ensure request/response schemas, status codes, and error payloads remain stable across versions.
4. **Integration tests** – Browser-level tests that stub only the backend, ensuring the frontend correctly handles happy/error paths from the tariff API, cookie banner, and analytics hooks.
5. **End-to-end tests** – A small set of critical journeys per insurance type (comprehensive, civil servant, clinic, dental) that go from landing page to results and exercise the three follow-up CTAs (appointment, offer email, signup).
6. **Non-functional tests** – Accessibility checks (axe/lighthouse), cross-browser smoke (Safari/iOS, Chrome/Android), and basic performance budgets (time to first result, CTA responsiveness).
7. **Manual/exploratory sessions** – Hands-on checks for UI polish, unusual marketing setups, and complex persona mixes that need human judgment.

## 2. Test cases, automation scope, and edge cases

### Key cases

- **Happy paths per persona** – Employed, self-employed, student, trainee, and civil servant flows with valid data should reach the results page and show the three CTAs.
- **Input validation** – Birthdate (invalid day/month, future date, underage), income masking and min threshold, start date options limited to valid future months, children age vs. parent age.
- **Navigation and restart** – Sidebar highlights completed steps, restart button clears data, back/forward preserves values.
- **Results page behavior** – Tariff cards display premiums, CTAs trigger the correct modals/forms, analytics events fire once per CTA.
- **Error handling** – API timeout or 500 shows a friendly retry, partial tariff responses don’t break the UI, cookie banner consent is required before interaction.

### Automation vs. manual

- Automate: representative happy paths, all birthdate validations, navigation/restart smoke, API contract tests, and the CTA interactions using Cypress (data-cy selectors). API tests run via `cy.request` (similar to the PokeAPI examples).
- Manual/exploratory: copy and visual checks, rare marketing configurations, and complex multi-person scenarios (e.g., multiple children, mixed insurance products) where UI polish matters more than regression risk.

### Edge cases to watch

- **Boundary ages** – 16/17 for clinic/dental eligibility, 39/40 for trainee, 65+ for premium adjustments.
- **Impossible dates** – 31 April, Feb 29 on non-leap years, future birthdays, child birthdate earlier than parent.
- **Consent blockers** – Cookie banner or tracking consent prevents clicks unless dismissed.
- **API variance** – Empty tariff lists, partial pricing data, or currency/locale mismatch in responses.

These layers and cases ensure we cover both the business-critical journeys (quoting tariffs and driving follow-up actions) and the validation-heavy inputs that historically cause regressions.
