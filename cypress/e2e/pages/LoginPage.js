class LoginPage {
  elements = {
    title: () => cy.contains('h2', 'Login to your account'),
    emailInput: () => cy.get('[data-qa="login-email"]'),
    passwordInput: () => cy.get('[data-qa="login-password"]'),
    loginButton: () => cy.get('[data-qa="login-button"]'),
    loggedUserLink: () => cy.contains('a', 'Logged in as'),
    invalidCredentialsMessage: () =>
      cy.contains('.login-form p', 'Your email or password is incorrect!'),
  }

  visit() {
    cy.visit('/login')
    this.elements.title().should('be.visible')
  }

  login(email, password) {
    this.elements.emailInput().clear().type(email)
    this.elements.passwordInput().clear().type(password, { log: false })
    this.elements.loginButton().click()
  }

  shouldShowLoggedUser() {
    this.elements.loggedUserLink().should('be.visible')
  }

  shouldShowInvalidCredentialsMessage() {
    this.elements.invalidCredentialsMessage().should('be.visible')
  }
}

export default new LoginPage()
