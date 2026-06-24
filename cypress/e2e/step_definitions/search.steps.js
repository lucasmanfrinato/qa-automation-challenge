import { Given, Then, When } from '@badeball/cypress-cucumber-preprocessor'
import searchPage from '../pages/SearchPage'

Given('que acesso o catálogo de produtos', () => {
  searchPage.visit()
})

When('busco pelo produto existente configurado', () => {
  cy.fixture('products').then((products) => {
    searchPage.searchFor(products.existingSearchTerm)
  })
})

When('busco pelo produto inexistente configurado', () => {
  cy.fixture('products').then((products) => {
    searchPage.searchFor(products.missingSearchTerm)
  })
})

Then('devo visualizar resultados relacionados à busca', () => {
  cy.fixture('products').then((products) => {
    searchPage.shouldShowResultsRelatedTo(products.existingSearchTerm)
  })
})

Then('nenhum produto deve ser retornado', () => {
  searchPage.shouldShowNoResults()
})
