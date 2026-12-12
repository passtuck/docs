---
title: "Master password and recovery"
description: "How to change your Passtuck master password, create a recovery key and get back in if you forgot the password."
---

# Master password and recovery

## Why we cannot reset your password

Your entries are encrypted with a key derived from your master password right on your device. We don't know the master password and don't have the key, so there is no usual "reset by email". The only way back in is the **recovery key**.

## Change the master password

1. **Settings → Password and authentication → Password → Change password.**
2. Enter your current password and the new one twice.
3. Click **Change**.

Your data isn't re-encrypted, so the change takes seconds. Afterwards you sign in again, and sessions on other devices are ended.

## Recovery key

The recovery key lets you set a new master password without losing data. You are asked to save it right after signing up.

**Settings → Password and authentication → Recovery:**

- shows whether a key exists and when it was created;
- **Create key** if you don't have one yet;
- **Create a new one** if the old one is lost; the old key stops working at once.

The key is shown once. Copy it or download the `.txt`, print it or write it down and keep it away from your master password. Never show it to anyone.

## Forgot your master password

1. On the sign-in screen click **Forgot your master password?**
2. Enter your email and the recovery key (like `XXXX-XXXX-…`, 32 characters).
3. Choose a new master password.
4. Save the **new** recovery key: the old one no longer works after use.

After recovery, all sessions and quick unlock on other devices are turned off. Two-factor authentication stays on.

## If you have neither password nor key

Then your personal entries cannot be read: they are encrypted with your password. We can only delete the account so you can create a new one. Entries in team folders stay in the team, and the owner can open them to you again.
