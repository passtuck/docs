---
title: "Import from Safari"
description: "Passwords from Safari and iCloud Keychain export to CSV on a Mac — together with 2FA codes. Then into Passtuck as one file."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What if I only have Windows and iCloud?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The iCloud for Windows app doesn’t support exporting passwords. You’ll need a Mac, or access to one for at least a few minutes.\"}}, {\"@type\": \"Question\", \"name\": \"Is it safe to upload a Safari export to Passtuck?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.\"}}, {\"@type\": \"Question\", \"name\": \"What happens to my passwords in Safari after the move?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your Safari and Apple Passwords account.\"}}, {\"@type\": \"Question\", \"name\": \"Will items already in Passtuck change?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The import only adds new items to a new or selected folder. Existing items are never overwritten.\"}}, {\"@type\": \"Question\", \"name\": \"Can I import for the whole team at once?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.\"}}]}"]]
---

# Import from Safari

Passwords from Safari and iCloud Keychain export to CSV on a Mac — together with 2FA codes. Then into Passtuck as one file.

**File:** `.csv` · ~2 min

## How to export from Safari and Apple Passwords

1. **Open Passwords on your Mac.** In macOS Sequoia and later, open the Passwords app. In macOS Sonoma — Safari → File menu.
2. **Export.** In the Passwords app: File → Export All Passwords to File…. In Safari: File → Export → Passwords….
3. **Confirm with Touch ID or your password.** macOS will ask you to confirm with your user password or Touch ID.
4. **Save the CSV.** A “Passwords.csv” file appears in the folder you chose.

::: tip Tip
iPhone and iPad can’t export passwords — do it on a Mac signed in with the same Apple ID.
:::

## Import into Passtuck

1. **Open import.** In Passtuck go to Settings → Import and export → Import. If your vault is empty, the “Import from another manager” button is right on the main screen.
2. **Drop the file.** Drag the export file into the window or click and choose it. Passtuck detects which manager it came from and shows the number of items.
3. **Choose where to import.** “Keep folders from the file” recreates the structure, “Everything into a new folder” puts items together, “Everything into an existing folder” adds them to one you already have.
4. **Import.** Click Import. Items are encrypted on your device and only then uploaded to the server.

## What moves over

- Website addresses
- Logins and passwords
- 2FA codes (the OTPAuth column)
- Notes

## What stays behind

- Passkeys
- Shared password groups — after import, grant colleagues access in Passtuck

## FAQ

### What if I only have Windows and iCloud?

The iCloud for Windows app doesn’t support exporting passwords. You’ll need a Mac, or access to one for at least a few minutes.

### Is it safe to upload a Safari export to Passtuck?

Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.

### What happens to my passwords in Safari after the move?

Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your Safari and Apple Passwords account.

### Will items already in Passtuck change?

No. The import only adds new items to a new or selected folder. Existing items are never overwritten.

### Can I import for the whole team at once?

Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.

