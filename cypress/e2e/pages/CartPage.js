class CartPage {
  elements = {
    cartInfo: () => cy.get('#cart_info'),
  }

  shouldBeVisible() {
    cy.url().should('include', '/view_cart')
  }

  shouldContainProduct(productName) {
    this.elements.cartInfo().should('contain.text', productName)
  }

  shouldNotContainProduct(productName) {
    this.elements.cartInfo().should('not.contain.text', productName)
  }
}

export default new CartPage()
