import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor'
import SearchPage from '../pages/SearchPage'

const searchPage = new SearchPage()

Given('que acesso o catálogo de produtos', () => {
  searchPage.actions.visitProductsCatalog()
  searchPage.assertions.shouldDisplayProductsCatalog()
})

When('busco pelo produto existente configurado', () => {
  cy.fixture('products').then((products) => {
    searchPage.actions.searchProduct(products.existingSearchTerm)
    searchPage.assertions.shouldDisplaySearchedProductsTitle()
  })
})

When('busco pelo produto inexistente configurado', () => {
  cy.fixture('products').then((products) => {
    searchPage.actions.searchProduct(products.missingSearchTerm)
    searchPage.assertions.shouldDisplaySearchedProductsTitle()
  })
})

Then('devo visualizar resultados relacionados à busca', () => {
  cy.fixture('products').then((products) => {
    searchPage.assertions.shouldDisplayResultsRelatedToProduct(
      products.existingSearchTerm,
    )
  })
})

Then('nenhum produto deve ser retornado', () => {
  searchPage.assertions.shouldDisplayNoResults()
})
