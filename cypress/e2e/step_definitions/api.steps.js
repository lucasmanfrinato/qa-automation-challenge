import { Then, When } from '@badeball/cypress-cucumber-preprocessor'

const trelloActionUrl =
  'https://api.trello.com/1/actions/592f11060f95a3d3d46a987a'
const invalidTrelloActionUrl =
  'https://api.trello.com/1/actions/592f11060f95a3d3d46a987b'

When('envio uma requisição GET para a ação válida do Trello', () => {
  cy.request('GET', trelloActionUrl).as('apiResponse')
})

When('envio uma requisição GET para uma ação inválida do Trello', () => {
  cy.request({
    method: 'GET',
    url: invalidTrelloActionUrl,
    failOnStatusCode: false,
  }).as('apiResponse')
})

Then('a resposta da API deve ter status {int}', (statusCode) => {
  cy.get('@apiResponse').its('status').should('equal', statusCode)
})

Then('devo exibir o nome da lista retornada', () => {
  cy.get('@apiResponse')
    .its('body.data.list.name')
    .should('be.a', 'string')
    .and('not.be.empty')
    .then((listName) => {
      cy.log(`Nome da lista: ${listName}`)
    })
})
