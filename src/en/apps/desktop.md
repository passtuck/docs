---
title: "Desktop app"
description: "Passtuck for Windows, macOS and Linux: download, install, auto-updates, tray and startup."
head: [["script", {"type": "application/ld+json"}, "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Windows or macOS shows a warning when I install it. Is it safe?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. The warning appears because the installer is not yet signed with a paid developer certificate, not because of a threat. You can confirm the file is genuine with the SHA-256 checksum on this page, and the app’s code is open on GitHub. Windows: click “More info” → “Run anyway”. macOS: open System Settings → Privacy & Security → “Open Anyway”.\"}}, {\"@type\": \"Question\", \"name\": \"How does the app update?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"By itself. Passtuck checks for a new version on start and every few hours, downloads it in the background and asks before restarting. On Windows and Linux the update installs automatically; on macOS the app opens the download page. You can turn automatic updates off in Settings → Desktop app.\"}}, {\"@type\": \"Question\", \"name\": \"Can Passtuck start with my computer and run in the tray?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. In Settings → Desktop app turn on launch at startup, optionally minimized to the tray. Closing the window hides it to the tray, and you can quit from the tray menu.\"}}, {\"@type\": \"Question\", \"name\": \"Where is my data stored?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Items are stored on the server only in encrypted form and are decrypted only in the app’s memory on your device. Your computer keeps settings and encrypted quick-unlock data: Windows — %APPDATA%Passtuck, macOS — ~/Library/Application Support/Passtuck, Linux — ~/.config/Passtuck.\"}}, {\"@type\": \"Question\", \"name\": \"What are the system requirements?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Windows 10 or 11 (64-bit), macOS 12 or later on Apple Silicon or Intel, Linux x64: the AppImage runs on most distributions, and there are .deb (Ubuntu, Debian, Mint) and .rpm (Fedora, openSUSE, RHEL) packages.\"}}, {\"@type\": \"Question\", \"name\": \"How do I check that the file is genuine?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Compare the SHA-256 of the downloaded file with the checksum on this page. Windows: certutil -hashfile Passtuck-Setup-x64.exe SHA256. macOS: shasum -a 256 Passtuck-universal.dmg. Linux: sha256sum Passtuck-x86_64.AppImage.\"}}, {\"@type\": \"Question\", \"name\": \"How do I uninstall Passtuck?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Windows: Settings → Apps → Passtuck → Uninstall. macOS: drag Passtuck from Applications to the Trash. Linux: sudo apt remove passtuck-desktop or sudo dnf remove passtuck-desktop; for the AppImage just delete the file. Your items stay in your account.\"}}, {\"@type\": \"Question\", \"name\": \"Is the Passtuck app free?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. The app, the extension and the web app are free. The free plan doesn’t limit items or devices, and paid plans only raise team limits.\"}}, {\"@type\": \"Question\", \"name\": \"Which systems does Passtuck run on?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"The desktop app runs on Windows, macOS and Linux. The extension works in Firefox; a version for Chrome and other Chromium browsers (Edge, Brave, Opera, Vivaldi) is coming soon. The web app opens in any modern browser, including on your phone.\"}}, {\"@type\": \"Question\", \"name\": \"Do passwords sync across devices?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Items are encrypted on the device and synced through the server in encrypted form. A change on your laptop shows up in the extension and on your phone in an instant.\"}}, {\"@type\": \"Question\", \"name\": \"What can the browser extension do?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It fills the login, password and 2FA code on sign-in pages, suggests a strong password when you sign up and saves new accounts. A password is offered only on the domain stored in the item — that protects you from phishing.\"}}, {\"@type\": \"Question\", \"name\": \"Does Passtuck work offline?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes, for viewing: the app shows the last synced data. New changes are sent as soon as the connection is back.\"}}]}"]]
---

# Desktop app

## Download

| Platform | Package |
| --- | --- |
| **Windows** 10/11 (x64) | [Passtuck-Setup-x64.exe](https://github.com/passtuck/download/releases/latest/download/Passtuck-Setup-x64.exe) |
| **macOS** 11+ (Apple Silicon and Intel) | [Passtuck-universal.dmg](https://github.com/passtuck/download/releases/latest/download/Passtuck-universal.dmg) |
| **Linux** any distro | [Passtuck-x86_64.AppImage](https://github.com/passtuck/download/releases/latest/download/Passtuck-x86_64.AppImage) |
| **Linux** Ubuntu, Debian, Mint | [Passtuck-amd64.deb](https://github.com/passtuck/download/releases/latest/download/Passtuck-amd64.deb) |
| **Linux** Fedora, openSUSE, RHEL | [Passtuck-x86_64.rpm](https://github.com/passtuck/download/releases/latest/download/Passtuck-x86_64.rpm) |

These links always point to the newest version. Older builds are on the [releases page](https://github.com/passtuck/download/releases).

### Install

- **Windows**: run the installer. If SmartScreen shows "Windows protected your PC", click *More info → Run anyway*.
- **macOS**: open the `.dmg` and drag Passtuck to Applications. On first launch macOS may say it cannot verify the developer: open *System Settings → Privacy & Security* and click *Open Anyway*.
- **AppImage**: `chmod +x Passtuck-x86_64.AppImage && ./Passtuck-x86_64.AppImage`
- **deb**: `sudo apt install ./Passtuck-amd64.deb`
- **rpm**: `sudo dnf install ./Passtuck-x86_64.rpm`

### Updates

Passtuck updates itself. It checks for a new version on start, after the computer wakes up and every 4 hours, downloads it in the background and asks before restarting. You can check manually or turn automatic updates off in **Settings → Desktop app**.

| Package | How it updates |
| --- | --- |
| Windows installer | In place, silently, after the restart prompt |
| AppImage | Replaces the AppImage file |
| deb / rpm | Installs the new package, asks for your system password |
| macOS | Signed builds update in place; unsigned builds open the download page |

### Tray and startup

Closing the window keeps Passtuck running in the system tray; quit from the tray menu or **Settings → Desktop app → Quit Passtuck**. In the same tab you can launch Passtuck at system startup (optionally minimized to the tray) and turn minimize-to-tray off. The tray menu also offers update checks and *Restart to update* once a new version is downloaded.

By default the app connects to `https://app.passtuck.com`. A self-hosted server can be set on the sign-in screen.

## FAQ

### Windows or macOS shows a warning when I install it. Is it safe?

Yes. The warning appears because the installer is not yet signed with a paid developer certificate, not because of a threat. You can confirm the file is genuine with the SHA-256 checksum on this page, and the app’s code is open on GitHub. Windows: click “More info” → “Run anyway”. macOS: open System Settings → Privacy & Security → “Open Anyway”.

### How does the app update?

By itself. Passtuck checks for a new version on start and every few hours, downloads it in the background and asks before restarting. On Windows and Linux the update installs automatically; on macOS the app opens the download page. You can turn automatic updates off in Settings → Desktop app.

### Can Passtuck start with my computer and run in the tray?

Yes. In Settings → Desktop app turn on launch at startup, optionally minimized to the tray. Closing the window hides it to the tray, and you can quit from the tray menu.

### Where is my data stored?

Items are stored on the server only in encrypted form and are decrypted only in the app’s memory on your device. Your computer keeps settings and encrypted quick-unlock data: Windows — %APPDATA%Passtuck, macOS — ~/Library/Application Support/Passtuck, Linux — ~/.config/Passtuck.

### What are the system requirements?

Windows 10 or 11 (64-bit), macOS 12 or later on Apple Silicon or Intel, Linux x64: the AppImage runs on most distributions, and there are .deb (Ubuntu, Debian, Mint) and .rpm (Fedora, openSUSE, RHEL) packages.

### How do I check that the file is genuine?

Compare the SHA-256 of the downloaded file with the checksum on this page. Windows: certutil -hashfile Passtuck-Setup-x64.exe SHA256. macOS: shasum -a 256 Passtuck-universal.dmg. Linux: sha256sum Passtuck-x86_64.AppImage.

### How do I uninstall Passtuck?

Windows: Settings → Apps → Passtuck → Uninstall. macOS: drag Passtuck from Applications to the Trash. Linux: sudo apt remove passtuck-desktop or sudo dnf remove passtuck-desktop; for the AppImage just delete the file. Your items stay in your account.

### Is the Passtuck app free?

Yes. The app, the extension and the web app are free. The free plan doesn’t limit items or devices, and paid plans only raise team limits.

### Which systems does Passtuck run on?

The desktop app runs on Windows, macOS and Linux. The extension works in Firefox; a version for Chrome and other Chromium browsers (Edge, Brave, Opera, Vivaldi) is coming soon. The web app opens in any modern browser, including on your phone.

### Do passwords sync across devices?

Yes. Items are encrypted on the device and synced through the server in encrypted form. A change on your laptop shows up in the extension and on your phone in an instant.

### What can the browser extension do?

It fills the login, password and 2FA code on sign-in pages, suggests a strong password when you sign up and saves new accounts. A password is offered only on the domain stored in the item — that protects you from phishing.

### Does Passtuck work offline?

Yes, for viewing: the app shows the last synced data. New changes are sent as soon as the connection is back.
