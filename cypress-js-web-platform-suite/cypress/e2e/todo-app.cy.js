describe('Todo Application', () => {
  beforeEach(() => {
    cy.visit('/todo')
  })

  it('displays the todo app header', () => {
    cy.get('.header h1').should('be.visible')
  })

  it('adds a new todo item', () => {
    cy.get('.new-todo')
      .type('Run regression tests{enter}')

    cy.get('.todo-list li')
      .last()
      .should('contain.text', 'Run regression tests')
  })

  it('completes a todo item', () => {
    cy.get('.new-todo').type('Verify build{enter}')

    cy.get('.todo-list li')
      .last()
      .find('.toggle')
      .click()

    cy.get('.todo-list li')
      .last()
      .should('have.class', 'completed')
  })

  it('deletes a todo item', () => {
    cy.get('.new-todo').type('Temporary task{enter}')

    cy.get('.todo-list li').last().trigger('mouseover')
    cy.get('.todo-list li')
      .last()
      .find('.destroy')
      .click({ force: true })
  })

  it('filters active and completed todos', () => {
    cy.get('.new-todo')
      .type('Active task{enter}')
      .type('Completed task{enter}')

    cy.get('.todo-list li').last().find('.toggle').click()

    cy.contains('Active').click()
    cy.get('.todo-list li').should('have.length.gte', 1)

    cy.contains('Completed').click()
    cy.get('.todo-list li').should('have.length.gte', 1)
  })
})
