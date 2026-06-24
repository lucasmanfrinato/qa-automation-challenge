import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor'
import CartPage from '../pages/CartPage'
import ProductDetailsPage from '../pages/ProductDetailsPage'

const cartPage = new CartPage()
const productDetailsPage = new ProductDetailsPage()

Given('que adiciono o produto configurado ao carrinho', () => {
  cy.fixture('products').then((fixtureData) => {
    productDetailsPage.actions.addProductToCart(fixtureData.cartProduct.id)
  })
})

When('acesso o carrinho de compras', () => {
  productDetailsPage.actions.openCartFromModal()
  cartPage.assertions.shouldBeOnCartPage()
})

Then('o produto configurado deve aparecer no carrinho', () => {
  cy.fixture('products').then((products) => {
    cartPage.assertions.shouldDisplayProduct(products.cartProduct.name)
  })
})

Then('o produto diferente não deve aparecer no carrinho', () => {
  cy.fixture('products').then((products) => {
    cartPage.assertions.shouldNotDisplayProduct(products.differentProduct)
  })
})
