export default class ProductDetailsPage {
  elements = {
    addToCartButton: () => cy.get('button.cart'),
    cartModal: () => cy.get('.modal-content'),
    viewCartLink: () => cy.contains('a', 'View Cart'),
  }

  actions = {
    visitProductDetails: (productId) => {
      cy.visit(`/product_details/${productId}`)
    },

    clickAddToCartButton: () => {
      this.elements.addToCartButton().should('be.visible').click()
    },

    addProductToCart: (productId) => {
      this.actions.visitProductDetails(productId)
      this.actions.clickAddToCartButton()
      this.assertions.shouldDisplayCartModal()
    },

    openCartFromModal: () => {
      this.elements.cartModal().within(() => {
        this.elements.viewCartLink().click()
      })
    },
  }

  assertions = {
    shouldDisplayCartModal: () => {
      this.elements.cartModal().should('be.visible')
    },
  }
}
