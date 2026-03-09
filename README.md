# Orders API

API REST para gerenciamento de pedidos desenvolvida com Node.js e PostgreSQL.

## Tecnologias
- Node.js + Express
- PostgreSQL
- JWT (autenticação)
- Swagger (documentação)

## Como rodar

1. Clone o repositório
2. Instale as dependências: `npm install`
3. Configure o `.env` com suas credenciais
4. Rode: `npm run dev`

## Endpoints

| Método | URL | Descrição |
|--------|-----|-----------|
| POST | /order | Criar pedido |
| GET | /order/:orderId | Buscar pedido |
| GET | /order/list | Listar todos |
| PUT | /order/:orderId | Atualizar pedido |
| DELETE | /order/:orderId | Deletar pedido |

## Documentação
Acesse `http://localhost:3000/api-docs` após rodar o projeto.