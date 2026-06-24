import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor'
import CartPage from '../pages/CartPage'
import CheckoutPage from '../pages/CheckoutPage'
import LoginPage from '../pages/LoginPage'
import ProductDetailsPage from '../pages/ProductDetailsPage'

const cartPage = new CartPage()
const checkoutPage = new CheckoutPage()
const loginPage = new LoginPage()
const productDetailsPage = new ProductDetailsPage()

const validUser = {
  email: 'teste2024@teste.com.br',
  password: 'teste',
}

Given('que estou autenticado para realizar o checkout', () => {
  loginPage.actions.visit()
  loginPage.assertions.shouldDisplayLoginPage()
  loginPage.actions.loginWithValidCredentials(validUser.email, validUser.password)
  loginPage.assertions.shouldDisplayLoggedUser()
})

Given('adiciono o produto configurado para finalizar a compra', () => {
  cy.fixture('products').then((fixtureData) => {
    productDetailsPage.actions.addProductToCart(fixtureData.cartProduct.id)
    productDetailsPage.actions.openCartFromModal()
    cartPage.assertions.shouldBeOnCartPage()
  })
})

When('prossigo para a tela de checkout', () => {
  checkoutPage.actions.proceedToCheckout()
  checkoutPage.assertions.shouldBeOnCheckoutPage()
})

Then('devo visualizar o produto configurado na revisão do pedido', () => {
  cy.fixture('products').then((products) => {
    checkoutPage.assertions.shouldDisplayProductInReview(products.cartProduct.name)
  })
})

Then('não devo visualizar o produto diferente na revisão do pedido', () => {
  cy.fixture('products').then((products) => {
    checkoutPage.assertions.shouldNotDisplayProductInReview(
      products.differentProduct,
    )
  })
})
