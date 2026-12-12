---
title: "Export and backup"
description: "How to export entries from Passtuck to an encrypted file, JSON or CSV, and how to restore them from a backup."
---

# Export and backup

Export saves every entry of the current team that you have access to. We recommend making your own backup from time to time.

## Export

1. **Settings → Import and export → Export.**
2. Pick a format (see below).
3. For an encrypted file, choose a **File password** of at least 8 characters.
4. Confirm with your master password and click **Export**.

## Formats

| Format | Use for | Encrypted |
|---|---|---|
| **Encrypted Passtuck file** | Backups and moving between accounts | Yes, with a separate password |
| **Plain JSON** | Passtuck format: keeps folders, tags and favorites | No |
| **CSV** | Moving to Bitwarden and other managers | No |

::: danger Plain formats
JSON and CSV aren't encrypted: anyone who gets the file sees every password. Delete the file right after use.
:::

Every export is recorded in the [team activity log](../team/log.md).

## Restore from a backup

1. **Settings → Import and export → Import.**
2. Drop the Passtuck export file.
3. For an encrypted file, enter the password you set during export and click **Open**.
4. Choose where to import and click **Import**.

An encrypted file can't be opened without its password, so keep the password safe.
