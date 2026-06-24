import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor'
import cartPage from '../pages/CartPage'
import productDetailsPage from '../pages/ProductDetailsPage'

Given('que adiciono o produto configurado ao carrinho', () => {
  cy.fixture('products').then((fixtureData) => {
    productDetailsPage.addProductToCart(fixtureData.cartProduct.id)
  })
})

When('acesso o carrinho de compras', () => {
  productDetailsPage.openCartFromModal()
  cartPage.shouldBeVisible()
})

Then('o produto configurado deve aparecer no carrinho', () => {
  cy.fixture('products').then((products) => {
    cartPage.shouldContainProduct(products.cartProduct.name)
  })
})

Then('o produto diferente não deve aparecer no carrinho', () => {
  cy.fixture('products').then((products) => {
    cartPage.shouldNotContainProduct(products.differentProduct)
  })
})
