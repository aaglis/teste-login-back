# Backend — Bun + Elysia + better-auth

API com login/cadastro via [better-auth](https://better-auth.com). Conecta ao banco
(Postgres) pela URL inteira em `DATABASE_URL`.

## Stack
- Bun
- Elysia
- better-auth (email + senha)
- Postgres (`pg`)

## Setup
```bash
cp .env.example .env   # edite os valores
bun install
bun run db:migrate     # cria as tabelas do better-auth no banco
bun run dev            # http://localhost:3333
```

## Variáveis de ambiente
| Var | Descrição |
|-----|-----------|
| `DATABASE_URL` | URL completa do Postgres |
| `BETTER_AUTH_SECRET` | segredo p/ assinar sessões |
| `BETTER_AUTH_URL` | base URL deste backend |
| `FRONTEND_URL` | origem do frontend (CORS) |
| `PORT` | porta da API (default 3333) |

## Rotas
- `ALL  /api/auth/*` — better-auth (sign-in, sign-up, session, sign-out)
- `GET  /api/me` — sessão/usuário atual (exemplo protegido)
- `GET  /` — healthcheck

## Docker
```bash
docker build -t teste-login-backend .
docker run -p 3333:3333 --env-file .env teste-login-backend
```
O container roda `db:migrate` antes de subir o servidor.
