---
title: "Unlock and auto-lock"
description: "How Passtuck locks the vault after inactivity and how to unlock it with a PIN, a 2FA code, a passkey (Touch ID, Windows Hello) or the master password."
---

# Unlock and auto-lock

A locked vault shows no entries to anyone, even on your own computer. To avoid typing the long master password every time, set up quick unlock.

## Lock by hand

Click the **lock** icon in the sidebar and the vault locks at once.

## Auto-lock

**Settings → Password and authentication → Unlock → Lock after inactivity.**

Options: 1, 5, 15, 30 minutes, 1 hour, 4 hours or **Never**. In the web app the vault also locks when you close the tab.

**Never** means the vault locks only by hand or when the tab is closed. We don't recommend it on shared computers.

The setting applies only to the current device.

## Unlock methods

Set separately on each device: **Settings → Password and authentication → Unlock**.

| Method | How it works |
|---|---|
| **Master password** | Type the master password every time. The safest. |
| **PIN** | A short code of 4–8 digits. |
| **Google Authenticator** | A code from your authenticator app. [Turn on 2FA](./two-factor.md) first. |
| **Passkey** | Touch ID, Windows Hello, your phone or a hardware key. Works in the web app. Not available in Telegram. |
| **No lock** | The vault is always open on this device and auto-lock is off. |

When you pick a method, Passtuck asks for the master password once to store the key safely on the device.

::: warning
After **3 failed attempts** with a PIN or app code, quick unlock is turned off on that device and the master password is needed.
:::

## When quick unlock turns off

- after 3 failed attempts;
- when you end that device's session in the [session list](./sessions.md);
- after changing the master password or recovering access.
