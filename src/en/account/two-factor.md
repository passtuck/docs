---
title: "Two-factor authentication"
description: "How to turn on 2FA in Passtuck, save backup codes, sign in without your phone and choose when the code is asked."
---

# Two-factor authentication

Two-factor authentication (2FA) adds one more step to the master password: a code from an app on your phone. Even if someone spies or steals your master password, they cannot sign in without your phone.

Any authenticator app works: Google Authenticator, Aegis, 2FAS, Microsoft Authenticator, Authy and others.

## Turn it on

1. **Settings → Password and authentication → Sign-in & 2FA → Authenticator app → Turn on.**
2. Scan the QR code in your authenticator app or enter the key by hand.
3. Enter the six-digit code from the app.
4. Save the **backup codes** (see below).

## Backup codes

After 2FA is on, Passtuck gives you **10 backup codes**. Each can be used once instead of an app code if your phone is lost or out of battery.

- Save them: download the file, print them or write them down.
- Settings show how many codes are left.
- **Create new codes** issues a fresh set; the old codes stop working at once.

To sign in with a backup code, click **No access to your phone? Use a backup code** on the code screen.

## When the code is asked

Under **Signing in on a new device** choose:

- **Always**: the code is asked at every sign-in;
- **Only from a new IP address**: no code from an address you signed in from with a code in the last 90 days.

## Turn it off

**Settings → Password and authentication → Sign-in & 2FA → Turn off**, then enter a 2FA code. If your team has [required 2FA](../team/settings.md#require-2fa), you cannot turn it off.

## Codes work once

Every code works only once: even if someone sees a code, they cannot sign in with it again.
