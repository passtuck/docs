---
title: "Security model"
description: "How Passtuck encrypts data: Argon2id, HKDF, AES-256-GCM, ECDH P-256 and ML-KEM-768. What the server sees and what it cannot."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Can Passtuck read my passwords?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. Data is encrypted on your device with a key derived from your master password, and the server only receives ciphertext — including item names and notes. That’s the zero-knowledge principle.\"}}, {\"@type\": \"Question\", \"name\": \"What happens if the server is hacked?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"An attacker only gets encrypted data. It can’t be decrypted without your master password: the key is derived with Argon2id, so even guessing simple passwords is very slow.\"}}, {\"@type\": \"Question\", \"name\": \"Why post-quantum encryption?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Encrypted traffic can be recorded today and attacked later with a quantum computer. ECDH P-256 + ML-KEM-768 key exchange protects sharing against that kind of attack too.\"}}, {\"@type\": \"Question\", \"name\": \"What if I forget my master password?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Use the recovery key Passtuck gives you at sign-up. We can’t reset your master password for you — which is exactly why nobody but you can read your data.\"}}]}"]]
---

# Security model

| Step | Where it happens | What the server receives |
|---|---|---|
| Master password → Argon2id (64 MiB, 3 passes) → HKDF | Client | Nothing |
| HKDF → `authHash` | Client | `authHash`, stored as scrypt |
| HKDF → `encKey` → encrypts the random 256-bit user key | Client | Encrypted user key |
| ECDH P-256 key pair, private key encrypted with the user key | Client | Public key and encrypted private key |
| Random key per team and per folder, sealed to each member's public key | Client | Sealed keys |
| Every entry: AES-256-GCM with additional data bound to its ID | Client | Ciphertext only |

**The server can see** email addresses, team names, membership and permissions, timestamps, IP addresses in the audit log, and the size of encrypted blobs.

**The server cannot see** master passwords, entry names, fields, notes, folder and group names, tags, exported files or recovery keys.

**Further protections**
- Login, registration and recovery are rate limited per address; three failed quick-unlock attempts revoke the device.
- TOTP codes cannot be replayed and backup codes are single use.
- Tokens are bound to server-side sessions and can be revoked at any time.
- Strict Content Security Policy, `X-Frame-Options: DENY` and `no-store` caching for API responses.
- The icon fetcher resolves names itself and refuses private, loopback and link-local addresses, including through redirects.

A full database leak exposes no vault contents. The client-side cryptography lives in the web client repository.

**Known limits**
- Quick unlock (PIN, TOTP, passkey or one click) keeps the user key on the device, encrypted with a per-device secret that the server stores and returns after the check. Someone who holds both a database copy and that device's browser profile can open the vault without the master password. Removing the device in settings, or changing the master password, deletes the secret on the server.
- Public keys of other members come from the server. A compromised server could hand out its own key when a folder is shared; members can compare key fingerprints in settings to rule this out.

| Step | Algorithm |
|---|---|
| Master password → master key | Argon2id, 64 MiB, 3 passes |
| Master key → encryption key and login hash | HKDF-SHA-256 |
| Every entry, folder and group name | AES-256-GCM, bound to its ID |
| Sharing keys with team members | ECDH P-256 + ML-KEM-768 (post-quantum hybrid) |
| Recovery key | 160 random bits, HKDF |

The code lives in [`src/core`](https://github.com/passtuck/app/tree/main/src/core). It has no dependencies besides the Web Crypto API, `hash-wasm` for Argon2id and `@noble/post-quantum` for ML-KEM.

## FAQ

### Can Passtuck read my passwords?

No. Data is encrypted on your device with a key derived from your master password, and the server only receives ciphertext — including item names and notes. That’s the zero-knowledge principle.

### What happens if the server is hacked?

An attacker only gets encrypted data. It can’t be decrypted without your master password: the key is derived with Argon2id, so even guessing simple passwords is very slow.

### Why post-quantum encryption?

Encrypted traffic can be recorded today and attacked later with a quantum computer. ECDH P-256 + ML-KEM-768 key exchange protects sharing against that kind of attack too.

### What if I forget my master password?

Use the recovery key Passtuck gives you at sign-up. We can’t reset your master password for you — which is exactly why nobody but you can read your data.
