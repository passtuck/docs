---
title: "Desktop: build and release"
description: "How to build the Passtuck desktop app from source and cut a release."
---

# Desktop: build and release

## Development

Requirements: Node.js 22+ and the web client checked out next to this repo (`../app`).

```bash
npm install
npm start
```

`npm start` builds the web client into `renderer/` the first time and opens the app. Run `npm run renderer` to rebuild it after changing `../app`.

| Command | What it does |
| --- | --- |
| `npm start` | Run the app from source |
| `npm run renderer` | Build `../app` and copy it into `renderer/` |
| `npm run build:win` / `build:mac` / `build:linux` | Package for one platform into `release/` |
| `npm run check` | Syntax-check the main process and scripts |

Environment variables: `PASSTUCK_SERVER_URL` overrides the server, `PASSTUCK_APP_DIR` points to the web client sources, `PASSTUCK_DISABLE_UPDATES=1` turns the updater off, `PASSTUCK_DEVTOOLS=1` allows DevTools in a packaged build.

### Linux build VM (Windows)

Linux packages are built in a dedicated WSL 2 machine `passtuck-build` (Ubuntu 24.04, Node 24, rpm and AppImage tooling).

| Command | What it does |
| --- | --- |
| `npm run vm:setup` | Create the VM if missing and provision it (`vm/provision.sh`) |
| `npm run vm:build` | Sync `../app` and this repo into the VM, build AppImage, deb and rpm into `release/linux/` |
| `npm run vm:shell` | Open a shell in the VM |
| `npm run vm status` | Show the VM state |
| `npm run vm remove -- --yes` | Delete the VM |

## Releasing

One command cuts a release. Every installed app picks it up automatically.

```bash
npm run release              # 1.2.3 → 1.2.4
npm run release -- minor     # 1.2.3 → 1.3.0
npm run release -- major     # 1.2.3 → 2.0.0
npm run release -- 2.0.0-beta.1
npm run release -- --wait    # also follow the CI run until the release is live
```

It bumps the version, commits, tags `vX.Y.Z` and pushes. GitHub Actions then:

1. creates a draft release with download links and generated notes,
2. builds Windows, macOS and Linux in parallel from this repo and `passtuck/app` (`APP_REF`, default `main`),
3. uploads installers and update manifests (`latest.yml`, `latest-mac.yml`, `latest-linux.yml`),
4. publishes the release once every platform succeeded.

`npm run release -- --local` builds Windows on this machine and Linux in the VM, starts the macOS build in GitHub Actions, waits for it and publishes the release. Add `--no-mac` to skip macOS.

Versions with a suffix (`-beta.1`) are published as pre-releases and only reach apps that run a pre-release.

### CI secrets

| Secret | Required | Purpose |
| --- | --- | --- |
| `APP_DEPLOY_KEY` | yes | Read-only deploy key for `passtuck/app` |
| `WIN_CSC_LINK`, `WIN_CSC_KEY_PASSWORD` | no | Windows code signing certificate (base64 `.pfx`) |
| `MAC_CSC_LINK`, `MAC_CSC_KEY_PASSWORD` | no | Apple Developer ID certificate (base64 `.p12`) |
| `APPLE_API_KEY`, `APPLE_API_KEY_ID`, `APPLE_API_ISSUER` | no | Notarization with an App Store Connect API key |

Without signing certificates the builds still work: Windows shows a SmartScreen prompt and macOS updates fall back to the download page.
