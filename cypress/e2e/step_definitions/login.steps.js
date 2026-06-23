import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor'

Given('que acesso a página de login', () => {
  cy.visit('/login')
  cy.contains('h2', 'Login to your account').should('be.visible')
})

When('informo o e-mail {string} e a senha {string}', (email, password) => {
  cy.get('[data-qa="login-email"]').clear().type(email)
  cy.get('[data-qa="login-password"]').clear().type(password, { log: false })
  cy.get('[data-qa="login-button"]').click()
})

Then('devo visualizar que estou autenticado', () => {
  cy.contains('a', 'Logged in as').should('be.visible')
})

Then('devo visualizar a mensagem de credenciais incorretas', () => {
  cy.contains('.login-form p', 'Your email or password is incorrect!').should(
    'be.visible',
  )
})
