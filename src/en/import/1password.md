---
title: "Import from 1Password"
description: "Export your data from the 1Password desktop app in 1PUX format and upload the file to Passtuck. Vaults become folders, and 2FA codes keep working."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Why is there no Export option in 1Password?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Export is only in the 1Password 8 desktop app and only for accounts where you’re allowed to export. In business accounts an admin can turn this permission off.\"}}, {\"@type\": \"Question\", \"name\": \"Can I import several vaults at once?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. One .1pux file contains all the account’s vaults. Turn on “Keep folders from the file”, and each vault becomes a separate folder in the “Import from 1Password” group.\"}}, {\"@type\": \"Question\", \"name\": \"Is it safe to upload a 1Password export to Passtuck?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.\"}}, {\"@type\": \"Question\", \"name\": \"What happens to my passwords in 1Password after the move?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your 1Password account.\"}}, {\"@type\": \"Question\", \"name\": \"Will items already in Passtuck change?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The import only adds new items to a new or selected folder. Existing items are never overwritten.\"}}, {\"@type\": \"Question\", \"name\": \"Can I import for the whole team at once?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.\"}}]}"]]
---

# Import from 1Password

Export your data from the 1Password desktop app in 1PUX format and upload the file to Passtuck. Vaults become folders, and 2FA codes keep working.

**File:** `.1pux` · ~3 min

## How to export from 1Password

1. **Open the 1Password app.** Export is only available in the 1Password 8 desktop app for Windows, macOS or Linux. It’s not in the browser extension or on your phone.
2. **File → Export.** On Mac: File → Export. On Windows and Linux: “⋯” next to the account name → Export. Choose the account you need.
3. **Enter your account password.** 1Password will ask for your 1Password account password to confirm the export.
4. **1PUX format.** Choose the “1PUX” format and click “Export Data”. Save the .1pux file — it’s a zip archive, no need to unzip it.

::: tip Tip
CSV export also works, but it loses vaults, categories and some fields. 1PUX moves everything.
:::

## Import into Passtuck

1. **Open import.** In Passtuck go to Settings → Import and export → Import. If your vault is empty, the “Import from another manager” button is right on the main screen.
2. **Drop the file.** Drag the export file into the window or click and choose it. Passtuck detects which manager it came from and shows the number of items.
3. **Choose where to import.** “Keep folders from the file” recreates the structure, “Everything into a new folder” puts items together, “Everything into an existing folder” adds them to one you already have.
4. **Import.** Click Import. Items are encrypted on your device and only then uploaded to the server.

## What moves over

- Logins, passwords and website addresses
- 2FA codes (one-time passwords)
- Secure notes
- Servers, databases, cards, licenses — with all fields
- Vaults — as separate folders

## What stays behind

- Attachments and documents
- Passkeys
- Item change history

## FAQ

### Why is there no Export option in 1Password?

Export is only in the 1Password 8 desktop app and only for accounts where you’re allowed to export. In business accounts an admin can turn this permission off.

### Can I import several vaults at once?

Yes. One .1pux file contains all the account’s vaults. Turn on “Keep folders from the file”, and each vault becomes a separate folder in the “Import from 1Password” group.

### Is it safe to upload a 1Password export to Passtuck?

Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.

### What happens to my passwords in 1Password after the move?

Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your 1Password account.

### Will items already in Passtuck change?

No. The import only adds new items to a new or selected folder. Existing items are never overwritten.

### Can I import for the whole team at once?

Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.

