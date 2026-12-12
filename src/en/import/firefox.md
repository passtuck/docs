---
title: "Import from Firefox"
description: "Firefox keeps passwords in its Passwords section (about:logins), from which you can export them to CSV and move them to Passtuck."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"I have a Firefox primary password set. Will it get in the way?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No, Firefox will just ask you to enter it before the export.\"}}, {\"@type\": \"Question\", \"name\": \"Is it safe to upload a Firefox export to Passtuck?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.\"}}, {\"@type\": \"Question\", \"name\": \"What happens to my passwords in Firefox after the move?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your Firefox account.\"}}, {\"@type\": \"Question\", \"name\": \"Will items already in Passtuck change?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The import only adds new items to a new or selected folder. Existing items are never overwritten.\"}}, {\"@type\": \"Question\", \"name\": \"Can I import for the whole team at once?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.\"}}]}"]]
---

# Import from Firefox

Firefox keeps passwords in its Passwords section (about:logins), from which you can export them to CSV and move them to Passtuck.

**File:** `.csv` · ~1 min

## How to export from Firefox

1. **Open about:logins.** Paste about:logins into the address bar or open the ☰ menu → Passwords.
2. **The “⋯” menu.** Click “⋯” in the top right corner of the page.
3. **Export passwords.** Choose “Export passwords…”, accept the warning and confirm with your system password or Firefox primary password.
4. **Save logins.csv.** Firefox offers to save the logins.csv file.

## Import into Passtuck

1. **Open import.** In Passtuck go to Settings → Import and export → Import. If your vault is empty, the “Import from another manager” button is right on the main screen.
2. **Drop the file.** Drag the export file into the window or click and choose it. Passtuck detects which manager it came from and shows the number of items.
3. **Choose where to import.** “Keep folders from the file” recreates the structure, “Everything into a new folder” puts items together, “Everything into an existing folder” adds them to one you already have.
4. **Import.** Click Import. Items are encrypted on your device and only then uploaded to the server.

## What moves over

- Website addresses
- Logins and passwords
- Names — by the site’s domain

## What stays behind

- Folders — Firefox doesn’t have them
- Notes and 2FA codes — Firefox doesn’t store them

## FAQ

### I have a Firefox primary password set. Will it get in the way?

No, Firefox will just ask you to enter it before the export.

### Is it safe to upload a Firefox export to Passtuck?

Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.

### What happens to my passwords in Firefox after the move?

Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your Firefox account.

### Will items already in Passtuck change?

No. The import only adds new items to a new or selected folder. Existing items are never overwritten.

### Can I import for the whole team at once?

Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.

