---
title: "Server: structure and tests"
description: "Structure of the Passtuck Go server, tests and resource footprint."
---

# Server: structure and tests

## Project structure

```
cmd/passtuck/          Entry point, background jobs, graceful shutdown
internal/
├── config/            Environment configuration
├── database/          Connection pool, transactions, embedded schema
├── httpx/             Router, middleware, rate limiter, validation, JSON
├── security/          scrypt, JWT, TOTP, random tokens
├── permissions/       Team and resource permission model
├── access/            Access guard and audit log
├── sessions/          Server-side sessions
├── events/            Real-time event hub
├── icons/             Website icon fetcher with SSRF protection
├── breach/            Have I Been Pwned range proxy with cache
└── api/               HTTP handlers grouped by domain
docs/                  Architecture, API reference, logo
```

## API

All endpoints live under `/api`, accept and return JSON, and require `Authorization: Bearer <token>` unless they are marked public. Errors use the shape `{"error":"code"}` with an HTTP status code.

The full reference with every endpoint, its permissions and rate limits is in [docs/api.md](/en/dev/api.md).

## Testing

```bash
make test
```

Unit tests cover the permission model, cryptographic helpers (including compatibility with hashes produced by the earlier Node.js server and RFC 4226 test vectors), validation, rate limiting, routing and the SSRF filter.

End-to-end tests that exercise the whole API together with client-side encryption live in the web client repository and run against a running server:

```bash
E2E_URL=http://localhost:8080 npm run test:e2e
```

## Footprint

Measured on the same machine against the earlier Node.js implementation of the same API:

| | Go server | Node.js server |
|---|---|---|
| Docker image | 24.5 MB | 288 MB |
| Memory at idle | 4.5 MB | 45 MB |
| Binary | 12 MB, static | Node.js runtime and dependencies |

Memory grows temporarily during sign-ins, because every scrypt verification uses 16 MB, and is returned to the system afterwards.
