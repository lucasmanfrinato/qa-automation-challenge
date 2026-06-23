Cypress.Commands.add('login', (email, password) => {
  cy.visit('/login')
  cy.get('[data-qa="login-email"]').clear().type(email)
  cy.get('[data-qa="login-password"]').clear().type(password, { log: false })
  cy.get('[data-qa="login-button"]').click()
})

Cypress.Commands.add('searchProduct', (productName) => {
  cy.get('#search_product').clear().type(productName)
  cy.get('#submit_search').click()
  cy.contains('.title', 'Searched Products').should('be.visible')
})

Cypress.Commands.add('addProductToCart', (productId) => {
  cy.visit(`/product_details/${productId}`)
  cy.get('button.cart').should('be.visible').click()
  cy.get('.modal-content').should('be.visible')
})

Cypress.Commands.add('openCartFromModal', () => {
  cy.get('.modal-content').within(() => {
    cy.contains('a', 'View Cart').click()
  })
  cy.url().should('include', '/view_cart')
})
