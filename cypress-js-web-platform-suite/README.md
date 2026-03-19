# Cypress JS Web Platform Suite

![Cypress](https://img.shields.io/badge/Cypress-13.x-17202C?logo=cypress&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)

A Cypress E2E test suite demonstrating web platform testing patterns including custom commands, network interception, fixture-driven data, and responsive viewport testing. Built against [Cypress Example App](https://example.cypress.io).

## What This Demonstrates

- **Custom Commands:** Reusable Cypress commands for common actions (`getByTestId`, `fillForm`, `verifyPageLoad`)
- **Network Interception:** API response validation, stubbing, and request monitoring using `cy.intercept()`
- **Fixture-driven Tests:** Externalized test data via JSON fixtures
- **Responsive Testing:** Cross-viewport validation across mobile, tablet, and desktop breakpoints
- **Form Interactions:** Comprehensive form element testing (inputs, checkboxes, dropdowns, submit)

## Project Structure

```
cypress-js-web-platform-suite/
├── package.json
├── cypress.config.js
├── cypress/
│   ├── e2e/
│   │   ├── todo-app.cy.js          # Todo CRUD operations
│   │   ├── form-actions.cy.js      # Form element interactions
│   │   ├── network-intercept.cy.js # API interception & stubbing
│   │   └── viewport-testing.cy.js  # Responsive breakpoint tests
│   ├── support/
│   │   ├── commands.js             # Custom reusable commands
│   │   └── e2e.js                  # Global support configuration
│   └── fixtures/
│       └── test-data.json          # Shared test data
```

## Setup

```bash
# Install dependencies
npm install

# Open Cypress Test Runner (interactive)
npm run cy:open

# Run all tests headlessly
npm run cy:run

# Run with Chrome browser
npm run cy:run:chrome
```

## Test Coverage

| Spec File                | Scenarios                                                  |
|--------------------------|------------------------------------------------------------|
| `todo-app.cy.js`         | Add, complete, delete, filter todos                        |
| `form-actions.cy.js`     | Type, focus/blur, clear, submit, checkbox, dropdown        |
| `network-intercept.cy.js`| Intercept responses, stub APIs, monitor request count      |
| `viewport-testing.cy.js` | Mobile/tablet/desktop viewports, preset device sizes       |

## Professional Context

This suite reflects patterns used when building a QA function from zero as a sole tester — covering web platform validation with structured test organization, reusable commands, and cross-device testing for concurrent product releases.
