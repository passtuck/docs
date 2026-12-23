---
title: "Desktop app"
description: "Passtuck for Windows, macOS and Linux: download, install, auto-updates, tray, autostart, system requirements and uninstalling."
---

# Desktop app

Passtuck for Windows, macOS and Linux is the same vault as the web app, in its own window, with a tray icon, autostart and auto-updates.

## Download

| System | File |
| --- | --- |
| **Windows** 10/11 (64-bit) | [Passtuck-Setup-x64.exe](https://github.com/passtuck/download/releases/latest/download/Passtuck-Setup-x64.exe) |
| **macOS** 12+ (Apple Silicon and Intel) | [Passtuck-universal.dmg](https://github.com/passtuck/download/releases/latest/download/Passtuck-universal.dmg) |
| **Linux**, any distribution | [Passtuck-x86_64.AppImage](https://github.com/passtuck/download/releases/latest/download/Passtuck-x86_64.AppImage) |
| **Linux**: Ubuntu, Debian, Mint | [Passtuck-amd64.deb](https://github.com/passtuck/download/releases/latest/download/Passtuck-amd64.deb) |
| **Linux**: Fedora, openSUSE, RHEL | [Passtuck-x86_64.rpm](https://github.com/passtuck/download/releases/latest/download/Passtuck-x86_64.rpm) |

These links always point to the newest version. Older ones are on the [releases page](https://github.com/passtuck/download/releases).

## Install

**Windows.** Run the installer. If you see "Windows protected your PC", click **More info → Run anyway**.

**macOS.** Open the `.dmg` and drag Passtuck to Applications. If macOS says on first launch that it cannot verify the developer, open **System Settings → Privacy & Security** and click **Open Anyway**.

**Linux.**
- AppImage: make the file executable and run it: `chmod +x Passtuck-x86_64.AppImage && ./Passtuck-x86_64.AppImage`
- deb: `sudo apt install ./Passtuck-amd64.deb`
- rpm: `sudo dnf install ./Passtuck-x86_64.rpm`

::: tip Why the system warns you
The installer isn't signed with a paid developer certificate yet; that is the reason for the warning, not a threat. You can check that the file is genuine with the SHA-256 sum on the [download page](https://passtuck.com/en/download/desktop): Windows: `certutil -hashfile Passtuck-Setup-x64.exe SHA256`, macOS: `shasum -a 256 Passtuck-universal.dmg`, Linux: `sha256sum Passtuck-x86_64.AppImage`.
:::

## Updates

Passtuck updates itself: it checks for a new version on start, after the computer wakes up and every 4 hours, downloads it in the background and asks before restarting. The vault stays locked and encrypted during the update.

| Package | How it updates |
| --- | --- |
| Windows | In place, after you agree to restart |
| AppImage | Replaces the AppImage file |
| deb / rpm | Installs the new package, asks for your system password |
| macOS | Opens the download page of the new version |

**Settings → Desktop app → Updates:** check by hand or turn off **Install updates automatically**.

## Tray and autostart

**Settings → Desktop app:**

- **Launch at system startup**: Passtuck opens when you log in;
- **Start minimized to the tray**: on autostart the window stays hidden until you open it from the tray;
- **Minimize to the tray on close**: the close button hides the window and Passtuck keeps running.

Quit completely from the tray menu or with **Quit Passtuck** in the same section. The tray menu also offers update checks and a restart once a new version is downloaded.

## Offline

The app keeps an encrypted copy of the entries you can access on your computer and updates it while you are online.

- If the connection drops, you can view, search and copy entries, and 2FA codes keep working. Entries can't be changed.
- After a restart, the **master password** opens the copy (plus the secret key if you use one). A PIN or a 2FA code can't be checked without the server.
- Once you're back online, the app signs in by itself and shows the changes. If you use 2FA, it asks you to sign in again.
- Entries viewed offline are added to the team's activity log when the connection returns.
- The copy opens for up to 30 days without contact with the server. If you are removed from a team, its entries leave the copy at the next sync.

To turn it off: **Settings → Desktop app → Offline**. The copy is deleted right away.

## Where data is stored

Entries are stored on the server encrypted and are decrypted only in the app's memory. Your computer keeps settings, an encrypted copy of entries for offline use and encrypted data for quick unlock:

- Windows: `%APPDATA%\Passtuck`
- macOS: `~/Library/Application Support/Passtuck`
- Linux: `~/.config/Passtuck`

## Uninstall

- **Windows:** Settings → Apps → Passtuck → Uninstall.
- **macOS:** drag Passtuck from Applications to the Trash.
- **Linux:** `sudo apt remove passtuck-desktop` or `sudo dnf remove passtuck-desktop`; for AppImage just delete the file.

Your entries stay in your account.
