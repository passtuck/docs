---
title: "Import from LastPass"
description: "Export your LastPass vault to CSV through the browser extension and upload the file to Passtuck. Folders and secure notes are preserved."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Why move away from LastPass?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"After the 2022 breaches, encrypted LastPass vaults ended up in attackers’ hands. If you’re moving from LastPass, replace your most important passwords after the import: email, banks, domains, hosting.\"}}, {\"@type\": \"Question\", \"name\": \"I see strange characters in the CSV instead of non-Latin text. What should I do?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Don’t open or save the file in Excel before importing: it can break the encoding. Upload to Passtuck exactly the file LastPass gave you.\"}}, {\"@type\": \"Question\", \"name\": \"Is it safe to upload a LastPass export to Passtuck?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.\"}}, {\"@type\": \"Question\", \"name\": \"What happens to my passwords in LastPass after the move?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your LastPass account.\"}}, {\"@type\": \"Question\", \"name\": \"Will items already in Passtuck change?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The import only adds new items to a new or selected folder. Existing items are never overwritten.\"}}, {\"@type\": \"Question\", \"name\": \"Can I import for the whole team at once?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.\"}}]}"]]
---

# Import from LastPass

Export your LastPass vault to CSV through the browser extension and upload the file to Passtuck. Folders and secure notes are preserved.

**File:** `.csv` · ~2 min

## How to export from LastPass

1. **Open the LastPass extension.** Click the LastPass icon in your browser and sign in to your account.
2. **Account → Fix a problem yourself.** Open the Account tab and choose “Fix a problem yourself”.
3. **Export vault items.** Choose “Export vault items”, then “Export data”. Enter your LastPass master password.
4. **Save the CSV.** The browser downloads lastpass_export.csv. If a page with text opens instead, save it: Ctrl+S (⌘S) with the .csv extension.

## Import into Passtuck

1. **Open import.** In Passtuck go to Settings → Import and export → Import. If your vault is empty, the “Import from another manager” button is right on the main screen.
2. **Drop the file.** Drag the export file into the window or click and choose it. Passtuck detects which manager it came from and shows the number of items.
3. **Choose where to import.** “Keep folders from the file” recreates the structure, “Everything into a new folder” puts items together, “Everything into an existing folder” adds them to one you already have.
4. **Import.** Click Import. Items are encrypted on your device and only then uploaded to the server.

## What moves over

- Logins, passwords and website addresses
- 2FA codes, if they were in the items
- Secure notes
- The “Notes” field and extra data
- Folders and subfolders

## What stays behind

- Attachments
- Shared folders as shared — after import, grant colleagues access again
- Password history

## FAQ

### Why move away from LastPass?

After the 2022 breaches, encrypted LastPass vaults ended up in attackers’ hands. If you’re moving from LastPass, replace your most important passwords after the import: email, banks, domains, hosting.

### I see strange characters in the CSV instead of non-Latin text. What should I do?

Don’t open or save the file in Excel before importing: it can break the encoding. Upload to Passtuck exactly the file LastPass gave you.

### Is it safe to upload a LastPass export to Passtuck?

Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.

### What happens to my passwords in LastPass after the move?

Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your LastPass account.

### Will items already in Passtuck change?

No. The import only adds new items to a new or selected folder. Existing items are never overwritten.

### Can I import for the whole team at once?

Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.

