# language: pt
@web @search
Funcionalidade: Busca de produtos
  Como visitante da loja
  Quero pesquisar o catálogo
  Para encontrar produtos

  Cenário: Buscar um produto existente
    Dado que acesso o catálogo de produtos
    Quando busco pelo produto existente configurado
    Então devo visualizar resultados relacionados à busca

  Cenário: Buscar um produto inexistente
    Dado que acesso o catálogo de produtos
    Quando busco pelo produto inexistente configurado
    Então nenhum produto deve ser retornado
