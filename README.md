# Automação de testes com Cypress e Cucumber

Projeto de testes Web para o [Automation Exercise](https://www.automationexercise.com/login) e de API para uma ação pública do [Trello](https://api.trello.com/1/actions/592f11060f95a3d3d46a987a).

## Tecnologias usadas

- Node.js 20 ou superior
- Cypress
- Cucumber/Gherkin com `@badeball/cypress-cucumber-preprocessor`
- JavaScript
- esbuild

## Pré-requisitos

- Node.js 20 ou superior
- npm
- Acesso à internet para instalar as dependências e acessar os serviços públicos testados

## Instalação

Clone ou acesse a pasta do projeto e instale as dependências:

```bash
npm install
```

## Execução dos testes

Para abrir a interface do Cypress:

```bash
npm run cy:open
```

Selecione **E2E Testing**, escolha um navegador e execute o arquivo `.feature` desejado.

## Execução em modo headless

Para executar todos os testes sem abrir a interface:

```bash
npm run cy:run
```

O comando equivalente via Cypress é:

```bash
npx cypress run
```

Para executar somente um fluxo:

```bash
npx cypress run --spec "cypress/e2e/features/login.feature"
```

## Cenários automatizados

- Login
  - Positivo: autenticação com credenciais válidas.
  - Negativo: mensagem de erro para credenciais inválidas.
- Busca
  - Positivo: busca pelo termo `dress` com resultados relacionados.
  - Negativo: busca por `produto_inexistente_qa` sem resultados.
- Carrinho
  - Positivo: produto adicionado aparece no carrinho.
  - Negativo: produto diferente não aparece no carrinho.
- Checkout
  - Positivo: produto correto aparece na revisão final do pedido, imediatamente antes do pagamento.
  - Negativo: produto incorreto não aparece nessa revisão.
- API Trello
  - Positivo: GET retorna status `200` e exibe `body.data.list.name` no log do Cypress.
  - Negativo: GET em uma ação inválida retorna status `404`.

## Organização

- `cypress/e2e/features`: cenários escritos em Gherkin.
- `cypress/e2e/step_definitions`: implementação dos passos.
- `cypress/fixtures`: massa de dados dos produtos.
- `cypress/support/commands.js`: comandos reutilizáveis.

## Observação sobre o site utilizado

O Automation Exercise é um site público destinado à prática de automação. Como o ambiente e os dados são externos ao projeto, indisponibilidades, alterações de conteúdo ou remoção do usuário de teste podem afetar os cenários Web. Nesse site, a relação de produtos é exibida na etapa **Review Your Order**, imediatamente antes da página de pagamento; por isso a validação de produtos do checkout é feita nessa etapa. O teste de API também depende da disponibilidade pública do endpoint do Trello.
