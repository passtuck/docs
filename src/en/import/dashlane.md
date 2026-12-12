---
title: "Import from Dashlane"
description: "Dashlane exports data as a ZIP archive with several CSV files. To move over you need the logins file; notes can be imported as a second step."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Why can’t I upload the whole Dashlane ZIP archive?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It contains several tables in different formats: logins, notes, cards, personal info. Upload them one at a time so each table is imported correctly.\"}}, {\"@type\": \"Question\", \"name\": \"Is it safe to upload a Dashlane export to Passtuck?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.\"}}, {\"@type\": \"Question\", \"name\": \"What happens to my passwords in Dashlane after the move?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your Dashlane account.\"}}, {\"@type\": \"Question\", \"name\": \"Will items already in Passtuck change?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The import only adds new items to a new or selected folder. Existing items are never overwritten.\"}}, {\"@type\": \"Question\", \"name\": \"Can I import for the whole team at once?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.\"}}]}"]]
---

# Import from Dashlane

Dashlane exports data as a ZIP archive with several CSV files. To move over you need the logins file; notes can be imported as a second step.

**File:** `.csv` · ~3 min

## How to export from Dashlane

1. **Open Dashlane in the browser.** Sign in at app.dashlane.com or open the web app through the extension.
2. **Settings → Export data.** Open My account → Settings → Export data.
3. **Export to CSV.** Choose “Export to CSV” and confirm with your master password. A ZIP archive downloads.
4. **Unzip the archive.** Open the archive and find credentials.csv — it has the logins and passwords. Notes are in securenotes.csv.

::: tip Tip
Import credentials.csv first, then securenotes.csv if needed — into the same or a separate folder.
:::

## Import into Passtuck

1. **Open import.** In Passtuck go to Settings → Import and export → Import. If your vault is empty, the “Import from another manager” button is right on the main screen.
2. **Drop the file.** Drag the export file into the window or click and choose it. Passtuck detects which manager it came from and shows the number of items.
3. **Choose where to import.** “Keep folders from the file” recreates the structure, “Everything into a new folder” puts items together, “Everything into an existing folder” adds them to one you already have.
4. **Import.** Click Import. Items are encrypted on your device and only then uploaded to the server.

## What moves over

- Logins, passwords and website addresses
- 2FA codes
- Extra logins (username2, username3) — in notes
- Secure notes — as a separate file

## What stays behind

- Attachments
- Passkeys
- Dashlane categories — items land in the folder you choose

## FAQ

### Why can’t I upload the whole Dashlane ZIP archive?

It contains several tables in different formats: logins, notes, cards, personal info. Upload them one at a time so each table is imported correctly.

### Is it safe to upload a Dashlane export to Passtuck?

Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.

### What happens to my passwords in Dashlane after the move?

Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your Dashlane account.

### Will items already in Passtuck change?

No. The import only adds new items to a new or selected folder. Existing items are never overwritten.

### Can I import for the whole team at once?

Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.

