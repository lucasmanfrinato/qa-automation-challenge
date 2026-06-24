export default class CheckoutPage {
  elements = {
    checkoutButton: () => cy.get('.check_out'),
    orderReviewTitle: () => cy.contains('h2', 'Review Your Order'),
    orderSummary: () => cy.get('#cart_info'),
  }

  actions = {
    proceedToCheckout: () => {
      this.elements.checkoutButton().should('be.visible').click()
    },
  }

  assertions = {
    shouldBeOnCheckoutPage: () => {
      cy.url().should('include', '/checkout')
      this.elements.orderReviewTitle().should('be.visible')
    },

    shouldDisplayProductInReview: (productName) => {
      this.elements.orderSummary().should('contain.text', productName)
    },

    shouldNotDisplayProductInReview: (productName) => {
      this.elements.orderSummary().should('not.contain.text', productName)
    },
  }
}
