---
title: "Import from NordPass"
description: "NordPass exports all items as one CSV file. Logins, notes, cards and folders move over to Passtuck."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Are NordPass Business items exported too?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The export contains items you have access to. If the admin disabled export for the company, ask them to do the export.\"}}, {\"@type\": \"Question\", \"name\": \"Is it safe to upload a NordPass export to Passtuck?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.\"}}, {\"@type\": \"Question\", \"name\": \"What happens to my passwords in NordPass after the move?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your NordPass account.\"}}, {\"@type\": \"Question\", \"name\": \"Will items already in Passtuck change?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The import only adds new items to a new or selected folder. Existing items are never overwritten.\"}}, {\"@type\": \"Question\", \"name\": \"Can I import for the whole team at once?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.\"}}]}"]]
---

# Import from NordPass

NordPass exports all items as one CSV file. Logins, notes, cards and folders move over to Passtuck.

**File:** `.csv` · ~2 min

## How to export from NordPass

1. **Open NordPass.** Open the NordPass desktop app or web version and sign in.
2. **Settings.** Open Settings (the gear icon).
3. **Export items.** Find the “Import and Export” section and click “Export items”.
4. **Confirm and save.** Enter your NordPass master password and save the CSV file.

## Import into Passtuck

1. **Open import.** In Passtuck go to Settings → Import and export → Import. If your vault is empty, the “Import from another manager” button is right on the main screen.
2. **Drop the file.** Drag the export file into the window or click and choose it. Passtuck detects which manager it came from and shows the number of items.
3. **Choose where to import.** “Keep folders from the file” recreates the structure, “Everything into a new folder” puts items together, “Everything into an existing folder” adds them to one you already have.
4. **Import.** Click Import. Items are encrypted on your device and only then uploaded to the server.

## What moves over

- Logins, passwords and website addresses
- Notes
- Cards and other fields — in the item’s notes
- Folders

## What stays behind

- Attachments
- Passkeys
- Shared items as shared — grant access again in Passtuck

## FAQ

### Are NordPass Business items exported too?

The export contains items you have access to. If the admin disabled export for the company, ask them to do the export.

### Is it safe to upload a NordPass export to Passtuck?

Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.

### What happens to my passwords in NordPass after the move?

Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your NordPass account.

### Will items already in Passtuck change?

No. The import only adds new items to a new or selected folder. Existing items are never overwritten.

### Can I import for the whole team at once?

Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.

