# Ottonova QA Project

This project contains automated E2E tests for Ottonova's Digital Assistant (Beitragsrechner) and API tests for PokeAPI.

## Project Structure

```
.
├── cypress/
│   ├── e2e/
│   │   ├── berufsstatus.cy.ts          # Main flow + birthdate validation tests
│   │   └── pokeapi.cy.ts               # PokeAPI backend tests
│   ├── fixtures/
│   │   └── testData.json               # Test data for all tests
│   └── support/
│       ├── commands.ts                 # Custom Cypress commands
│       └── e2e.ts                      # Support file configuration
├── cypress.config.js                   # Cypress configuration
├── tsconfig.json                       # TypeScript configuration
├── package.json                        # Project dependencies
├── QA_Strategy.md                      # QA strategy document
└── README.md                           # This file
```

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation

```bash
npm install
```

## Running Tests

### Run all tests in headless mode
```bash
npm test
```

### Open Cypress Test Runner (interactive mode)
```bash
npm run cy:open
```

### Run specific test file
```bash
npx cypress run --spec "cypress/e2e/berufsstatus.cy.ts"
```

## Test Coverage

### Frontend Tests (Beitragsrechner)

**`berufsstatus.cy.ts`** - Complete flow and validation tests

*Main Flow Test:*
- Cookie banner acceptance (conditional)
- Employment status selection (Angestellt)
- Income input (80.000)
- Insurance type selection (Vollversicherung)
- Start date selection (01.06.2026)
- Valid birthdate input
- Complete flow to results

*Birthdate Validation Tests:*
- Invalid day (32)
- Invalid month (13)
- Future year (2030)
- Invalid leap year date (29.02.2021)
- Each test navigates through full flow before testing birthdate validation

### Backend Tests (PokeAPI)

**API Tests** (`pokeapi.cy.ts`)
- GET pikachu - verify status, name, and abilities
- GET non-existent pokemon - verify 404 response
- GET charmander - verify types
- Response time validation

## Test Data

All test data is stored in `cypress/fixtures/testData.json` and includes:
- Valid income values
- Valid birthdate
- Invalid birthdate scenarios

## Best Practices Implemented

- **Selectors**: Using `data-cy` attributes as primary selectors
- **No hard waits**: Relying on Cypress retry-ability
- **Conditional testing**: Cookie banner handled conditionally following Cypress documentation
- **Fixture data**: Test data externalized for maintainability
- **TypeScript**: Full TypeScript support for type safety
- **Clean code**: No comments, minimal logic, clear structure

## Configuration

- **Base URL**: `https://www.ottonova.de`
- **Viewport**: 1280x720
- **Video recording**: Disabled
- **Screenshots**: Enabled on failure

## Notes

- Cookie banner is handled conditionally and will not fail tests if absent
- Shadow DOM access is used for third-party cookie consent widget
- All selectors follow best practices (data-cy > data-* > id > aria-label > text)
