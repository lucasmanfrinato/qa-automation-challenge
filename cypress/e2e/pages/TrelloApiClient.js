class TrelloApiClient {
  validActionUrl = 'https://api.trello.com/1/actions/592f11060f95a3d3d46a987a'

  invalidActionUrl = 'https://api.trello.com/1/actions/592f11060f95a3d3d46a987b'

  getValidAction() {
    return cy.request('GET', this.validActionUrl)
  }

  getInvalidAction() {
    return cy.request({
      method: 'GET',
      url: this.invalidActionUrl,
      failOnStatusCode: false,
    })
  }

  shouldHaveStatus(responseAlias, statusCode) {
    cy.get(responseAlias).its('status').should('equal', statusCode)
  }

  shouldShowListName(responseAlias) {
    cy.get(responseAlias)
      .its('body.data.list.name')
      .should('be.a', 'string')
      .and('not.be.empty')
      .then((listName) => {
        cy.log(`Nome da lista: ${listName}`)
      })
  }
}

export default new TrelloApiClient()
