# language: pt
@web @cart
Funcionalidade: Carrinho de compras
  Como visitante da loja
  Quero gerenciar os produtos do carrinho
  Para conferir minha seleção

  Cenário: Produto adicionado aparece no carrinho
    Dado que adiciono o produto configurado ao carrinho
    Quando acesso o carrinho de compras
    Então o produto configurado deve aparecer no carrinho

  Cenário: Produto diferente não aparece no carrinho
    Dado que adiciono o produto configurado ao carrinho
    Quando acesso o carrinho de compras
    Então o produto diferente não deve aparecer no carrinho
