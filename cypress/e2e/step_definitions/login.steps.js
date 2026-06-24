import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor'
import loginPage from '../pages/LoginPage'

Given('que acesso a página de login', () => {
  loginPage.visit()
})

When('informo o e-mail {string} e a senha {string}', (email, password) => {
  loginPage.login(email, password)
})

Then('devo visualizar que estou autenticado', () => {
  loginPage.shouldShowLoggedUser()
})

Then('devo visualizar a mensagem de credenciais incorretas', () => {
  loginPage.shouldShowInvalidCredentialsMessage()
})
