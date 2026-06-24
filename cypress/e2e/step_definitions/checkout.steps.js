import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor'
import cartPage from '../pages/CartPage'
import checkoutPage from '../pages/CheckoutPage'
import loginPage from '../pages/LoginPage'
import productDetailsPage from '../pages/ProductDetailsPage'

const validUser = {
  email: 'teste2024@teste.com.br',
  password: 'teste',
}

Given('que estou autenticado para realizar o checkout', () => {
  loginPage.visit()
  loginPage.login(validUser.email, validUser.password)
  loginPage.shouldShowLoggedUser()
})

Given('adiciono o produto configurado para finalizar a compra', () => {
  cy.fixture('products').then((fixtureData) => {
    productDetailsPage.addProductToCart(fixtureData.cartProduct.id)
    productDetailsPage.openCartFromModal()
    cartPage.shouldBeVisible()
  })
})

When('prossigo para a tela de checkout', () => {
  checkoutPage.proceedFromCart()
})

Then('devo visualizar o produto configurado na revisão do pedido', () => {
  cy.fixture('products').then((products) => {
    checkoutPage.shouldContainProduct(products.cartProduct.name)
  })
})

Then('não devo visualizar o produto diferente na revisão do pedido', () => {
  cy.fixture('products').then((products) => {
    checkoutPage.shouldNotContainProduct(products.differentProduct)
  })
})
