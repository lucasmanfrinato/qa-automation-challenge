export default class SearchPage {
  elements = {
    allProductsTitle: () => cy.contains('h2', 'All Products'),
    searchInput: () => cy.get('#search_product'),
    searchButton: () => cy.get('#submit_search'),
    searchedProductsTitle: () => cy.contains('h2', 'Searched Products'),
    productNames: () => cy.get('.productinfo p'),
    productList: () => cy.get('.features_items'),
  }

  actions = {
    visitProductsCatalog: () => {
      cy.visit('/products')
    },

    fillSearchInput: (productName) => {
      this.elements.searchInput().clear().type(productName)
    },

    clickSearchButton: () => {
      this.elements.searchButton().click()
    },

    searchProduct: (productName) => {
      this.actions.fillSearchInput(productName)
      this.actions.clickSearchButton()
    },
  }

  assertions = {
    shouldDisplayProductsCatalog: () => {
      this.elements.allProductsTitle().should('be.visible')
    },

    shouldDisplaySearchedProductsTitle: () => {
      this.elements.searchedProductsTitle().should('be.visible')
    },

    shouldDisplayResultsRelatedToProduct: (productName) => {
      const productNameRegex = new RegExp(Cypress._.escapeRegExp(productName), 'i')

      this.assertions.shouldDisplaySearchedProductsTitle()
      this.elements.productNames().should('have.length.greaterThan', 0)
      cy.contains('.productinfo p', productNameRegex).should('be.visible')
    },

    shouldDisplayNoResults: () => {
      this.assertions.shouldDisplaySearchedProductsTitle()
      this.elements.productList().find('.productinfo').should('not.exist')
    },
  }
}
