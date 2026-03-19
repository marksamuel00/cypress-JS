describe('Network Interception', () => {
  it('intercepts and validates API responses', () => {
    cy.intercept('GET', '**/comments/*').as('getComment')

    cy.visit('/commands/network-requests')
    cy.get('.network-btn').click()

    cy.wait('@getComment').then((interception) => {
      expect(interception.response.statusCode).to.eq(200)
      expect(interception.response.body).to.have.property('body')
    })
  })

  it('stubs a network response', () => {
    const stubbedResponse = {
      postId: 1,
      id: 1,
      name: 'Stubbed Comment',
      email: 'stub@example.com',
      body: 'This is a stubbed response for testing',
    }

    cy.intercept('GET', '**/comments/*', stubbedResponse).as('stubbedComment')

    cy.visit('/commands/network-requests')
    cy.get('.network-btn').click()

    cy.wait('@stubbedComment').then((interception) => {
      expect(interception.response.body.name).to.eq('Stubbed Comment')
    })
  })

  it('monitors request count', () => {
    let requestCount = 0

    cy.intercept('GET', '**/*', () => {
      requestCount++
    })

    cy.visit('/commands/network-requests')

    cy.wrap(null).then(() => {
      expect(requestCount).to.be.greaterThan(0)
    })
  })
})
