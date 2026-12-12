---
title: "Десктоп: збірка й релізи"
description: "Як зібрати десктопний застосунок Passtuck із вихідного коду і випустити реліз."
---

# Десктоп: збірка й релізи

## Розробка

Потрібні Node.js 22+ і вебклієнт, склонований поруч із цим репозиторієм (`../app`).

```bash
npm install
npm start
```

`npm start` під час першого запуску збирає вебклієнт у `renderer/` і відкриває застосунок. Після змін у `../app` перезберіть його командою `npm run renderer`.

| Команда | Що робить |
| --- | --- |
| `npm start` | Запускає застосунок із вихідного коду |
| `npm run renderer` | Збирає `../app` і копіює в `renderer/` |
| `npm run build:win` / `build:mac` / `build:linux` | Пакує для однієї платформи в `release/` |
| `npm run check` | Перевіряє синтаксис головного процесу й скриптів |

Змінні середовища: `PASSTUCK_SERVER_URL` змінює сервер, `PASSTUCK_APP_DIR` вказує на вихідний код вебклієнта, `PASSTUCK_DISABLE_UPDATES=1` вимикає автооновлення, `PASSTUCK_DEVTOOLS=1` дозволяє DevTools у зібраному застосунку.

### Віртуальна машина для збірки Linux (Windows)

Пакети для Linux збираються в окремій машині WSL 2 `passtuck-build` (Ubuntu 24.04, Node 24, інструменти для rpm і AppImage).

| Команда | Що робить |
| --- | --- |
| `npm run vm:setup` | Створює VM, якщо її немає, і налаштовує її (`vm/provision.sh`) |
| `npm run vm:build` | Синхронізує `../app` і цей репозиторій у VM, збирає AppImage, deb і rpm у `release/linux/` |
| `npm run vm:shell` | Відкриває shell у VM |
| `npm run vm status` | Показує стан VM |
| `npm run vm remove -- --yes` | Видаляє VM |

## Релізи

Реліз випускається однією командою. Усі встановлені застосунки підхоплять його автоматично.

```bash
npm run release              # 1.2.3 → 1.2.4
npm run release -- minor     # 1.2.3 → 1.3.0
npm run release -- major     # 1.2.3 → 2.0.0
npm run release -- 2.0.0-beta.1
npm run release -- --wait    # ще й стежить за CI, доки реліз не опублікується
```

Команда піднімає версію, робить коміт, ставить тег `vX.Y.Z` і пушить. Далі GitHub Actions:

1. створює чернетку релізу з посиланнями на завантаження й автоматичними нотатками,
2. паралельно збирає Windows, macOS і Linux із цього репозиторію та `passtuck/app` (`APP_REF`, за замовчуванням `main`),
3. завантажує інсталятори й маніфести оновлень (`latest.yml`, `latest-mac.yml`, `latest-linux.yml`),
4. публікує реліз, коли всі платформи зібралися успішно.

`npm run release -- --local` збирає Windows на цій машині, Linux — у VM, запускає збірку macOS у GitHub Actions, чекає на неї й публікує реліз. Додайте `--no-mac`, щоб пропустити macOS.

Версії із суфіксом (`-beta.1`) публікуються як пре-релізи й доходять лише до застосунків, які вже працюють на пре-релізі.

### Секрети CI

| Секрет | Обов'язковий | Призначення |
| --- | --- | --- |
| `APP_DEPLOY_KEY` | так | Deploy key лише для читання до `passtuck/app` |
| `WIN_CSC_LINK`, `WIN_CSC_KEY_PASSWORD` | ні | Сертифікат підпису коду для Windows (`.pfx` у base64) |
| `MAC_CSC_LINK`, `MAC_CSC_KEY_PASSWORD` | ні | Сертифікат Apple Developer ID (`.p12` у base64) |
| `APPLE_API_KEY`, `APPLE_API_KEY_ID`, `APPLE_API_ISSUER` | ні | Нотаризація з ключем App Store Connect API |

Без сертифікатів підпису збірки все одно працюють: Windows показує запит SmartScreen, а оновлення на macOS переходять на сторінку завантаження.
