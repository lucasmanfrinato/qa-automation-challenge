# language: pt
@web @checkout
Funcionalidade: Conferência do pedido no checkout
  Como cliente autenticado
  Quero revisar meu pedido
  Para confirmar os produtos antes do pagamento

  Cenário: Produto correto aparece antes da finalização
    Dado que estou autenticado para realizar o checkout
    E adiciono o produto configurado para finalizar a compra
    Quando prossigo para a tela de checkout
    Então devo visualizar o produto configurado na revisão do pedido

  Cenário: Produto incorreto não aparece antes da finalização
    Dado que estou autenticado para realizar o checkout
    E adiciono o produto configurado para finalizar a compra
    Quando prossigo para a tela de checkout
    Então não devo visualizar o produto diferente na revisão do pedido
