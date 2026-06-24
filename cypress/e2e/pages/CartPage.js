export default class CartPage {
  elements = {
    cartInfo: () => cy.get('#cart_info'),
  }

  actions = {}

  assertions = {
    shouldBeOnCartPage: () => {
      cy.url().should('include', '/view_cart')
    },

    shouldDisplayProduct: (productName) => {
      this.elements.cartInfo().should('contain.text', productName)
    },

    shouldNotDisplayProduct: (productName) => {
      this.elements.cartInfo().should('not.contain.text', productName)
    },
  }
}
