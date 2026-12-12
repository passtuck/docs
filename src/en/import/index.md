---
title: "Importing passwords"
description: "Move your passwords from another manager or browser in a few minutes. The file is read and encrypted right on your device, so no plain passwords reach the server. Existing entries stay as they are: import only adds new ones."
---

# Importing passwords

Move your passwords from another manager or browser in a few minutes. The file is read and encrypted right on your device, so no plain passwords reach the server. Existing entries stay as they are: import only adds new ones.

## Where you can import from

- [Bitwarden](./bitwarden.md)
- [1Password](./1password.md)
- [LastPass](./lastpass.md)
- [Google Chrome](./chrome.md)
- [Microsoft Edge](./edge.md)
- [Firefox](./firefox.md)
- [Safari and Apple Passwords](./safari.md)
- [Proton Pass](./proton-pass.md)
- [KeePass and KeePassXC](./keepass.md)
- [Dashlane](./dashlane.md)
- [NordPass](./nordpass.md)

Supported files: `.csv`, `.json`, `.1pux` and `.zip`. If your manager is not listed, export to CSV and Passtuck will recognise the columns.

## Import into Passtuck

1. **Open import.** In Passtuck go to Settings → Import and export → Import. If your vault is empty, the “Import from another manager” button is right on the main screen.
2. **Drop the file.** Drag the export file into the window or click and choose it. Passtuck detects which manager it came from and shows the number of items.
3. **Choose where to import.** “Keep folders from the file” recreates the structure, “Everything into a new folder” puts items together, “Everything into an existing folder” adds them to one you already have.
4. **Import.** Click Import. Items are encrypted on your device and only then uploaded to the server.

## Where to import

| Option | What happens |
|---|---|
| **Keep folders from the file** | A group "Import from …" is created with folders as in the file |
| **Everything into a new folder** | All entries go into one new folder |
| **Everything into an existing folder** | Entries are added to a folder you already have |

## After the import

- Check a few entries and [run the password check](../vault/report.md): it shows weak and reused passwords.
- Work in parallel for a few days, then delete the old account and the export file.
- If your team has [change approval](../team/approvals.md) on, the import waits for approval first.
