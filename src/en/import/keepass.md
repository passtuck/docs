---
title: "Import from KeePass"
description: "Export your KeePassXC or KeePass database to CSV and upload it to Passtuck. From KeePassXC, groups are kept as folders and 2FA codes keep working."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Can I upload the .kdbx file itself?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Not yet: the .kdbx format is encrypted with the database key, so a CSV export is required. After the import you can keep the .kdbx file as a backup.\"}}, {\"@type\": \"Question\", \"name\": \"Is it safe to upload a KeePass export to Passtuck?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.\"}}, {\"@type\": \"Question\", \"name\": \"What happens to my passwords in KeePass after the move?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your KeePass and KeePassXC account.\"}}, {\"@type\": \"Question\", \"name\": \"Will items already in Passtuck change?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The import only adds new items to a new or selected folder. Existing items are never overwritten.\"}}, {\"@type\": \"Question\", \"name\": \"Can I import for the whole team at once?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.\"}}]}"]]
---

# Import from KeePass

Export your KeePassXC or KeePass database to CSV and upload it to Passtuck. From KeePassXC, groups are kept as folders and 2FA codes keep working.

**File:** `.csv` · ~2 min

## How to export from KeePass and KeePassXC

1. **Open the database.** Open the .kdbx file in KeePassXC or KeePass 2 and unlock it.
2. **KeePassXC: Database → Export.** In KeePassXC: Database menu → Export → CSV File….
3. **KeePass 2: File → Export.** In KeePass 2: File → Export → “KeePass CSV (1.x)” format. Groups aren’t kept in this format.
4. **Save the CSV.** Choose where to save the file and confirm the export.

::: tip Tip
To keep groups from KeePass 2, open the same .kdbx database in the free KeePassXC and export from there.
:::

## Import into Passtuck

1. **Open import.** In Passtuck go to Settings → Import and export → Import. If your vault is empty, the “Import from another manager” button is right on the main screen.
2. **Drop the file.** Drag the export file into the window or click and choose it. Passtuck detects which manager it came from and shows the number of items.
3. **Choose where to import.** “Keep folders from the file” recreates the structure, “Everything into a new folder” puts items together, “Everything into an existing folder” adds them to one you already have.
4. **Import.** Click Import. Items are encrypted on your device and only then uploaded to the server.

## What moves over

- Titles, logins, passwords and URLs
- Notes
- 2FA codes (from KeePassXC)
- Groups — as folders (from KeePassXC)

## What stays behind

- Attachments
- Entry history
- Extra KeePass 2 attributes — export from KeePassXC to keep more

## FAQ

### Can I upload the .kdbx file itself?

Not yet: the .kdbx format is encrypted with the database key, so a CSV export is required. After the import you can keep the .kdbx file as a backup.

### Is it safe to upload a KeePass export to Passtuck?

Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.

### What happens to my passwords in KeePass after the move?

Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your KeePass and KeePassXC account.

### Will items already in Passtuck change?

No. The import only adds new items to a new or selected folder. Existing items are never overwritten.

### Can I import for the whole team at once?

Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.

