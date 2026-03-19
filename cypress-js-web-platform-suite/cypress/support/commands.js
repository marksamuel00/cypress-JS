Cypress.Commands.add('getByTestId', (testId) => {
  return cy.get(`[data-testid="${testId}"]`)
})

Cypress.Commands.add('shouldBeVisible', { prevSubject: true }, (subject) => {
  cy.wrap(subject).should('be.visible')
  return cy.wrap(subject)
})

Cypress.Commands.add('verifyPageLoad', (path, title) => {
  cy.url().should('include', path)
  if (title) {
    cy.title().should('contain', title)
  }
})

Cypress.Commands.add('fillForm', (formData) => {
  Object.entries(formData).forEach(([selector, value]) => {
    cy.get(selector).clear().type(value)
  })
})
