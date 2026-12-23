---
title: "Browser extension"
description: "The Passtuck extension fills logins and passwords on websites, offers to save new ones, generates passwords and reads 2FA QR codes."
---

# Browser extension

The extension fills the username, password and 2FA code on sign-in pages, offers to save a new password when you sign up, and shows your whole vault in a browser popup.

## Install

- **Firefox**: [addons.mozilla.org](https://addons.mozilla.org/firefox/addon/passtuck/).
- **Chrome** and Chromium browsers (Edge, Brave, Opera, Vivaldi): [Chrome Web Store](https://chromewebstore.google.com/detail/passtuck/kkhgcgggebfakojfkliecfleanmjfaah).

## Connect it to your account

1. Click the Passtuck icon in the browser toolbar → **Sign in via the web app**.
2. The Passtuck web app opens. Sign in if you haven't yet.
3. Confirm the connection: **Continue**.

You never type your master password into the extension. Confirm only if you just clicked "Sign in" in the extension yourself. You can revoke access in the [session list](../account/sessions.md), where the extension shows as "Browser extension".

## Fill a password

- **Menu next to the field.** On a sign-in page a Passtuck icon appears next to the username field; click it and pick an entry.
- **Extension popup.** Click the toolbar icon: **For this site** is at the top, and **Fill** enters the data.

If the entry has a 2FA key, the extension shows the current code and fills it after the username and password.

### When the extension won't fill

For your safety Passtuck:

- fills only on the site whose address is saved in the entry, so a fake page gets nothing;
- fills only after you click, never by itself;
- on pages without a secure connection (`http://`) fills only entries whose address is also saved with `http://`.

If the page changed after you opened the popup, open the extension again.

## Save a new password

When you sign in or sign up on a site, the extension offers to **Save** the login or **Update** the password. Pick a folder and click **Save**. If your team has [change approval](../team/approvals.md) on, the entry is sent for approval.

## Passkeys

A passkey lets you sign in to a site without a password. The extension stores passkeys in Passtuck entries and signs in with them.

- **Create.** When a site offers a passkey, a Passtuck window appears. Pick an existing entry or **New entry** and click **Save**.
- **Sign in.** Pick the account in the Passtuck window or in the menu next to the username field.
- **Use the browser, your phone or a security key.** Click **Another way**.
- **Turn off.** Extension menu → **Passkeys in Passtuck**. The browser then handles passkeys.

The private key is stored encrypted, like your passwords. A passkey works only on the site it was created for.

Good to know:

- for the site, an unlocked vault and your click count as identity verification. The extension doesn't ask for a fingerprint or PIN;
- everyone who can see an entry in a shared folder can sign in with its passkey. Each sign-in is written to the log;
- if your team has [change approval](../team/approvals.md) on, only people who approve changes can create a passkey. Otherwise the site would expect a key that isn't in the vault yet;
- you can delete a passkey while editing the entry. Make sure you have another way to sign in to the site first;
- JSON export includes passkeys, CSV doesn't. Passkeys can't be imported from other managers.

## Extension popup

- search across all entries, filter by type and folder, sort (recent, by name, newest, oldest);
- view an entry, copy fields, 2FA codes, favorites;
- create a new entry and **generate a strong password**;
- the **lock**, to lock the extension.

## Read a 2FA QR code

When a service shows a QR code to set up 2FA, choose **Scan QR code on the page** in the extension and draw around the code with the mouse. The key goes into the entry; there is no need to keep the QR code.

## Offline

If the server can't be reached, the extension shows a saved copy of your entries marked **Offline**. Entries can't be changed in this mode.
