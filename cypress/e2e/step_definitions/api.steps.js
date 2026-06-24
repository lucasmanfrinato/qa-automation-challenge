import { Then, When } from '@badeball/cypress-cucumber-preprocessor'
import trelloApiClient from '../pages/TrelloApiClient'

When('envio uma requisição GET para a ação válida do Trello', () => {
  trelloApiClient.getValidAction().as('apiResponse')
})

When('envio uma requisição GET para uma ação inválida do Trello', () => {
  trelloApiClient.getInvalidAction().as('apiResponse')
})

Then('a resposta da API deve ter status {int}', (statusCode) => {
  trelloApiClient.shouldHaveStatus('@apiResponse', statusCode)
})

Then('devo exibir o nome da lista retornada', () => {
  trelloApiClient.shouldShowListName('@apiResponse')
})
