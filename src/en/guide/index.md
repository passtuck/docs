---
title: "What is Passtuck"
description: "Passtuck is an end-to-end encrypted password manager for teams. Overview, features and how the product works."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How is Passtuck different from a regular password manager?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It’s built for teams: passwords live in projects and folders, everyone has a role, important changes go through approval, access can be granted for a limited time, and when someone leaves you get a report of what to change.\"}}, {\"@type\": \"Question\", \"name\": \"How do change approvals work?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"An edit or deletion of an important item isn’t applied right away: an admin sees it and approves or rejects it. That way nobody breaks access to a client account by accident or on purpose.\"}}, {\"@type\": \"Question\", \"name\": \"What is a password request link?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"You send a client or colleague a link, and they enter the password in a form without signing up. The data is encrypted in their browser and lands straight in the right folder.\"}}, {\"@type\": \"Question\", \"name\": \"Are all features available on the free plan?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes, every plan has the same features. Plans differ in limits, not in capabilities.\"}}]}"]]
---

# What is Passtuck

Passtuck keeps a team's passwords, hosting credentials, SSH keys and other secrets in one place, with access controlled per group and per folder. Everything is encrypted on the user's device before it leaves it. The server stores ciphertext, enforces permissions, keeps an audit log and pushes live updates, but it never sees a password, a note or a folder name in plain text.

The server is a single static Go binary backed by PostgreSQL. It can also serve the built web client, so one small container runs the whole product.

> **Open source.** Passtuck is free software under the [GNU AGPL-3.0](https://github.com/passtuck/backend-go/blob/main/LICENSE). Anyone can read, run, change and self-host it. The other parts live in [app](https://github.com/passtuck/app) (web client and all client-side cryptography), [extension](https://github.com/passtuck/extension) and [download](https://github.com/passtuck/download) (desktop app).

## Features

**Vault**
- Folders and groups of folders, nine entry types: logins, hosting, SSH, FTP, databases, domains, CMS, social accounts, notes
- Tags, favorites and search across all folders
- Trash with 30-day retention, restore and permanent deletion
- Bulk import from Bitwarden, 1Password, LastPass, Chrome, Firefox, Proton Pass, KeePass, Dashlane and CSV
- Encrypted and plain exports
- One-time links that let outsiders submit credentials straight into a folder

**Teams and access**
- Several teams per account, members added by email
- Custom roles with team-level permissions
- Per-group and per-folder grants for roles or individual members, plus "selected people only" folders
- Change approval: edits, moves and deletions by members wait for an approver before they apply
- Offboarding report that lists every entry a removed member could see, with "rotate" or "checked" follow-up

**Account security**
- The master password never leaves the device; the server only sees a derived authentication hash
- TOTP two-factor authentication with one-time backup codes, optionally required for a whole team
- Recovery key that resets a forgotten master password without losing data
- Server-side sessions with a device list and "sign out everywhere"
- Quick unlock on trusted devices with a PIN, a TOTP code or one click
- Password health report: weak, reused and old passwords, plus breach checks through Have I Been Pwned using k-anonymity

**Operations**
- Full audit log with filters by member, action and period
- Real-time updates over server-sent events
- Schema migrations on start, compatible with existing databases
- Hourly cleanup of expired trash and sessions
- Website icons fetched and cached by the server, with protection against server-side request forgery

## FAQ

### How is Passtuck different from a regular password manager?

It’s built for teams: passwords live in projects and folders, everyone has a role, important changes go through approval, access can be granted for a limited time, and when someone leaves you get a report of what to change.

### How do change approvals work?

An edit or deletion of an important item isn’t applied right away: an admin sees it and approves or rejects it. That way nobody breaks access to a client account by accident or on purpose.

### What is a password request link?

You send a client or colleague a link, and they enter the password in a form without signing up. The data is encrypted in their browser and lands straight in the right folder.

### Are all features available on the free plan?

Yes, every plan has the same features. Plans differ in limits, not in capabilities.
