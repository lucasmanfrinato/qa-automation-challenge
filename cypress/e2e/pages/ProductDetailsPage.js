class ProductDetailsPage {
  elements = {
    addToCartButton: () => cy.get('button.cart'),
    cartModal: () => cy.get('.modal-content'),
    viewCartLink: () => cy.contains('a', 'View Cart'),
  }

  visitProduct(productId) {
    cy.visit(`/product_details/${productId}`)
  }

  addProductToCart(productId) {
    this.visitProduct(productId)
    this.elements.addToCartButton().should('be.visible').click()
    this.elements.cartModal().should('be.visible')
  }

  openCartFromModal() {
    this.elements.cartModal().within(() => {
      this.elements.viewCartLink().click()
    })
  }
}

export default new ProductDetailsPage()
