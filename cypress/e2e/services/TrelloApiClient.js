export default class TrelloApiClient {
  urls = {
    validAction: 'https://api.trello.com/1/actions/592f11060f95a3d3d46a987a',
    invalidAction: 'https://api.trello.com/1/actions/592f11060f95a3d3d46a987b',
  }

  actions = {
    getValidAction: () => cy.request('GET', this.urls.validAction),

    getInvalidAction: () =>
      cy.request({
        method: 'GET',
        url: this.urls.invalidAction,
        failOnStatusCode: false,
      }),
  }

  assertions = {
    shouldReturnStatus: (responseAlias, statusCode) => {
      cy.get(responseAlias).its('status').should('equal', statusCode)
    },

    shouldDisplayListName: (responseAlias) => {
      cy.get(responseAlias)
        .its('body.data.list.name')
        .should('be.a', 'string')
        .and('not.be.empty')
        .then((listName) => {
          cy.log(`List name: ${listName}`)
        })
    },
  }
}
