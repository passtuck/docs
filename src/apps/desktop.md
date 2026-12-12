---
title: "Застосунок для комп’ютера"
description: "Passtuck для Windows, macOS і Linux: завантаження, встановлення, автооновлення, трей, автозапуск, системні вимоги й видалення."
---

# Застосунок для комп’ютера

Passtuck для Windows, macOS і Linux — це те саме сховище, що й у веб-версії, але в окремому вікні: з треєм, автозапуском і автооновленням.

## Завантажити

| Система | Файл |
| --- | --- |
| **Windows** 10/11 (64-bit) | [Passtuck-Setup-x64.exe](https://github.com/passtuck/download/releases/latest/download/Passtuck-Setup-x64.exe) |
| **macOS** 12+ (Apple Silicon та Intel) | [Passtuck-universal.dmg](https://github.com/passtuck/download/releases/latest/download/Passtuck-universal.dmg) |
| **Linux** — будь-який дистрибутив | [Passtuck-x86_64.AppImage](https://github.com/passtuck/download/releases/latest/download/Passtuck-x86_64.AppImage) |
| **Linux** — Ubuntu, Debian, Mint | [Passtuck-amd64.deb](https://github.com/passtuck/download/releases/latest/download/Passtuck-amd64.deb) |
| **Linux** — Fedora, openSUSE, RHEL | [Passtuck-x86_64.rpm](https://github.com/passtuck/download/releases/latest/download/Passtuck-x86_64.rpm) |

Посилання завжди ведуть на найновішу версію. Попередні — на [сторінці релізів](https://github.com/passtuck/download/releases).

## Встановити

**Windows.** Запустіть інсталятор. Якщо з’явиться «Windows захистила ваш ПК», натисніть **Докладніше → Усе одно запустити**.

**macOS.** Відкрийте `.dmg` і перетягніть Passtuck у «Програми». Якщо під час першого запуску macOS скаже, що не може перевірити розробника, відкрийте **Системні параметри → Приватність і безпека** й натисніть **Усе одно відкрити**.

**Linux.**
- AppImage: зробіть файл виконуваним і запустіть — `chmod +x Passtuck-x86_64.AppImage && ./Passtuck-x86_64.AppImage`
- deb: `sudo apt install ./Passtuck-amd64.deb`
- rpm: `sudo dnf install ./Passtuck-x86_64.rpm`

::: tip Чому система попереджає
Інсталятор поки не підписаний платним сертифікатом розробника — попередження з’являється через це, а не через загрозу. Перевірити, що файл справжній, можна за сумою SHA-256 зі [сторінки завантаження](https://passtuck.com/download/desktop): Windows — `certutil -hashfile Passtuck-Setup-x64.exe SHA256`, macOS — `shasum -a 256 Passtuck-universal.dmg`, Linux — `sha256sum Passtuck-x86_64.AppImage`.
:::

## Оновлення

Passtuck оновлюється сам: перевіряє нову версію під час запуску, після пробудження комп’ютера й кожні 4 години, завантажує її у фоні й питає перед перезапуском. Сховище під час оновлення залишається заблокованим і зашифрованим.

| Пакет | Як оновлюється |
| --- | --- |
| Windows | На місці, після вашої згоди на перезапуск |
| AppImage | Замінює файл AppImage |
| deb / rpm | Встановлює новий пакет, питає системний пароль |
| macOS | Відкриває сторінку завантаження нової версії |

**Налаштування → Застосунок → Оновлення:** перевірити вручну або вимкнути **Встановлювати оновлення автоматично**.

## Трей і автозапуск

**Налаштування → Застосунок → Запуск і трей:**

- **Запускати разом із системою** — Passtuck відкриється, коли ви увійдете в систему;
- **Запускати згорнутим у трей** — під час автозапуску вікно не з’явиться, доки ви не відкриєте його з трею;
- **Згортати в трей під час закриття** — хрестик ховає вікно, Passtuck продовжує працювати.

Вийти повністю можна з меню трею або кнопкою **Вийти з Passtuck** у тому ж розділі. Меню трею також пропонує перевірити оновлення й перезапуститися, коли нову версію завантажено.

## Свій сервер

За замовчуванням застосунок працює з `https://app.passtuck.com`. Якщо ваша компанія запускає Passtuck на власному сервері, змініть адресу на екрані входу: **Сервер → змінити**.

## Де зберігаються дані

Записи зберігаються на сервері в зашифрованому вигляді й розшифровуються лише в пам’яті застосунку. На комп’ютері лишаються налаштування й зашифровані дані для швидкого розблокування:

- Windows — `%APPDATA%\Passtuck`
- macOS — `~/Library/Application Support/Passtuck`
- Linux — `~/.config/Passtuck`

## Видалити

- **Windows:** Параметри → Програми → Passtuck → Видалити.
- **macOS:** перетягніть Passtuck із «Програм» у кошик.
- **Linux:** `sudo apt remove passtuck-desktop` або `sudo dnf remove passtuck-desktop`; AppImage — просто видаліть файл.

Ваші записи залишаться в акаунті.
