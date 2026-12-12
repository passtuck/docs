---
title: "Self-hosting"
description: "How to run the Passtuck server locally or in Docker, commands, environment variables and a hardening checklist."
---

# Self-hosting

## Requirements

- Go 1.26 or newer
- PostgreSQL 15 or newer
- Optionally, the built web client, if you want the server to serve the UI

## Start

```bash
git clone https://github.com/passtuck/backend-go.git
cd backend-go

export DATABASE_URL=postgres://passtuck:a-strong-password@localhost:5432/passtuck
make run
```

The schema is created on the first start. The server listens on `http://localhost:8080`, and `GET /api/health` returns `{"ok":true}` when it is ready.

## Docker

```bash
make docker
docker run --rm -p 8080:8080 -e DATABASE_URL=postgres://... passtuck/server:dev
```

The image is built on `distroless/static`, runs as a non-root user and has a built-in health check (`passtuck healthcheck`).

## Commands

| Command | What it does |
|---|---|
| `make run` | Start the server |
| `make build` | Build `bin/passtuck` |
| `make test` | Run unit tests with the race detector |
| `make vet` | Run `go vet` |
| `make check` | Formatting, vet and tests, as in CI |
| `make docker` | Build the Docker image |
| `passtuck version` | Print the version |
| `passtuck healthcheck` | Exit with 0 if the local server is healthy |

## Configuration

All settings come from environment variables.

| Variable | Default | Description |
|---|---|---|
| `DATABASE_URL` | `postgres://passtuck:passtuck@localhost:5432/passtuck` | PostgreSQL connection string. The default is for local development only. |
| `PORT` | `8080` | HTTP port. |
| `HOST` | `0.0.0.0` | Interface to bind to. |
| `APP_NAME` | `Passtuck` | Product name shown in authenticator apps. |
| `WEB_DIST` | `../frontend/dist` next to the binary | Folder with the built web client. If it is missing, only the API is served. |
| `ALLOWED_ORIGINS` | `app://passtuck` | Comma-separated origins allowed for CORS, used by the desktop app. Add the admin panel origin here. |
| `ROOT_OWNER` | — | Comma-separated emails of admin panel owners. Owners sign in to Root with their app account and grant access to others by email in Root → «Доступ». |
| `GUMROAD_PING_SECRET` | — | Secret (32+ characters) in the Gumroad Ping URL `/api/billing/gumroad/<secret>`. Each sale or renewal grants Pro or Agency to the team owned by the buyer's email for the paid period plus 3 days; a refund or dispute takes that period back. Without it the endpoint is off. |
| `GUMROAD_PRODUCT` | `qgexra` | Gumroad product permalink whose sales are accepted. |
| `GUMROAD_ACCEPT_TEST` | `false` | `true` lets Gumroad test purchases (the seller buying their own product) grant plans. For local testing only. |
| `TRUST_PROXY` | `false` | Take the client address from `X-Forwarded-For`. Enable only behind a trusted reverse proxy. |
| `TOKEN_TTL` | `8h` | Lifetime of a session token, for example `30m`, `8h` or `7d`. |
| `ICON_FALLBACK` | `on` | Set to `off` to stop using public icon services when a site has no icon. |
| `LOG_LEVEL` | `info` | `debug`, `info`, `warn` or `error`. Logs are JSON. |

Server secrets, such as the token signing key, are generated on the first start and stored in the database.

## Hardening checklist for self-hosting

Set a long random `POSTGRES_PASSWORD` and never use the development default.
- Serve the application only over HTTPS behind a reverse proxy and set `TRUST_PROXY=true`.
- Keep the database and its backups on encrypted storage with restricted access.
- Require two-factor authentication for every team that stores production credentials.
- Keep the server, PostgreSQL and the base image up to date.
