describe('Viewport & Responsive Testing', () => {
  const viewports = [
    { name: 'Mobile', width: 375, height: 812 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Desktop', width: 1280, height: 720 },
  ]

  viewports.forEach(({ name, width, height }) => {
    context(`${name} (${width}x${height})`, () => {
      beforeEach(() => {
        cy.viewport(width, height)
        cy.visit('/')
      })

      it('renders the main navigation', () => {
        cy.get('.navbar').should('exist')
      })

      it('displays content within viewport bounds', () => {
        cy.get('body').invoke('outerWidth').should('be.lte', width)
      })
    })
  })

  it('uses preset viewport sizes', () => {
    cy.viewport('iphone-x')
    cy.visit('/')
    cy.get('.navbar').should('exist')

    cy.viewport('macbook-15')
    cy.visit('/')
    cy.get('.navbar').should('be.visible')
  })
})
