---
title: "Browser extension"
description: "The Passtuck extension for Chrome and Firefox: autofill, saving passwords, generator and 2FA codes."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Which browsers does the extension support?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The extension is already available for Firefox. The version for Chrome and Chromium browsers (Edge, Brave, Opera) is coming soon — until then, use the desktop app or the web app.\"}}, {\"@type\": \"Question\", \"name\": \"Does the extension expose my passwords to the server?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. The extension decrypts items right in your browser. As with the web app, only ciphertext reaches the server.\"}}, {\"@type\": \"Question\", \"name\": \"Does the extension fill 2FA codes?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. If an item has a 2FA secret, the extension shows the current code and types it into the site’s field after the username and password.\"}}, {\"@type\": \"Question\", \"name\": \"Do I need a separate account for the extension?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. You sign in with the same Passtuck account as in the web app or desktop app and see the same projects and folders.\"}}]}"]]
---

# Browser extension

The extension fills logins from your Passtuck vault, saves new passwords as you sign in, generates strong passwords and reads TOTP QR codes from the page.

- Credentials are decrypted inside the extension; web pages never see the vault.
- Autofill only works on the site saved in the entry, needs a click from you and, on plain `http://`, only fills entries saved with an `http://` address.
- The extension is linked to your account from the web app with a one-time key exchange; your master password is never typed into it.

## FAQ

### Which browsers does the extension support?

The extension is already available for Firefox. The version for Chrome and Chromium browsers (Edge, Brave, Opera) is coming soon — until then, use the desktop app or the web app.

### Does the extension expose my passwords to the server?

No. The extension decrypts items right in your browser. As with the web app, only ciphertext reaches the server.

### Does the extension fill 2FA codes?

Yes. If an item has a 2FA secret, the extension shows the current code and types it into the site’s field after the username and password.

### Do I need a separate account for the extension?

No. You sign in with the same Passtuck account as in the web app or desktop app and see the same projects and folders.
