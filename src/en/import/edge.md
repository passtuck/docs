---
title: "Import from Edge"
description: "Microsoft Edge exports saved passwords to CSV in a minute. Logins and passwords move to Passtuck, and the extension starts filling them in."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Will passwords from my Microsoft account be included?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes, if sync is on in Edge: the export contains all profile passwords, including those from other devices.\"}}, {\"@type\": \"Question\", \"name\": \"Is it safe to upload a Edge export to Passtuck?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.\"}}, {\"@type\": \"Question\", \"name\": \"What happens to my passwords in Edge after the move?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your Microsoft Edge account.\"}}, {\"@type\": \"Question\", \"name\": \"Will items already in Passtuck change?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The import only adds new items to a new or selected folder. Existing items are never overwritten.\"}}, {\"@type\": \"Question\", \"name\": \"Can I import for the whole team at once?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.\"}}]}"]]
---

# Import from Edge

Microsoft Edge exports saved passwords to CSV in a minute. Logins and passwords move to Passtuck, and the extension starts filling them in.

**File:** `.csv` · ~1 min

## How to export from Microsoft Edge

1. **Open passwords in Edge.** Paste edge://wallet/passwords into the address bar or open Settings → Profiles → Passwords.
2. **More actions.** Click “⋯” (More actions) next to the password list heading.
3. **Export passwords.** Choose “Export passwords” and confirm with your Windows password or PIN.
4. **Save the file.** Edge saves a file called “Microsoft Edge Passwords.csv”.

## Import into Passtuck

1. **Open import.** In Passtuck go to Settings → Import and export → Import. If your vault is empty, the “Import from another manager” button is right on the main screen.
2. **Drop the file.** Drag the export file into the window or click and choose it. Passtuck detects which manager it came from and shows the number of items.
3. **Choose where to import.** “Keep folders from the file” recreates the structure, “Everything into a new folder” puts items together, “Everything into an existing folder” adds them to one you already have.
4. **Import.** Click Import. Items are encrypted on your device and only then uploaded to the server.

## What moves over

- Website addresses
- Logins and passwords
- Password notes

## What stays behind

- Folders — Edge doesn’t have them
- Passkeys
- 2FA codes

## FAQ

### Will passwords from my Microsoft account be included?

Yes, if sync is on in Edge: the export contains all profile passwords, including those from other devices.

### Is it safe to upload a Edge export to Passtuck?

Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.

### What happens to my passwords in Edge after the move?

Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your Microsoft Edge account.

### Will items already in Passtuck change?

No. The import only adds new items to a new or selected folder. Existing items are never overwritten.

### Can I import for the whole team at once?

Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.

