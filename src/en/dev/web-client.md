---
title: "Web client"
description: "The Passtuck React web client: client-side cryptography, running locally and code structure."
---

# Web client

Passtuck keeps a team's passwords, servers, SSH keys and notes in one place. Everything is encrypted in this client before it is sent: the server only stores ciphertext and enforces permissions.

| Step | Algorithm |
|---|---|
| Master password → master key | Argon2id, 64 MiB, 3 passes |
| Master key → encryption key and login hash | HKDF-SHA-256 |
| Every entry, folder and group name | AES-256-GCM, bound to its ID |
| Sharing keys with team members | ECDH P-256 + ML-KEM-768 (post-quantum hybrid) |
| Recovery key | 160 random bits, HKDF |

The code lives in [`src/core`](https://github.com/passtuck/app/tree/main/src/core). It has no dependencies besides the Web Crypto API, `hash-wasm` for Argon2id and `@noble/post-quantum` for ML-KEM.

## Run locally

You need Node.js 20 or newer and a running [server](https://github.com/passtuck/backend-go) on `http://localhost:8080`.

```bash
git clone https://github.com/passtuck/app.git
cd app
npm install
npm run dev
```

Open `http://localhost:5173`. Requests to `/api` are proxied to the server.

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build into `dist/` |
| `npm test` | Unit tests: cryptography, importers, offline mode |
| `npm run test:e2e` | End-to-end tests against a server on `localhost:8080` |
| `npm run typecheck` | TypeScript check |

## Project structure

```
src/
├── core/         Cryptography, password generator, TOTP, importers
├── components/   Screens and UI components
├── i18n/         Ukrainian, English and Russian strings
├── api.ts        HTTP client for the server API
└── session.ts    Session, keys and auto-lock
test/             Unit and end-to-end tests
```
