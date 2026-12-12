---
title: "Import from Proton Pass"
description: "Proton Pass exports vaults to a ZIP archive. Upload it to Passtuck without unzipping — vaults become folders, and 2FA codes are preserved."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Do I need to unzip the archive?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. Passtuck finds the data file inside and reads it in your browser.\"}}, {\"@type\": \"Question\", \"name\": \"Is it safe to upload a Proton Pass export to Passtuck?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.\"}}, {\"@type\": \"Question\", \"name\": \"What happens to my passwords in Proton Pass after the move?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your Proton Pass account.\"}}, {\"@type\": \"Question\", \"name\": \"Will items already in Passtuck change?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The import only adds new items to a new or selected folder. Existing items are never overwritten.\"}}, {\"@type\": \"Question\", \"name\": \"Can I import for the whole team at once?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.\"}}]}"]]
---

# Import from Proton Pass

Proton Pass exports vaults to a ZIP archive. Upload it to Passtuck without unzipping — vaults become folders, and 2FA codes are preserved.

**File:** `.zip` · ~2 min

## How to export from Proton Pass

1. **Open settings.** Sign in to Proton Pass in the browser (pass.proton.me) or the desktop app and open Settings.
2. **Export.** Go to the Export tab.
3. **ZIP format, unencrypted.** Choose the “ZIP” format. Don’t turn on PGP encryption: only Proton Pass can read such a file. CSV works too, but without the vault structure.
4. **Confirm and save.** Click Export, enter your Proton password and save the archive.

## Import into Passtuck

1. **Open import.** In Passtuck go to Settings → Import and export → Import. If your vault is empty, the “Import from another manager” button is right on the main screen.
2. **Drop the file.** Drag the export file into the window or click and choose it. Passtuck detects which manager it came from and shows the number of items.
3. **Choose where to import.** “Keep folders from the file” recreates the structure, “Everything into a new folder” puts items together, “Everything into an existing folder” adds them to one you already have.
4. **Import.** Click Import. Items are encrypted on your device and only then uploaded to the server.

## What moves over

- Logins, passwords and website addresses
- 2FA codes
- Notes
- Vaults — as separate folders

## What stays behind

- Attachments
- Passkeys
- Email aliases (hide-my-email) — they only work in Proton

## FAQ

### Do I need to unzip the archive?

No. Passtuck finds the data file inside and reads it in your browser.

### Is it safe to upload a Proton Pass export to Passtuck?

Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.

### What happens to my passwords in Proton Pass after the move?

Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your Proton Pass account.

### Will items already in Passtuck change?

No. The import only adds new items to a new or selected folder. Existing items are never overwritten.

### Can I import for the whole team at once?

Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.

