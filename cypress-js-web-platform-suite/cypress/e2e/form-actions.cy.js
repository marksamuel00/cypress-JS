describe('Form Actions', () => {
  beforeEach(() => {
    cy.visit('/commands/actions')
  })

  it('types into input fields', () => {
    cy.get('.action-email')
      .type('qa-engineer@example.com')
      .should('have.value', 'qa-engineer@example.com')
  })

  it('handles focus and blur events', () => {
    cy.get('.action-focus')
      .focus()
      .should('have.class', 'focus')

    cy.get('.action-blur')
      .type('Testing blur event')
      .blur()
      .should('have.class', 'error')
  })

  it('clears input fields', () => {
    cy.get('.action-clear')
      .type('Clear this text')
      .should('have.value', 'Clear this text')
      .clear()
      .should('have.value', '')
  })

  it('submits a form', () => {
    cy.get('.action-form')
      .find('[type="text"]')
      .type('Testing form submit')

    cy.get('.action-form').submit()

    cy.get('.action-form')
      .next()
      .should('contain', 'Your form has been submitted!')
  })

  it('checks and unchecks checkboxes', () => {
    cy.get('.action-checkboxes [type="checkbox"]')
      .not('[disabled]')
      .check()
      .should('be.checked')

    cy.get('.action-checkboxes [type="checkbox"]')
      .not('[disabled]')
      .uncheck()
      .should('not.be.checked')
  })

  it('selects from dropdowns', () => {
    cy.get('.action-select')
      .select('apples')
      .should('have.value', 'fr-apples')
  })
})
