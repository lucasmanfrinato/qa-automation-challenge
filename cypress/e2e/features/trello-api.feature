# language: pt
@api @trello
Funcionalidade: Consulta de ação na API do Trello
  Como consumidor da API
  Quero consultar uma ação
  Para validar os dados da lista relacionada

  Cenário: Consultar uma ação existente
    Quando envio uma requisição GET para a ação válida do Trello
    Então a resposta da API deve ter status 200
    E devo exibir o nome da lista retornada

  Cenário: Consultar uma ação inexistente
    Quando envio uma requisição GET para uma ação inválida do Trello
    Então a resposta da API deve ter status 404
