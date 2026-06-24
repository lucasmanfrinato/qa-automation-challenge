import { Then, When } from '@badeball/cypress-cucumber-preprocessor'
import TrelloApiClient from '../services/TrelloApiClient'

const trelloApiClient = new TrelloApiClient()

When('envio uma requisição GET para a ação válida do Trello', () => {
  trelloApiClient.actions.getValidAction().as('apiResponse')
})

When('envio uma requisição GET para uma ação inválida do Trello', () => {
  trelloApiClient.actions.getInvalidAction().as('apiResponse')
})

Then('a resposta da API deve ter status {int}', (statusCode) => {
  trelloApiClient.assertions.shouldReturnStatus('@apiResponse', statusCode)
})

Then('devo exibir o nome da lista retornada', () => {
  trelloApiClient.assertions.shouldDisplayListName('@apiResponse')
})
