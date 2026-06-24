export default class LoginPage {
  elements = {
    loginTitle: () => cy.contains('h2', 'Login to your account'),
    emailInput: () => cy.get('[data-qa="login-email"]'),
    passwordInput: () => cy.get('[data-qa="login-password"]'),
    loginButton: () => cy.get('[data-qa="login-button"]'),
    loggedUserLink: () => cy.contains('a', 'Logged in as'),
    invalidCredentialsMessage: () =>
      cy.contains('.login-form p', 'Your email or password is incorrect!'),
  }

  actions = {
    visit: () => {
      cy.visit('/login')
    },

    fillEmail: (email) => {
      this.elements.emailInput().clear().type(email)
    },

    fillPassword: (password) => {
      this.elements.passwordInput().clear().type(password, { log: false })
    },

    clickLoginButton: () => {
      this.elements.loginButton().click()
    },

    loginWithCredentials: (email, password) => {
      this.actions.fillEmail(email)
      this.actions.fillPassword(password)
      this.actions.clickLoginButton()
    },

    loginWithValidCredentials: (email, password) => {
      this.actions.loginWithCredentials(email, password)
    },
  }

  assertions = {
    shouldDisplayLoginPage: () => {
      this.elements.loginTitle().should('be.visible')
    },

    shouldDisplayLoggedUser: () => {
      this.elements.loggedUserLink().should('be.visible')
    },

    shouldDisplayInvalidCredentialsMessage: () => {
      this.elements.invalidCredentialsMessage().should('be.visible')
    },
  }
}
