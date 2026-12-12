---
title: "Importing passwords"
description: "Move your passwords from another manager or browser in a few minutes. The file is read and encrypted in your browser, and only ciphertext reaches the server."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Which password managers can I move from?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"From Bitwarden, 1Password, LastPass, Chrome, Edge, Firefox, Safari, Proton Pass, KeePass, Dashlane, NordPass, and from any CSV spreadsheet. Each has a step-by-step guide on the Import page.\"}}, {\"@type\": \"Question\", \"name\": \"Is it safe to upload an export file?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. The file is read and encrypted in your browser; only encrypted items reach the server. After the import, delete the export file from your computer.\"}}, {\"@type\": \"Question\", \"name\": \"My password manager isn’t listed. What should I do?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Export your passwords to CSV — almost every manager can do that — and upload the file to Passtuck. Login, password and URL columns are detected automatically.\"}}]}"]]
---

# Importing passwords

Move your passwords from another manager or browser in a few minutes. The file is read and encrypted in your browser, and only ciphertext reaches the server.

## Where you can import from

- [Bitwarden](./bitwarden.md)
- [1Password](./1password.md)
- [LastPass](./lastpass.md)
- [Google Chrome](./chrome.md)
- [Microsoft Edge](./edge.md)
- [Firefox](./firefox.md)
- [Safari and Apple Passwords](./safari.md)
- [Proton Pass](./proton-pass.md)
- [KeePass and KeePassXC](./keepass.md)
- [Dashlane](./dashlane.md)
- [NordPass](./nordpass.md)

## Import into Passtuck

1. **Open import.** In Passtuck go to Settings → Import and export → Import. If your vault is empty, the “Import from another manager” button is right on the main screen.
2. **Drop the file.** Drag the export file into the window or click and choose it. Passtuck detects which manager it came from and shows the number of items.
3. **Choose where to import.** “Keep folders from the file” recreates the structure, “Everything into a new folder” puts items together, “Everything into an existing folder” adds them to one you already have.
4. **Import.** Click Import. Items are encrypted on your device and only then uploaded to the server.

## FAQ

### Which password managers can I move from?

From Bitwarden, 1Password, LastPass, Chrome, Edge, Firefox, Safari, Proton Pass, KeePass, Dashlane, NordPass, and from any CSV spreadsheet. Each has a step-by-step guide on the Import page.

### Is it safe to upload an export file?

Yes. The file is read and encrypted in your browser; only encrypted items reach the server. After the import, delete the export file from your computer.

### My password manager isn’t listed. What should I do?

Export your passwords to CSV — almost every manager can do that — and upload the file to Passtuck. Login, password and URL columns are detected automatically.
