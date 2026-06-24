class SearchPage {
  elements = {
    allProductsTitle: () => cy.contains('h2', 'All Products'),
    searchInput: () => cy.get('#search_product'),
    searchButton: () => cy.get('#submit_search'),
    searchedProductsTitle: () => cy.contains('h2', 'Searched Products'),
    productNames: () => cy.get('.productinfo p'),
    productList: () => cy.get('.features_items'),
  }

  visit() {
    cy.visit('/products')
    this.elements.allProductsTitle().should('be.visible')
  }

  searchFor(productName) {
    this.elements.searchInput().clear().type(productName)
    this.elements.searchButton().click()
    this.elements.searchedProductsTitle().should('be.visible')
  }

  shouldShowResultsRelatedTo(productName) {
    const productNameExpression = new RegExp(Cypress._.escapeRegExp(productName), 'i')

    this.elements.searchedProductsTitle().should('be.visible')
    this.elements.productNames().should('have.length.greaterThan', 0)
    cy.contains('.productinfo p', productNameExpression).should('be.visible')
  }

  shouldShowNoResults() {
    this.elements.searchedProductsTitle().should('be.visible')
    this.elements.productList().find('.productinfo').should('not.exist')
  }
}

export default new SearchPage()
