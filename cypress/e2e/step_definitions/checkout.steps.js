import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor'

const validUser = {
  email: 'teste2024@teste.com.br',
  password: 'teste',
}

Given('que estou autenticado para realizar o checkout', () => {
  cy.login(validUser.email, validUser.password)
  cy.contains('a', 'Logged in as').should('be.visible')
})

Given('adiciono o produto configurado para finalizar a compra', () => {
  cy.fixture('products').then((fixtureData) => {
    cy.wrap(fixtureData).as('products')
    cy.addProductToCart(fixtureData.cartProduct.id)
    cy.openCartFromModal()
  })
})

When('prossigo para a tela de checkout', () => {
  cy.get('.check_out').should('be.visible').click()
  cy.url().should('include', '/checkout')
  cy.contains('h2', 'Review Your Order').should('be.visible')
})

Then('devo visualizar o produto configurado na revisão do pedido', () => {
  cy.get('@products').then((products) => {
    cy.get('#cart_info').should('contain.text', products.cartProduct.name)
  })
})

Then('não devo visualizar o produto diferente na revisão do pedido', () => {
  cy.get('@products').then((products) => {
    cy.get('#cart_info').should('not.contain.text', products.differentProduct)
  })
})
