# FallShop

Projeto acadêmico com temática inspirada em *Fallout* (**Vault-Tec / Wasteland**), estruturado como aplicação full-stack (`back/` e `front/`) com autenticação e catálogo de itens/produtos.

## Tecnologias

* **Frontend:** React com TypeScript e Vite (`react-router-dom`, `js-cookie`, `jwt-decode`)
* **Backend:** Node.js com Express e JWT (`jsonwebtoken`, `bcrypt`)
* **Banco de Dados:** MongoDB com Mongoose

## Estrutura do projeto

* `back/` — API REST em Node.js/Express (`server.js` e `src/` com `controllers`, `models`, `routers` e `services/auth-middleware.js`)
* `front/` — Aplicação React/TypeScript (`public/` com GIFs temáticos e `src/` com telas `home`, `login` e `sign-up`)

## Funcionalidades atuais

* **Cadastro de usuário (`SignUp` + `POST /api/user`):** criação de conta com nome, e-mail, CPF e senha (com hash via `bcrypt` no backend).
* **Login e autenticação (`Login` + `POST /api/user/login` + `auth-middleware.js`):** validação de credenciais, geração de token JWT e armazenamento em cookie (`js-cookie`).
* **Listagem de itens (`Home` + `GET /api/product`):** exibição do cabeçalho **Vault-Tec** com avatar aleatório, nome decodificado do token JWT e tabela de produtos/itens.
* **CRUD de usuários e produtos:** rotas estruturadas para consulta, criação, atualização e remoção em `/api/user` e `/api/product`.

## Como executar o projeto

### 1. Backend (`back/`)
Na pasta `back/`, instale as dependências, configure as variáveis de ambiente no `.env` (como `SECRET` para o JWT e a conexão com o MongoDB) e inicie o servidor:

```bash
cd back
npm install
node server.js
```
*(Ajuste o comando de inicialização caso seu `package.json` utilize script como `npm run dev`.)*

O servidor será iniciado em `http://localhost:3000`.

### 2. Frontend (`front/`)
Em outro terminal, na pasta `front/`, instale as dependências e rode o servidor de desenvolvimento:

```bash
cd front
npm install
npm run dev
```

Acesse a aplicação no navegador no endereço exibido pelo Vite (geralmente `http://localhost:5173`).
