import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor'

Given('que adiciono o produto configurado ao carrinho', () => {
  cy.fixture('products').then((fixtureData) => {
    cy.wrap(fixtureData).as('products')
    cy.addProductToCart(fixtureData.cartProduct.id)
  })
})

When('acesso o carrinho de compras', () => {
  cy.openCartFromModal()
})

Then('o produto configurado deve aparecer no carrinho', () => {
  cy.get('@products').then((products) => {
    cy.get('#cart_info').should('contain.text', products.cartProduct.name)
  })
})

Then('o produto diferente não deve aparecer no carrinho', () => {
  cy.get('@products').then((products) => {
    cy.get('#cart_info').should('not.contain.text', products.differentProduct)
  })
})
