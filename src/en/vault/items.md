---
title: "Entries"
description: "Entry types in Passtuck and their fields, the password generator, 2FA codes, bank cards, tags, favorites, search and moving entries between folders."
---

# Entries

An entry is one set of data: website access, a server, a card or a note. Every entry has a name, fields for its type, notes and tags.

## Add an entry

1. Open a folder and click **New entry**.
2. Pick a type; each has its own fields.
3. Fill in the fields. Type a password or generate one with the button next to it.
4. Click **Save**.

Don't have the data at hand? Ask the person to send it with a [request link](./requests.md).

## Entry types

| Type | Fields |
|---|---|
| **Login** | Address, username, password, 2FA |
| **Hosting** | Control panel, username, password, 2FA |
| **SSH** | Host, port, username, password, private key |
| **FTP / SFTP** | Host, port, username, password |
| **Database** | Host, port, database name, username, password |
| **Domain / registrar** | Domain, registrar, username, password, 2FA |
| **CMS / admin panel** | Admin URL, username, password, 2FA |
| **Social account** | Address, username, password, 2FA |
| **Bank card** | Cardholder, number, expiry, CVV/CVC, PIN, bank |
| **Note** | Text only |

Every entry also has a **Notes** field for anything else, and **Tags**.

## Password generator

In a password field click **Generate password**. Set:

- the **length**, from 8 to 64 characters;
- the **character sets**: lowercase, uppercase, digits, symbols (at least one must be selected).

**Generate again** gives a new option, **Use** puts it into the entry. The strength is shown next to it: weak, fair or strong.

## 2FA codes

Paste the secret key from the service's settings, or an `otpauth://…` link, into the **2FA (TOTP)** field. After saving, the entry shows the current six-digit code, which refreshes by itself. You don't need a separate authenticator app, and colleagues with access to the entry see the same code without the account owner's phone.

In the browser extension you can read the key straight from a QR code on the page: **Scan QR code on the page**, then draw around the QR code with the mouse.

## Bank cards

A card is shown like a real one: number, holder and expiry. Passtuck checks the number for typos, shows how long the card is still valid and warns when it is about to expire or already has. Every field has its own copy button.

## Viewing and copying

- The **eye** shows a hidden password or another secret field.
- **Copy** puts the value on the clipboard. After **30 seconds** the clipboard is cleared automatically.
- **Open site** goes to the address in the entry.
- Notes open with **Show notes**.

Viewing, copying and opening the site are recorded in the [team activity log](../team/log.md).

## Favorites

Click the star in an entry and it appears under **Favorites** in the sidebar. Only you see your favorites.

## Tags

Type a tag in the **Tags** field and press Enter. Tags help you find entries across folders: search for `#tag`.

## Search

- **Ctrl + K** (**⌘ + K** on a Mac) opens search across the whole team.
- It searches names, usernames, addresses, folders and tags. To search by tag, start with `#`.
- Inside a folder there is a separate **Search folder** field.

## Move an entry

- Drag the entry onto another folder in the sidebar, or
- open the entry → **Move** → pick a folder.

The entry is re-encrypted with the new folder's key and becomes visible to people with access to that folder.

### Several entries at once

| Action | Keys |
|---|---|
| Add or remove an entry from the selection | Ctrl + click |
| Select a range | Shift + click |
| Select all entries in the folder | Ctrl + A |
| Clear the selection | Esc |

Drag the selected entries onto a folder or click **Move to folder**.

## "Password needs changing" mark

If an entry could have been seen by someone removed from the team, it gets a warning. Change the password in the service itself and update the entry, and the mark disappears. If the access was harmless, click **Checked, keep password**; this is recorded in the log. [Offboarding report](../team/members.md#offboarding-report)

## Delete an entry

**Delete** moves the entry to the [trash](./trash.md), where it can be restored within 30 days.
