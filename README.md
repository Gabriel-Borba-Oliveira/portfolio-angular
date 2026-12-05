# PortfolioAngular

Portfólio pessoal criado para a disciplina Desenvolvimento Web II, futuramente será adicionado novas seções.

## Tecnologias utilizadas

- Node.js: ambiente de execução JavaScript que permite rodar Angular CLI e gerenciar pacotes com npm.
- npm: gerenciador de pacotes do Node, usado para instalar dependências do projeto.
- Angular CLI: ferramenta de linha de comando para criar, desenvolver e fazer build de aplicações Angular.

## Versões das tecnologias

- Node.js: 24.14.0
- npm: 11.9.0
- Angular CLI: 21.2.13

## Configuração do banco de dados

1. Inicei o Mariadb

sudo service mariadb start

2. Crie o banco e as tabelas executando o script:

mariadb -u root -p < sql/setup.sql

## Executando a API

Na raiz do projeto execute:

/usr/bin/php -S 0.0.0.0:8000

A API ficará disponível em:

Na aba PORTS mais especificadamente na porta 8000, basta clicar no icone de globo e acessar /api/projetos.php ou /api/tecnologias.php

## Development server

Para iniciar um server local, rode:

```bash
ng serve
```

Uma vez que seu server está rodando, abra seu navegador e acesse
`http://localhost:4200/`.

## O que foi implementado na aula 16: A casca do portfólio

- Configuração de rotas para as páginas: Início, Sobre, Projetos, Contato.
- Páginas Início e Sobre com textos autorais (trajetória, objetivos no portfólio).
- Menu de navegação com destaque do link ativo usando routerLinkActive.
- Estilização com Angular Material (toolbar, cards, botões).
- O projeto agora está navegável e conta com textos reais.

## 🎯 Autoavaliação aula 17
Conceito pretendido: B

Justificativa (cite o arquivo de cada critério):
- Consumo da API (Projetos): projeto.service.ts (GET via HttpClient) + projetos.ts (subscribe no ngOnInit exibindo os dados na view com @for)
- Catalogo + botao GitHub: tecnologia.service.ts (consumo da API de tecnologias) + catalogo.ts e catalogo.html (exibição com @for, uso de mat-card) + projetos.html com [href]="p.link_github" no botão “Ver no GitHub”
- Boas praticas: URLs centralizadas dentro dos services (projeto.service.ts e tecnologia.service.ts), separação entre camada de serviço (API) e componente (apresentação), uso de HttpClient para comunicação com backend
- Autoavaliacao: esta secao do README

## 🎯 Autoavaliação aula 18/Atividade 14
Conceito pretendido: B

Justificativa (cite o arquivo/linha de cada critério):
- Form reativo + erro por campo: contato.html (mensagens com a condição "invalid && touched") + contato.ts (uso de Validators.required, Validators.minLength(3), Validators.email e Validators.minLength(10)).
- POST via service + tratamento: contato.service.ts (método enviar() com this.http.post<RespostaContato>()) + contato.ts (subscribe com callbacks next e error atualizando as variáveis sucesso e erro).
- Endpoint PHP (php://input, validação, prepared, 201/400): api/contato.php (leitura com file_get_contents('php://input'), validações com filter_var e mb_strlen, prepared statement, respostas HTTP 201 e 400).
- Estados/robustez/UX (DUA): contato.html (labels com for e id, mensagens de erro textuais, sem depender exclusivamente de cor) + contato.ts (estado enviando, botão desabilitado com enviando || form.invalid, form.reset() após sucesso).

## Testes da API (projetos.php)

Para validar o funcionamento do back-end antes da integração com o front-end, executei os seguintes testes com curl:

GET (apenas publicados):

Comando: curl -X GET http://localhost:8000/api/projetos.php

Resposta: [{"id":1,"nome":"Portfolio Pessoal","descricao":"Site de portfolio responsivo com PHP, PDO e MariaDB, painel admin e login.","tecnologias":"PHP, MariaDB, CSS, Git","link_github":"https:\/\/github.com\/usuario\/portfolio","ano":"2026","status":"publicado"},{"id":5,"nome":"API de Clima","descricao":"Microsservico que consome uma API publica e devolve a previsao em JSON.","tecnologias":"PHP, REST","link_github":"https:\/\/github.com\/usuario\/clima","ano":"2026","status":"publicado"},{"id":2,"nome":"Sistema de Biblioteca","descricao":"CRUD de acervo e emprestimos, com busca e relatorios.","tecnologias":"PHP, MariaDB, Bootstrap","link_github":"https:\/\/github.com\/usuario\/biblioteca","ano":"2025","status":"publicado"},{"id":3,"nome":"App de Tarefas","descricao":"Lista de tarefas com categorias, prazos e filtro por status.","tecnologias":"JavaScript, HTML, CSS","link_github":"https:\/\/github.com\/usuario\/tarefas","ano":"2025","status":"publicado"},{"id":14,"nome":"Calculadora de IMC","descricao":"Aplica\u00e7\u00e3o web que calcula o \u00cdndice de Massa Corporal com base no peso e altura, exibindo a classifica\u00e7\u00e3o, abaixo do peso, normal, sobrepeso, etc.","tecnologias":"HTML, CSS, JavaScript","link_github":"","ano":"2025","status":"publicado"},{"id":4,"nome":"Loja Virtual (prototipo)","descricao":"Catalogo de produtos com carrinho e checkout simulado.","tecnologias":"PHP, MariaDB, JavaScript","link_github":"https:\/\/github.com\/usuario\/loja","ano":"2024","status":"publicado"}]

GET (todos):

Comando: curl -X GET "http://localhost:8000/api/projetos.php?todos=1"

Resposta: [{"id":1,"nome":"Portfolio Pessoal","descricao":"Site de portfolio responsivo com PHP, PDO e MariaDB, painel admin e login.","tecnologias":"PHP, MariaDB, CSS, Git","link_github":"https:\/\/github.com\/usuario\/portfolio","ano":"2026","status":"publicado"},{"id":5,"nome":"API de Clima","descricao":"Microsservico que consome uma API publica e devolve a previsao em JSON.","tecnologias":"PHP, REST","link_github":"https:\/\/github.com\/usuario\/clima","ano":"2026","status":"publicado"},{"id":6,"nome":"Jogo da Velha (em construcao)","descricao":"Jogo da velha local - ainda em desenvolvimento.","tecnologias":"JavaScript, HTML","link_github":null,"ano":"2026","status":"rascunho"},{"id":2,"nome":"Sistema de Biblioteca","descricao":"CRUD de acervo e emprestimos, com busca e relatorios.","tecnologias":"PHP, MariaDB, Bootstrap","link_github":"https:\/\/github.com\/usuario\/biblioteca","ano":"2025","status":"publicado"},{"id":3,"nome":"App de Tarefas","descricao":"Lista de tarefas com categorias, prazos e filtro por status.","tecnologias":"JavaScript, HTML, CSS","link_github":"https:\/\/github.com\/usuario\/tarefas","ano":"2025","status":"publicado"},{"id":14,"nome":"Calculadora de IMC","descricao":"Aplica\u00e7\u00e3o web que calcula o \u00cdndice de Massa Corporal com base no peso e altura, exibindo a classifica\u00e7\u00e3o, abaixo do peso, normal, sobrepeso, etc.","tecnologias":"HTML, CSS, JavaScript","link_github":"","ano":"2025","status":"publicado"},{"id":4,"nome":"Loja Virtual (prototipo)","descricao":"Catalogo de produtos com carrinho e checkout simulado.","tecnologias":"PHP, MariaDB, JavaScript","link_github":"https:\/\/github.com\/usuario\/loja","ano":"2024","status":"publicado"}]

POST:

Comando: curl -i -X POST http://localhost:8000/api/projetos.php -H "Content-Type: application/json" -d '{"nome":"Projeto de teste","ano":2026}'

Resposta: HTTP/1.1 201 Created

PUT:

Comando: curl -i -X PUT "http://localhost:8000/api/projetos.php?id=7" -H "Content-Type: application/json" -d '{"nome":"Projeto de teste (editado)","ano":2026}'

Resposta: HTTP/1.1 200 OK

DELETE:

Comando: curl -i -X DELETE "http://localhost:8000/api/projetos.php?id=7"

Resposta: HTTP/1.1 204 No Content

POST SEM NOME:

Comando: curl -i -X POST http://localhost:8000/api/projetos.php -H "Content-Type: application/json" -d '{"ano":2026}'

Resposta: HTTP/1.1 400 Bad Request     {"erro":"Informe pelo menos o nome do projeto"}

DELETE COM ID INEXISTENTE:

Comando: curl -i -X DELETE "http://localhost:8000/api/projetos.php?id=9999"

Resposta: HTTP/1.1 404 Not Found    {"erro":"Projeto nao encontrado"}

VERBO NÃO TRATADO:

Comando: curl -i -X POST http://localhost:8000/api/projetos.php

Resposta: HTTP/1.1 405 Method Not Allowed   {"erro":"Informe pelo menos o nome do projeto"}

## Por que o mesmo endereço api/projetos.php atende a quatro operações?

O PHP identifica o método HTTP da requisição $_SERVER['REQUEST_METHOD'] e, com base nele, executa o bloco de código correspondente, seja para listar, criar, atualizar ou excluir projetos. Dessa forma, um único arquivo gerencia todo o CRUD.

## Antecipação de erro: clique duplo em "Adicionar projeto"

Se o usuário clicar duas vezes rapidamente no botão "Adicionar projeto", o estado "salvando" desabilita o botão após o primeiro clique, impedindo que uma segunda requisição seja enviada. Assim, o POST é executado uma única vez, evitando a criação de projetos duplicados no banco.

## Comparação do recarregar e do remover

No salvamento, a lista é recarregada do servidor com carregar() para garantir que todos os dados estejam atualizados. Já na exclusão, o item é removido localmente com filter, proporcionando feedback imediato ao usuário e evitando uma nova requisição GET.

## Registro de operação de escrita

Ao adicionar um novo projeto pela interface de gestão, a aba Network do DevTools mostra:

- Método: POST
- Status: 201 Created
- Content-Type: application/json

Explicação: O status 201 Created é retornado quando um novo recurso é criado com sucesso, indicando que o servidor gerou um novo registro no banco. Já o 204 No Content, que é usado no DELETE, significa que a exclusão foi bem-sucedida, mas não há conteúdo adicional para retornar.

## Autoavaliação aula 19

Conceito pretendido: B

- R1 (API decide pelo verbo): api/projetos.php linhas 23-104 (GET, POST, PUT, DELETE com $_SERVER['REQUEST_METHOD']).
- R1 (erros 400/404/405 testados): README.md  seção "Testes da API (projetos.php)".
- R2 (tela pelo service, sem http. no componente): src/app/gestao/gestao.ts – linha 12 (injeção do ProjetoService).
- R2 (campo status no formulário): src/app/gestao/gestao.html – linhas 28-35 (select com opções "Rascunho" e "Publicado").
- R3 (lista atualiza sem F5): src/app/gestao/gestao.ts – linha 83 (this.carregar(); dentro do next do salvar()).
- R4 (justificativa das 2 linhas): README.md seção "Por que o mesmo endereço api/projetos.php atende a quatro operações?".
- R4 (intercalação Network): README.md seção "Registro de operação de escrita".
- R5 (instruções de execução): README.md seções Executando a API, Development server e Configuração do banco de dados.
- R5 (estados de tela – carregando, erro, lista vazia):
  - src/app/gestao/gestao.html linhas 44-52.
  - src/app/projetos/projetos.html linhas 1, 4 e 7.
- R5 (foco visível por Tab – acessibilidade): src/styles.css linhas 30-43 (regra :focus-visible).
- Autoavaliação: esta seção do README.

## API em Node (Aula 21)

Uma segunda versao da API, em JavaScript, na pasta `api-node/`.
O contrato de `GET /api/projetos` e o mesmo do `api/projetos.php`.

Como rodar:

  cd api-node
  npm install
  node server.js

A API sobre em http://localhost:3000. Teste com:

  curl -i http://localhost:3000/api/projetos

## Integração do Angular com a API Node (Aula 21)

O Angular foi configurado para consumir os dados da API Node na porta 3000.
A URL foi alterada no arquivo `portfolio-angular/src/app/projeto.service.ts`:

private url = 'https://literate-space-couscous-jj6gqgw7vgvrf5pvx-3000.app.github.dev/api/projetos';

Com isso, a página `/projetos` exibe os 3 projetos vindos do Node:

1. Portfolio Angular
2. API do Portfolio em PHP
3. Sistema de Cadastro v1

Para testar:
- Inicie a API Node: `cd api-node && node server.js`
- Inicie o Angular: `cd portfolio-angular && ng serve`
- Acesse `http://localhost:4200/projetos`


## Aula 22: a API le do banco

Antes de subir a API, o MariaDB precisa estar de pe:

  sudo service mariadb start
  cd api-node
  node server.js

Rotas que leem do `dwii_db`:

  curl -i http://localhost:3000/api/projetos
  curl -i http://localhost:3000/api/projetos/5
  curl -i http://localhost:3000/api/tecnologias

### Aula 23: a API cria, altera e apaga

A API em uso e a de `api-node/`. Os arquivos `api/*.php` e `conexao.php` ficam repositorio como historico de 2° trimestre.

Pré-voo (Para)

  Comando: curl -i -X OPTIONS http://localhost:3000/api/projetos

  Resultado:

  HTTP/1.1 204 No Content
  X-Powered-By: Express
  Access-Control-Allow-Origin: *
  Access-Control-Allow-Methods: GET,HEAD,PUT,PATCH,POST,DELETE
  Vary: Access-Control-Request-Headers
  Content-Length: 0

GET (Sem ID)

  Comando: curl -i http://localhost:3000/api/projetos

  Resultado:

  HTTP/1.1 200 OK
  X-Powered-By: Express
  Access-Control-Allow-Origin: *
  Content-Type: application/json; charset=utf-8
  Content-Length: 1334

  [{"id":1,"nome":"Portfolio Pessoal","descricao":"Site de portfolio responsivo com PHP, PDO e MariaDB, painel admin e login.","tecnologias":"PHP, MariaDB, CSS, Git","link_github":"https://github.com/usuario/portfolio","ano":2026},{"id":5,"nome":"API de Clima","descricao":"Microsservico que consome uma API publica e devolve a previsao em JSON.","tecnologias":"PHP, REST","link_github":"https://github.com/usuario/clima","ano":2026},{"id":2,"nome":"Sistema de Biblioteca","descricao":"CRUD de acervo e emprestimos, com busca e relatorios.","tecnologias":"PHP, MariaDB, Bootstrap","link_github":"https://github.com/usuario/biblioteca","ano":2025},{"id":3,"nome":"App de Tarefas","descricao":"Lista de tarefas com categorias, prazos e filtro por status.","tecnologias":"JavaScript, HTML, CSS","link_github":"https://github.com/usuario/tarefas","ano":2025},{"id":14,"nome":"Calculadora de IMC","descricao":"Aplicação web que calcula o Índice de Massa Corporal com base no peso e altura, exibindo a classificação, abaixo do peso, normal, sobrepeso, etc.","tecnologias":"HTML, CSS, JavaScript","link_github":"","ano":2025},{"id":4,"nome":"Loja Virtual (prototipo)","descricao":"Catalogo de produtos com carrinho e checkout simulado.","tecnologias":"PHP, MariaDB, JavaScript","link_github":"https://github.com/usuario/loja","ano":2024}]

GET (Por ID)

  Comando: curl -i http://localhost:3000/api/projetos/5

  Resultado:

  HTTP/1.1 200 OK
  X-Powered-By: Express
  Access-Control-Allow-Origin: *
  Content-Type: application/json; charset=utf-8
  Content-Length: 202

  {"id":5,"nome":"API de Clima","descricao":"Microsservico que consome uma API publica e devolve a previsao em JSON.","tecnologias":"PHP, REST","link_github":"https://github.com/usuario/clima","ano":2026}

POST (Criar)

  Comando: curl -i -X POST http://localhost:3000/api/projetos -H "Content-Type: application/json" -d '{"nome":"Projeto de teste","ano":2026}'

  Resultado:

  HTTP/1.1 201 Created
  X-Powered-By: Express
  Access-Control-Allow-Origin: *
  Content-Type: application/json; charset=utf-8
  Content-Length: 9

  {"id":25}

POST (Sem nome)

  Comando: curl -i -X POST http://localhost:3000/api/projetos -H "Content-Type: application/json" -d '{"ano":2026}'

  Resultado:

  HTTP/1.1 400 Bad Request
  Access-Control-Allow-Origin: *
  Content-Type: application/json; charset=utf-8
  Content-Length: 47
​
  {"erro":"Informe pelo menos o nome do projeto"} 

PUT (Atualizar)

  Comando: curl -i -X PUT http://localhost:3000/api/projetos/25 -H "Content-Type: application/json" -d '{"nome":"Projeto de teste (editado)","ano":2026}'

  Resultado:

  HTTP/1.1 200 OK
  X-Powered-By: Express
  Access-Control-Allow-Origin: *
  Content-Type: application/json; charset=utf-8
  Content-Length: 33

  {"mensagem":"Projeto atualizado"}

PUT (Com ID inexistente)

  Comando: curl -i -X PUT http://localhost:3000/api/projetos/9999 -H "Content-Type: application/json" -d '{"nome":"Editado","ano":2026}'

  Resultado:

  HTTP/1.1 404 Not Found
  X-Powered-By: Express
  Access-Control-Allow-Origin: *
  Content-Type: application/json; charset=utf-8
  Content-Length: 33

  {"erro":"Projeto nao encontrado"}

DELETE (Excluir)

  Comando: curl -i -X DELETE http://localhost:3000/api/projetos/25

  Resultado:

  HTTP/1.1 204 No Content
  X-Powered-By: Express
  Access-Control-Allow-Origin: *

DELETE (Projeto inexistente)

  Comando: curl -i -X DELETE http://localhost:3000/api/projetos/25

  Resultado:

  HTTP/1.1 404 Not Found
  X-Powered-By: Express
  Access-Control-Allow-Origin: *
  Content-Type: application/json; charset=utf-8
  Content-Length: 33

  {"erro":"Projeto nao encontrado"}

### Aula 24: a tranca

Como rodar do zero

1. Subir o MariaDB:
       sudo service mariadb start

2. Criar o banco e as tabelas:
       mariadb -u root -p < sql/setup.sql

3. Criar a tabela de usuários e o dono:
       sudo mariadb dwii_db < sql/usuarios.sql
       cd api-node
       npm install
       node criar-usuario.js dono@portfolio.dev <senha>

4. Subir a API Node:
      cd api-node
      node server.js
      A API sobe em http://localhost:3000

5. Fazer login e testar as rotas com token



Login (gera o token):

Comando:

    curl -i -X POST http://localhost:3000/api/login -H "Content-Type: application/json" -d '{"email":"dono@portfolio.dev","senha":"<senha>"}'

Resposta:

    HTTP/1.1 200 OK
    Content-Type: application/json; charset=utf-8

    {"mensagem":"Login realizado com sucesso","token":"eyJ...","usuario":{"id":1,"email":"dono@portfolio.dev"}}

POST sem token (401)

Comando:

    curl -i -X POST http://localhost:3000/api/projetos -H "Content-Type: application/json" -d '{"nome":"Sem token","ano":2026}'

Resposta:

    HTTP/1.1 401 Unauthorized

    {"erro":"Token ausente"}

POST com token (201)

Comando:

    curl -i -X POST http://localhost:3000/api/projetos -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome":"Projeto com tranca","ano":2026}'

Resposta:

    HTTP/1.1 201 Created

    {"id":28}

PUT com token (200)

Comando:

    curl -i -X PUT http://localhost:3000/api/projetos/28 -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" -d '{"nome":"Projeto com tranca (editado)","ano":2026}'

Resposta:

    HTTP/1.1 200 OK

    {"mensagem":"Projeto atualizado"}

DELETE com token (204)

Comando:

    curl -i -X DELETE http://localhost:3000/api/projetos/28 -H "Authorization: Bearer $TOKEN"

Resposta:

    HTTP/1.1 204 No Content

DELETE sem token (401)

Comando:

    curl -i -X DELETE http://localhost:3000/api/projetos/28

Resposta:

    HTTP/1.1 401 Unauthorized

    {"erro":"Token ausente"}

### Aula 25: o Portfolio em React

O front novo nasce em `portfolio-react/` (Vite + React), ao lado do Angular. Para rodar:

    cd portfolio-react
    npm install
    npm run dev

A tela abre na porta 5173. Por enquanto os projetos sao fixos no `src/App.jsx`; a aula 27 traz da API.

### Aula 26: estado, lista e formulario

Os projetos sairam do `App.jsx` e moram em `src/projetos.js`. A tela os desenha com `map`.

O formulario de contato (`src/Contato.jsx`) guarda o que a pessoa digita no estado, com `useState`.
Ele ainda nao envia nada: avisa e limpa os campos. O envio de verdade chega com a API.

### Aula 27: os projetos vem da API

O front busca os projetos e o catalogo na API em Node, com `fetch` dentro de um `useEffect`.
O endereco da API fica em `src/api.js`. O arquivo `src/projetos.js` saiu: os dados moram no banco.

Para a tela mostrar os dados, a API precisa estar de pe, com a porta 3000 em Public:

    sudo service mariadb start
    cd api-node
    node server.js

### Aula 28: rotas, login e cadastro

O front tem dois enderecos: `/` (o Portfolio) e `/gestao` (a area de gestao). Quem troca a tela e o React Router.
...
    cd api-node
    node criar-usuario.js email senha

## Como rodar o projeto completo

Para rodar o projeto completo (Banco + API Node + Front React), siga os passos na ordem:

1. Suba o MariaDB e crie as tabelas (se ainda não fez):
   sudo service mariadb start
   mariadb -u root -p < sql/setup.sql
   sudo mariadb dwii_db < sql/usuarios.sql

2. Crie o usuário do login:
   cd api-node
   npm install
   node criar-usuario.js seuemail@exemplo.com <senha>

3. Suba a API Node (deixe este terminal aberto):
   node server.js
   OBS: Lembre-se de deixar a porta 3000 como Pública no Codespaces.

4. Verifique a URL da API:
   O endereço público da porta 3000 deve estar salvo no arquivo `portfolio-react/src/api.js`.

5. Suba o Front React (em outro terminal):
   cd portfolio-react
   npm install
   npm run dev
   Acesse a porta 5173.

## Endereços do Front
- `/` : Página inicial com Projetos (da API) e Catálogo.
- `/gestao` : Área restrita com Login, cadastro de projetos e botão Sair.
- `/qualquer` : Página "Não Encontrada".

## Tabela de Pedidos à API
| Tela | O que pede pra API | Precisa de Token? |
| Início | Buscar os projetos (`GET /api/projetos`) | Não |
| Início | Buscar o catálogo (`GET /api/tecnologias`) | Não |
| Gestão | Fazer login (`POST /api/login`) | Não |
| Gestão | Cadastrar projeto (`POST /api/projetos`) | Sim |
| Gestão | Excluir projeto (`DELETE /api/projetos/:id`) | Sim |

## O que este front ainda não faz
1. Não tem como editar os projetos: Na tela de gestão, eu consigo cadastrar e excluir, mas se eu quiser mudar o nome de um projeto, eu tenho que apagar ele e criar de novo. Faltou fazer o botão de editar que puxa os dados pro formulário e manda o `PUT`.
2. Não avisa se o token vencer: O token do login dura um dia. Se ele vencer, a tela de gestão continua aberta, mas quando eu tento cadastrar ou excluir, a API dá erro. Ainda não fiz um código que apaga o token sozinho e joga a pessoa de volta pro login.

## Declaração de uso de IA
Usei Inteligência Artificial para auxiliar na correção de erros de sintaxe (como tags JSX e fechamento de chaves) e na formatação e organização deste README.

### Aula 29: o Portfolio publicado
​
Site: https://Gabriel-Borba-Oliveira.github.io/portfolio-angular/
​
O front publicado mora no GitHub Pages, que serve a pasta `docs/` deste repositorio. A API e o banco continuam
no Codespace: com o Codespace desligado, o site abre e avisa que nao conseguiu carregar os projetos.
​
Para publicar de novo depois de mudar o front:
​
    cd portfolio-react
    npm run publicar
    cd ..
    git add docs portfolio-react
    git commit -m "Publica o Portfolio"
    git push
​
Antes de mostrar o site para alguem: abrir o Codespace, subir o banco e a API, e por a porta 3000 em Public
(ela volta para Private quando o Codespace reinicia).

Com a API e sem a API: 

| Tela | Com a API ligada | Com a API desligada |
| Início (Projetos) | Mostra os projetos vindos do banco de dados. | Mostra os projetos salvos na cópia de reserva (JSON) e avisa na tela. |
| Início (Catálogo) | Mostra as tecnologias do banco. | Mostra a mensagem de erro "Não deu para carregar o catálogo". |
| Gestão | Lista, cadastra e exclui projetos. | O login avisa que não deu para conectar com a API. |