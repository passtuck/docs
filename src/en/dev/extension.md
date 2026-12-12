---
title: "Extension: build"
description: "How to build the Passtuck extension for Chrome and Firefox from source."
---

# Extension: build

The extension shares its cryptography with the web client, so clone both repositories next to each other:

```bash
git clone https://github.com/passtuck/app.git
git clone https://github.com/passtuck/extension.git
cd app && npm install && cd ../extension
npm install
npm run build
```

Then load `dist/`:

- **Chrome**: open `chrome://extensions`, turn on Developer mode, click **Load unpacked** and pick `dist/`.
- **Firefox**: open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on** and pick `dist/manifest.json`.

| Command | What it does |
|---|---|
| `npm run build` | Type-check and build into `dist/` |
| `npm run package` | Build and pack `passtuck.zip` for the stores |
| `npm test` | Unit tests: field detection, autofill, site matching |
| `npm run typecheck` | TypeScript check |

## Project structure

```
src/
├── background/   Service worker: session, autofill requests, account linking
├── content/      In-page menu, autofill, save prompt, QR selection
├── popup/        Popup UI
├── vault/        Loading and decrypting entries
└── shared/       Messages, site matching, field detection
test/             Unit tests
```
