---
title: "How Passtuck protects your data"
description: "In plain words: how Passtuck encrypts passwords on your device, what the server can and cannot see, and what happens if the server is hacked."
---

# How Passtuck protects your data

## The main point

**Your entries are encrypted on your device before they go over the network.** Our server receives only encrypted data and we don't have the key to it. Neither we, nor the hosting provider, nor an attacker with a copy of the database can read your passwords.

## How it works

1. **Your master password never leaves your device.** The encryption key is derived from it right there. The server only receives a check value from which the password cannot be recovered.
2. **Every entry is encrypted separately** with AES-256, the proven algorithm used to protect banking and government data.
3. **Every folder has its own key.** When a folder is opened to you, its key is passed to you encrypted so that only you can open it. When access is taken away, the key is revoked.
4. **Protection for the future.** Keys you share with your team are protected by two algorithms at once, a classic one and a post-quantum one (the NIST ML-KEM standard). Data stolen today can't be decrypted years from now, when powerful quantum computers appear.

## What the server sees

| Sees | Doesn't see |
|---|---|
| Your account email | Your master password |
| Team names, members and their roles | Names of entries, folders and groups |
| Who gave access to whom | Usernames, passwords, website addresses |
| When and by whom entries changed | Notes, tags, 2FA codes, cards |
| IP addresses in the activity log | Your recovery key |
| Size of the encrypted data | Contents of exported files |

If [site icons](../account/profile.md#appearance) are on, the server learns the domains it fetches icons for. You can turn this off.

## What if the server is hacked

The attacker gets only ciphertext. It can't be decrypted without users' master passwords. That's why your master password should be long, used nowhere else, and your account protected with [2FA](../account/two-factor.md).

## Account protection

- **Two-factor authentication** with an app code and 10 backup codes. The owner can make it required for the whole team.
- **[Secret key](../account/recovery.md#secret-key)** (optional): without it, a stolen database can't be used to guess your master password.
- **Limited sign-in attempts**, so guessing passwords is blocked.
- **Quick unlock** turns off after 3 failed attempts.
- **Sessions**: every device is listed and any can be ended.
- **Auto-lock** after inactivity.
- **The clipboard** is cleared 30 seconds after copying.
- **Verification code** to make sure a new member is really your colleague.

## Control in the team

- The [activity log](../team/log.md) shows who opened or copied a password and when.
- [Change approval](../team/approvals.md) stops important entries from being changed or deleted without the responsible person knowing.
- The [offboarding report](../team/members.md#offboarding-report) shows which passwords to change when someone leaves.
- [Temporary access](../team/access.md#temporary-access) closes by itself.

## Where data is stored

The server and database are hosted by netcup GmbH (Germany, EU). Entries are stored there only encrypted, and backups are made regularly. We still recommend making your own copy now and then: [export to an encrypted file](../import/export.md).

## Open source

Passtuck's code is open: anyone can check that encryption works exactly as described here. [Open source](../open-source.md)

## Found a vulnerability?

Email [security@passtuck.com](mailto:security@passtuck.com) or report privately on GitHub: open the **Security** tab of the [server repository](https://github.com/passtuck/backend-go) and choose **Report a vulnerability**. Please don't publish details until a fix is released. We confirm receipt within 3 business days.
