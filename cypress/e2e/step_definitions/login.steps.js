import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor'
import LoginPage from '../pages/LoginPage'

const loginPage = new LoginPage()

Given('que acesso a página de login', () => {
  loginPage.actions.visit()
  loginPage.assertions.shouldDisplayLoginPage()
})

When('informo o e-mail {string} e a senha {string}', (email, password) => {
  loginPage.actions.loginWithCredentials(email, password)
})

Then('devo visualizar que estou autenticado', () => {
  loginPage.assertions.shouldDisplayLoggedUser()
})

Then('devo visualizar a mensagem de credenciais incorretas', () => {
  loginPage.assertions.shouldDisplayInvalidCredentialsMessage()
})
