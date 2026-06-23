import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor'

Given('que acesso o catálogo de produtos', () => {
  cy.visit('/products')
  cy.contains('h2', 'All Products').should('be.visible')
})

When('busco pelo produto existente configurado', () => {
  cy.fixture('products').then((products) => {
    cy.wrap(products.existingSearchTerm).as('searchTerm')
    cy.searchProduct(products.existingSearchTerm)
  })
})

When('busco pelo produto inexistente configurado', () => {
  cy.fixture('products').then((products) => {
    cy.wrap(products.missingSearchTerm).as('searchTerm')
    cy.searchProduct(products.missingSearchTerm)
  })
})

Then('devo visualizar resultados relacionados à busca', () => {
  cy.get('@searchTerm').then((searchTerm) => {
    cy.contains('h2', 'Searched Products').should('be.visible')
    cy.get('.productinfo p').should('have.length.greaterThan', 0)
    cy.contains('.productinfo p', new RegExp(searchTerm, 'i')).should('be.visible')
  })
})

Then('nenhum produto deve ser retornado', () => {
  cy.contains('h2', 'Searched Products').should('be.visible')
  cy.get('.features_items').find('.productinfo').should('not.exist')
})
