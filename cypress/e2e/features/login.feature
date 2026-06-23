# language: pt
@web @login
Funcionalidade: Login de usuário
  Como cliente da loja
  Quero autenticar minha conta
  Para acessar os recursos de usuário

  Cenário: Login realizado com credenciais válidas
    Dado que acesso a página de login
    Quando informo o e-mail "teste2024@teste.com.br" e a senha "teste"
    Então devo visualizar que estou autenticado

  Cenário: Login recusado com credenciais inválidas
    Dado que acesso a página de login
    Quando informo o e-mail "email_invalido@teste.com" e a senha "senha_invalida"
    Então devo visualizar a mensagem de credenciais incorretas
