class CheckoutPage {
  elements = {
    checkoutButton: () => cy.get('.check_out'),
    reviewOrderTitle: () => cy.contains('h2', 'Review Your Order'),
    orderSummary: () => cy.get('#cart_info'),
  }

  proceedFromCart() {
    this.elements.checkoutButton().should('be.visible').click()
    cy.url().should('include', '/checkout')
    this.elements.reviewOrderTitle().should('be.visible')
  }

  shouldContainProduct(productName) {
    this.elements.orderSummary().should('contain.text', productName)
  }

  shouldNotContainProduct(productName) {
    this.elements.orderSummary().should('not.contain.text', productName)
  }
}

export default new CheckoutPage()
