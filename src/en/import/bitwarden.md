---
title: "Import from Bitwarden"
description: "Export your Bitwarden vault to JSON and upload the file to Passtuck. Logins, 2FA codes, notes, cards and folders move over together."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What’s the difference between .json and .csv export in Bitwarden?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"CSV contains only logins and notes, without cards, identities or custom fields. JSON moves everything. Choose JSON, and CSV only if JSON isn’t available.\"}}, {\"@type\": \"Question\", \"name\": \"Passtuck says it’s an encrypted export. What should I do?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"You chose “.json (Encrypted)” or a password-protected export. Export again and choose the plain “.json”.\"}}, {\"@type\": \"Question\", \"name\": \"Is it safe to upload a Bitwarden export to Passtuck?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.\"}}, {\"@type\": \"Question\", \"name\": \"What happens to my passwords in Bitwarden after the move?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your Bitwarden account.\"}}, {\"@type\": \"Question\", \"name\": \"Will items already in Passtuck change?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The import only adds new items to a new or selected folder. Existing items are never overwritten.\"}}, {\"@type\": \"Question\", \"name\": \"Can I import for the whole team at once?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.\"}}]}"]]
---

# Import from Bitwarden

Export your Bitwarden vault to JSON and upload the file to Passtuck. Logins, 2FA codes, notes, cards and folders move over together.

**File:** `.json` · ~2 min

## How to export from Bitwarden

1. **Open the web vault.** Sign in at vault.bitwarden.com (or vault.bitwarden.eu if you have a European account). The desktop app works too: File → Export vault.
2. **Tools → Export vault.** In the left menu open Tools and choose Export vault. For an organization, select its name in the “Export from” field.
3. **Format — .json.** In the “File format” field choose “.json”. Don’t choose “.json (Encrypted)”: nobody but Bitwarden can read an encrypted Bitwarden export.
4. **Confirm with your master password.** Click “Confirm format” and enter your Bitwarden master password. A bitwarden_export_….json file will download.

::: tip Tip
If you have both a personal vault and an organization, make two exports and import them into different Passtuck folders.
:::

## Import into Passtuck

1. **Open import.** In Passtuck go to Settings → Import and export → Import. If your vault is empty, the “Import from another manager” button is right on the main screen.
2. **Drop the file.** Drag the export file into the window or click and choose it. Passtuck detects which manager it came from and shows the number of items.
3. **Choose where to import.** “Keep folders from the file” recreates the structure, “Everything into a new folder” puts items together, “Everything into an existing folder” adds them to one you already have.
4. **Import.** Click Import. Items are encrypted on your device and only then uploaded to the server.

## What moves over

- Logins with website addresses
- Passwords and 2FA codes (TOTP)
- Secure notes
- Cards and identities — with all fields in notes
- Custom fields — in the item’s notes
- Folders and collections — as Passtuck folders

## What stays behind

- Attachments (files)
- Passkeys — no manager exports them
- Password history

## FAQ

### What’s the difference between .json and .csv export in Bitwarden?

CSV contains only logins and notes, without cards, identities or custom fields. JSON moves everything. Choose JSON, and CSV only if JSON isn’t available.

### Passtuck says it’s an encrypted export. What should I do?

You chose “.json (Encrypted)” or a password-protected export. Export again and choose the plain “.json”.

### Is it safe to upload a Bitwarden export to Passtuck?

Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.

### What happens to my passwords in Bitwarden after the move?

Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your Bitwarden account.

### Will items already in Passtuck change?

No. The import only adds new items to a new or selected folder. Existing items are never overwritten.

### Can I import for the whole team at once?

Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.

