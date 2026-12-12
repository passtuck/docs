---
title: "Розширення: збірка"
description: "Як зібрати розширення Passtuck для Chrome і Firefox із вихідного коду."
---

# Розширення: збірка

Розширення використовує криптографію вебклієнта, тож клонуйте обидва репозиторії поруч:

```bash
git clone https://github.com/passtuck/app.git
git clone https://github.com/passtuck/extension.git
cd app && npm install && cd ../extension
npm install
npm run build
```

Потім завантажте `dist/`:

- **Chrome**: відкрийте `chrome://extensions`, увімкніть режим розробника, натисніть **Load unpacked** і виберіть `dist/`.
- **Firefox**: відкрийте `about:debugging#/runtime/this-firefox`, натисніть **Load Temporary Add-on** і виберіть `dist/manifest.json`.

| Команда | Що робить |
|---|---|
| `npm run build` | Перевірка типів і збірка в `dist/` |
| `npm run package` | Збірка й архів `passtuck.zip` для магазинів |
| `npm test` | Юніт-тести: пошук полів, автозаповнення, збіг сайтів |
| `npm run typecheck` | Перевірка TypeScript |

## Структура

```
src/
├── background/   Service worker: сеанс, запити автозаповнення, під’єднання акаунта
├── content/      Меню на сторінці, автозаповнення, збереження, вибір QR
├── popup/        Інтерфейс спливного вікна
├── vault/        Завантаження й розшифрування записів
└── shared/       Повідомлення, збіг сайтів, пошук полів
test/             Юніт-тести
```
