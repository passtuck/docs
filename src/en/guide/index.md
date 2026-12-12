---
title: "What is Passtuck"
description: "Passtuck is a password manager for teams and for yourself: a shared encrypted vault for logins, servers, cards and 2FA codes, with roles, access control and an activity log."
---

# What is Passtuck

Passtuck is a password manager for teams and for personal use. Logins, hosting and server access, SSH keys, databases, bank cards, notes and 2FA codes live in one place, and you decide which colleague sees what.

Everything is encrypted on your device before it goes over the network. We only store encrypted data and cannot read your passwords, even if we wanted to.

## Key ideas

| Term | What it is |
|---|---|
| **Team (space)** | A shared safe with its own members, folders, roles and plan. You can be in several teams at once and switch between them: work, clients, family. |
| **Folder** | A set of entries grouped by meaning: "Website", "Social media", "Servers". Every folder has its own encryption key and its own access settings. |
| **Group** | Combines several folders, for example per client. Access given to a group applies to all its folders. |
| **Entry** | One set of data: a login with a password, a server, a card, a note and so on. It has a name, fields, notes and tags. |
| **Master password** | The only password you need to remember. It opens your vault. We do not know it and cannot reset it. |
| **Recovery key** | A spare key that lets you set a new master password if you forget the old one. |

## What Passtuck can do

- **Vault:** 10 entry types, a password generator, 2FA codes right in the entry, tags, favorites, search across the whole team.
- **Team:** inviting colleagues, roles with detailed permissions, access to single folders and groups, temporary access.
- **Control:** an activity log (who viewed, copied and changed what), change approval, an offboarding report when someone leaves.
- **Account protection:** two-factor authentication, backup codes, a recovery key, quick unlock with a PIN or passkey, auto-lock, a list of sessions.
- **Password check:** weak, reused, old and breached passwords.
- **Request by link:** a client or colleague fills in a form without signing up, and the data lands in your folder already encrypted.
- **Import and export:** move from Bitwarden, 1Password, LastPass, browsers and more; back up to an encrypted file.

## Where it works

- **Web app**: [app.passtuck.com](https://app.passtuck.com) in any modern browser, including on your phone.
- **Desktop app**: Windows, macOS and Linux. [Details](../apps/desktop.md)
- **Browser extension**: fills passwords on websites and offers to save new ones. [Details](../apps/extension.md)
- **Telegram**: the [@passtuckbot](https://t.me/passtuckbot) bot opens your vault as a mini app. [Details](../apps/telegram.md)

They all use one account and stay in sync.

## Where to start

1. [Create an account and set up protection](./start.md).
2. [Move your passwords](../import/) from a browser or another manager.
3. [Invite colleagues](../team/members.md) and [set up access](../team/access.md).
