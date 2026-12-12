---
title: "Import from Chrome"
description: "Passwords saved in Chrome export as a single CSV file. The same guide works for Brave, Opera, Vivaldi and other Chromium browsers."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"My passwords are synced with my Google account. Will they be exported too?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Chrome exports all passwords from Google Password Manager, including those synced from other devices if sync is on.\"}}, {\"@type\": \"Question\", \"name\": \"How do I import from Chrome on my phone?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"On Android: Settings → Google Password Manager → Settings → Export passwords. Move the file to your computer or upload it in the mobile web version of Passtuck.\"}}, {\"@type\": \"Question\", \"name\": \"Is it safe to upload a Chrome export to Passtuck?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.\"}}, {\"@type\": \"Question\", \"name\": \"What happens to my passwords in Chrome after the move?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your Google Chrome account.\"}}, {\"@type\": \"Question\", \"name\": \"Will items already in Passtuck change?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The import only adds new items to a new or selected folder. Existing items are never overwritten.\"}}, {\"@type\": \"Question\", \"name\": \"Can I import for the whole team at once?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.\"}}]}"]]
---

# Import from Chrome

Passwords saved in Chrome export as a single CSV file. The same guide works for Brave, Opera, Vivaldi and other Chromium browsers.

**File:** `.csv` · ~1 min

## How to export from Google Chrome

1. **Open Google Password Manager.** Paste chrome://password‑manager/settings into the address bar, or open Settings → Autofill and passwords → Google Password Manager → Settings.
2. **Export passwords.** Find “Export passwords” and click “Download file”.
3. **Confirm with your system password.** Chrome will ask for your Windows or macOS password or PIN.
4. **Save the file.** The file is called “Chrome Passwords.csv”. In Brave the address is brave://password‑manager/settings, in Opera — opera://password‑manager/settings.

::: tip Tip
After importing, turn off password saving in Chrome so the browser and Passtuck don’t both offer to save a password.
:::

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

- Folders — Chrome doesn’t have them. Items land in one folder
- Passkeys
- 2FA codes — Chrome doesn’t store them. Add them to Passtuck separately

## FAQ

### My passwords are synced with my Google account. Will they be exported too?

Yes. Chrome exports all passwords from Google Password Manager, including those synced from other devices if sync is on.

### How do I import from Chrome on my phone?

On Android: Settings → Google Password Manager → Settings → Export passwords. Move the file to your computer or upload it in the mobile web version of Passtuck.

### Is it safe to upload a Chrome export to Passtuck?

Yes. The file is read and encrypted right in your browser, before anything is sent to the server. Plain-text passwords never leave your device, and the server receives only ciphertext.

### What happens to my passwords in Chrome after the move?

Nothing: the import only copies items. We recommend using Passtuck alongside it for a few days, making sure everything is in place, and only then deleting your Google Chrome account.

### Will items already in Passtuck change?

No. The import only adds new items to a new or selected folder. Existing items are never overwritten.

### Can I import for the whole team at once?

Yes. Import into a team folder, and everyone with access to it sees the items right away. Permissions can be set for each folder separately.

